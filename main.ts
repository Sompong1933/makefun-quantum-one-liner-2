import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Quantum One-Liner Sprint — make.fun bounty
// u-adzinsyariif-quantum-one-liner-sprint-fbe18676
// The line: a quantum computer speaks in first person. It has done the
// most quantum thing possible — checked 4,096 parallel universes — and
// the payoff is crushingly mundane: every version of itself got ripped
// off by the same vending machine. The line is 169 characters, well
// inside the 280 cap, and it stays one line with no trailing newline.
// The joke lands on the collision between godlike many-worlds power and
// a one-dollar bureaucratic defeat. Superposition is great; refunds
// aren't. The em dash before the kicker is the beat where the quantum
// computer sighs.
const LINE =
  "I checked 4,096 parallel universes for the best lunch spot, and in every single one the vending machine ate my dollar — turns out superposition is great, refunds aren't.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const chars = [...LINE].length;
if (chars < 1 || chars > 280) {
  throw new Error(`line is ${chars} chars, bounty allows 1-280`);
}
if (LINE.trim().length === 0) {
  throw new Error("line is whitespace-only");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
