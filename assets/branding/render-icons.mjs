// Regenerates every Aquarius Editor application icon from the app's own mark.
//
// Source of truth: assets/branding/aquarius-editor.svg — the finished 1024x1024
// master. It already contains its own rounded-square plate, so this script does
// no compositing at all: it rasterises the SVG once at 1024px and downscales
// that one image into every output below.
//
// Colours are baked into the master and come from the AquariusOS design tokens
// (the Midnight dark-mode palette). Nothing here invents a colour, and the plate
// is not drawn here any more — to change either, edit the SVG.
//
// Run it from the repo root:
//   export PATH="/opt/homebrew/opt/node@24/bin:$PATH"
//   node assets/branding/render-icons.mjs
//
// What it writes (everything below is generated — never hand-edit these files):
//   assets/branding/icons/<size>x<size>.png   Linux icon set (electron-builder linux.icon)
//   assets/branding/aquarius-editor-icon.icns    macOS icon (electron-builder mac.icon)
//   assets/branding/aquarius-editor-icon.ico     Windows icon (electron-builder win.icon)
//   public/aquarius-editor-icon.png              web favicon + generic 1024px PNG
//
// macOS conversion uses `iconutil`, which ships with Xcode's command line tools.

import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import sharp from 'sharp';

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, '../..');
const iconSvg = path.join(here, 'aquarius-editor.svg');

const MASTER = 1024;            // everything is downscaled from this
const PNG_SIZES = [16, 32, 48, 64, 128, 256, 512, 1024];
const ICO_SIZES = [16, 32, 48, 64, 128, 256];
// macOS wants each size at 1x and 2x inside the .iconset folder.
const ICNS_ENTRIES = [
  ['icon_16x16.png', 16], ['icon_16x16@2x.png', 32],
  ['icon_32x32.png', 32], ['icon_32x32@2x.png', 64],
  ['icon_128x128.png', 128], ['icon_128x128@2x.png', 256],
  ['icon_256x256.png', 256], ['icon_256x256@2x.png', 512],
  ['icon_512x512.png', 512], ['icon_512x512@2x.png', 1024],
];

/** Rasterise the master SVG at full size. The plate is part of the artwork. */
async function master() {
  return sharp(iconSvg, { density: 900 })
    .resize({ width: MASTER, height: MASTER, fit: 'contain', background: '#00000000' })
    .png({ compressionLevel: 9 })
    .toBuffer();
}

/** Build an .ico container. Every entry is a PNG payload, which Windows Vista+ reads natively. */
function buildIco(entries) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);            // reserved
  header.writeUInt16LE(1, 2);            // type: icon
  header.writeUInt16LE(entries.length, 4);
  const directory = Buffer.alloc(16 * entries.length);
  let offset = header.length + directory.length;
  entries.forEach(({ size, data }, index) => {
    const at = index * 16;
    directory.writeUInt8(size >= 256 ? 0 : size, at);       // width (0 means 256)
    directory.writeUInt8(size >= 256 ? 0 : size, at + 1);   // height
    directory.writeUInt8(0, at + 2);                        // palette colours
    directory.writeUInt8(0, at + 3);                        // reserved
    directory.writeUInt16LE(1, at + 4);                     // colour planes
    directory.writeUInt16LE(32, at + 6);                    // bits per pixel
    directory.writeUInt32LE(data.length, at + 8);
    directory.writeUInt32LE(offset, at + 12);
    offset += data.length;
  });
  return Buffer.concat([header, directory, ...entries.map((entry) => entry.data)]);
}

const source = await master();
const resize = (size) => sharp(source).resize(size, size).png({ compressionLevel: 9 }).toBuffer();

// Linux: a folder of square PNGs, which electron-builder reads directly.
const iconsDir = path.join(here, 'icons');
rmSync(iconsDir, { recursive: true, force: true });
mkdirSync(iconsDir, { recursive: true });
for (const size of PNG_SIZES) {
  writeFileSync(path.join(iconsDir, `${size}x${size}.png`), await resize(size));
}

// Web favicon / generic PNG.
writeFileSync(path.join(repoRoot, 'public', 'aquarius-editor-icon.png'), source);

// Windows.
const icoEntries = [];
for (const size of ICO_SIZES) icoEntries.push({ size, data: await resize(size) });
writeFileSync(path.join(here, 'aquarius-editor-icon.ico'), buildIco(icoEntries));

// macOS.
const iconset = path.join(here, 'aquarius-editor.iconset');
rmSync(iconset, { recursive: true, force: true });
mkdirSync(iconset, { recursive: true });
for (const [name, size] of ICNS_ENTRIES) {
  writeFileSync(path.join(iconset, name), await resize(size));
}
execFileSync('iconutil', ['-c', 'icns', iconset, '-o', path.join(here, 'aquarius-editor-icon.icns')]);
rmSync(iconset, { recursive: true, force: true });

console.log('icons rendered from', path.relative(repoRoot, iconSvg));
