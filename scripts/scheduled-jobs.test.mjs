import test from 'node:test';
import assert from 'node:assert/strict';
import { findProblems } from './scheduled-jobs.mjs';

const wf = { id: 1, name: 'db-backup', state: 'active', html_url: 'wf' };
const run = (conclusion, status = 'completed', daysAgo = 0) => ({
  workflow_id: 1,
  status,
  conclusion,
  html_url: 'run',
  created_at: new Date(Date.now() - daysAgo * 86_400_000).toISOString(),
});

test('reports a schedule that GitHub turned off, but not one a person turned off', () => {
  assert.match(findProblems('app', [{ ...wf, state: 'disabled_inactivity' }], [])[0], /is off/);
  assert.deepEqual(findProblems('app', [{ ...wf, state: 'disabled_manually' }], [run('failure')]), []);
});

test('reports a job whose latest finished run failed, with how long it has been failing', () => {
  const runs = [run(null, 'in_progress'), run('failure'), run('failure'), run('success')];
  assert.match(findProblems('app', [wf], runs)[0], /failed its last 2 scheduled/);
  assert.match(findProblems('app', [wf], [run('failure')])[0], /failed all 1 recent/);
});

test('stays quiet once the job works again, and about other workflows', () => {
  assert.deepEqual(findProblems('app', [wf], [run('success'), run('failure')]), []);
  assert.deepEqual(findProblems('app', [wf], [{ ...run('failure'), workflow_id: 2 }]), []);
});

test('reports a job that stopped running, unless its schedule was removed', () => {
  const weekly = [30, 37, 44].map((d) => run('success', 'completed', d));
  assert.match(findProblems('app', [wf], weekly)[0], /has not run on schedule since/);
  assert.deepEqual(findProblems('app', [wf], weekly, () => false), []);
  const onTime = [6, 13, 20].map((d) => run('success', 'completed', d));
  assert.deepEqual(findProblems('app', [wf], onTime), []);
});
