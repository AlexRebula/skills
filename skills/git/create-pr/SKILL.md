---
name: create-pr
description: Prepare a branch for a pull request. Verify branch hygiene, run the quality gate, create the PR with a well-formed description via the gh CLI, and optionally request a review. Use when asked to "create pr <branch>", "open a PR for <branch>", or "create a pull request".
---

# Create PR

Covers two phases:

- **Phase 0: Branch hygiene**: every commit belongs to the branch's stated purpose; quality gate passes.
- **Phase 1: PR creation**: PR created via `gh pr create` with a complete description; review optionally triggered.

## Configurable defaults (read before using)

Six points in this workflow are opinionated. They are called out inline with **⚙️ Configurable** labels.

| # | Default behaviour | What to override |
| --- | --- | --- |
| 1 | Branch prefixes: `feature/`, `fix/`, `chore/`, `refactor/`, `docs/` | Add or remove prefixes to match your conventions |
| 2 | Quality gate command: the repo's smart (affected-only) gate when it has one, for example `npm run check:verify:smart`; otherwise `npm run check:verify` | Replace with any command that exits 0 on pass |
| 3 | The PR is opened as soon as the work is ready: the PR is where the owner reviews | Pass `ask-first` to wait for approval before creating it |
| 4 | PR description uses `.github/pull_request_template.md` if present; falls back to a conventional set of sections | Provide your own template or skip the fallback |
| 5 | PR title format: `<type>(<scope>): <short description>` (conventional commits) | Replace with your team's format |
| 6 | Base branch: `main` (detected; falls back to `main` if detection fails) | Pass a different base branch name if needed |

---

## Arguments

`/create-pr <branch>`: branch to create the PR for. Required. Ask if omitted.  
`/create-pr <branch> skip-hygiene`: skip Phase 0 (use when hygiene was already done in this session).  
`/create-pr <branch> request-review`: trigger a review bot after PR creation.  
`/create-pr <branch> ask-first`: wait for explicit approval in Phase 1 Step 4 before creating the PR.  
`/create-pr <branch> auto-approve`: accepted for older callers; creating without waiting is now the default.  
`/create-pr <branch> draft`: create the PR as a draft (adds `--draft` to Step 6's `gh pr create`) rather than ready-for-review. Used by `/wip-sweep`'s T4, which passes this by default — a WIP-sweep PR must not open ready-for-review unless the caller asked for `ready` (in which case `/wip-sweep` simply omits `draft`).  
`/create-pr <branch> <owner>/<repo>`: if the repo cannot be inferred from context.

---

## Phase 0: Branch hygiene

> Skip this phase if `skip-hygiene` was passed.

### Step 1: Identify the branch's working set

```sh
gh repo view --json nameWithOwner --jq '.nameWithOwner'
DEFAULT_BRANCH=$(gh repo view --json defaultBranchRef --jq '.defaultBranchRef.name' 2>/dev/null || echo 'main')
git log ${DEFAULT_BRANCH}..<branch> --oneline
```

Save `$DEFAULT_BRANCH`: use it in place of `main` throughout Phase 0 and Phase 1.

Note every commit on the branch. This is the working set for the rest of Phase 0.

### Step 1a: Check the branch name carries its ticket number

The expected name is `<type>/<YYYYMMDD>-<issue>-<slug>`, with `<issue>` prefixed by the tracker's short name when the ticket lives in another repo. Linking the PR to its issue reads the number from here.

- Repo with `scripts/branch-name.mjs`: run `node scripts/branch-name.mjs check <branch>`. If it fails, do not open the PR: show its message and the `git branch -m` command, and rename once the ticket number is known.
- Any other repo: if the name has no ticket number, warn in one line and carry on.

### Step 1b: Verify the branch is not stacked on another open PR

The single most common snowball trigger is a branch cut from another branch that is
still in review: the child can't merge until the parent does, and review debt compounds.

```sh
git fetch origin ${DEFAULT_BRANCH} --quiet
# Commits unique to this branch (not yet on the base):
git log --oneline origin/${DEFAULT_BRANCH}..<branch>
# Heads of all other open PRs:
gh pr list --state open --json number,headRefName,headRefOid
```

Compare: if any open PR's `headRefOid` appears in the `git log origin/${DEFAULT_BRANCH}..<branch>`
output, this branch is **stacked** on that PR's branch.

**If stacked, stop and surface it:**

> "This branch is stacked on `<other-branch>` (PR #<N>), which hasn't merged yet.
> Stacking is the fastest path to a PR snowball. Options:
> (a) merge PR #<N> first, then rebase this branch onto `${DEFAULT_BRANCH}`;
> (b) if the dependency isn't real, rebase this branch directly onto `${DEFAULT_BRANCH}` now."

Do not create the PR until the branch is based on `${DEFAULT_BRANCH}`, unless the user
explicitly accepts the stacked dependency.

### Step 2: Verify every commit belongs on this branch

Read the branch prefix to determine the stated purpose:

| Prefix      | Purpose                                   |
| ----------- | ----------------------------------------- |
| `feature/`  | New functionality                         |
| `fix/`      | Bug fix                                   |
| `chore/`    | Tooling, config, dependencies, docs       |
| `refactor/` | Code restructure with no behaviour change |
| `docs/`     | Documentation only                        |

> **⚙️ Configurable (branch prefixes):** Add or remove prefixes to match your conventions. A common addition is `data/` for data-file-only changes (e.g. seed or fixture updates). That prefix is not included by default because it is specific to projects that version their data files in the repository.

For each commit, decide: does it relate to the branch's stated purpose?

- A `chore:` commit on a `feature/` branch is **fine** if it enables the feature (adding a barrel export, bumping a required dependency).
- It is **not fine** if it is unrelated (bumping a linter version on a feature branch, fixing a typo on a chore branch).

**If unrelated commits are found:**

1. Identify the correct branch prefix for each unrelated commit.
2. Check whether a branch for that purpose already exists. If yes, cherry-pick onto it. If no, create a new branch from `$DEFAULT_BRANCH`.
3. Remove the commit from the original branch via interactive rebase.
4. Force-push the original branch, **only after confirming no open PR exists for it**. If a PR already exists, ask the user before force-pushing; force-pushing rewrites history and invalidates outstanding review threads.

```sh
git rebase -i ${DEFAULT_BRANCH}
git push --force-with-lease origin <branch>
```

### Step 3: Run the quality gate

**The same tree is never gated twice.** A gate run costs minutes. Decide which case you are in, in this order, and do only what that case says (Steps 1 and 2, the branch checks, always run):

1. **The repo's `package.json` has a `gate:full:status` script.** Run `npm run gate:full:status`. If it exits 0 for HEAD, the gate is done: skip the command below and Step 3b's run. If it exits 1, do not run the smart command below: go straight to Step 3b and run `gate:full` once (a full pass also covers the smart gate).
2. **No `gate:full:status` script, and the pre-push hook already ran its gate and passed for this exact HEAD earlier in this session.** The gate is done: skip the command below and quote the hook's output in the report.
3. **Otherwise**, run the gate command below once.

Say which case applied in the final report.

> **⚙️ Configurable (quality gate command):** The command below is a typical example. Replace it with your own gate command, and prefer its smart (affected-only) mode when the repo has one: run the full gate only when the owner asks, or once per PR in a repo with a two-tier gate (Step 3b). A quality gate is any command that exits 0 when formatting, linting, type-checking, and tests all pass. Common alternatives:
>
> - `npm run lint && npm run typecheck && npm test`
> - `pnpm check`
> - `make ci`

```sh
# Replace with your project's quality gate command (smart mode when it has one)
npm run check:verify:smart
```

Do not continue to Phase 1 if the gate fails. Fix the failures first.

#### Step 3b: Full gate, once per PR (repos with a two-tier gate)

If the repo's `package.json` has a `gate:full:status` script, the full gate must have passed for this exact tree before the PR opens:

```sh
npm run gate:full:status   # exit 0 + "full gate: PASSED for tree <hash>"; exit 1 when missing
```

If it exits 1, run `npm run gate:full` first (it runs the full gate and records the stamp; it takes minutes, so run it in the background) and re-check. Do not open the PR until `gate:full:status` exits 0. Keep the short tree hash from its output for the checklist. A commit made after the stamp, while the PR is not open yet (even a review fix), needs a new full run. **Once the PR is open, no commit does**: not a conflict resolution, not a merge from the base branch, not a review fix. Commit and push, and let the pre-push hook gate it; run the full gate again only when the owner asks. Repos without `gate:full:status` skip this step. If the repo has no commits to stamp or the tree is dirty, commit first.

**Cheapest order: full gate before the push.** A full pass also records the stamp the pre-push hook checks, so running `npm run gate:full` before the branch's first push makes the push skip its gate, and Step 3 skips too: the PR costs one gate run, not two or three. When the branch is not pushed yet, run `gate:full` first (this is Step 3 case 1), then push, then go on to Phase 1.

---

## Phase 1: PR creation

> **Note:** `DEFAULT_BRANCH` is set unconditionally here so Phase 1 works correctly even when Phase 0 was skipped via `skip-hygiene`.

```sh
DEFAULT_BRANCH=$(gh repo view --json defaultBranchRef --jq '.defaultBranchRef.name' 2>/dev/null || echo 'main')
```

### Step 4: Open it without waiting

The PR is the review, so do not ask for approval before creating it. Wait only when `ask-first`
was passed, the user said not to open it yet, or the repo's own instructions require approval.
Do not create one while the work on the branch is still unfinished.

### Step 4b: Skills sync check (automatic)

Run immediately before building the PR description. Skip silently if no locally installed skill files are in the diff.

Check the branch diff for any locally installed or hand-authored skill files. Match any
`skills/<name>/SKILL.md` shape, not just one specific install path — a skill can land at
`.agents/skills/`, `.claude/skills/`, or a project's own `skills/` folder, and this check
must catch all of them:

```sh
git diff main..<branch> --name-only | grep -E '(^|/)skills/[^/]+/SKILL\.md$'
```

If any skill file appears in the diff, **stop before building the PR description** and
surface it as a decision point rather than only leaving a checklist item for later — a
skill file that ships hand-authored inside a consuming project's repo, with no
corresponding canonical-repo change, is a real recurring failure mode here (a skill ends
up project-specific, sometimes leaking private issue numbers or private-repo paths,
because it was never written with a generic audience in mind):

1. Extract the skill name(s) from the path.
2. Ask the user directly: should this skill actually live in, and be authored generically
   in, the canonical skills repo (with this project installing it, not hand-carrying its
   own copy)? If yes, do that now, in this same session, before continuing this PR —
   remove the file from this branch once it's properly installed from the canonical repo
   instead.
3. If the user confirms the file should stay local to this project for now, add a
   mandatory checklist item to the PR description (Step 5):
   ```
   - [ ] Sync `<skill-name>` changes to the canonical skills repo, generalize any project-specific references (paths, issue numbers, private-repo names), then run `npx skills@latest update <skill-name>` to reinstall
   ```
   and warn the user before creating the PR:
   > "This PR edits a locally installed skill. The canonical skills repo must receive the same change, generalized for any project. The checklist item above is mandatory. Do not merge without completing it."

### Step 5: Build the PR description

Check for an existing template:

```sh
cat .github/pull_request_template.md 2>/dev/null
```

**If a template exists:** fill every section with actual content derived from the branch commits and conversation context. Never leave a section empty or with placeholder text.

**If no template exists**, use this fallback structure and fill it completely:

> **⚙️ Configurable (fallback PR template sections):** These fields are a widely useful default. Replace or extend them to match your team's conventions.

```md
## What does this PR do?

<one paragraph: the concrete deliverable>

## Why

<reason this change is needed: link to an issue, roadmap entry, or prior conversation>

## Mergeable bar

<the done condition, agreed before review opens: what must be true to merge, and which
review threads are blocking vs tracked-deferred vs won't-fix. Reviewers apply THIS bar.>

## Type of change

- [ ] New feature
- [ ] Bug fix
- [ ] Refactor (no behaviour change)
- [ ] Chore / docs / config

## Checklist

- [ ] Quality gate passes
- [ ] Full gate passed for this exact tree (`<short tree hash>`), only when the repo has `gate:full:status`
- [ ] Tests added or updated where applicable
- [ ] No secrets or credentials in changed files

## Notes for reviewer

<anything non-obvious the reviewer should check first>
```

**PR title format:** `<type>(<scope>): <short description>` (mirrors the conventional commits convention).

> **⚙️ Configurable (PR title format):** Conventional commits titles are widely used but not universal. Replace with your team's format if needed.

**The `## Mergeable bar` section is mandatory and must be filled before the PR is opened.**
If a `.github/pull_request_template.md` exists but has no equivalent section, append the
Mergeable bar block above to the body. A PR with no stated done-condition is the root cause
of review escalation: threads multiply with no exit condition. Do not open the PR without
it, unless the user explicitly waives the requirement. See
`raw/reference/pr-snowball-mitigation.md` (guardrail #4).

### Step 6: Create the PR

**Do not use the GitHub web UI to create the PR.** The UI pre-fills the template structure but leaves every section empty, requiring manual content entry and producing inconsistent descriptions. Always create via `gh pr create`.

```sh
gh pr create \
  --title "<type>(<scope>): <short description>" \
  --body "<filled description from step 5>" \
  --base ${DEFAULT_BRANCH} \
  --head <branch>
```

**If `draft` was passed**, add `--draft` to the command above. Verify the result rather than trusting the flag silently worked — `gh pr view <N> --json isDraft` — and if it's somehow `false` anyway, convert it explicitly (`gh pr ready <N> --undo`) before reporting back. A caller that asked for a draft (most notably `/wip-sweep`'s T4, which does by default) must never receive a ready-for-review PR instead. When `draft` was not passed, the PR is ready for review.

> **⚙️ Configurable (base branch):** `DEFAULT_BRANCH` is detected automatically in Phase 0. If detection fails it falls back to `main`. Override as needed (`master`, `develop`, `trunk`, etc.).

Save the PR number from the command output.

### Step 6b: Link the PR to its issue (automatic)

Call `/link-pr-to-issue <PR-number> <owner>/<repo>` now, unconditionally — don't wait for merge.
It resolves the issue from the branch name and either adds a non-closing `Refs #N` reference
(same-repo) or posts a linking comment on the issue itself (cross-repo); see its own SKILL.md for
the full resolution and linking logic, not duplicated here. If it reports no ticket number found,
that's expected for ticket-less PRs (chores, docs fixes) — nothing further to do.

Never write `Closes`, `Fixes` or `Resolves` in a PR body yourself, here or in Step 5. They close the issue
when the PR merges, before its acceptance boxes are checked. Use `Refs #N`; `pr-merged` closes the
issue afterwards, only when `check-pr-link` shows nothing is left.

### Step 6c: Post the branch review's findings (automatic)

If `/review-pr --branch` ran on this branch, its findings are in the branch's findings file:

```sh
FINDINGS="$(git rev-parse --git-common-dir)/review-findings/$(echo <branch> | tr '/' '_').md"
```

**If the file exists:**

1. Check every row has its `Fixed in` cell filled: a commit hash, or `not fixed: <reason>` that the user agreed to. Fill any you can from this session's commits. A blocking finding with an empty cell means the PR should not have been opened: say so to the user.
2. Post it as a comment on the PR, headed with a sentence saying this review ran before the PR existed:

   ```sh
   gh pr comment <PR-number> --repo <owner>/<repo> --body-file "$FINDINGS"
   ```

3. Check the comment is there (`gh pr view <PR-number> --json comments`). Only then move the file aside, so a later PR on the same branch does not post it again: `mv "$FINDINGS" "$FINDINGS.posted"`.

If posting fails (for example GitHub returns a server error), keep the file and tell the user: the PR has no record of its review until the comment is posted.

**If there is no file** and the branch changes code, say in the report that no pre-PR review record was found for this branch. Do not invent one.

The PR description may summarise the review, but the summary does not replace the comment: a reviewer looking at the PR's conversation should see that a review happened, what it found, and which commit fixed each finding.

### Step 7: Trigger a review (optional)

> **Only run this step if `request-review` was passed.** Requires a GitHub Copilot subscription with the code review feature enabled. If you use a different review bot (e.g. CodeRabbit, Graphite), adapt this step accordingly.

Check whether the review bot was automatically added:

```sh
gh pr view <PR-number> --json reviewRequests --jq '.reviewRequests[].login'
```

If `github-copilot[bot]` already appears, skip this step.

If not, trigger it manually via the GitHub UI: **PR → "Reviewers" → "Request" → Copilot**

There is no reliable CLI or API path for requesting a bot review. The GitHub UI is required.

Stop here. Do not respond to review threads in this skill. Use `/respond-pr-review <PR-number>` when you are ready to address the review.

Once the PR merges, run `/pr-merged <PR-number> <owner>/<repo>` to verify the merge, close any linked issue, and clean up the local branch. This skill does not do that cleanup itself — see `/pr-merged`'s own SKILL.md.

---

## Output

Report back with:

- Phase 0 result: any commits moved or flag to skip hygiene next time
- Quality gate result: pass / fail (if fail: what failed)
- Full gate: the tree hash it passed for, or "not applicable" (no `gate:full:status` script)
- PR URL and number
- Draft or ready-for-review — always state which, not just when `draft` was passed
- Whether a review was triggered
- The branch review's findings: posted (link to the comment), not posted (why), or no findings file for this branch
