// Generuje ikony rastrowe i obraz Open Graph ze źródła src/app/icon.svg.
// Użycie (bez zmian w package.json):
//   mkdir /tmp/icongen && cd /tmp/icongen && npm i @resvg/resvg-js
//   ICONGEN_DIR=/tmp/icongen node scripts/generate-icons.mjs
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(join(process.env.ICONGEN_DIR ?? ".", "noop.js"));
const { Resvg } = require("@resvg/resvg-js");
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const svg = readFileSync(join(root, "src/app/icon.svg"), "utf8");
const png = (source, width) => new Resvg(source, { fitTo: { mode: "width", value: width }, font: { loadSystemFonts: true } }).render().asPng();

writeFileSync(join(root, "src/app/apple-icon.png"), png(svg.replace('rx="14"', 'rx="0"'), 180));
writeFileSync(join(root, "public/icon-192.png"), png(svg, 192));
writeFileSync(join(root, "public/icon-512.png"), png(svg, 512));

const sizes = [16, 32, 48];
const images = sizes.map((s) => png(svg, s));
const header = Buffer.alloc(6);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = 6 + 16 * sizes.length;
const entries = images.map((img, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(sizes[i], 0);
  e.writeUInt8(sizes[i], 1);
  e.writeUInt16LE(1, 4);
  e.writeUInt16LE(32, 6);
  e.writeUInt32LE(img.length, 8);
  e.writeUInt32LE(offset, 12);
  offset += img.length;
  return e;
});
writeFileSync(join(root, "src/app/favicon.ico"), Buffer.concat([header, ...entries, ...images]));

const photo = readFileSync(join(root, "public/galeria/apartament-widok-ogolny.jpg")).toString("base64");
const mark = svg.replace(/<svg[^>]*>/, '<g transform="translate(80 205) scale(3.4)">').replace("</svg>", "</g>").replace(/<rect[^>]*\/>/, '<rect width="64" height="64" rx="14" fill="#182b3a"/>');
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <image href="data:image/jpeg;base64,${photo}" width="1200" height="630" preserveAspectRatio="xMidYMid slice"/>
  <rect width="1200" height="630" fill="#182b3a" opacity=".72"/>
  <rect x="0" y="560" width="1200" height="70" fill="#182b3a"/>
  <rect x="80" y="540" width="96" height="4" fill="#c5a36a"/>
  ${mark}
  <text x="330" y="270" font-family="Georgia, 'Times New Roman', serif" font-size="76" font-weight="700" fill="#faf7f1">Sunrise Apartment</text>
  <text x="330" y="360" font-family="Georgia, 'Times New Roman', serif" font-size="76" font-weight="700" fill="#c5a36a">Batumi</text>
  <text x="80" y="603" font-family="Helvetica, Arial, sans-serif" font-size="28" fill="#faf7f1">Apartament w Batumi · Apartment in Batumi · Апартамент в Батуми</text>
</svg>`;
writeFileSync(join(root, "public/og-default.png"), png(og, 1200));
