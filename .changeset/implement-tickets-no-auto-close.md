---
'alexrebula-skills': patch
---

`implement-tickets` no longer writes `Closes` into PR bodies or says GitHub will close a ticket when its PR merges, which GitHub does not do for a ticket in another repo. Linking is left to `/link-pr-to-issue` (called by `create-pr`), with a check that the link landed on the right ticket. The completion report now says every ticket stays open until `/pr-merged` is run on each PR.
