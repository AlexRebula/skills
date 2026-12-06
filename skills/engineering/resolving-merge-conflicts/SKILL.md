---
name: resolving-merge-conflicts
description: "Use when you need to resolve an in-progress git merge/rebase conflict."
---

1. **See the current state** of the merge/rebase. Check git history, and the conflicting files.

2. **Find the primary sources** for each conflict. Understand deeply why each change was made, and what the original intent was. Read the commit messages, check the PRs, check original issues/tickets.

3. **Resolve each hunk.** Preserve both intents where possible. Where incompatible, pick the one matching the merge's stated goal and note the trade-off. Do **not** invent new behaviour. Always resolve; never `--abort`.

4. **Check no more than the push will.** If the repo's pre-push hook runs checks, let it: run nothing by hand for a conflict in docs, at most a typecheck for a conflict in code, then finish and push. Never start a full gate or the whole test suite for a conflict resolution unless the owner asks. Only with no such hook, run the project's checks yourself (typecheck, then tests, then format). Either way, fix anything the merge broke.

5. **Finish the merge/rebase.** Stage everything and commit. If rebasing, continue the rebase process until all commits are rebased.
