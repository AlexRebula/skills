---
name: respond-giselle-pr-review
description: Respond to an existing Copilot PR review in a LittleBranches repository as the branch owner's assistant. Pre-loads the public and private AGENTS.md barrels plus the oss-quality-standards PR review workflow, triages every thread, replies inline before fixing, batches valid fixes into one commit, posts SHA follow-ups, and leaves resolution to the branch owner. Use instead of /respond-pr-review when working in giselle-mui, giselle-ui, giselle-sections-sdk, first-branch, or other LittleBranches repos.
---

# Respond Giselle PR Review

Same thread-response workflow as `/respond-pr-review`, with one key difference: standards and review-response rules are pre-loaded from LittleBranches OSS Quality Standards instead of being discovered dynamically.

Use this skill for any LittleBranches repository. Use `/respond-pr-review` for all other repos.

## Arguments

`/respond-giselle-pr-review <N>`: PR number. Required. Ask if omitted. `/respond-giselle-pr-review <N> <owner>/<repo>`: if the repo cannot be inferred from context. `/respond-giselle-pr-review <N> --standards-url <url>`: load standards from a custom raw URL instead of the default LittleBranches AGENTS.md.

---

## Process

### 1. Load the standards and workflow first

Always load these before reading any thread.

**If `--standards-url` was provided:** Fetch that URL for the public barrel. Skip the private barrel unconditionally: the caller supplied their own standards source. Also load the workflow doc:

```
Public:   <standards-url>
Workflow: https://raw.githubusercontent.com/LittleBranches/oss-quality-standards/main/docs/pr-review-workflow.md
```

**Default flow (no `--standards-url`):** Use the LittleBranches defaults below.

```
Public:   https://raw.githubusercontent.com/LittleBranches/oss-quality-standards/main/docs/AGENTS.md
Workflow: https://raw.githubusercontent.com/LittleBranches/oss-quality-standards/main/docs/pr-review-workflow.md
```

For the private AGENTS.md, use the authenticated `gh` CLI to fetch via the GitHub Contents API. `fetch_webpage` will always 404: the repo is private and raw.githubusercontent.com requires auth.

```sh
gh api repos/LittleBranches/oss-quality-standards-private/contents/AGENTS.md \
  --jq '.content | @base64d'
```

This works on any machine where `gh` is authenticated. No hardcoded paths. Only skip the private barrel if `gh` itself returns a permission error, and if so, note explicitly that banned-content and encryption rules were not checked.

### 2. Identify the repo and verify the branch

```sh
gh repo view --json nameWithOwner --jq '.nameWithOwner'
gh pr view <N> --repo <owner>/<repo> --json headRefName,headRefOid,baseRefName
git branch --show-current
```

The `baseRefName` field gives `<base-branch>` for use in the conflict resolution section.

If the current branch is not the PR branch, switch to it before editing.

### 2b. Check merge state and CI

This step is **mandatory**. Merge conflicts and CI failures have different blocking behaviors:

- **Merge conflicts** (`mergeable: CONFLICTING` or `mergeStateStatus: DIRTY`): block everything. Resolve before proceeding to step 3.
- **CI failures**: allow proceeding to gather threads. Diagnose and capture logs first, then include the CI fix in the step 6 batch commit.

```sh
gh pr view <N> --repo <owner>/<repo> --json mergeable,mergeStateStatus
gh pr checks <N> --repo <owner>/<repo>
```

> **Important:** A clean local working tree (`git status` showing nothing to commit) does **not** mean the branch is conflict-free with `main`. It only means the branch has no uncommitted local changes. Always trust the API response: if `mergeable` is `CONFLICTING` or `mergeStateStatus` is `DIRTY`, real merge conflicts exist and must be resolved, even when `git status` shows clean. Verify by actually running `git merge origin/<base-branch>`, not by inspecting local state.

**If `mergeable` is `CONFLICTING` or `mergeStateStatus` is `DIRTY`:**

Resolve all conflicts before doing anything else. Switch to the PR branch and merge the base:

```sh
git checkout <pr-branch>
git fetch origin
git merge origin/<base-branch> --no-commit --no-ff
```

Resolve each conflicting file using the following strategy:

| File type | Resolution strategy |
| --- | --- |
| Generated/vendored artifacts (`.yalc/`, `dist/`, `package-lock.json`) | `git checkout --theirs <file>`: always take base branch (latest build) |
| Data files (`*.json`, `*.csv`) | Read both sides carefully; preserve all new entries from both HEAD and base, never discard either side's additions |
| Source files (`*.ts`, `*.tsx`, `*.md`) | Manual merge: read conflict sections, apply both sets of meaningful changes |

After resolving:

```sh
git add -A
git commit -m "chore: merge <base-branch>, resolve conflicts before PR review response"
```

Do not push the merge on its own: every push runs the pre-push gate, so a separate push costs a second gate run in the same review round. It goes out with the fixes in step 6. Note the merge commit SHA. Include it in your report to the branch owner.

**If any CI check is failing:**

Read the failing output before touching any code:

```sh
gh run list --repo <owner>/<repo> --branch <pr-branch> --limit 5
gh run view <run-id> --log-failed --repo <owner>/<repo>
```

Diagnose the root cause, then proceed to gather review threads (step 3). Include the CI fix in the step 6 batch commit together with the valid review fixes. CI must be green before handing back to the branch owner.

### 3. Gather every review thread first

Do not answer any comment until you have read all of them.

```sh
gh api --paginate /repos/<owner>/<repo>/pulls/<N>/comments --jq \
  '[.[] | {id, path, line, body: .body, user: .user.login}] | sort_by(.path, .line)'
```

Also gather your own existing inline replies and top-level PR comments so close-out tracking does not miss earlier commitments:

```sh
AUTHOR=$(gh api user --jq '.login')

# Inline PR review comments (diff threads)
gh api repos/<owner>/<repo>/pulls/<N>/comments --paginate \
  --jq ".[] | select(.user.login == \"$AUTHOR\")"

# Top-level PR discussion comments
gh api repos/<owner>/<repo>/issues/<N>/comments --paginate \
  --jq ".[] | select(.user.login == \"$AUTHOR\")"
```

Do not skip `--paginate`; large PRs can silently omit older comments without it.

After running these commands, build a deduplication index from your own replies:

- **Acknowledged threads**: any thread where your account already has an inline reply (look for your login in `in_reply_to_id` reply chains, or as the root comment author). Step 5 must skip these. Do not post a second verdict reply.
- **SHA-replied threads**: any thread where one of your existing replies contains `"Fixed in "` or `"Deferred"`. Step 7 must skip these. Do not post a second SHA follow-up.

Triage and code fixes are always idempotent and must never be skipped. Only the reply steps (5 and 7) are gated by this check.

### 4. Triage each thread

Assign one verdict per thread:

- `✅ Valid`: fix it in the batch commit
- `❌ Not valid`: explain why the concern does not apply
- `⚠️ Partially valid`: fix the valid part, reject the wrong part
- `⏸️ Needs branch owner input`: missing business context; do not guess
- `⏭️ Valid but deferred`: real issue, but out of scope for this PR; open an issue and link it

Security and WCAG comments are treated as valid unless you have a specific technical reason they are false positives.

### 5. Reply inline before fixing

Every thread gets a reply in the same thread before any code change, **unless you already have a reply in that thread**. Before posting, check the acknowledged set from Step 3: if your account has any existing reply in the thread, skip this step for that thread. Do not post a second verdict reply.

For threads with no existing reply from you:

```sh
gh api --method POST \
  /repos/<owner>/<repo>/pulls/<N>/comments/<comment-id>/replies \
  -f body="<response>"
```

The path needs the PR number (`<N>`): without it GitHub answers `404 Not Found` for every thread. If a reply returns 404, check that the PR number is in the path before concluding the thread cannot be replied to, and never fall back to a top-level review.

This nested reply endpoint is mandatory. Never use a top-level review tool or API for thread replies. In this workflow, a general review API call is wrong because it posts in the main PR conversation instead of under the original diff thread.

Use these formats:

```text
✅ Valid. <one sentence confirming the issue and why it matters>. Fixing: <what will change>.

❌ Not valid. <one sentence explaining why the concern does not apply>. <what the code is actually doing, if needed>.

⚠️ Partially valid. <what is right> but <what is overstated or incorrect>. Fixing: <the actual issue>.

⏸️ Needs branch owner input. <what context is missing and what decision depends on it>.

⏭️ Valid but deferred. <why it cannot be done in this PR>. Tracked in #<issue-number>.
```

If a thread includes a GitHub suggested change block, explicitly accept it into the batch fix or reject it in-thread. Never ignore suggested changes silently. When a suggestion is present, the verdict reply must include the accept/reject declaration:

```text
✅ Valid. <one sentence confirming the issue and why it matters>. Accepting Copilot suggestion verbatim.

⚠️ Partially valid. <what is right> but <what is overstated or incorrect>. Rejecting suggestion: fixing with <alternative> because <reason>.
```

If a deferred thread is valid, open the issue first, then post the `⏭️` reply with the issue link.

### 5b. Record a suggestion disposition for every suggested-change thread

This step is **mandatory** and runs before the Step 6 batch fix and the Step 7 SHA follow-up.

For each thread that contains a GitHub suggested change block:

- **Option A (Accept):** apply the exact suggested diff to the file verbatim. In the ack reply, state: "Accepting Copilot suggestion verbatim."
- **Option B (Reject):** do NOT apply the suggestion. In the ack reply, state why: "Rejecting suggestion: fixing with [alternative] because [reason]."
- Never write a custom fix for a thread that has a suggestion without first recording Option A or B.
- Do not proceed to the SHA follow-up reply for a thread until its suggestion disposition is recorded.

### 6. Fix all valid items in one batch

Collect every `✅` and the valid portion of every `⚠️`, then fix them in one working session.

Commit once, then push once. The push also carries the merge commit from step 2b, if there is one. The gate runs exactly once for this tree, in one of two ways:

- the repo's `package.json` has a `gate:full:status` script: run `npm run gate:full`, then push (the stamp makes the hook skip, and the PR needs a full pass for the new tree anyway);
- otherwise, check what the repo's pre-push hook runs (`.githooks/pre-push`, or the path in `git config core.hooksPath`):
  - the hook runs the quality gate: just push. The push is the gate run; do not run the gate by hand first.
  - the hook runs no gate (some only check the branch name): run the gate once by hand, then push.

```sh
git add -A
git commit -m "fix: address PR #<N> Copilot review comments"
git push origin <branch>
```

The fix commit should be a single batch commit that covers all valid threads.

### 7. Post follow-up SHA replies

After the push, reply to every fixed thread with the short SHA, **unless you already posted a SHA follow-up for that thread**. Before posting, check the SHA-replied set from Step 3: if your account already has a `"Fixed in"` or `"Deferred"` reply in the thread, skip it.

For threads without an existing SHA reply:

```sh
gh api --method POST \
  /repos/<owner>/<repo>/pulls/<N>/comments/<comment-id>/replies \
  -f body="Fixed in <sha7>: <one sentence describing exactly what changed>."
```

If the thread was deferred, confirm the issue link instead of a commit SHA.

### 8. Close-out audit for your own commitments

Before handing back to the user, scan every reply posted under your account in this session and look for commitment signals:

- `will`
- `follow-up` / `follow up`
- `separate issue` / `track` / `open an issue`
- `fix in this PR`

For every such reply, verify a matching artifact exists:

| Commitment type                | Required artifact                                              |
| ------------------------------ | -------------------------------------------------------------- |
| fix in this PR                 | Commit SHA posted as follow-up reply in the same thread        |
| open an issue / separate issue | GitHub issue opened; issue link posted as follow-up reply      |
| update the PR description      | PR description updated; confirmation posted as follow-up reply |
| extract / follow-up PR         | GitHub issue opened; issue link posted as follow-up reply      |

If any artifact is missing, create it before reporting back.

### 9. Leave resolution to the branch owner

Do not resolve threads yourself. The branch owner verifies the fixes, resolves threads manually, and decides whether to re-request Copilot review.

If the fix batch changed the PR scope, update the PR description before handing back.

### 10. Edge cases

#### Outdated threads (line: null)

A thread becomes outdated when a new commit shifts the diff position of the lines it referenced. GitHub collapses outdated threads in the UI with an "Outdated" badge, and the `line` field on the comment is `null`.

**Outdated threads are fully replyable inline.** The `POST .../pulls/<N>/comments/<id>/replies` endpoint works normally for outdated threads. No fallback to top-level PR comments is needed. Reply using Steps 5 and 7 exactly as you would for any active thread.

#### Top-level comments only

If the PR only has top-level comments and no line-thread comments, reply with:

```sh
gh pr comment <N> --body "<response>"
```

#### No threads

If Copilot review failed and there are no threads, tell the branch owner and ask whether to re-request review or run a manual `review-giselle-pr` pass instead.

## Output

Report back with:

- triage summary: counts for `✅`, `❌`, `⚠️`, `⏸️`, `⏭️`
- the fix commit SHA
- any deferred issue links
- whether the PR description was updated
- explicit note that threads remain unresolved for branch-owner sign-off
