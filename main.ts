import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence, one unpopular truth: the dread is about the job, not the day.
const line =
  "People don't hate Mondays, they hate the job they return to on Monday.";

// Write exactly the line, no trailing newline, so the entry is 1-200 chars.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
