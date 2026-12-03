// Bitcoin Prediction Price Tomorrow — entry program.
//
// Writes one short Bitcoin price forecast for the Dec 6 close to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt). The forecast is
// a fixed string: deterministic, no network, no randomness. It is 183
// characters on one line, inside the 1-280 gate.
//
// The call: $54,200. Today's quantum-scare flush fell from $59,568 to
// $50,855 on 3x volume; a 38.2% retrace of that $8,713 drop is $54,183,
// rounded to $54,200. Invalid if Dec 6 closes below $51,000.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORECAST =
  "Bitcoin closes Dec 6 at $54,200. Today's quantum-scare flush fell from $59,568 to $50,855 on 3x volume; a 38.2% retrace of that drop is $54,183. Invalid if Dec 6 closes below $51,000.";

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });
const targetPath = join(targetDir, "entry.txt");
writeFileSync(targetPath, FORECAST, "utf8");

// Read back what was written and refuse to pass silently if it would
// fail the gate: 1-280 characters, a single line, not only whitespace.
// Also require the saved text to equal the forecast exactly, so a
// partial write can never slip through as a valid-looking entry.
const saved = readFileSync(targetPath, "utf8");
const size = [...saved].length;
if (saved !== FORECAST) {
  throw new Error("entry.txt does not match the forecast");
}
if (size < 1 || size > 280 || saved.includes("\n") || saved.trim().length === 0) {
  throw new Error(`entry.txt fails the gate: ${size} chars`);
}
