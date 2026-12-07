---
'alexrebula-skills': minor
---

Branch names now carry their ticket number across the workflow skills: `<type>/<YYYYMMDD>-<issue>-<slug>`.

- `wip-sweep` puts the ticket number in snapshot branches, and in `auto` mode leaves a group with no ticket uncommitted unless an exempt name fits.
- `create-pr` checks the name before opening a pull request.
- `implement` names the branch and worktree this way and records the ticket on the branch.
- `repo-status` and `load-session-context` list branches with no ticket number or no commit for 14 days.
- `pr-merged` can refresh data built from a repo: a local config file names the scripts, which run as a dry run first and write only after the owner says yes.
