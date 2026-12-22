---
'alexrebula-skills': patch
---

- No session runs a whole test suite or a quality gate by hand. `create-pr`, `implement`, `load-session-guidelines`, `load-oss-standards`, both `respond-*-pr-review` skills and `canary-publish` now say the same thing: typecheck and the changed files' tests, then push, and the pre-push hook is the one full run. `gate:full` runs only when the owner asks.
- `create-pr` no longer requires `gate:full` or `gate:full:status` before a PR; the push gate's pass is the evidence.
