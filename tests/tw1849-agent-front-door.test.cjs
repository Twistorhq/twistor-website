// TW-1849 agent front door: llms.txt, agent card, offers, robots, sitemap.
// Prepared by Twistor Holdings LLC.
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const pub = path.join(__dirname, '..', 'public');
const read = (p) => fs.readFileSync(path.join(pub, p), 'utf8');

const llms = read('llms.txt');
assert.ok(llms.startsWith('# Twistor'), 'llms.txt H1');
assert.ok(llms.includes('\n> '), 'llms.txt blockquote summary');
assert.ok(!llms.includes('—'), 'no em-dashes in llms.txt');
assert.ok(llms.includes('https://twistor.co/offers.json'), 'llms names offers catalog');
assert.ok(llms.includes('holla@twistor.co'), 'llms names contact path');

const card = JSON.parse(read('.well-known/agent-card.json'));
for (const key of ['name', 'description', 'url', 'version', 'capabilities', 'skills']) {
  assert.ok(key in card, `agent card has ${key}`);
}
assert.strictEqual(card['x-twistor'].agentEndpoint, null, 'no invented endpoint');

const offers = JSON.parse(read('offers.json'));
const audit = offers.offers.find((o) => o.id === 'agent-readiness-audit');
assert.ok(audit && audit.price.includes('$750'), 'audit offer priced');
for (const offer of offers.offers) {
  assert.ok(llms.includes(offer.name), `llms.txt carries offer: ${offer.name}`);
}

const robots = read('robots.txt');
for (const bot of ['OAI-SearchBot', 'ChatGPT-User', 'Claude-User', 'PerplexityBot']) {
  assert.ok(robots.includes(`User-agent: ${bot}`), `robots welcomes ${bot}`);
}
for (const bot of ['GPTBot', 'ClaudeBot', 'Google-Extended', 'CCBot']) {
  assert.ok(robots.includes(`User-agent: ${bot}`), `robots answers ${bot}`);
}
assert.ok(robots.includes('Sitemap: https://twistor.co/sitemap.xml'), 'robots names sitemap');
assert.ok(read('sitemap.xml').includes('<loc>https://twistor.co/</loc>'), 'sitemap lists homepage');
// llms.txt discovery is by convention plus the robots.txt header comment;
// the SEO sitemap on main lists indexable pages only (TW-1849 merge).

const home = fs.readFileSync(path.join(__dirname, '..', 'src/pages/index.astro'), 'utf8');
assert.ok(home.includes('application/ld+json'), 'homepage JSON-LD');
assert.ok(home.includes('Twistor Holdings LLC'), 'JSON-LD legal name');

console.log('tw1849 agent front door: all assertions passed');
