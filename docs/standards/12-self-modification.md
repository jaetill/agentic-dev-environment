# Standard 12 — Team Self-Modification

**ADR:** [ADR-0019](../adr/0019-team-self-modification.md)

> **Status:** Adopted via ADR-0019. Shortened when [ADR-0055](../adr/0055-fewer-agents-scripts-decide.md) removed the autonomous loop.
> **Scope:** the platform repo (`agentic-dev-environment`) and anyone who finds a flaw in how the team works.

## Principle

The platform repo is the team's *self*: the `ai-team` agents, the review, the workflows, the standards and the templates. It is changed here, through a reviewed PR. A project may *propose* a change to the team. It never makes one in its own repo.

## Where does the fix live?

- In a project's own code or its own CI: it is a project bug. Fix it there.
- In an agent definition, a reusable workflow, a standard or a shared template: it is a flaw in the team. Fix it in the platform repo.

## One project is one data point

Before changing the team because of something seen in one project, establish that the change is right for every project. There are three outcomes:

1. **A general flaw.** Change the team.
2. **Something particular to that project.** Fix it in the project.
3. **A general flaw with a project-shaped fix.** Change the team, with a general fix.

If you can't tell, treat it as the second and say what evidence would change that.

## Mechanical or a design decision

- **Mechanical:** a typo, a missing permission, a pattern already used elsewhere. Open a PR.
- **A design decision:** anything that changes which agents exist, what a role does, a gate, a review, a standard or the security posture. Research it first, write an ADR with options and tradeoffs, and have Jason approve it before it is merged.

When in doubt, it is a design decision.

## What a change to the team must respect

- **Roles:** each has one clear responsibility, and the roster stays small.
- **Standards:** enforceable, minimal, and with their reasons.
- **Security:** least privilege, and a human in the loop for privileged actions. **The team never weakens its own controls unsupervised.**
- **The reviewer:** a change to its prompt or model is tested on known bugs first (`evals/review/`).

## Who merges

A human merges every change to the platform repo. Nothing merges here by itself.
