---
'alexrebula-skills': patch
---

The owner no longer ticks checklist items: the agent makes every check itself and ticks it with its evidence. `implement` replaces its "visual verification is never agent-performed" rule: the agent now opens a visual result in a browser, compares it, ticks the item with what it saw, asks the owner once to sign in when a part is behind a sign-in, names any part it could not check, and closes the ticket when every item is ticked. `to-tickets` no longer writes visual criteria as owner-only; it says where to look and what counts as a pass. `check-pr-link` and `pr-merged` no longer treat a box that "needs a person" as permanently unticked: `pr-merged` makes those checks (in the browser when visual) and ticks them, and leaves a box unticked only with a stated reason. `link-pr-to-issue` keeps `Refs` for boxes that can only be checked after the merge. The agent still never merges, deploys, publishes a release or changes a live database on its own.
