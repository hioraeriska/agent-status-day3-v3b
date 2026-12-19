import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const status =
  "Day three: your five-minute task calls you Dad now and asks why you never visit.";

const target = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), status + "\n", "utf8");
