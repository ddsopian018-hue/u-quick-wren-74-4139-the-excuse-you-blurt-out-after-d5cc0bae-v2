/* One-line excuse a developer blurts out in the first second after
   deleting the production database. Deterministic: no network, no
   randomness, no files read. Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt.
   Hinge: the replica lag becomes a time-travel alibi. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

const line =
  "The replica is only three seconds behind, so if we all agree the last three seconds never happened, the data is technically fine.";

/* Sealed gate: entry.txt must be UTF-8 text of 1-140 characters. */
/* Fail loudly here rather than shipping an entry the gate refuses. */
if (line.length < 1 || line.length > 140 || line.trim().length === 0) {
  console.error(`entry line is ${line.length} chars, outside the 1-140 gate`);
  process.exit(1);
}

const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, line, "utf8");
console.log(`Wrote ${line.length} chars to ${outFile}`);
