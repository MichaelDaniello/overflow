# Dialogue & Character Life

Bring people into the room. Not lore. Not a twelve-box dump about
humming relics. And not a timid fade-to-black where nobody wants
anybody.

Romance is a **core pillar**, not a side quest with a heart
floater. Final Fantasy VII is remembered for Cloud, Tifa, and
Aerith — the night under the Highwind, the words that would not
come, the flower girl the plot actually kills. Romeo and Juliet
is two people whose restraint and appetite occupy the same
balcony. Leviathan has to hit that voltage: slow-burn sideways
truth-telling that *builds* pulse, tension, longing, and then
breaks — unmistakable intensity, jealousy, devotion,
vulnerability — when the kettle and the strap are no longer
enough. Hide the meter. Do not hide the wanting.

Leviathan already has the bones: `showDialogue` / `showChoices` in
`008`+`011`, letterboxed `playScene({who, text, choice?})`, staged
`L.cutscenes.play` steps (`cam` / `wait` / `move` / `face` / `emote` /
`say`) in `173`, visit counters on `P.q.talk`, one-shot flags on
`P.q.scenes`, regard on `P.q.aff`, and Wren aboard from frame one
(`P.wrenJoined: true` in `003-game-state.js`). This document is how
those bones start carrying *life* — subtext, hands, silence, heat,
and rooms that remember you — without a framework, without rewriting
the cutscene queue (PR #22) or the voice spike (PR #23).

**Canon anchors.** Everything below is proven against two things:

1. **Wren Halloway** — starting crew, scout, slinger, former
   Orb-runner. Grew up with the captain in Gulvane Harbor
   (inseparable since nine; Elowen's jam; Mother Hessa looking out
   for them). Dry, grounded, warm, fiercely loyal, fearless.
   Says true things sideways. Bumps shoulders as punctuation.
   Refrain: *"Together, as always."* That refrain is a love line
   wearing work clothes.
2. **The Vell library** — a new enterable interior that must feel
   like a person lives there, not like a quest-giver with a bookshelf
   glued on. Wren walks in already hooked: the satchel, the ear for
   humming relics, the allergy to anyone explaining the deep in
   complete sentences. Pelline is not wallpaper; she is a third
   gravity in the room.

No HUD romance meter. Journal hearts stay what they already are:
crew & kin regard, five glyphs, unlabeled as romance. Camp gates
(`camp1`–`camp6`) keep using raw `P.q.aff["Wren Halloway"]` in code
and never surface the number. The player should feel the
relationship getting hotter because a hand almost lands, a look
holds, a joke fails — not because a bar filled.

---

## 0. What already works (do not reinvent)

| System | Where | Contract |
| --- | --- | --- |
| Dialogue box | `008-hud-toast-dialogue.js` `showDialogue(name, lines[], onDone)` | One speaker name, a queue of strings, NEXT/CLOSE. Fires `SFX.blip()` per advance. |
| Choices | `011` `showChoices(name, prompt, choices, onDone)` | `{label, effect?, reply?}`. `effect()` may return reply lines. |
| Letterbox scenes | `011` `playScene(lines, onDone)` + `sceneOnce(key, lines)` | `{who, text, choice?}`. Queues if busy. Sets `body.scene`. |
| Scene flags | `P.q.scenes` bool map | Keys **must be &lt; 40 chars** (`sanitizeSave` `boolMap`). `sceneOnce` writes the flag *before* the scene plays. |
| Talk / visit counters | `P.q.talk` number map | `faceNpc` increments `P.q.talk[n.name]`. Free keys like `"#vesperLamps"` already exist. Also **&lt; 40 chars**. |
| Regard | `P.q.aff[displayName]` int | `aff(name, n)` pops a heart floater. Journal renders `min(5, n)` hearts. Camps gate on the raw integer (camp4 = 10, camp5 = 16, camp6 = 22). |
| Staged cutscenes | `173` `L.cutscenes.play(id, steps, onDone)` | Steps: `cam`, `wait`, `fn`, `emote`, `move`, `face`, `say`, `camFollow`. `say.choice` delegates to `playScene`. |
| Road camps | `173` camp1–3 sequential; `178` camp4–6 regard-gated after `camp3` | Rest-stop interactables. Silent / physical / sideways choices already in the copy. |
| Voice spike | PR #23 `LEVIATHAN.voice` | `play(lineKey, speakerId)`, `stop()`, CustomEvents. Observes `#dialogue`. Unmapped = silent no-op. |
| Cutscene queue | PR #22 `drainScenes(queuedOnly)` | Dedupes by first `who\|text`. Drains on biome change. Letterbox + `#skipCutscene` tear down on menu/SAVE. |

Wren's current talk in `011` is a **stage ladder** (harbor → island →
undercroft → Tide Orb → Maren → Hollow → Deep → Heart → Warden →
finale) plus a choice every third talk. That ladder is the *plot
weather*. It is not character life. Character life is what she does
with her hands while the weather sits in the room — and whether
those hands want to stay.

---

## 1. Romance, pulse, and intensity (core pillar)

Do not tap-dance. A great RPG story is a love story that the world
is trying to kill. Cloud/Tifa/Aerith is not a dating-sim bracket;
it is three people whose wanting changes what Midgar *means*.
Romeo and Juliet is not "two teenagers talk cute"; it is appetite
so loud the families have to answer with graves. Leviathan's
deep is already listening. Give it something worth overhearing.

Sideways talk, satchel-mending, and "together, as always" are the
**engine**. They are not the destination. The destination is a
player who would restart the undercroft rather than leave Wren
behind, and who feels it in the chest when Maren rolls a chart
with a heart disguised as a compass rose.

### 1.1 Pulse is authored. Meters are plumbing.

`P.q.aff` gates camps. It does not *perform* the romance. The
journal's five hearts are kin-regard, unlabeled. Never add a
"Wren romance" bar, never grey a choice with `+2/10 to unlock`,
never have a character congratulate the player on a rank.

**Pulse** lives in the beat:

| Temperature | What the player should feel | Authoring rule |
| --- | --- | --- |
| `heat: "banked"` | Loyalty, banter, the long way past the door. Wanting is present and unnamed. | Default. Sideways, business, silence. Most Vell visits, camp1–3. |
| `heat: "rising"` | Tension in the gap: a look that holds, a joke that doesn't land, a hand that almost. | At least one `rising` beat in every camp4+ scene and every Vell crack-open. Pause longer. Do not explain. |
| `heat: "break"` | The sideways habit **fails**. Intensity, jealousy, devotion, or vulnerability that cannot be walked back. | Rare. One-shot via `sceneOnce`. Spoken to the person, not the strap. `delivery: "raw"` or `"fierce"`. Then the kettle, because they still have to live. |

Add `heat` to the beat object (3.1). Never render it. Writers and
voice direction use it the way they use `subtext`. A scene that
stays `banked` forever is a friendship pamphlet. A scene that
`break`s on first talk is a cutscene wearing a crush.

Camp copy already has pulse if we stop treating it as cute:

- camp4: *"The lantern is warm in your hand. Her hair smells of
  woodsmoke and plum."* That is not flavor text. That is the body
  in the scene. Hold it. Do not rush the choice.
- camp5: jam, the accidental hand, *"The friend appreciates—"*
  She stops. That stop is `rising`. Do not fill it.
- camp6: she changes the arrangement and asks if the captain has
  an objection. The current replies are good and **too safe** if
  they are the last word. After `"Together, as always."` she
  stays. Author a later **break** (see 1.3) that spends the
  capital those camps mint.

### 1.2 Multiple bonds, real gravity (not a bracket)

FF7 works because Tifa and Aerith are both love stories. Ranking
them on a spreadsheet would have made the Highwind cheap. Leviathan
runs the same way: several people the captain could lose sleep
over, none of them a DLC date.

| Bond | Gravity | What it wants | What it is not |
| --- | --- | --- | --- |
| **Wren Halloway** | Primary. Childhood, Orb-runner, first watch, the dungeon rule. Inseparable since nine. The player should know this is a love story from the way she takes the long road past the captain's door. | Devotion under fire. To be walked *beside*, not ahead. To have the refrain said as a vow. | "Best friend who might maybe." Do not keep her in the friend zone as house style. Sideways is how she *starts*. It is not a ceiling. |
| **Maren Quill** | Real. The keeper who broke her own rule for this crew. Charts, lantern, the heart she turns into a compass rose (camp2). Intellectual and romantic in the same hand. | To be off the tower *with* someone. To write the blank together. | A consolation prize if Wren is locked. If the player leans Maren, Wren *feels* it (1.4). If they don't, Maren is still a person whose leaving the east light was a love act toward the voyage. |
| **Archivist Pelline** | Charged, not a third dating track. She kept Wren's folio because she liked the hand. She houses the mystery Wren hears. Stillness is her charisma. | To be taken seriously as a mind, and — if the player stays in the library after hours — to be looked at. | A checklist romance. No "Pelline rank 5 unlocks date." One earned after-hours beat if regard + visits + `vellAfter` line up. Spark, not a route map. |

**Rule:** other bonds make Wren's story *denser*, not diluted.
Aerith's death is worse because Tifa is also there. A Vell night
where Pelline stamps a folio and Wren's mending speeds up is
jealousy with a plot, not a minigame.

Do not force a exclusive lock in v1. Do not advertise a harem.
Let the player walk toward someone; let the others notice; let
the noticing have a body (a chart closed too carefully, a strap
tugged too tight, a kettle lid that misses).

### 1.3 The break — when restraint fails

Author **break beats**. Gate them hard. Spend them once. They
should be unmistakable: the player does not wonder if this was
friendship.

**Devotion (post-camp6, after a faint or a close fight):**

```js
{
  id: "wren.break.devotion",
  speakerId: "wren",
  who: "Wren Halloway",
  heat: "break",
  delivery: "fierce",
  business: "Both hands on you. Not a bump. She is counting your pieces, the way Elowen asked, and she is not joking.",
  text: "We watch everything, and we leave together. That is not a scout's rule. That is me. I will not leave you in a key I don't know. Say it back.",
  subtext: "The refrain without the armor. If they hesitate she will kiss them or kill the next Tideclamp, possibly both.",
  pauseMs: 800,
  choice: [
    { kind: "silence",  label: "(Say it with your mouth on hers.)" },
    { kind: "business", label: "(Pull her in. Count her pieces too.)" },
    { kind: "sideways", label: "“Together, as always.”" }
  ]
}
```

The silence option here is not "let the shelf finish." It is a
physical vow. `kind: "silence"` can be the hottest door in the
menu. Use it.

**Vulnerability (Vell, after hours, `vellCrack` spent, bomb
aftermath — she looks at you and does not look away):**

```js
{
  id: "wren.break.look",
  speakerId: "wren",
  who: "Wren Halloway",
  heat: "break",
  delivery: "raw",
  business: "Satchel on the floor. For once she is not holding it. Firelight, lamp oil, a shelf still wrong in the wall.",
  text: "I have been in love with you since the sail locker, captain. I was nine and I already knew the short road wasn't washed out. I am tired of talking to the strap about it.",
  subtext: "No joke after. If a joke comes, it is a breath, not a dodge: “Eat. Then tell me if the captain has an objection.”"
}
```

That is a one-shot. `sceneOnce("wrenSailLocker")`. Later scenes
may *live in the weather of it* (she takes your watch without
asking; she sleeps in reach) but they do not re-deliver the
sentence.

**Longing without the speech** is still intensity: a `rising`
business-only beat where she almost says it and goes back to the
needle. Those are legal and frequent. They are not a substitute
for ever letting her say it.

### 1.4 Jealousy, rivalry, the third person in the room

Jealousy is adult, brief, and specific. Not sitcom, not a
stat-off.

Vell, Maren present, Wren at the table:

```js
{
  id: "vell.wren.chart",
  speakerId: "wren",
  who: "Wren Halloway",
  heat: "rising",
  delivery: "dry",
  business: "Mending faster than the stitch wants. Does not look at Maren's lantern on Pelline's desk.",
  text: "Keeper's charting the west wall. Tell her it's G. Tell her I already did. Twice.",
  subtext: "She is not angry at Maren. She is angry that someone else is allowed to stand in a hum with you. The strap takes it."
}
```

A later break, if the player has been leaning Maren (`marenRegard()
>= 10` and camp3 done) while Wren is at 16+:

```js
{ delivery: "raw", heat: "break",
  text: "I know that compass rose, Maren. I know what you turned it from. I'm still here. That's the problem with me.",
  business: "Looks at the captain, not at Maren. Shoulder-bump withheld. That withholding is the line." }
```

Pelline's version is quieter: she files Wren's folio on the desk
the captain is using. Ink-thumb. No speech. Wren's next bark is
half a second late. Count that as a beat.

### 1.5 High stakes — the world tests the vow

Romance that cannot survive a dungeon is cosplay. Wire the
break to existing systems:

- **Dungeon rule as love line.** `"We watch everything, and we
  leave together"` is already canon (`009`, `011`, Deep). On a
  `break` flag, deliver it `fierce` when HP is low or a follower
  is down — not as tutorial text.
- **Faint / Hessa's inn.** If the captain wakes at the Drowned
  Bell (`009`), Wren is there. One `rising` or `break` beat
  instead of the current broth line. Elowen's "same number of
  pieces" comes due.
- **The story bomb (§6.2).** The off-G shelf is a plot event
  *and* a relationship event. Wren's `"That's not G"` is fear for
  the captain's ear as much as for the mystery. Offer
  `"Together, as always."` as a vow, not flavor.
- **Maren's charts end at the Crown.** If the party walks that
  blank, a Maren `rising` beat: she is afraid of the uncharted
  *with you in it*. That is romance. Chart it.

If a draft of a "romance scene" could be cut without changing a
fight, a faint, or a bomb, it is not high-stakes yet. Put a body
in danger, or a third person in the doorway, or a key that isn't
G. Then let them choose each other.

---

## 2. Character appeal & presence

Classic JRPG casts work because you want to look at them, stand
next to them, and hear them say your name. Cloud's sword is a
silhouette. Tifa's stance is a promise. Aerith's jacket and staff
read at the far end of the slums. Leviathan's people have to be
**genuinely attractive, charismatic, and super cool** the moment
they walk onscreen — not "a companion with stats," not a lore
mouthpiece with a pretty portrait taped on later.

Appeal is an authoring contract across four layers that must
agree. If one layer is cowardly, the character goes flat.

### 2.1 Four layers, one magnet

| Layer | Leviathan hook | Job |
| --- | --- | --- |
| **Silhouette / prop** | Read at follower-distance on the HD walk cycle. One object that *is* them. | Wren: worn Orb satchel + sling, green cloak. Maren: storm lantern + chart case, keeper teal. Pelline: ledger stamp + ink-thumb, kettle steam. If you can swap the prop and the character still reads, the silhouette failed. |
| **HD sprite / portrait** | `wren-hd.js` / `wren-walk-hd.js` already carry the satchel. Future portraits (talk box, letterbox) share that silhouette: three-quarter, prop in frame, not a school photo. | Paint *attitude*, not symmetry. Wren's default is not-looking-at-you. Maren's is tongue-between-teeth over a chart. Pelline's is a glance over a ledger that has already decided you. Attractiveness is competence plus the specific thing the camera loves (camp4 already knows Wren's hair in woodsmoke). |
| **Physical `business`** | §3.2. Hands, eyes, posture, the prop in motion. | This is how cool walks. Wren mends in a hum. Maren weights a chart with a cup. Pelline's kettle lid is an eighth-turn. A character who stands still with their arms down is not in Leviathan yet. Entrance beat: **business before speech** the first time they take a room. |
| **Voice timbre / `delivery`** | PR #23 `speakers[].timbre` + beat `delivery`. Wren's placeholder already sits on G–B–D–E (`392, 494, 587, 659`) — she *is* the world's key. | Magnetism is audible. Dry and sideways are her cool. `raw` / `fierce` are the nights the player remembers. Maren: lower, lamp-warm, precise (do not reuse Wren's triangle). Pelline: dry stamp, less air, no sparkle. A mistaken room-blip on a silence beat still fails; a spoken line with the wrong timbre fails *as character*. |

**Cool is specific.** Wren is cool because she re-routed a run to
walk past a door and will not say why, because she checks a
humming relic the way other people check a blade, because
*"Maren's charts end at the Crown; Wren's nerve ends nowhere
I've found."* Maren is cool because she kept the east light
eleven years and then packed a satchel that was already packed.
Pelline is cool because she filed the Listening Deep as
furniture and almost got away with it.

**Attractive is specific.** Write the camera, not a body
checklist. Firelight on the satchel strap. The lantern under
Maren's face in the chart room. Ink on Pelline's thumb when she
finally looks up. The look that holds a second too long (§1.3).
Camp4's plum and woodsmoke. If a description could fit any
companion in any RPG, delete it.

### 2.2 Entrance beat — they own the frame

First time a major character takes a room (including every Vell
first-visit and every camp), the first beat is **them**, not the
narrator explaining them.

```js
{ id: "vell.v1.wren.enter",
  speakerId: "wren",
  who: "Wren Halloway",
  heat: "banked",
  business: "Already at the west table. Satchel on her knee, sling across the chair like it lives here. She does not look up. She knows it's you by the floorboards.",
  pauseMs: 600 }
```

Then she speaks, or doesn't. Either way the player has already
fallen a little in love with the way she occupies a library.
That is presence.

Followers on the road: the satchel and lantern must read in the
walk sprite (they do). Do not add a second prop that fights the
silhouette. Emotes (`heart`, `note`, `bang` in `173`) are
punctuation, not personality. Personality is the idle: Wren
checks a strap; Maren checks a heading.

### 2.3 Voice as charisma

When `LEVIATHAN.voice` plays a line, `delivery` should eventually
color the placeholder (filter, pace) and the actor brief:

| `delivery` | Wren | Maren | Pelline |
| --- | --- | --- | --- |
| `dry` / `sideways` | Default cool. Almost amused. | Rare; she is too exact to be dry. | Default. |
| `warm` | Unarmored, still short. Smile in it. | Chart-margin soft. | Almost never; if it happens, it's the after-hours beat. |
| `raw` | Break. Breath on the first word. No joke. | The tower-leaving sentence, if it ever comes again. | "I liked her hand," unfiled. |
| `fierce` | Dungeon vow. Protect. | Weather she will not chart around. | Unused. She does not shout. |

`subtext` ships with every `raw`/`fierce` line. Actors who only
get `text` will play Wren cute. She is not cute. She is lethal
and in love.

### 2.4 Cast test

Before a character ships as "major":

- [ ] Silhouette reads with the prop at follower distance.
- [ ] HD sheet and any portrait agree on that prop and on a default
      attitude (not-looking, tongue-on-chart, glance-over-ledger).
- [ ] First beat in a new room is business, not biography.
- [ ] At least one `rising` or `break` relationship beat exists
      *or* is gated and written, not "we'll add romance later."
- [ ] Voice timbre is not a clone of Wren's G-major stack.
- [ ] A player could have a crush on them from a silent walk
      across Gulvane plaza. If not, the sprite and the idle are
      wrong, and no amount of lore will fix it.

---

## 3. Dialogue data format

### 3.1 The beat object

A **beat** is one authored unit the player can sit with. Compatible
with today's `{who, text, choice}` so `playScene` can consume a
subset without waiting on a rewrite. New fields are additive.
Vanilla JS object, no schema library, no JSON-on-disk required —
author in the same IIFE style as `CAMP_BEATS` / `CAMP6`.

```js
/* canonical beat — every field optional except id + speakerId */
{
  id: "vell.v1.wren.strap",          // stable; used as default lineKey
  speakerId: "wren",                 // voice-map speaker, never the display string
  who: "Wren Halloway",              // what the box paints (aliases in voice-map)
  lineKey: "wren.vell_strap_01",     // voice lookup; defaults to id

  text: "Don't. It's holding.",      // spoken. omit or "" = no speech
  business: "Doesn't look up. Needle, waxed thread, the worn strap of the Orb satchel across her knee.",
  delivery: "dry",                   // see 3.3
  heat: "banked",                    // banked | rising | break — NEVER rendered; see §1
  subtext: "She is not talking about the strap.",  // NEVER rendered

  silence: false,                    // true = this beat IS the pause
  pauseMs: 0,                        // hold before advance is offered; silence beats use this
  ambient: null,                     // { hum: "G", cue: "vell.shelf.tick", gain: 0.25 }

  interruptible: true,               // NEXT/E can cut this beat short
  cutOff: false,                     // next beat (or a micro-choice) may talk over this one

  choice: null                       // micro-choice block, see 3.5
}
```

**Compatibility shim.** A legacy `playScene` line `{who, text, choice}`
is a beat with `speakerId` inferred from `who` via `voice-map`
aliases, `lineKey` absent (observer falls back to text match), and
no `business` / `silence`. New content authors beats. Old content
keeps working.

**What the player sees.**

| Fields present | Box | Voice |
| --- | --- | --- |
| `text` only | Name + line, as today | `LEVIATHAN.voice.play(lineKey, speakerId)` |
| `business` + `text` | Name + *italic business* above the spoken line | Voice on `text` only |
| `business` only | Name dim, italic business, no spoken line | **Do not play.** No blip. (`skipVoice: true` implied) |
| `silence: true` | Name stays; body is an em-dash or empty; NEXT appears after `pauseMs` | **Do not play.** Optional `ambient` only |
| `choice` | Today's choice panel, after the beat's text/business resolves | Stop voice before the panel shows |

`subtext` is writer/TTS direction. If it ever appears in `#dlgText`,
the implementation is wrong.

### 3.2 `business` — stage action as a first-class beat

Physical business is how Leviathan already tells the truth (camp4:
Wren mends the strap and talks to it; camp6: she stops *beside* you
instead of half a step ahead). Make it a field so we stop stuffing
stage directions into `who: "The road camp"` paragraphs.

**Rules.**

- Business is *present tense, third person, one breath.* Hands, eyes,
  posture, a prop. Not a novelization.
- A beat may be business-only. That is a complete beat. Count it.
- Recurring props are character: Wren's satchel strap, Maren's chart
  weight, the Vell kettle, the librarian's ledger stamp. If a scene
  has no prop in someone's hands, ask why they opened their mouth.
- Do not write business that the sprite cannot roughly match. If
  Wren "doesn't look up," face her `dir` away from the captain
  (`face:["wren","down"]`) in the staged wrapper. If she bumps a
  shoulder, that is an `emote` + a `move` that closes distance, not
  a sentence pretending to be animation.

Vell library, business-only beat:

```js
{
  id: "vell.v1.wren.reshelve",
  speakerId: "wren",
  who: "Wren Halloway",
  business: "Slots a ledger back that wasn't hers to pull. Dust on her fingers. She rubs it off on the satchel, not her cloak.",
  delivery: "quiet",
  subtext: "She has been in rooms like this. She will not say so yet.",
  pauseMs: 400
}
```

### 3.3 `delivery` — tone tags

Closed set. Voice actors and the placeholder timbre both read this.
Do not invent a new tag per line.

| Tag | Means | Wren default? |
| --- | --- | --- |
| `dry` | Underplayed, factual, funny if you catch it | yes |
| `sideways` | True thing said to an object, a job, or the middle distance | often |
| `guarded` | Shorter than she is. Subject change incoming | hard questions |
| `quiet` | Almost private. Do not underline it with music swell | camp / Vell after hours |
| `warm` | Unarmored, still short | earned crack-open |
| `sharp` | Scout report. Nerve, not anger | danger, dungeon rules |
| `banter` | Harbor, market, kettle | low-stakes loops |
| `raw` | The break. Breath on the first word. No joke, no strap. | `heat: "break"` only |
| `fierce` | Devotion under threat. Protect. The vow without armor. | faint / low-HP / dungeon rule |

Maren defaults to `precise` (add that tag for her; do not reuse
`dry` — she is exact, not dry). The Vell archivist defaults to
`measured`. `raw` / `fierce` are legal on any of them when a
break is earned; Pelline almost never shouts (`fierce` unused).
If a line needs two tags, you wrote two beats. A scene that
never leaves `dry`/`banter` is refusing the pillar in §1.

### 3.4 Silence as an authored beat

A pause is not `...` at the end of a sentence. It is a beat with
duration, optional ambient, and an advance policy.

```js
{
  id: "vell.v1.hum.hold",
  speakerId: "room",
  who: "The Vell library",
  silence: true,
  pauseMs: 1600,
  interruptible: true,
  ambient: { hum: "G", cue: "vell.shelf.hum", gain: 0.2 },
  subtext: "Let the shelf answer. Wren is listening. So is the player."
}
```

**Advance policy.**

- `pauseMs` elapses before NEXT is offered. Player may still hit
  NEXT immediately if `interruptible: true` (default).
- `interruptible: false` holds until `pauseMs` (cutscenes that must
  land a hum). SKIP / Escape still win — they go through PR #22's
  teardown, which **must** `LEVIATHAN.voice.stop()` and kill any
  ambient oscillator started by this beat. Never strand a silence.
- Ambient is not voice. Route it through the existing SFX/music
  graph, not `LEVIATHAN.voice.play`. A silence beat that blips the
  placeholder timbre has failed.

Suggested durations: glance **400–700ms**, kettle-tick **900–1400ms**,
the-shelf-is-wrong **1600–2200ms**. Over 2500ms is a cutscene `wait`,
not a dialogue silence — use `L.cutscenes` `wait` for those.

### 3.5 Micro-choices: silence, hands, sideways

Today's camp choices already do this well (`"Hold the light steady,
and say nothing"`, `"Pass her the jam"`, `"Sit quiet a while"`).
Standardize the *kinds* so Vell (and every later room) can offer the
same three doors without a speech option crowding them out.

```js
choice: [
  { kind: "silence",  label: "(Say nothing. Let the shelf finish.)" },
  { kind: "business", label: "(Set your cup down. Listen.)",
    business: "The cup finds a ring-stain that was waiting for it." },
  { kind: "sideways", label: "“Your strap's going to go before the ledger does.”" },
  { kind: "direct"    /* allowed, never required */ }
]
```

**Rules.**

- If a beat has choices, **at least one** `silence` or `business`
  kind. A menu of three speeches is a cutscene, not a conversation.
- `kind: "direct"` is the captain naming the thing. Use it when the
  relationship has earned it (post-`camp3`, or Vell visit 3). Do not
  lead with it on first entry.
- Each choice may set flags, bump `aff`, and return **one** reply
  beat — not a paragraph. `effect()` stays the existing function
  form so `showChoices` does not change.
- Regard: silence and business are not "wrong." Camp copy already
  awards +1 or +2 to both. Keep that. The life of the scene is the
  reply's business, not the heart floater.

### 3.6 Interrupt / cut-off

Rare. Wren does this when someone starts explaining the deep.

```js
{ id: "vell.v2.archivist.preamble",
  speakerId: "pelline",
  who: "Archivist Pelline",
  text: "If one consults the runner ledgers of the third—" ,
  delivery: "measured",
  interruptible: true,
  cutOff: true,          // the next beat is allowed to land on top
  pauseMs: 900 }

{ id: "vell.v2.wren.cut",
  speakerId: "wren",
  who: "Wren Halloway",
  text: "It's a list of bags, Pelline. I used to be one of the bags.",
  delivery: "dry",
  business: "Doesn't look up from the strap." }
```

Implementation: a `cutOff` beat shows NEXT immediately and, if the
player advances *or* the next beat is queued with `barge: true`,
stops voice on the current `lineKey` before starting the next. The
voice spike already cancels on text change — keep using that. Do
not write overlapping AudioBuffers.

### 3.7 Runtime: `playBeats`

New helper, same module neighborhood as `playScene` (wrap in 011 or
a later numbered file; do **not** fork a second queue).

```
playBeats(beats, onDone)
  → maps each beat to a playScene line OR a cutscene wait
  → dispatches leviathan:dialogue:line { lineKey, speakerId, delivery }
    only when text is non-empty and silence !== true
  → never calls LEVIATHAN.voice.play itself if PR #23's observer is live;
    the observer stays the playback owner. playBeats only guarantees
    the event has lineKey so we are not matching on raw text forever
  → on SKIP / drainScenes / menu-open: stop ambient, voice.stop(),
    clear any pending pauseMs timer
```

Staged Vell scenes (first entry, story bomb) wrap beats inside
`L.cutscenes.play` steps: move Wren to a table, `face`, `wait`, then
`say` a beat (or a tiny `playBeats` run). Resting-room barks skip
the letterbox: `playBeats` without `body.scene`.

---

## 4. Short exchanges & one reveal max per visit

### 4.1 The length law

A visit is **3–6 beats**. Count business-only and silence. If you
need a seventh, you have two visits.

Forbidden: the current landing pattern of "place announces itself,
Wren explains the dungeon, Maren footnotes the chart, choice,
objective toast." First *landings* can keep a short staged
cutscene. Repeat visits to a *room* cannot.

Pattern for a living room:

1. **Entry business** — kettle, dust, a prop already in motion.
2. **One spoken beat** — character, not encyclopedia.
3. **Optional silence / ambient.**
4. **The reveal** — at most one. See 2.2.
5. **Exit beat** — a reason to leave that isn't "quest complete."
6. **Optional micro-choice** hanging off 4 or 5, not a second reveal.

Repeat visits without a new reveal skip step 4. They loop 1–3 + 5
with a swapped bark. The room should still be worth entering for
the kettle.

### 4.2 One reveal max per visit

A **reveal** is one of:

- a new fact about the world (the shelf hums in a key that isn't G)
- an emotional shift (Wren stops dodging; one unguarded line)
- a relationship permission (a new camp-style beat becomes legal)

Not a reveal: a joke, a refill, a book title, "the librarian is in."

**Gating.** Use the tools we have.

```
P.q.talk["#vell"]        // visit counter, incremented on entry
P.q.scenes.vellHook      // visit 1's one reveal (the hum noticed)
P.q.scenes.vellManifest  // visit 2's one reveal (Wren's old run)
P.q.scenes.vellOutOfTune // the story bomb (armed; see §6)
P.q.scenes.vellAfter     // aftermath resting room
P.q.aff["Wren Halloway"] // regard gate for the crack-open line
P.gotTideOrb / P.visitedVharune / flag("camp3")  // world gates
```

All `vell*` flags are &lt; 40 characters.

**Rule of the door.** When the player closes the box after a reveal,
the next talk in that room on the same visit is ambient only. Do not
chain "and another thing." Put the extra thing on the next visit.
`sceneOnce` already does this for landings; rooms need the same
discipline with a visit counter instead of a one-shot.

**Exit beats** are mandatory after a reveal. They are how you make
the player want the next visit. Bad exit: "I'll tell you more if
you find the Tide Orb." Good exit: Wren tying off the strap,
`"That's the lot. Kettle's yours. I'm not explaining a shelf."`

### 4.3 Worked example: Vell library, three visits

Assume an enterable interior `P.map === "vell"`, interactables
`kettle`, `shelf.hum`, `ledger.desk`, `wren.table`, `pelline.desk`.
Wren is present if `P.wrenJoined` (always, on a real save). Archivist
Pelline is the room's person — measured, not cold; she reshelves
while she talks.

#### Visit 1 — atmosphere, business, one small hook

Reveal: **the west shelf is humming, and Wren checks it the way she
checks Orbs.** Not what it means. Not a history of Vell. Not Pelline's
theory of the Listening Deep.

```js
/* increment P.q.talk["#vell"] on entry; sceneOnce("vellLibSeen") is
   the staged sit-down. Later entries skip the letterbox. */

var VELL_VISIT_1 = [
  {
    id: "vell.v1.room",
    speakerId: "room",
    who: "The Vell library",
    business: "Lamp oil, wet wool, paper that has been breathing the same air since before the fountain was carved. A kettle ticking on a trivet. Nobody looks up.",
    pauseMs: 700
  },
  {
    id: "vell.v1.pelline.nod",
    speakerId: "pelline",
    who: "Archivist Pelline",
    business: "Ink-stained thumb keeps her place in a ledger. She nods at the kettle, not at you.",
    text: "Cups are on the left. The west wall does that. We don't file it.",
    delivery: "measured",
    subtext: "She has decided you are not a tourist. She is wrong about how much you'll file."
  },
  {
    id: "vell.v1.hum.hold",
    speakerId: "room",
    who: "The Vell library",
    silence: true,
    pauseMs: 1600,
    ambient: { hum: "G", cue: "vell.shelf.hum", gain: 0.22 },
    interruptible: true
  },
  {
    id: "vell.v1.wren.hook",
    speakerId: "wren",
    who: "Wren Halloway",
    business: "Head tilted. Not at Pelline. At the west shelf. The satchel strap is in her hands, unmended, because she stopped.",
    text: "That's G. I checked. …It's G, and it wants a second opinion.",
    delivery: "sharp",
    heat: "banked",
    subtext: "Orb-runner ear, not scholar. She will not give Pelline the satisfaction of a question. The pause before 'second opinion' is the ear that will one day hear you.",
    choice: [
      { kind: "silence", label: "(Don't ask. Let her listen.)",
        effect: function(){ aff("Wren Halloway", 1); setFlag("vellHook");
          return ["She doesn't look at you. After a moment she goes back to the strap, which is how you know she heard you not asking."]; } },
      { kind: "business", label: "(Put a hand on the shelf.)",
        effect: function(){ aff("Wren Halloway", 1); setFlag("vellHook");
          return ["Wood, varnish, a hum in the bones. Wren's shoulder bumps yours. Punctuation. “Don't file it,” she says, dry, to the shelf."]; } },
      { kind: "sideways", label: "“Kettle first. Shelf second.”",
        effect: function(){ aff("Wren Halloway", 2); setFlag("vellHook");
          return ["“See, this is why you were allowed to inherit a ship.” She takes the cup Pelline did not offer. “We can be people for a minute. The shelf isn't going anywhere.”"]; } }
    ]
  },
  {
    id: "vell.v1.exit",
    speakerId: "wren",
    who: "Wren Halloway",
    text: "That's the lot. I'm not explaining a shelf. Sit, or don't. I'm mending this.",
    delivery: "dry",
    business: "Needle. Waxed thread. The worn leather of a bag that has carried other people's Orbs between every town on the chart."
  }
];
```

Visit 1 deliverable for the player: a warm room, a kettle, Wren
being Wren, and one itch (the shelf wants a second opinion). They
leave because she dismissed them, not because a quest log pinged.

Re-talk the same visit: kettle barks, Pelline "The west wall does
that," Wren "Still G. Still not a conversation." No new flag.

#### Visit 2 — the Orb-runner manifest

Requires `flag("vellHook")`. Reveal: **Wren recognizes a runner's
hand in a Vell ledger** — not the contents of the run, not a lore
dump of the Orb network. One name, one route, one dry joke.

```js
var VELL_VISIT_2 = [
  { id: "vell.v2.entry", speakerId: "room", who: "The Vell library",
    business: "Same kettle. Different dust. Wren is already at the west table, which means she came here in her head before you walked in." },
  { id: "vell.v2.wren.page", speakerId: "wren", who: "Wren Halloway",
    business: "A runner's folio open under her palm. She is not reading it so much as refusing to look surprised.",
    text: "Lantern Rock to Gulvane, the long way. That's my hand. I was sixteen and late and I wrote 'washed out' because the short road had better light and I didn't want it.",
    delivery: "sideways",
    subtext: "Same confession as camp4, from the other direction. Do not recap camp4. If camp4 hasn't fired, this is the first time the player hears the long way." },
  { id: "vell.v2.hold", speakerId: "room", who: "The Vell library",
    silence: true, pauseMs: 1100, interruptible: true },
  { id: "vell.v2.pelline", speakerId: "pelline", who: "Archivist Pelline",
    text: "We keep the runner folios. People think we keep the Orbs.",
    delivery: "measured",
    business: "Stamps a date that is today's. Does not explain the joke." },
  { id: "vell.v2.exit", speakerId: "wren", who: "Wren Halloway",
    text: "They keep the bags, captain. That's the whole archive. Come back when you've got something that isn't a bag.",
    delivery: "dry",
    choice: [
      { kind: "silence", label: "(Leave it. She's looking at her own handwriting.)" },
      { kind: "sideways", label: "“The long way had better light.”" },
      { kind: "direct", label: "“You still take the long way.”",
        when: function(){ return flag("camp4"); } }  /* hide if unearned */
    ] }
];
```

`when` on a choice is new and tiny: if falsy, skip that button.
Do not grey it. Grey is a meter.

#### Visit 3 — still not the bomb, unless armed

If the story bomb is **not** armed (see §6), visit 3's one reveal is
emotional, not cosmic: Wren's dungeon rule, said in a library.

```js
{ text: "House rule for rooms that hum: we watch everything, and we leave together. Including libraries. Especially libraries.",
  delivery: "quiet",
  business: "Strap mended. She still hasn't put the satchel down." }
```

If the bomb **is** armed, visit 3 *is* §6. Do not also fire this
line. One reveal.

### 4.4 Repeatable 3–6 beat loops (no reveal)

After the visit's reveal is spent, the room runs a **resting deck**:
three or four shuffled barks, still beats, still with business.

```js
var VELL_AMBIENT = [
  { speakerId: "wren", who: "Wren Halloway", delivery: "banter",
    business: "Doesn't look up.",
    text: "If you reshelve that upside down, Pelline will file you." },
  { speakerId: "pelline", who: "Archivist Pelline", delivery: "measured",
    business: "Kettle lid. A precise eighth of a turn.",
    text: "The cups have opinions. I don't argue with cups." },
  { speakerId: "wren", who: "Wren Halloway", delivery: "dry",
    text: "Sothmere still G, last I checked. This place can wait its turn." }
];
```

Cap at one bark per interact. Walking around looking at books can
yield **titles**, not paragraphs: `"A tide table with the G column
darker than the others."` That is browsing, not a reveal.

---

## 5. Character deflection patterns

People in this game do not monologue. When they start to, someone
in the room (often Wren) kills it. Encode that as patterns, not
vibes.

### 5.1 Sideways deflection

**Move:** a hard question lands; the character answers an object, a
job, or a joke instead of the question. The answer is still true.

Wren's tell, already canon (camp4): *"She says it to the strap, not
to you, which is how Wren says the true things."*

Pattern fields:

```js
{
  pattern: "sideways",
  to: "satchel.strap",     // prop id, or "job", or "joke"
  asked: "what the shelf wants",
  said: "Orb-runner's rule: if it hums in a key you know, you don't have to make friends with it.",
  notSaid: "I'm scared it's the same listener as Sothmere and I carried that listener in this bag."
}
```

`notSaid` is `subtext`. If you ever put `notSaid` in `text`, you
burned the character.

**Practical subject-change** is a subtype: weather, tea, the next
road, "eat before the dungeon." Use it when the player pushed
`kind: "direct"` too early. Do not punish; deflect.

```js
{ delivery: "dry",
  text: "Kettle's going. That's a real problem. The shelf is a hobby." }
```

### 5.2 Quiet / withholding

**Move:** they stop. The room, the hum, or a business beat finishes
the thought. No joke to soften it.

```js
{ pattern: "withhold",
  beats: [
    { speakerId: "wren", text: "Vharune had harmony. I didn't love that I could tell.", delivery: "guarded" },
    { silence: true, pauseMs: 1400, ambient: { hum: "G" } },
    { speakerId: "wren", business: "Ties the knot. Bites the thread. Looks at the door, not at you." }
  ] }
```

The environment is a speaker. `speakerId: "room"` / `"hum"` is legal.
Maren's version of withhold is *writing instead of speaking* (camp2
already has her turning a heart into a compass rose). Pelline's is
*stamping the ledger and being done.*

Do not fill quiet with a narrator paragraph. If you need the
captain's interior, one short `who: "You"` beat is the existing
house style (`173`/`178` camps). Keep it to one.

### 5.3 Earned crack-open (and the break it is saving for)

**Move:** regard + prior visits unlock **one unguarded line**. This
is `heat: "rising"` — the look that holds. It is **not** the last
word. §1.3 is the `break` this crack-open is banking: the sail
locker sentence, the fierce dungeon vow, the kiss that is a
decision. Write both. Ship the rising beat first. Do not "save
the intensity for DLC."

Gates, Wren, Vell (`rising`):

```
flag("vellHook") && flag("vellManifest") && wrenRegard() >= 10
  && (flag("camp3") || P.gotTideOrb)
```

```js
{
  id: "vell.crack.wren",
  speakerId: "wren",
  who: "Wren Halloway",
  heat: "rising",
  delivery: "warm",
  business: "Looks at you. Actually at you. Holds it a second too long, then bumps your shoulder like that was the whole point.",
  text: "I keep taking the long way past your door. I know the short road isn't washed out. You know I know. That's as honest as I get in a library.",
  subtext: "If they say 'Together, as always' after this, she will not dodge it. This is not the sail-locker sentence yet. This is the door to it.",
  choice: [
    { kind: "silence",  label: "(Match the bump. Don't look away.)" },
    { kind: "business", label: "(Hold the lantern. Like you mean it.)" },
    { kind: "sideways", label: "“Together, as always.”" }
  ]
}
```

`sceneOnce("vellCrack")`. Never again as *this* look. Later visits
can live in its weather (`"Still G. Still the long way."`). The
`wren.break.look` / `wren.break.devotion` beats in §1.3 are
separate one-shots, gated harder (camp6, or a faint, or
`vellAfter`). Missing `vellCrack` does not block camp6; missing
camp3 does not block Vell's resting room. Parallel doors, same
heat. If the player walks through **none** of them, the wanting
is still on the screen — banked, visible to anyone paying
attention — and that is a valid voyage, not a failed romance
flag.

### 5.4 Voice matrix

How the same move looks on three mouths. Write to the cell, not to
a shared "companion voice."

| Move | **Wren Halloway** | **Maren Quill** | **Archivist Pelline** (Vell) |
| --- | --- | --- | --- |
| Default register | Dry, grounded, harbor-raised. Scout sentences. Jokes that are also procedures. | Precise, chart-minded, a little stunned to be off the tower. Speaks in coasts and blanks. | Measured, filing-cabinet humor. Answers the question she wished you'd asked. |
| Sideways | Talks to the strap, the kettle, the sling stone. True things aimed at a job. *"Don't. It's holding."* | Talks to the chart. Writes the feeling in the margin, then disguises it as a compass rose. | Talks to the ledger. Stamps instead of agreeing. *"We don't file it."* |
| Joke | Weaponized understatement. *"You make tea like the tide makes decisions."* | Startled, then committed. *"The old chartmakers wrote 'here be monsters.' Ours is more accurate."* | Dry as dust, never cruel. *"The cups have opinions."* |
| Quiet | Stops mending. Listens to the hum. Looks at the door. Dungeon rule lives here. | Stops talking and *draws*. The quiet is a line on paper. | Lets the shelf hum. Refuses to narrate it. |
| Hard question too early | Subject change to tea, road, crabs with opinions. +1 regard anyway. | Offers a blank on the chart: *"Leave it blank a little longer."* | Files you. *"Cups are on the left."* |
| Crack-open (`rising`) | The look that holds. Long way past the door. Then a bump, because she is still herself. | Writes *Together* in the margin, turns it into a compass rose too late. Pulse, not a gag. | *"I kept the folio because I liked her hand."* Stamp. After hours if earned. |
| Break (`raw`/`fierce`) | Sail locker since nine. *"Say it back."* Hands on the captain counting pieces. Kiss as a kind of silence. | Leaving the tower was the break; a second one is the blank at the Crown with you in it. | Almost never. If it happens: she does not stamp. She looks up. |
| Relationship to the mystery | *Hears* it. Confirms Sothmere in G, Vharune's harmony, the Deep below G. Nerve ends nowhere Maren's charts do. | *Maps* it. Charts end at the Crown; after that they draw as they go. | *Houses* it. Knows the difference between keeping a bag and keeping an Orb. Will not lecture. |
| Physical tell | Satchel, sling, shoulder-bump as punctuation. Never looks at you when it matters until it does. | Lantern, chart weight, tongue between teeth. | Ledger stamp, kettle lid, ink on the thumb. |
| Refrain | *"Together, as always."* Earned every time, never ironic. | *"We'll draw the rest as we go."* | *"We don't file it."* / *"Cups are on the left."* |

If a Vell line could be said by Ysolt the Pale, it is too arcane.
If a Wren line could be said by Maren, it is too complete. Wren
leaves work for the listener.

---

## 6. Dual-role location: the Vell library

One room. Two jobs. Same props.

### 6.1 The Resting Room (default loop)

Safe, warm, repeatable. Road-camp energy with a roof. No plot
pressure unless §6.2 is armed.

**Sensory bed (always on).** Lamp oil, kettle on a trivet, rain or
harbor wind against high glass, a low hum in G from the west shelf
that Pelline has decided is furniture. Music: drop to the existing
`playScene` duck (`.45`) only for letterboxed visits; ambient visits
leave the biome music and add a quiet shelf oscillator.

**Loop content.**

| Interact | Resting behavior |
| --- | --- |
| Kettle | Heal a little or nothing; always a line. Wren: tea opinions. Pelline: cups. |
| West shelf | Hum in G. Visit 1 can reveal here; later, just the note. Browse, don't lecture. |
| Ledger desk | Titles, runner folio spines, Wren's old hand once `vellManifest` is set. |
| Wren's table | Satchel mending, ambient deck, regard-gated crack-open if earned and unspent. |
| Pelline | Shop-adjacent (nothing for sale required). Resting barks. Will point at the kettle. |
| Window / chairs | Sit. Optional `who: "You"` quiet beat. Crew settles: Maren charts if present, Tova if present — **one line, then they go back to existing**. |

This is a sanctuary adjacent to road camps, not a replacement.
Camps (`173`/`178`) mint the slow-burn capital; Vell is where
that heat has *daytime* — kettle, strap, Pelline in the doorway —
and where it can still **break** after hours (§1.3, `vellAfter`).
Daytime is not a chaperone. A library at dusk with one lamp left
on is as legitimate a Highwind as a road camp. If Maren is
charting the west wall while Wren mends too fast, that is §1.4,
not ambient.

### 6.2 The Story Bomb (armed state)

The bomb is not a different room. It is the resting ritual with one
prop *wrong*.

**Arming conditions** (all of them):

```
flag("vellHook") && flag("vellManifest")
&& P.gotTideOrb                 // they know what G feels like in a satchel
&& (P.visitedVharune || P.enteredDeep)  // they have heard harmony, or below-G
&& wrenRegard() >= 8            // she will stay in the room when it breaks
&& !flag("vellOutOfTune")
```

When armed, the **same** west shelf, the **same** kettle tick, the
**same** folio on Wren's table. What changes:

- The shelf's `ambient.hum` is no longer G. Wren hears it first.
  (She heard Vharune's harmony; she heard the Deep drop below G.
  This is the third time her ear is the plot.)
- The runner folio on the desk has a line that isn't in Wren's
  hand: a route that ends at Vell, marked *still out*.
- Pelline's kettle lid misses by a fraction. She does not comment.
  That is the tell.

**The fracture** is a short staged cutscene (`L.cutscenes.play`),
not a dialogue dump:

1. Resting entry business (kettle, dust) — player thinks this is
   another ambient visit.
2. Silence beat, `pauseMs: 1800`, `interruptible: false` except SKIP.
   Ambient pitch bends off G.
3. Wren, sideways to the strap: `"That's not G."`
4. One look at the folio. One look at you. No speech from Pelline.
5. Micro-choice: silence / put a hand on the shelf / `"Together, as always."`
6. The reveal, **one sentence**, Wren or Pelline not both:
   Pelline: `"We kept the bag. The Orb came back without it."`
   —or— Wren: `"Someone ran an Orb here that didn't know our key."`
7. Exit: the kettle is poured anyway. The room sits down. Flag
   `vellOutOfTune`, then `vellAfter`.

Then it is a resting room again. The shelf now hums a hair off, on
purpose, forever. Ambient deck swaps two lines. Wren's bark becomes
`"Still not G. I'm choosing not to make it a personality."` That is
the aftermath: life, with a bruise.

### 6.3 State table

| State | Flags | Shelf / kettle / folio | Wren | Pelline | What a visit may reveal |
| --- | --- | --- | --- | --- | --- |
| **Unvisited** | none | Props exist, silent until entry | Follower | At desk | — |
| **Resting (v1)** | `vellLibSeen` on entry | Kettle ticks; shelf hums G | Mends strap at table | "Cups are on the left." | **The hum noticed** → `vellHook` |
| **Resting (v2)** | `vellHook` | Same | Recognizes her own hand | "We keep the runner folios." | **Manifest** → `vellManifest` |
| **Resting (armed wait)** | both reveals, bomb conditions not met | Same as v2 | Ambient deck; crack-open if gated | Ambient | Emotional only, or nothing |
| **Armed** | conditions in 6.2, `!vellOutOfTune` | Hum off G; folio line *still out*; lid misses | Hears it first | Does not explain | **The bomb** (once) |
| **Bomb playing** | cutscene id `vellBomb` | Letterbox, SKIP live | Staged | Silent tell | the one sentence |
| **Aftermath** | `vellOutOfTune`, `vellAfter` | Hum permanently off; kettle still offered | Bruised banter | Files around the hole | none. Room is home with a cracked bell. |

Re-entry during **Bomb playing** is impossible (`uiOpen` / cutscene
active). If the player opens SAVE/menu mid-bomb, PR #22 tears down
letterbox + SKIP; **do not resume mid-sentence** — `drainScenes()`
the dialogue half, keep `P.q.scenes.vellBomb` unset unless the
reveal beat actually committed. Commit the flag on the reveal beat,
not on cutscene start. (Same lesson as `sceneOnce` writing too
early: if they SKIP before the sentence, they can still get it next
visit. SKIP after the sentence should not replay.)

### 6.4 Why Wren belongs here

Do not write a Vell scene that would work with Maren substituted.

- She carried Orbs *between* towns. Vell kept the bags. That is a
  professional insult she finds funny.
- She confirms keys by ear. A library that files humming shelves as
  furniture is a joke aimed at her specifically.
- She is the dry counterweight to Pelline's measured scholarship:
  Pelline almost explains; Wren names the object and sits down.
- Gulvane childhood (Hessa, Elowen's jam, hiding in the sail locker
  at nine) is **not** dumped in Vell. If jam comes up, it is because
  Elowen packed some and Wren is eating it as scout's tax — a
  business beat, not a flashback. The sail-locker *sentence* (§1.3)
  is a break, and it is allowed to happen here after hours. A
  library is a legal place to finally look at someone.
- Pelline in the doorway is gravity, not furniture (§1.2, §1.4).
  If Maren is charting the west wall, Wren's stitch speeds up. Write
  it.

---

## 7. Integration with in-flight systems

Do not wait for #22 / #23 to merge to author beats. Do not rewrite
them. Plug in.

### 7.1 Cutscene queue — PR #22 (`cursor/leviathan-audit-fixes-342a`)

**What #22 already fixes.** `playScene` dedupes queued lines by
`who|text` prefix so biome-enter double-fires don't stack.
`drainScenes(queuedOnly)` clears the queue on biome change without
aborting an in-flight opening. `endCutscene` drains and hides SKIP.
Menu/SAVE opens tear down letterbox + `#skipCutscene`; CSS forces
SKIP off under `.menu-open`.

**What beat-driven scenes must do.**

| Event | Beat player duty |
| --- | --- |
| Enqueue | Call `playScene` / `L.cutscenes.play` as today. Do **not** start a parallel queue. Dedup key should include `id` once beats have ids — wrap `sceneKey` to prefer `beat.id` so two silences with empty text don't collapse into each other. Until that wrap lands, give silence beats a unique `who` (`"The Vell library"` vs `"The west shelf"`). |
| Biome transition | Existing `drainScenes(true)` on map change. Also **clear `pauseMs` timers** and any shelf oscillator. A silence beat that continues in the undercroft is a bug. |
| Menu / SAVE | Yield immediately: `voice.stop()`, stop ambient, hide NEXT, do not keep `body.scene` if #22 already stripped it. Do not finish the remaining beats under the menu. |
| SKIP / Escape | Same path as `L.cutscenes.skip` / `#skipCutscene`. Silence beats are skippable even if `interruptible: false` — that flag only blocks ordinary NEXT-during-pause, not SKIP. |
| In-flight opening | Never `drainScenes(false)` from Vell code. Resting barks are not openings. |

**Letterbox policy.**

- Resting-room barks: **no** `body.scene`. Just the dialogue box.
- First-entry visit and the story bomb: `L.cutscenes.play` so SKIP
  exists and the HUD stands down (`182` already treats SKIP as
  cutscene truth).
- Never leave `body.scene` up after the last beat. `playScene`'s
  current step-end already removes it; a `pauseMs` timer must not
  outlive that. Tie the timer to the beat, cancel in `drainScenes`.

**Do not strand a silence.** Checklist for any teardown path
(SKIP, Escape, menu, biome, dialogue CLOSE on the last beat):

1. `LEVIATHAN.voice.stop()`
2. Stop ambient `cue` (disconnect oscillator / fade SFX)
3. Clear `pauseMs` timeout / rAF
4. `choicePanel` hide, `uiOpen = false`
5. Let #22 hide SKIP and letterbox

If a new teardown is added in #22, beat code should listen for
`leviathan:cutscene:end` / `:skip` (the events #23 already
subscribes to) rather than patching `endCutscene` again.

### 7.2 Voice acting spike — PR #23 (`cursor/voice-acting-spike-1167`)

**What #23 already is.** `leviathan/js/voice/voice-map.js` maps
`speakerId` + `lineKey` → `{ text, src, placeholder }`. Runtime
`186-voice-acting-spike.js` exposes `LEVIATHAN.voice` (`play`,
`stop`, `on`). Observes `#dlgName` / `#dlgText`. Cancels on
advance, close, `#skipCutscene`, Escape, `leviathan:cutscene:skip`,
`leviathan:cutscene:end`. Unmapped lines are silent no-ops. Real
audio is a `src` drop-in; empty `src` uses a Web Audio placeholder
blip. Gain sits on `masterGain`, so MUTE ALL still works.

**Map beats onto that API.**

| Beat shape | Voice |
| --- | --- |
| `text` non-empty, `silence` falsy | Dispatch `leviathan:dialogue:line` with `{ lineKey, speakerId, delivery, subtext }` **or** let the observer match `who`+`text`. Prefer the event with `lineKey` so we stop depending on exact string match. `play(lineKey, speakerId)` runs. |
| `business` only | No event. No `play`. Observer sees italic business in `#dlgText` — **must not blip.** Either don't put business-only copy in `#dlgText` as if it were speech (paint it in a different node, e.g. `#dlgBiz`), or add `data-skip-voice` on `#dialogue` for that beat so the observer `return`s before `onDialogueLine`. Prefer `#dlgBiz`: it also looks right. |
| `silence: true` | No `play`. Observer must not treat `"—"` / `""` as a line. `lastSig` should still update so a later real line isn't dropped as a duplicate. Ambient uses SFX, not `voice.play`. |
| Choice panel | `voice.stop()` when the panel opens (text is leaving). Replies play as new beats. |
| `cutOff` | `voice.stop()` then immediately `play` the barge-in `lineKey`. |

**Voice-map additions** (data only, same file shape):

```js
"wren.vell_strap_01": {
  speakerId: "wren",
  lineKey: "wren.vell_strap_01",
  text: "Don't. It's holding.",
  src: null,
  placeholder: "blip",
  delivery: "dry",       // new, optional — ignored by playback, used by TTS/session sheets
  subtext: "She is not talking about the strap."
}
```

Speakers to add when Vell is implemented: `pelline` (aliases
`["Archivist Pelline", "Pelline"]`), `room` (aliases `["The Vell
library", "The west shelf"]`) with a very dark, slow timbre so a
mistaken `play` on a room beat is obvious in smoke tests.

**Placeholder policy for this design.** A business-only or silence
beat that falls through to `playPlaceholder` is a **test failure**.
The #23 smoke should grow a case: Vell visit 1 silence →
`lastEvent.reason === "unmapped"` *or* no `play` event at all, never
`kind: "placeholder"`. Prefer no event.

**TTS / session sheets.** Export `delivery` + `subtext` + `text` +
`who` from the same beat source. Actors never receive a script that
is just `text`. The strap line without subtext is a different line.

### 7.3 Wren lineKeys (seed)

Stable keys, harbor + camps + Vell. Text must match in-game copy
until the evented path lands.

| lineKey | When |
| --- | --- |
| `wren.harbor_greet_01` | already in #23 |
| `wren.harbor_greet_02` | already in #23 |
| `wren.together_01` | refrain, reusable (`"Together, as always."`) |
| `wren.dungeon_rule_01` | `"we watch everything, and we leave together"` |
| `wren.tideorb_g_01` | `"It hums in G, captain. I checked. Twice."` |
| `wren.vharune_harmony_01` | `"the humming here has harmony"` |
| `wren.deep_below_g_01` | `"It hums below G down there. I checked. I wish I hadn't."` |
| `wren.vell_g_01` | visit 1 hook |
| `wren.vell_manifest_01` | visit 2 |
| `wren.vell_not_g_01` | story bomb |
| `wren.vell_crack_01` | earned crack-open (`rising`) |
| `wren.break_devotion_01` | post-faint / low-HP vow (`fierce`) |
| `wren.break_look_01` | sail-locker sentence (`raw`) |

Do not voice every ambient bark in the first pass. Map the reveals,
the refrain, and the **break** lines — those are the takes a
player will replay. Unmapped kettle chatter stays a silent no-op.

---

## 8. Implementation order (when we write code)

This document is the spec. When a cycle picks it up:

1. **`playBeats` adapter** on top of `playScene` + `#dlgBiz` +
   `pauseMs` timers that die in `drainScenes` / cutscene skip. No
   new queue. Carry `heat` / `delivery` on the beat even if the
   runtime only uses them for voice events at first.
2. **Voice-map fields** `delivery` / `subtext`; observer ignores
   `#dlgBiz` and empty/em-dash `#dlgText`. Map the refrain and the
   **break** lineKeys (`wren.break_*`) — not only harbor greets.
3. **Vell interior** as a small `MAPS.vell` (home-sized, like
   `173`'s captain's house). Interactables from the table in 6.1.
   Flags listed in 4.2. Visit 1 authored exactly as 4.3, with
   entrance business (§2.2) before anyone lectures.
4. **Visits 2–3 + ambient deck.** Then the armed bomb as a
   `L.cutscenes.play` id `vellBomb`. Author `vellCrack` (`rising`)
   and at least one §1.3 `break` in the same cycle — do not ship
   a library with no pulse.
5. **Smoke:** visit 1 is 5 boxes, one flag, no lore dump; SKIP
   mid-silence leaves no letterbox and no oscillator; SAVE mid-visit
   does not replay the reveal if the flag committed; unmapped
   kettle bark does not blip; a `heat: "break"` line plays
   `delivery: "raw"`/`"fierce"` and does not placeholder-blip a
   silence that follows.

Do not start by voicing camps 1–6. They already play. Vell is the
proof the format is livable — including that a room can make the
player's chest tight.

---

## 9. Authoring checklist (print this above a scene)

- [ ] 3–6 beats, counting silence and business.
- [ ] At most one reveal, gated on a `P.q.scenes` key &lt; 40 chars.
- [ ] Exit beat that is not a quest ping.
- [ ] Someone has something in their hands.
- [ ] At least one sideways or quiet beat.
- [ ] If there are choices, one of them is silence or business.
- [ ] `subtext` exists for any line that would confuse a voice actor.
- [ ] `lineKey` + `speakerId` set for spoken beats; omitted for
      silence / business-only.
- [ ] Wren does not explain the deep. She confirms a key, names a
      bag, or tells the kettle — unless this is a `break`, in which
      she talks to the captain.
- [ ] No romance meter, no greyed choice, no "Wren +1/10 to unlock."
- [ ] If this is a relationship scene: name its `heat`. If it is
      `banked` forever, it is unfinished. If it `break`s, it is
      unmistakable (devotion, jealousy, vulnerability) and one-shot.
- [ ] First beat is presence: business, silhouette, the prop in
      hand — not a biography.
- [ ] SKIP / menu / biome: silence cannot outlive the room.

If a draft fails two of these, it is not a Vell scene yet. It is
a landing cutscene wearing a library. Put it back.

---

*Leviathan. Bright coast, dark underneath, listening not killing.
Together, as always.*
