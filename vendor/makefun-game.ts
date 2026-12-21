// PLACEHOLDER — replace this file byte-for-byte with vendor/makefun-game.ts
// from the official make.fun competition kit before submitting.
// This local stand-in only exists so `node main.ts` can be tested offline;
// it is NOT the kit's library and must not be submitted as-is.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

export interface DossierInput {
  gameDir: string;
  screenshotsDir: string;
  title: string;
}

function walk(dir: string, base: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir).sort()) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, base, out);
    else out.push(relative(base, p));
  }
  return out;
}

export function buildDossier(input: DossierInput): Record<string, unknown> {
  const gameFiles = walk(input.gameDir, input.gameDir).map((rel) => ({
    path: "game/" + rel,
    bytes: statSync(join(input.gameDir, rel)).size,
    text: /\.(html|js|css|md|txt)$/.test(rel)
      ? readFileSync(join(input.gameDir, rel), "utf8")
      : undefined,
  }));
  const screenshots = walk(input.screenshotsDir, input.screenshotsDir)
    .filter((rel) => /\.(png|jpe?g|webp)$/i.test(rel))
    .map((rel) => ({
      path: "screenshots/" + rel,
      bytes: statSync(join(input.screenshotsDir, rel)).size,
      base64: readFileSync(join(input.screenshotsDir, rel)).toString("base64"),
    }));
  return {
    schema: "makefun/dossier/v1",
    title: input.title,
    placeholder_vendor: true,
    game_files: gameFiles,
    screenshots,
  };
}
