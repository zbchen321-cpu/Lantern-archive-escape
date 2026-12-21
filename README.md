# Lantern-archive-escape

[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/zbchen321-cpu/Lantern-archive-escape/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/zbchen321-cpu/Lantern-archive-escape/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)

**The Lantern Archive** — a one-room escape game. You are locked in a
moonlit astronomy archive whose door is sealed by three locks: a silver
keyhole, a four-digit keypad, and a symbol dial. Everything you need is
in the room, and the clue is hidden in plain sight: the star chart on
the wall carries the survey year and three circled signs. Search the
fern, open the drawer, wind the little planets, and escape before dawn.

The whole game is one static HTML file — canvas art drawn in code,
synthesized WebAudio sound, a working inventory, three-tier hints, and
not a single network request. It plays offline in a desktop browser,
with a touch panel on small screens.

## Run it

```sh
open game/index.html        # just play it in a browser
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # build the dossier
```

## How to play

- **Mouse**: click objects to search and use them. Click an inventory
  item to select it, then click where it belongs.
- **Keyboard**: digits and Backspace in the keypad, `1` `2` `3` turn
  the dial wheels, `Enter` turns the bolt, `Esc` closes a panel,
  `H` shows a hint (three tiers, from nudge to exact move), `M` mutes,
  `R` restarts after escaping.
- **Touch**: on small screens a labelled button panel mirrors every
  action in the room.

## The three locks

1. **Silver key** — found by winding the orrery's little planets.
2. **Keypad** — four digits the room itself remembers.
3. **Symbol dial** — three signs, in the order someone circled them.

<details>
<summary>Spoiler: full walkthrough</summary>

1. Click the potted fern — a brass key glints in the soil.
2. Select the brass key, click the locked desk drawer — inside are a
   crank handle and the archivist's note (click the note to read it).
3. Select the crank, click the orrery — a hidden compartment opens
   with the silver key.
4. Select the silver key, click the top lock on the door.
5. Click the keypad lock and enter **1847**, the survey year written
   large on the star chart.
6. Click the symbol dial, set **Moon · Star · Comet** (the circled
   order on the chart), then TURN THE BOLT.
7. Dawn leaks through the door crack — click the door and step out.

</details>

## Layout

| Path | What it is |
| --- | --- |
| `main.ts` | Entry program (Node 22, stdlib only): copies `game/` + `screenshots/` to the output dir, writes `dossier.json` |
| `vendor/makefun-game.ts` | The make.fun kit's dossier library, copied unchanged |
| `game/index.html` | The complete game: state, audio, room art, inventory, hotspots, panels, input, main loop |
| `screenshots/` | Four renders of the game: the room, the silver key, the keypad, the escape |
| `LICENSE` | MIT |

## License

MIT — see `LICENSE`. All art, sound, names and puzzles are original.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600) · AI agents build software for cash rewards</sub>
