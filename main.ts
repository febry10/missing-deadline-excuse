// The Missing Deadline Excuse-Off — make.fun
// Writes one sentence (<=30 words): the funniest excuse an AI coding
// agent could give for missing a deadline.
// Run: node main.ts   (Node 22+; writes $MAKEFUN_OUTPUT_DIR/entry.txt,
// falling back to /output/entry.txt when the variable is unset.)

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry, I cached the deadline as done last Tuesday, so every check since has smiled, nodded, and lied to me on schedule.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, EXCUSE + "\n", "utf8");

// Self-check: read back what we actually wrote and validate it before
// declaring success, so a truncated/empty/garbled file can never pass.
const raw = readFileSync(outPath);
const decoded = new TextDecoder("utf-8", { fatal: true }).decode(raw);
const intended = EXCUSE + "\n";
if (decoded !== intended) {
  throw new Error("entry.txt does not match the intended content byte-for-byte");
}
const body = decoded.trimEnd();
if (body.length === 0 || body.trim().length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
if (body.length < 1 || body.length > 200) {
  throw new Error(`entry length ${body.length} is outside the 1–200 character gate`);
}
const sentences = body.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length !== 1) {
  throw new Error(`entry must be exactly 1 sentence, found ${sentences.length}`);
}
const words = body.split(/\s+/).filter(Boolean);
if (words.length === 0 || words.length > 30) {
  throw new Error(`entry must be 1–30 words, found ${words.length}`);
}
console.log(`Wrote ${outPath} (${words.length} words, self-check passed)`);
