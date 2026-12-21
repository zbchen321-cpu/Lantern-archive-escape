// The Lantern Archive — make.fun entry program (Node 22, standard library only).
//
// The game itself is game/index.html: one static file a desktop browser plays
// offline (canvas art drawn in code, synthesized sound, no network requests).
// This program hands the entry in: it copies game/ and screenshots/ from
// beside this file into the output directory (MAKEFUN_OUTPUT_DIR locally,
// /output in the grader) and writes dossier.json there with the vendored
// make.fun library — the summary the judge reads.
//
// Run it yourself before submitting:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The bounty's caps: at most 4 screenshots of 256 KiB each, a bounded game/
// tree, and a 160 KiB dossier text. Passing them all means this program
// refuses exactly what the scorer would refuse.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log(`dossier.json written to ${out} — The Lantern Archive is ready to hand in.`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  // The grader keeps a run's output from you, so read refusals here, locally.
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
