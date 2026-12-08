// Fails if any text/background pair declared in src/styles/tokens.css misses WCAG AA.
import { readFileSync } from 'node:fs';
import { parseTokens, parsePairs, contrastRatio } from './contrast-lib.mjs';

const css = readFileSync(new URL('../src/styles/tokens.css', import.meta.url), 'utf8');
const colours = parseTokens(css);
const pairs = parsePairs(css);
const errors = [];

if (pairs.length === 0) errors.push('No "pair:" lines found in tokens.css.');

for (const { fg, bg, min } of pairs) {
  const a = colours[fg];
  const b = colours[bg];
  if (!a || !b) {
    errors.push(`Unknown colour token in pair "${fg} on ${bg}".`);
    continue;
  }
  const ratio = contrastRatio(a, b);
  const ok = ratio >= min;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${fg} (${a}) on ${bg} (${b}): ${ratio.toFixed(2)}:1 (min ${min}:1)`);
  if (!ok) errors.push(`Contrast too low: ${fg} on ${bg} is ${ratio.toFixed(2)}:1, needs ${min}:1.`);
}

if (errors.length) {
  console.error('\ncheck-contrast failed:\n- ' + errors.join('\n- '));
  process.exit(1);
}
console.log(`\ncheck-contrast passed (${pairs.length} pairs).`);
