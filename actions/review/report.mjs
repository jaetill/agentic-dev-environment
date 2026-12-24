// Turns the reviewer's JSON into one PR comment and a pass or fail.
// The reviewer can't post or decide the check itself (ADR-0055).
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { isAbsolute, normalize, relative } from 'node:path';
import { pathToFileURL } from 'node:url';

const MARKER = '<!-- platform-review -->';
const squash = (s) => String(s).replace(/\s+/g, ' ').trim();

/** Splits findings by whether the quoted code is really in the file. */
export function checkQuotes(findings, readFile) {
  const confirmed = [];
  const unconfirmed = [];
  for (const f of findings) {
    const quote = squash(f.quote);
    const text = readFile(f.file);
    (quote && text !== null && squash(text).includes(quote) ? confirmed : unconfirmed).push(f);
  }
  return { confirmed, unconfirmed };
}

export const isBlocking = (f) => f.severity === 'blocking' && f.introduced;

const entry = (f) =>
  `**${f.title}** (\`${f.file}:${f.line}\`${f.introduced ? '' : ', not from this change'})\n${f.failure}\n\n<details><summary>Proof</summary>\n\n${f.proof}\n</details>`;

export function render({ summary }, { confirmed, unconfirmed }) {
  const blocking = confirmed.filter(isBlocking);
  const rest = confirmed.filter((f) => !isBlocking(f));
  const parts = [MARKER, '## Code Review', summary];
  if (blocking.length) parts.push('### Fix before merging', ...blocking.map(entry));
  if (rest.length) parts.push('### Worth knowing', ...rest.map(entry));
  if (!confirmed.length && !unconfirmed.length) parts.push('No problems found.');
  if (unconfirmed.length) {
    parts.push(
      `_Left out of the result because the quoted code isn't in the file: ${unconfirmed.map((f) => f.title).join('; ')}._`,
    );
  }
  return parts.join('\n\n');
}

/** The reviewer sometimes gives a full path; it runs in the same workspace as this script. */
export function repoPath(file, root = process.env.GITHUB_WORKSPACE ?? process.cwd()) {
  return isAbsolute(file) ? relative(root, file) : normalize(file);
}

export function readRepoFile(file) {
  const path = normalize(file);
  if (isAbsolute(path) || path.startsWith('..') || !existsSync(path)) return null;
  return readFileSync(path, 'utf8');
}

function post(body) {
  const { GITHUB_REPOSITORY: repo, PR_NUMBER: pr } = process.env;
  const gh = (args, input) => execFileSync('gh', ['api', ...args], { input, encoding: 'utf8' });
  const mine = gh([
    '--paginate',
    `repos/${repo}/issues/${pr}/comments`,
    '--jq',
    `.[] | select(.user.login == "github-actions[bot]" and (.body | startswith("${MARKER}"))) | .id`,
  ])
    .split('\n')
    .filter(Boolean)
    .pop();
  const payload = JSON.stringify({ body });
  if (mine) gh(['-X', 'PATCH', `repos/${repo}/issues/comments/${mine}`, '--input', '-'], payload);
  else gh([`repos/${repo}/issues/${pr}/comments`, '--input', '-'], payload);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const result = JSON.parse(process.env.RESULT);
  for (const f of result.findings) f.file = repoPath(f.file);
  const checked = checkQuotes(result.findings, readRepoFile);
  post(render(result, checked));
  const blocking = checked.confirmed.filter(isBlocking);
  for (const f of blocking) console.log(`::error file=${f.file},line=${f.line}::${squash(f.title)}`);
  if (blocking.length) process.exit(1);
}
