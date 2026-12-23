# Dialogue & Character Life

Bring people into the room. Not lore. Not a romance meter. Not a
twelve-box dump about humming relics.

Leviathan already has the bones: `showDialogue` / `showChoices` in
`008`+`011`, letterboxed `playScene({who, text, choice?})`, staged
`L.cutscenes.play` steps (`cam` / `wait` / `move` / `face` / `emote` /
`say`) in `173`, visit counters on `P.q.talk`, one-shot flags on
`P.q.scenes`, regard on `P.q.aff`, and Wren aboard from frame one
(`P.wrenJoined: true` in `003-game-state.js`). This document is how
those bones start carrying *life* — subtext, hands, silence, and
rooms that remember you — without a framework, without rewriting the
cutscene queue (PR #22) or the voice spike (PR #23).

**Canon anchors.** Everything below is proven against two things:

1. **Wren Halloway** — starting crew, scout, slinger, former
   Orb-runner. Grew up with the captain in Gulvane Harbor. Dry,
   grounded, warm, fiercely loyal. Says true things sideways. Bumps
   shoulders as punctuation. Refrain: *"Together, as always."*
2. **The Vell library** — a new enterable interior that must feel
   like a person lives there, not like a quest-giver with a bookshelf
   glued on. Wren walks in already hooked: the satchel, the ear for
   humming relics, the allergy to anyone explaining the deep in
   complete sentences.

No HUD romance meter. Journal hearts stay what they already are:
crew & kin regard, five glyphs, unlabeled as romance. Camp gates
(`camp1`–`camp6`) keep using raw `P.q.aff["Wren Halloway"]` in code
and never surface the number.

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
with her hands while the weather sits in the room.

---

## 1. Dialogue data format

### 1.1 The beat object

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
  delivery: "dry",                   // see 1.3
  subtext: "She is not talking about the strap.",  // NEVER rendered

  silence: false,                    // true = this beat IS the pause
  pauseMs: 0,                        // hold before advance is offered; silence beats use this
  ambient: null,                     // { hum: "G", cue: "vell.shelf.tick", gain: 0.25 }

  interruptible: true,               // NEXT/E can cut this beat short
  cutOff: false,                     // next beat (or a micro-choice) may talk over this one

  choice: null                       // micro-choice block, see 1.5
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

### 1.2 `business` — stage action as a first-class beat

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

### 1.3 `delivery` — tone tags

Closed set. Voice actors and the placeholder timbre both read this.
Do not invent a new tag per line.

| Tag | Means | Wren default? |
| --- | --- | --- |
| `dry` | Underplayed, factual, funny if you catch it | yes |
| `sideways` | True thing said to an object, a job, or the middle distance | often |
| `guarded` | Shorter than she is. Subject change incoming | hard questions |
| `quiet` | Almost private. Do not underline it with music swell | camp / Vell after hours |
| `warm` | Unarmored, still short | earned crack-open only |
| `sharp` | Scout report. Nerve, not anger | danger, dungeon rules |
| `banter` | Harbor, market, kettle | low-stakes loops |

Maren defaults to `precise` (add that tag for her; do not reuse
`dry` — she is exact, not dry). The Vell archivist defaults to
`measured`. If a line needs two tags, you wrote two beats.

### 1.4 Silence as an authored beat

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

### 1.5 Micro-choices: silence, hands, sideways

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

### 1.6 Interrupt / cut-off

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

### 1.7 Runtime: `playBeats`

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

## 2. Short exchanges & one reveal max per visit

### 2.1 The length law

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

### 2.2 One reveal max per visit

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
P.q.scenes.vellOutOfTune // the story bomb (armed; see §4)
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

### 2.3 Worked example: Vell library, three visits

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
    subtext: "Orb-runner ear, not scholar. She will not give Pelline the satisfaction of a question.",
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

If the story bomb is **not** armed (see §4), visit 3's one reveal is
emotional, not cosmic: Wren's dungeon rule, said in a library.

```js
{ text: "House rule for rooms that hum: we watch everything, and we leave together. Including libraries. Especially libraries.",
  delivery: "quiet",
  business: "Strap mended. She still hasn't put the satchel down." }
```

If the bomb **is** armed, visit 3 *is* §4. Do not also fire this
line. One reveal.

### 2.4 Repeatable 3–6 beat loops (no reveal)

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

## 3. Character deflection patterns

People in this game do not monologue. When they start to, someone
in the room (often Wren) kills it. Encode that as patterns, not
vibes.

### 3.1 Sideways deflection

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

### 3.2 Quiet / withholding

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

### 3.3 Earned crack-open

**Move:** regard + prior visits unlock **one unguarded line**. Then
the armor goes back on. Not a speech. Not a confession dump.

Gates, Wren, Vell:

```
flag("vellHook") && flag("vellManifest") && wrenRegard() >= 10
  && (flag("camp3") || P.gotTideOrb)
```

The line (warm, still short):

```js
{
  id: "vell.crack.wren",
  speakerId: "wren",
  who: "Wren Halloway",
  delivery: "warm",
  business: "Looks at you. Actually at you. Holds it a second too long, then bumps your shoulder like that was the whole point.",
  text: "I keep taking the long way past your door. I know the short road isn't washed out. You know I know. That's as honest as I get in a library.",
  subtext: "If they say 'Together, as always' after this, she will not dodge it.",
  choice: [
    { kind: "silence",  label: "(Match the bump. Don't make it a speech.)" },
    { kind: "business", label: "(Hold the lantern. Like you mean it.)" },
    { kind: "sideways", label: "“Together, as always.”" }
  ]
}
```

`sceneOnce("vellCrack")`. Never again. Later visits can *refer*
(`"Still G. Still the long way."`) but cannot re-deliver the look.

If the player never earns it, the game is fine. Camps 4–6 are the
other door to the same loyalty; Vell is not a required romance
checkpoint. Missing `vellCrack` does not block camp6. Missing camp3
does not block Vell's resting room. Parallel, not a funnel.

### 3.4 Voice matrix

How the same move looks on three mouths. Write to the cell, not to
a shared "companion voice."

| Move | **Wren Halloway** | **Maren Quill** | **Archivist Pelline** (Vell) |
| --- | --- | --- | --- |
| Default register | Dry, grounded, harbor-raised. Scout sentences. Jokes that are also procedures. | Precise, chart-minded, a little stunned to be off the tower. Speaks in coasts and blanks. | Measured, filing-cabinet humor. Answers the question she wished you'd asked. |
| Sideways | Talks to the strap, the kettle, the sling stone. True things aimed at a job. *"Don't. It's holding."* | Talks to the chart. Writes the feeling in the margin, then disguises it as a compass rose. | Talks to the ledger. Stamps instead of agreeing. *"We don't file it."* |
| Joke | Weaponized understatement. *"You make tea like the tide makes decisions."* | Startled, then committed. *"The old chartmakers wrote 'here be monsters.' Ours is more accurate."* | Dry as dust, never cruel. *"The cups have opinions."* |
| Quiet | Stops mending. Listens to the hum. Looks at the door. Dungeon rule lives here. | Stops talking and *draws*. The quiet is a line on paper. | Lets the shelf hum. Refuses to narrate it. |
| Hard question too early | Subject change to tea, road, crabs with opinions. +1 regard anyway. | Offers a blank on the chart: *"Leave it blank a little longer."* | Files you. *"Cups are on the left."* |
| Crack-open | One look, one bump, one sentence that admits the long way. Then *"Eat, captain."* | Writes *Together* in the margin and rolls the chart. That's the kiss, for Maren. | One unfiled sentence: *"I kept the folio because I liked her hand."* Then a stamp. |
| Relationship to the mystery | *Hears* it. Confirms Sothmere in G, Vharune's harmony, the Deep below G. Nerve ends nowhere Maren's charts do. | *Maps* it. Charts end at the Crown; after that they draw as they go. | *Houses* it. Knows the difference between keeping a bag and keeping an Orb. Will not lecture. |
| Physical tell | Satchel, sling, shoulder-bump as punctuation. Never looks at you when it matters until it does. | Lantern, chart weight, tongue between teeth. | Ledger stamp, kettle lid, ink on the thumb. |
| Refrain | *"Together, as always."* Earned every time, never ironic. | *"We'll draw the rest as we go."* | *"We don't file it."* / *"Cups are on the left."* |

If a Vell line could be said by Ysolt the Pale, it is too arcane.
If a Wren line could be said by Maren, it is too complete. Wren
leaves work for the listener.

---

## 4. Dual-role location: the Vell library

One room. Two jobs. Same props.

### 4.1 The Resting Room (default loop)

Safe, warm, repeatable. Road-camp energy with a roof. No plot
pressure unless §4.2 is armed.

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
Camps remain the slow-burn romance staging (`173`/`178`). Vell is
where that relationship has *daytime* — loyalty and banter without
starlight forcing a confession.

### 4.2 The Story Bomb (armed state)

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

### 4.3 State table

| State | Flags | Shelf / kettle / folio | Wren | Pelline | What a visit may reveal |
| --- | --- | --- | --- | --- | --- |
| **Unvisited** | none | Props exist, silent until entry | Follower | At desk | — |
| **Resting (v1)** | `vellLibSeen` on entry | Kettle ticks; shelf hums G | Mends strap at table | "Cups are on the left." | **The hum noticed** → `vellHook` |
| **Resting (v2)** | `vellHook` | Same | Recognizes her own hand | "We keep the runner folios." | **Manifest** → `vellManifest` |
| **Resting (armed wait)** | both reveals, bomb conditions not met | Same as v2 | Ambient deck; crack-open if gated | Ambient | Emotional only, or nothing |
| **Armed** | conditions in 4.2, `!vellOutOfTune` | Hum off G; folio line *still out*; lid misses | Hears it first | Does not explain | **The bomb** (once) |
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

### 4.4 Why Wren belongs here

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
  business beat, not a flashback.

---

## 5. Integration with in-flight systems

Do not wait for #22 / #23 to merge to author beats. Do not rewrite
them. Plug in.

### 5.1 Cutscene queue — PR #22 (`cursor/leviathan-audit-fixes-342a`)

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

### 5.2 Voice acting spike — PR #23 (`cursor/voice-acting-spike-1167`)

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

### 5.3 Wren lineKeys (seed)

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
| `wren.vell_crack_01` | earned crack-open |

Do not voice every ambient bark in the first pass. Map the reveals
and the refrain. Unmapped barks stay silent no-ops, which is
correct for kettle chatter.

---

## 6. Implementation order (when we write code)

This document is the spec. When a cycle picks it up:

1. **`playBeats` adapter** on top of `playScene` + `#dlgBiz` +
   `pauseMs` timers that die in `drainScenes` / cutscene skip. No
   new queue.
2. **Voice-map fields** `delivery` / `subtext`; observer ignores
   `#dlgBiz` and empty/em-dash `#dlgText`.
3. **Vell interior** as a small `MAPS.vell` (home-sized, like
   `173`'s captain's house). Interactables from the table in 4.1.
   Flags listed in 2.2. Visit 1 authored exactly as 2.3.
4. **Visits 2–3 + ambient deck.** Then the armed bomb as a
   `L.cutscenes.play` id `vellBomb`.
5. **Smoke:** visit 1 is 5 boxes, one flag, no lore dump; SKIP
   mid-silence leaves no letterbox and no oscillator; SAVE mid-visit
   does not replay the reveal if the flag committed; unmapped
   kettle bark does not blip.

Do not start by voicing camps 1–6. They already play. Vell is the
proof the format is livable.

---

## 7. Authoring checklist (print this above a scene)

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
      bag, or tells the kettle.
- [ ] No romance meter, no greyed choice, no "Wren +1/10 to unlock."
- [ ] SKIP / menu / biome: silence cannot outlive the room.

If a draft fails two of these, it is not a Vell scene yet. It is
a landing cutscene wearing a library. Put it back.

---

*Leviathan. Bright coast, dark underneath, listening not killing.
Together, as always.*
