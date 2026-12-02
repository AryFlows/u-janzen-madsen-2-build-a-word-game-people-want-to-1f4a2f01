// main.ts — Wordforge Duel hand-in: copies game/ and screenshots/ into the
// output directory and writes dossier.json via the kit's buildDossier.

import { cpSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// The output dir is a mounted volume in the grader: never remove it, clear contents only.
mkdirSync(outDir, { recursive: true });
for (const child of readdirSync(outDir)) {
  rmSync(join(outDir, child), { recursive: true, force: true });
}

cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true });
cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });

const shotCount = readdirSync(join(outDir, 'screenshots')).filter((n) => /\.(png|jpe?g)$/i.test(n)).length;
if (shotCount < 3 || shotCount > 4) {
  throw new Error(`Wordforge Duel hand-in: expected 3-4 screenshots, found ${shotCount}`);
}

const dossier = buildDossier(outDir, {
  text_max_bytes: 4 * 1024 * 1024,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
});
writeFileSync(join(outDir, 'dossier.json'), dossier);

console.log(`Wordforge Duel handed in: game/ + screenshots/ + dossier.json (${dossier.length} bytes) -> ${outDir}`);
