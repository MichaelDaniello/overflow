# Leviathan

A coastal RPG of lanterns, steam, and something old stirring beyond the
breakwater. Start in Gulvane Harbor, crew up, walk the roads between
bright towns, and listen to what the deep is saying back.

Exported from the Muse artifact build (`leviathan-coastal-town`,
cycles 12–13: hamlet batch five + the ALIVE overhaul) for PC playtesting inside [overflow](https://github.com/MichaelDaniello/overflow).
Game behavior is identical to the artifact; the only additions are the
standalone layer described below.

Cycles 12–13 in this build: Serein/Dawn + desktop screenshot sweep
and verse hamlets batch five — Latermere (tenth verse) west of
Sothmere, Somedaymere (eleventh) north of Errata, painted road
hamlets with arrival cutscenes (new `hamlet5-npcs-hd` sheet;
eleven of twenty-five verse shores painted) (12); and the ALIVE
overhaul — footprints match the painting (building bases, chests,
followers, people), invisible walls cleared from streets, depth
fade behind buildings/canopies, soft land-edge blends, dungeon
void-black non-walkable with lit paths and widened corridors/
rooms, early-route density cut and NPCs spread, touch controls
stand down on desktop (13).

Cycle 14 in this build: in-repo audit fixes. Marsh-bridge and
east-causeway story gates are solid until expedition tier 2;
queued arrival/scout cutscenes drain on biome change and SKIP /
letterbox tear down with menus; LEV2 saves use TextEncoder,
strip combat transients, and migrate through schema v3; enemy HP
clamps at 0, Gear copy matches the continent, H is quiet before
Odessa joins, followers unstack, and the asset loader never
re-requests a data: URI as a path. Unused duplicate 159–171
leftovers and the Phaser vendor file are gone. `174-music-overhaul.js`
and the 14 missing HD art modules stay as 404s until Muse re-export.

Cycles 9–11 in this build: no tap-to-move (joystick/buttons/keys
only) and props on their own terrain with a guard that also clears
suppressed props' solids (9); the 2026-12-22 playtest audit batch —
cutscene HUD stands down, NEXT advance, Elowen names the Orb-runner,
Serein loot/enemy/prompt fixes, follower separation, stale sailing
text swept, objective flags backfilled on foot (10); and Tern's
fresh-eyes reassessment — opening placement on the floorboards,
wider follower marks, mobile prompt clear of the action buttons,
title backdrop over the fountain (11). Wick built cycles 1–10 and
parted ways; Tern maintains from 11.

Cycle 8 in this build: the old-art purge. An audit script enumerated
every canvas draw path in the game; every path that still painted flat
procedural shapes — the home interior, the beach-shade double-draw
under the painted umbrellas, campfires, boards, bunting, shore tint
ovals, crystal triangles, castle rectangles, gull chevrons, and the
procedural base functions the painted layers delegated down to — was
removed or replaced with painted atlas art by codemod across the
earlier modules, with module 180 as the painted substitute library
those paths now call. Two new atlases ship with it
(`purge-props-hd`, `home-interior-hd`); effects (shadows, glows,
motes, snow, sparks, markers) stay effects. Saves untouched.

Night mode cycle 7 in this build: verse hamlets batch four —
Nextmere (eighth verse) south of Tendermere over the tomorrow
causeway, Aftermere (ninth verse) east of Vharune over the afterward
causeway, each a painted road hamlet gated by its verse with an
arrival cutscene (new `hamlet4-npcs-hd` sheet); nine of the
twenty-five verse shores are now painted Listening Road hamlets,
Latermere and Somedaymere stay charted beyond washed-out lanes.
Elowen is painted, and the early route (opening → Gulvane →
Sothmere → Lantern Rock) has a step-by-step objective chain and
signposts that point, in Wren's hand.

Night mode cycle 6 in this build: verse hamlets batch three — the
chain Bloomfall began walks home. Tendermere (sixth verse) is a
painted road hamlet east of the crossroads over the hearth
causeway, Keptmere (seventh verse) west of the south road down
the kept lane, each gated by its verse with an arrival cutscene.
Romance road camps, second set: three staged, regard-gated
Captain/Wren cutscenes at any road rest stop. Spacing audit of
the early route thinned the Gull's Rest tree cluster (the worst
jam) and cleared continent dressing off both hamlet sites.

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

Night mode cycles 2–5 in this build: the east causeways (Frostmere,
Cindermere) and a real cutscene system with the wake-up opening
(cycle 2); the south causeways (Galehaven, Castle Vaelmere, Port
Serein) and the music overhaul (cycle 3); the dawn causeway to
Aurelith and Listening Road hamlets batch one — Vesperine, Bloomfall,
Marginalia (cycle 4); and batch two — Errata over the correction
causeway, Remainder over the wild causeway, each gated by its verse,
painted folk/foes/buildings, arrival cutscenes (cycle 5). Cycle 5
also carries a painted-biome performance pass (spatial prop buckets
in the renderer, shore-flip-gated road re-asserts, cached sign
plaques) and fixes the Squall Caves coffer duplicating Sanna's
Tempest Charm (it now holds the Squall Charm). This export refresh
brings the package fully in sync with the artifact: modules 176–177,
the aurelith/hamlet/south-foes/painted-icons asset modules, and a
complete asset-loader manifest (the south/serein sheets were missing
from it, so those images 404'd in overflow).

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

Headless playtest (desktop 1280×800 and mobile 390×844) lives in
`leviathan/test/`. From that directory: `npm install && node playtest-audit.mjs`
(needs Chrome or `CHROME=/path/to/chrome`).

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
    game/               186 modules, one per <script> block of the artifact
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
                        save migration),
                        173 cycle 2 (east causeways + cutscenes),
                        174 music overhaul (script tag kept; file is
                        re-exported from Muse separately), 175 cycle 3
                        (south causeways), 176 cycle 4 (dawn causeway +
                        Listening Road batch one), 177 cycle 5
                        (Listening Road batch two + perf pass),
                        178 cycle 6 (home-water hamlets + road
                        camps), 179 cycle 7 (Nextmere/Afternere +
                        early-road objectives), 180 cycle 8
                        (old-art purge substitute library; the
                        purge itself is a codemod across the
                        earlier modules),
                        186 cycle 14 (audit fixes: story gates,
                        cutscene queue, save codec lives in 011)
    assets/             the 43 HD WebP atlases, base64-embedded as JS
                        modules (see "Why base64?" below)
    standalone/
      asset-loader.js   lazy image loader: intercepts the game's
                        "assets/<name>.webp" requests and serves the
                        embedded data URI, fetching each module only when
                        the game first asks for that image. Data URIs
                        are never re-requested as relative paths.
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
   of the artifact build. `index.html` must load
   `js/standalone/asset-loader.js` before the game modules (it
   intercepts the `assets/*.webp` requests) and `js/standalone/pc.js`
   after them.
5. Smoke-test: title → BEGIN EXPLORING → intro → Gulvane plaza, save to a
   slot, reload, confirm the slot is still there.
