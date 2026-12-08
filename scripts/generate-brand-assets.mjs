// npm run build:assets: regenerates the logo mark, favicons and the 1200x630 share images from the colours in
// src/styles/tokens.css. Outputs go to public/ and are committed. Run it only when the tokens or the copy change.
// Text is drawn with the system sans-serif (librsvg cannot read the self-hosted Inter woff2 files).
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import sharp from 'sharp';

const root = fileURLToPath(new URL('..', import.meta.url));
const pub = (f) => join(root, 'public', f);
const css = readFileSync(join(root, 'src/styles/tokens.css'), 'utf8');
const token = (name) => new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})`).exec(css)?.[1] ?? (() => { throw new Error(`token ${name} missing`); })();
const ink = token('ink');
const accent = token('accent-on-dark');
const tint = token('tint');


const { fr } = await import('../src/i18n/fr.ts');
const { en } = await import('../src/i18n/en.ts');

// Mark: an "A" drawn with a rounded stroke on an ink square.
const mark = (size, radius) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="${size}" height="${size}">
<rect width="512" height="512" rx="${radius}" fill="${ink}"/>
<path d="M136 392 L256 120 L376 392 M190 316 H322" fill="none" stroke="${accent}" stroke-width="52" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
writeFileSync(pub('logo.svg'), mark(512, 96));
writeFileSync(pub('favicon.svg'), mark(512, 96));

const png = (svg, size) => sharp(Buffer.from(svg), { density: 384 }).resize(size, size).png().toBuffer();
const full = mark(512, 0); // square corners for platforms that round the icon themselves
writeFileSync(pub('logo-512.png'), await png(mark(512, 96), 512));
writeFileSync(pub('icon-192.png'), await png(mark(512, 96), 192));
writeFileSync(pub('icon-512.png'), await png(mark(512, 96), 512));
writeFileSync(pub('apple-touch-icon.png'), await png(full, 180));

// favicon.ico: one 48x48 PNG inside an ICO container.
const ico48 = await png(mark(512, 96), 48);
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(1, 4);
header.writeUInt8(48, 6); header.writeUInt8(48, 7); header.writeUInt16LE(1, 10); header.writeUInt16LE(32, 12);
header.writeUInt32LE(ico48.length, 14); header.writeUInt32LE(22, 18);
writeFileSync(pub('favicon.ico'), Buffer.concat([header, ico48]));

const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
/** Greedy wrap by character count (the font is wide, so keep lines short). */
function wrap(text, max) {
  const lines = []; let line = '';
  for (const w of text.split(' ')) {
    if ((line + ' ' + w).trim().length > max) { lines.push(line); line = w; } else line = (line + ' ' + w).trim();
  }
  if (line) lines.push(line);
  return lines;
}
function ogSvg(ui) {
  const tag = wrap(ui.seo.ogTagline, 26);
  const sub = wrap(ui.seo.ogSub, 52);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" font-family="DejaVu Sans, Helvetica, Arial, sans-serif">
<rect width="1200" height="630" fill="${ink}"/>
<rect x="0" y="618" width="1200" height="12" fill="${accent}"/>
<g transform="translate(80 70) scale(0.19)">${mark(512, 96).replace(/<svg[^>]*>|<\/svg>/g, '')}</g>
<text x="190" y="128" font-size="44" font-weight="700" fill="#ffffff">${esc(ui.siteName)}</text>
${tag.map((l, i) => `<text x="80" y="${300 + i * 78}" font-size="62" font-weight="700" fill="#ffffff">${esc(l)}</text>`).join('\n')}
${sub.map((l, i) => `<text x="80" y="${300 + tag.length * 78 + 20 + i * 42}" font-size="30" fill="${tint}">${esc(l)}</text>`).join('\n')}
<text x="80" y="580" font-size="28" font-weight="700" fill="${accent}">www.atechsolutions.org</text>
</svg>`;
}
writeFileSync(pub('og-fr.png'), await sharp(Buffer.from(ogSvg(fr))).png().toBuffer());
writeFileSync(pub('og-en.png'), await sharp(Buffer.from(ogSvg(en))).png().toBuffer());
console.log('brand assets written to public/');
