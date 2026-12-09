---
name: link-pr-to-issue
description: Link a pull request to the issue it implements. Resolves which issue from the branch's ticket number, then links a same-repo issue with a non-closing `Refs #N` reference (never a closing keyword: closing is decided in pr-merged, after the issue's acceptance boxes are checked), and or via a comment posted on the issue itself (in the issue's own repo) when cross-repo (the only mechanism that can never leak a private repo's name into a public PR). Call this from create-pr right after opening a PR, from pr-merged when check-pr-link reports no link exists, or run directly to retroactively link an already-open or merged PR.
argument-hint: '<PR-number> [<owner>/<repo>]'
---

# Link PR to Issue

Establishes the connection between a PR and the issue it implements. This is the only skill that
*writes* a link — resolving which issue a PR corresponds to is also done here, canonically:
`check-pr-link` and `pr-merged` both point back to this skill's Step 2 rather than re-deriving it.

---

## Arguments

`/link-pr-to-issue <PR-number>`: repo inferred from conversation context or the current working
directory's git remote, same as `pr-merged`'s own argument handling.
`/link-pr-to-issue <PR-number> <owner>/<repo>`: explicit repo.

---

## Step 1: Identify the PR and repo

Same resolution as `pr-merged`'s Step 1: use the explicit `<owner>/<repo>` if passed, otherwise
infer from `git remote get-url origin` or recent conversation context. Ask rather than guess if
both are silent or conflict.

```sh
gh pr view <N> --repo <owner>/<repo> --json headRefName,body,baseRefName
```

---

## Step 2: Resolve the corresponding issue

This is the canonical resolution method — `check-pr-link` and `pr-merged` both reuse it by
reference rather than reimplementing it.

1. Extract a ticket number from `headRefName` using this repo's branch-prefix convention (see
   `create-pr`'s prefix table, plus the common short form `feat/`):
   `^(feature|feat|fix|chore|refactor|docs|test)/(\d+)-`, **ignoring an 8-digit `YYYYMMDD` date prefix**
   (`feature/20261130-change-log-read` has no ticket number: `20261130` is a date, not an issue).
   Also collect every issue the PR itself names: `Closes|Fixes|Resolves|Refs|Part of|Implements #N`,
   `owner/repo#N` and issue URLs in its title, body and commit messages. A PR can implement
   several issues, and **every one of them gets linked** (run Step 3 once per issue). Only if the
   branch name and the PR text name nothing at all, **stop here** — report "no issue referenced,
   nothing to link" and treat the PR as out of scope. This is not a failure: not every PR (a
   chore bump, a docs fix) has a tracked issue behind it.
2. Try the PR's own repo first: `gh issue view <N> --repo <owner>/<repo>`.
3. If not found there, read `.issue-tracker-config.json` from the repo root (gitignored, never
   committed — same convention as `sync-core`'s `.sync-config.json` and `canary-publish`'s
   `.canary-publish-config.json`). If missing, interview once:

   > "What repo tracks issues for this project when they aren't filed here directly? (leave
   > blank if this repo tracks its own issues only)"

   Write the answer to `.issue-tracker-config.json` and add it to `.gitignore` if not already
   there:
   ```json
   { "trackerRepo": "owner/repo" }
   ```
   or `{ "trackerRepo": null }` if the answer was blank — never re-interview once the file exists.
4. If `trackerRepo` is set, try `gh issue view <N> --repo <trackerRepo>`.
5. If the issue still isn't found anywhere, report which repos were checked and stop — do not
   guess or fabricate an issue number.

The result of this step is a list of (`<issue-repo>`, `<issue-number>`) pairs, each with whether the relationship is
**same-repo** (`<issue-repo> == <owner>/<repo>`) or **cross-repo**.

---

## Step 3: Link, branching on the relationship

### Same-repo

Link with a **non-closing** reference, never a closing keyword. Check whether the PR body already
names the issue with `Refs #<issue-number>` (any case); if not, append one:

```sh
gh pr edit <N> --repo <owner>/<repo> --body "$(printf '%s\n\nRefs #%s' "$CURRENT_BODY" "<issue-number>")"
```

If the PR body already has a closing keyword (`Closes|Fixes|Resolves #<issue-number>`), read the
issue's checklist first. When any acceptance box is unticked, or one names a check that can only be
made after the merge (a browser check on the deployed site, a deploy check), rewrite that keyword to
`Refs` before the PR merges, so the issue stays open until the agent has made that check and ticked the
box. Otherwise leave it, because the PR finishes the issue.

**Why never `Closes` by default:** a closing keyword closes the issue the moment the PR merges,
before anyone has compared the issue's acceptance criteria with what shipped. `Refs` still puts the
PR on the issue's timeline. Closing the issue, with a summary comment, is `pr-merged`'s job, and it
does that only after `check-pr-link` shows every box is done. The trade-off: a `Refs` reference does
not fill GitHub's Development panel on the issue; the timeline entry is the link.

### Cross-repo

There is no scriptable mechanism that both auto-closes across repos *and* respects the
private-repo-name guardrail — GitHub's cross-repo closing keyword doesn't reliably auto-close, and
its Development-panel manual link has no public API. The only mechanism that is both reliable and
always safe is a comment on the issue, posted from the issue's own repo:

```sh
gh issue comment <issue-number> --repo <issue-repo> --body "Implemented by <owner>/<repo>#<N>."
```

This always succeeds regardless of the two repos' public/private status, since the private repo's
name (if either side is private) never has to appear inside the *other* repo's content — it's
written from inside its own repo.

As a bonus, optionally also try a plain `<owner>/<repo>#<issue-number>` mention appended to the PR
body, for the extra cross-reference timeline entry on the PR side. Run this through the existing
privacy hook exactly as any other `gh pr edit` — never bypass it. If it's blocked, that's fine and
expected in the private/public case: the issue-side comment above is already the required,
sufficient link. Do not retry or work around the block.

---

## Step 4: Report back

- Issue resolved: `<issue-repo>#<issue-number>`, or "no ticket number found — nothing to link"
- Relationship: same-repo (`Refs` reference added, or an unsafe closing keyword rewritten to `Refs`) or cross-repo (issue-side comment
  posted, plus whether the bonus PR-body mention succeeded or was blocked)
