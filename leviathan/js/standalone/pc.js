/* Leviathan standalone (PC / overflow) layer.
 *
 * Loaded after all game scripts. Game behavior is unchanged; this file only
 * adds what a real browser tab can do that the Muse artifact sandbox could
 * not:
 *
 *  1. Persistent save slots — the game's three slots (window.LEVIATHAN
 *     .fixCycle.saveSlots, the same array the save panel reads and writes)
 *     are mirrored to localStorage, so they survive reloads. The LEV2 save
 *     codes, download-file and import-file flows are untouched and remain
 *     the portable backup. All storage access is guarded: if localStorage
 *     is unavailable (private mode, file:// restrictions, quota), the game
 *     simply behaves like the artifact build.
 *  2. Keyboard focus — the canvas takes focus on load and on click, and
 *     buttons blur after activation so Space/Enter can't re-trigger them
 *     mid-game. Arrow keys / space never scroll the page.
 */
(function () {
  "use strict";

  var STORAGE_KEY = "leviathan.saveSlots.v1";
  var storageOk = false;
  var lastSerialized = null;

  function slots() {
    var L = window.LEVIATHAN;
    return (L && L.fixCycle && Array.isArray(L.fixCycle.saveSlots))
      ? L.fixCycle.saveSlots : null;
  }

  function validSlot(s) {
    return s === null || (s && typeof s === "object" &&
      typeof s.code === "string" && s.code.indexOf("LEV2.") === 0);
  }

  function restore() {
    var arr = slots();
    if (!arr) return;
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      storageOk = true;
      if (!raw) { lastSerialized = JSON.stringify(arr); return; }
      var parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        for (var i = 0; i < arr.length; i++) {
          var s = i < parsed.length ? parsed[i] : null;
          arr[i] = validSlot(s) ? s : null;
        }
      }
      lastSerialized = JSON.stringify(arr);
    } catch (e) {
      storageOk = false; // private mode / blocked storage: play session-only
    }
  }

  function persist() {
    var arr = slots();
    if (!arr) return false;
    var serialized;
    try { serialized = JSON.stringify(arr); } catch (e) { return false; }
    if (serialized === lastSerialized) return storageOk;
    try {
      window.localStorage.setItem(STORAGE_KEY, serialized);
      storageOk = true;
      lastSerialized = serialized;
      return true;
    } catch (e) {
      storageOk = false;
      return false;
    }
  }

  restore();
  // The save panel mutates the slots array in place (save / delete / import);
  // a cheap poll mirrors any change without patching game code.
  setInterval(persist, 800);
  window.addEventListener("pagehide", persist);
  window.addEventListener("beforeunload", persist);
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden") persist();
  });

  /* ---- keyboard focus ---- */
  var canvas = document.getElementById("cv");
  if (canvas) {
    canvas.setAttribute("tabindex", "0");
    canvas.setAttribute("aria-label", "Leviathan game canvas");
    canvas.style.outline = "none";
    var focusCanvas = function () {
      try { canvas.focus({ preventScroll: true }); } catch (e) { canvas.focus(); }
    };
    document.addEventListener("pointerdown", function (e) {
      var t = e.target;
      var tag = t && t.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (t === canvas || (t.closest && t.closest("#game"))) focusCanvas();
    });
    // Title screen: Enter/Space starts via the focused BEGIN button.
    var begin = document.getElementById("beginBtn");
    if (begin) { try { begin.focus({ preventScroll: true }); } catch (e) { begin.focus(); } }
  }
  document.addEventListener("click", function (e) {
    var t = e.target;
    var btn = t && t.closest ? t.closest("button") : null;
    if (btn && btn.id !== "beginBtn") {
      setTimeout(function () { if (document.activeElement === btn) btn.blur(); }, 0);
    }
  });
  window.addEventListener("keydown", function (e) {
    var t = e.target;
    var tag = t && t.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (e.key === " " || e.key.indexOf("Arrow") === 0) e.preventDefault();
  }, { passive: false });

  // Exposed for debugging / verification.
  window.__leviathanStandalone = {
    storageKey: STORAGE_KEY,
    storageOk: function () { return storageOk; },
    persistNow: persist,
    slots: function () { var a = slots(); return a ? a.slice() : null; }
  };
})();

/* Menu item icons use the shared painted sheet as a CSS background;
   point the CSS variable at the embedded asset once it loads. */
(function () {
  var im = new Image();
  im.onload = function () {
    if (window.__leviathanAssetData &&
        window.__leviathanAssetData["assets/shared-items-hd.webp"])
      document.documentElement.style.setProperty("--shared-items-img",
        "url(" + window.__leviathanAssetData["assets/shared-items-hd.webp"] + ")");
  };
  im.src = "assets/shared-items-hd.webp";
})();
