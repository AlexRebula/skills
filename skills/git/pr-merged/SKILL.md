---
name: pr-merged
description: Post-merge cleanup for one or more PRs you've already merged on GitHub. For EACH PR, in the same way, verifies it shows MERGED, links it to every related issue (branch ticket number, closing keywords and issue references in the title, body and commits) with a comment, closes the issues the PR finished, then removes the local branch, its worktree and the remote branch (only when provably merged and clean), prunes remote-tracking refs, and fast-forwards the base branch. Accepts several PR numbers or URLs, or "all PRs in this session". Use when told something like "pr <N> merged, clean up", "PRs 70, 71, 72 merged", or via "/pr-merged <N> [<N> ...]". Same routine as create-pr's own post-merge cleanup, extracted so it can run standalone in a fresh session.
argument-hint: '<PR-number|URL> [<PR-number|URL> ...] [<owner>/<repo>]'
---

# PR Merged — Post-Merge Cleanup

Runs after you've merged PRs on GitHub. Per PR it does the whole job, in this order: verify merged, link and close every related issue, delete the local branch, worktree and remote branch, prune refs, fast-forward the base branch. Nothing is left for you to do by hand: a merged PR that leaves a branch, a worktree or an unlinked issue behind is a bug in this routine.

`create-pr`'s own post-merge step delegates here. Step 4 delegates to `reap-ticket-branches --delete` (one implementation shared with the "issue closed without a merged PR" path); edit the deletion rules there, not here.

---

## Arguments

`/pr-merged <PR> [<PR> ...] [<owner>/<repo>]`: one or more PR numbers or full PR URLs, separated by spaces or commas. A URL carries its own repo, so a list may mix repos; a bare number takes the explicit `<owner>/<repo>` if given, else the repo inferred in Step 1.

`/pr-merged all PRs in this session` (or "every PR we opened"): build the list yourself from this conversation (every PR opened, pushed to or reported merged here, with its repo), say the list back in one line, then run it. Never guess a number that is not in the conversation.

**Every PR in the list gets the identical full procedure below.** Do not do fewer steps for the second PR than for the first, do not skip the issue linking or the branch cleanup because "it is a batch", and do not stop the batch when one PR fails (not merged, no issue, a branch kept): record it and go on. Group by repo only for Step 6 (one fast-forward per repo, after all its PRs). End with the Step 7 table.

If invoked by the trigger phrase and no PR number is stated or inferable, ask for it.

---

## Step 1: Identify the PR and repo

For each PR: use the URL's repo, or the explicit `<owner>/<repo>`, or infer it from `git remote get-url origin` or the conversation. If both are silent or conflict, ask; never guess between two repos.

---

## Step 2: Verify merged (mandatory, per PR)

```sh
STATE=$(gh pr view <N> --repo <owner>/<repo> --json state --jq .state)
[ "$STATE" = "MERGED" ] || { echo "PR #<N> is $STATE, not merged: skipping this PR"; }
```

Then, only if merged: `gh pr view <N> --repo <owner>/<repo> --json mergedAt,headRefName,baseRefName,title,body,commits`. Save `headRefName` and `baseRefName`. A PR that is not `MERGED` gets no later step at all (no issue closing, no deletion); report its real state and continue with the rest of the list. Never chain a deletion after the state check with `&&`: `gh pr view` exits 0 for an open PR.

---

## Step 3: Link and close ALL related issues

A PR is linked to **every** issue it relates to, not just one. Build the set per PR:

1. The ticket number in the branch name, per `link-pr-to-issue` Step 2 (an 8-digit `YYYYMMDD` date prefix is not a ticket number).
2. Every issue reference in the PR title and body, and in the PR's commit messages: `Closes|Fixes|Resolves|Refs|Part of|Implements #N`, `owner/repo#N`, and full issue URLs.
3. Any issue in the PR's repo or its tracker repo (`.issue-tracker-config.json`) whose body or comments already cite this PR.

For **each** issue in the set:

- Run `/check-pr-link <N> <owner>/<repo>` for every issue, even one that is already closed. A skipped call is a failure of this step, not a shortcut: the closed state of an issue says nothing about whether its boxes were met. If it reports **not linked**, run `/link-pr-to-issue` for that issue (a non-closing `Refs #N` reference same-repo, never a closing keyword; an issue-side comment `Implemented by <owner>/<repo>#<N>` cross-repo). A merged PR must leave a link on every one of its issues.
- Then decide open or closed on the issue's own state of work: **close** it (with a one or two sentence summary comment and the fully-qualified PR link) when nothing remains, meaning every acceptance box is done or the PR says it finishes the ticket; **leave it open** with a comment saying what shipped and what is left when the PR delivered only a part. Never close an issue whose boxes are still open just because a linked PR merged; never leave one open that the PR finished.
- Check every unticked box yourself, then tick it with its evidence: a test or command you ran, a line in the PR, or what you saw in a browser. A merged PR is not evidence. By default a box worded for a person (a browser check, a check on the deployed site, "verified by the repo owner") is yours too: open the page in a browser, look, take a screenshot, and tick it. With each tick, say in plain words what you checked. The one exception: the repo's own instructions (its `AGENTS.md`, `CLAUDE.md` or equivalent) keep that check for a person. Then leave it unticked, keep the issue open, and name who owns it in the comment.
- When a part sits behind a sign-in, ask the owner once to sign in in the browser, then carry on (never type a password yourself). If they don't, or a check cannot be made for another reason, leave that box unticked, keep the issue open, and say in the comment which part was not checked and why. Never leave a box unticked silently.
- You still never merge, deploy, publish a release or change a live database on your own. A box that needs one of those stays unticked until the owner has said yes and it is done.
- If the issue was **already closed while boxes are still unticked** (typically auto-closed by a closing keyword in the PR), make the checks now and tick what passes. If boxes are still unticked after that, reopen it with a comment that names each one and why it could not be checked. Do not post a "shipped" comment on it: that makes unfinished work look finished.
- If the issue is already closed with a substantive comment that names the PR, and every box is ticked or the PR says it finishes the ticket, nothing to add.

If the set is empty (a chore bump or docs-only PR with no references anywhere), say "no related issue" and move on; that is the only case in which an unlinked merged PR is acceptable.

---

## Step 4: Delete the branch and worktree

```sh
npx tsx "{{SKILLS_ROOT}}/scripts/reap-ticket-branches.ts" --branch <headRefName> --repo <path-to-this-repo> --delete
```

`--delete` removes the clean worktree (never forced) and the local branch together, or neither, but only when it can prove the work is merged: the branch tip is already in the default branch, the tip is exactly the head of this merged PR, or every commit on the branch is patch-equivalent to a commit already in the default branch (squash and rebase merges, where `git branch -d` would refuse though nothing is lost). It keeps, and says why, a branch with an open PR, a protected branch (`main`, `master`, the default branch, anything passed with `--protect <branch>` and anything in `REAP_PROTECTED_BRANCHES`), a dirty worktree, a checked-out branch, or one with commits the PR never contained. The remote branch is left alone unless you add `--delete-remote`; add it only when told to delete the remote branch too (it deletes only a remote copy that is the same commit as the local branch or already in the default branch).

Do not remove a worktree or delete a branch by hand in place of this, and do not reach for `-D` yourself: if the script keeps a branch, report its reason in the table and leave it for the owner. If the branch is the one checked out, `git checkout <baseRefName>` first (stash nothing, move nothing: if that is not clean, stop and report). A branch that no longer exists locally is already clean, not an error.

---

## Step 5: Prune remote-tracking refs

```sh
git -C <repo> fetch origin --prune
```

(`--delete` already prunes; run it once per repo anyway.)

---

## Step 6: Fast-forward the base branch (once per repo, after all its PRs)

If `<baseRefName>` is checked out in the repo's main working copy:

```sh
git -C <repo> pull --ff-only origin <baseRefName>
```

Never a regular pull or merge: if it is not a clean fast-forward, stop for that repo and surface it.

---

## Step 6b: Refresh data that is built from this repo (only where configured)

Some repos feed data held elsewhere (a dashboard, an inventory table) that only changes when a sync script is run. Look for `.post-merge-sync-config.json` at the root of the PR's local checkout (never committed). No file: skip this step silently.

```json
{
  "paths": ["docs/component-inventory.md", "src/components/"],
  "cwd": "/path/to/the/checkout/that/holds/the/scripts",
  "commands": ["npm run sync-inventory", "npm run sync-component-audit"],
  "writeArgs": "-- --write"
}
```

1. Run only if a merged PR changed a listed path (`gh pr view <N> --repo <owner>/<repo> --json files --jq '.files[].path'`; an entry ending in `/` matches everything under it). Once per repo, after Step 6, however many PRs matched.
2. Run each command in `cwd` as written. This is the dry run: it must change nothing. Show the row counts.
3. Ask the owner. Only after a yes, run each command again with `writeArgs` added. No answer means no write.

The scripts read their own keys from the user's environment. Put no key in the config file or in this skill.

---

## Step 6c: A printed refresh reminder is not a reason to ask

Updating the base branch can run a hook that prints a command for refreshing data other projects built from this repo (a skills repo prints `npm run notify-consumers`). That refresh costs the owner a pull request in each of those projects, so offer it only when a merged PR **added, renamed or removed** something the data lists. For a skills repo that is a skill:

```sh
git -C <repo> diff --name-status --diff-filter=ADR <sha-before-step-6>..HEAD -- '*SKILL.md'
```

No output: say nothing about the refresh, ask no question and offer no button; the next refresh picks the change up. Output: name the skills and offer the refresh once, saying what it will open. An owner who asks for a refresh gets one either way. This does not change Step 6b, which follows its own config file.

---

## Step 7: Report back

One table, one row per PR, so a batch reads at a glance:

| PR | Merged | Issues (linked / closed / left open) | Local branch | Worktree | Remote branch | Kept because |
| -- | ------ | ------------------------------------ | ------------ | -------- | ------------- | ------------ |

then one line per repo: base branch fast-forwarded to `<sha>` or skipped (why). Anything in "Kept because" or any PR with no related issue is named plainly, not buried.

Each invocation is independent: do not assume repo or branch state carries over from an earlier run.
