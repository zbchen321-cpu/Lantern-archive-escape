// The Lantern Archive — make.fun hand-in program (Node 22+, stdlib only).
// Copies game/ and screenshots/ into the output directory and writes
// dossier.json with buildDossier from vendor/makefun-game.ts.
// Run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import {
  cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? join(process.cwd(), process.env.MAKEFUN_OUTPUT_DIR)
  : join(root, "out");
const gameDir = join(root, "game");
const shotsDir = join(root, "screenshots");

function fail(message: string): never {
  console.error("main.ts: " + message);
  process.exit(1);
}

if (!existsSync(join(gameDir, "index.html"))) fail("game/index.html is missing");
const shots = existsSync(shotsDir)
  ? readdirSync(shotsDir).filter((f) => /\.(png|jpe?g|webp)$/i.test(f)).sort()
  : [];
if (shots.length < 3 || shots.length > 4) {
  fail("screenshots/ must hold 3 or 4 screenshots, found " + shots.length);
}
for (const shot of shots) {
  const bytes = statSync(join(shotsDir, shot)).size;
  if (bytes > 256 * 1024) fail("screenshot " + shot + " is over 256 KiB (" + bytes + " bytes)");
}

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });
cpSync(gameDir, join(outDir, "game"), { recursive: true });
cpSync(shotsDir, join(outDir, "screenshots"), { recursive: true });

const dossier = buildDossier({
  gameDir,
  screenshotsDir: shotsDir,
  title: "The Lantern Archive",
});
writeFileSync(join(outDir, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");
console.log("Wrote " + join(outDir, "dossier.json") +
  " (game/ + " + shots.length + " screenshots copied)");
