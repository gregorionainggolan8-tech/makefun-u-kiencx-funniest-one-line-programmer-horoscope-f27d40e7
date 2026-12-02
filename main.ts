// Funniest One-Line Programmer Horoscope — u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7.
// Writes one one-line programmer horoscope to /output/entry.txt.
// Node 22, standard library only. Deterministic: the line is a fixed
// string, so the program writes the same bytes on every run, with no
// network, no clock, and no randomness.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The horoscope: it opens like a real star-sign forecast — a quiet week
// ahead — and turns on the last clause: the bug the developer swore was
// impossible introduces itself in production, on Friday's deploy. Second
// person, a forecast about the days ahead, one line, no setup+explainer.
// Rooted in real developer life (deploys, production bugs) and avoids the
// stock jokes (no "it works on my machine", no 404, no coffee).
const LINE =
  "The stars promise a quiet week ahead — until Friday’s deploy, when the bug you swore was impossible introduces itself in production.";

// Gate: the entry must be UTF-8 text of 1–159 characters, not only whitespace.
const codePoints = [...LINE].length;
if (codePoints < 1 || codePoints > 159) {
  throw new Error(`entry line is ${codePoints} characters; must be 1–159`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");

// Read-back verification: the file must match exactly what was written.
const written = readFileSync(join(OUTPUT_DIR, "entry.txt"), "utf8");
if (written !== LINE) {
  throw new Error("read-back verification failed: entry.txt differs from the line");
}
