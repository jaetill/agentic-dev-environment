---
paths:
  - ".github/workflows/**"
  - "scripts/**"
---

# CI workflows & scripts

## Workflow authoring

- **Don't pin first-party reusable workflows** (`jaetill/agentic-dev-environment/...`) to a SHA — they ride `@main` behind the hardened upstream so platform fixes propagate (ADR-0048); pinning is for third-party actions only. Forward explicit minimal secrets to reusables, never `secrets: inherit`.
- **Sweep operations log loudly on zero results.** When a job that goes over many repos or items finds none, that may be fine or a broken filter. Emit a `::warning::`, or fail, so the next reader knows to check.
- When you retire a fleet-specific term, sweep the operational files here for stale references in the same PR — `terminology-check.sh` scans `.github/workflows`, `scripts`, `plugins/ai-team/agents`, and the `*.tf` trees.
