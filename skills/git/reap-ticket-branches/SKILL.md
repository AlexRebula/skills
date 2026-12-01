---
name: reap-ticket-branches
description: "Find local git branches and worktrees left behind by a ticket that was closed or abandoned without a merged PR of its own, and report what is safe to remove. Read-only by default: prints findings and the exact git commands to run. With `--delete` it removes only what it can prove is merged (worktree and local branch together, remote branch only with `--delete-remote`) and reports why it kept anything else. `--scan-merged` prints a short per-repo decision list across one or more repos. Classifies each match via a GitHub PR lookup (merged / open / no PR found) when a GitHub remote is available. Use when told something like \"check for stale branches for ticket 841\", \"clean up leftover worktrees from issue 840\", or via \"/reap-ticket-branches 841\"."
argument-hint: '(--ticket <ref> | --branch <name> | --scan-merged) --repo <path> [--repo <path> ...] [--protect <branch>] [--delete [--delete-remote]]'
---

# Reap Ticket Branches

Closing a ticket that never had a merged PR (superseded, abandoned, fixed a different way) has no natural cleanup trigger the way a PR merge does. This skill fills that gap: given a ticket reference, it finds every local branch or worktree still hanging around because of it, classifies each one against GitHub, and tells you exactly what to run to clean it up. By default it runs nothing destructive. With `--delete` it acts, but only on branches it can prove are merged; see below.

`pr-merged`'s own branch/worktree cleanup step delegates here too (see its `SKILL.md`), so both paths (merged-via-PR and closed-without-a-PR) share one implementation instead of two copies that can drift apart.

---

## Arguments

`/reap-ticket-branches <ticket-ref> --repo <path> [--repo <path> ...]`: scans each given repo for a branch whose name contains `<ticket-ref>`'s trailing digits as a delimited segment (`841` matches `fix/841-foo`, not `fix/8410-foo` or `fix/1841-foo`). Accepts a bare number or a prefixed one (`#841`, `tracker#841`): only the digits are used.

`/reap-ticket-branches --branch <exact-name> --repo <path>`: skip matching, report on this one branch. Used internally by `pr-merged` when it already knows the branch.

At least one `--repo` is required. Pass one per repo you want scanned; there is no config file and no auto-discovery of repos you didn't name.

A repo's own dedicated worktrees (created via `git worktree add`) are found automatically: `git worktree list` already reports every worktree linked to that repository, wherever it lives on disk, so there is nothing extra to configure for the common "a worktree per ticket, in a sibling folder" layout.

---

## Step 1: Run the script

```sh
npx tsx "{{SKILLS_ROOT}}/scripts/reap-ticket-branches.ts" --ticket <ticket-ref> --repo <path>
```

(repeat `--repo` for more than one repo; substitute `--branch <name>` for `--ticket <ticket-ref>` in direct-branch mode)

The script is read-only. It prints, for every match:

- the branch name, short commit, and which repo it is in
- whether it lives in a dedicated worktree (and that worktree's path)
- whether it is the branch currently checked out there (if so, no delete command is offered: switch away first)
- its GitHub PR state, one of:
  - **merged via PR #N**: safe to delete with `git branch -d`
  - **open PR #N, never merged**: a real PR is still sitting open against this abandoned work; consider closing it, not just deleting the branch
  - **closed PR #N, never merged**: closed without merging
  - **no PR found**: never pushed, or pushed and never opened as a PR
  - **PR state unavailable**: no `gh`, no auth, or no GitHub remote on this repo; only the git-level finding is reported
- the exact command(s) to run for that finding

---

## Deleting what is provably merged (`--delete`)

`--delete` is what `pr-merged` uses. For each match it removes the clean worktree (never forced) and the local branch together, or neither, and only when the branch is **provably merged** by any one of three proofs:

1. its tip is already contained in the default branch;
2. its tip is exactly the head commit of a merged PR;
3. every commit on it is patch-equivalent to a commit already in the default branch: each commit matches one there by patch (`git cherry`, the rebase and cherry-pick case), or the branch's combined change matches one default-branch commit's patch id (the squash-merge case). Patch comparison catches squash-merged and rewritten-history branches that plain ancestry misses. One commit found nowhere else makes the proof fail.

The remote branch is deleted only when you also pass `--delete-remote`, and then only if the remote copy is the same commit as the local branch or is already in the default branch. Without the flag no remote branch is ever touched.

It keeps and explains: a branch with an open PR (an open PR beats an older merged one, so a reused branch is never reaped), a protected branch, a dirty worktree, the checked-out branch, and any branch with commits found nowhere else. Protected branches are `main`, `master`, `develop`, `trunk`, the repo's default branch, anything passed with `--protect <branch>` (repeatable or comma-separated) and anything in the `REAP_PROTECTED_BRANCHES` environment variable. Name a long-lived automation branch that looks idle between runs with `--protect`.

```sh
npx tsx "{{SKILLS_ROOT}}/scripts/reap-ticket-branches.ts" --branch <name> --repo <path> --delete [--delete-remote] [--protect <branch>]
```

The local branch is removed with a force delete, and only after a proof above: the safe delete compares against the local checked-out branch, which is usually behind origin right after a merge, so it would refuse a branch origin already contains. If the branch delete is refused after the worktree was removed, the worktree is put back, so a step never leaves half a cleanup. Anything it keeps is yours to judge; never force-delete a kept branch by hand without confirming it is really abandoned.

---

## Scanning repos for leftovers (`--scan-merged`)

A read-only decision list over one repo, or over a list of repos (repeat `--repo`). No ticket or branch name needed.

```sh
npx tsx "{{SKILLS_ROOT}}/scripts/reap-ticket-branches.ts" --scan-merged --repo <path-a> --repo <path-b> [--protect <branch>]
```

Per repo it prints only four kinds of line, and "nothing to remove or decide" when there are none:

- `REMOVE`: a provably merged branch, with the proof used (and its worktree, if it has a clean one). Safe to remove.
- `UNIQUE`: a branch with commits found nowhere else, with the commit count and the age of the last commit. Your call: ship, rebase or drop.
- `DIRTY`: a worktree with uncommitted changes, with the first few changed files.
- `DETACHED`: a detached worktree, with its purpose when it can be inferred (from a folder name like `deploy` or `preview`, else the commit it sits on).

Branches with an open PR, the protected branches and the branch checked out in the main working copy are live work and are not listed. Add `--delete` (and optionally `--delete-remote`) to the same command to remove the `REMOVE` entries; the `UNIQUE`, `DIRTY` and `DETACHED` lines are always yours to decide, never an automatic action.

## Step 2: Review and run the recommended commands (report-only mode)

For a **merged** branch, the script recommends the safe `git branch -d` (refuses if somehow still unmerged, which would be worth investigating on its own).

For every other state (open, closed-unmerged, no PR, or unavailable), the script prints both the safe `-d` attempt and the force `-D` fallback, explicitly labeled as needing your own confirmation that the branch really is abandoned before running it. Never run the `-D` line automatically; read the classification first.

If a worktree remove command is listed, run it before the branch delete: `git worktree remove` on a path git still considers checked out will fail on its own, so ordering matters.

---

## Step 3: Report back

State which branches/worktrees were found, what was actually removed (or left for the user to confirm), and any that were skipped because they were checked out at scan time.
