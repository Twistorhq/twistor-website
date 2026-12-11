// SEO basics guard: sitemap, robots.txt, canonical tags, noindex, one h1.
// Prepared by Twistor Holdings LLC
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(root, p), 'utf8');
const SITE = 'https://twistor.co/';

const sitemap = read('public/sitemap.xml');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

function sourceFor(url) {
  const path = url.slice(SITE.length).replace(/\/$/, '');
  return path === '' ? 'src/pages/index.astro' : `src/pages/${path}.astro`;
}

test('robots.txt allows crawling and points at the sitemap', () => {
  const robots = read('public/robots.txt');
  assert.match(robots, /User-agent: \*/);
  // No blanket disallow. Targeted Disallow for training crawlers
  // (GPTBot, ClaudeBot, Google-Extended, CCBot) is the founder-approved
  // agent posture from TW-1849; AI search/user agents stay welcome.
  assert.doesNotMatch(robots, /User-agent: \*\s*\nDisallow: \//);
  assert.match(robots, new RegExp(`Sitemap: ${SITE}sitemap.xml`));
});

test('sitemap lists only absolute twistor.co URLs with trailing slashes', () => {
  assert.ok(locs.length > 0);
  for (const loc of locs) {
    assert.ok(loc.startsWith(SITE), loc);
    assert.ok(loc.endsWith('/'), loc);
  }
  assert.equal(new Set(locs).size, locs.length, 'duplicate sitemap entries');
});

for (const loc of locs) {
  test(`sitemap page ${loc} is indexable with a matching canonical and one h1`, () => {
    const src = sourceFor(loc);
    assert.ok(existsSync(join(root, src)), `${src} missing`);
    const page = read(src);
    assert.doesNotMatch(page, /name="robots" content="[^"]*noindex/, 'listed page is noindex');
    assert.ok(page.includes(`<link rel="canonical" href="${loc}" />`), 'canonical missing or wrong');
    assert.ok(page.includes(`<meta property="og:url" content="${loc}" />`), 'og:url does not match');
    assert.match(page, /<meta\s+name="description"/);
    assert.match(page, /<meta property="og:image"/);
    assert.equal((page.match(/<h1[\s>]/g) || []).length, 1, 'expected exactly one h1');
  });
}

test('noindex pages are kept out of the sitemap', () => {
  for (const src of ['src/pages/trades/index.astro', 'src/pages/demo/astryx-pilot.astro', 'src/pages/surfaces/dispatch-board.astro', 'src/pages/404.astro']) {
    assert.match(read(src), /noindex/, `${src} lost its noindex`);
  }
  for (const loc of locs) {
    assert.doesNotMatch(loc, /\/(trades|demo|surfaces|social)\//, loc);
  }
});

test('homepage carries Organization and WebSite structured data', () => {
  const page = read('src/pages/index.astro');
  assert.match(page, /type="application\/ld\+json"/);
  assert.match(page, /'@type': 'Organization'/);
  assert.match(page, /'@type': 'WebSite'/);
});
