// Prepared by Twistor Holdings LLC.
// Homepage wiring guard: product cards link to live destinations and
// do not claim a state the product is not in.
// Run: node --test tests/home-wiring.test.mjs (no dependencies)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const page = readFileSync(new URL('../src/pages/index.astro', import.meta.url), 'utf8');

test('Our LGCY links go to ourlgcy.family, not the retired GitHub Pages demo', () => {
  assert.doesNotMatch(page, /twistorhq\.github\.io\/ourlgcy-demo/);
  assert.equal((page.match(/https:\/\/ourlgcy\.family\//g) || []).length, 2);
});

test('Twistor Social is not described as launched before its launch date', () => {
  assert.doesNotMatch(page, /Launched on the web/);
  assert.match(page, /January 1, 2027/);
});

test('Trades card does not promise a live demo the Trades page does not have', () => {
  assert.doesNotMatch(page, /Live demo published/);
});

test('Tori is not called in production while calls stay in test mode', () => {
  assert.doesNotMatch(page, /In production\./);
});

test('Twistor Data card does not promise pay per use pricing', () => {
  assert.doesNotMatch(page, /Pay per use/);
});
