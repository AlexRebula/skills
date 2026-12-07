---
'alexrebula-skills': minor
---

- `load-session-guidelines` no longer asks for approval before each commit: the pull request is the review. Migrations, releases, deploys, new branches and remote branch deletion still need a yes. A new step describes working in batches.
- `cleanup-component` requires Storybook stories for every component folder and checks them in a new last step, in repos that use Storybook.
- `review-pr` adds a suggestion when an interface change comes with no screenshot or visual comparison.
