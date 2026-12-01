---
'alexrebula-skills': patch
---

Three places still described the old behaviour after `link-pr-to-issue` stopped writing a closing keyword: `pr-merged` Step 3 told the agent to run `/link-pr-to-issue` for "a native `Closes` keyword same-repo", and the root README and the git README listed `link-pr-to-issue` as writing a native `Closes #N`. They now say a non-closing `Refs #N` reference for a same-repo issue, with closing left to `pr-merged` after the acceptance boxes are checked. Wording only; no behaviour change.
