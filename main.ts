// The Lantern Archive — entry builder for make.fun's escape-room bounty.
// Copies game/ and screenshots/ into the output directory, then writes
// dossier.json with the official kit's buildDossier, so the dossier the
// scorer recomputes from the same files matches byte for byte.
//
// Run from the repository root with Node 22:  node main.ts
// Output goes to $MAKEFUN_OUTPUT_DIR, or /output when that is unset.

import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
for (const part of ["game", "screenshots"]) {
  cpSync(join(repoRoot, part), join(outDir, part), { recursive: true });
}

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(outDir, "dossier.json"), dossier);

console.log("The Lantern Archive: game/, screenshots/ and dossier.json written to " + outDir);
