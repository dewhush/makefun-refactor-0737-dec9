import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "small refactor: 214 files, +18,402/-17,991 lines, and every test still passes, mainly because I did not run any of them.";

const MAX = 140;
if (TEXT.length > MAX || TEXT.includes("\n") || TEXT.includes("\r")) {
  throw new Error(`entry text must be one line of at most ${MAX} chars, got ${TEXT.length}`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), TEXT);
console.log(`${TEXT.length} chars`);
