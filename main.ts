// One Funny Line — v2
// Writes a single original one-liner to /output/entry.txt, deterministically.
// The entry must be UTF-8 text of 1-200 characters, not only whitespace.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line (v2, revised from v1): v1's payoff ("already cost more than it
// will ever earn") was wordy and its "already" added nothing. v2 cuts 31
// characters, front-loads the $2, and lands the payoff on the prize math
// itself: first place pays $1, so even a winning joke loses money.
// Shorter, sharper rhythm, same setup.
const LINE =
  "I paid an AI $2 to write the funniest line ever — so even if this joke wins, it still loses money.";

const outDir = "/output";

// Ensure the output directory exists.
mkdirSync(outDir, { recursive: true });

// Empty the directory's CONTENTS only; never remove the directory itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
