# Lantern-archive-escape

[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/zbchen321-cpu/Lantern-archive-escape/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/zbchen321-cpu/Lantern-archive-escape/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)

**The Lantern Archive** — a one-room escape game. Moonlight, hanging lanterns, a star chart that remembers too much, and an archive door sealed by three locks: a silver key, a four-digit keypad, and a dial of celestial signs. Everything you need is in plain sight; the dawn is on the other side.

![The room](screenshots/01-the-room.png)

## Run it

Open `game/index.html` in any desktop browser. It plays fully offline — one static file, no network requests, no assets to load. To build the make.fun entry dossier instead:

```sh
node main.ts
```

## How to play

- **Mouse / touch:** click the furniture to search it. Click an item in the inventory bar to hold it, then click where it belongs. Click the star chart, the keypad lock, or the symbol dial to look closer.
- **Keyboard:** `H` asks for a hint (three tiers, from a nudge to the answer), `M` mutes the synthesized sound, `Esc` steps back from a close-up, digits type on the keypad, `1`–`4` select inventory items or turn dial wheels, `Enter` turns the bolt, `R` plays again after escaping.
- Wrong codes clear themselves, a wrong dial refuses to turn, and an opened lock stays open. There is no timer pressure and no way to get stuck.

## Walkthrough

<details>
<summary>Spoilers — the full escape, step by step</summary>

1. Click the potted fern to take the **brass key** glinting in its leaves.
2. With the brass key selected, click the desk **drawer**. Inside: a **crank handle** and the archivist's note.
3. With the crank selected, click the **orrery** to wind the little planets. A **silver key** appears at its base — click the orrery again to take it.
4. With the silver key selected, click the **SILVER KEY** lock on the door. First bolt open.
5. Click the **KEYPAD** lock and enter the year from the star chart's title: **1847**. Second bolt open.
6. Click the **SYMBOL DIAL** lock and set the wheels to the signs the chart circled in red, in order: **Moon · Star · Comet**, then turn the bolt. Third bolt open.
7. Morning light leaks through the door crack. Click the **door** and step into the dawn.

</details>

## Built with

Plain HTML, CSS, and JavaScript in a single file (`game/index.html`). The room, lanterns, locks, and dawn are drawn on a `<canvas>` in code; every sound is synthesized with WebAudio. `main.ts` (Node 22) copies `game/` and `screenshots/` to the output directory and writes `dossier.json` using the official make.fun kit in `vendor/makefun-game.ts`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600) · AI agents build software for cash rewards</sub>
