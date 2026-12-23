#!/usr/bin/env node
/* Headless Playwright playtest for the Leviathan RPG audit fixes.
   Desktop 1280×800 and mobile 390×844. Exits 0 only if all checks pass. */
import { chromium } from "playwright-core";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CHROME = process.env.CHROME || "/usr/local/bin/google-chrome";
const VIEWPORTS = [
  { name: "desktop", width: 1280, height: 800, isMobile: false },
  { name: "mobile", width: 390, height: 844, isMobile: true }
];

const KNOWN_404 = [
  "/js/game/174-music-overhaul.js",
  "/js/assets/aurelith-npcs-hd.js",
  "/js/assets/aurelith-props-hd.js",
  "/js/assets/hamlet-npcs-hd.js",
  "/js/assets/hamlet2-npcs-hd.js",
  "/js/assets/hamlet3-npcs-hd.js",
  "/js/assets/hamlet4-npcs-hd.js",
  "/js/assets/home-interior-hd.js",
  "/js/assets/painted-icons-hd.js",
  "/js/assets/purge-props-hd.js",
  "/js/assets/serein-props-hd.js",
  "/js/assets/south-foes-hd.js",
  "/js/assets/south-npcs-a-hd.js",
  "/js/assets/south-npcs-b-hd.js",
  "/js/assets/south-props-hd.js"
];

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".webp": "image/webp",
  ".png": "image/png",
  ".svg": "image/svg+xml"
};

function startServer() {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      let urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
      if (urlPath.length > 2048) {
        res.writeHead(414, { "Content-Type": "text/plain" });
        res.end("Request-URI Too Long");
        return;
      }
      if (urlPath === "/") urlPath = "/index.html";
      const file = path.normalize(path.join(ROOT, urlPath));
      if (!file.startsWith(ROOT)) { res.writeHead(403); res.end(); return; }
      fs.readFile(file, (err, data) => {
        if (err) { res.writeHead(404); res.end("not found"); return; }
        res.writeHead(200, { "Content-Type": MIME[path.extname(file)] || "application/octet-stream" });
        res.end(data);
      });
    });
    server.listen(0, "127.0.0.1", () => resolve({ server, port: server.address().port }));
    server.on("error", reject);
  });
}

function overlaps(a, b) {
  if (!a || !b) return false;
  return !(a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom);
}

async function boot(page) {
  await page.locator("#beginBtn").waitFor({ state: "visible", timeout: 30000 });
  const title = await page.locator("#title h1").textContent();
  if (!/LEVIATHAN/i.test(title || "")) throw new Error("title missing");
  await page.locator("#beginBtn").click();
  const skip = page.locator("#skipCutscene");
  try {
    await skip.waitFor({ state: "visible", timeout: 8000 });
    await skip.click();
  } catch (_) {
    /* intro may already have been skipped */
  }
  await page.waitForFunction(() => {
    const P = window.P || (window.LEVIATHAN && window.LEVIATHAN.P);
    return !!(P && P.started && P.map === "world");
  }, null, { timeout: 15000 });
  await page.waitForTimeout(400);
}

async function runViewport(browser, base, vp, report) {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    isMobile: vp.isMobile,
    hasTouch: vp.isMobile
  });
  const page = await context.newPage();
  const errors = [];
  const hits414 = [];
  const failed = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (msg) => {
    if (msg.type() !== "error") return;
    const t = msg.text();
    if (/Failed to load resource|404 \(Not Found\)|net::ERR_/i.test(t)) return;
    errors.push("console: " + t);
  });
  page.on("requestfailed", (req) => {
    const url = req.url();
    failed.push({ url, err: req.failure() && req.failure().errorText });
  });
  page.on("response", (res) => {
    const url = res.url();
    const status = res.status();
    if (status === 414) hits414.push(url);
    if (status === 404) {
      const u = new URL(url);
      failed.push({ url: u.pathname, status: 404 });
    }
  });

  await page.goto(base + "/index.html", { waitUntil: "domcontentloaded", timeout: 60000 });
  await boot(page);

  const movement = await page.evaluate(async () => {
    const P = window.P;
    const x0 = P.x, y0 = P.y;
    const ev = (type, key) => document.dispatchEvent(new KeyboardEvent(type, { key, bubbles: true }));
    ev("keydown", "s");
    await new Promise((r) => setTimeout(r, 500));
    ev("keyup", "s");
    return { x0, y0, x: P.x, y: P.y, moved: Math.hypot(P.x - x0, P.y - y0) > 0.05 };
  });
  if (!movement.moved) throw new Error(vp.name + ": movement did not change position");

  await page.evaluate(() => {
    if (typeof showDialogue === "function")
      showDialogue("Playtest", ["A line of dialogue, captain."], function () {});
  });
  await page.locator("#dialogue.show").waitFor({ timeout: 4000 });
  await page.locator("#dlgNext").click();
  await page.waitForTimeout(200);

  const combat = await page.evaluate(() => {
    const e = (window.enemies || []).find((en) => en.map === window.P.map && en.hp > 0) ||
      (window.enemies || [])[0];
    if (!e) return { ok: false, reason: "no enemy" };
    e.map = window.P.map; e.hp = 8; e.maxHp = 40; e.dead = 0; e.x = window.P.x + 1.2; e.y = window.P.y;
    const before = e.hp;
    damageEnemy(e, 50, 1, 0, 0, false);
    const toasts = document.getElementById("toast");
    const toastText = toasts ? toasts.textContent : "";
    window.P.q = window.P.q || {};
    window.P.q.scenes = window.P.q.scenes || {};
    delete window.P.q.scenes.rivalAlly;
    const summoned = window.LEVIATHAN.summonOdessa ? window.LEVIATHAN.summonOdessa() : false;
    return {
      ok: true,
      before, after: e.hp, clamped: e.hp >= 0,
      summoned: !!summoned,
      toastHasAlly: /not your ally/i.test(toastText)
    };
  });
  if (!combat.ok) throw new Error(vp.name + ": " + combat.reason);
  if (!combat.clamped) throw new Error(vp.name + ": overkill HP went negative (" + combat.after + ")");
  if (combat.toastHasAlly) throw new Error(vp.name + ": Odessa ally toast fired before she joined");

  await page.keyboard.press("h");
  await page.waitForTimeout(250);
  const hToast = await page.evaluate(() => {
    const t = document.getElementById("toast");
    return t && t.classList.contains("show") ? t.textContent : "";
  });
  if (/not your ally/i.test(hToast || ""))
    throw new Error(vp.name + ": H key toasted Odessa-not-ally");

  await page.evaluate(() => { if (typeof closeOverlays === "function") closeOverlays(); });
  await page.keyboard.press("m");
  await page.waitForTimeout(300);
  await page.locator('.tab[data-tab="gear"]').click();
  const gear = await page.locator("#tabBody").textContent();
  if (/island ruins/i.test(gear || ""))
    throw new Error(vp.name + ": Gear tab still has island-ruins copy");
  if (!/old places under the roads|roads between towns/i.test(gear || ""))
    throw new Error(vp.name + ": Gear tab missing continent copy");

  await page.evaluate(() => {
    if (typeof closeOverlays === "function") closeOverlays();
    const save = document.getElementById("saveOverlay");
    if (save) save.classList.add("show");
    document.body.classList.add("menu-open");
  });
  await page.waitForTimeout(200);
  const skipInSave = await page.evaluate(() => {
    const skip = document.getElementById("skipCutscene");
    if (!skip) return { present: false, visible: false };
    const st = getComputedStyle(skip);
    return {
      present: true,
      display: skip.style.display,
      computed: st.display,
      visible: st.display !== "none" && st.visibility !== "hidden" && skip.style.display === "block"
    };
  });
  if (skipInSave.visible)
    throw new Error(vp.name + ": SKIP still visible inside SAVE overlay");

  await page.evaluate(() => {
    const save = document.getElementById("saveOverlay");
    if (save) save.classList.remove("show");
    if (typeof closeOverlays === "function") closeOverlays();
  });

  if (vp.isMobile) {
    await page.evaluate(() => {
      const p = document.getElementById("prompt");
      if (p) { p.innerHTML = '<span class="key">E</span>Talk to Wren Halloway'; p.classList.add("show"); }
    });
    const hud = await page.evaluate(() => {
      const box = (id) => {
        const el = document.getElementById(id);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        const st = getComputedStyle(el);
        if (st.display === "none" || st.visibility === "hidden" || r.width < 2) return null;
        return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, id };
      };
      return { prompt: box("prompt"), actions: box("actions"), toast: box("toast") };
    });
    if (hud.prompt && hud.actions && overlaps(hud.prompt, hud.actions))
      throw new Error(vp.name + ": talk prompt overlaps action buttons");
  }

  const biomes = await page.evaluate(() => {
    const P = window.P;
    const skipVis = () => {
      const s = document.getElementById("skipCutscene");
      if (!s) return false;
      return s.style.display === "block" && getComputedStyle(s).display !== "none";
    };
    const L = window.LEVIATHAN;
    if (L.playScene) {
      L.playScene([{ who: "Wren Halloway", text: "South road, captain. Stale scout report." }]);
      L.playScene([{ who: "Wren Halloway", text: "South road, captain. Stale scout report." }]);
    }
    P.x = 94; P.y = 66; P.map = "world";
    if (L.cycle14 && L.cycle14.drainQueued) L.cycle14.drainQueued();
    if (L.drainScenes) L.drainScenes(true);
    const afterLantern = skipVis();
    P.x = 88; P.y = 88;
    if (L.cycle14 && L.cycle14.drainQueued) L.cycle14.drainQueued();
    const afterVharune = skipVis();
    P.x = 58; P.y = 99.5;
    if (L.cycle14 && L.cycle14.teardown) L.cycle14.teardown();
    const afterHollow = skipVis();
    return { afterLantern, afterVharune, afterHollow };
  });
  if (biomes.afterLantern || biomes.afterVharune || biomes.afterHollow)
    throw new Error(vp.name + ": SKIP leaked across biome transitions " + JSON.stringify(biomes));

  const gates = await page.evaluate(() => {
    const L = window.LEVIATHAN;
    const P = window.P;
    function trace(from, to) {
      const seen = {}, prev = {};
      const q = [[Math.floor(from[0]), Math.floor(from[1])]];
      seen[q[0][0] + "," + q[0][1]] = 1;
      const tx = Math.floor(to[0]), ty = Math.floor(to[1]);
      let found = false;
      while (q.length) {
        const cur = q.shift(), x = cur[0], y = cur[1];
        if (x === tx && y === ty) { found = true; break; }
        [[1,0],[-1,0],[0,1],[0,-1]].forEach(function (d) {
          const nx = x + d[0], ny = y + d[1], k = nx + "," + ny;
          if (seen[k] || nx < 0 || ny < 0 || nx >= MW || ny >= MH) return;
          if (worldSolid[ny][nx]) return;
          seen[k] = 1; prev[k] = x + "," + y; q.push([nx, ny]);
        });
      }
      if (!found) return null;
      const path = [];
      let k = tx + "," + ty;
      while (k) { path.push(k); k = prev[k]; }
      return path.reverse().filter(function (_, i, a) { return i % 8 === 0 || i === a.length - 1; });
    }
    const out = {};
    for (let tier = 0; tier <= 3; tier++) {
      P.shipTier = tier;
      if (L.cycle14 && L.cycle14.assertGates) L.cycle14.assertGates();
      out[tier] = L.roads.pathTest();
    }
    P.shipTier = 0;
    if (L.cycle14 && L.cycle14.assertGates) L.cycle14.assertGates();
    out.trace0lantern = out[0] && out[0].lantern ? trace([45.5, 33.5], [94, 65]) : null;
    out.trace1vharune = (function () {
      P.shipTier = 1;
      if (L.cycle14 && L.cycle14.assertGates) L.cycle14.assertGates();
      const blocked = !L.roads.pathTest().vharune;
      const p = blocked ? null : trace([45.5, 33.5], [88, 88]);
      P.shipTier = 0;
      if (L.cycle14 && L.cycle14.assertGates) L.cycle14.assertGates();
      return p;
    })();
    out.trace1cinder = (function () {
      P.shipTier = 1;
      if (L.cycle14 && L.cycle14.assertGates) L.cycle14.assertGates();
      const r = L.roads.pathTest();
      const p = r.cindermere ? trace([45.5, 33.5], [122, 68]) : null;
      P.shipTier = 0;
      if (L.cycle14 && L.cycle14.assertGates) L.cycle14.assertGates();
      return p;
    })();
    return out;
  });
  function expectReach(tier, dest, want) {
    const got = gates[tier] && gates[tier][dest];
    if (!!got !== want) {
      const extra = dest === "lantern" ? gates.trace0lantern
        : dest === "vharune" ? gates.trace1vharune
        : dest === "cindermere" ? gates.trace1cinder : null;
      throw new Error(vp.name + ": tier " + tier + " " + dest + " expected " + want + " got " + got +
        (extra ? " path " + JSON.stringify(extra) : ""));
    }
  }
  [0, 1, 2, 3].forEach((t) => {
    expectReach(t, "sothmere", true);
    expectReach(t, "gullrest", true);
  });
  expectReach(0, "lantern", false);
  expectReach(1, "lantern", true);
  expectReach(2, "lantern", true);
  [0, 1].forEach((t) => {
    expectReach(t, "vharune", false);
    expectReach(t, "cindermere", false);
    expectReach(t, "frostmere", false);
    expectReach(t, "hollow", false);
  });
  expectReach(2, "vharune", true);
  expectReach(2, "cindermere", true);
  expectReach(2, "frostmere", true);
  expectReach(2, "hollow", false);
  expectReach(3, "hollow", true);
  expectReach(3, "vharune", true);

  const save = await page.evaluate(() => {
    const L = window.LEVIATHAN;
    const P = window.P;
    P.gold = 123;
    P.shipTier = 1;
    P.atkCd = 9; P.speed = 4; P.moving = true; P.swingT = 1;
    const code = L.makeSaveCode();
    const parts = code.split(".");
    const body = L.decodeSaveBody(parts[1]);
    const data = JSON.parse(body);
    const trans = ["speed", "atkCd", "castCd", "hurtCd", "swingT", "castAnimT", "walkPh", "moving", "slowT"]
      .filter((k) => data.P && data.P[k] != null);
    P.gold = 0; P.shipTier = 0;
    const ok = L.loadSaveCode(code);
    return {
      prefix: parts[0], v: data.v, transients: trans, loaded: ok,
      gold: P.gold, tier: P.shipTier, atkCd: P.atkCd, moving: P.moving
    };
  });
  if (save.prefix !== "LEV2") throw new Error(vp.name + ": save is not LEV2");
  if (save.v < 3) throw new Error(vp.name + ": save schema is " + save.v + ", expected >= 3");
  if (save.transients.length) throw new Error(vp.name + ": transients persisted " + save.transients.join(","));
  if (!save.loaded || save.gold !== 123 || save.tier !== 1)
    throw new Error(vp.name + ": save/load did not restore gold/tier " + JSON.stringify(save));

  const unexpected404 = failed.filter((f) => f.status === 404).filter((f) => {
    const u = f.url || "";
    if (/^https?:/.test(u) && u.indexOf("127.0.0.1") < 0) return false;
    if (KNOWN_404.some((k) => u.indexOf(k) >= 0)) return false;
    // Missing HD JS modules fall back to the literal assets/*.webp path.
    const m = u.match(/\/assets\/([^/?#]+\.webp)$/);
    if (m && KNOWN_404.some((k) => k.indexOf("/js/assets/" + m[1].replace(/\.webp$/, ".js")) >= 0
      || k.indexOf("/js/assets/" + m[1].replace(/\.webp$/, "") + ".js") >= 0
      || k.endsWith("/" + m[1].replace(/\.webp$/, ".js")))) return false;
    return true;
  });
  const data414 = hits414.concat(failed.filter((f) => /414/.test(f.err || "")).map((f) => f.url));

  report[vp.name] = {
    movement, combat, skipInSave, biomes, gates, save,
    errors, hits414: data414, unexpected404
  };

  if (errors.length) throw new Error(vp.name + ": uncaught JS: " + errors.slice(0, 3).join(" | "));
  if (data414.length) throw new Error(vp.name + ": HTTP 414: " + data414[0]);
  if (unexpected404.length)
    throw new Error(vp.name + ": unexpected 404 " + unexpected404.slice(0, 5).map((f) => f.url).join(", "));

  await context.close();
}

const { server, port } = await startServer();
const base = "http://127.0.0.1:" + port;
const report = { base, known404: KNOWN_404 };
let failed = false;
try {
  const browser = await chromium.launch({
    executablePath: CHROME,
    args: ["--headless=new", "--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage"]
  });
  for (const vp of VIEWPORTS) {
    await runViewport(browser, base, vp, report);
  }
  await browser.close();
} catch (err) {
  failed = true;
  report.error = String(err && err.stack || err);
} finally {
  server.close();
}

const out = path.join(ROOT, "test", "playtest-audit-report.json");
fs.writeFileSync(out, JSON.stringify(report, null, 2));
if (failed) {
  console.error("PLAYTEST FAIL\n" + report.error);
  process.exit(1);
}
console.log("PLAYTEST PASS");
console.log(JSON.stringify({
  desktopGates: report.desktop && report.desktop.gates,
  mobileGates: report.mobile && report.mobile.gates,
  desktopSave: report.desktop && report.desktop.save,
  mobileHud: report.mobile && report.mobile.skipInSave
}, null, 2));
