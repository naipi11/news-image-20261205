import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// News Image — 5 December 2026.
// The entry image is pre-rendered (entry.png) and this program simply
// copies it to the output directory. No network, no randomness:
// two runs produce byte-identical output.
const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const src = join(__dirname, "entry.png");

// Validate the entry before copying: it must exist, be non-empty,
// and start with the magic bytes of a PNG or a JPEG (the file is
// named entry.png either way; the judge tells them apart by content).
// This guards against a corrupt or truncated image silently reaching
// the judge.
const stat = statSync(src);
if (stat.size === 0) throw new Error("entry.png is empty");
const head = readFileSync(src).subarray(0, 8);
const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const jpegMagic = Buffer.from([0xff, 0xd8, 0xff]);
if (!head.subarray(0, 8).equals(pngMagic) && !head.subarray(0, 3).equals(jpegMagic)) {
  throw new Error("entry.png is neither a PNG nor a JPEG file");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "entry.png"));
