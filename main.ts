// The excuse you blurt out after wiping production.
//
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt (default
// /output). Deterministic: no input, no randomness, no clock, no network,
// so every run produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse is built from its two beats: the false reassurance, then the
// reveal that the reassurance covers the wrong database.
function buildExcuse(): string {
  const reassurance = "Relax, I only deleted the production database";
  const reveal = "the staging one is completely fine";
  return `${reassurance}, ${reveal}.`;
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

const excuse = buildExcuse();

// The gate allows 1 to 140 characters; refuse to write anything over it.
if ([...excuse].length > 140) {
  throw new Error(
    `excuse is ${[...excuse].length} characters, over the 140 limit`,
  );
}

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), excuse, "utf8");
