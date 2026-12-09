// npm run build:assets: regenerates only the 1200x630 share images (still the old placeholder mark: to redo with the new logo) from the colours in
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
// Logo and icons (favicon, apple-touch-icon, icon-192/512) are supplied files in public/ and src/assets/brand/ (2026-12-08): never generated here.
const png = (svg, size) => sharp(Buffer.from(svg), { density: 384 }).resize(size, size).png().toBuffer();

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
console.log('share images written to public/');
