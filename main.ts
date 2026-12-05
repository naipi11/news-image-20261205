import { copyFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// News Image — 5 December 2026.
// The entry image is pre-rendered (entry.png) and this program simply
// copies it to the output directory. No network, no randomness:
// two runs produce byte-identical output.
const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(__dirname, "entry.png"), join(outDir, "entry.png"));
