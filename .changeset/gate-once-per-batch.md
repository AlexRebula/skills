---
'alexrebula-skills': minor
---

Skills that push, open PRs or write tickets no longer run the quality gate twice for the same tree. In a repo whose pre-push hook runs the gate on every push, each push costs a full run. Some repos also keep a local pass stamp, a record that one exact tree already passed, checked with `npm run gate:full:status`; a push of a stamped tree skips the hook's run. So:

- `create-pr` skips its gate run when `gate:full:status` already passes for HEAD, or when the pre-push hook passed for this exact HEAD in the session, and recommends running `gate:full` before the first push so the push skips by stamp.
- `respond-pr-review` and `respond-giselle-pr-review` no longer push the base-branch merge on its own; it goes out with the review fixes in one push, after one gate run.
- `implement` treats its final full test run as the gate run before the push, and pushes a multi-task ticket once, when every task is done.
- `to-tickets` has a batched mode (one ticket per repo per batch, one gate and one review per batch ticket, file paths allowed for code that must be reused), and does not natively link a public child issue to a private parent.
- `canary-publish` skips the gate on `main` when its tree already has a full pass stamp (the build still always runs), and bumps a consumer on the branch that adopts the release instead of in a separate PR.
- `wip-sweep` and `commit-wip` commit an unfinished work branch locally and do not push it.
- `load-session-guidelines` states the once-per-PR full gate exception and the rule never to run a gate twice for the same tree.
