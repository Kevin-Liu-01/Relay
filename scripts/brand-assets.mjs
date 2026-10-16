// Optional design-time export only; shipped assets need no image dependency.
// Use a local sharp installation, or pass its absolute package.json path.
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
const sharp = createRequire(process.argv[2] ?? import.meta.url)('sharp');
const asset = (name) => new URL(`../src/assets/${name}`, import.meta.url);
const publicFile = (name) => new URL(`../public/${name}`, import.meta.url);
const source = readFileSync(asset('relay-mark.svg'));
async function ico(sizes) {
  const pngs = await Promise.all(sizes.map((size) => sharp(source).resize(size).png().toBuffer()));
  const header = Buffer.alloc(6 + 16 * sizes.length);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(sizes.length, 4);
  let offset = header.length;
  for (let i = 0; i < sizes.length; i++) {
    const entry = 6 + i * 16;
    header[entry] = sizes[i];
    header[entry + 1] = sizes[i];
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(pngs[i].length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += pngs[i].length;
  }
  return Buffer.concat([header, ...pngs]);
}
writeFileSync(asset('relay-favicon.ico'), await ico([16, 32]));
await sharp(source).resize(180).png().toFile(asset('relay-touch.png').pathname);
// Root /favicon.ico for crawlers and clients that request it directly. Google needs a
// square multiple of 48px. The 512px PNG is the stable logo URL in the home page's
// schema.org data; rendered at 576 dpi so the 64px master is drawn, not upscaled.
writeFileSync(publicFile('favicon.ico'), await ico([16, 32, 48]));
await sharp(source, { density: 576 })
  .resize(512)
  .png()
  .toFile(publicFile('relay-logo.png').pathname);
console.log(
  'Exported Relay 16/32px favicon, 180px touch icon, root 16/32/48px favicon.ico and 512px logo from relay-mark.svg.',
);
