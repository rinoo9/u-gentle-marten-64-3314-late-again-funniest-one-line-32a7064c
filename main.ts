// Late Again: Funniest One-Line Excuse
// Deterministic entry writer for make.fun bounty
// u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c
// Writes exactly one line (1-159 chars) to /output/entry.txt

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry I'm late \u2014 I was held hostage by a group of pigeons blocking the sidewalk, and they refused to negotiate.";

const MAX_CHARS = 159;
if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`Entry must be 1-${MAX_CHARS} chars, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
