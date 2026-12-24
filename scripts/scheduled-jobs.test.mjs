import test from 'node:test';
import assert from 'node:assert/strict';
import { findProblems } from './scheduled-jobs.mjs';

const job = (runs, state = 'active') => [{ name: 'db-backup', state, html_url: 'wf', runs }];
const run = (conclusion, daysAgo = 0) => ({
  status: conclusion ? 'completed' : 'in_progress',
  conclusion,
  html_url: 'run',
  created_at: new Date(Date.now() - daysAgo * 86_400_000).toISOString(),
});

test('reports a schedule that GitHub turned off, but not one a person turned off', () => {
  assert.match(findProblems('app', job([], 'disabled_inactivity'))[0], /is off/);
  assert.deepEqual(findProblems('app', job([run('failure')], 'disabled_manually')), []);
});

test('reports a job whose latest finished run failed, with how long it has been failing', () => {
  const runs = [run(null), run('failure'), run('timed_out'), run('success')];
  assert.match(findProblems('app', job(runs))[0], /failed its last 2 scheduled/);
  assert.match(findProblems('app', job([run('startup_failure')]))[0], /failed all 1 recent/);
});

test('a cancelled run neither hides a failure nor counts as one', () => {
  assert.match(findProblems('app', job([run('cancelled'), run('failure')]))[0], /failed/);
  assert.deepEqual(findProblems('app', job([run('cancelled'), run('success')])), []);
});

test('stays quiet once the job works again, and about workflows without a schedule', () => {
  assert.deepEqual(findProblems('app', job([run('success'), run('failure')])), []);
  assert.deepEqual(findProblems('app', job(undefined)), []);
});

test('reports a job that stopped running', () => {
  assert.match(findProblems('app', job([30, 37, 44].map((d) => run('success', d))))[0], /has not run on schedule since/);
  assert.deepEqual(findProblems('app', job([6, 13, 20].map((d) => run('success', d)))), []);
});
