---
name: repo-status
description: Dynamically discover all workspace git repos and produce a dirty state table (repo, branch, dirty file count, clean/uncommitted status). Sources paths from the workspace context and dependency-chain.md. Use before any WIP sweep or morning brief to know which repos need attention.
---

# Repo Status

## Discover repo paths dynamically (never hardcode paths)

> If `dependency-chain.md` was already loaded earlier in this session, it is in context. Do not re-read it: use the path references already extracted.

**Source 1: Workspace context (primary):** Your system context includes a `<workspace_info>` block that lists the open workspace folders. Extract every folder path from that block.

**Source 2: dependency-chain.md:** Scan `{{WIKI_ROOT}}\wiki\projects\dependency-chain.md` for file system path references (any line containing an absolute path or a known repo name). Add any paths not already in your list.

**Source 3: developer input (fallback):** If fewer than 2 repos are found after Sources 1 and 2, ask:

> "I could not auto-detect your repo locations from the workspace context. What is your project root directory? (e.g. `D:/projects` or `/path/to/repos`)"

For each candidate path found in Sources 1 or 2, verify it is actually a git repo:

```sh
git -C "<path>" rev-parse --git-dir 2>/dev/null
```

Discard any path that is not a git repo.

**For any expected repo that cannot be located on disk:**

- Log it explicitly. Do NOT skip silently:
  ```
  ⚠️ Repo not found on disk: <repo-name>
     Last known path: <path if seen in dependency-chain.md, else 'unknown'>
  ```
- After checking all candidates, collect all missing repos and ask:
  > "The following expected repos were not found:
  >
  > - <list>
  >   Please provide correct paths, or type 'skip' for any you want excluded."
- Wait for the developer's response before continuing.

## Check dirty state

For each confirmed repo path:

```sh
git -C "<repo-path>" status --porcelain
git -C "<repo-path>" branch --show-current
```

Produce a **dirty state table**:

| Repo         | Branch                        | Dirty files | Status         |
| ------------ | ----------------------------- | ----------- | -------------- |
| my-app       | chore/update-config           | 7           | ⚠️ uncommitted |
| my-lib       | main                          | 0           | ✅ clean       |
| ...          | ...                           | ...         | ...            |

Repos with zero dirty files → ✅ Clean.

## Check branch and worktree names

For each confirmed repo, list the branches and worktrees that cannot be traced to a ticket, or that have gone quiet:

```sh
git -C "<repo-path>" for-each-ref refs/heads --format='%(refname:short) %(committerdate:short)'
git -C "<repo-path>" worktree list
```

Report a branch (and its worktree, if it has one) when either is true:

- **No ticket number:** the name does not match `<type>/<YYYYMMDD>-<issue>-<slug>`. Skip the default branch and the names in `branchNames.exempt` in the repo's `package.json`.
- **Quiet:** its last commit is more than 14 days old.

This is a report only: rename and delete nothing. Print one line per finding (repo, branch, which rule, last commit date), or "all branches carry a ticket number and are recent".
