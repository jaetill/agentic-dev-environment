import assert from 'node:assert/strict';
import { test } from 'node:test';
import { checkQuotes, isBlocking, readRepoFile, render, repoPath } from './report.mjs';

const finding = (over = {}) => ({
  title: 'Loses updates',
  file: 'a.js',
  line: 2,
  quote: 'save(x)',
  failure: 'Two saves at once keep only one.',
  proof: 'Traced both calls.',
  severity: 'blocking',
  introduced: true,
  ...over,
});
const files = { 'a.js': 'load()\n  save(x)\n  done()\n' };
const read = (f) => files[f] ?? null;

test('keeps a finding whose quote is in the file, whatever its indentation', () => {
  const { confirmed } = checkQuotes([finding({ quote: 'save(x)\ndone()' })], read);
  assert.equal(confirmed.length, 1);
});

test('sets aside an invented or empty quote and a missing file', () => {
  const bad = [finding({ quote: 'save(y)' }), finding({ quote: ' ' }), finding({ file: 'b.js' })];
  const { confirmed, unconfirmed } = checkQuotes(bad, read);
  assert.equal(confirmed.length, 0);
  assert.equal(unconfirmed.length, 3);
});

test('only a blocking problem from this change blocks', () => {
  assert.equal(isBlocking(finding()), true);
  assert.equal(isBlocking(finding({ severity: 'minor' })), false);
  assert.equal(isBlocking(finding({ introduced: false })), false);
});

test('accepts a full path into the repository, and no other', () => {
  assert.equal(repoPath('/work/app/lambda/save.js', '/work/app'), 'lambda/save.js');
  assert.equal(repoPath('./lambda/save.js', '/work/app'), 'lambda/save.js');
  assert.equal(readRepoFile(repoPath('/etc/hostname', '/work/app')), null);
});

test('never reads outside the repository', () => {
  assert.equal(readRepoFile('/etc/hostname'), null);
  assert.equal(readRepoFile('../../etc/hostname'), null);
});

test('says so when there is nothing to report', () => {
  assert.match(render({ summary: 'Fine.' }, { confirmed: [], unconfirmed: [] }), /No problems found/);
  assert.doesNotMatch(
    render({ summary: 'Hm.' }, { confirmed: [], unconfirmed: [finding()] }),
    /No problems found/,
  );
});
