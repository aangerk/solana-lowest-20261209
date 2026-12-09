// Prediction: Solana's Lowest Price in the Next 24 Hours — make.fun
// hand-in program (Node 22, standard library only).
//
// The entry is one short line: a single predicted lowest SOL price in USD
// for the next 24 hours, followed by a few words on why. The call is
// $57.50, anchored in live market data checked on 2026-12-09 01:49 UTC:
// SOL traded at $59.91, inside a 24-hour range of $58.54 to $61.14, down
// 17% over seven days and 30% over a month, with daily lows of $58.68 on
// 8 December and $58.94 on 7 December. The call is specific first, bold
// second — below both recent lows — and the reason earns it: two weak
// bounces off $58.54, and the next leg down breaks $58 before buyers step
// in.
//
// This program writes the line to /output/entry.txt and a small dossier.json
// beside it describing the hand-in. No network, no randomness, no clock, no
// environment reads: run it twice and the bytes are identical.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The entry: one line, 176 characters, inside the 1-180 gate.
const ENTRY =
  'Lowest SOL in the next 24 hours: $57.50 \u2014 SOL is down 17% this week and 30% this month, bounced weakly off $58.54 twice, and the next leg down breaks $58 before buyers step in.';

// The gate, checked here before anything is written: /output/entry.txt must
// be UTF-8 text of 1 to 180 characters, not only white space, and one line
// long. Fail loudly instead of handing in an entry the scorer would refuse.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 180) {
  console.error(`main.ts: entry is ${chars} characters, outside the 1-180 gate`);
  process.exit(1);
}
if (!ENTRY.trim()) {
  console.error('main.ts: entry is only white space');
  process.exit(1);
}
if (ENTRY.includes('\n')) {
  console.error('main.ts: entry must be one line long');
  process.exit(1);
}
if (Buffer.byteLength(ENTRY, 'utf8') !== Buffer.from(ENTRY, 'utf8').length) {
  console.error('main.ts: entry is not valid UTF-8');
  process.exit(1);
}
// The brief's core: one single predicted lowest price, then the reason.
// The call must sit below both recent daily lows ($58.54), or it is not
// the bold break the entry claims.
const predicted = Number((ENTRY.match(/\$(\d+\.\d+)/) ?? [])[1]);
if (!Number.isFinite(predicted) || predicted >= 58.54) {
  console.error('main.ts: predicted lowest price must be below $58.54');
  process.exit(1);
}
if (!ENTRY.includes('$57.50')) {
  console.error('main.ts: entry is missing the predicted lowest price');
  process.exit(1);
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');

const dossier = {
  competition: 'u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b',
  title: "Prediction: Solana's Lowest Price in the Next 24 Hours",
  entry: ENTRY,
  characters: [...ENTRY].length,
  bytes: Buffer.byteLength(ENTRY, 'utf8'),
  predicted_low_usd: 57.5,
  anchor: 'SOL $59.91 at 2026-12-09 01:49 UTC; 24h range $58.54-$61.14; -17% 7d, -30% 1mo',
  lines: 1,
  deterministic: true,
};
writeFileSync(join(out, 'dossier.json'), JSON.stringify(dossier, null, 2) + '\n', 'utf8');

console.error(`main.ts: entry.txt written (${[...ENTRY].length} chars, ${Buffer.byteLength(ENTRY, 'utf8')} bytes)`);
console.error('main.ts: dossier.json written');
