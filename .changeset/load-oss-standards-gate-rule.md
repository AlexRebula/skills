---
'alexrebula-skills': patch
---

`load-oss-standards` now summarises §3.3 as the standards say it today: no gate by hand during normal work (the push hook runs the smart gate), one full run per pull request before the first push in a repo that records a full pass, and never the same tree twice. Before, it said only "do not run the quality gate proactively", which contradicted the once-per-PR full run.
