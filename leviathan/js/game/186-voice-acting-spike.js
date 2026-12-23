/* =====================================================================
   VOICE ACTING SPIKE — data-driven playback plumbing.
   Additive layer: does not rewrite dialogue (008) or the cutscene
   queue (173). Observes #dialogue / SKIP / overlay close, and exposes
   window.LEVIATHAN.voice so both regular talk and cutscenes can play
   and cancel lines without coupling. Real takes drop in via voice-map
   `src`; missing or failed clips fall back silently. — spike
   ===================================================================== */
(function () {
  "use strict";

  var L = window.LEVIATHAN = window.LEVIATHAN || {};
  var volVoice = 0.8;
  var voiceGain = null;
  var playing = null;
  var lastSig = "";
  var lastEvent = null;
  var eventLog = [];
  var listeners = {};
  var textIndex = null;
  var hooked = false;

  function map() {
    return (L.voiceMap && L.voiceMap.lines) ? L.voiceMap : { speakers: {}, lines: {} };
  }

  function clamp01(v) {
    v = +v;
    if (!(v >= 0)) return 0;
    if (v > 1) return 1;
    return v;
  }

  function norm(s) {
    return String(s == null ? "" : s).replace(/\s+/g, " ").trim();
  }

  function speakerOf(id) {
    var speakers = map().speakers || {};
    return speakers[id] || { id: id || "unknown", timbre: { type: "sine", freqs: [330, 392] } };
  }

  function rebuildIndex() {
    textIndex = Object.create(null);
    var m = map();
    var lines = m.lines || {};
    var speakers = m.speakers || {};
    Object.keys(lines).forEach(function (key) {
      var entry = lines[key];
      if (!entry) return;
      var speaker = speakers[entry.speakerId] || {};
      var aliases = (speaker.aliases || []).slice();
      if (speaker.displayName) aliases.push(speaker.displayName);
      if (!aliases.length) aliases.push(entry.speakerId);
      var text = norm(entry.text);
      if (!text) return;
      aliases.forEach(function (alias) {
        textIndex[norm(alias) + "\n" + text] = entry;
      });
    });
  }

  function lookup(who, text) {
    if (!textIndex) rebuildIndex();
    var hit = textIndex[norm(who) + "\n" + norm(text)];
    return hit || null;
  }

  function lookupKey(lineKey) {
    var lines = map().lines || {};
    return lines[lineKey] || null;
  }

  function emit(type, detail) {
    var payload = {};
    detail = detail || {};
    payload.type = type;
    payload.lineKey = detail.lineKey || null;
    payload.speakerId = detail.speakerId || null;
    payload.reason = detail.reason || null;
    payload.kind = detail.kind || null;
    payload.t = Date.now();
    lastEvent = payload;
    eventLog.push(payload);
    if (eventLog.length > 80) eventLog.shift();
    ["*", type].forEach(function (ev) {
      (listeners[ev] || []).forEach(function (fn) {
        try { fn(payload); } catch (err) { /* never break dialogue */ }
      });
    });
    try {
      window.dispatchEvent(new CustomEvent("leviathan:voice", { detail: payload }));
      window.dispatchEvent(new CustomEvent("leviathan:voice:" + type, { detail: payload }));
    } catch (err) {}
  }

  function on(ev, fn) {
    if (typeof fn !== "function") return function () {};
    ev = ev || "*";
    (listeners[ev] = listeners[ev] || []).push(fn);
    return function () {
      listeners[ev] = (listeners[ev] || []).filter(function (f) { return f !== fn; });
    };
  }

  function ac() {
    try {
      if (typeof audio === "function") return audio();
    } catch (err) {}
    return (typeof AC !== "undefined") ? AC : null;
  }

  function ensureGraph() {
    var ctx = ac();
    if (!ctx) return null;
    if (!voiceGain) {
      try {
        voiceGain = ctx.createGain();
        voiceGain.gain.value = isMuted() ? 0 : volVoice;
        var dest = (typeof masterGain !== "undefined" && masterGain) ? masterGain : ctx.destination;
        voiceGain.connect(dest);
      } catch (err) {
        voiceGain = null;
        return ctx;
      }
    }
    applyVoiceGain();
    return ctx;
  }

  function isMuted() {
    return typeof muted !== "undefined" && !!muted;
  }

  function applyVoiceGain() {
    if (!voiceGain) return;
    var ctx = ac();
    if (!ctx) return;
    try {
      voiceGain.gain.setTargetAtTime(isMuted() ? 0 : volVoice, ctx.currentTime, 0.015);
    } catch (err) {
      try { voiceGain.gain.value = isMuted() ? 0 : volVoice; } catch (e2) {}
    }
  }

  function stop() {
    if (!playing) return;
    var cur = playing;
    playing = null;
    try {
      if (cur.audioEl) {
        cur.audioEl.onended = null;
        cur.audioEl.onerror = null;
        cur.audioEl.pause();
        try { cur.audioEl.removeAttribute("src"); cur.audioEl.load(); } catch (e1) {}
      }
      var ctx = ac();
      var now = ctx ? ctx.currentTime : 0;
      (cur.gains || []).forEach(function (g) {
        try { g.gain.cancelScheduledValues(now); g.gain.setTargetAtTime(0.0001, now, 0.02); } catch (e2) {}
      });
      (cur.nodes || []).forEach(function (n) {
        try { if (n.stop) n.stop(); } catch (e3) {}
        try { n.disconnect(); } catch (e4) {}
      });
    } catch (err) {}
    emit("stop", { lineKey: cur.lineKey, speakerId: cur.speakerId, kind: cur.kind });
  }

  function playPlaceholder(entry, speakerId, lineKey) {
    var ctx = ensureGraph();
    if (!ctx || !voiceGain) {
      emit("miss", { lineKey: lineKey, speakerId: speakerId, reason: "no-audio" });
      return false;
    }
    var speaker = speakerOf(speakerId || (entry && entry.speakerId));
    var timbre = speaker.timbre || {};
    var freqs = timbre.freqs && timbre.freqs.length ? timbre.freqs : [330, 392, 494];
    var type = timbre.type || "sine";
    var t0 = ctx.currentTime;
    var master = ctx.createGain();
    master.gain.setValueAtTime(0, t0);
    master.gain.linearRampToValueAtTime(0.09, t0 + 0.018);
    master.connect(voiceGain);
    var nodes = [master];
    var gains = [master];
    try {
      if (timbre.filterHz) {
        var filt = ctx.createBiquadFilter();
        filt.type = "lowpass";
        filt.frequency.value = timbre.filterHz;
        master.disconnect();
        master.connect(filt);
        filt.connect(voiceGain);
        nodes.push(filt);
      }
    } catch (err) {}
    freqs.forEach(function (f, i) {
      var o = ctx.createOscillator();
      var g = ctx.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f, t0);
      var start = t0 + i * 0.085;
      g.gain.setValueAtTime(0, start);
      g.gain.linearRampToValueAtTime(0.85, start + 0.016);
      g.gain.exponentialRampToValueAtTime(0.0001, start + 0.2);
      o.connect(g);
      g.connect(master);
      o.start(start);
      o.stop(start + 0.26);
      nodes.push(o, g);
      gains.push(g);
    });
    var dur = freqs.length * 0.085 + 0.26;
    master.gain.setTargetAtTime(0.0001, t0 + dur, 0.05);
    playing = { kind: "placeholder", lineKey: lineKey, speakerId: speakerId, nodes: nodes, gains: gains };
    emit("play", { lineKey: lineKey, speakerId: speakerId, kind: "placeholder" });
    return true;
  }

  function playFile(entry, speakerId, lineKey) {
    var el = new Audio();
    el.preload = "auto";
    el.crossOrigin = "anonymous";
    var usedMedia = false;
    var ctx = ensureGraph();
    if (ctx && voiceGain) {
      try {
        var src = ctx.createMediaElementSource(el);
        src.connect(voiceGain);
        usedMedia = true;
        el.volume = 1;
      } catch (err) {
        el.volume = clamp01(isMuted() ? 0 : volVoice);
      }
    } else {
      el.volume = clamp01(isMuted() ? 0 : volVoice);
    }
    playing = {
      kind: "file",
      lineKey: lineKey,
      speakerId: speakerId,
      audioEl: el,
      nodes: usedMedia ? [] : [],
      gains: []
    };
    var settled = false;
    function fail() {
      if (settled) return;
      settled = true;
      if (playing && playing.audioEl === el) playing = null;
      emit("fallback", { lineKey: lineKey, speakerId: speakerId, reason: "load-failed" });
      playPlaceholder(entry, speakerId, lineKey);
    }
    el.addEventListener("error", fail);
    el.addEventListener("ended", function () {
      if (playing && playing.audioEl === el) {
        playing = null;
        emit("ended", { lineKey: lineKey, speakerId: speakerId, kind: "file" });
      }
    });
    try {
      el.src = entry.src;
      var p = el.play();
      if (p && typeof p.catch === "function") p.catch(fail);
    } catch (err) {
      fail();
      return false;
    }
    if (settled) return false;
    emit("play", { lineKey: lineKey, speakerId: speakerId, kind: "file" });
    return true;
  }

  function play(lineKey, speakerId) {
    try {
      stop();
      if (!lineKey) {
        emit("miss", { lineKey: null, speakerId: speakerId, reason: "unmapped" });
        return false;
      }
      var entry = lookupKey(lineKey);
      if (!entry) {
        emit("miss", { lineKey: lineKey, speakerId: speakerId, reason: "unmapped" });
        return false;
      }
      speakerId = speakerId || entry.speakerId;
      if (entry.src) return playFile(entry, speakerId, lineKey);
      return playPlaceholder(entry, speakerId, lineKey);
    } catch (err) {
      emit("miss", { lineKey: lineKey, speakerId: speakerId, reason: "error" });
      return false;
    }
  }

  function onDialogueLine(who, text) {
    var sig = norm(who) + "\n" + norm(text);
    if (!text) return;
    if (sig === lastSig) return;
    lastSig = sig;
    var hit = lookup(who, text);
    if (hit) {
      play(hit.lineKey, hit.speakerId);
      return;
    }
    stop();
    lastSig = sig;
    emit("miss", { lineKey: null, speakerId: null, reason: "unmapped" });
  }

  function hookDialogue() {
    var dlg = document.getElementById("dialogue");
    var nameEl = document.getElementById("dlgName");
    var textEl = document.getElementById("dlgText");
    if (!dlg || !nameEl || !textEl) return;

    function read() {
      if (!dlg.classList.contains("show")) {
        if (playing) stop();
        lastSig = "";
        return;
      }
      onDialogueLine(nameEl.textContent, textEl.textContent);
    }

    var mo = new MutationObserver(read);
    mo.observe(dlg, { attributes: true, attributeFilter: ["class"] });
    mo.observe(nameEl, { childList: true, characterData: true, subtree: true });
    mo.observe(textEl, { childList: true, characterData: true, subtree: true });
  }

  function injectVoiceSlider() {
    var rowHtml = '<span>Voice</span><input id="voiceVol" type="range" min="0" max="100" step="1" value="' +
      Math.round(volVoice * 100) + '" aria-label="Voice volume"><output id="voiceVolOut">' +
      Math.round(volVoice * 100) + "%</output>";
    function into(panel) {
      if (!panel || panel.querySelector("#voiceVol")) return;
      var row = document.createElement("label");
      row.className = "volRow";
      row.setAttribute("data-voice-spike", "1");
      row.innerHTML = rowHtml;
      var mute = panel.querySelector("#muteToggle");
      if (mute) panel.insertBefore(row, mute);
      else panel.appendChild(row);
    }
    into(document.getElementById("volPanel"));
    var tpl = document.getElementById("hudTpl");
    if (tpl && tpl.content) into(tpl.content.querySelector("#volPanel"));
  }

  function bindVolumeUi() {
    document.addEventListener("input", function (e) {
      var t = e.target;
      if (!t || t.id !== "voiceVol") return;
      volVoice = clamp01((+t.value) / 100);
      var out = document.getElementById("voiceVolOut");
      if (out) out.textContent = t.value + "%";
      applyVoiceGain();
      if (playing && playing.audioEl && !(playing.nodes && playing.nodes.length)) {
        playing.audioEl.volume = clamp01(isMuted() ? 0 : volVoice);
      }
    });
  }

  function wrapAudio() {
    if (typeof applyVolumes === "function" && !applyVolumes.__voiceSpike) {
      var orig = applyVolumes;
      applyVolumes = function () {
        orig.apply(this, arguments);
        applyVoiceGain();
      };
      applyVolumes.__voiceSpike = true;
    }
    if (typeof closeOverlays === "function" && !closeOverlays.__voiceSpike) {
      var origClose = closeOverlays;
      closeOverlays = function () {
        stop();
        return origClose.apply(this, arguments);
      };
      closeOverlays.__voiceSpike = true;
    }
    if (typeof ensureHUD === "function" && !ensureHUD.__voiceSpike) {
      var origHud = ensureHUD;
      ensureHUD = function () {
        origHud.apply(this, arguments);
        injectVoiceSlider();
      };
      ensureHUD.__voiceSpike = true;
    }
  }

  function wrapPlayScene() {
    if (!L.playScene || L.playScene.__voiceSpike) return;
    var orig = L.playScene;
    L.playScene = function (lines, onDone) {
      emit("scene", { lineKey: null, speakerId: null, reason: "playScene" });
      return orig.apply(this, arguments);
    };
    L.playScene.__voiceSpike = true;
  }

  function hookCancel() {
    document.addEventListener("click", function (e) {
      var t = e.target && e.target.closest ? e.target.closest("#skipCutscene, #skipIntro") : null;
      if (t) stop();
    }, true);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") stop();
    }, true);
    window.addEventListener("leviathan:cutscene:skip", stop);
    window.addEventListener("leviathan:cutscene:end", stop);
    window.addEventListener("leviathan:dialogue:line", function (e) {
      var d = (e && e.detail) || {};
      if (d.lineKey) play(d.lineKey, d.speakerId);
      else if (d.who || d.text) onDialogueLine(d.who, d.text);
    });
  }

  function api() {
    return {
      play: play,
      stop: stop,
      lookup: function (who, text) { return lookup(who, text); },
      on: on,
      setVolume: function (v) {
        volVoice = clamp01(v);
        applyVoiceGain();
        var slider = document.getElementById("voiceVol");
        if (slider) slider.value = String(Math.round(volVoice * 100));
        var out = document.getElementById("voiceVolOut");
        if (out) out.textContent = Math.round(volVoice * 100) + "%";
      },
      getVolume: function () { return volVoice; },
      isPlaying: function () { return !!playing; },
      current: function () {
        return playing ? { lineKey: playing.lineKey, speakerId: playing.speakerId, kind: playing.kind } : null;
      },
      lastEvent: function () { return lastEvent; },
      events: function () { return eventLog.slice(); },
      map: map,
      gain: function () { return voiceGain; }
    };
  }

  function install() {
    if (hooked) return;
    hooked = true;
    L = window.LEVIATHAN = window.LEVIATHAN || L;
    L.voiceMap = L.voiceMap || map();
    rebuildIndex();
    wrapAudio();
    wrapPlayScene();
    injectVoiceSlider();
    bindVolumeUi();
    hookDialogue();
    hookCancel();
    L.voice = api();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", install);
  } else {
    install();
  }
})();
