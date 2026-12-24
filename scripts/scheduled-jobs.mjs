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

/**
 * Problems in one repo, from GitHub's workflow list and recent scheduled runs
 * (newest first). `hasSchedule(workflow)` says if the file still has a schedule.
 */
export function findProblems(repo, workflows, runs, hasSchedule = () => true, now = Date.now()) {
  const problems = [];
  for (const wf of workflows) {
    if (wf.state === 'disabled_inactivity') {
      problems.push(`**${repo}: ${wf.name}** is off. GitHub stops schedules after 60 quiet days. [Turn it on](${wf.html_url})`);
    }
    if (wf.state !== 'active') continue;
    const mine = runs.filter((r) => r.workflow_id === wf.id);
    if (!mine.length || !hasSchedule(wf)) continue;
    if (overdue(mine, now)) {
      problems.push(`**${repo}: ${wf.name}** has not run on schedule since ${mine[0].created_at.slice(0, 10)}. [Workflow](${wf.html_url})`);
    }
    const done = mine.filter((r) => r.status === 'completed');
    if (done[0]?.conclusion !== 'failure') continue;
    const firstGood = done.findIndex((r) => r.conclusion !== 'failure');
    const streak = firstGood === -1 ? `all ${done.length} recent` : `its last ${firstGood}`;
    problems.push(`**${repo}: ${wf.name}** failed ${streak} scheduled run(s). [Latest](${done[0].html_url})`);
  }
  return problems;
}

function api(path) {
  return JSON.parse(execFileSync('gh', ['api', path], { encoding: 'utf8', maxBuffer: 64e6 }));
}

function fileText(path) {
  return Buffer.from(api(path).content, 'base64').toString('utf8');
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const owner = process.env.OWNER || 'jaetill';
  const repos = readFileSync(new URL('../fleet/repos.txt', import.meta.url), 'utf8')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'));
  // A repo that can't be read throws, so the job goes red instead of saying all is well.
  if (!repos.length) throw new Error('fleet/repos.txt lists no repos');
  const problems = repos.flatMap((repo) =>
    findProblems(
      repo,
      api(`repos/${owner}/${repo}/actions/workflows?per_page=100`).workflows,
      api(`repos/${owner}/${repo}/actions/runs?event=schedule&per_page=100`).workflow_runs,
      (wf) => /^\s*schedule:/m.test(fileText(`repos/${owner}/${repo}/contents/${wf.path}`)),
    ),
  );
  console.error(`Checked ${repos.length} repos, found ${problems.length} problem(s).`);
  console.log(problems.map((p) => `- ${p}`).join('\n'));
}
