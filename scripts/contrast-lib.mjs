// Shared by scripts/check-contrast.mjs and the /styleguide page.

export function parseTokens(css) {
  const colours = {};
  for (const m of css.matchAll(/--([a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{6})\s*;/g)) {
    colours[m[1]] = m[2].toLowerCase();
  }
  return colours;
}

/** Reads lines like "pair: ink on white" or "pair: accent on white ui" from comments. */
export function parsePairs(css) {
  const pairs = [];
  for (const m of css.matchAll(/^\s*\*\s*pair:\s*([a-z0-9-]+)\s+on\s+([a-z0-9-]+)(\s+ui)?\s*$/gm)) {
    pairs.push({ fg: m[1], bg: m[2], min: m[3] ? 3 : 4.5 });
  }
  return pairs;
}

function channel(v) {
  const s = v / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

export function luminance(hex) {
  const n = parseInt(hex.slice(1), 16);
  return 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
}

export function contrastRatio(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
