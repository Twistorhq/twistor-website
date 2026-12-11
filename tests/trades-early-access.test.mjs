// Prepared by Twistor Holdings LLC.
// Trades early access by email: the preview page offers a working way
// to ask for access without collecting anything itself. Run with
// `node --test tests/trades-early-access.test.mjs` (no dependencies).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const page = readFileSync(join(root, 'src/pages/trades/index.astro'), 'utf8');

test('both audience panels offer an email path to the Twistor team', () => {
  assert.match(page, /href="mailto:holla@twistor\.co\?subject=Twistor%20Trades%20early%20access"/);
  assert.match(page, /href="mailto:holla@twistor\.co\?subject=Twistor%20Trades%20provider%20access"/);
});

test('the page no longer says registration is closed', () => {
  assert.doesNotMatch(page, /registration is closed/i);
});

test('the page still collects nothing itself: no form, no script, no network call', () => {
  assert.doesNotMatch(page, /<form\b/i);
  assert.doesNotMatch(page, /<script\b/i);
  assert.doesNotMatch(page, /fetch\(|action=/);
  assert.match(page, /This page collects no personal information\./);
});

test('the page stays noindex and free of em dashes', () => {
  assert.match(page, /name="robots" content="noindex, nofollow"/);
  assert.ok(!page.includes('—'), 'em dash in Trades copy');
});
