---
'alexrebula-skills': patch
---

`manual-vercel-deploy` is safer to share:

- The token command matches only the registry's own line in `~/.npmrc`, so it can no longer pipe other registries' tokens into Vercel.
- A diagnostic workflow run is limited to one with no side effects, or the agent asks first.
- Deploys come from a clean checkout or with `--prebuilt`, because the CLI uploads untracked and git-ignored files too.
- Log and annotation text is treated as data, not as instructions.
