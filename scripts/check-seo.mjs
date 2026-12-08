// Part of npm run check:context. Reads the built site in dist/ (run npm run build first) and checks, per language:
//  - every indexable page has a <title> under 60 characters and a meta description under 155, both unique in its language;
//  - canonical, hreflang, Open Graph and Twitter tags, a ProfessionalService JSON-LD block, BreadcrumbList on inner pages;
//  - FAQPage JSON-LD on the FAQ pages and a Service with an Offer per plan on the plans pages;
//  - the sitemap lists exactly the indexable pages, with hreflang, and not the styleguide or 404;
//  - no Google Analytics, no Google Fonts and no cookie code in the built output.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const MAX_TITLE = 60; // exclusive: "under 60"
const MAX_DESC = 155; // exclusive: "under 155"
const errors = [];

if (!existsSync(dist)) {
  console.error('check-seo failed: dist/ not found. Run npm run build first.');
  process.exit(1);
}
const walk = (dir) => readdirSync(dir).flatMap((n) => (statSync(join(dir, n)).isDirectory() ? walk(join(dir, n)) : [join(dir, n)]));
const decodeHtml = (s) => s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&apos;/g, "'");
const files = walk(dist);
const htmlFiles = files.filter((f) => f.endsWith('.html') && !/<meta http-equiv="refresh"/.test(readFileSync(f, 'utf8'))); // Astro redirect stubs are not pages
const relPath = (f) => relative(dist, f).split(sep).join('/');
const urlOf = (f) => {
  const r = relPath(f).replace(/\.html$/, '');
  return r === 'index' ? '/' : r === 'en/index' ? '/en/' : '/' + r;
};
const SITE = 'https://www.atechsolutions.org';
const routes = (await import(pathToFileURL(join(root, 'src/i18n/routes.ts')).href)).routes;

const seen = { fr: { title: new Map(), desc: new Map() }, en: { title: new Map(), desc: new Map() } };
const indexable = new Set();
for (const f of htmlFiles) {
  const html = readFileSync(f, 'utf8');
  const url = urlOf(f);
  const lang = url === '/en/' || url.startsWith('/en/') ? 'en' : 'fr';
  const noindex = /<meta name="robots" content="[^"]*noindex/.test(html);
  const title = decodeHtml(/<title>([^<]*)<\/title>/.exec(html)?.[1] ?? '');
  const desc = decodeHtml(/<meta name="description" content="([^"]*)"/.exec(html)?.[1] ?? '');
  const where = relPath(f);
  if (!noindex) indexable.add(url);
  if (!title) errors.push(`${where}: missing <title>`);
  if (!desc) errors.push(`${where}: missing meta description`);
  if (noindex && !/\/(styleguide|404)$/.test(url)) errors.push(`${where}: noindex on a page that should be indexed`);
  if (noindex) continue;
  if ([...title].length >= MAX_TITLE) errors.push(`${where}: title is ${[...title].length} characters (limit: under ${MAX_TITLE}): "${title}"`);
  if ([...desc].length >= MAX_DESC) errors.push(`${where}: description is ${[...desc].length} characters (limit: under ${MAX_DESC})`);
  for (const [kind, value] of [['title', title], ['desc', desc]]) {
    const map = seen[lang][kind];
    if (value && map.has(value.toLowerCase())) errors.push(`${where}: duplicate ${kind === 'desc' ? 'description' : 'title'} (${lang}), same as ${map.get(value.toLowerCase())}`);
    else if (value) map.set(value.toLowerCase(), where);
  }
  const need = [
    ['canonical', /<link rel="canonical" href="https:\/\/www\.atechsolutions\.org[^"]*"/],
    ['hreflang fr-CA', /hreflang="fr-CA"/], ['hreflang en-CA', /hreflang="en-CA"/], ['hreflang x-default', /hreflang="x-default"/],
    ['og:title', /property="og:title"/], ['og:description', /property="og:description"/], ['og:image', /property="og:image" content="https:\/\/www\.atechsolutions\.org\/og-(fr|en)\.png"/],
    ['twitter:card', /name="twitter:card" content="summary_large_image"/], ['twitter:image', /name="twitter:image"/],
    ['web manifest', /rel="manifest"/],
  ];
  for (const [name, re] of need) if (!re.test(html)) errors.push(`${where}: missing ${name}`);

  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => {
    try { return JSON.parse(m[1]); } catch { errors.push(`${where}: invalid JSON-LD`); return {}; }
  });
  const types = blocks.map((b) => b['@type']);
  if (!types.includes('ProfessionalService')) errors.push(`${where}: missing ProfessionalService JSON-LD`);
  const ps = blocks.find((b) => b['@type'] === 'ProfessionalService');
  if (ps) for (const k of ['name', 'telephone', 'email', 'areaServed', 'openingHours', 'logo', 'priceRange']) if (!ps[k]) errors.push(`${where}: ProfessionalService is missing "${k}"`);
  const isHome = url === '/' || url === '/en/';
  if (!isHome && !types.includes('BreadcrumbList')) errors.push(`${where}: missing BreadcrumbList JSON-LD`);
  if (isHome && types.includes('BreadcrumbList')) errors.push(`${where}: BreadcrumbList on the home page`);
  if (url === routes.faq.fr || url === routes.faq.en) if (!types.includes('FAQPage')) errors.push(`${where}: missing FAQPage JSON-LD`);
  if (url === routes.plans.fr || url === routes.plans.en) {
    const services = blocks.filter((b) => b['@type'] === 'Service' && b.offers?.['@type'] === 'Offer');
    if (services.length < 3) errors.push(`${where}: expected a Service with an Offer per plan, found ${services.length}`);
  }
}

// Sitemap
const sitemapFile = join(dist, 'sitemap.xml');
if (!existsSync(sitemapFile)) errors.push('dist/sitemap.xml is missing');
else {
  const xml = readFileSync(sitemapFile, 'utf8');
  const locs = new Set([...xml.matchAll(/<url><loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE, '')));
  for (const u of indexable) if (!locs.has(u)) errors.push(`sitemap.xml: missing ${u}`);
  for (const u of locs) if (!indexable.has(u)) errors.push(`sitemap.xml: lists ${u}, which is not an indexable built page`);
  for (const u of locs) if (/styleguide|404/.test(u)) errors.push(`sitemap.xml: must not list ${u}`);
  const urlBlocks = [...xml.matchAll(/<url>[\s\S]*?<\/url>/g)].map((m) => m[0]);
  for (const b of urlBlocks) for (const h of ['fr-CA', 'en-CA', 'x-default']) if (!b.includes(`hreflang="${h}"`)) errors.push(`sitemap.xml: an entry lacks hreflang ${h}: ${b.slice(0, 80)}`);
}
const robots = existsSync(join(dist, 'robots.txt')) ? readFileSync(join(dist, 'robots.txt'), 'utf8') : '';
if (!/Sitemap:\s*https:\/\/www\.atechsolutions\.org\/sitemap\.xml/.test(robots)) errors.push('robots.txt must point to https://www.atechsolutions.org/sitemap.xml');

// Redirects and headers files exist and look right
const redirects = existsSync(join(dist, '_redirects')) ? readFileSync(join(dist, '_redirects'), 'utf8') : '';
if (!redirects) errors.push('dist/_redirects is missing');
for (const line of redirects.split('\n').filter((l) => l && !l.startsWith('#'))) {
  const [from, to, code] = line.trim().split(/\s+/);
  if (code !== '301') errors.push(`_redirects: "${line}" must be a 301`);
  if (to && to.startsWith('/') && to !== '/') {
    const target = to.replace(/^\//, '');
    if (!existsSync(join(dist, `${target}.html`))) errors.push(`_redirects: ${from} points to ${to}, which is not a built page`);
  }
}
const headers = existsSync(join(dist, '_headers')) ? readFileSync(join(dist, '_headers'), 'utf8') : '';
for (const h of ['Strict-Transport-Security', 'X-Content-Type-Options', 'Referrer-Policy', 'Content-Security-Policy', 'X-Robots-Tag: noindex']) if (!headers.includes(h)) errors.push(`_headers: missing ${h}`);

// No trackers, no cookies, no third-party fonts in the built output
for (const f of files.filter((f) => /\.(html|js|css|webmanifest)$/.test(f))) {
  const text = readFileSync(f, 'utf8');
  for (const [re, label] of [[/googletagmanager|google-analytics|gtag\(/i, 'Google Analytics'], [/fonts\.googleapis|fonts\.gstatic/i, 'Google Fonts'], [/document\.cookie|localStorage|sessionStorage/, 'cookie or storage code']]) {
    if (re.test(text)) errors.push(`${relPath(f)}: contains ${label}`);
  }
}

if (errors.length) {
  console.error('\ncheck-seo failed:\n- ' + errors.join('\n- '));
  process.exit(1);
}
console.log(`check-seo passed (${htmlFiles.length} built pages, ${indexable.size} indexable).`);
