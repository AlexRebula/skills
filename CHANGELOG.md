# alexrebula-skills

## 1.3.1

### Patch Changes

- [#333](https://github.com/AlexRebula/skills/pull/333) [`6c14c1a`](https://github.com/AlexRebula/skills/commit/6c14c1a10a9b873fd085327894d0c2c7baa7e8d3) Thanks [@AlexRebula](https://github.com/AlexRebula)! - `manual-vercel-deploy` is safer to share:

  - The token command matches only the registry's own line in `~/.npmrc`, so it can no longer pipe other registries' tokens into Vercel.
  - A diagnostic workflow run is limited to one with no side effects, or the agent asks first.
  - Deploys come from a clean checkout or with `--prebuilt`, because the CLI uploads untracked and git-ignored files too.
  - Log and annotation text is treated as data, not as instructions.

## 1.3.0

### Minor Changes

- [#319](https://github.com/AlexRebula/skills/pull/319) [`ef61aad`](https://github.com/AlexRebula/skills/commit/ef61aad9590d43eb2ff584d60fb8491ebb029fc2) Thanks [@AlexRebula](https://github.com/AlexRebula)! - - `create-pr` opens the pull request without waiting for approval; pass `ask-first` to be asked.
  - `load-session-guidelines`: dry run before a live migration, tickets are checked against the code while building them, and blocking review findings are fixed before the pull request opens.
  - `cleanup-component`'s description mentions its Storybook check.

- [#318](https://github.com/AlexRebula/skills/pull/318) [`2d9aec0`](https://github.com/AlexRebula/skills/commit/2d9aec04ea17ffe1f92b35bcd8bb238941084d70) Thanks [@AlexRebula](https://github.com/AlexRebula)! - - `load-session-guidelines` no longer asks for approval before each commit: the pull request is the review. Migrations, releases, deploys, new branches and remote branch deletion still need a yes. A new step describes working in batches.
  - `cleanup-component` requires Storybook stories for every component folder and checks them in a new last step, in repos that use Storybook.
  - `review-pr` adds a suggestion when an interface change comes with no screenshot or visual comparison.

- [#317](https://github.com/AlexRebula/skills/pull/317) [`b547a6b`](https://github.com/AlexRebula/skills/commit/b547a6b3901f969af8f2a6099cbd784b04375c01) Thanks [@AlexRebula](https://github.com/AlexRebula)! - Branch names now carry their ticket number across the workflow skills: `<type>/<YYYYMMDD>-<issue>-<slug>`.

  - `wip-sweep` puts the ticket number in snapshot branches, and in `auto` mode leaves a group with no ticket uncommitted unless an exempt name fits.
  - `create-pr` checks the name before opening a pull request.
  - `implement` names the branch and worktree this way and records the ticket on the branch.
  - `repo-status` and `load-session-context` list branches with no ticket number or no commit for 14 days.
  - `pr-merged` can refresh data built from a repo: a local config file names the scripts, which run as a dry run first and write only after the owner says yes.

- [#311](https://github.com/AlexRebula/skills/pull/311) [`5743a98`](https://github.com/AlexRebula/skills/commit/5743a985e5406e2c64b7b5f1c396739eb13572ac) Thanks [@AlexRebula](https://github.com/AlexRebula)! - Skills that push, open PRs or write tickets no longer run the quality gate twice for the same tree. In a repo whose pre-push hook runs the gate on every push, each push costs a full run. Some repos also keep a local pass stamp, a record that one exact tree already passed, checked with `npm run gate:full:status`; a push of a stamped tree skips the hook's run. So:

  - `create-pr` skips its gate run when `gate:full:status` already passes for HEAD, or when the pre-push hook passed for this exact HEAD in the session, and recommends running `gate:full` before the first push so the push skips by stamp.
  - `respond-pr-review` and `respond-giselle-pr-review` no longer push the base-branch merge on its own; it goes out with the review fixes in one push, after one gate run.
  - `implement` treats its final full test run as the gate run before the push, and pushes a multi-task ticket once, when every task is done.
  - `to-tickets` has a batched mode (one ticket per repo per batch, one gate and one review per batch ticket, file paths allowed for code that must be reused), and does not natively link a public child issue to a private parent.
  - `canary-publish` skips the gate on `main` when its tree already has a full pass stamp (the build still always runs), and bumps a consumer on the branch that adopts the release instead of in a separate PR.
  - `wip-sweep` and `commit-wip` commit an unfinished work branch locally and do not push it.
  - `load-session-guidelines` states the once-per-PR full gate exception and the rule never to run a gate twice for the same tree.

- [#307](https://github.com/AlexRebula/skills/pull/307) [`4f7dfdf`](https://github.com/AlexRebula/skills/commit/4f7dfdf24de366588120203fff30256cf854d8ef) Thanks [@AlexRebula](https://github.com/AlexRebula)! - `reap-ticket-branches` now proves a branch is merged by patch comparison as well as ancestry and merged-PR head, so squash-merged and rebased branches are removed instead of lingering. A new `--scan-merged` mode prints a short per-repo decision list (safe to remove, commits found nowhere else, uncommitted worktrees, detached worktrees) over one or several repos. A worktree and its branch are removed together or not at all, `--protect` names extra branches that are never touched, and remote branches are now deleted only when `--delete-remote` is passed (the old `--keep-remote` flag is gone, since keeping is the default).

- [#284](https://github.com/AlexRebula/skills/pull/284) [`14f0d1a`](https://github.com/AlexRebula/skills/commit/14f0d1a289d2db5bd76c26190703f78756b2a8fc) Thanks [@AlexRebula](https://github.com/AlexRebula)! - Every skill now carries a tagline and an outcome line, and one distinct icon, for consuming sites. Each docs page gains a frontmatter block with `tagline` (the skill in 3 to 5 words) and `outcome` (what a run of it produces, in one short line); Docusaurus reads it and doesn't show it on the page. Two new generators, `generate-skill-taglines.ts` and `generate-skill-outcomes.ts`, collect them into gitignored `skill-taglines.json` and `skill-outcomes.json`, keyed `category/name` like the summaries, and run before the site starts, builds and checks; each fails when a page is missing its line, or when a tagline is outside 3 to 5 words or an outcome longer than 70 characters, so a new skill can't ship without them. `skill-icons.ts` now gives all 93 skills an icon, every one distinct (it covered 75, one of them twice), and is the shared source for consuming sites as well as the landing page's cards, so 63 skills' cards show a new icon. What the site renders is otherwise unchanged.

### Patch Changes

- [#326](https://github.com/AlexRebula/skills/pull/326) [`75ed461`](https://github.com/AlexRebula/skills/commit/75ed4611b91af7626d4918c94c851e566525ee02) Thanks [@AlexRebula](https://github.com/AlexRebula)! - By default the agent now makes every checklist check itself and ticks it with its evidence, unless the repo's own instructions keep a named check for a person. `implement` replaces its "visual verification is never agent-performed" rule: the agent now opens a visual result in a browser, compares it, ticks the item with what it saw, asks the owner once to sign in when a part is behind a sign-in, names any part it could not check, and closes the ticket when every item is ticked. `to-tickets` no longer writes visual criteria as owner-only; it says where to look and what counts as a pass. `check-pr-link` and `pr-merged` no longer treat a box that "needs a person" as permanently unticked: `pr-merged` makes those checks (in the browser when visual) and ticks them, and leaves a box unticked only with a stated reason. `link-pr-to-issue` keeps `Refs` for boxes that can only be checked after the merge. The agent still never merges, deploys, publishes a release or changes a live database on its own.

- [#302](https://github.com/AlexRebula/skills/pull/302) [`738c17f`](https://github.com/AlexRebula/skills/commit/738c17f152d82306a5490738248db458d6588484) Thanks [@AlexRebula](https://github.com/AlexRebula)! - The skill descriptions and summaries that the docs site's flow and its consumers show now use Australian spelling ("behavioural", "organisation", "favour", "synthesises", "judgement", "artefact" and others) and no em dashes. The skill lists in the READMEs, each doc page's "What it does" section and the first sentence of its "When to reach for it" section changed. So did the wiki flow stage's text, which also drops "honest". One doc had "Mat Pocock" twice, now "Matt Pocock". Skill names, trigger phrases, defined terms and literal output formats stay as they were.

- [#298](https://github.com/AlexRebula/skills/pull/298) [`53edcd4`](https://github.com/AlexRebula/skills/commit/53edcd4e5ee85110b74fb457243383cd1ca1916e) Thanks [@AlexRebula](https://github.com/AlexRebula)! - `cleanup-component`'s `description` is back on one line. It was a double-quoted string that wrapped onto a second line starting at column 0, which `js-yaml` accepts but the `yaml` parser used by the skills installer rejects ("Missing closing quote"). The installer then reported the skill as deleted upstream and skipped it on update.

- [#308](https://github.com/AlexRebula/skills/pull/308) [`19b1ea9`](https://github.com/AlexRebula/skills/commit/19b1ea9b6cb3c3e9c7ea489f7ee2b45a85b3d18b) Thanks [@AlexRebula](https://github.com/AlexRebula)! - A merged pull request no longer closes its issue before the issue's acceptance boxes are checked. `link-pr-to-issue` now links a same-repo issue with a non-closing `Refs #N` reference (and rewrites a closing keyword to `Refs` when the issue still has unticked or person-only boxes), and `create-pr` says never to write `Closes`, `Fixes` or `Resolves` by hand. `pr-merged` must run `check-pr-link` for every issue, ticks a box only with evidence, leaves an issue open when a box needs a person, and reopens an issue that was closed with boxes still unticked instead of commenting that it shipped. `check-pr-link` reports an issue's state and flags one that was closed early.

  `pr-merged`'s `description` also had an unquoted colon that the `yaml` parser used by the skills installer rejects ("mapping values are not allowed here"); it is reworded so the skill installs.

- [#310](https://github.com/AlexRebula/skills/pull/310) [`4fec4c5`](https://github.com/AlexRebula/skills/commit/4fec4c542ae17c620c50db0d2906acb74b3a69d3) Thanks [@AlexRebula](https://github.com/AlexRebula)! - `create-pr` now checks for a once-per-PR full gate. In a repo whose `package.json` has a `gate:full:status` script, the skill runs it before the PR opens and runs `gate:full` when the stamp is missing. The PR checklist and the final report name the tree the full gate passed for. Repos without that script are unaffected.

- [#313](https://github.com/AlexRebula/skills/pull/313) [`f6d69ac`](https://github.com/AlexRebula/skills/commit/f6d69ac5d25b7eebe493d51ffc9cb4f786280415) Thanks [@AlexRebula](https://github.com/AlexRebula)! - `implement`, `respond-pr-review` and `respond-giselle-pr-review` no longer assume the pre-push hook runs the quality gate. Where it does, the push is the one gate run, as before. Where it does not (some hooks only check the branch name), the skill runs the gate once by hand and then pushes, so a push never goes out ungated. `load-session-guidelines` says to read the hook before relying on it.

- [#320](https://github.com/AlexRebula/skills/pull/320) [`c95e9d2`](https://github.com/AlexRebula/skills/commit/c95e9d2dd8e2224e0234d40fafbf1bc2cac5163b) Thanks [@AlexRebula](https://github.com/AlexRebula)! - `implement-tickets` no longer writes `Closes` into PR bodies or says GitHub will close a ticket when its PR merges, which GitHub does not do for a ticket in another repo. Linking is left to `/link-pr-to-issue` (called by `create-pr`), with a check that the link landed on the right ticket. The completion report now says every ticket stays open until `/pr-merged` is run on each PR.

- [#312](https://github.com/AlexRebula/skills/pull/312) [`0b1d591`](https://github.com/AlexRebula/skills/commit/0b1d591764f501440821ad69c15e1ec0f86de0e4) Thanks [@AlexRebula](https://github.com/AlexRebula)! - `ingest` now states that an ingest records what the source says, attributed to its speaker or author, and adds no opinions, verdicts, fact-checks or outside context. Verification and analysis happen only when the user asks for research, and land in their own page, never inside an ingested source.

- [#324](https://github.com/AlexRebula/skills/pull/324) [`5f82523`](https://github.com/AlexRebula/skills/commit/5f8252343d4c0930b290709e45c98bd247fed3df) Thanks [@AlexRebula](https://github.com/AlexRebula)! - `load-oss-standards` now summarises §3.3 as the standards say it today: no gate by hand during normal work (the push hook runs the smart gate), one full run per pull request before the first push in a repo that records a full pass, and never the same tree twice. Before, it said only "do not run the quality gate proactively", which contradicted the once-per-PR full run.

- [#331](https://github.com/AlexRebula/skills/pull/331) [`32e9a4a`](https://github.com/AlexRebula/skills/commit/32e9a4a0701bd7d2aa971c8f2fe3ef9230433c3a) Thanks [@AlexRebula](https://github.com/AlexRebula)! - - No session runs a whole test suite or a quality gate by hand. `create-pr`, `implement`, `load-session-guidelines`, `load-oss-standards`, both `respond-*-pr-review` skills and `canary-publish` now say the same thing: typecheck and the changed files' tests, then push, and the pre-push hook is the one full run. `gate:full` runs only when the owner asks.
  - `create-pr` no longer requires `gate:full` or `gate:full:status` before a PR; the push gate's pass is the evidence.

- [#294](https://github.com/AlexRebula/skills/pull/294) [`74e19f9`](https://github.com/AlexRebula/skills/commit/74e19f954c385bf8e196219a5e4a7ecff4f620ad) Thanks [@AlexRebula](https://github.com/AlexRebula)! - The `post-merge` git hook no longer starts `npm run notify-consumers` in the background, and it runs no code at all. When a merge or pull moves local `main` on, it prints the command that shows the plan (`npm run notify-consumers -- --dry-run`) and the one that starts the run (`npm run notify-consumers`). A run executes the code the pull just brought in, with your git and `gh` credentials, so you now always start it yourself. Without a `notify-consumers.config.json`, the hook says it isn't set up and that it's only needed when another project keeps a copy of this repo's skills data. It no longer writes `notify-consumers.log`. It still skips on CI, off `main` and when `HEAD` didn't move, and always exits 0.

- [#321](https://github.com/AlexRebula/skills/pull/321) [`e968ffc`](https://github.com/AlexRebula/skills/commit/e968ffcd7f65666dd14d00aa88b179a433efa524) Thanks [@AlexRebula](https://github.com/AlexRebula)! - `pr-merged` no longer passes on the "refresh other projects" reminder after every merge. It offers the refresh only when the merged PRs added, renamed or removed a skill, or when the owner asks for it.

- [#309](https://github.com/AlexRebula/skills/pull/309) [`ad437ba`](https://github.com/AlexRebula/skills/commit/ad437badc6e5a5f03830099a2b6d3185fb789104) Thanks [@AlexRebula](https://github.com/AlexRebula)! - Three places still described the old behaviour after `link-pr-to-issue` stopped writing a closing keyword: `pr-merged` Step 3 told the agent to run `/link-pr-to-issue` for "a native `Closes` keyword same-repo", and the root README and the git README listed `link-pr-to-issue` as writing a native `Closes #N`. They now say a non-closing `Refs #N` reference for a same-repo issue, with closing left to `pr-merged` after the acceptance boxes are checked. Wording only; no behaviour change.

- [#300](https://github.com/AlexRebula/skills/pull/300) [`80508ea`](https://github.com/AlexRebula/skills/commit/80508ea660cc553b6f887fc558580dba4a8fc03a) Thanks [@AlexRebula](https://github.com/AlexRebula)! - `respond-pr-review`, `respond-giselle-pr-review` and `morning-pr-sweep` now post inline replies to `/repos/<owner>/<repo>/pulls/<N>/comments/<comment-id>/replies`. The path they gave left out the PR number, so GitHub answered 404 for every thread and nothing was posted. The two respond skills also say what to do on a 404: check the PR number is in the path, and never fall back to a top-level review.

- [#297](https://github.com/AlexRebula/skills/pull/297) [`fee9daa`](https://github.com/AlexRebula/skills/commit/fee9daa051877453e27d0b109fb09adc49b08f95) Thanks [@AlexRebula](https://github.com/AlexRebula)! - Three skill fixes found in real use. `pr-merged` now gates its cleanup on the PR state with a command that stops, since `gh pr view` exits 0 for an open PR too and a chained cleanup ran anyway. `link-pr-to-issue` recognises `feat/` branches as well as `feature/`. `canary-publish` exports `NODE_AUTH_TOKEN` before the first npm command and explains that a 401 from `npm ci`, `npm install`, `npm view` or `npm pack` usually means that variable is unset, not that the token expired.

- [#303](https://github.com/AlexRebula/skills/pull/303) [`a9ad926`](https://github.com/AlexRebula/skills/commit/a9ad926285a9d9cbf01a42a1fcde6de2b5c79a9e) Thanks [@AlexRebula](https://github.com/AlexRebula)! - Every skill that runs a quality gate now runs the repo's smart gate (the affected-only one, for example `npm run check:verify:smart`) when it has one, and runs the full gate only when the owner asks. The session guidelines gain a Step 8 that states the rule for every agent in every repo. `create-pr`, `implement`, `cleanup-component`, `canary-publish` and `dependabot-sweep` follow it.

- [#301](https://github.com/AlexRebula/skills/pull/301) [`2b7f20a`](https://github.com/AlexRebula/skills/commit/2b7f20a4824ec20b7f39b428ff82ba3fa49c5d71) Thanks [@AlexRebula](https://github.com/AlexRebula)! - `to-spec` now requires an `## Acceptance Test`: the real consumer file and the exact code it must be writable as. Its process has a step to pin that with the user before the spec is written, and it refuses to publish a spec whose acceptance test is missing or empty (or says explicitly that there is no known consumer). `to-tickets` now orders the consumer first: the first ticket must make the consumer's code work against the new API, even crudely. It also bans placeholder visual criteria ("simple demo blocks") for UI work, and adds a question to the quiz: does the first ticket prove the Acceptance Test against the real consumer? Every gate used to check the work against the spec and none checked the spec against the intent.

## 1.2.0

### Minor Changes

- [#196](https://github.com/AlexRebula/skills/pull/196) [`6458929`](https://github.com/AlexRebula/skills/commit/6458929f9c3769deb161b435660c6e862f379478) Thanks [@AlexRebula](https://github.com/AlexRebula)! - Renamed `ask-matt` to `ask-alex` (no alias, same convention as prior renames), crediting Matt Pocock's original `ask-matt` router in both the skill file and the docs site.

  Fixed a real attribution bug this surfaced: `generate-provenance.ts` matches a skill's upstream lineage by folder name alone, so any renamed skill silently lost its real Matt Pocock lineage and showed up as "AlexRebula Original" instead. Added `site/src/data/skill-renames.ts`, a small map of current name to prior name, so a renamed skill still resolves correctly. This also fixes `setup-engineering-skills`'s provenance, which had the identical bug since its own earlier rename from `setup-matt-pocock-skills`. The docs site now shows a "Renamed from Matt Pocock's `<old-name>`" credit line for both.

- [#198](https://github.com/AlexRebula/skills/pull/198) [`ff156a1`](https://github.com/AlexRebula/skills/commit/ff156a1e6b1343c5ae89f73cd72221a1276b9bfa) Thanks [@AlexRebula](https://github.com/AlexRebula)! - The homepage's flow-stage detail panel now visually groups each stage's skills into "Original" and "From Matt Pocock" sections, when a stage actually has both kinds. Previously they were sorted original-then-lineage with no heading marking the boundary, so the grouping wasn't visible at all.

- [#283](https://github.com/AlexRebula/skills/pull/283) [`9c8876b`](https://github.com/AlexRebula/skills/commit/9c8876ba3632e438313f14334915a1775b0baadd) Thanks [@AlexRebula](https://github.com/AlexRebula)! - Add `npm run notify-consumers`, which tells local consumers of the docs site's generated data to refresh their own copy. It regenerates the site data once (provenance included, so it needs network access), then runs each consumer's own sync command in that consumer's checkout, with `SKILLS_REPO` pointing back at this checkout, and logs each result. Consumers are listed in a gitignored `notify-consumers.config.json` (format in `notify-consumers.config.example.json`), so no machine-specific path is ever committed. A new `post-merge` git hook starts it in the background, logging to `notify-consumers.log`, whenever a merge or pull moves local `main` on. It does nothing on CI, on other branches, or when there is no config, and says why. `--dry-run` prints the plan and runs nothing.

- [#282](https://github.com/AlexRebula/skills/pull/282) [`e64def2`](https://github.com/AlexRebula/skills/commit/e64def2ff2dd0f7a03cfc7bc299241eb76dd55e2) Thanks [@AlexRebula](https://github.com/AlexRebula)! - The docs site's generated data now carries two new fields for consuming sites. Each skill gets a `whenToUse` line: the first sentence of its docs page's "When to reach for it" section, inline markdown kept, written to a gitignored `skill-when-to-use.json` keyed by `category/name` like the summaries. Each flow stage gets an `ordered` flag, set by hand in the stage config and exposed on the site's flow sections, so a consumer can number and connect the skills of a stage that runs as a fixed sequence ("Start the day") and leave the others as a set. What the site renders is unchanged.

### Patch Changes

- [#279](https://github.com/AlexRebula/skills/pull/279) [`a744cf0`](https://github.com/AlexRebula/skills/commit/a744cf07a0a2344f5e17293dc522242ca9149f7f) Thanks [@AlexRebula](https://github.com/AlexRebula)! - `canary-publish` now builds the package right before versioning, as its own step, and checks the build before publishing. `changeset publish` packs whatever build output is already on disk and never builds, so skipping the quality gate (which may build as a side effect) could ship a stale `dist/` under a new version. The skill checks that names added by the merged work appear in the built type declarations before publishing. After publishing, it downloads the registry tarball and repeats the check. The config gains a `buildCommand` field, read from the package's `build` script when there is one. The completion check notes that a scoped package on a private registry needs its scope mapping for `npm view` and `npm pack`.

- [#278](https://github.com/AlexRebula/skills/pull/278) [`a5efecd`](https://github.com/AlexRebula/skills/commit/a5efecd527620010f4e6ae46d11f67dff4a611b8) Thanks [@AlexRebula](https://github.com/AlexRebula)! - `canary-publish` now guards against publishing a real version by mistake. The snapshot version step must be run without piping its output, its exit code checked, and `package.json` confirmed to hold a `0.0.0-canary-` version before `changeset publish` runs. It also documents that `@changesets/changelog-github` needs a `GITHUB_TOKEN` for that step. The post-publish cleanup now restores every pending changeset (the version step consumes all of them, not just a new one), and the consumer step only clears the framework build cache when typecheck needs it and no dev server is running from that checkout.

- [#222](https://github.com/AlexRebula/skills/pull/222) [`e4b2c85`](https://github.com/AlexRebula/skills/commit/e4b2c855d66285a41947db49b4160193d24ff5d7) Thanks [@AlexRebula](https://github.com/AlexRebula)! - `/implement` gained a 4th pre-flight check: **existing-equivalent check**. Before writing any code, search the actual codebase — not just a tracker doc, inventory table, or the ticket's own pre-analysis — for a component or module that might already satisfy the ticket under a different name or location.

  This closes a real gap surfaced while implementing a `FloatingSideNav` ticket in a LittleBranches consuming repo: the ticket's own body claimed it was "distinct from the existing `FloatingSubNav`", and that claim happened to be correct, but nothing in `/implement`'s process required verifying it against the actual codebase before starting — it would have been trusted either way. The session's own tracked spec (issue driving that work) exists specifically because a prior batch of work trusted a planning document's claims without checking them against the actual current codebase; `/implement` itself didn't operationalize that same lesson for the "is this genuinely unbuilt" question, only for branch/PR duplication of the same ticket.

## 1.1.1

### Patch Changes

- [#128](https://github.com/AlexRebula/skills/pull/128) [`defc086`](https://github.com/AlexRebula/skills/commit/defc086b4999ba6c6b6edbb394c1b72e3e7dc4d9) Thanks [@AlexRebula](https://github.com/AlexRebula)! - deslopify docs: fix the lead "What it does" paragraph, it still described the old 4-step process (missing the density-calibration step) and implied every listed content type gets identical treatment, glossing over the em-dash exception for live chat/agent-session replies.

## 1.1.0

### Minor Changes

- [#105](https://github.com/AlexRebula/skills/pull/105) [`2c55608`](https://github.com/AlexRebula/skills/commit/2c5560899c4d5774c24015c48687f99cf6cbb848) Thanks [@AlexRebula](https://github.com/AlexRebula)! - Add `/deslopify`: strip AI tells from prose and code.

  - Prose half always applies to anything meant for a human reader (blog drafts, PR descriptions, commit messages, docs, session summaries): scan, rewrite, add back voice, self-audit. Pattern list adapted from cursor/plugins' `unslop` skill.
  - Code half is manual-only (`/deslopify <file>`), scoped to generation tells (restating comments, impossible error handling, dead defensive branches, placeholder docstrings, over-verbose naming, leftover TODO scaffolding), not general design or simplification review, which stays with `karpathy-guidelines`, `/simplify`, and `/code-review`.

- [#98](https://github.com/AlexRebula/skills/pull/98) [`b86596e`](https://github.com/AlexRebula/skills/commit/b86596e5921bb3020b019e2f6c761c492b5f8b85) Thanks [@AlexRebula](https://github.com/AlexRebula)! - Add the **`extract-vocabulary`** skill: a companion to `/ingest` that pulls unfamiliar jargon out of an already-ingested wiki source and files it into a per-concept vocabulary cheat-sheet: ELI5/junior-dev-level definitions, one file per concept, plus a flat A–Z barrel index (`wiki/vocabulary/vocabulary-index.md`). Cross-linked from the source page, the owning concept page (which gets a new `## Glossary` section), and the barrel. Enforces a no-orphan-terms rule: a term with no matching concept triggers a propose-and-wait-for-approval gate before a new concept page is created. Opt-in: run manually on jargon-heavy sources (reaction videos, podcasts, interviews), not on every ingest.

- [#105](https://github.com/AlexRebula/skills/pull/105) [`2c55608`](https://github.com/AlexRebula/skills/commit/2c5560899c4d5774c24015c48687f99cf6cbb848) Thanks [@AlexRebula](https://github.com/AlexRebula)! - Rename `setup-matt-pocock-skills` to `setup-engineering-skills`, and stop pointing this fork's changelog/versioning at upstream.

  - **Skill rename**: `setup-matt-pocock-skills` → `setup-engineering-skills` (folder, frontmatter `name`, H1, Codex metadata, and every cross-reference in `wayfinder`, `code-review`, `to-tickets`, `ask-matt`, `to-spec`, `triage`, their docs pages, `README.md`, `CONTEXT.md`, and `.claude-plugin/plugin.json`). No backward-compat shim, consistent with this repo's prior renames (`review` → `code-review`, `to-prd` → `to-spec`).
  - **Changeset package key fixed**: every `.changeset/*.md` file's frontmatter used `"mattpocock-skills"`, which doesn't match `package.json`'s real name (`alexrebula-skills`) and was silently breaking `npx changeset status`/`version` (`Found changeset ... for package mattpocock-skills which is not in the workspace`). All existing changesets now key on `"alexrebula-skills"`.
  - **Changelog target repointed to this fork**: `CHANGELOG.md`'s heading and `.changeset/config.json`'s `changelog-github` repo now read `alexrebula-skills` / `AlexRebula/skills`, so future entries link to this fork's own PRs and commits instead of upstream's. Historical changelog entries are untouched. Those really did happen on `mattpocock/skills` before this fork diverged further.

### Patch Changes

- [#127](https://github.com/AlexRebula/skills/pull/127) [`cad7e1d`](https://github.com/AlexRebula/skills/commit/cad7e1d3808aa474f8bfa708f8a5492f8e70d9a2) Thanks [@AlexRebula](https://github.com/AlexRebula)! - `deslopify`: calibrate density to context, narrative content gets flattened into real prose written the way an experienced writer would, reference/technical content keeps its bullets, bold labels, and tables instead of being flattened. Scopes the no-em-dash rule to text being written to a file only; live chat and agent-session replies that aren't saved to disk are exempt.

  `load-session-guidelines`: adds a commit/push approval gate as its own step, show the diff, get an explicit yes, per action, in any repo, approval for one action never carries over to another.

- [#106](https://github.com/AlexRebula/skills/pull/106) [`d9dd141`](https://github.com/AlexRebula/skills/commit/d9dd14161d33661483766c1217b4090fe5e0aff5) Thanks [@AlexRebula](https://github.com/AlexRebula)! - domain-modeling: trigger on discussing codebase terminology and on writing or editing a CONTEXT.md or an ADR directly, replacing the narrower "pin down domain terminology or a ubiquitous language" / "record an architectural decision" phrasing. Also drops the "another skill needs to maintain the domain model" caveat, since that's the invoking skill's job to state explicitly, not this description's.

- [#99](https://github.com/AlexRebula/skills/pull/99) [`96307e3`](https://github.com/AlexRebula/skills/commit/96307e374c3c2768441529a6fd7dfbf281713143) Thanks [@AlexRebula](https://github.com/AlexRebula)! - Fix `extract-vocabulary` under-extracting: Step 1's inclusion bar was too narrow ("insider jargon") and silently stopped after finding a handful of terms that fit existing concepts, missing foundational-but-still-beginner-unknown terms (JSON, DOM, UI, XML, ESM, CommonJS, templating engine, vanilla JS, etc.) entirely. The bar is now near-exhaustive (a complete-beginner-zero-background cutoff, not a "pick the interesting ones" cutoff), and Step 2 now defaults every term to the concept the source itself is primarily about (rather than requiring a dedicated concept per term), so generic terms don't need their own concept page just because they aren't htmx-specific in isolation. New concept pages are now reserved for terms that are both unmatched AND unrelated to the source's own topic.

- [#106](https://github.com/AlexRebula/skills/pull/106) [`d9dd141`](https://github.com/AlexRebula/skills/commit/d9dd14161d33661483766c1217b4090fe5e0aff5) Thanks [@AlexRebula](https://github.com/AlexRebula)! - Quote the `description` front matter in `to-spec`, `code-review`, `setup-engineering-skills`, `writing-fragments`, `writing-shape`, and `wait-what`. An unquoted colon-space left over from the em-dash sweep in [#905](https://github.com/AlexRebula/skills/issues/905) made each block invalid YAML, so `skills.sh` skipped all six during discovery and they couldn't be listed or installed via `npx skills`.

- [#106](https://github.com/AlexRebula/skills/pull/106) [`d9dd141`](https://github.com/AlexRebula/skills/commit/d9dd14161d33661483766c1217b4090fe5e0aff5) Thanks [@AlexRebula](https://github.com/AlexRebula)! - grilling: remove em-dashes from `SKILL.md`, replacing them with colons and semicolons so the instructions read as plain text.

- [#106](https://github.com/AlexRebula/skills/pull/106) [`d9dd141`](https://github.com/AlexRebula/skills/commit/d9dd14161d33661483766c1217b4090fe5e0aff5) Thanks [@AlexRebula](https://github.com/AlexRebula)! - Remove every em-dash from the repo's prose (docs, `SKILL.md` files, ADRs, `README.md`, scripts, JSON/YAML metadata), hand-rewriting each sentence with a comma, colon, period, parentheses, or conjunction rather than mechanically substituting the character. `CLAUDE.md`/`AGENTS.md` now says not to reintroduce them.

- [#106](https://github.com/AlexRebula/skills/pull/106) [`d9dd141`](https://github.com/AlexRebula/skills/commit/d9dd14161d33661483766c1217b4090fe5e0aff5) Thanks [@AlexRebula](https://github.com/AlexRebula)! - Standardize cross-skill invocation on an explicit "call the Skill tool" instruction instead of bare `/skill`-style prose, across `code-review`, `diagnosing-bugs`, `grill-with-docs`, `grill-me`, `improve-codebase-architecture`, `tdd`, `to-spec`, `to-tickets`, `triage`, and `wayfinder`.

  - A skill that names another skill in prose ("run the `/grilling` skill") does not reliably cause it to load. This is the documented rough edge behind `grill-with-docs`'s most-reported problem. Naming the tool directly (`Call the Skill tool with "grilling"`) is intended to raise the hit rate. Dropping the leading `/` also makes the instruction harness-neutral rather than less: it no longer assumes Claude Code's trigger syntax.
  - A step needing more than one skill now says so as multiple calls ("Call the Skill tool twice, for `grilling` and `domain-modeling`"), not one call carrying two names.
  - Documents the convention in `.agents/invocation.md` for future skills to follow.

- [#106](https://github.com/AlexRebula/skills/pull/106) [`d9dd141`](https://github.com/AlexRebula/skills/commit/d9dd14161d33661483766c1217b4090fe5e0aff5) Thanks [@AlexRebula](https://github.com/AlexRebula)! - Stop skills from trying to reach user-invoked skills through the Skill tool: fix cross-skill references that violated the "no other skill can call it" invariant in `.agents/invocation.md`, in `to-spec`, `wayfinder`, `to-tickets`, `triage`, `code-review`, and `diagnosing-bugs`.

  - `to-spec`, `wayfinder`, `to-tickets`, `triage`, and `code-review` each carried a precondition ("...run `/setup-engineering-skills` if not") that PR [#878](https://github.com/AlexRebula/skills/issues/878) rewrote into a literal `Call the Skill tool with "setup-engineering-skills"` instruction. `setup-engineering-skills` is user-invoked, so none of these skills (user-invoked or model-invoked) can call it. Reworded all five as instructions for the agent to tell the human to run it instead.
  - `diagnosing-bugs`'s Phase 6 post-mortem hand off to `improve-codebase-architecture` (also user-invoked) the same way, from an autonomous, often-unattended bug-fixing flow with no human in the loop to catch the failed call. Removed the hand-off outright rather than softening it, since it rarely fired in practice. Phase 6 is now "Cleanup" only; the mechanical checklist is untouched.
  - Added a carve-out paragraph to `.agents/invocation.md`'s "Dependencies between them" section: the `Call the Skill tool with "name"` convention only applies when the named skill is model-invoked. This is the section PR [#878](https://github.com/AlexRebula/skills/issues/878) introduced without reconciling it against the user-invoked/model-invoked invariant stated eight lines above it; the gap is most of why this bug reached six call sites instead of one.

  Fixes [#453](https://github.com/AlexRebula/skills/issues/453).

- [#106](https://github.com/AlexRebula/skills/pull/106) [`d9dd141`](https://github.com/AlexRebula/skills/commit/d9dd14161d33661483766c1217b4090fe5e0aff5) Thanks [@AlexRebula](https://github.com/AlexRebula)! - wait-what: follow `CONTEXT-MAP.md` to the right `CONTEXT.md` when a repo indexes multiple contexts that way instead of keeping a single root `CONTEXT.md`.

## 1.2.3

### Patch Changes

- [#779](https://github.com/mattpocock/skills/pull/779) [`efce423`](https://github.com/mattpocock/skills/commit/efce423018fc6468a3239621f1c1bcaacc723801) Thanks [@mattpocock](https://github.com/mattpocock)! - Make `diagnosing-bugs` redact secrets.

  - Add a **Redact** section to `SKILL.md`. The skill has the agent show commands, outputs and captured artifacts; the section makes redaction the first move on each: write `<REDACTED>`, build loops against env vars so the credential stays in the environment, and quote only the signal-carrying lines of a captured artifact.
  - The Phase 1 completion criterion said "paste the invocation and its output". It now says show it redacted, and Phase 1 asks the user for a **redacted** captured artifact.
  - Note in `scripts/hitl-loop.template.sh` that `capture` prints its value back to the terminal, so it takes observations while signing in stays a `step`.

- [#781](https://github.com/mattpocock/skills/pull/781) [`14bfbbd`](https://github.com/mattpocock/skills/commit/14bfbbd8654a8d2910299e1a004c19c1979687d8) Thanks [@mattpocock](https://github.com/mattpocock)! - Drop Claude Code's tool and agent-type names from the subagent-dispatch instructions in `code-review`, `codebase-design`, and `improve-codebase-architecture`, so the step is followable on Codex and other harnesses.

- [#783](https://github.com/mattpocock/skills/pull/783) [`c0fd1e9`](https://github.com/mattpocock/skills/commit/c0fd1e973e040347d424e09934099f1bd6c2dee0) Thanks [@mattpocock](https://github.com/mattpocock)! - wizard: remove the time estimate. The template drops `TOTAL_MINUTES` and the time-remaining display, `stage` takes a name only, and progress is counted in stages.

## 1.2.2

### Patch Changes

- [#766](https://github.com/mattpocock/skills/pull/766) [`4aaccb5`](https://github.com/mattpocock/skills/commit/4aaccb58d40559d7e3c59a029b2290ae5ba538de) Thanks [@mattpocock](https://github.com/mattpocock)! - Make `writing-for-agents` model-invokable in Codex again.

  - Drop `policy.allow_implicit_invocation: false` from `agents/openai.yaml`. Codex filtered the skill out of the model-visible skills list, so its description could not trigger it. Only an explicit `$writing-for-agents` mention worked.
  - Update the stale `interface.display_name` and `interface.short_description`, which still named the old `writing-great-skills` skill.
  - Move the skill from the **User-invoked** list to the **Model-invoked** list in `README.md` and `skills/productivity/README.md`.

## 1.2.0

### Minor Changes

- [#551](https://github.com/mattpocock/skills/pull/551) [`697d4ce`](https://github.com/mattpocock/skills/commit/697d4ce9742da558fd1ba6697c8e9775e2e302dd) Thanks [@mattpocock](https://github.com/mattpocock)! - Add Codex metadata alongside each skill's Claude Code frontmatter so the set works in both harnesses without generated copies.

  - Add an `agents/openai.yaml` beside every `SKILL.md` with Codex UI metadata (`interface.display_name`, `interface.short_description`).
  - Mark every user-invoked skill with `policy.allow_implicit_invocation: false`, the Codex analog of `disable-model-invocation: true`, so Codex excludes it from implicit invocation while explicit `$skill` invocation still works.
  - Document the dual-harness invocation model in `.agents/invocation.md`, `CLAUDE.md`, and the promoted-bucket READMEs.
  - Add `AGENTS.md` as a symlink to `CLAUDE.md` so Codex reads the same repo instructions.

- [#593](https://github.com/mattpocock/skills/pull/593) [`0f2bdbd`](https://github.com/mattpocock/skills/commit/0f2bdbdb06220d2df3718b8f0483157c6c8a8600) Thanks [@mattpocock](https://github.com/mattpocock)! - Graduate **`to-questionnaire`** out of `in-progress/` into the **Productivity** bucket, so it ships in the plugin. It turns a decision you can't answer alone into a Markdown questionnaire for the one person who can, filled in async, or worked through together in a meeting.

  Its defining move is that it grills you about the **send**, not the subject: a normal grilling session interrogates the topic, which is exactly what you can't answer here, so the interview asks only who the questionnaire is going to and what you need back, then aims every question at the gap between the two.

  Now wired as a promoted skill: plugin entry, top-level + Productivity READMEs under **User-invoked**, a docs page at `docs/productivity/to-questionnaire.md`, and a Standalone route in `ask-matt` framing it as the inverse of `/grill-me` (mine someone else, not yourself).

- [#680](https://github.com/mattpocock/skills/pull/680) [`b3376f8`](https://github.com/mattpocock/skills/commit/b3376f8d39848dd08572ec2667da4739a67c8c04) Thanks [@mattpocock](https://github.com/mattpocock)! - Graduate **`wizard`** out of `in-progress/` into the **Engineering** bucket, so it ships in the plugin, and make it model-invoked. It generates an interactive bash script that walks a human through a manual procedure (third-party setup, a one-off migration, an A→B state transition), opening each URL, saying what to click, capturing the values, and writing them into `.env` files and GitHub Actions secrets.

  The delightful UX is pre-solved by the bundled `template.sh` (progress with time-remaining, confirmation gates, cross-platform URL opening including WSL, hidden secret entry, idempotent `.env` upserts, `gh secret`/`gh variable` writes with graceful degradation, closing skip summary). Everything above the `STAGES` marker is a fixed library that's never hand-edited. The skill's job is only to scope the procedure and author its **stages**.

  Engineering rather than Productivity: it reads `.env*`, `docker-compose*`, framework config and every `secrets.*`/`vars.*` reference in `.github/workflows/` to scope itself, writes CI secrets, and verifies its output with `bash -n` and `shellcheck`.

  Because it is model-invoked, the agent can reach for it the moment it hits a step only a human can perform, instead of dumping numbered instructions into the chat and hoping you follow them. Typing `/wizard` works exactly as before. Model-invocation only ever _adds_ the agent's reach. The description is written as the pointer that decides when it fires: what it produces, four trigger branches (provisioning infrastructure, setting up credentials or CI secrets, walking an unfamiliar third-party dashboard, a one-off migration or cutover), and an explicit non-trigger: don't invoke it for steps the agent can perform itself. Work an agent can do, an agent should do; the wizard is for the clicks, approvals and dashboard trips you would not hand to one. The stage-list confirmation before a line is written now doubles as the proposal when the agent fires it mid-build.

  Now wired as a promoted skill: plugin entry, top-level + Engineering READMEs under **Model-invoked**, a docs page at `docs/engineering/wizard.md`, and a Standalone route in `ask-matt` for the steps only a human can take. Model-invocation also puts it out of the reach of [#693](https://github.com/mattpocock/skills/issues/693), which drops user-invoked skills from the listing on Claude's desktop and web surfaces.

- [#763](https://github.com/mattpocock/skills/pull/763) [`77d207e`](https://github.com/mattpocock/skills/commit/77d207ef03219cc603e2832e1159cbdd1c91818e) Thanks [@mattpocock](https://github.com/mattpocock)! - Reshape the **`prototype`** skill around two ideas: the demo is **a single shareable HTML file**, and the prototype is **a primary source**.

  The logic branch now produces one self-contained file (plain HTML/CSS/JS, no build, no server) instead of a terminal app. A non-developer can open it by double-click and drive it in their own domain language: a labelled state panel, always-available free-play buttons, and a set of tabbed **guided walkthroughs**, each a scenario with the ordered buttons to press underneath it. The portable pure-logic module still lifts into the real code; the HTML shell is the throwaway.

  Throwaway no longer means deleted. Rather than being removed once it has answered its question, the prototype is captured as runnable evidence on a throwaway branch (`prototype/<name>`) out of main, with a context pointer to it left on the implementation issue, so the main branch keeps only the validated decision while the exploration stays findable. The answer (verdict + question) is still captured durably in an issue/ADR/commit.

- [#536](https://github.com/mattpocock/skills/pull/536) [`42a5b70`](https://github.com/mattpocock/skills/commit/42a5b70fcacc7baff1977b13f3919fb2f63af14e) Thanks [@mattpocock](https://github.com/mattpocock)! - Ship the skill set as a native **Claude Code plugin**, listed in Claude Code's official marketplace. You can now subscribe to the promoted skills as a managed, read-only bundle instead of copying editable files:

  ```bash
  claude plugins install mattpocock-skills
  ```

  Or, from inside a session:

  ```
  /plugin install mattpocock-skills
  ```

  There is no marketplace to add first: the official marketplace is configured by default.

  `.claude-plugin/plugin.json` carries the full plugin metadata (version, description, author, license, keywords) and the explicit list of promoted skills. `skills.sh` remains the universal installer (and the path for Codex and other harnesses today); a native Codex plugin is deferred: see `.agents/adr/0002-ship-as-a-claude-code-plugin.md` for why.

- [#751](https://github.com/mattpocock/skills/pull/751) [`355fa74`](https://github.com/mattpocock/skills/commit/355fa7420b418af838998f7ec4365ceda1c8dfcc) Thanks [@mattpocock](https://github.com/mattpocock)! - Add **`wait-what`**: a one-word corrective for model verbosity. Type it the moment a message doesn't land, and the agent re-pitches it: a little context, ASD-STE100 Simplified Technical English, and the ubiquitous language from your `CONTEXT.md`. User-invoked, three lines long.

  The mechanism is the name. Concision skills fail by growing (a 400-line skill still leaves the model verbose), so this one is a single precise leading word and nothing else. Names that describe the _output_ (`/tldr`, `/no-fluff`) make the model clip words and lose you further; naming the _listener's_ state asks for both halves at once, fewer words **and** the context you were missing. It also reuses the leading words already in your global `CLAUDE.md`, so the skill, `CLAUDE.md` and every `CONTEXT.md` reach for the same tokens.

  It repairs one message; it doesn't prevent the next one. The cure for jargon is a shared language built upfront with `/grill-with-docs`; this is what you reach for when you don't have one yet.

- [#763](https://github.com/mattpocock/skills/pull/763) [`77d207e`](https://github.com/mattpocock/skills/commit/77d207ef03219cc603e2832e1159cbdd1c91818e) Thanks [@mattpocock](https://github.com/mattpocock)! - Name the `/wayfinder` unit a **decision ticket**, and burn research tickets down with subagents.

  People kept reading a wayfinder ticket as an ordinary _implementation_ ticket (a slice of a build to execute) when wayfinder uses them as **decision tickets**: questions whose resolution is a decision. The skill description and its opening line now introduce the term (and say what makes it one), with the `ask-matt` / engineering README blurbs and the docs page matching, while "ticket" stays the everyday word once the term is established. `CONTEXT.md` records **Decision ticket** as a domain term, so the "avoid: ticket" guidance no longer contradicts wayfinder's deliberate use of the word.

  Research tickets are no longer parked for a separately-launched session. Research stays a real ticket type: it's a genuine shared blocker that downstream decisions hang on, and that dependency is exactly what the frontier's blocking edges exist to render. What changes is how it's resolved: because research is AFK, charting doesn't stop and read it. After creating the tickets, the charting session fires a `/research` subagent for each research ticket to burn it down in parallel, capturing the findings on a throwaway `research/<name>` branch with a context pointer. Research tickets are the one exception to _one ticket per session_.

- [#763](https://github.com/mattpocock/skills/pull/763) [`77d207e`](https://github.com/mattpocock/skills/commit/77d207ef03219cc603e2832e1159cbdd1c91818e) Thanks [@mattpocock](https://github.com/mattpocock)! - **Breaking:** rename **`writing-great-skills`** → **`writing-for-agents`**, restructure it, and add a new leading word.

  The reference now covers any document an agent consumes (skills, `AGENTS.md` / `CLAUDE.md`, docs reached by a pointer), not just skills. `GLOSSARY.md` is merged into `SKILL.md` (one authoritative treatment per term; the `_Avoid_` synonym lists and the standalone Predictability definition are gone); the skill-only mechanics (frontmatter, model- vs user-invoked, router skills, the invocation cut of splitting) are disclosed to a new `SKILL-MECHANICS.md`. The skill is now **model-invoked**: it fires when creating or editing skills or modifying `AGENTS.md`/`CLAUDE.md`. `ask-matt`'s pointer updated. Reinstall under the new name; the old name is gone (no alias).

  The pruning section gains **cache**. Single source of truth now reaches past the document into the environment: `package.json` scripts, config files, directory layout, `--help` output are themselves authoritative, so a doc that restates them is a cache of a lookup, earning its load only when the lookup is expensive. The positive target: cache what the agent cannot find by looking (unwritten conventions, the reason behind a choice, gotchas no config confesses), and leave one-file, one-command lookups to the environment, where they cannot go stale.

- [#533](https://github.com/mattpocock/skills/pull/533) [`45afd80`](https://github.com/mattpocock/skills/commit/45afd8074a8b7de5fe073845d080fa9dd6c429fa) Thanks [@mattpocock](https://github.com/mattpocock)! - Add a YAGNI scoping filter to the **`improve-codebase-architecture`** skill's Explore step. Instead of scanning the whole repo evenly, it now scopes to where change is actually landing: if you name a direction it takes it, otherwise it reads the last ~20 commit messages to bias exploration toward actively-developed paths. A deepening opportunity in code nobody touches is a refactor you'll never cash in (the leverage only pays off where you keep editing), so the report stops tidying dormant corners of the repo.

### Patch Changes

- [#763](https://github.com/mattpocock/skills/pull/763) [`77d207e`](https://github.com/mattpocock/skills/commit/77d207ef03219cc603e2832e1159cbdd1c91818e) Thanks [@mattpocock](https://github.com/mattpocock)! - Sharpen `/ask-matt`: the router now covers phase boundaries, the two wayfinder mistakes, and two skills it never mentioned.

  **Phase boundaries.** A **phase** is a chunk of work inside a session (the grilling, the implementation, the QA), and the boundary between two of them is where you decide what to do with the context you've built. The two-bullet `Crossing sessions` section is replaced by a decision tree carrying all five options in order (**continue**, `/clear`, `/handoff`, **subagent**, `/compact`), with the reasoning disclosed in a new `PHASE-BOUNDARIES.md`. Three fixes come with it:

  - **`/handoff` was oversold.** It read as the general bridge between context windows. It's narrow: you need it only when something has to _travel_: a new harness, a new directory, a colleague, or a side task forked mid-phase. What it buys is portability.
  - **`/compact` is the default, not the first reach.** It sits at the bottom of the tree, after the four cheaper or more precise questions above it. Starting there produces a session that's confidently wrong about whatever the summary flattened.
  - **Two branches were missing entirely.** **Continue** is the one to rule out first (it's the only move that keeps the conversation as a primary source rather than a summary of one), and a **subagent** handles anything scoped tightly enough to run AFK.

  Context hygiene's escape hatch now says `/compact` rather than `/handoff` (same harness, same directory, at a boundary, so the handoff clause doesn't apply), and the smart zone figure is updated from ~120k to ~150k tokens.

  **Wayfinder routing.** The two mistakes people most often make with the heaviest, most cognitively demanding flow:

  - **Over-reaching for it.** It's slower and denser than a single grill, so it's flagged as the heaviest flow and reserved for the idea that genuinely won't fit one session. A well-scoped feature belongs on `/grill-with-docs`, not here.
  - **Losing the way at the handoff.** When the map clears, wayfinder hands off, it doesn't build: merge onto the main flow at `/to-spec` (which collapses the map's linked decisions into a buildable plan) rather than looping the map straight into `/implement`. Straight-to-`/implement` is only for efforts that turned out genuinely small.

  **Missing routes.** `/grilling` and `/resolving-merge-conflicts` were absent from the router altogether and are now in it, and `grill-me` splits from `grill-with-docs` on whether you are in a working directory.

- [#502](https://github.com/mattpocock/skills/pull/502) [`44eed54`](https://github.com/mattpocock/skills/commit/44eed545186ffd0263e8004867750b80cfddd215) Thanks [@mattpocock](https://github.com/mattpocock)! - Make `/setup-matt-pocock-skills` friendlier and align the local-markdown tracker with the current spec.

  - **Triage labels** are now asked about only when the `triage` skill is installed, and then as a single recommended-yes question ("keep the default triage labels?") instead of an override interrogation. When `triage` isn't installed, the section, and `docs/agents/triage-labels.md`, are skipped.
  - **External PRs as a request surface** is no longer a setup question. The GitHub/GitLab templates still carry the flag, defaulted off; a user can flip it in `docs/agents/issue-tracker.md` later.
  - **Domain docs** default to single-context without asking; multi-context is only offered when the repo shows monorepo signals.
  - **Local-markdown tickets** are now one file per ticket under `.scratch/<feature>/issues/<NN>-<slug>.md`, never a single combined `tickets.md`. `/to-tickets` and the local issue-tracker template now agree, and the spec file is `spec.md` (not `PRD.md`) to match `/to-spec`.

  Docs pages for `setup-matt-pocock-skills` and `to-tickets` re-synced.

- [#532](https://github.com/mattpocock/skills/pull/532) [`170ad48`](https://github.com/mattpocock/skills/commit/170ad48655825783d0193e850e31a9aac957bb95) Thanks [@mattpocock](https://github.com/mattpocock)! - Reword **`grilling`** for general use. Its description and body no longer scope the interview to a software plan: "this plan" → "this", "enact the plan" → "act on it", and "exploring the codebase" → "exploring the environment". The technique is unchanged; it now reads as a stress-test of any plan, decision, or idea.

- [#593](https://github.com/mattpocock/skills/pull/593) [`a4b2009`](https://github.com/mattpocock/skills/commit/a4b2009a1a3ac9575506c10b4c84f08f9bba7a38) Thanks [@mattpocock](https://github.com/mattpocock)! - Rework **`grilling`** from one-question-at-a-time to round-by-round. It now maps the decision tree and asks the whole **frontier** (every question whose prerequisites are already settled) in a single numbered round, then recomputes the frontier from the user's answers and asks the next round. Same 13 questions land in ~3 rounds instead of 13. Facts the environment can answer are dispatched to background sub-agents so research never blocks the round: only questions downstream of a running exploration wait for it. The session ends when the frontier is empty.

  Every question in a round is emitted in one fixed shape: `❓ **Q1** - **<title>**`, then the body (prose or multiple choices), then the recommendation on its own `➡️` line. A round reads as a scannable numbered list with each recommendation visually separated from the question, so you can answer by number instead of quoting questions back.

  `grill-me`, `grill-with-docs` and `triage` run the frontier a round at a time as well. `triage`'s grill step and `grilling`'s Codex `short_description` now say so instead of describing the old rhythm. The opt-out for one-question-at-a-time (a line in your global `CLAUDE.md`) is unchanged.

- [#752](https://github.com/mattpocock/skills/pull/752) [`c66bdee`](https://github.com/mattpocock/skills/commit/c66bdeeee002d81e3f8b21403c07f9a0d7bea6da) Thanks [@mattpocock](https://github.com/mattpocock)! - Remove six skills from the repo. None of them was in the Claude Code plugin, but all six were installable through [skills.sh](https://skills.sh/mattpocock/skills), which serves every skill in the repo, so this is what leaves that listing, and where each one went.

  Four retired skills, each already absorbed by a skill that does the job better:

  - **`ubiquitous-language`** → **`/domain-modeling`**, which builds and maintains the whole domain model rather than dumping a glossary from one conversation.
  - **`design-an-interface`** → **`/codebase-design`**. Nothing is lost: the "design it twice" technique (parallel sub-agents generating radically different designs, from Ousterhout) ships inside that skill as `DESIGN-IT-TWICE.md`.
  - **`qa`** → **`/triage`** and **`/to-tickets`**.
  - **`request-refactor-plan`** → **`/to-spec`** and **`/improve-codebase-architecture`**.

  And two that were only ever mine, tied to my own machine and never meant for anyone else. The `personal/` bucket goes with them:

  - **`edit-article`**
  - **`obsidian-vault`**, which hardcoded a path to my own Obsidian vault.

  `skills/deprecated/` stays as a bucket, now empty. `skills/in-progress/` is unchanged and is now described for what it actually is: a beta channel, published on purpose, installable one skill at a time through skills.sh.

- [#734](https://github.com/mattpocock/skills/pull/734) [`a2f9333`](https://github.com/mattpocock/skills/commit/a2f9333669ff53db762c87ecda5a15442060a3be) Thanks [@mattpocock](https://github.com/mattpocock)! - Finish the `to-prd` → `to-spec` rename: "spec" is now the only term in the shipped text.

  - **`to-spec`** no longer opens with "you may know this document as a PRD". The parenthetical is dropped from the skill and its docs page. The local-markdown tracker template drops the same hedge.
  - **`code-review`** talks about the originating issue/spec rather than issue/PRD, in its frontmatter description, its two-axis summary, and the spec-source search order. Both READMEs re-synced.
  - **The GitHub and GitLab tracker templates** now say "Issues and specs for this repo live as GitHub/GitLab issues". They had been left on "PRDs" when the local template was updated, so the stale term propagated into every repo they were written into.
  - **`docs/engineering/research.md`** pointed at `https://aihero.dev/skills-to-prd`, a dead slug for the renamed skill; it now links `to-spec` like the other nineteen docs pages do.

  The CHANGELOG and existing changesets still name PRDs where they document the rename itself, which is correct.

## 1.1.0

### Minor Changes

- [#406](https://github.com/mattpocock/skills/pull/406) [`930a450`](https://github.com/mattpocock/skills/commit/930a450089f77a49af09001d955db8452a4b867d) Thanks [@mattpocock](https://github.com/mattpocock)! - Bring the **`ask-matt`** router up to date with the full skill set. It now maps five skills it was missing: **`tdd`** (woven into the main flow as the red-green engine `implement` drives), **`diagnosing-bugs`** (a new "Something's broken" on-ramp, since there was previously no route for a bug), **`domain-modeling`** and **`codebase-design`** (a new "Vocabulary underneath" section), and **`grilling`** (the shared interview primitive). `prototype` is fleshed out as a standalone and the description broadens from "user-invoked skills" to "the skills". A maintenance rule is added to `CLAUDE.md` so any future skill add/rename/remove or flow change triggers an `ask-matt` re-check, beside the existing docs-page re-sync rule.

- [#464](https://github.com/mattpocock/skills/pull/464) [`639df6e`](https://github.com/mattpocock/skills/commit/639df6e7386dfddc739b2aecdeff37a876f2483b) Thanks [@mattpocock](https://github.com/mattpocock)! - Promote and harden **`code-review`**. The in-progress **`review`** skill is renamed to **`code-review`** and moved from `in-progress/` into `engineering/`: it now ships in the plugin, is listed in the top-level and Engineering READMEs (Model-invoked), and has a docs page at `docs/engineering/code-review.md`. The `/implement` skill and docs point at `/code-review`.

  It also gains an always-on **Fowler smell baseline** on its Standards axis: a curated ~12 high-signal "Bad Smells in Code" (Mysterious Name, Duplicated Code, Feature Envy, Data Clumps, Primitive Obsession, Repeated Switches, Shotgun Surgery, Divergent Change, Speculative Generality, Message Chains, Middle Man, Refused Bequest) inlined into `SKILL.md` as a fixed baseline alongside whatever the repo documents, not a new third axis. Two binding rules keep it safe: a documented repo standard overrides the baseline, and every smell is reported as a judgement call, never a hard violation.

- [#464](https://github.com/mattpocock/skills/pull/464) [`639df6e`](https://github.com/mattpocock/skills/commit/639df6e7386dfddc739b2aecdeff37a876f2483b) Thanks [@mattpocock](https://github.com/mattpocock)! - Sharpen **`grilling`** on two fronts.

  **A confirmation gate.** The agent won't enact the plan until you confirm the shared understanding has been reached, turning the skill's existing "shared understanding" completion criterion into an explicit stop-gate. The `description` also recruits the pretrained **`grill`** leading word ("Grill the user relentlessly") to sharpen invocation, and the docs page is re-synced.

  **Facts vs. decisions.** Grilling now splits _facts_ (look them up: explore the codebase) from _decisions_ (put each one to the human and wait for their answer). The old blanket line, "if a question can be answered by exploring the codebase, explore the codebase instead", was written for the live-human case, but once another skill runs grilling inside a resolve-the-ticket frame it read as license to answer _decisions_ autonomously too. Separating the two keeps a grilling agent from racing ahead and answering its own questions.

- [#463](https://github.com/mattpocock/skills/pull/463) [`af6d692`](https://github.com/mattpocock/skills/commit/af6d6922c3e2b5288eef155346cbe319e4ed3bd0) Thanks [@mattpocock](https://github.com/mattpocock)! - Add two adjacent Steering failure modes to **`writing-great-skills`**, both about how language you think of as "off" still steers the agent. **Negation** (the _elephant_) is steering by prohibition: naming what _not_ to do drags the forbidden behaviour into context and makes it _more_ available, not less (_don't think of an elephant_), so the cure is to prompt the **positive**. **Negative Space** (the void) is blindness to the steering done by what you leave _out_: every decision a skill declines is delegated to the agent's priors rather than left neutral, so the cure is to read a draft for its silences and decide each omission deliberately (fill it, or leave it open as a real **branch**). Kept as two entries, not one (they carry different diagnostics and different cures), each a full `GLOSSARY.md` entry plus a `SKILL.md` failure-mode bullet, matching how every other failure mode is carried.

- [`850873c`](https://github.com/mattpocock/skills/commit/850873cd73d5f81826ebf512ad35d2b1e113001f) Thanks [@mattpocock](https://github.com/mattpocock)! - Make the **`prototype`** skill model-invoked, so the agent can reach for it autonomously (and other skills can too). Its description is rewritten around the leading word _prototype_ (throwaway code that answers a design question) with one trigger per branch (state/logic sanity-check, or UI exploration).

- [#409](https://github.com/mattpocock/skills/pull/409) [`0d74d01`](https://github.com/mattpocock/skills/commit/0d74d01cbc64ca27778a49b38599f70c534e76a0) Thanks [@mattpocock](https://github.com/mattpocock)! - Add the **`research`** skill: a small, model-invoked skill that spins up a **background agent** to investigate a question against **primary sources** (official docs, source code, specs, first-party APIs), then leaves a single cited Markdown file wherever the repo keeps such notes. It's delegable reading legwork: you keep working while it reads, and get back a document to grill, plan, or design against. Listed in the top-level and Engineering READMEs (Model-invoked), added to `.claude-plugin/plugin.json`, given a docs page at `docs/engineering/research.md`, and routed as a Standalone in `ask-matt`.

- [#469](https://github.com/mattpocock/skills/pull/469) [`a0329ba`](https://github.com/mattpocock/skills/commit/a0329ba95751f58566ed7ab484475917a68f1629) Thanks [@mattpocock](https://github.com/mattpocock)! - Split the **`to-issues`** skill into a lean **Process** and a **Reference** section, and teach it to handle a **wide refactor**: a single mechanical change (like renaming a column) whose **blast radius** fans across the whole codebase, breaking thousands of call sites at once so no vertical slice can land green. The drafting step now points at two co-located reference blocks: the **Vertical slice rules** for ordinary tracer bullets, and **Wide refactors**, which slices the change by **expand–contract** (expand the new form beside the old, migrate call sites in batches sized by blast radius, then contract the old form away) so CI stays green batch to batch (or, when it can't, only at a final integrate-and-verify issue). The issue body template moves into Reference too.

- [#464](https://github.com/mattpocock/skills/pull/464) [`386d4ff`](https://github.com/mattpocock/skills/commit/386d4ff719a7c420ad1454232d0436b01f1b8c17) Thanks [@mattpocock](https://github.com/mattpocock)! - Unify the planning skills. **`to-prd` is renamed to `to-spec`**: "spec" is now the single through-line term (it still opens with "you may know this document as a PRD" for discoverability). **`to-plan` and `to-issues` are merged into one `to-tickets` skill, and `to-issues` is deleted.**

  `to-tickets` breaks a plan, spec, or conversation into a set of **tickets**: tracer-bullet vertical slices, each declaring its **blocking edges**. That one artifact reads two ways depending on the tracker `/setup-matt-pocock-skills` configured: a **local file** (`tickets.md`) writes the edges as text and you work it top-to-bottom by hand; a **real tracker** writes them as native blocking links, so any ticket whose blockers are done is on the frontier and several agents can run at once. The edges live in the ticket either way. The medium only decides whether anything acts on them in parallel.

  Publishing prefers the tracker's **native sub-issues** for parent → slice and **native blocking edges** for `Blocked by` where the tracker supports them, keeping the `## Parent` / `## Blocked by` body sections as the fallback. The "What to build" template points at where a `/prototype`'s code lives rather than inlining a snippet from it.

  `ask-matt`'s main flow now routes `idea → /to-spec → /to-tickets → /implement`, and there are human-facing docs pages at `docs/engineering/to-spec.md` and `docs/engineering/to-tickets.md`.

- [#464](https://github.com/mattpocock/skills/pull/464) [`0557d57`](https://github.com/mattpocock/skills/commit/0557d57579d9b3d39839fdaf8d4a6542b17539ce) Thanks [@mattpocock](https://github.com/mattpocock)! - Settle wayfinder's place in the docs as a **situational on-ramp**, not the new main entry flow: the grill-led _idea → ship_ chain stays the front door (crowning wayfinder as the default spine is a v2-sized move, not a 1.1). The **`ask-matt`** router now names wayfinder's concrete triggers (a greenfield project or a huge feature build, too big for one session), and the two grill front doors (**`grill-me`**, **`grill-with-docs`**) signpost _up_ to wayfinder for the effort that's too big to hold in one session, so the on-ramp is discoverable from where a reader actually starts.

- [#464](https://github.com/mattpocock/skills/pull/464) [`639df6e`](https://github.com/mattpocock/skills/commit/639df6e7386dfddc739b2aecdeff37a876f2483b) Thanks [@mattpocock](https://github.com/mattpocock)! - Graduate and reframe **`wayfinder`**: the skill for planning a huge chunk of work, more than one agent session can hold. It moves out of `in-progress/` into `engineering/` (plugin entry, top-level + Engineering READMEs under **User-invoked**, a docs page at `docs/engineering/wayfinder.md`, and a route in `ask-matt`), landing as a mature skill. The rename and reframe that got it there:

  - **`decision-mapping` is renamed to `wayfinder`**, invoked as `/wayfinder`. "Decision map" was jargony and inaccurate. Only one ticket type is actually a decision. The reframe charts a route through a foggy problem instead, giving one coherent leading-word frame (**fog of war**, **frontier**, **the map**) rather than an invented term layered on top.
  - **Destination as the leading word.** Wayfinding finds the _way_ to a destination; it doesn't charge at building it. Naming the destination is the first act of charting (it fixes the scope and shapes every ticket), so the map gains a `## Destination` field every session orients to, and triage pins it before any ticket exists.
  - **Plan, don't do.** The map produces **decisions, not deliverables**; it's done when nothing is left to decide before someone builds the thing. An effort can override this in its Notes.
  - **The map is an index, not a store.** A decision lives in exactly one place (its ticket), so the map only gists and links, never restates; graduating fog into a ticket clears the graduated patch so nothing lingers in two places.
  - **Collaborative by default.** The map moves off a local Markdown file onto the repo's issue tracker: a single `wayfinder:map` issue whose tickets are its child issues, one shared URL the team can watch. Sessions load the map at low resolution and zoom into tickets on demand. Wayfinder stays tracker-agnostic (GitHub, GitLab, local-markdown) behind a pointer in `docs/agents/issue-tracker.md`, and `setup-matt-pocock-skills` seeds the "Wayfinding operations" section.
  - **Claim by assignment, not a label.** A session claims a ticket by assigning it to the driving dev (the assignee _is_ the claim), freeing the label vocabulary to `wayfinder:<type>` alone.
  - **Native blocking.** Blocking prefers the tracker's native dependency relationship, which renders the frontier visually in the tracker's own UI so the human sees what's takeable without opening the map. GitHub and GitLab templates spell out the native recipe, with a body-convention fallback.
  - **Fog vs. out of scope, split.** Two plainly-named map sections: `## Not yet specified` (in-scope fog that graduates as the frontier advances) and `## Out of scope` (work ruled beyond the destination, closed, never graduating), so beyond-destination work no longer reads as takeable frontier.
  - **A fourth `task` ticket type.** For literal manual work that blocks a decision (provisioning access, moving data, signing up for a service), the one type that _does_ rather than decides, earning its place by unblocking a decision.
  - **HITL / AFK ticket classification.** Every ticket type is **HITL** (human in the loop: grilling, prototype) or **AFK** (agent alone: research; task is either). A HITL ticket only resolves through the live exchange, so "wait for the human" falls out of the label: a grilling agent that answers its own questions has, by definition, broken HITL. (This fixes students' reports of `/wayfinder` grilling _itself_ instead of the human.)
  - **No-fog early exit restored.** If the opening breadth-first grilling surfaces no fog, the journey is small enough for one session, so it stops and asks how you'd like to proceed rather than building a map nobody needs.

### Patch Changes

- [#464](https://github.com/mattpocock/skills/pull/464) [`639df6e`](https://github.com/mattpocock/skills/commit/639df6e7386dfddc739b2aecdeff37a876f2483b) Thanks [@mattpocock](https://github.com/mattpocock)! - Reshape **`tdd`** into a reference-only skill and add a missing anti-pattern.

  **Reference-only.** The red → green → refactor loop is anchored by leading words the model already holds, so the step-by-step Workflow was largely restating the loop. Dropped the Workflow and per-cycle checklist; folded their one durable idea (vertical slices / tracer bullets) into the Anti-patterns section and a short Rules-of-the-loop list. Introduced **seam** as the leading word for where tests go: test only at pre-agreed seams, confirmed with the user before any test is written. Also dropped the refactor stage: TDD is now red → green; refactoring belongs to the review stage, so the refactor rule and `refactoring.md` moved out (its home is `code-review`).

  **Tautological tests.** Added the tautological-test anti-pattern: a test whose assertion is recomputed the way the code computes it passes by construction and gives zero confidence, distinct from the implementation-coupling anti-pattern already covered. Added as a peer at the same sites: a Philosophy principle (expected values must come from an independent source of truth), a checklist gate, and a BAD/GOOD example pair in `tests.md`.

- [`e00eadb`](https://github.com/mattpocock/skills/commit/e00eadb4bb32c3d5a631ead1a5ed5d6a7c5f74e2) Thanks [@mattpocock](https://github.com/mattpocock)! - Extend the **`triage`** skill to triage external pull requests, treating a PR as an issue with attached code that runs through the same roles and state machine. PRs flow inline alongside issues (gated by a per-repo setup toggle), discovery surfaces only external PRs, the bug-only "reproduce" step is generalized into a single "verify the claim" step, and a redundancy check resolves already-implemented requests to `wontfix` without polluting the out-of-scope knowledge base. `setup-matt-pocock-skills` gains the PRs-as-a-request-surface toggle for GitHub/GitLab.

- [#472](https://github.com/mattpocock/skills/pull/472) [`d869d45`](https://github.com/mattpocock/skills/commit/d869d45afc32beab1c2d1350f8de5e81589512cd) Thanks [@mattpocock](https://github.com/mattpocock)! - Fix **`wayfinder`** hardcoding the issue-tracker doc path, which broke the indirection the rest of the suite relies on.

  `to-issues`, `to-prd`, and `triage` never name a path: they resolve the tracker through the `### Issue tracker` block that `setup-matt-pocock-skills` writes into `CLAUDE.md` / `AGENTS.md`, which points at the tracker doc wherever it lives. Wayfinder instead pinned the literal `docs/agents/issue-tracker.md`, so in a repo that keeps its agent docs elsewhere it silently fell back to the local-markdown tracker, even one whose `CLAUDE.md` clearly declares GitHub issues. It now resolves the doc via that same pointer and reads its "Wayfinding operations" section by name, keeping the indirection consistent across the suite.

## 1.0.1

### Patch Changes

- [`d20ee26`](https://github.com/mattpocock/skills/commit/d20ee2684e2a9442698ac3c1e0f2c5b68c4cf296) Thanks [@mattpocock](https://github.com/mattpocock)! - Make the **`teach`** skill reuse-first. Lessons are now built from reusable **components** in `./assets/`: stylesheets, quiz widgets, simulators, diagram helpers. Reuse is the default: the agent reads `./assets/` before authoring a lesson, builds from what's there, and extracts anything new and reusable into a component rather than inlining it.

## 1.0.0

### Major Changes

- [`47bde84`](https://github.com/mattpocock/skills/commit/47bde84da032afb2e5058f997f3bbca47d321dbd) Thanks [@mattpocock](https://github.com/mattpocock)! - Add the **`ask-matt`** skill: a user-invoked router that points you at the right skill or flow for your situation.

  **Breaking:** `ask-matt` routes over the other user-invoked skills in this repo, so it expects them to be installed.

- [`47bde84`](https://github.com/mattpocock/skills/commit/47bde84da032afb2e5058f997f3bbca47d321dbd) Thanks [@mattpocock](https://github.com/mattpocock)! - Add the shared design skills and rewire existing skills onto them.

  - New **`codebase-design`** skill: the deep-module vocabulary (module, interface, depth, seam, adapter) and the principles for putting a lot of behaviour behind a small interface. The language that previously lived in `improve-codebase-architecture/LANGUAGE.md` now lives here, generalized for reuse across skills.
  - New **`domain-modeling`** skill: actively build and sharpen a project's domain model, stress-testing terms against the glossary and keeping `CONTEXT.md` and ADRs current.
  - `improve-codebase-architecture` now draws its architecture vocabulary from `/codebase-design` and its domain model from `/domain-modeling`.
  - `tdd` now leans on `/codebase-design` for interface-design guidance: its inline `deep-modules.md` / `interface-design.md` notes were removed in favour of the shared skill.
  - `grill-with-docs` now builds the domain model inline via `/domain-modeling`.

  **Breaking:** these skills now depend on the new `codebase-design` / `domain-modeling` skills, so you must install them too.

- [`47bde84`](https://github.com/mattpocock/skills/commit/47bde84da032afb2e5058f997f3bbca47d321dbd) Thanks [@mattpocock](https://github.com/mattpocock)! - Remove the **`caveman`** and **`zoom-out`** skills.

  - `caveman` was a duplicate of another skill I was testing and was never meant to be public.
  - `zoom-out` went unused in practice, so it's been removed from the repo.

  **Breaking:** both skills have been removed.

- [`47bde84`](https://github.com/mattpocock/skills/commit/47bde84da032afb2e5058f997f3bbca47d321dbd) Thanks [@mattpocock](https://github.com/mattpocock)! - Rename the **`diagnose`** skill to **`diagnosing-bugs`**.

  **Breaking:** invoke it as `/diagnosing-bugs`. The old `/diagnose` name no longer exists.

- [`47bde84`](https://github.com/mattpocock/skills/commit/47bde84da032afb2e5058f997f3bbca47d321dbd) Thanks [@mattpocock](https://github.com/mattpocock)! - Replace **`write-a-skill`** with **`writing-great-skills`**.

  - Removed `write-a-skill`.
  - Added `writing-great-skills` (plus its `GLOSSARY.md`), a reference for writing and editing skills well: the vocabulary and principles that make a skill predictable, hunting no-ops down to the sentence level.
  - Exposed `grilling` as a model-invoked skill: the reusable interview loop behind `grill-me` and `grill-with-docs`.

  **Breaking:** `write-a-skill` has been removed; use `writing-great-skills` instead.

### Minor Changes

- [`47bde84`](https://github.com/mattpocock/skills/commit/47bde84da032afb2e5058f997f3bbca47d321dbd) Thanks [@mattpocock](https://github.com/mattpocock)! - Add the **`resolving-merge-conflicts`** skill: a loop for resolving an in-progress git merge or rebase conflict. Standalone, with no dependencies on other skills.

- [`47bde84`](https://github.com/mattpocock/skills/commit/47bde84da032afb2e5058f997f3bbca47d321dbd) Thanks [@mattpocock](https://github.com/mattpocock)! - Rename the skill taxonomy from **Commands / Skills** to **User-invoked / Model-invoked** across the docs, and add `docs/invocation.md` defining the split: user-invoked skills are reachable only when you type them and exist to orchestrate; model-invoked skills can also be reached automatically when the task fits. A user-invoked skill may invoke model-invoked skills, but never another user-invoked one.

### Patch Changes

- [`47bde84`](https://github.com/mattpocock/skills/commit/47bde84da032afb2e5058f997f3bbca47d321dbd) Thanks [@mattpocock](https://github.com/mattpocock)! - Tighten the **`review`** skill: fail-fast ref check, single-sourced rules, and no-op cuts.
