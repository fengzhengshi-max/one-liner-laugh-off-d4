// one-liner-laugh-off-d4: one funny line on any topic, short enough to read
// in a breath. Writes the line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one line, no more than 200 characters.
const LINE =
  "My code finally passed all the tests, so I celebrated by breaking it with a one-line improvement.";

// The gate only accepts 1 to 200 characters: refuse to write an invalid entry.
if (LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`Entry must be 1-200 characters, got ${LINE.length}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${outDir}/entry.txt`);
