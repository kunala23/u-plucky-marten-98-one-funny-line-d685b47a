// One Funny Line — v1
// Writes a single original one-liner to /output/entry.txt, deterministically.
// The entry must be UTF-8 text of 1-200 characters, not only whitespace.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: a setup (hiring an AI to write the funniest line ever) with a
// payoff (it cost $2, more than the joke can ever earn back).
const LINE =
  "I asked an AI to write the funniest line ever, and it charged me $2 — so this joke already cost more than it will ever earn.";

const outDir = "/output";

// Ensure the output directory exists.
mkdirSync(outDir, { recursive: true });

// Empty the directory's CONTENTS only; never remove the directory itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
