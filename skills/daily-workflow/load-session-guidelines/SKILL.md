---
name: load-session-guidelines
description: >
  Load all session guidelines in one go: Karpathy coding rules, OSS quality
  standards (public + private), PR conventions, and the review and approval
  rules. Run at the start of every session before any user task. Designed to
  be minimal: no full file ingestion, only inline rules and access checks.
disable-model-invocation: true
---

# Load Session Guidelines

Runs nine steps in sequence. Keep each step minimal.

## Step 1: Karpathy guidelines

Run `/karpathy-guidelines`. Confirm rules are active for the session.

## Step 2: OSS quality standards

Run `/load-oss-standards`. This verifies access to the configured standards repos and carries
the inline rules for the session.

Print the health table. If private is inaccessible, log ⚠️ and continue.
Public rules still apply.

## Step 3: PR conventions (inline, always active)

Apply these rules to all PRs in this session. Do not load any file: these are carried inline.

**PR body template:**

```markdown
## What does this PR do?
<!-- Delete if self-evident from title -->

## Why
<!-- Delete if self-evident from title -->

## Type of change
- [ ] Feature: new section, component, or page
- [ ] Fix: bug fix or regression
- [ ] Chore: tooling, config, dependency update
- [ ] Docs: markdown only
- [ ] Data: data/tasks.json changes only

## Checklist
- [ ] All changes are on a branch: no direct commits to `main`

## Notes for reviewer
<!-- Delete if none -->
```

**Branch naming:**

| Prefix | Use for |
|---|---|
| `feature/` | New functionality |
| `fix/` | Bug fixes |
| `chore/` | Tooling, config, deps, Dependabot bumps |
| `docs/` | Markdown only |
| `data/` | data/tasks.json changes only |
| `refactor/` | Refactoring |
| `test/` | Tests only |
| `style/` | Style/formatting only |
| `claude/` | AI agent sessions |

Never push directly to `main`: every change goes through a branch and PR.

## Step 4: The pull request is the review (always active)

On a branch, commit and push without asking for approval of each commit, then open the PR with
`/create-pr`. The owner reviews the diff there and merges. Say in the PR what was not verified.

Still ask first, every time, before:

- creating a new branch (the owner OKs the name; approving the work that needs it counts);
- applying a migration to a live database (run it as a dry run first and show the result);
- publishing a canary or release, or deploying;
- deleting a remote branch.

Never commit to `main` and never merge. Where a repo's own instructions are stricter, they win.

## Step 5: Reporting conventions (always active)

Apply this rule to every response in this session without exception:

**Always qualify branch names, PR numbers, and issue numbers with the full `org/repo` name.**

| Wrong | Correct |
|---|---|
| branch `chore/foo` | `myorg/myrepo` branch `chore/foo` |
| PR #42 | `myorg/myrepo` PR #42 |
| issue #7 | `myorg/myrepo` issue #7 |

Never reference a branch, PR, or issue without its `org/repo` qualifier.
The reader must never have to guess which repository is being discussed.

## Step 6: Skills update policy (always active)

When writing or updating a skill in this session:

**Skills must contain no private or project-specific information.** A skill that references
private repo names, personal org names, internal GIDs, or workspace-specific identifiers
cannot be published to a public skills repo. Every skill must be written so that any user
on any project can adopt it by substituting their own values.

Before committing any skill change, verify:
- [ ] No private org or repo names (replace with `myorg/myrepo` or a configurable placeholder)
- [ ] No personal email addresses, GIDs, or account identifiers
- [ ] Any project-specific paths or commands are marked as **⚙️ Configurable**

## Step 7: Skill authoring: no inline scripts (always active)

**Multi-line shell belongs in a script file, never inlined in SKILL.md.**

- Anything longer than a single command goes in `scripts/<name>.sh` beside SKILL.md. SKILL.md
  calls it and documents its arguments, output sections and exit codes.
- A single command may stay inline. A one-liner the developer reads and approves before running
  is documentation, not a script, and steps that check out, merge, push or delete **should**
  stay inline so each is approved individually rather than executed in an uninspectable batch.
- **Never write `&&`-chained, backslash-continued blocks.** They are unreviewable and
  undebuggable: no line numbers, no way to run one step in isolation, and a failure anywhere
  silently kills the rest of the chain.
- Scripts must be legible to a human: `#!/usr/bin/env bash`, a header comment giving
  purpose/usage/exit codes, named functions, quoted variables, one command per line, `--help`.
- **Never duplicate the same logic in two code blocks in one SKILL.md.** If two phases need it,
  it is a script that takes arguments. Duplicated blocks drift out of sync.
- Before claiming a script works, run it: against a real repo or a throwaway fixture that
  exercises the failure paths, not just the happy path.

**Why:** SKILL.md is simultaneously agent instructions and a document a human reviews and debugs.
Inline chained blocks fail the human half completely.

Reference implementation: `skills/git/sync-branches` (`scripts/triage.sh` holds the logic,
SKILL.md documents and calls it, and the destructive phases stay inline as single commands).

## Step 8: Quality gate (always active)

In any repo, run the repo's **smart gate** whenever it has one. A smart gate runs only the checks that the changed files trigger. It is usually the script whose name says `smart` (for example `npm run check:verify:smart`), or the one the repo's pre-push hook and CI run. Find its name in the repo's `package.json` scripts and in its AGENTS.md.

Run the full gate only when the owner asks for it, or when the repo has no smart gate. This applies to every agent and every skill that runs a quality gate. One standing exception: a repo with a `gate:full:status` script requires one full pass per PR (see `create-pr`, Step 3b). Run it once, with `npm run gate:full`, before the branch's first push; its stamp lets the push and `create-pr` skip their own runs.

**Never run a gate twice for the same tree.** In a repo whose pre-push hook runs the gate, each push costs a run. Read the hook before relying on it: some only check the branch name, and there the gate runs only when you run it. While working, run only the tests of the folders you changed and the typecheck; commit as often as you like; push when the work is finished, not after each step. When the work is split into batches, push once per batch.

**Why:** the full gate rebuilds everything and can take many minutes. The smart gate is the one that decides whether a push and a PR pass, so running the full gate beyond the once-per-PR run adds waiting without adding safety.

## Step 9: Work in batches (always active)

When there are several related tickets, build them as a batch of about three to five:

- One branch and one PR per repo per batch, listing the tickets it covers (`Refs #N`;
  `/pr-merged` closes them).
- Ask all product and data questions in one round at the start. Engineering choices are yours;
  list them in the PR. Live data, deletions and anything visitors see stay the owner's calls.
- Check each ticket against the code as part of building it, not in a separate audit round.
- Run `/review-pr --branch` once, after every ticket in the batch is built, and fix its blocking
  findings before opening the PR.
- One canary per package per batch, and each consuming app bumps once.
- One comment per ticket when the batch PR opens: what was done, what is left. No mid-work
  status comments.
- Something new found mid-batch joins it only if it takes under about an hour; otherwise open a
  ticket for the next batch and keep going.

## Done

Confirm: "Session guidelines loaded ✓" then proceed with the user's task.
