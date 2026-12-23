/* Leviathan voice map — data only.
 *
 * Each mapped line has a speakerId + lineKey (e.g. wren.harbor_greet_01).
 * `src` is a URL, relative path, or data: URI for a real recording
 * (.mp3 / .ogg / .wav). Leave it null/empty to use the speaker's
 * placeholder timbre until a take exists.
 *
 * Callers never change: drop a file in, set `src`, done.
 * Unmapped dialogue is a silent no-op (the runtime never blocks).
 */
(function () {
  "use strict";

  var MAP = {
    version: 1,
    speakers: {
      wren: {
        id: "wren",
        displayName: "Wren Halloway",
        aliases: ["Wren Halloway", "Wren Halloway — your crew"],
        timbre: { type: "triangle", freqs: [392, 494, 587, 659], filterHz: 2200 }
      },
      home: {
        id: "home",
        displayName: "Home",
        aliases: ["Home", "Gulvane Harbor"],
        timbre: { type: "sine", freqs: [196, 247, 294], filterHz: 980 }
      }
    },
    lines: {
      "home.dawn_01": {
        speakerId: "home",
        lineKey: "home.dawn_01",
        text: "Dawn, and the house smells of broth and lamp oil. Upstairs, the captain of the Gullwing is asleep on his feet beside his own bed, in his own house, with a letter sealed in blue wax on the desk and absolutely no intention of waking up for it.",
        src: null,
        placeholder: "blip"
      },
      "wren.wake_01": {
        speakerId: "wren",
        lineKey: "wren.wake_01",
        text: "Up. The mail packet's gone, the letter's read itself twice out of boredom, and your mother has made enough breakfast for a crew of six. There are two of us, captain. Two.",
        src: null,
        placeholder: "blip"
      },
      "wren.harbor_greet_01": {
        speakerId: "wren",
        lineKey: "wren.harbor_greet_01",
        text: "Gullwing's still floating, town's still standing, and I only had to chase two gulls off your hat. Good start.",
        src: null,
        placeholder: "blip"
      },
      "wren.harbor_greet_02": {
        speakerId: "wren",
        lineKey: "wren.harbor_greet_02",
        text: "Sothmere's southwest, under the standing stones. Split what we earn, put the rest toward her refit. I'll keep the sling loose and the chart dry.",
        src: null,
        placeholder: "blip"
      }
    }
  };

  var L = window.LEVIATHAN = window.LEVIATHAN || {};
  L.voiceMap = MAP;
})();
