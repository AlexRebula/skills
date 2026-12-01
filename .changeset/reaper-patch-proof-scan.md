---
'alexrebula-skills': minor
---

`reap-ticket-branches` now proves a branch is merged by patch comparison as well as ancestry and merged-PR head, so squash-merged and rebased branches are removed instead of lingering. A new `--scan-merged` mode prints a short per-repo decision list (safe to remove, commits found nowhere else, uncommitted worktrees, detached worktrees) over one or several repos. A worktree and its branch are removed together or not at all, `--protect` names extra branches that are never touched, and remote branches are now deleted only when `--delete-remote` is passed (the old `--keep-remote` flag is gone, since keeping is the default).
