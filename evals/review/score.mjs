// Scores reviewer results against the known bugs in cases.json.
// Usage: node evals/review/score.mjs <dir of <case-id>.json results>
import { appendFileSync, existsSync, readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

/** Which expected bugs were found, and how many false blocks a clean change got. */
export function scoreCase(kase, findings) {
  const found = kase.expect.map((bug) => {
    const about = new RegExp(bug.match, 'i');
    return findings.some(
      (f) =>
        bug.file.split('|').some((path) => `/${f.file}`.includes(`/${path}`)) &&
        about.test(`${f.title} ${f.failure}`),
    );
  });
  const blocks = findings.filter((f) => f.severity === 'blocking' && f.introduced).length;
  return { found, falseBlocks: kase.expect.length ? 0 : blocks, total: findings.length };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const dir = process.argv[2];
  const cases = JSON.parse(readFileSync(new URL('./cases.json', import.meta.url), 'utf8'));
  let bugs = 0;
  let caught = 0;
  let falseBlocks = 0;
  let missing = 0;
  const rows = ['| Case | Known bug | Caught | Findings |', '|---|---|---|---|'];
  for (const kase of cases) {
    const path = `${dir}/${kase.id}.json`;
    if (!existsSync(path)) {
      missing += 1;
      rows.push(`| ${kase.id} | | no result | |`);
      continue;
    }
    const score = scoreCase(kase, JSON.parse(readFileSync(path, 'utf8')).findings);
    falseBlocks += score.falseBlocks;
    kase.expect.forEach((bug, i) => {
      bugs += 1;
      caught += score.found[i] ? 1 : 0;
      rows.push(`| ${kase.id} | ${bug.what} | ${score.found[i] ? 'yes' : 'NO'} | ${score.total} |`);
    });
    if (!kase.expect.length) {
      rows.push(`| ${kase.id} | none | ${score.falseBlocks} false blocks | ${score.total} |`);
    }
  }
  const summary = `Caught ${caught} of ${bugs} known bugs. ${falseBlocks} false blocks on clean changes. ${missing} cases without a result.`;
  const report = `${summary}\n\n${rows.join('\n')}\n`;
  console.log(report);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, report);
  if (missing || falseBlocks || caught < bugs * 0.7) process.exit(1);
}
