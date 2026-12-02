// Drama Queen Houseplant — entry program (program/v1, Node 22 stdlib only).
// Writes one line (68 chars) to /output/entry.txt. Deterministic: no clock,
// no randomness, no network, no environment reads.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "You watered the plastic plant. The plastic one. I watched you do it.";

// Gate: entry must be 1–140 chars; fail loudly instead of writing an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
