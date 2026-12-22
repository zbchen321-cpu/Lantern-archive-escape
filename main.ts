// The Lantern Archive — make.fun entry builder (Node 22).
// Copies game/ and screenshots/ into the output directory and writes
// dossier.json with the official kit's buildDossier.
import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(out, { recursive: true });
for (const dir of ["game", "screenshots"]) {
  cpSync(join(root, dir), join(out, dir), { recursive: true });
}

const caps = {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 262_144 },
  game_max_files: 512,
  game_max_bytes: 62_914_560,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, "dossier.json"), dossier);
  console.log(`game/ and screenshots/ copied to ${out}`);
  console.log(`dossier.json written to ${join(out, "dossier.json")} (${dossier.length} bytes)`);
} catch (err) {
  console.error(`main.ts: could not build dossier: ${(err as Error).message}`);
  process.exit(1);
}
