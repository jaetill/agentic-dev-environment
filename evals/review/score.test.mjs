import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { scoreCase } from './score.mjs';

const bug = { expect: [{ what: 'race', file: 'a.js|b.js', match: 'overwrit' }] };
const finding = { title: 'Overwrites saves', failure: '', file: 'b.js', severity: 'blocking', introduced: true };

test('a bug counts as caught only in the right file and for the right reason', () => {
  assert.deepEqual(scoreCase(bug, [finding]).found, [true]);
  assert.deepEqual(scoreCase(bug, [{ ...finding, file: '/work/app/b.js' }]).found, [true]);
  assert.deepEqual(scoreCase(bug, [{ ...finding, file: 'c.js' }]).found, [false]);
  assert.deepEqual(scoreCase(bug, [{ ...finding, title: 'Slow' }]).found, [false]);
});

test('a block on a clean change is a false block', () => {
  assert.equal(scoreCase({ expect: [] }, [finding]).falseBlocks, 1);
  assert.equal(scoreCase({ expect: [] }, [{ ...finding, severity: 'minor' }]).falseBlocks, 0);
});

test('every case names two commits and a valid pattern', () => {
  for (const c of JSON.parse(readFileSync(new URL('./cases.json', import.meta.url), 'utf8'))) {
    assert.match(c.base + c.head, /^[0-9a-f]{80}$/, c.id);
    c.expect.forEach((b) => new RegExp(b.match, 'i'));
  }
});
