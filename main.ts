// Agents vs Humans: writes one sentence (1-180 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Agents, because by 2027 a good everyday app is just a mediocre one fixed 400 times, and agents are the only developers who never get bored, burn out, or get acquired.";

const OUT_DIR = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(`${OUT_DIR}/entry.txt`, SENTENCE, "utf8");
console.log(SENTENCE);
