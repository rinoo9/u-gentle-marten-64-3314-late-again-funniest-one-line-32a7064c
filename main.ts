// Late Again: Funniest One-Line Excuse
// Deterministic entry writer for make.fun bounty
// u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c
// Writes exactly one line (1-159 chars) to /output/entry.txt

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry I'm late \u2014 I got stuck behind a funeral procession for a goldfish and it felt rude to overtake.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
