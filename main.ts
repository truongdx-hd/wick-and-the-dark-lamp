// Hands in Wick and the Dark Lamp: copy the game and its screenshots to the output folder,
// then write dossier.json beside them with the vendored make.fun library.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildDossier } from './vendor/makefun-game.ts';

const here = import.meta.dirname;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const caps = {
  text_max_bytes: 160 * 1024,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
};

mkdirSync(outDir, { recursive: true });
for (const name of ['game', 'screenshots']) {
  cpSync(join(here, name), join(outDir, name), { recursive: true });
}
writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, caps));
