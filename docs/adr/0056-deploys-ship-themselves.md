# ADR-0056: Deploys ship themselves — a script checks the live site and puts the old version back

- **Status:** Accepted
- **Date:** 2026-12-24
- **Implementation:** Pending behind the platform PR that adds this ADR, one PR per app, and one run of `scripts/configure-deploy-protection.ps1`
- **Deciders:** Jason Tilley
- **Tags:** ci-cd, deployment, governance

> **Format:** MADR 4.x with the platform's extensions. Bundled sub-decisions.

## Context and Problem Statement

[ADR-0003](0003-ci-cd.md) made automation the deploy gate, because a human one would "silently rot under fatigue". A month later [ADR-0043](0043-prod-deploys-gate-on-environment-protection.md) brought a human approval back as a stopgap: every app deployed straight to production on merge, and nothing checked the result.

The approval rotted as predicted. On 2026-12-24 Jason said he isn't really reading them. A deploy of draft had been waiting for him for three weeks. And the gate was never complete: game-night-pwa and ai-teacher have no required reviewer, although ADR-0043 says game-night-pwa does.

An approval nobody reads protects nothing, and it delays every fix. What should protect production instead?

## Decision Drivers

- Jason decides what gets built and merged. He doesn't want to click through deploys.
- Three of the apps hold other people's data (meal-planner, game-night-pwa, ai-teacher).
- Since [ADR-0055](0055-fewer-agents-scripts-decide.md), a red test blocks a merge, and each app has a browser test.
- The approval also did a second job that is easy to miss: the AWS deploy roles trust any workflow run in the `production` environment, from any branch. The reviewer was the only thing in between.

## Considered Options

- Sub-decision 1: what replaces the approval
- Sub-decision 2: how to go back when a deploy is bad
- Sub-decision 3: what still waits for Jason

## Decision Outcome

- Sub-decision 1 → **A check of the live site after every deploy.** It confirms that the new version is the one being served, that its files are there, and that the app starts in a real browser and reaches the sign-in page or first screen. Before anything is uploaded, each Lambda file must load.
- Sub-decision 2 → **Publish the last good commit again**, with the same steps and the same check. Jason gets an issue either way.
- Sub-decision 3 → **Changes that delete data or change AWS.** A migration that drops a table or column fails a required check, so only Jason can merge it. Infrastructure is still applied by hand.

The `production` environment stays, and now accepts only the default branch. That replaces the second job the reviewer did.

## Consequences

### Positive

- A merge is live in minutes, with no click.
- A broken deploy is noticed and undone without anyone watching. Until now nothing looked.
- Only code on the default branch can reach AWS.

### Negative

- A bug that passes the tests and the check reaches users before a person sees it.
- The check opens each app signed out. It won't notice a problem that only shows after sign-in.
- Going back republishes code. It does not undo changes the new version made to stored data.
- A Lambda that loads but fails on real requests is not caught here. Sentry is what reports those.
- Going back takes as long as a deploy, a few minutes.

### Neutral

- ai-teacher keeps its own deploy, which already runs without approval and checks `/api/health`. It goes back by hand (`docs/runbooks/rollback.md` in that repo).
- carto is left out, because its AWS resources no longer exist.
- Lambdas of game-night-pwa and jaetill-portal are still uploaded by hand.

## Pros and Cons of the Options

### Sub-decision 1: what replaces the approval

| Option | Pros | Cons |
|---|---|---|
| **A** Keep the approval | A person could stop a bad deploy | He doesn't read them, and says so |
| **B** Remove it, add nothing | Simplest | Back to what ADR-0043 rightly objected to |
| **C** (chosen) Check the live site | Looks at what users get, every time | Only sees what a signed-out visitor sees |
| **D** An AI approves each deploy | Can weigh context | Reads the same diff the reviewer already read, before the deploy exists |

### Sub-decision 2: how to go back

| Option | Pros | Cons |
|---|---|---|
| **A** Lambda aliases and versions | Seconds | Needs new infrastructure and permissions in each app, and does nothing for the website |
| **B** (chosen) Publish the last good commit | Same steps for site, Lambdas and GitHub Pages; no new permissions | Minutes, and needs the build to work |
| **C** Tell Jason and wait | No automation to trust | The site stays broken until he looks |

### Sub-decision 3: what still waits for Jason

| Option | Pros | Cons |
|---|---|---|
| **A** Nothing | Consistent | Lost data can't be put back |
| **B** (chosen) Deleting data and changing AWS | Few, and worth reading | A script decides what counts, so it can miss a case such as code that deletes files |

## Implementation notes

1. This PR adds four small actions: `verify-site`, `check-lambdas`, `last-good-deploy` and `report-rollback`. It also makes `destructive-change-check` fail on a destructive migration.
2. One PR per app splits `deploy.yml` in two: `ship.yml` publishes and checks one commit, and `deploy.yml` calls it, and calls it again to go back.
3. After those are merged, `scripts/configure-deploy-protection.ps1` limits each environment to the default branch **and then** removes the reviewer. Not before: without the check, removing the approval is option B.
4. The way back has been tested only in parts. Try it once on splendor, which has no users, by merging a change that stops the app from starting.

## Links

- Supersedes [ADR-0043](0043-prod-deploys-gate-on-environment-protection.md) and the human gate in [ADR-0039](0039-merge-is-autonomous-human-gate-moves-to-prod.md).
- Returns to the approval model of [ADR-0003](0003-ci-cd.md).
- Builds on [ADR-0055](0055-fewer-agents-scripts-decide.md).
