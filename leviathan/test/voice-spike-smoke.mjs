#!/usr/bin/env node
/* Headless Chromium smoke for the Leviathan voice-acting spike.
 * Serves leviathan/ locally, boots the game, talks to Wren, and
 * asserts the voice map hooks without blocking dialogue. */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".mp3": "audio/mpeg",
  ".ogg": "audio/ogg",
  ".wav": "audio/wav",
  ".woff2": "font/woff2"
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
      let rel = urlPath === "/" ? "/index.html" : urlPath;
      const file = path.normalize(path.join(ROOT, rel));
      if (!file.startsWith(ROOT)) {
        res.writeHead(403); res.end(); return;
      }
      fs.readFile(file, (err, data) => {
        if (err) {
          res.writeHead(err.code === "ENOENT" ? 404 : 500);
          res.end();
          return;
        }
        res.writeHead(200, { "Content-Type": MIME[path.extname(file)] || "application/octet-stream" });
        res.end(data);
      });
    });
    server.listen(0, "127.0.0.1", () => {
      resolve({ server, port: server.address().port });
    });
  });
}

async function loadPlaywright() {
  const tmpMod = path.join("/tmp", "leviathan-voice-playwright", "node_modules/playwright/index.mjs");
  const candidates = ["playwright", pathToFileURL(tmpMod).href];
  for (const spec of candidates) {
    try { return await import(spec); } catch {}
  }
  const tmp = path.join("/tmp", "leviathan-voice-playwright");
  fs.mkdirSync(tmp, { recursive: true });
  const { execSync } = await import("node:child_process");
  if (!fs.existsSync(path.join(tmp, "package.json"))) execSync("npm init -y", { cwd: tmp, stdio: "inherit" });
  execSync("npm install playwright@1.49.1", { cwd: tmp, stdio: "inherit" });
  execSync("npx playwright install chromium", { cwd: tmp, stdio: "inherit" });
  return import(pathToFileURL(tmpMod).href);
}

function fail(msg, extra) {
  console.error("FAIL:", msg);
  if (extra) console.error(extra);
  process.exitCode = 1;
}

(async () => {
  const { server, port } = await startServer();
  const url = "http://127.0.0.1:" + port + "/";
  console.log("Serving", ROOT, "at", url);
  const { chromium } = await loadPlaywright();
  const browser = await chromium.launch({
    headless: true,
    args: ["--autoplay-policy=no-user-gesture-required"]
  });
  const page = await browser.newPage();
  const pageErrors = [];
  page.on("pageerror", (err) => pageErrors.push(String(err && err.message ? err.message : err)));
  await page.addInitScript(() => {
    window.__voiceTrace = [];
    window.addEventListener("leviathan:voice", (e) => {
      try { window.__voiceTrace.push(e.detail); } catch (_) {}
    });
  });

  const report = { url, bootErrors: [], wrenPlay: null, advancePlay: null, closedStopped: false, unmappedMiss: false, events: [] };

  try {
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForSelector("#beginBtn", { timeout: 30000 });
    await page.waitForFunction(() => !!(window.LEVIATHAN && window.LEVIATHAN.voice && window.LEVIATHAN.voiceMap), null, { timeout: 15000 });
  } catch (err) {
    fail("boot", err);
    await browser.close();
    server.close();
    process.exit(1);
  }

  report.bootErrors = pageErrors.slice();

  await page.click("#beginBtn");
  await page.waitForFunction(() => window.P && window.P.started, null, { timeout: 15000 });

  /* Intro cutscene: first mapped line is Home dawn after a short wait. */
  try {
    await page.waitForSelector("#dialogue.show", { timeout: 12000 });
    await page.waitForFunction(() => {
      const ev = (window.__voiceTrace || []).filter((e) => e.type === "play");
      return ev.some((e) => e.lineKey === "home.dawn_01");
    }, null, { timeout: 8000 });
    report.introPlay = true;
  } catch {
    report.introPlay = false;
    console.warn("intro mapped line not observed (cutscene timing); continuing");
  }

  const skip = page.locator("#skipCutscene");
  if (await skip.isVisible().catch(() => false)) {
    await skip.click();
  }
  await page.waitForFunction(() => {
    const dlg = document.getElementById("dialogue");
    return dlg && !dlg.classList.contains("show") && window.P && window.P.map === "world";
  }, null, { timeout: 10000 });
  await new Promise((r) => setTimeout(r, 250));

  await page.evaluate(() => {
    if (typeof placeFollowers === "function") placeFollowers();
    if (typeof talkTo === "function" && typeof wrenNPC !== "undefined") talkTo(wrenNPC);
    else if (typeof doInteract === "function") doInteract();
  });
  await page.waitForSelector("#dialogue.show", { timeout: 8000 });
  const wrenState = await page.evaluate(() => {
    return {
      name: document.getElementById("dlgName").textContent,
      text: document.getElementById("dlgText").textContent,
      current: window.LEVIATHAN.voice.current(),
      events: window.LEVIATHAN.voice.events()
    };
  });
  report.wrenPlay = wrenState.current;
  report.hasVoiceSlider = await page.evaluate(() => !!document.getElementById("voiceVol"));
  console.log("Wren dialogue:", wrenState.name, "|", (wrenState.text || "").slice(0, 72));
  console.log("voice.current after talk:", wrenState.current);
  const shotDir = "/opt/cursor/artifacts";
  try {
    fs.mkdirSync(shotDir, { recursive: true });
    await page.screenshot({ path: path.join(shotDir, "voice-spike-wren-dialogue.png"), fullPage: true });
  } catch (err) {
    console.warn("screenshot skipped:", err.message);
  }

  if (!(wrenState.current && wrenState.current.lineKey === "wren.harbor_greet_01")) {
    fail("talking to Wren did not trigger wren.harbor_greet_01", wrenState);
  }

  await page.click("#dlgNext");
  await page.waitForFunction(() => {
    const cur = window.LEVIATHAN.voice.current();
    return cur && cur.lineKey === "wren.harbor_greet_02";
  }, null, { timeout: 5000 });
  report.advancePlay = await page.evaluate(() => window.LEVIATHAN.voice.current());

  await page.click("#dlgNext");
  await page.waitForFunction(() => {
    const dlg = document.getElementById("dialogue");
    return dlg && !dlg.classList.contains("show") && !window.LEVIATHAN.voice.isPlaying();
  }, null, { timeout: 5000 });
  report.closedStopped = true;

  /* Dismiss Wren's follow-up choices if they appeared (every 3rd talk). */
  await page.evaluate(() => {
    const panel = document.getElementById("choicePanel");
    if (panel) panel.classList.remove("show");
    if (typeof uiOpen !== "undefined") uiOpen = false;
  });

  /* Unmapped fountain line — silent fallback, no throw. */
  await page.evaluate(() => {
    window.LEVIATHAN.voice.stop();
    if (typeof showDialogue === "function") {
      showDialogue("The Fountain", [
        "Coins glint under clear water — wishes, mostly for safe returns. The bronze serpent's eyes catch the sunlight."
      ]);
    }
  });
  await page.waitForSelector("#dialogue.show", { timeout: 5000 });
  const unmapped = await page.evaluate(() => {
    const last = window.LEVIATHAN.voice.lastEvent();
    return {
      last,
      playing: window.LEVIATHAN.voice.isPlaying(),
      current: window.LEVIATHAN.voice.current()
    };
  });
  report.unmappedMiss = !!(unmapped.last && unmapped.last.type === "miss" && unmapped.last.reason === "unmapped" && !unmapped.playing);
  if (!report.unmappedMiss) {
    fail("unmapped line did not fall back silently", unmapped);
  }

  await page.click("#dlgNext");
  await page.waitForFunction(() => !window.LEVIATHAN.voice.isPlaying(), null, { timeout: 4000 });

  /* Failed clip load should not throw — fallback to placeholder. */
  const fallback = await page.evaluate(() => {
    const lines = window.LEVIATHAN.voiceMap.lines;
    lines["wren.test_missing_src"] = {
      speakerId: "wren",
      lineKey: "wren.test_missing_src",
      text: "(test missing)",
      src: "voice/does-not-exist.ogg"
    };
    window.LEVIATHAN.voice.play("wren.test_missing_src", "wren");
    return new Promise((resolve) => {
      var start = Date.now();
      var tick = function () {
        var events = window.LEVIATHAN.voice.events().slice(-8);
        var done = events.some(function (e) {
          return e.type === "fallback" || (e.type === "play" && e.kind === "placeholder" && e.lineKey === "wren.test_missing_src");
        });
        if (done || Date.now() - start > 2500) {
          resolve({
            last: window.LEVIATHAN.voice.lastEvent(),
            events: events,
            playing: window.LEVIATHAN.voice.isPlaying(),
            current: window.LEVIATHAN.voice.current()
          });
          return;
        }
        setTimeout(tick, 50);
      };
      tick();
    });
  });
  report.failedSrcFallback = fallback;
  const hadFallback = (fallback.events || []).some((e) => e.type === "fallback" || (e.type === "play" && e.kind === "placeholder"));
  if (!hadFallback) {
    fail("missing src did not fall back", fallback);
  }

  report.pageErrors = pageErrors.slice();
  report.events = await page.evaluate(() => window.LEVIATHAN.voice.events());
  if (pageErrors.length) {
    fail("uncaught JS exceptions", pageErrors);
  }

  if (process.exitCode) {
    console.error("Smoke report:", JSON.stringify(report, null, 2));
  } else {
    console.log("PASS voice spike smoke");
    console.log(JSON.stringify({
      introPlay: report.introPlay,
      wrenPlay: report.wrenPlay,
      advancePlay: report.advancePlay,
      closedStopped: report.closedStopped,
      unmappedMiss: report.unmappedMiss,
      hasVoiceSlider: report.hasVoiceSlider,
      pageErrors: report.pageErrors
    }, null, 2));
  }

  await browser.close();
  server.close();
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
