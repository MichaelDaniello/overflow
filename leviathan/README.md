# Leviathan

A coastal RPG of lanterns, steam, and something old stirring beyond the
breakwater. Start in Gulvane Harbor, crew up, walk the roads between
bright towns, and listen to what the deep is saying back.

Exported from the Muse artifact build (`leviathan-coastal-town`, night
mode cycle 1: roads, not sailing) for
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

Kill-the-old-assets in this build: the PC flicker between old and new
ground was the painted-ground chunk cache (cap 30) evicting visible
chunks on wide viewports and repainting them with the old procedural
tiles. The cache is now viewport-sized with visible chunks protected,
the procedural tile painters are deleted (a baking chunk shows one
flat painted-palette tone), every HD draw's procedural fallback is
gone (shadow/glow only until its sheet lands, and all early-route
sheets preload at idle), the Gullwing draws once, and the teal market
stall is teal again. Verified at 1920x1080 and 3440x1440: zero
fallback tiles while walking the plaza; phone size holds 60 FPS.

Night mode cycle 1 in this build: the boat-and-islands traversal is
retired. The early sea is now a walkable continent — Gulvane Harbor,
Gull's Rest, Sothmere, Lantern Rock, Vharune and Hollow Crown joined by
roads, a crossroads, rest stops, signposts and road encounters. The
Gullwing stays moored in her harbor bay as home (rest aboard, expedition
fund); the old refit tiers are expedition fittings that open the dark
road (storm lanterns), the washed/marsh bridges (bridge stores) and the
drowned Crown causeways (Mk II pumps). Later shores (Cindermere,
Frostmere, Galehaven, Vaelmere, Serein, Aurelith, the verse shores) are
charted but their causeways are washed out until a later cycle. Ocean
clutter is gone: cone buoys deleted, stone portals and trade boards no
longer draw in water or on unrisen shores, lamps/signs/props standing in
water swept. Saves migrate: a sailing save (or one from a washed-out
shore) wakes on foot at the nearest town gate, flags and gear intact.
Verified by BFS + collision-steered walks per tier, clutter audit (zero
in early water), save-migration cases, and probe screenshots.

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
    game/               172 modules, one per <script> block of the artifact
                        build, numbered in load order: 000–010 core engine,
                        011+ one file per expansion/shore, 158 fix cycle
                        (save slots, intro),
                        159–160 HD Gulvane reskin, 161 Sothmere HD,
                        162 Lantern Rock biome, 163 Vharune biome,
                        164 dock departure fix,
                        165 HD completion, 166 playtest fix cycle II,
                        167 FPS meter, 168 perf pass,
                        169 Hollow Crown biome,
                        170 real-spacing pass (early route),
                        171 kill-the-old-assets (PC flicker fix),
                        172 night mode cycle 1 (roads continent,
                        expedition fund, ocean-clutter sweep,
                        save migration)
    assets/             the 12 HD WebP atlases, base64-embedded as JS
                        modules (see "Why base64?" below)
    standalone/
      asset-loader.js   lazy image loader: intercepts the game's
                        "assets/<name>.webp" requests and serves the
                        embedded data URI, fetching each module only when
                        the game first asks for that image
      pc.js             localStorage save-slot persistence + keyboard focus
    vendor/
      phaser-3.80.1.min.js   retained from the engine bake-off; unused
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
   - Phaser path `assets/phaser-3.80.1.min.js` → `js/vendor/phaser-3.80.1.min.js`
   - Save-panel copy: slots "are kept in this browser between visits"
   - "bundled with the artifact" → "bundled with the game"
4. Keep `js/standalone/*` and `css/standalone.css` as-is; they are not part
   of the artifact build.
5. Smoke-test: title → BEGIN EXPLORING → intro → Gulvane plaza, save to a
   slot, reload, confirm the slot is still there.
