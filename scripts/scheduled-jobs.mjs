// Finds scheduled jobs that stopped working, in every repo in fleet/repos.txt.
// Used by ci-health.yml. Run by hand: node scripts/scheduled-jobs.mjs
//
// Three ways a schedule dies without anyone noticing:
//   - GitHub turns it off after 60 days without repository activity
//   - it fails every time (ai-teacher's nightly backup: 61 of 61)
//   - it stops running while still marked as on

import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const DAY = 86_400_000;

/** True when a job has missed about three of its usual turns. */
function overdue(runs, now) {
  const times = runs.slice(0, 5).map((r) => Date.parse(r.created_at));
  if (times.length < 3) return false;
  const usualGap = (times[0] - times.at(-1)) / (times.length - 1);
  return now - times[0] > Math.max(3 * usualGap, 3 * DAY);
}

/** Problems in one repo: its workflows, each with `runs`, its scheduled runs, newest first. */
export function findProblems(repo, workflows, now = Date.now()) {
  const problems = [];
  for (const { name, state, html_url, runs = [] } of workflows) {
    if (state === 'disabled_inactivity') {
      problems.push(`**${repo}: ${name}** is off. GitHub stops schedules after 60 quiet days. [Turn it on](${html_url})`);
    }
    if (state !== 'active' || !runs.length) continue;
    if (overdue(runs, now)) {
      problems.push(`**${repo}: ${name}** has not run on schedule since ${runs[0].created_at.slice(0, 10)}. [Workflow](${html_url})`);
    }
    const done = runs.filter((r) => r.status === 'completed');
    const good = (r) => ['success', 'skipped', 'neutral'].includes(r.conclusion);
    const firstGood = done.findIndex(good);
    const bad = firstGood === -1 ? done : done.slice(0, firstGood);
    // GitHub cancels a job that hits its time limit. One cancelled run may be a
    // person's doing; three in a row is a job that hangs.
    if (!bad.length || (bad.length < 3 && bad.every((r) => r.conclusion === 'cancelled'))) continue;
    const streak = firstGood === -1 ? `all ${done.length} recent` : `its last ${firstGood}`;
    problems.push(`**${repo}: ${name}** failed ${streak} scheduled run(s). [Latest](${done[0].html_url})`);
  }
  return problems;
}

function api(path) {
  return JSON.parse(execFileSync('gh', ['api', path], { encoding: 'utf8', maxBuffer: 64e6 }));
}

/** A repo's workflows, with the runs of each one whose file has a schedule. */
function load(repo) {
  // GitHub also lists workflows whose file is gone from the default branch. ci-health
  // skips itself: a red run already says so, and today's run isn't finished yet.
  const present = new Set(api(`${repo}/contents/.github/workflows`).map((f) => f.path));
  return api(`${repo}/actions/workflows?per_page=100`).workflows.filter((wf) => present.has(wf.path) && wf.name !== 'ci-health').map((wf) => {
    if (wf.state !== 'active') return wf;
    const file = Buffer.from(api(`${repo}/contents/${wf.path}`).content, 'base64').toString('utf8');
    if (!/^\s*schedule:/m.test(file)) return wf;
    // Asked per workflow: on a shared page, a busy job would push a stopped one off.
    return { ...wf, runs: api(`${repo}/actions/workflows/${wf.id}/runs?event=schedule&per_page=50`).workflow_runs };
  });
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const owner = process.env.OWNER || 'jaetill';
  const repos = readFileSync(new URL('../fleet/repos.txt', import.meta.url), 'utf8')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'));
  // A repo that can't be read throws, so the job goes red instead of saying all is well.
  if (!repos.length) throw new Error('fleet/repos.txt lists no repos');
  const problems = repos.flatMap((repo) => findProblems(repo, load(`repos/${owner}/${repo}`)));
  console.error(`Checked ${repos.length} repos, found ${problems.length} problem(s).`);
  console.log(problems.map((p) => `- ${p}`).join('\n'));
}
