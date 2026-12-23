/* Leviathan standalone asset loader.
 *
 * The game code requests images as "assets/<name>.webp" (the layout of the
 * Muse artifact build). In this repo package the WebP files are embedded as
 * base64 in js/assets/<name>.js so the whole tree is UTF-8 text and can be
 * pushed through tooling that cannot carry binary files.
 *
 * This shim intercepts Image src assignments for those paths, lazily loads
 * the matching asset module the first time each image is requested (so
 * decode timing matches the artifact build: nothing is fetched or decoded
 * until the game asks for it), then sets the real data: URI, which fires
 * the image's normal load/error handlers.
 */
(function () {
  "use strict";

  var MANIFEST = {
    "assets/aurelith-npcs-hd.webp": "js/assets/aurelith-npcs-hd.js",
    "assets/aurelith-props-hd.webp": "js/assets/aurelith-props-hd.js",
    "assets/bell-wraith-hd.webp": "js/assets/bell-wraith-hd.js",
    "assets/brine-wraith-hd.webp": "js/assets/brine-wraith-hd.js",
    "assets/captain-hd.webp": "js/assets/captain-hd.js",
    "assets/captain-walk-hd.webp": "js/assets/captain-walk-hd.js",
    "assets/cindermere-props-hd.webp": "js/assets/cindermere-props-hd.js",
    "assets/east-foes-hd.webp": "js/assets/east-foes-hd.js",
    "assets/east-npcs-hd.webp": "js/assets/east-npcs-hd.js",
    "assets/frostmere-props-hd.webp": "js/assets/frostmere-props-hd.js",
    "assets/gullwing-hd.webp": "js/assets/gullwing-hd.js",
    "assets/gulvane-buildings-hd.webp": "js/assets/gulvane-buildings-hd.js",
    "assets/gulvane-ground-hd.webp": "js/assets/gulvane-ground-hd.js",
    "assets/gulvane-inn-hd.webp": "js/assets/gulvane-inn-hd.js",
    "assets/gulvane-npcs-a-hd.webp": "js/assets/gulvane-npcs-a-hd.js",
    "assets/gulvane-npcs-b-hd.webp": "js/assets/gulvane-npcs-b-hd.js",
    "assets/gulvane-plaza-hd.webp": "js/assets/gulvane-plaza-hd.js",
    "assets/gulvane-props-hd.webp": "js/assets/gulvane-props-hd.js",
    "assets/hamlet-npcs-hd.webp": "js/assets/hamlet-npcs-hd.js",
    "assets/hamlet2-npcs-hd.webp": "js/assets/hamlet2-npcs-hd.js",
    "assets/hamlet3-npcs-hd.webp": "js/assets/hamlet3-npcs-hd.js",
    "assets/hamlet4-npcs-hd.webp": "js/assets/hamlet4-npcs-hd.js",
    "assets/hamlet5-npcs-hd.webp": "js/assets/hamlet5-npcs-hd.js",
    "assets/hollow-props-hd.webp": "js/assets/hollow-props-hd.js",
    "assets/home-interior-hd.webp": "js/assets/home-interior-hd.js",
    "assets/lantern-chartroom-hd.webp": "js/assets/lantern-chartroom-hd.js",
    "assets/lantern-props-hd.webp": "js/assets/lantern-props-hd.js",
    "assets/painted-icons-hd.webp": "js/assets/painted-icons-hd.js",
    "assets/purge-props-hd.webp": "js/assets/purge-props-hd.js",
    "assets/serein-props-hd.webp": "js/assets/serein-props-hd.js",
    "assets/shared-items-hd.webp": "js/assets/shared-items-hd.js",
    "assets/sothmere-props-hd.webp": "js/assets/sothmere-props-hd.js",
    "assets/south-foes-hd.webp": "js/assets/south-foes-hd.js",
    "assets/south-npcs-a-hd.webp": "js/assets/south-npcs-a-hd.js",
    "assets/south-npcs-b-hd.webp": "js/assets/south-npcs-b-hd.js",
    "assets/south-props-hd.webp": "js/assets/south-props-hd.js",
    "assets/tideclamp-hd.webp": "js/assets/tideclamp-hd.js",
    "assets/undercroft-ground-hd.webp": "js/assets/undercroft-ground-hd.js",
    "assets/vharune-foundry-hd.webp": "js/assets/vharune-foundry-hd.js",
    "assets/vharune-npcs-hd.webp": "js/assets/vharune-npcs-hd.js",
    "assets/vharune-props-hd.webp": "js/assets/vharune-props-hd.js",
    "assets/warden-hd.webp": "js/assets/warden-hd.js",
    "assets/wren-hd.webp": "js/assets/wren-hd.js",
    "assets/wren-walk-hd.webp": "js/assets/wren-walk-hd.js"
  };

  var pending = {}; // path -> [callbacks]

  function loadAsset(path, done) {
    window.__leviathanAssetData = window.__leviathanAssetData || {};
    if (window.__leviathanAssetData[path]) { done(window.__leviathanAssetData[path]); return; }
    if (pending[path]) { pending[path].push(done); return; }
    pending[path] = [done];
    var s = document.createElement("script");
    s.src = MANIFEST[path];
    s.onload = function () {
      var uri = window.__leviathanAssetData[path] || null;
      var cbs = pending[path] || [];
      delete pending[path];
      cbs.forEach(function (cb) { cb(uri); });
    };
    s.onerror = function () {
      var cbs = pending[path] || [];
      delete pending[path];
      cbs.forEach(function (cb) { cb(null); });
    };
    document.head.appendChild(s);
  }

  var proto = window.HTMLImageElement && HTMLImageElement.prototype;
  var desc = proto && Object.getOwnPropertyDescriptor(proto, "src");
  if (!desc || !desc.set || !desc.get) return; // very old browser: leave native behavior

  Object.defineProperty(proto, "src", {
    configurable: true,
    enumerable: desc.enumerable,
    get: function () { return desc.get.call(this); },
    set: function (value) {
      var v = String(value == null ? "" : value);
      // Never treat a data: URI (or a huge payload the browser resolved as a
      // path) as a relative asset request — that 414s local servers/proxies.
      if (!v || v.indexOf("data:") === 0 || /(?:^|[/?#])data:image/i.test(v) || v.length > 2048) {
        desc.set.call(this, value);
        return;
      }
      // Normalize: game code uses plain relative "assets/x.webp"; Phaser may
      // resolve it against the page URL before assigning.
      var key = null;
      if (MANIFEST[v]) key = v;
      else {
        for (var k in MANIFEST) {
          if (v.slice(-(k.length + 1)) === "/" + k) { key = k; break; }
        }
      }
      if (!key) { desc.set.call(this, value); return; }
      var img = this;
      loadAsset(key, function (uri) {
        if (uri) {
          desc.set.call(img, uri);
        } else {
          // Asset module failed to load: fall back to the literal path so
          // the game's own onerror handling runs exactly as in the artifact.
          desc.set.call(img, key);
        }
      });
    }
  });

  // Exposed for debugging / verification.
  window.__leviathanAssets = {
    manifest: MANIFEST,
    loaded: function () {
      return Object.keys(window.__leviathanAssetData || {});
    }
  };
})();
