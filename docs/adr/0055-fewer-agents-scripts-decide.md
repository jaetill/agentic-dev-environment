# ADR-0055: Fewer agents — scripts decide, one reviewer reads, findings stay on the PR

- **Status:** Accepted
- **Date:** 2026-12-24
- **Implementation:** Step 1 via #618. Steps 2 and 3 on 2026-12-24, in one PR per app and the platform PR that removes the loop.
- **Deciders:** Jason Tilley
- **Tags:** ai-workflows, ci-cd, testing, review

> **Format:** MADR 4.x with the platform's extensions. Bundled sub-decisions.

## Context and Problem Statement

The autonomous loop was paused on 2026-07-16 because it mostly produced work for itself. An audit on 2026-12-24 of all 1,342 PRs and 1,023 issues in the eight fleet repos shows why, and shows that the part still running has the same problems:

- 892 issues (87%) were filed by our own review agents. 30 are labelled as coming from a human.
- 158 of 1,090 merged PRs (14%) were features.
- Each reviewed PR got about seven agent comments.
- About 119 ai-teacher PRs merged with failing unit test reports. The 67 failures in the latest one were false: the agent ran `npm test` in a step where `ANTHROPIC_API_KEY` was set but empty. The same tests pass without it. The agents blamed the code.
- 141 PRs carry an e2e report that is only Vitest crashing under Playwright. Nobody acted on them, and the check was green throughout.
- Neither test check could fail on a failing test until #616 and #617.
- The agents have never been measured. Nobody could say what they catch or miss.

The review agents did catch real bugs. On ai-teacher #701 the review found two that broke every Slides draft while the tests passed. The question is how to keep that and drop the rest.

## Decision Drivers

- Jason is the only human, and his attention is the scarce resource.
- A check that is wrong often teaches everyone to ignore it.
- A pass or fail that a script can compute should not depend on a model.
- Published experience points the same way. Anthropic advises treating each harness part as an assumption to retest when models improve. Cognition reports success with one writer plus a reviewer that starts without the writer's context, and calls unstructured agent networks mostly a distraction. In a study of 31,073 AI review comments, developers rejected 56%.
- Branch protection in all eight repos requires the same six check names.

## Considered Options

- Sub-decision 1: who decides whether tests pass
- Sub-decision 2: how many agents review a PR
- Sub-decision 3: where findings go
- Sub-decision 4: what happens to the paused loop
- Sub-decision 5: how we know the reviewer works

## Decision Outcome

- Sub-decision 1 → **Scripts.** `functional-test` and `e2e-test` run the suites and report the exit code. No agent. They now run on Dependabot PRs too, which used to skip them.
- Sub-decision 2 → **One reviewer**, on a current model, covering correctness and security. It must quote the code and show its proof. A script checks that each quote exists and sets aside findings whose quote doesn't.
- Sub-decision 3 → **On the PR, only.** Agents never file issues.
- Sub-decision 4 → **Remove it.** Git keeps it if we want it back. `ci-health` stays, rewritten as a script that watches scheduled jobs.
- Sub-decision 5 → **Test it on our own past bugs** before each change of model or prompt.

They belong together. One reviewer is only safe if it is measured, and a loop fed by review findings has no input once findings stay on the PR.

**What stays:** the standards and ADRs, the hooks, human approval of every production deploy (ADR-0043), destructive-change detection, secret and dependency scans, and the agents people call on demand (`/review`, `/adr` and the others).

## Consequences

### Positive

- A red check means something is wrong.
- One comment per PR, updated in place.
- The reviewer can't post, push or decide. It has a read-only token and returns JSON.
- PRs that edit review workflows can be reviewed. The old setup refused them, which is why #616 and #617 needed an override.
- Far fewer model calls per PR.

### Negative

- One reviewer may miss what a specialist would catch, above all on security. The test set is how we would notice, and the first runs point the same way: 9 of 11 known bugs caught, and both misses were security or privacy.
- If the reviewer can't run, for example at a usage limit, the PR stays red until it is re-run. Before, it passed unreviewed.
- Nobody is reminded about docs or missing tests on each PR.
- Serious problems in older code are mentioned on a PR and then rely on Jason to act.

### Neutral

- `security-review` and `review-lead` remain as job names because branch protection requires them. `review-lead` is now the script that posts and decides. `security-review` repeats the reviewer's status.

## Pros and Cons of the Options

### Sub-decision 1: who decides whether tests pass

| Option | Pros | Cons |
|---|---|---|
| **A** Agent runs and explains, a script gates (#617) | Explains failures | Pays for an agent on every green PR, and its environment caused the false failures |
| **B** (chosen) Script only | Exact, free, works for Dependabot | You read the log yourself |

### Sub-decision 2: how many agents review a PR

| Option | Pros | Cons |
|---|---|---|
| **A** Keep the reviewers and lead, on newer models | Specialist prompts | Same noise and cost, and still unmeasured |
| **B** (chosen) One reviewer that must prove findings | One clear answer | Single point of failure |
| **C** No AI review | Simplest | Loses real catches like ai-teacher #701 |

### Sub-decision 3: where findings go

| Option | Pros | Cons |
|---|---|---|
| **A** Unrelated findings become issues (ADR-0053) | Nothing is forgotten | This is how 87% of issues came to be ours |
| **B** (chosen) PR only | The backlog holds what people want | Some old problems wait |

### Sub-decision 4: what happens to the paused loop

| Option | Pros | Cons |
|---|---|---|
| **A** Leave it paused | No work | Dead code that still has write access and confuses every reader |
| **B** Repair and restart | Work happens unattended | There is little human-made work to feed it |
| **C** (chosen) Remove | Less to maintain and secure | Rebuilding later costs something |

### Sub-decision 5: how we know the reviewer works

| Option | Pros | Cons |
|---|---|---|
| **A** Judge by feel | Free | It is what we did |
| **B** (chosen) Replay past changes with known bugs, plus clean ones | Shows misses and false alarms | A small set, scored by a rough word match |

## Implementation notes

1. **Review and tests** (this PR): `actions/review/`, `evals/review/`, `claude-pr-review.yml`, `review-eval.yml`, and Standards 02 and 10.
2. **Remove the loop:** the callers in each app repo first, then the platform workflows, scripts and agents that only serve it. The ADRs behind the loop get marked superseded in that PR.
3. **A browser test in every app** that has none: meal-planner, jaetill-portal, splendor, draft and carto.

Who notices when a scheduled job stops: `ci-health`. GitHub turns schedules off after 60 quiet days, and ai-teacher's nightly backup failed 61 times out of 61 without anyone noticing. The old version only saw failures from the last 25 hours and handed them to the loop. The new one also reports schedules that GitHub turned off, keeps one issue up to date, and closes it when everything works. That issue comes from a script and is the one exception to keeping findings on the PR.

Later, once this has settled: drop `security-review` from branch protection in all eight repos, then delete the job.

## Links

- Supersedes [ADR-0049](0049-review-filing-severity-floor.md) and [ADR-0053](0053-review-finding-routing.md).
- Amends [ADR-0024](0024-required-test-checks-pass-on-no-app-repos.md) and [ADR-0052](0052-dependabot-merge-path.md): tests run on Dependabot PRs.
- [Harness design for long-running application development](https://www.anthropic.com/engineering/harness-design-long-running-apps) — Anthropic.
- [Multi-Agents: What's Actually Working](https://cognition.com/blog/multi-agents-working) — Cognition.
- `arXiv:2607.03316` — the review comment study.
