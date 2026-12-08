// npm run check:context: keeps the code in line with docs/context/.
//  1. Banned words from business.md must not appear in src/ (pages, components, content, i18n, data).
//  2. Every route has a French and an English twin, and every page file has its twin file.
//  3. Prices in docs/context/plans.md match src/data/plans.ts (skipped if that file is missing).
//  4. Prices and the phone number are not hard-coded outside src/data/.
//  5. Town pages: every page has copy in both languages, no two openings are alike, no "Sainte-Joseph-du-Lac" typo.
// The contrast check lives in scripts/check-contrast.mjs and runs right after this one.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const src = join(root, 'src');
const errors = [];
const warnings = [];

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}
const rel = (f) => relative(root, f).split(sep).join('/');
const TEXT_EXT = /\.(astro|ts|tsx|js|mjs|md|mdx|json|css|html|txt|yaml|yml)$/;
const srcFiles = walk(src).filter((f) => TEXT_EXT.test(f));

// 1. Banned words (docs/context/business.md, "Banned on the site" and "Positioning rule")
const banned = [
  'clinique', 'cliniques', 'clinic', 'clinics', 'dentiste', 'dentistes', 'dentist', 'dentists',
  'médical', 'médicale', 'médicaux', 'medical', 'santé', 'healthcare', 'greater montreal', 'grand montréal',
  // Positioning rule (2026-12-08): systems administrator, not a cybersecurity firm; never promise results; no Law 25 compliance claim.
  'cybersécurité', 'cybersecurité', 'cyber-sécurité', 'cybersecurity', 'cyber security', 'cyber-security', 'garanti', 'guaranteed',
  'expert en cybersécurité', 'cybersecurity expert', 'conforme à la loi 25', 'conformité à la loi 25', 'compliant with law 25', 'law 25 compliant', 'law 25 compliance',
  // No legal responsibility (2026-12-08): no compliance claims, no Law 25 service.
  'conforme', 'conformes', 'compliant', 'registre loi 25', 'registre de la loi 25', 'loi 25', 'law 25', 'bill 64', 'projet de loi 64',
];
const bannedRe = new RegExp(`(?<![\\p{L}\\p{N}])(${banned.join('|')})(?![\\p{L}\\p{N}])`, 'giu');
const decode = (s) => s.replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
// Allowed: the privacy policy / terms pages (legal.ts, about Anthony's own business) and the one referral line (Services, FAQ).
const REFERRALS = [
  'La Loi 25 et les questions juridiques relèvent de votre avocat ou de votre responsable de la protection des renseignements personnels.',
  'Law 25 and legal questions go to your lawyer or privacy officer.',
  'Pouvez-vous m’aider avec la Loi 25 ou les questions juridiques ?',
  'Can you help with Law 25 or legal questions?',
];
for (const file of srcFiles) {
  if (/src\/content\/(fr|en)\/legal\.ts$/.test(rel(file))) continue;
  decode(readFileSync(file, 'utf8')).split('\n').forEach((line, i) => {
    if (REFERRALS.some((r) => line.includes(r))) return;
    for (const m of line.matchAll(bannedRe)) errors.push(`Banned word "${m[0]}" at ${rel(file)}:${i + 1}`);
  });
}

// 2. Route twins
// Quebec typography (bilingual.md): French copy needs a non-breaking space before : ; ? ! » and $, and after «.
const frCopy = srcFiles.filter((f) => /src\/(content\/fr\/|i18n\/fr\.ts|data\/)/.test(rel(f)));
const frOnly = (f) => !rel(f).startsWith('src/data/');
for (const file of frCopy) {
  readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    if (/^\s*(\/\/|\*|\/\*)/.test(line)) return;
    // data files: only the strings that follow `fr:`
    const strings = frOnly(file) ? line.matchAll(/'[^'\n]*'|"[^"\n]*"|`[^`\n]*`/g) : line.matchAll(/\bfr:\s*('[^'\n]*')/g);
    for (const m of strings) {
      const str = (m[1] ?? m[0]).replace(/https?:\/\/\S+/g, '');
      if (/[^\s  ] [:;?!»$]|« |[\p{L}\d)»][?!;]|[\p{L})»]: /u.test(str)) {
        errors.push(`Missing or plain space before French punctuation (use a non-breaking space) at ${rel(file)}:${i + 1}`);
        break;
      }
    }
  });
}

const routesFile = join(src, 'i18n', 'routes.ts');
const { routes } = await import(pathToFileURL(routesFile).href);
const norm = (p) => (p === '/' || p === '/en/' ? p : p.replace(/\/+$/, ''));
const allRoutePaths = new Set();
for (const [key, twin] of Object.entries(routes)) {
  if (!twin.fr || !twin.en) errors.push(`Route "${key}" is missing its ${!twin.fr ? 'French' : 'English'} twin in routes.ts`);
  if (twin.fr && (twin.fr === '/en' || twin.fr.startsWith('/en/'))) errors.push(`Route "${key}": French path ${twin.fr} must not live under /en/`);
  if (twin.en && !twin.en.startsWith('/en/')) errors.push(`Route "${key}": English path ${twin.en} must start with /en/`);
  for (const p of [twin.fr, twin.en]) {
    if (!p) continue;
    if (allRoutePaths.has(norm(p))) errors.push(`Path ${p} is used by more than one route`);
    allRoutePaths.add(norm(p));
  }
}

const pagesDir = join(src, 'pages');
const pageUrls = new Map(); // url -> file
for (const file of walk(pagesDir).filter((f) => /\.(astro|md|mdx|html)$/.test(f))) {
  const r = relative(pagesDir, file).split(sep).join('/').replace(/\.(astro|md|mdx|html)$/, '');
  if (r.includes('[') || r.startsWith('api/')) continue;
  const url = r === 'index' ? '/' : r.endsWith('/index') ? '/' + r.slice(0, -6) + '/' : '/' + r;
  pageUrls.set(norm(url), rel(file));
}
const keyByPath = new Map();
for (const [key, twin] of Object.entries(routes)) for (const p of [twin.fr, twin.en]) if (p) keyByPath.set(norm(p), key);
for (const [url, file] of pageUrls) {
  const key = keyByPath.get(url);
  if (!key) {
    errors.push(`Page ${file} (${url}) is not in src/i18n/routes.ts`);
    continue;
  }
  for (const loc of ['fr', 'en']) {
    const twinPath = norm(routes[key][loc]);
    if (!pageUrls.has(twinPath)) errors.push(`Page ${file} has no ${loc === 'fr' ? 'French' : 'English'} twin: expected a page at ${routes[key][loc]}`);
  }
}
const planned = [...Object.entries(routes)].filter(([, t]) => !pageUrls.has(norm(t.fr)) && !pageUrls.has(norm(t.en))).map(([k]) => k);
if (planned.length) warnings.push(`Routes mapped but not built yet (both languages): ${planned.join(', ')}`);

// 3. Prices: plans.md vs src/data/plans.ts
const plansMd = readFileSync(join(root, 'docs/context/plans.md'), 'utf8');
const docPrices = {};
for (const m of plansMd.matchAll(/^-\s*([\p{L}]+)(?:\s*\([^)]*\))?\s*:\s*(\d+)\s*CAD per user per month/gimu)) docPrices[m[1]] = Number(m[2]);
const plansTs = join(src, 'data', 'plans.ts');
if (!existsSync(plansTs)) {
  warnings.push('src/data/plans.ts does not exist yet: price check skipped.');
} else {
  const code = decode(readFileSync(plansTs, 'utf8'));
  for (const [name, price] of Object.entries(docPrices)) {
    // Expects an object with id: '<plan id>' (accents stripped, lowercase) followed by pricePerUserMonth: <number>.
    const id = name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const m = new RegExp(`id:\\s*['"]${id}['"][\\s\\S]{0,400}?price\\w*\\s*:\\s*(\\d+)`).exec(code);
    if (!m) errors.push(`Plan "${name}" (${price} CAD in plans.md) not found with a price in src/data/plans.ts`);
    else if (Number(m[1]) !== price) errors.push(`Price mismatch for "${name}": plans.md says ${price}, src/data/plans.ts says ${m[1]}`);
  }
  if (Object.keys(docPrices).length === 0) errors.push('No plan prices found in docs/context/plans.md to compare.');
}

// 4. No hard-coded prices or phone outside src/data/
const dataDir = join(src, 'data') + sep;
const priceRe = /\d[\d\s ]*(?: |\s)?(?:\$(?!\{)|CAD\b)/;
for (const file of srcFiles) {
  if (file.startsWith(dataDir) || file.endsWith('.css')) continue;
  decode(readFileSync(file, 'utf8')).split('\n').forEach((line, i) => {
    if (priceRe.test(line)) errors.push(`Hard-coded price at ${rel(file)}:${i + 1}. Prices live in src/data/ only.`);
    if (/\$\s?\d{4,}|\d{4,}\s?\$/.test(line)) errors.push(`Unformatted price at ${rel(file)}:${i + 1}. Use formatPrice (EN with a comma, FR with non-breaking spaces).`);
    if (/826[\s -]?5351/.test(line)) errors.push(`Hard-coded phone number at ${rel(file)}:${i + 1}. Use src/data/business.ts.`);
  });
}

// 5. Town pages
for (const file of srcFiles) {
  if (rel(file) === 'scripts/check-context.mjs') continue;
  decode(readFileSync(file, 'utf8')).split('\n').forEach((line, i) => {
    if (/Sainte-Joseph-du-Lac/i.test(line)) errors.push(`Typo "Sainte-Joseph-du-Lac" at ${rel(file)}:${i + 1}. The town is Saint-Joseph-du-Lac.`);
  });
}
const { townPages: dataPages } = await import(pathToFileURL(join(src, 'data', 'towns.ts')).href);
for (const loc of ['fr', 'en']) {
  const { townPages: copy } = await import(pathToFileURL(join(src, 'content', loc, 'towns.ts')).href);
  const seen = new Map();
  for (const p of dataPages) {
    if (!copy[p.id]) { errors.push(`Town page "${p.id}" has no ${loc} copy in src/content/${loc}/towns.ts`); continue; }
    const key = copy[p.id].opening.trim().toLowerCase();
    if (seen.has(key)) errors.push(`Town pages "${seen.get(key)}" and "${p.id}" share the same ${loc} opening paragraph`);
    seen.set(key, p.id);
  }
}

for (const w of warnings) console.warn(`warn: ${w}`);
if (errors.length) {
  console.error('\ncheck-context failed:\n- ' + errors.join('\n- '));
  process.exit(1);
}
console.log(`check-context passed (${srcFiles.length} source files, ${Object.keys(routes).length} routes, ${pageUrls.size} pages).`);
