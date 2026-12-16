// FALSELIGHT — entry program.
// The game lives in game/ (index.html plus src/scenes.js, src/art.js,
// src/audio.js, src/main.js): 16 painted harbours, each a pair of
// near-identical SVG pictures hiding 9 planted differences — 144 lies in
// all, and 3 wrong taps floods the lamp room. It plays offline in a
// desktop browser with mouse and keyboard, no network request.
// This program copies game/ and screenshots/ to the output directory and
// writes dossier.json with the vendored make.fun library, exactly as the
// sealed scorer will read it.
//
//   node serve.ts                                  # play it locally
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # build dossier
//   ?seed=12345 replays the same 144 lies; share the seed to race a friend.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Copy the game exactly as it will be served, plus its screenshots.
mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's caps: at most 4 screenshots of 256 KiB each, a bounded
// game/ tree, and a text budget for the dossier's source outline.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`dossier.json written: ${Buffer.byteLength(dossier)} bytes`);
  console.log('Nine lies per harbour, 144 in all — catch them before the lamp room floods.');
  console.log('16 harbours, 3 flames, one lamp: every wrong tap lets the sea in.');
  console.log('game/ and screenshots/ copied to', out);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
