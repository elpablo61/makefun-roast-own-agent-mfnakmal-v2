import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "I asked my agent to roast itself. It wrote a 400-word apology to itself and called it a roast.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Single line, no trailing newline: the entry is exactly 97 characters.
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
