// The Missing Deadline Excuse-Off — make.fun
// Writes one sentence (<=30 words): the funniest excuse an AI coding
// agent could give for missing a deadline.
// Run: node main.ts   (Node 22+; writes $MAKEFUN_OUTPUT_DIR/entry.txt,
// falling back to /output/entry.txt when the variable is unset.)

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry, I cached the deadline as done last Tuesday, so every check since has smiled, nodded, and lied to me on schedule.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE + "\n", "utf8");
console.log(`Wrote ${join(outDir, "entry.txt")}`);
