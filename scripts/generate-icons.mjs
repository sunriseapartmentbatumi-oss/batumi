// Odtwarza wszystkie ikony Sunrise z kanonicznego public/icon-512.png.
// Wymagania: Node i ImageMagick 7. Użycie: node scripts/generate-icons.mjs.
// Nie generuje obrazu OG ani nie modyfikuje pełnego logo i znaku wodnego (D154/D155).
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const master = join(root, "public/icon-512.png");
const source = readFileSync(master);
if (source.readUInt32BE(16) !== 512 || source.readUInt32BE(20) !== 512) {
  throw new Error("Ikona źródłowa musi mieć 512 × 512 px.");
}

function png(size) {
  return execFileSync("magick", [
    master, "-filter", "Lanczos", "-resize", `${size}x${size}`, "-strip",
    "-dither", "None", "-colors", "128", "-define", "png:compression-level=9", "PNG8:-",
  ], { maxBuffer: 8 * 1024 * 1024 });
}

writeFileSync(join(root, "src/app/icon.png"), png(96));
writeFileSync(join(root, "src/app/apple-icon.png"), png(180));
writeFileSync(join(root, "public/icon-192.png"), png(192));

// Standardowy plik ICO z kilkoma rozdzielczościami PNG, stabilny adres /favicon.ico.
const sizes = [16, 32, 48, 96];
const images = sizes.map(png);
const header = Buffer.alloc(6);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = 6 + 16 * sizes.length;
const entries = images.map((img, i) => {
  const entry = Buffer.alloc(16);
  entry.writeUInt8(sizes[i], 0);
  entry.writeUInt8(sizes[i], 1);
  entry.writeUInt16LE(1, 4);
  entry.writeUInt16LE(32, 6);
  entry.writeUInt32LE(img.length, 8);
  entry.writeUInt32LE(offset, 12);
  offset += img.length;
  return entry;
});
writeFileSync(join(root, "src/app/favicon.ico"), Buffer.concat([header, ...entries, ...images]));
