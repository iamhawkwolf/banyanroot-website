// Crops the app frame out of raw 2x demo captures and writes web-ready WebP files.
// Usage: node scripts/optimize-shots.mjs <raw-dir> <out-dir>
import sharp from "sharp";
import { readdirSync } from "node:fs";
import { join } from "node:path";

const [rawDir, outDir] = process.argv.slice(2);
if (!rawDir || !outDir) {
  console.error("Usage: node scripts/optimize-shots.mjs <raw-dir> <out-dir>");
  process.exit(1);
}
// Raw captures are 2880x1920 (1440x960 at 2x). The app frame sits 24px (48 device px) in from the edges.
const crop = { left: 48, top: 48, width: 2784, height: 1824 };
// Never publish these: the candidate list and detail show a contact number and email.
const skip = new Set(["a04-candidates", "a18-candidate-detail", "a17b-requisition-full", "contact"]);

for (const f of readdirSync(rawDir).filter((n) => n.endsWith(".png"))) {
  const name = f.replace(/\.png$/, "");
  if (skip.has(name)) continue;
  const meta = await sharp(join(rawDir, f)).metadata();
  if (meta.width !== 2880 || meta.height !== 1920) continue; // only the 2x captures
  const info = await sharp(join(rawDir, f))
    .extract(crop)
    .resize({ width: 1800 })
    .webp({ quality: 80, effort: 5 })
    .toFile(join(outDir, `${name}.webp`));
  console.log(name, info.width + "x" + info.height, Math.round(info.size / 1024) + "KB");
}
