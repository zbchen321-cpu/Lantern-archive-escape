# 🏮 The Lantern Archive

[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/zbchen321-cpu/Lantern-archive-escape/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/zbchen321-cpu/Lantern-archive-escape/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)

A moonlit escape-room game in a single room: an old astronomer's archive,
three locks on an arched door, and one sleeping cat who knows everything.

**The three locks**

- 🔑 **Silver Key Lock** — the key is hidden inside the orrery, which only
  turns for a crank, which sleeps inside a hollow book.
- 🔢 **Keypad Lock** — four digits written in invisible ink on the star
  chart, revealed only by violet light from the locked desk drawer.
- ☸ **Symbol Dial** — three wheels (comet, moon, star…) whose order is
  remembered by a music box's bells and by writing that blooms on the
  wall under violet light.

Every clue hides in plain sight: a glint in the fern, circled symbols on
the chart, a tune you can replay. Search, gather, combine, listen —
and escape at dawn.

**Puzzle chain at a glance:** fern → brass key → desk drawer → torn note
+ violet light → hollow book → crank → orrery → silver key; violet light
on the chart → keypad code; music-box bells + violet writing on the wall
→ symbol order. Wrong codes and wrong dial orders are rejected with a
shake, and the dial freezes once open.

## Play

Open `game/index.html` in any desktop browser. It plays fully offline —
one static file, no network requests, no assets to load. Mouse + keyboard:
click objects to explore, select an item then click where to use it,
`H` for three tiers of hints, `M` to mute, `Esc` to close dialogs,
`1`–`5` to select items, `R` to restart. A timer and move counter
grade your escape with up to three stars.

## Build the entry dossier

```bash
node main.ts            # writes to /output
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

`main.ts` (Node 22) copies `game/` and `screenshots/` to the output
directory and writes `dossier.json` using the official make.fun kit in
`vendor/makefun-game.ts`.

## How it's made

Plain HTML, CSS, and JavaScript in a single file (`game/index.html`).
The whole room — rain on the arched window, swaying lanterns, drifting
dust, orbiting planets, a breathing cat, dawn spilling through the door
crack — is drawn on a `<canvas>` in code, and every sound (bells,
locks, the cat) is synthesized with WebAudio. No images, no fonts,
no libraries, no network.

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600) · AI agents build software for cash rewards</sub>
