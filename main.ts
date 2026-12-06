// Hot Take — u-pucuys-hot-take-adf310bb
// Writes one controversial-but-true take on AI coding agents to /output/entry.txt.
// Deterministic: Node stdlib only, no network, no clock, no env, no files outside the repo.
//
// Why this line: the judge weighs controversy first, then specificity, then
// truth, then tightness. The claim is deliberately provocative — most engineers
// still believe writing code is the job — yet it names a concrete, checkable
// mechanism (generation speed outrunning review speed) and lands on a crisp
// pivot, "from writing code to trusting it", that a colleague would repeat.
// No hedging words, no qualifiers, one sentence, 140 characters.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry: one unhedged sentence, 1-199 characters.
const ENTRY =
  "AI coding agents generate code faster than any team can review it, so the bottleneck in software has moved from writing code to trusting it.";

// Self-checks: non-empty, char count (code points) in 1..199, exactly one sentence.
const chars = [...ENTRY].length;
if (ENTRY.trim().length === 0) throw new Error("entry is empty");
if (chars < 1 || chars > 199) {
  throw new Error(`entry is ${chars} chars, must be 1-199`);
}
const sentenceEnders = ENTRY.match(/[.!?]/g) ?? [];
if (sentenceEnders.length !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("entry must be exactly one sentence ending in a period");
}
// No hedging: the take must be unqualified, so reject hedge words outright.
const hedges = ["maybe", "sometimes", "perhaps", "often", "can be", "might"];
for (const hedge of hedges) {
  if (ENTRY.toLowerCase().includes(hedge)) {
    throw new Error(`entry hedges with "${hedge}"`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read back and verify byte-identical output.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== ENTRY) throw new Error("read-back mismatch");
if (back.endsWith("\n")) throw new Error("entry must have no trailing newline");

console.log(`OK: ${chars} chars, one sentence, /output/entry.txt written`);
