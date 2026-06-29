// Rasterizes public/og-image.svg into public/og-image.png (1200x630) for social previews.
// Run with: node scripts/gen-og.mjs   (from the client/ folder)
import sharp from "sharp";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const svgPath = path.join(__dirname, "..", "public", "og-image.svg");
const pngPath = path.join(__dirname, "..", "public", "og-image.png");

const svg = await readFile(svgPath);
const png = await sharp(svg, { density: 200 }).resize(1200, 630).png().toBuffer();
await writeFile(pngPath, png);
console.log(`Wrote ${pngPath} (${(png.length / 1024).toFixed(1)} KB)`);
