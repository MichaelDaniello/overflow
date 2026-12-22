# Leviathan

A coastal RPG of lanterns, steam, and something old stirring beyond the
breakwater. Start in Gulvane Harbor, crew up, sail the Gullwing between
shores, and listen to what the deep is saying back.

Exported from the Muse artifact build (`leviathan-coastal-town`, Vharune biome +
dock departure fix) for
PC playtesting inside [overflow](https://github.com/MichaelDaniello/overflow).
Game behavior is identical to the artifact; the only additions are the
standalone layer described below.

Sothmere Isle and the Drowned Undercroft are HD in this build: painted
standing stones and flooded arch, Brine Wraith sprite sheet, flooded
flagstone undercroft with a spiral sanctum medallion, and state sprites
for the Tide Orb reliquary and Brass Heart (670 KB of art, lazy-loaded
on approach). Gulvane HD, all shores, saves and systems unchanged.

Lantern Rock is a full biome in this build, not just a reskin: an
expanded lighthouse islet overworld (dock, tide pools, rocky shore
paths, fishing pier, beam sweep), Maren Quill's enterable keeper's
cottage and chart room, a tide cave system beneath the rock (chambers,
treasure, Tideclamps and wraiths, a lore tablet, and a keeper's-ladder
shortcut back to the yard), and a climbable lighthouse tower with
landings, sea windows, and the lamp room. Frost Orb state sprite,
Maren's recruitment, and the storm-lantern gate are unchanged
(661 KB of new art, lazy-loaded on approach).

Vharune is a full biome in this build: an expanded bell-foundry village
(foundry yard with ringing bells and forge glow, enterable foundry
interior, the Second Bell Inn, Sefra's Stores, painted villagers,
fishing, trade board), the Sunken Choir cave system HD (flooded bell
chamber, choir stalls, the Three Bells puzzle with swinging painted
bells, Gale Orb sanctum, a bell-wraith sheet, and a founders'-ladder
shortcut back to the yard), and a new climbable bell tower above the
village — guarded mid landing, sea windows, and a great-bell choice at
the top: ring it, or just listen. Fuel-tank gate, sailing, saves and
systems unchanged (1.08 MB of new art, lazy-loaded on approach).

Dock departure fix in this build: several moorings (Gulvane, Lantern
Rock, Galehaven, and a dozen verse-shores) sat inside the hull
collision circle, so the Gullwing could turn at the dock but never
translate — stuck fast. Moorings are now audited into clear water,
boarding always starts in clear water, dock fingers don't collide
while departing, and a wedged hull can always work itself free.
Verified by held-input sailing away from and back to Gulvane,
Sothmere, Lantern Rock and Vharune, plus save/load.

Playtest layers removed in this build: the ART TEST tab, the ENGINE
BAKE-OFF (custom/Phaser slices, CURRENT ART compare, scorecard) and the
bundled Phaser payload are gone — title and menu are the clean game.
In their place, a small smoothed FPS counter sits top-centre in game,
on by default; toggle it in SETTINGS (the speaker button). Saves and
the world are untouched.

Performance pass in this build (the phone hit 4 FPS): ground-transition
feather strips are baked into cached per-chunk overlays instead of
re-composited every frame, sailing water is batched into one path per
style, ground-chunk signature checks are throttled, far-off enemies and
NPCs update at a staggered tenth rate while near ones keep full rate,
the interact prompt is cached, and resolution adapts — phones start at
a 1.5 DPR cap (desktop 2) and step down if frames stay slow, shedding
water glints and hue-filter variants while degraded. No visual or
gameplay changes at full rate; saves and the world are untouched.

## Run it

Any static file server works — no build step, no dependencies:

```sh
# from the overflow repo root
python3 -m http.server 8000
# then open http://localhost:8000/leviathan/
```

Or just open `leviathan/index.html` in a browser. Serving over HTTP is
preferred: save-slot persistence uses `localStorage`, which some browsers
restrict on `file://` pages (the game still runs; slots just won't persist).
Fonts load from Google Fonts when online and fall back to system serif/sans
offline.

## Controls

| Input | Action |
| --- | --- |
| WASD / arrow keys | Move (also: click to walk) |
| Shift | Run |
| E | Talk / use / enter |
| F | Attack |
| R | Cast (Wren's sling / slotted spell) |
| G | Crew combo (when charged) |
| H | Knife (when earned) |
| Q | Drink a potion |
| M | Menu & inventory |

Touch controls (joystick + action buttons) also work with a mouse.

## Saves

Three save slots in the menu's save panel. In this standalone build the
slots persist in the browser via `localStorage`
(key `leviathan.saveSlots.v1`), so they survive reloads on the same
browser/origin. The portable backups from the artifact build are unchanged:
**Download file** saves a slot as JSON, **Import** brings it back, and the
`LEV2.…` code at the bottom of the panel is a copy-and-paste backup that
works across builds — including back into the Muse artifact.

## Structure

```
leviathan/
  index.html            page markup + ordered <script> list (load order matters)
  css/
    game.css            game stylesheet (extracted verbatim)
    standalone.css      full-window sizing for desktop tabs
  js/
    game/               one module per <script> block of the artifact
                        build, numbered in load order: 000–010 core engine,
                        011+ one file per expansion/shore, 158 fix cycle
                        (save slots, intro), 160–161 HD Gulvane reskin,
                        162 Sothmere HD, 163 Lantern Rock biome,
                        164 Vharune biome, 165 dock departure fix,
                        166 HD completion, 167 playtest fix cycle II,
                        168 FPS meter, 169 perf pass,
                        170 Hollow Crown biome (159, the engine
                        bake-off, was removed with the playtest layers;
                        numbering kept)
    assets/             the HD WebP atlases, base64-embedded as JS
                        modules (see "Why base64?" below)
    standalone/
      asset-loader.js   lazy image loader: intercepts the game's
                        "assets/<name>.webp" requests and serves the
                        embedded data URI, fetching each module only when
                        the game first asks for that image
      pc.js             localStorage save-slot persistence + keyboard focus
```

### Why base64?

The package is pushed through tooling that only carries UTF-8 text, so the
WebP atlases ship as base64 inside `js/assets/*.js` instead of binary files.
Lazy loading is preserved: an asset module is fetched and decoded only when
the game first requests that image, exactly as in the artifact build. If the
repo later moves to normal git pushes, the images can be restored to real
`.webp` files under `assets/` and `asset-loader.js` deleted — the game code
already asks for those paths.

## Updating from the artifact build

1. Re-export: split the artifact `index.html` into `css/game.css`, the body
   markup, and one `js/game/NNN-*.js` per `<script>` block, in order.
2. Re-embed any changed `assets/*.webp` into `js/assets/<name>.js`
   (base64, wrapped at 120 chars) and update the manifest in
   `js/standalone/asset-loader.js` if files were added/removed.
3. Re-apply the standalone tweaks (the only edits to game code):
   - Save-panel copy: slots "are kept in this browser between visits"
   - "bundled with the artifact" → "bundled with the game"
4. Keep `js/standalone/*` and `css/standalone.css` as-is; they are not part
   of the artifact build.
5. Smoke-test: title → BEGIN EXPLORING → intro → Gulvane plaza, save to a
   slot, reload, confirm the slot is still there.
