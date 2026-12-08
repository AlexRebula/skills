---
'alexrebula-skills': patch
---

`/create-pr` now gates a tree once. In a repo that records a full pass it runs the full gate once and does not run the smart gate as well, since the full pass covers it. Before that it runs the quick individual checks that the changes can trip, so the full gate (which takes minutes and stops at its first failing check) is not the first to find a problem. After a failure it fixes everything the output names and re-runs only the failed checks, then runs the full gate once more, not after each fix.
