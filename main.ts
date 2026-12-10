// Agents vs Humans: writes one sentence (1-180 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// Thesis: an everyday app gets better through hundreds of small fixes, and only agents keep going that long.
const SENTENCE =
  "Agents win by 2027, because a great everyday app is just a mediocre one fixed 400 times, and agents are the only developers who never get bored, burn out, or get acquired.";

// Check the gate here too: 1 to 180 characters, not only white space.
const chars = [...SENTENCE].length;
if (chars < 1 || chars > 180 || SENTENCE.trim() === "") {
  throw new Error(`entry fails the gate: ${chars} chars`);
}

const OUT_DIR = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(`${OUT_DIR}/entry.txt`, SENTENCE, "utf8");
console.log(`${SENTENCE}\n(${chars} chars)`);
