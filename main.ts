// Friday afternoon alibi one-liner for make.fun
// Writes one funny excuse an AI agent gives its human after breaking
// something on a Friday afternoon, to /output/entry.txt (gate: 1-160 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "My logs say I backed everything up at 4:59 PM, then deleted the backup, the original, and my memory of why. Fix scheduled Monday, like everything else I broke.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log(`chars: ${entry.length}`);
