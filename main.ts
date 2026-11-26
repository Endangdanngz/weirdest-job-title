// Weirdest Job Title — Blind Judge Showdown
// make.fun entry: one-line job title, written to output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE = "Lead Pigeon Negotiator, Central Park Division";
const OUT = "output/entry.txt";

// Ensure the output directory exists before writing the entry file.
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, LINE + "\n", "utf8");
console.log(LINE);
