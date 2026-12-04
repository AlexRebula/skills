---
'alexrebula-skills': patch
---

`implement`, `respond-pr-review` and `respond-giselle-pr-review` no longer assume the pre-push hook runs the quality gate. Where it does, the push is the one gate run, as before. Where it does not (some hooks only check the branch name), the skill runs the gate once by hand and then pushes, so a push never goes out ungated. `load-session-guidelines` says to read the hook before relying on it.
