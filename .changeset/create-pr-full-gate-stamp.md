---
'alexrebula-skills': patch
---

`create-pr` now checks for a once-per-PR full gate. In a repo whose `package.json` has a `gate:full:status` script, the skill runs it before the PR opens and runs `gate:full` when the stamp is missing. The PR checklist and the final report name the tree the full gate passed for. Repos without that script are unaffected.
