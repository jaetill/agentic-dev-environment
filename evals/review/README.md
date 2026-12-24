# Reviewer test

Runs the PR reviewer (`actions/review`) on changes from our own history where we already know the answer: ones that shipped a real bug, and ones that were fine.

It runs when a PR touches `actions/review/` or this folder, and by hand from the Actions tab (`review-eval`). Run it before changing the model or the prompt. It uses about one PR review of Claude usage per case.

It passes when the reviewer catches at least 70% of the known bugs and blocks none of the clean changes. The table is in the run summary; the findings are in the `result-*` artifacts. `match` is a rough word check, so read the findings before trusting a surprising score.

**When a bug gets past review, add it to `cases.json`** with the commit that introduced it. `base` must be an ancestor of `head`.
