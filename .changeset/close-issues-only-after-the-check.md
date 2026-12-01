---
'alexrebula-skills': patch
---

A merged pull request no longer closes its issue before the issue's acceptance boxes are checked. `link-pr-to-issue` now links a same-repo issue with a non-closing `Refs #N` reference (and rewrites a closing keyword to `Refs` when the issue still has unticked or person-only boxes), and `create-pr` says never to write `Closes`, `Fixes` or `Resolves` by hand. `pr-merged` must run `check-pr-link` for every issue, ticks a box only with evidence, leaves an issue open when a box needs a person, and reopens an issue that was closed with boxes still unticked instead of commenting that it shipped. `check-pr-link` reports an issue's state and flags one that was closed early.

`pr-merged`'s `description` also had an unquoted colon that the `yaml` parser used by the skills installer rejects ("mapping values are not allowed here"); it is reworded so the skill installs.
