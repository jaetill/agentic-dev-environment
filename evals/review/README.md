# Reviewer test

Runs the PR reviewer (`actions/review`) on changes from our own history where we already know the answer: ones that shipped a real bug, and ones that were fine.

It runs when a PR touches `actions/review/` or this folder, and by hand from the Actions tab (`review-eval`). Run it before changing the model or the prompt. It uses about one PR review of Claude usage per case.

It passes when the reviewer catches at least 70% of the known bugs and blocks none of the clean changes. The table is in the run summary; the findings are in the `result-*` artifacts. `match` is a rough word check, so read the findings before trusting a surprising score.

## Baseline

Claude Opus 5.6, 2026-12-24, two runs: 9 of 11 known bugs caught and no false blocks, both times. It missed the same two each time, and both are about security or privacy: a CORS setting that fails open, and personal data nested inside logged objects. Watch that area.

**When a bug gets past review, add it to `cases.json`** with the commit that introduced it. `base` must be an ancestor of `head`.
