// Late Again: The One-Line Excuse-Off — make.fun entry.
//
// Writes one excuse for arriving late — a single sentence of
// 102 characters, under the 140-character cap — to /output/entry.txt,
// and prints the same line.
// Deterministic: no randomness, no network, no input, no secrets.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "My smart lock decided I was an intruder, so I spent twenty minutes negotiating with my own front door.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE + "\n", "utf8");
console.log(EXCUSE);
