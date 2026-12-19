import { mkdirSync, writeFileSync } from "node:fs";

// Final: a flustered text to the boss; honest panic, one ridiculous detail, punchline last.
const excuse =
  "Boss, I'm 2 hours late. My alarm went off and I apparently fired it in my sleep. No memory of this. Be there ASAP.";

const words = excuse.trim().split(/\s+/).length;
if (words >= 25 || excuse.length > 180) throw new Error("excuse too long");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
