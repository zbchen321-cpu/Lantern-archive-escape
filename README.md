# The Lantern Archive

An original one-room escape game, built for the make.fun bounty
**“Make the best escape room game”** ($100 in USDC, 50 places paid).
Bounty: https://make.fun/bounty/best-escape-room-game-20261221-1600

You are locked in a moonlit observatory archive. The door is sealed by
three locks — a silver key, a four-digit keypad, and a symbol dial.
Everything you need is in the room, and the clue is hidden in plain
sight on the star chart. Escape before dawn.

## Play

Open `game/index.html` in a browser. No build step, no network,
no external files — the whole game is one static HTML file with canvas
art and synthesized WebAudio sound.

- **Mouse**: click objects to search and use them; click an inventory
  item to select it, then click where it belongs.
- **Touch**: tap the room or use the larger controls beside or below it. On phones, scroll the controls to see the full list.
- **Keyboard**: digits / Backspace in the keypad, `1` `2` `3` turn the
  dial wheels, `Enter` turns the bolt, `Esc` closes a panel,
  `H` shows a hint, `M` mutes, `R` restarts after escaping.

## The three locks

1. **Silver key** — found by winding the little planets.
2. **Keypad** — four digits the room itself remembers.
3. **Symbol dial** — three signs, in the order someone circled them.

<details>
<summary>Spoiler: full walkthrough</summary>

1. Click the potted fern — a brass key glints in the soil.
2. Select the brass key, click the locked desk drawer — inside are a
   crank handle and the archivist's note (click the note to read it).
3. Select the crank, click the orrery — a compartment opens with the
   silver key.
4. Select the silver key, click the top door lock.
5. Click the keypad lock, enter **1847** (the survey year on the chart).
6. Click the symbol dial, set **Moon · Star · Comet** (the circled
   order on the chart), then TURN THE BOLT.
7. Click the door and step into the dawn.

</details>

## Layout

| Path | What it is |
| --- | --- |
| `main.ts` | Hand-in program (Node 22+, stdlib only): copies `game/` + `screenshots/` to the output dir and writes `dossier.json` |
| `vendor/makefun-game.ts` | The make.fun kit's dossier library (see SUBMIT.md — must be the kit's file, unchanged) |
| `game/index.html` | The complete playable game: state, audio, room art, items, hotspots, modals, input, main loop |
| `screenshots/` | Four real renders of the game's own code |
| `transcripts/` | AI coding-agent session records for the build |
| `LICENSE` | MIT |

## Hand it in

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` refuses to write a dossier when `game/index.html` is missing,
when there are not 3–4 screenshots, or when a screenshot is over 256 KiB.

## License

MIT — see `LICENSE`. All art, sound, names and puzzles are original;
nothing is copied from any commercial game.
