# Changelog

## [1.0.0](https://github.com/jaetill/agentic-dev-environment/compare/v0.7.1...v1.0.0) (2026-12-26)


### ⚠ BREAKING CHANGES

* **deploy:** check the live site after each deploy instead of asking for approval (ADR-0056) ([#621](https://github.com/jaetill/agentic-dev-environment/issues/621))
* remove the autonomous loop and watch scheduled jobs with a script (ADR-0055) ([#619](https://github.com/jaetill/agentic-dev-environment/issues/619))
* **review:** one reviewer that must prove its findings, scripts decide tests (ADR-0055) ([#618](https://github.com/jaetill/agentic-dev-environment/issues/618))

### Features

* **deploy:** check the live site after each deploy instead of asking for approval (ADR-0056) ([#621](https://github.com/jaetill/agentic-dev-environment/issues/621)) ([efe6612](https://github.com/jaetill/agentic-dev-environment/commit/efe661237e2f4a277f868c0c6caee209f2bdd95a))
* remove the autonomous loop and watch scheduled jobs with a script (ADR-0055) ([#619](https://github.com/jaetill/agentic-dev-environment/issues/619)) ([422d5bb](https://github.com/jaetill/agentic-dev-environment/commit/422d5bbd6a0a8d66fb8b0b28e5a682e75ad1f8ee))
* **review:** one reviewer that must prove its findings, scripts decide tests (ADR-0055) ([#618](https://github.com/jaetill/agentic-dev-environment/issues/618)) ([894af8b](https://github.com/jaetill/agentic-dev-environment/commit/894af8be50ffe1402fddee86e8eebde3d95ce5a1))


### Bug Fixes

* **ci-health:** report a scheduled job that hangs every time ([#622](https://github.com/jaetill/agentic-dev-environment/issues/622)) ([c4b1634](https://github.com/jaetill/agentic-dev-environment/commit/c4b1634b8a4196f4a02125dc9abbecce4f3a71ce))
* **ci:** fail functional-test when the unit tests fail ([#617](https://github.com/jaetill/agentic-dev-environment/issues/617)) ([fc139a4](https://github.com/jaetill/agentic-dev-environment/commit/fc139a44974bdf0e7dc7f23ef061d53349d4c9e3))
* **ci:** run e2e-test only where a Playwright suite exists, and fail it when specs fail ([#616](https://github.com/jaetill/agentic-dev-environment/issues/616)) ([35ae134](https://github.com/jaetill/agentic-dev-environment/commit/35ae1348b469f1496a971548fe79e8f37aff6148))
* **ci:** stop a slow apt mirror wedging the required e2e-test check ([#614](https://github.com/jaetill/agentic-dev-environment/issues/614)) ([5badc7e](https://github.com/jaetill/agentic-dev-environment/commit/5badc7edec3c93f5773ef4343ba5dc0322a14129))
* **scripts:** keep the owner override, and don't change deploy rules under a waiting deploy ([#623](https://github.com/jaetill/agentic-dev-environment/issues/623)) ([36643ce](https://github.com/jaetill/agentic-dev-environment/commit/36643ce9a162e781dc5c67e042140b92c9483681))

## [0.7.1](https://github.com/jaetill/agentic-dev-environment/compare/v0.7.0...v0.7.1) (2026-07-10)


### Bug Fixes

* **stale-citation:** use GitHub API for fleet-repo path existence ([#608](https://github.com/jaetill/agentic-dev-environment/issues/608)) ([#609](https://github.com/jaetill/agentic-dev-environment/issues/609)) ([5571c77](https://github.com/jaetill/agentic-dev-environment/commit/5571c77db360bacbc3e2ca43e1b5ce37f6da4abe))

## [0.7.0](https://github.com/jaetill/agentic-dev-environment/compare/v0.6.0...v0.7.0) (2026-06-27)


### Features

* **review:** remove peer gate steps; review-lead is sole gate ([#595](https://github.com/jaetill/agentic-dev-environment/issues/595) Phase 2 step 3) ([#599](https://github.com/jaetill/agentic-dev-environment/issues/599)) ([cd3c11f](https://github.com/jaetill/agentic-dev-environment/commit/cd3c11f8993498bf4673189d924e45d5d5a4fd87))

## [0.6.0](https://github.com/jaetill/agentic-dev-environment/compare/v0.5.0...v0.6.0) (2026-06-27)


### Features

* **review:** add review-lead enforce gate ([#595](https://github.com/jaetill/agentic-dev-environment/issues/595) Phase 2 step 1) ([#597](https://github.com/jaetill/agentic-dev-environment/issues/597)) ([58bde33](https://github.com/jaetill/agentic-dev-environment/commit/58bde33b3634882baa7584d2123f06415797122c))

## [0.5.0](https://github.com/jaetill/agentic-dev-environment/compare/v0.4.2...v0.5.0) (2026-06-27)


### Features

* **review:** add review-lead consolidation agent; peers stop filing ([#587](https://github.com/jaetill/agentic-dev-environment/issues/587), ADR-0053 Phase 1) ([#594](https://github.com/jaetill/agentic-dev-environment/issues/594)) ([97a9329](https://github.com/jaetill/agentic-dev-environment/commit/97a9329db62a7332ddc86b80a21cc14c8b2961c6))

## [0.4.2](https://github.com/jaetill/agentic-dev-environment/compare/v0.4.1...v0.4.2) (2026-06-26)


### Bug Fixes

* **triage:** Pass-3 pullthrough dedup matches closed mirrors (--state all) ([#591](https://github.com/jaetill/agentic-dev-environment/issues/591)) ([c160d4f](https://github.com/jaetill/agentic-dev-environment/commit/c160d4f6b77cc14f0288a400289537c2196b769c))

## [0.4.1](https://github.com/jaetill/agentic-dev-environment/compare/v0.4.0...v0.4.1) (2026-06-25)


### Bug Fixes

* **ci:** complete IMPLEMENTER_PAT retirement — reusable + caller + enforce (closes [#363](https://github.com/jaetill/agentic-dev-environment/issues/363) steps 1-3) ([#577](https://github.com/jaetill/agentic-dev-environment/issues/577)) ([ee84182](https://github.com/jaetill/agentic-dev-environment/commit/ee8418206ed9a5997f4bc55f2aaf3071a4a41bbe))
* **ci:** let dependabot PRs pass the review gate so safe bumps can auto-merge ([#569](https://github.com/jaetill/agentic-dev-environment/issues/569)) ([0940a46](https://github.com/jaetill/agentic-dev-environment/commit/0940a460d90438bf6ce57c8e18dc48163f0eb4e4))
* **ci:** release-please mints fleet App token so release PRs self-check ([#570](https://github.com/jaetill/agentic-dev-environment/issues/570)) ([#581](https://github.com/jaetill/agentic-dev-environment/issues/581)) ([dc9fb34](https://github.com/jaetill/agentic-dev-environment/commit/dc9fb34781d64417d2e3030ba55fe86e68323743))
* **triage:** explicit non-human origin allowlist — closes [#572](https://github.com/jaetill/agentic-dev-environment/issues/572) ([#578](https://github.com/jaetill/agentic-dev-environment/issues/578)) ([65c844c](https://github.com/jaetill/agentic-dev-environment/commit/65c844c0eb877f99e11374a781eae8f7637104bf))
* **triage:** repoint urgent-poll source:* -&gt; origin:sentry/cloudwatch (refs [#227](https://github.com/jaetill/agentic-dev-environment/issues/227)) ([#580](https://github.com/jaetill/agentic-dev-environment/issues/580)) ([149c796](https://github.com/jaetill/agentic-dev-environment/commit/149c796273264f7d89c2071ef1dffd692eb3bdb8))

## [0.4.0](https://github.com/jaetill/agentic-dev-environment/compare/v0.3.2...v0.4.0) (2026-06-23)


### Features

* **iam:** optional data-plane-read Deny overlay for drift roles ([#297](https://github.com/jaetill/agentic-dev-environment/issues/297)) ([#567](https://github.com/jaetill/agentic-dev-environment/issues/567)) ([ca1a77b](https://github.com/jaetill/agentic-dev-environment/commit/ca1a77b71d9cc62b00f7f27d2a92893a6286dc67))


### Bug Fixes

* **agents:** add oscillation awareness to code-reviewer and security-reviewer ([#78](https://github.com/jaetill/agentic-dev-environment/issues/78)) ([#558](https://github.com/jaetill/agentic-dev-environment/issues/558)) ([8c93bd0](https://github.com/jaetill/agentic-dev-environment/commit/8c93bd00affb489e6b33f5d989313d7c8f5b21e3))
* **ci:** add mutual exclusion guard to manual-dispatch job ([#546](https://github.com/jaetill/agentic-dev-environment/issues/546)) ([#562](https://github.com/jaetill/agentic-dev-environment/issues/562)) ([4f36d18](https://github.com/jaetill/agentic-dev-environment/commit/4f36d183dac14c935d2d8100bc1d75bddea4355d))

## [0.3.2](https://github.com/jaetill/agentic-dev-environment/compare/v0.3.1...v0.3.2) (2026-06-22)


### Bug Fixes

* **auto-merge:** anchor hard-gate match + require all checks pass ([#336](https://github.com/jaetill/agentic-dev-environment/issues/336), [#337](https://github.com/jaetill/agentic-dev-environment/issues/337)) ([#523](https://github.com/jaetill/agentic-dev-environment/issues/523)) ([84a4852](https://github.com/jaetill/agentic-dev-environment/commit/84a48520b5bcef46c4d7c19fafc10ed15b31f63f))
* **auto-merge:** cancel-in-progress=true so newer sweeps supersede ([#270](https://github.com/jaetill/agentic-dev-environment/issues/270)) ([#551](https://github.com/jaetill/agentic-dev-environment/issues/551)) ([08e17cd](https://github.com/jaetill/agentic-dev-environment/commit/08e17cd744cd6443b41bd4477f31fca09bdec9f6))
* **auto-merge:** gate workflow_run trigger on success conclusion ([#268](https://github.com/jaetill/agentic-dev-environment/issues/268)) ([#543](https://github.com/jaetill/agentic-dev-environment/issues/543)) ([91f01e8](https://github.com/jaetill/agentic-dev-environment/commit/91f01e8b45046d6a8b0cc7fd2370d4fe15e073d4))
* **auto-merge:** verified-write on hold:* label mutations ([#269](https://github.com/jaetill/agentic-dev-environment/issues/269)) ([#540](https://github.com/jaetill/agentic-dev-environment/issues/540)) ([27189ae](https://github.com/jaetill/agentic-dev-environment/commit/27189ae1ce4b1459ef93c503009dcae6ba1767b5))
* **branch-protection:** re-assert full model on UPDATE ([#72](https://github.com/jaetill/agentic-dev-environment/issues/72)) + correct required_signatures claims ([#104](https://github.com/jaetill/agentic-dev-environment/issues/104)) ([#538](https://github.com/jaetill/agentic-dev-environment/issues/538)) ([371fa6b](https://github.com/jaetill/agentic-dev-environment/commit/371fa6bd5014edffec42e69abe77d4e51741b5d2))
* **ci:** drop redundant anthropic_api_key from the Max workflows ([#44](https://github.com/jaetill/agentic-dev-environment/issues/44)) ([#539](https://github.com/jaetill/agentic-dev-environment/issues/539)) ([92b7d38](https://github.com/jaetill/agentic-dev-environment/commit/92b7d3813993141b67faf52789f247785fbb1b86))
* **ci:** SHA-pin claude-code-action in emergency-deploy + release-captain ([#510](https://github.com/jaetill/agentic-dev-environment/issues/510)) ([8f54e4f](https://github.com/jaetill/agentic-dev-environment/commit/8f54e4f0553ba897768e41ad613a2c15b3394a37))
* **cockpit-export:** strip panel-level ids to stop spurious drift PRs ([#316](https://github.com/jaetill/agentic-dev-environment/issues/316)) ([#542](https://github.com/jaetill/agentic-dev-environment/issues/542)) ([73ba246](https://github.com/jaetill/agentic-dev-environment/commit/73ba246a22d887fd1d4e9120986a4e7fff1f10c6))
* **cockpit:** make lownit query mutually exclusive with waiting ([#224](https://github.com/jaetill/agentic-dev-environment/issues/224)) ([#537](https://github.com/jaetill/agentic-dev-environment/issues/537)) ([fd096cb](https://github.com/jaetill/agentic-dev-environment/commit/fd096cb83c15474735a2968827bb5823fc3c8035))
* **dep-watch:** validate report content before publish ([#290](https://github.com/jaetill/agentic-dev-environment/issues/290)) ([#519](https://github.com/jaetill/agentic-dev-environment/issues/519)) ([a28e256](https://github.com/jaetill/agentic-dev-environment/commit/a28e256cf46796560aacdf887efe0329cb10f5ea))
* **diagram:** route DEPFIND to the fast path, not the promoter queue ([#113](https://github.com/jaetill/agentic-dev-environment/issues/113)) ([#541](https://github.com/jaetill/agentic-dev-environment/issues/541)) ([18e0147](https://github.com/jaetill/agentic-dev-environment/commit/18e01475b2b0c905f6aba158df5d9f09d4056f96))
* **dispatch:** use filename-based REST endpoint, not gh workflow run ([#432](https://github.com/jaetill/agentic-dev-environment/issues/432), [#410](https://github.com/jaetill/agentic-dev-environment/issues/410)) ([#516](https://github.com/jaetill/agentic-dev-environment/issues/516)) ([49e972f](https://github.com/jaetill/agentic-dev-environment/commit/49e972f22e86f88ee0e91895d528083b74bc0030))
* **event-dispatch:** confine repository_dispatch repo to the fleet owner ([#127](https://github.com/jaetill/agentic-dev-environment/issues/127)) ([#533](https://github.com/jaetill/agentic-dev-environment/issues/533)) ([22d93e0](https://github.com/jaetill/agentic-dev-environment/commit/22d93e034d847fdcdf8299ff4c391cda3a969ec0))
* **firewall:** M2 catches combined-flag pragma removal set -euo pipefail ([#415](https://github.com/jaetill/agentic-dev-environment/issues/415)) ([#528](https://github.com/jaetill/agentic-dev-environment/issues/528)) ([be41d4a](https://github.com/jaetill/agentic-dev-environment/commit/be41d4a343b4a8c8a91ea4b8a1832edcacfcbe77))
* **gate:** IaC guard gaps — fail-closed scope:iac check + classify IaC from PR files ([#521](https://github.com/jaetill/agentic-dev-environment/issues/521), [#275](https://github.com/jaetill/agentic-dev-environment/issues/275)) ([#532](https://github.com/jaetill/agentic-dev-environment/issues/532)) ([1edd598](https://github.com/jaetill/agentic-dev-environment/commit/1edd59896ccb40cd52b2e672b8554821817955a5))
* **iac-guard:** allowlist TF_VAR_ namespace in extra-tf-env ([#278](https://github.com/jaetill/agentic-dev-environment/issues/278)) ([#522](https://github.com/jaetill/agentic-dev-environment/issues/522)) ([24ae02b](https://github.com/jaetill/agentic-dev-environment/commit/24ae02bbd4128c80c11312fffee431d5f623817c))
* **iac-guard:** mask parsed TF_VAR values + correct masking comment ([#277](https://github.com/jaetill/agentic-dev-environment/issues/277)) ([#518](https://github.com/jaetill/agentic-dev-environment/issues/518)) ([a08da2a](https://github.com/jaetill/agentic-dev-environment/commit/a08da2aeae6a8f12a55099d49d4ad15d6c1edf72))
* **implementer:** exclude scope:ci/workflow findings from Mode C sweep ([#334](https://github.com/jaetill/agentic-dev-environment/issues/334)) ([#524](https://github.com/jaetill/agentic-dev-environment/issues/524)) ([bb41e71](https://github.com/jaetill/agentic-dev-environment/commit/bb41e71508551948ce65740a52141fbc922c1c82))
* **implementer:** if/then for lambda npm ci so failures propagate ([#488](https://github.com/jaetill/agentic-dev-environment/issues/488)) ([#512](https://github.com/jaetill/agentic-dev-environment/issues/512)) ([70deccf](https://github.com/jaetill/agentic-dev-environment/commit/70deccf574f6bdb804a9e3465cfdb880335d57ab))
* **implementer:** retire IMPLEMENTER_PAT from Modes A-iac/B/C ([#333](https://github.com/jaetill/agentic-dev-environment/issues/333), [#363](https://github.com/jaetill/agentic-dev-environment/issues/363)) ([#526](https://github.com/jaetill/agentic-dev-environment/issues/526)) ([e96a586](https://github.com/jaetill/agentic-dev-environment/commit/e96a5867505a365cffafa8d2f1479c4fd28efa49))
* **oidc:** default github_environments to [] (fail closed) + env-form tests ([#214](https://github.com/jaetill/agentic-dev-environment/issues/214)/[#215](https://github.com/jaetill/agentic-dev-environment/issues/215)/[#216](https://github.com/jaetill/agentic-dev-environment/issues/216)) ([#529](https://github.com/jaetill/agentic-dev-environment/issues/529)) ([3f72d6f](https://github.com/jaetill/agentic-dev-environment/commit/3f72d6fcc9f16480c46dc92e0a6cbdb2bcc7177e))
* **pr-review:** match swagger.(ya?ml|json) in api-contract detector ([#300](https://github.com/jaetill/agentic-dev-environment/issues/300)) ([#517](https://github.com/jaetill/agentic-dev-environment/issues/517)) ([292398b](https://github.com/jaetill/agentic-dev-environment/commit/292398b6f533683afe9f1121775ba945afc731e4))
* **promoter:** least-privilege fleet token for the triage-bot step ([#65](https://github.com/jaetill/agentic-dev-environment/issues/65), [#35](https://github.com/jaetill/agentic-dev-environment/issues/35)) ([#530](https://github.com/jaetill/agentic-dev-environment/issues/530)) ([bef2f0f](https://github.com/jaetill/agentic-dev-environment/commit/bef2f0f9ad7568f0ffdcbc3163a32ef2d98bacd7))
* stale-citation comma-line-lists ([#508](https://github.com/jaetill/agentic-dev-environment/issues/508)) + terminology Slug column ([#482](https://github.com/jaetill/agentic-dev-environment/issues/482)) ([#513](https://github.com/jaetill/agentic-dev-environment/issues/513)) ([2ed35a1](https://github.com/jaetill/agentic-dev-environment/commit/2ed35a1580aae36c20021cdf62839cafbdaa5bb7))
* **triage-scan:** per-job concurrency so urgent dispatch isn't stuck behind triage ([#130](https://github.com/jaetill/agentic-dev-environment/issues/130)) ([#545](https://github.com/jaetill/agentic-dev-environment/issues/545)) ([da293fc](https://github.com/jaetill/agentic-dev-environment/commit/da293fc78cdd6d64a3030084f057983764ba00d5))
* **triage-scan:** scope:iac guard on repository_dispatch + hold:compositional on CODEOWNERS gate ([#131](https://github.com/jaetill/agentic-dev-environment/issues/131), [#271](https://github.com/jaetill/agentic-dev-environment/issues/271)) ([#520](https://github.com/jaetill/agentic-dev-environment/issues/520)) ([11fba36](https://github.com/jaetill/agentic-dev-environment/commit/11fba364de6eded714eb79ead35c4519d7b623c9))
* **urgent-poll:** filter to most-recent label state to close label-cycling bypass ([#293](https://github.com/jaetill/agentic-dev-environment/issues/293)) ([#548](https://github.com/jaetill/agentic-dev-environment/issues/548)) ([bcdbc7e](https://github.com/jaetill/agentic-dev-environment/commit/bcdbc7eab3d5109bab41f1df4dfb60b47db07ac2))
* **urgent-poll:** verify origin:internal-review actor via Events API ([#483](https://github.com/jaetill/agentic-dev-environment/issues/483)) ([#509](https://github.com/jaetill/agentic-dev-environment/issues/509)) ([35bab8b](https://github.com/jaetill/agentic-dev-environment/commit/35bab8bb097a023ce4ca037a9c4647872a2ff61f))

## [0.3.1](https://github.com/jaetill/agentic-dev-environment/compare/v0.3.0...v0.3.1) (2026-06-21)


### Bug Fixes

* **ci-health:** dedup the watcher issue by stable label, not title ([#492](https://github.com/jaetill/agentic-dev-environment/issues/492)) ([75f2fd5](https://github.com/jaetill/agentic-dev-environment/commit/75f2fd52e7b5d42b71e10ab1648cb7022fa95a05))
* **ci-health:** scope fleet token to actions:read (least privilege) ([#490](https://github.com/jaetill/agentic-dev-environment/issues/490)) ([da860f9](https://github.com/jaetill/agentic-dev-environment/commit/da860f9fbfafc167d05cf23fbdb116204925c5de))
* **ci:** use if/then for lambda npm ci so integrity failures propagate ([#486](https://github.com/jaetill/agentic-dev-environment/issues/486)) ([02c78fd](https://github.com/jaetill/agentic-dev-environment/commit/02c78fdc7c301024d6f779c406654a1e6e0f52e6))
* **cockpit-export:** handle empty PR list + surface pr-create failure ([#502](https://github.com/jaetill/agentic-dev-environment/issues/502)) ([152cc7a](https://github.com/jaetill/agentic-dev-environment/commit/152cc7a90e01b8242ecd253bb3333dd2afb4d9a9))
* **dep-watch:** SHA-pin claude-code-action ([#287](https://github.com/jaetill/agentic-dev-environment/issues/287)) ([#499](https://github.com/jaetill/agentic-dev-environment/issues/499)) ([997894a](https://github.com/jaetill/agentic-dev-environment/commit/997894ad9940cfccb45098acb6507c5a3610dc12))
* **dreams-curate:** validate output store before deleting memory files ([#503](https://github.com/jaetill/agentic-dev-environment/issues/503)) ([776af99](https://github.com/jaetill/agentic-dev-environment/commit/776af99e3e54252d8ace945ca94b3f1cd6e56096))
* **implementer:** validate bundle_issues format on manual dispatch ([#496](https://github.com/jaetill/agentic-dev-environment/issues/496)) ([da5fe77](https://github.com/jaetill/agentic-dev-environment/commit/da5fe77f898bb07e8e1f3603219f7eee33b3ac2b))
* **implementer:** validate manual-dispatch issue_number is numeric ([#491](https://github.com/jaetill/agentic-dev-environment/issues/491)) ([e6b3520](https://github.com/jaetill/agentic-dev-environment/commit/e6b3520006c1d2c5eb43dc49c28db7615e7cf926))
* **stale-citation:** constrain existence probe to repo-relative paths ([#266](https://github.com/jaetill/agentic-dev-environment/issues/266)) ([#500](https://github.com/jaetill/agentic-dev-environment/issues/500)) ([b6587ce](https://github.com/jaetill/agentic-dev-environment/commit/b6587cec30ea96a02b3de03d7cece826ef5725a9))
* **triage-scan:** validate AUTONOMOUS_MERGE_CAP is a positive integer ([#493](https://github.com/jaetill/agentic-dev-environment/issues/493)) ([b6b101b](https://github.com/jaetill/agentic-dev-environment/commit/b6b101bc1d0bada21e415e6c447dd77e1c30bd80))
* **urgent-poll:** drop unused id-token; surface+retry on dispatch failure ([#497](https://github.com/jaetill/agentic-dev-environment/issues/497)) ([b5482ec](https://github.com/jaetill/agentic-dev-environment/commit/b5482ec99a3fe2448e8e12f59e482ed6d4637f96))
* **validate:** skip fenced code blocks in markdown link-path check ([#498](https://github.com/jaetill/agentic-dev-environment/issues/498)) ([f1ee3e7](https://github.com/jaetill/agentic-dev-environment/commit/f1ee3e71b03afd25b9d82d5a7e40512b7640be2e))
* **wip-inventory:** harden branch parsing + cap/sanitize injected output ([#495](https://github.com/jaetill/agentic-dev-environment/issues/495)) ([e739598](https://github.com/jaetill/agentic-dev-environment/commit/e73959844f88ee17a22f6efcf52194b553b1cbd3))

## [0.3.0](https://github.com/jaetill/agentic-dev-environment/compare/v0.2.0...v0.3.0) (2026-06-20)


### Features

* **review:** per-repo issue-filing severity floor (ADR-0049) ([#485](https://github.com/jaetill/agentic-dev-environment/issues/485)) ([824ee25](https://github.com/jaetill/agentic-dev-environment/commit/824ee2510763c8266c42001869b864985263b68e))


### Bug Fixes

* **ci:** add dependabot[bot] to allowed_bots so dependency-bump PRs get reviewed ([#475](https://github.com/jaetill/agentic-dev-environment/issues/475)) ([4bb163b](https://github.com/jaetill/agentic-dev-environment/commit/4bb163b2f991490cce538e6dc68913f3733b26c0))
* **ci:** gate architect job off github-actions[bot] PRs ([#473](https://github.com/jaetill/agentic-dev-environment/issues/473)) ([#480](https://github.com/jaetill/agentic-dev-environment/issues/480)) ([57dd488](https://github.com/jaetill/agentic-dev-environment/commit/57dd4883e8d39212224782d13086ced90f8b8c8a))
* **docs:** align deprecated-term inline-exception marker with script ([#468](https://github.com/jaetill/agentic-dev-environment/issues/468)) ([#477](https://github.com/jaetill/agentic-dev-environment/issues/477)) ([6b66be5](https://github.com/jaetill/agentic-dev-environment/commit/6b66be5dedf932a91b2e293d2e0ddffaa70512a0))
* **reviewers:** cross-agent substance-based dedup before filing findings ([#476](https://github.com/jaetill/agentic-dev-environment/issues/476)) ([2f61541](https://github.com/jaetill/agentic-dev-environment/commit/2f6154140e23cf1607dd0977ad85de5a7f142d1f))
* **terminology-check:** add Terraform patterns to OPERATIONAL_GLOBS ([#467](https://github.com/jaetill/agentic-dev-environment/issues/467)) ([#479](https://github.com/jaetill/agentic-dev-environment/issues/479)) ([8c3a33f](https://github.com/jaetill/agentic-dev-environment/commit/8c3a33fcfc78c7306531497accb2f7131d6beccc))
* **urgent-poll:** add --paginate to idempotency guard + awk aggregation ([#470](https://github.com/jaetill/agentic-dev-environment/issues/470)) ([#478](https://github.com/jaetill/agentic-dev-environment/issues/478)) ([7e1576f](https://github.com/jaetill/agentic-dev-environment/commit/7e1576fdc4689220278e6d0bccb17d968138dbe8))
* **urgent-poll:** require origin:internal-review as second factor for claude[bot] dispatch ([#471](https://github.com/jaetill/agentic-dev-environment/issues/471)) ([#481](https://github.com/jaetill/agentic-dev-environment/issues/481)) ([476c642](https://github.com/jaetill/agentic-dev-environment/commit/476c6425a3d82b85fb10e95490ada93eb51ecc46))
* **urgent-poll:** trust claude[bot] labeler + idempotency guard ([#463](https://github.com/jaetill/agentic-dev-environment/issues/463)) ([#469](https://github.com/jaetill/agentic-dev-environment/issues/469)) ([4e1e066](https://github.com/jaetill/agentic-dev-environment/commit/4e1e06610c01755e3d18891097929de41ec73df6))

## [0.2.0](https://github.com/jaetill/agentic-dev-environment/compare/v0.1.0...v0.2.0) (2026-06-20)


### Features

* **ci:** add terminology-check enforcement (no ADR-0046) ([#465](https://github.com/jaetill/agentic-dev-environment/issues/465)) ([67452a9](https://github.com/jaetill/agentic-dev-environment/commit/67452a9c7b0a2b88d026cf46fe2d2af7fc42a7c1))
* **cockpit:** re-sync dashboard.json + auto-apply workflow (throughput bars live) ([#309](https://github.com/jaetill/agentic-dev-environment/issues/309)) ([e088ead](https://github.com/jaetill/agentic-dev-environment/commit/e088ead58f699cd089a9ff40102d410e131ab6db))
* **dep-watcher:** route all proposed work to the implementer backlog, no human gate (ADR-0027) ([#111](https://github.com/jaetill/agentic-dev-environment/issues/111)) ([f11f461](https://github.com/jaetill/agentic-dev-environment/commit/f11f4618419efe787782c57b1655896d5a09239b))
* **iac-guard:** optional extra-tf-env secret for out-of-source TF_VARs ([#276](https://github.com/jaetill/agentic-dev-environment/issues/276)) ([040756e](https://github.com/jaetill/agentic-dev-environment/commit/040756e3b84c5ffa4f61eb8f7dc4c68808ec8aaf))
* **iac:** auto-merge safe-additive IaC behind a deterministic plan guard (ADR-0035) ([c970669](https://github.com/jaetill/agentic-dev-environment/commit/c9706694aac0d91e37ece4a8613f40d57761099b))
* **implementer:** opted-in features build by default; plan-gate becomes plan-first opt-in (ADR-0033) ([a48fc57](https://github.com/jaetill/agentic-dev-environment/commit/a48fc5702b5bb672d389c08236338fc77fe3e221))
* **implementer:** recalibrate scope cap to 400 LOC / 8 files / 3 components (ADR-0026) ([20aa21a](https://github.com/jaetill/agentic-dev-environment/commit/20aa21a18bea9bfbe6c5f2ccecef2a2581b0a078))
* **implementer:** remove the Mode-A sidecar cleanup PR (ADR-0029) ([#119](https://github.com/jaetill/agentic-dev-environment/issues/119)) ([3714ac0](https://github.com/jaetill/agentic-dev-environment/commit/3714ac087f0a8565dec7081374783f473d8c1428))
* **implementer:** scope cap becomes a slice target, not a refusal gate (ADR-0026 amend) ([ec80ee7](https://github.com/jaetill/agentic-dev-environment/commit/ec80ee7393f1b71b9c8c2c11007494a1544f60aa))
* **infra:** ops cockpit Phase 1a (ADR-0022) ([#90](https://github.com/jaetill/agentic-dev-environment/issues/90)) ([0ca3111](https://github.com/jaetill/agentic-dev-environment/commit/0ca3111d8c37a1f0617e0e0b740b2fbb03d9eedd))
* **intake:** human intake model — formulation -&gt; approved, GitHub as backlog (ADR-0036) ([8f3eba5](https://github.com/jaetill/agentic-dev-environment/commit/8f3eba5f8206e85ce3a13c931205b851b380f461))
* **loop:** central urgent-poll for app-repo dispatch (ADR-0030 model B, no credential) ([#136](https://github.com/jaetill/agentic-dev-environment/issues/136)) ([2f169f1](https://github.com/jaetill/agentic-dev-environment/commit/2f169f115390b48ecbe6cd417e6f9eb295836ead))
* **loop:** deferral is a function of severity — retire deferred-until-adjacent (ADR-0037) ([#161](https://github.com/jaetill/agentic-dev-environment/issues/161)) ([277af6c](https://github.com/jaetill/agentic-dev-environment/commit/277af6c981271df62ed8c654c8a8de106b2c294d))
* **loop:** merge-when-green + hold:&lt;reason&gt; at the gate (ADR-0044 phase B) ([#267](https://github.com/jaetill/agentic-dev-environment/issues/267)) ([ee09ef6](https://github.com/jaetill/agentic-dev-environment/commit/ee09ef68a78ad57955d5a801ed1f81f2b9cb4853))
* **loop:** promoter owns nit-adjacency selection; implementer validates and executes (ADR-0029) ([#115](https://github.com/jaetill/agentic-dev-environment/issues/115)) ([a1245c3](https://github.com/jaetill/agentic-dev-environment/commit/a1245c3e81f829d5769c20a77b0f7c45b1ca3394))
* **loop:** route compositional self-changes through human formulation (ADR-0038) ([#176](https://github.com/jaetill/agentic-dev-environment/issues/176)) ([9983a57](https://github.com/jaetill/agentic-dev-environment/commit/9983a5785b2c281583df51c6f2908cb1717b2dba))
* **loop:** route dispatch through the promoter's event-dispatch (ADR-0030, platform phase 1) ([#125](https://github.com/jaetill/agentic-dev-environment/issues/125)) ([13afddf](https://github.com/jaetill/agentic-dev-environment/commit/13afddf7c7b805985709180e557afa33b797e0eb))
* **memory:** add Dreams API weekly memory curation workflow ([#359](https://github.com/jaetill/agentic-dev-environment/issues/359)) ([#381](https://github.com/jaetill/agentic-dev-environment/issues/381)) ([03dbb5a](https://github.com/jaetill/agentic-dev-environment/commit/03dbb5ad6b7ae68e38d77e95e08cab56adb577c4))
* **promoter:** close stale-citation findings via pre-LLM existence check ([#195](https://github.com/jaetill/agentic-dev-environment/issues/195)) ([#264](https://github.com/jaetill/agentic-dev-environment/issues/264)) ([a7cc80b](https://github.com/jaetill/agentic-dev-environment/commit/a7cc80bcc65cc603da29171f48f2a12eb5e2e440))
* **promoter:** disambiguate-or-close vague agent findings + agent-quality feedback loop (ADR-0031) ([23f75ab](https://github.com/jaetill/agentic-dev-environment/commit/23f75ab0bca29e9f581e48aeb1519a5be7f299cc))
* **self-change:** additive self-change auto-lane (ADR-0032) — agent-quality fixes auto-merge under a deterministic guard ([0daf537](https://github.com/jaetill/agentic-dev-environment/commit/0daf537766dc0334a70ad7154b38b6fe373c6b9a))
* **templates:** add claude-release-captain.yml to typescript-app and python-service templates ([#341](https://github.com/jaetill/agentic-dev-environment/issues/341)) ([4341bff](https://github.com/jaetill/agentic-dev-environment/commit/4341bff4110c93367419e64cccdb08da1fe02233)), closes [#307](https://github.com/jaetill/agentic-dev-environment/issues/307)
* **triage:** gate nit cleanup-sweep on cycles with real work (ADR-0028) ([#114](https://github.com/jaetill/agentic-dev-environment/issues/114)) ([c6873c3](https://github.com/jaetill/agentic-dev-environment/commit/c6873c356733ee87a52531b61f4fb3861b466b9c))
* **workflows:** fleet reusables for release (App-token) + dep-watch (writer/publisher) ([#284](https://github.com/jaetill/agentic-dev-environment/issues/284)) ([7e3ec29](https://github.com/jaetill/agentic-dev-environment/commit/7e3ec29f42f6d922b5cbf2841101b3b2ad3961ab))


### Bug Fixes

* **adr:** add Implementation tracking field and adr-format-check enforcement (Fix 2 of 4) ([#362](https://github.com/jaetill/agentic-dev-environment/issues/362)) ([760f78f](https://github.com/jaetill/agentic-dev-environment/commit/760f78feab0304933d94617dd54748e998d808b1))
* **adr:** restore required MADR sections + fix 0033 link — unblocks validate fleet-wide ([#253](https://github.com/jaetill/agentic-dev-environment/issues/253)) ([2c803a9](https://github.com/jaetill/agentic-dev-environment/commit/2c803a92fd1bbc54c4bf606167e425952a842ed5))
* **agents:** add probe-before-pin discipline to code/security reviewers ([#361](https://github.com/jaetill/agentic-dev-environment/issues/361)) ([c7447bd](https://github.com/jaetill/agentic-dev-environment/commit/c7447bd4baad704a8317c486ed9f8365b7ca7faa))
* **auto-merge:** add .status fallback for in-progress CheckRun states in BLOCKED diagnostic ([#443](https://github.com/jaetill/agentic-dev-environment/issues/443)) ([#458](https://github.com/jaetill/agentic-dev-environment/issues/458)) ([3765dfd](https://github.com/jaetill/agentic-dev-environment/commit/3765dfd609ae9ac455e92ea8587c49ab1b54b600)), closes [#440](https://github.com/jaetill/agentic-dev-environment/issues/440)
* **auto-merge:** explicitly verify security-review and code-review hard gates ([#407](https://github.com/jaetill/agentic-dev-environment/issues/407)) ([38306a8](https://github.com/jaetill/agentic-dev-environment/commit/38306a86c460dd7cfab1239b0507eaefc1ecd83a)), closes [#61](https://github.com/jaetill/agentic-dev-environment/issues/61)
* **auto-merge:** report true BLOCKED reason (review/codeowner gate vs failing check) ([#434](https://github.com/jaetill/agentic-dev-environment/issues/434)) ([6d25d40](https://github.com/jaetill/agentic-dev-environment/commit/6d25d4011a0c23a6e506c16f84f1a5ca10da8353))
* **branch-protection:** enforce_admins = true on CREATE path ([#70](https://github.com/jaetill/agentic-dev-environment/issues/70)) ([#100](https://github.com/jaetill/agentic-dev-environment/issues/100)) ([784b8f8](https://github.com/jaetill/agentic-dev-environment/commit/784b8f8552545a92c2385b7e121e138bd9cb31e6))
* **ci-health:** degrade safely to platform-repo-only scan when FLEET_TOKEN is empty ([#445](https://github.com/jaetill/agentic-dev-environment/issues/445)) ([85725ae](https://github.com/jaetill/agentic-dev-environment/commit/85725aea33bdc3fe89c4fb04ef18dc553b3ec5e0)), closes [#427](https://github.com/jaetill/agentic-dev-environment/issues/427)
* **ci:** add ADR cross-reference integrity check to validate-platform.sh ([#81](https://github.com/jaetill/agentic-dev-environment/issues/81)) ([#101](https://github.com/jaetill/agentic-dev-environment/issues/101)) ([c51483e](https://github.com/jaetill/agentic-dev-environment/commit/c51483e81477f393fceeec66fafccfd09ab4082f))
* **ci:** add job-level branch guard to release-captain reusable ([#453](https://github.com/jaetill/agentic-dev-environment/issues/453)) ([#457](https://github.com/jaetill/agentic-dev-environment/issues/457)) ([44ab6e7](https://github.com/jaetill/agentic-dev-environment/commit/44ab6e7aff641387c32b78cb910ea7838b702e01))
* **ci:** allow github-actions[bot] in pr-review so release PRs can pass ([#472](https://github.com/jaetill/agentic-dev-environment/issues/472)) ([ea31125](https://github.com/jaetill/agentic-dev-environment/commit/ea311258c850f63896d5227fe5e3b737cb53965a))
* **ci:** allow jaetill-ai-triage-team[bot] in pr-review allowed_bots ([#305](https://github.com/jaetill/agentic-dev-environment/issues/305)) ([b76bdb0](https://github.com/jaetill/agentic-dev-environment/commit/b76bdb0cf42382288a9567ecdfd78b4dc8ef3ae0))
* **ci:** anchor auto-merger author regex to exact App login forms ([#355](https://github.com/jaetill/agentic-dev-environment/issues/355)) ([#401](https://github.com/jaetill/agentic-dev-environment/issues/401)) ([bf301b7](https://github.com/jaetill/agentic-dev-environment/commit/bf301b791dc8a7f2b6b0df3c13473c00101c7542))
* **ci:** pin actions/create-github-app-token to SHA across all fleet workflows ([#352](https://github.com/jaetill/agentic-dev-environment/issues/352)) ([#389](https://github.com/jaetill/agentic-dev-environment/issues/389)) ([9355456](https://github.com/jaetill/agentic-dev-environment/commit/9355456dd61ff61958beb864e4aeec658e0ed6fb))
* **ci:** remove client_payload shell interpolation from event-dispatch ([#128](https://github.com/jaetill/agentic-dev-environment/issues/128), [#126](https://github.com/jaetill/agentic-dev-environment/issues/126)) ([#260](https://github.com/jaetill/agentic-dev-environment/issues/260)) ([feb562d](https://github.com/jaetill/agentic-dev-environment/commit/feb562d3cf27c8a99e1e3af266aa751bce9b72bd))
* **ci:** repair YAML parse errors in dreams-curation + cockpit-export ([#460](https://github.com/jaetill/agentic-dev-environment/issues/460)) ([85091c2](https://github.com/jaetill/agentic-dev-environment/commit/85091c28dfe467717687c659001655b6b00ef81b))
* **ci:** required test checks pass (not skip) on no-app repos ([#105](https://github.com/jaetill/agentic-dev-environment/issues/105)) ([578780f](https://github.com/jaetill/agentic-dev-environment/commit/578780f28062e43ba80f25244a535c51b76c546c))
* **ci:** scope release-captain template secrets per ADR-0048 (corrects [#341](https://github.com/jaetill/agentic-dev-environment/issues/341)) ([#455](https://github.com/jaetill/agentic-dev-environment/issues/455)) ([1f20401](https://github.com/jaetill/agentic-dev-environment/commit/1f20401c1f8b1badfc4c1e4ac1b42bc313131405))
* **ci:** scope reusable secrets explicitly (ADR-0048) — platform canary ([#447](https://github.com/jaetill/agentic-dev-environment/issues/447)) ([e281c39](https://github.com/jaetill/agentic-dev-environment/commit/e281c3935cb6cc08e30e299c83ede4a47005f3df))
* **ci:** SHA-pin anthropics/claude-code-action in 9 high-privilege usages ([#400](https://github.com/jaetill/agentic-dev-environment/issues/400)) ([#402](https://github.com/jaetill/agentic-dev-environment/issues/402)) ([b7a4476](https://github.com/jaetill/agentic-dev-environment/commit/b7a4476f91635e777e02d580170ac6d5f7ce6b6d))
* **ci:** SHA-pin anthropics/claude-code-action in iac-drift-detect.yml ([#404](https://github.com/jaetill/agentic-dev-environment/issues/404)) ([#411](https://github.com/jaetill/agentic-dev-environment/issues/411)) ([52a9c23](https://github.com/jaetill/agentic-dev-environment/commit/52a9c233ef6607b1816a2f354ac2625a9217e4d3))
* **cockpit:** make throughput panels rolling, not date-fixed snapshots ([#328](https://github.com/jaetill/agentic-dev-environment/issues/328)) ([952d17c](https://github.com/jaetill/agentic-dev-environment/commit/952d17cd5714a3a9e856688b14b679b99a5c1a8f))
* **cockpit:** reframe "Issue flow by project" → "Outstanding issues by state, per project" + drop Unaccounted ([#373](https://github.com/jaetill/agentic-dev-environment/issues/373)) ([6a5e575](https://github.com/jaetill/agentic-dev-environment/commit/6a5e57535976b97b51b1f4e2e4f57c6707faedfe))
* **cockpit:** relabel triage-job "skipped" as "outside window" (gray, not red) ([#329](https://github.com/jaetill/agentic-dev-environment/issues/329)) ([87677a3](https://github.com/jaetill/agentic-dev-environment/commit/87677a38c8a9b78f61d476f1ef810d3747c06bbf))
* **cockpit:** remove broken Platform activity (7d) panel — redundant with throughput bars ([#372](https://github.com/jaetill/agentic-dev-environment/issues/372)) ([5aea815](https://github.com/jaetill/agentic-dev-environment/commit/5aea815822634d49eb668e5be6cd182e1799ae92))
* **cockpit:** restore waiting-label exclusions in queue filter ([#310](https://github.com/jaetill/agentic-dev-environment/issues/310)) ([#339](https://github.com/jaetill/agentic-dev-environment/issues/339)) ([d87c4a2](https://github.com/jaetill/agentic-dev-environment/commit/d87c4a2008f64c36ad71e81382ab0e481c58f6c4))
* **cockpit:** throughput query returned 0 — remove space-after-colon in GitHub search qualifiers ([#298](https://github.com/jaetill/agentic-dev-environment/issues/298)) ([49ab07d](https://github.com/jaetill/agentic-dev-environment/commit/49ab07dabf2a18285e1b756a4d69f1374743f27a))
* **diagram:** correct QUEUE ownership prose to match diagram placement ([#169](https://github.com/jaetill/agentic-dev-environment/issues/169)) ([#456](https://github.com/jaetill/agentic-dev-environment/issues/456)) ([d97f71c](https://github.com/jaetill/agentic-dev-environment/commit/d97f71cf060e9284030b398d85de96ec87e4d2cb))
* **docs:** correct Sentry-bug auto-pickup to match ADR-0030 promoter model ([#150](https://github.com/jaetill/agentic-dev-environment/issues/150)) ([#153](https://github.com/jaetill/agentic-dev-environment/issues/153)) ([a761666](https://github.com/jaetill/agentic-dev-environment/commit/a76166631b4c203f9b6c84c8e9767a94782af369))
* **docs:** create terminology glossary and correct stale CI-check references ([#459](https://github.com/jaetill/agentic-dev-environment/issues/459)) ([b9c74e2](https://github.com/jaetill/agentic-dev-environment/commit/b9c74e2bd54e3ac62ae946aa2736cb2973f3cfec))
* **docs:** demote planned-file reference to code span (unblocks validate-platform fleet-wide) ([#245](https://github.com/jaetill/agentic-dev-environment/issues/245)) ([c9cc1f0](https://github.com/jaetill/agentic-dev-environment/commit/c9cc1f0ee467a6c4f4fee5b54d6c47208bf2632b))
* **dreams-curate:** guard against path traversal in Dreams output write ([#382](https://github.com/jaetill/agentic-dev-environment/issues/382)) ([#398](https://github.com/jaetill/agentic-dev-environment/issues/398)) ([21c8ec5](https://github.com/jaetill/agentic-dev-environment/commit/21c8ec539f44ae4579b2ad5c8779c9ab1fb3721c))
* **event-dispatch:** throttle on active implementer runs, not open PRs (ADR-0030) ([#133](https://github.com/jaetill/agentic-dev-environment/issues/133)) ([6153bcb](https://github.com/jaetill/agentic-dev-environment/commit/6153bcbd82329e687c9e70b356dc243338994fbc))
* **firewall:** add code-reviewer to GATE_MACHINERY in self-change guard ([#462](https://github.com/jaetill/agentic-dev-environment/issues/462)) ([1b3d3ab](https://github.com/jaetill/agentic-dev-environment/commit/1b3d3ab7aaa72f973c979be5a2eefd45db60c62a))
* **firewall:** add implementer to GATE_MACHINERY in self-change guard (ADR-0047) ([#431](https://github.com/jaetill/agentic-dev-environment/issues/431)) ([8155fd2](https://github.com/jaetill/agentic-dev-environment/commit/8155fd2d7b8061e2c4f2b0cbb5e55a6d9df5d9a8)), closes [#416](https://github.com/jaetill/agentic-dev-environment/issues/416)
* **firewall:** gate merge-time holds on capability delta, not structure (ADR-0047) ([#413](https://github.com/jaetill/agentic-dev-environment/issues/413)) ([2da2ab2](https://github.com/jaetill/agentic-dev-environment/commit/2da2ab255bd16f44b7be3482bf6aec0c4c8e2036))
* **guard:** narrow M2 check — remove exit N arm from safety-pragma pattern ([#444](https://github.com/jaetill/agentic-dev-environment/issues/444)) ([e9411ba](https://github.com/jaetill/agentic-dev-environment/commit/e9411ba8d3c166ad3e30cbd2a3d41467ff900a9b)), closes [#428](https://github.com/jaetill/agentic-dev-environment/issues/428)
* **hooks:** sanitize wip-inventory open-PR query to prevent prompt injection ([#229](https://github.com/jaetill/agentic-dev-environment/issues/229)) ([#256](https://github.com/jaetill/agentic-dev-environment/issues/256)) ([57573ed](https://github.com/jaetill/agentic-dev-environment/commit/57573ed19fd333c31e73c2f3447271ec9a63c360))
* **hooks:** set executable bit on wip-inventory.sh ([#163](https://github.com/jaetill/agentic-dev-environment/issues/163)) ([#301](https://github.com/jaetill/agentic-dev-environment/issues/301)) ([8efb27d](https://github.com/jaetill/agentic-dev-environment/commit/8efb27dd17fee40f4d23119de1d9880b6607cb17))
* **iac-guard:** set -e killed the extra-tf-env loop on valid lines ([#279](https://github.com/jaetill/agentic-dev-environment/issues/279)) ([f217615](https://github.com/jaetill/agentic-dev-environment/commit/f217615e0d680d78a25824c902577a7516481dff))
* **iam-github-oidc:** trust both ref-form and environment-form OIDC subs (ADR-0043 gated deploys) ([#213](https://github.com/jaetill/agentic-dev-environment/issues/213)) ([21e85c7](https://github.com/jaetill/agentic-dev-environment/commit/21e85c76f0c5463ab48ffa59d6bfe5b15b46a335))
* **implementer:** add workflows:write scoped to manual-dispatch job only ([#322](https://github.com/jaetill/agentic-dev-environment/issues/322)) ([c015181](https://github.com/jaetill/agentic-dev-environment/commit/c015181219a85e05a67e06b0074cd311f655b0b0))
* **implementer:** context-branch ADR-stop for project-repo vs platform-repo ([#178](https://github.com/jaetill/agentic-dev-environment/issues/178)) ([#303](https://github.com/jaetill/agentic-dev-environment/issues/303)) ([d974f30](https://github.com/jaetill/agentic-dev-environment/commit/d974f3015601063fa4a33e2f280c379558558d53))
* **implementer:** correct SHA for actions/create-github-app-token pin ([#356](https://github.com/jaetill/agentic-dev-environment/issues/356)) ([9bcd52f](https://github.com/jaetill/agentic-dev-environment/commit/9bcd52fa2da16ffa1a040c81a53cbd0827a2ce4a))
* **implementer:** pass IMPLEMENTER_PAT to claude-code-action as github_token ([#331](https://github.com/jaetill/agentic-dev-environment/issues/331)) ([5645be9](https://github.com/jaetill/agentic-dev-environment/commit/5645be9fa34fdffdda1508db2fe6f0b7587bb0c3))
* **implementer:** remove invalid workflows:write permission (closes [#327](https://github.com/jaetill/agentic-dev-environment/issues/327)) ([#330](https://github.com/jaetill/agentic-dev-environment/issues/330)) ([1bb8d8c](https://github.com/jaetill/agentic-dev-environment/commit/1bb8d8ce61a103be8a111d94b328b46e302dbcf9))
* **implementer:** repair stale claude[bot] PR-author gate in Mode B fix-iteration ([#461](https://github.com/jaetill/agentic-dev-environment/issues/461)) ([901cce4](https://github.com/jaetill/agentic-dev-environment/commit/901cce4f22246ee155efffda201aa47f49331262))
* **intake-steward:** correct frontmatter description to reflect Duty 4b approved exception ([#377](https://github.com/jaetill/agentic-dev-environment/issues/377)) ([#395](https://github.com/jaetill/agentic-dev-environment/issues/395)) ([7c9fa61](https://github.com/jaetill/agentic-dev-environment/commit/7c9fa616b1238f6d8575c5aa2a5a450d1f0d9de0))
* **intake-steward:** post notice comment on block 4b auto-approval ([#375](https://github.com/jaetill/agentic-dev-environment/issues/375)) ([#392](https://github.com/jaetill/agentic-dev-environment/issues/392)) ([3135956](https://github.com/jaetill/agentic-dev-environment/commit/313595697aca70d0e9e3784a48f1584eec603cf7))
* **intake-steward:** prevent contradictory approved+needs-formulation labels ([#376](https://github.com/jaetill/agentic-dev-environment/issues/376)) ([#406](https://github.com/jaetill/agentic-dev-environment/issues/406)) ([51fe54f](https://github.com/jaetill/agentic-dev-environment/commit/51fe54f5a66ca950a4ed589b96bd020b5aa3c133))
* **intake-steward:** recognize verification tasks; narrow trust expansion for maintainer auto-approval ([#374](https://github.com/jaetill/agentic-dev-environment/issues/374)) ([a8965ef](https://github.com/jaetill/agentic-dev-environment/commit/a8965ef05602b77afb4cc45ddad71b228e0506d4))
* **loop:** App-bot PR creation + defensive auto-merger filter (closes [#58](https://github.com/jaetill/agentic-dev-environment/issues/58); implements ADR-0041) ([#351](https://github.com/jaetill/agentic-dev-environment/issues/351)) ([23dc7b1](https://github.com/jaetill/agentic-dev-environment/commit/23dc7b189ca35cee022464c43829c91438202f0a))
* **loop:** auto-merge decides green-ness from mergeStateStatus, not all-buckets ([#273](https://github.com/jaetill/agentic-dev-environment/issues/273)) ([#274](https://github.com/jaetill/agentic-dev-environment/issues/274)) ([d32e646](https://github.com/jaetill/agentic-dev-environment/commit/d32e6465323bac8bc079bf3f4059d2a0e8b38ac1))
* **ops-cockpit:** add Infinity datasource step to PAT rotation runbook ([#160](https://github.com/jaetill/agentic-dev-environment/issues/160)) ([#173](https://github.com/jaetill/agentic-dev-environment/issues/173)) ([b78afa0](https://github.com/jaetill/agentic-dev-environment/commit/b78afa040fca0358eedac19433df2d60820cb32e))
* **ops-cockpit:** add waiting-label exclusions to Promotion queue queries ([#220](https://github.com/jaetill/agentic-dev-environment/issues/220)) ([#262](https://github.com/jaetill/agentic-dev-environment/issues/262)) ([ed80cf6](https://github.com/jaetill/agentic-dev-environment/commit/ed80cf649d217a66cde808f0f4cc47e60e523965))
* **ops-cockpit:** document required Infinity datasource GitHub auth ([#158](https://github.com/jaetill/agentic-dev-environment/issues/158)) ([#159](https://github.com/jaetill/agentic-dev-environment/issues/159)) ([5c6f81d](https://github.com/jaetill/agentic-dev-environment/commit/5c6f81dae87d36a26fef8fc3043aa17f9fbf6ae5))
* **ops-cockpit:** re-add Waiting-on-Jason exclusions to queue filter fleet-wide ([#296](https://github.com/jaetill/agentic-dev-environment/issues/296)) ([#304](https://github.com/jaetill/agentic-dev-environment/issues/304)) ([3958d50](https://github.com/jaetill/agentic-dev-environment/commit/3958d50453e806075685f330a840d4bd7c1912da))
* **orchestration:** shift triage-scan cron bands to absorb GitHub drift ([#99](https://github.com/jaetill/agentic-dev-environment/issues/99)) ([5d03af0](https://github.com/jaetill/agentic-dev-environment/commit/5d03af05a715a4188c302873b4a97c38bb3192f3))
* **pr-review:** audit + narrow the over-broad ADR-gate detectors (api-contract, security-relevant, schema) ([#299](https://github.com/jaetill/agentic-dev-environment/issues/299)) ([623fe25](https://github.com/jaetill/agentic-dev-environment/commit/623fe250d5d781f8fd9e34615d49e14f66ac367f))
* **promoter:** close the fleet-throttle loophole — windowed promoter now shares the in-flight ceiling (ADR-0030) ([98f7e31](https://github.com/jaetill/agentic-dev-environment/commit/98f7e31c1d273cb18a202063217184f40b291129))
* **release:** remove broken release-captain job from reusable ([#306](https://github.com/jaetill/agentic-dev-environment/issues/306)) ([18e7c1f](https://github.com/jaetill/agentic-dev-environment/commit/18e7c1fd116ee5d5103e8aad70e9a1e76043553c))
* **runbook:** replace hardcoded meal-planner with &lt;affected-repo&gt; placeholder ([#254](https://github.com/jaetill/agentic-dev-environment/issues/254)) ([#261](https://github.com/jaetill/agentic-dev-environment/issues/261)) ([dfaf45e](https://github.com/jaetill/agentic-dev-environment/commit/dfaf45e6516dbed22a75b01820be4fe3f47478e0))
* **runbook:** use --state open for auto-merge bot-author verification ([#144](https://github.com/jaetill/agentic-dev-environment/issues/144)) ([#146](https://github.com/jaetill/agentic-dev-environment/issues/146)) ([cd3ac16](https://github.com/jaetill/agentic-dev-environment/commit/cd3ac16f1af547768338af70965f25603e69ca3d))
* **scripts:** add compositional-path guard + scripts/ prefix to self-change guard ([#194](https://github.com/jaetill/agentic-dev-environment/issues/194)) ([#255](https://github.com/jaetill/agentic-dev-environment/issues/255)) ([2cc4e97](https://github.com/jaetill/agentic-dev-environment/commit/2cc4e97ab51fbb28e90a0cc5b84ced3df0859c33))
* **scripts:** add errexit to dreams-curate.sh so curl failures abort the run ([#385](https://github.com/jaetill/agentic-dev-environment/issues/385)) ([#396](https://github.com/jaetill/agentic-dev-environment/issues/396)) ([9d51946](https://github.com/jaetill/agentic-dev-environment/commit/9d5194669c5ff54af99e180b93f337d759ec6f5d))
* **scripts:** update USAGE block to reflect $Apply=true default ([#85](https://github.com/jaetill/agentic-dev-environment/issues/85)) ([#151](https://github.com/jaetill/agentic-dev-environment/issues/151)) ([17b3e9d](https://github.com/jaetill/agentic-dev-environment/commit/17b3e9d5f884cee7ba8d04e1f535e23bf9f9c382))
* **security:** owner-guard the platform repo's opened auto-pickup ([#107](https://github.com/jaetill/agentic-dev-environment/issues/107)) ([cebd23e](https://github.com/jaetill/agentic-dev-environment/commit/cebd23ee2dad03d952b8121d89870771d0cc8e70))
* **security:** retain enforce_admins+required_signatures as independent controls ([#103](https://github.com/jaetill/agentic-dev-environment/issues/103)) ([db66b1e](https://github.com/jaetill/agentic-dev-environment/commit/db66b1ea4a244aa81294d46a95a1543352e7d3e5)), closes [#76](https://github.com/jaetill/agentic-dev-environment/issues/76)
* **security:** SHA-pin anthropics/claude-code-action in all implementer jobs ([#399](https://github.com/jaetill/agentic-dev-environment/issues/399)) ([92071cc](https://github.com/jaetill/agentic-dev-environment/commit/92071ccae0217e09414639136e2d322f7be1a725)), closes [#379](https://github.com/jaetill/agentic-dev-environment/issues/379)
* **self-change:** name the self-change marker label explicitly as compositional-self-change ([#177](https://github.com/jaetill/agentic-dev-environment/issues/177)) ([#302](https://github.com/jaetill/agentic-dev-environment/issues/302)) ([b823c37](https://github.com/jaetill/agentic-dev-environment/commit/b823c3795ffa734b87003f15e2c719a930ee5b82))
* **spec:** update stale scope cap in §8 ticket table to current ADR-0026 values ([#172](https://github.com/jaetill/agentic-dev-environment/issues/172)) ([1015346](https://github.com/jaetill/agentic-dev-environment/commit/1015346996bf0086a76f64128e85a2080e5ea702)), closes [#166](https://github.com/jaetill/agentic-dev-environment/issues/166)
* **stale-citation-check:** handle line-range annotations and fix punctuation strip ([#386](https://github.com/jaetill/agentic-dev-environment/issues/386)) ([#397](https://github.com/jaetill/agentic-dev-environment/issues/397)) ([947596f](https://github.com/jaetill/agentic-dev-environment/commit/947596f00c8e6686e0cf08fdc9cb99cd6986ca45))
* the jobs always run; real steps are step-gated on node==true, no-app repos pass by contract via a first step. App repos are unchanged. Documented in ADR-0024. ([578780f](https://github.com/jaetill/agentic-dev-environment/commit/578780f28062e43ba80f25244a535c51b76c546c))
* **triage-bot:** add bundle_issues + ADR-0029 adjacency bundle to promoter dispatch spec ([#272](https://github.com/jaetill/agentic-dev-environment/issues/272)) ([78d09aa](https://github.com/jaetill/agentic-dev-environment/commit/78d09aa873f4fc2572d8e7563a0cd639f25a9d90)), closes [#37](https://github.com/jaetill/agentic-dev-environment/issues/37)
* **triage-scan:** derive is_platform_repo from \$GITHUB_REPOSITORY ([#441](https://github.com/jaetill/agentic-dev-environment/issues/441)) ([bffe38a](https://github.com/jaetill/agentic-dev-environment/commit/bffe38a88da62237b85435a3b8cb2a05b89307fb)), closes [#429](https://github.com/jaetill/agentic-dev-environment/issues/429)
* **triage-scan:** loud-on-empty warning when auto-merger sweep matches 0 PRs fleet-wide ([#360](https://github.com/jaetill/agentic-dev-environment/issues/360)) ([92e77b9](https://github.com/jaetill/agentic-dev-environment/commit/92e77b917bebb7bc274c219b410e40d5611d42fd))
* **triage-scan:** re-introduce compositional-self-change label as fallback hold ([#425](https://github.com/jaetill/agentic-dev-environment/issues/425)) ([#464](https://github.com/jaetill/agentic-dev-environment/issues/464)) ([afa9bd7](https://github.com/jaetill/agentic-dev-environment/commit/afa9bd7b65350ab11c4e0a79bbbe226523a6dfd9))
* **triage:** gate the LLM fleet-scan to schedule + workflow_dispatch — stop it firing (and failing) on bot-filed issue events; event-dispatch handles those (ADR-0030) ([b3332eb](https://github.com/jaetill/agentic-dev-environment/commit/b3332ebbf22c80988779afc1d39dfa3b42c41b60))
* **urgent-poll:** verify watched label was applied by a trusted source ([#138](https://github.com/jaetill/agentic-dev-environment/issues/138)) ([#292](https://github.com/jaetill/agentic-dev-environment/issues/292)) ([06337e1](https://github.com/jaetill/agentic-dev-environment/commit/06337e190ad97c80c18800d0b0190302266fa024))

## 0.1.0 (2026-05-26)


### Features

* **actions:** add install-node-deps composite action ([a6ac53f](https://github.com/jaetill/agentic-dev-environment/commit/a6ac53fc76d95241af5d78d41633fcc621a7e540))
* **agents:** finding lifecycle - calibration, deferral, Sentry pickup ([91ab79b](https://github.com/jaetill/agentic-dev-environment/commit/91ab79bc490fb47ecfbe58f35db7c1b3f6c6aadf))
* **ci:** auto-merge job for routine implementer fix PRs (ADR-0021) ([#56](https://github.com/jaetill/agentic-dev-environment/issues/56)) ([41dc8d7](https://github.com/jaetill/agentic-dev-environment/commit/41dc8d789d7f7d949745e339dc486799132caca3))
* **ci:** platform repo runs claude-pr-review on its own PRs (ADR-0019) ([#31](https://github.com/jaetill/agentic-dev-environment/issues/31)) ([18238af](https://github.com/jaetill/agentic-dev-environment/commit/18238af09f1861c645f01d21efa7a37e250103a6))
* **ci:** reconcile claude-pr-review reusable to current 9-job version (ADR-0018) ([#23](https://github.com/jaetill/agentic-dev-environment/issues/23)) ([04f8ed6](https://github.com/jaetill/agentic-dev-environment/commit/04f8ed601da9a628dd813f480c15c2cb621f3aaf))
* **governance:** add CODEOWNERS for workspace self-adoption ([ad6a172](https://github.com/jaetill/agentic-dev-environment/commit/ad6a172dc1c4e97cba5e9de7dc3fab279eda534b))
* initial commit of agentic dev environment platform ([ae9231c](https://github.com/jaetill/agentic-dev-environment/commit/ae9231c96ea20bdc38c120971cc9d8b00dc32382))
* **orchestration:** auto-pick-up human-filed issues + loop runbook ([#26](https://github.com/jaetill/agentic-dev-environment/issues/26)) ([ffa0284](https://github.com/jaetill/agentic-dev-environment/commit/ffa0284720defc88dab90ce7ad6bdcea374c442d))
* **orchestration:** Phase B - triage scheduling, work routing, feature plan-gate ([#17](https://github.com/jaetill/agentic-dev-environment/issues/17)) ([39b5a65](https://github.com/jaetill/agentic-dev-environment/commit/39b5a65fc0f3434e82e0879e765f22cd7c6118c0))
* **orchestration:** run the autonomous loop fleet-wide (ADR-0020) ([#33](https://github.com/jaetill/agentic-dev-environment/issues/33)) ([0a49a10](https://github.com/jaetill/agentic-dev-environment/commit/0a49a10d43c63e869b480798aadd331790a7363e))
* **orchestration:** two daily triage windows — 01:00-04:00 + 09:00-12:00 ([#25](https://github.com/jaetill/agentic-dev-environment/issues/25)) ([f361167](https://github.com/jaetill/agentic-dev-environment/commit/f361167b464ee562519c9d384b50db9d0ced66a9))
* **orchestration:** wire ADR-0023's origin-based autonomy boundary ([#79](https://github.com/jaetill/agentic-dev-environment/issues/79)) ([d4a2711](https://github.com/jaetill/agentic-dev-environment/commit/d4a27119248d5e3c893c1f4ecf9e38f274553269))
* **orchestration:** wire the self-modification + feedback loop (ADR-0019) ([#30](https://github.com/jaetill/agentic-dev-environment/issues/30)) ([feebc1a](https://github.com/jaetill/agentic-dev-environment/commit/feebc1a2410173551f8e3f541700db5172f8daa1))
* **platform:** ADR-0017 async orchestration + CODEOWNERS ([#16](https://github.com/jaetill/agentic-dev-environment/issues/16)) ([ab14e16](https://github.com/jaetill/agentic-dev-environment/commit/ab14e160c79445433941c11ba877f162aa8e6842))


### Bug Fixes

* **ci:** add workflow_call trigger to test-modules-plan.yml ([#4](https://github.com/jaetill/agentic-dev-environment/issues/4)) ([0a34d96](https://github.com/jaetill/agentic-dev-environment/commit/0a34d969cfef6787668ae83f40a7588e5b61c219))
* **ci:** ci-health watcher auto-closes its issue on recovery ([#21](https://github.com/jaetill/agentic-dev-environment/issues/21)) ([6bd65a9](https://github.com/jaetill/agentic-dev-environment/commit/6bd65a98dd68910782e181a990eedee905207495))
* **ci:** claude-code-action runs on non-Node repos + add CI-health watcher ([#19](https://github.com/jaetill/agentic-dev-environment/issues/19)) ([4298feb](https://github.com/jaetill/agentic-dev-environment/commit/4298feb0603087de6ecd504d6570ef5147ce0687))
* **ci:** doc-keeper runs in reviewer-mode ([#28](https://github.com/jaetill/agentic-dev-environment/issues/28)) ([f9f69fc](https://github.com/jaetill/agentic-dev-environment/commit/f9f69fcf8404ee466f3d4c072278b19e63389ad4))
* **ci:** guard npm ci --prefix lambda in the review reusable ([#47](https://github.com/jaetill/agentic-dev-environment/issues/47)) ([d41bcd6](https://github.com/jaetill/agentic-dev-environment/commit/d41bcd690aadaa43fa7075f1579ce46a56773650))
* **ci:** hoist NB comment out of if-block scalar (workflow was unparseable) ([#3](https://github.com/jaetill/agentic-dev-environment/issues/3)) ([becc0b8](https://github.com/jaetill/agentic-dev-environment/commit/becc0b8ba41be5f4cf5a9c458ad01af8b9b0f2b7))
* **ci:** stop running broken tofu tests on every main push ([#6](https://github.com/jaetill/agentic-dev-environment/issues/6)) ([d044ed7](https://github.com/jaetill/agentic-dev-environment/commit/d044ed718eaa7e328aeee0de9a77cb93dfebb71b))
* **hooks:** set executable bit on all .sh files ([#11](https://github.com/jaetill/agentic-dev-environment/issues/11)) ([a0c801b](https://github.com/jaetill/agentic-dev-environment/commit/a0c801b977061b81b26d88656f68422d3e7a4f45))
* **iac:** repair tofu test fixtures + re-enable push trigger ([#8](https://github.com/jaetill/agentic-dev-environment/issues/8)) ([72947ea](https://github.com/jaetill/agentic-dev-environment/commit/72947eae11e02bf9910c88d22db83c08e67124bc))
* **implementer:** allow fleet-App dispatch; drop API-key fallback ([#45](https://github.com/jaetill/agentic-dev-environment/issues/45)) ([1c0a2fd](https://github.com/jaetill/agentic-dev-environment/commit/1c0a2fd3a55b03ae6f21018c00b7ca699bf8bb0e))
* **orchestration:** add id-token write permission to triage-scan ([#18](https://github.com/jaetill/agentic-dev-environment/issues/18)) ([da9add5](https://github.com/jaetill/agentic-dev-environment/commit/da9add5786609ab5fff984afdb82337eded269be))
* **template:** remove placeholder markdown links from ADR template ([#7](https://github.com/jaetill/agentic-dev-environment/issues/7)) ([3a556e3](https://github.com/jaetill/agentic-dev-environment/commit/3a556e3a4dd58b8505c64abb3fdc13ddaed89681))


### Miscellaneous Chores

* release 0.1.0 ([#14](https://github.com/jaetill/agentic-dev-environment/issues/14)) ([8dbb9f8](https://github.com/jaetill/agentic-dev-environment/commit/8dbb9f80724ec81427cc16e2edc8a68dde9ccd9b))
