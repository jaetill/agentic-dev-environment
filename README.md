# Agentic Dev Environment

Shared rules, checks and AI helpers that let one person run several apps with the safety habits of a good software team.

I'm Jason Tilley. I build small web apps on my own, with Claude (Anthropic's AI) writing most of the code. This repository holds everything those apps have in common, so each one doesn't need its own copy.

## The problem it solves

A software team has habits that prevent mistakes. Someone else reads each change. Tests run before anything goes live. Decisions get written down. People who work alone tend to skip these, because nobody is there to insist and the work is dull.

AI makes that worse and better. It writes code faster than one person can check, but it can also do much of the checking, and it doesn't get bored.

So here, **scripts decide anything a script can decide**, such as whether the tests pass. **AI does the reading and writing.** **I decide what gets built and what gets merged.**

## An example

Say I ask for a new button in [Meal Planner](https://github.com/jaetill/meal-planner), one of my apps.

1. Claude makes the change on a separate copy of the code and opens a **pull request**, which is a proposal to change the app.
2. Scripts run the tests and open the app in a real browser. If something fails, the change can't be merged.
3. A second AI, which didn't write the change, reads it and looks for bugs and security problems. It must quote the code behind each problem it reports.
4. I read the result and merge it.
5. The app goes live by itself. A script then opens the live site to check that it works. If it doesn't, the previous version goes back up and I get a message.

This has caught real problems. On one change to my teaching app, the reviewer found two bugs that broke every slide draft, while all the tests passed.

## Is it for you?

It may help if you:

- build software alone or with one or two others, and use [Claude Code](https://code.claude.com/docs) to do it
- have more than one project, and want them all to follow the same rules
- want to see how someone else set this up, and borrow parts

It is probably not for you if you have one small project or don't use Claude Code. It is also built around my own choices, such as GitHub, Amazon Web Services (AWS) and JavaScript. Expect to copy and adapt it, not to install it and be done.

## What's in it

| Part | What it does | Where |
|---|---|---|
| Standards | Say how things are done: testing, passwords and keys, releases and so on | [`docs/standards/`](docs/standards/index.md) |
| Decision records | Say why, and what else was considered | [`docs/adr/`](docs/adr/) |
| AI helpers | Instructions for Claude, packaged as a plugin called `ai-team` | [`plugins/ai-team/`](plugins/ai-team/README.md) |
| Shared checks | The tests, review and go-live steps that every app uses | [`.github/workflows/`](.github/workflows/README.md), [`actions/`](actions/) |
| Templates | Starting points for new projects | [`templates/`](templates/README.md) |
| Runbooks | Step-by-step instructions for when something breaks | [`docs/runbooks/`](docs/runbooks/) |

The apps that use it are listed in [`fleet/repos.txt`](fleet/repos.txt).

## Try it

### The AI helpers

Add this to `.claude/settings.json` in your project:

```json
{
  "extraKnownMarketplaces": {
    "agentic-dev-environment": {
      "source": { "source": "github", "repo": "jaetill/agentic-dev-environment" }
    }
  },
  "enabledPlugins": {
    "ai-team@agentic-dev-environment": true
  }
}
```

Then start Claude Code in that project and type a command:

- `/ai-team:review` checks your current changes for bugs
- `/ai-team:security-review` looks for security problems
- `/ai-team:adr` helps you write down a decision

The plugin also adds **hooks**, which are small scripts that run while Claude works. For example, one blocks destructive commands.

**The plugin doesn't control what Claude is allowed to do.** Your own settings do. Read [Permissions](plugins/ai-team/README.md#permissions--important-to-understand) first, and copy the recommended list of blocked actions.

### The rules only

You don't need to install anything to use the ideas. These are good places to start:

- [Testing](docs/standards/03-testing.md)
- [Why there is one AI reviewer and not seven](docs/adr/0055-fewer-agents-scripts-decide.md)
- [Why apps go live without my approval](docs/adr/0056-deploys-ship-themselves.md)

### New projects

`scripts/new-project.sh` is meant to create a project with everything set up. **It doesn't work at the moment.** It stops partway because it looks for files that have moved into the plugin. Until it is fixed, copy a folder from [`templates/`](templates/README.md) by hand and add the settings above.

## Words used in this repository

| Term | Meaning |
|---|---|
| ADR | Architecture decision record: a short document that explains one decision |
| Agent, subagent | An AI given one job, such as reviewing code |
| CI/CD | Continuous integration and continuous delivery: testing every change automatically, then putting it live automatically |
| Deploy | Put a new version of an app live |
| Fleet | All the apps that use this setup |
| IaC | Infrastructure as code: describing servers and other cloud services in files, not setting them up by hand |
| PR | Pull request: a proposed change to the code |
| Repository, repo | A project's folder of code and its full history |
| SDLC | Software development life cycle: the steps from idea to running software |

The [full glossary](docs/standards/00-terminology.md) covers names used inside the project.

## Working on this repository

Read [`CLAUDE.md`](CLAUDE.md) first. It has the rules that both people and AI follow here. To check that the parts still fit together, run:

```bash
bash scripts/validate-platform.sh
```

Setting up a new AWS account takes two more scripts, described in [`scripts/README.md`](scripts/README.md): `bootstrap-tfstate.sh` and `bootstrap-grafana.sh`.

Licensed under the [MIT License](LICENSE).
