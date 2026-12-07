---
name: implement
description: "Implement a piece of work based on a spec or set of tickets."
disable-model-invocation: false
---

Implement the work described by the user in the spec or tickets.

## Arguments

`/implement <ticket-or-spec-reference>`: a spec path, an issue number, or a URL. Fetch it and read its full body and comments before starting — never assume the invocation alone (e.g. a bare ticket number passed by `/implement-tickets`) already carries everything the ticket specifies. A ticket's own Definition of Done, acceptance criteria, and any compliance requirements section are load-bearing, not optional context to skip past.

**If the ticket's own body names a different build skill to use** (e.g. "scaffold and implement via `/create-giselle-component`, not generic `/implement`"), defer to that skill instead — the ticket's own instruction takes priority over this one.

`/implement` (no argument): implement the work already described in the current conversation.

### Pre-flight checks (when invoked with a ticket/spec reference)

Run these before writing any code, not after:

1. **Ready-state check**: if the tracker has a triage/state label and it is not in a ready-to-implement state (e.g. still `to-grill`, `needs-info`, `needs-triage`), stop and tell the user rather than proceeding on an unsettled ticket.
2. **Blocker check**: if the ticket has a `## Blocked by` section, verify every referenced blocker is actually closed/completed before starting. `/implement-tickets` already does this at batch scale for its own children; a standalone `/implement <ticket>` invocation needs the same check for the single-ticket case.
3. **Existing work check**: check whether a branch or open PR already exists for this ticket before starting fresh, to avoid quietly duplicating in-progress work.
4. **Existing-equivalent check**: search the actual codebase — not just a tracker doc, inventory table, or the ticket's own pre-analysis — for a component or module that might already satisfy this ticket under a different name or location. A ticket's claim that something is "unbuilt" or "distinct from X" is a claim to verify by reading the code, the same way its own Phase 0 classification says to verify against `cleanup-workflow.md`'s decision table rather than trusting the ticket's word for it. Grep for related exports, skim neighboring components in the same layer/category, and check any component whose description sounds similar before writing new code. Trusting a planning document's claims without checking them against the actual current codebase is a recorded failure mode this process exists to prevent, not just for Phase 0 folder structure but for whether the work is needed at all.

### Branch and worktree names

When the work starts from a ticket, name the branch `<type>/<YYYYMMDD>-<issue>-<slug>`, with `<issue>` prefixed by the tracker's short name when the ticket lives in another repo. A worktree folder carries the same string without `<type>/`. Record the ticket on the branch: `git config branch.<name>.description "<ticket URL>"`.

Use /tdd where possible, at pre-agreed seams.

Run typechecking regularly, single test files regularly, and the full test suite once at the end. That final full run is the quality gate run before the push (see "Quality gate" below), not an extra run beside it. In a repo with a `gate:full:status` script, it is `npm run gate:full`, run once before the push so the push skips by stamp. Elsewhere, check what the repo's pre-push hook runs (`.githooks/pre-push`, or the path in `git config core.hooksPath`): if it runs the quality gate, the push is the gate run, so do not also run the gate by hand; if it does not (some hooks only check the branch name), run the gate once by hand, then push.

**A ticket with several tasks (a batch) is one branch, one push.** Commit after each task, but do not push between tasks: every push runs the pre-push gate. Push once, when every task is done and the independent-review gate below has passed, so review fixes land before the gate runs.

## Visual verification is never agent-performed

If a ticket's acceptance criteria include a visual check against a reference — screenshots, "renders/behaves identically to X," side-by-side comparison, "looks right" — that check belongs to the human, always. Never open a browser, take a screenshot, or judge visual/rendered fidelity yourself for this purpose, even when browser tooling is available to you. This was tried directly and found unreliable and slower than the human doing it themselves (recorded 2026-09-07, during a `ServicesThemeDemo` implementation session).

Implement everything mechanically verifiable (types, lint, tests, build) to completion. Then stop and hand off explicitly: tell the user what to look at and where (a dev-preview route, a Storybook story, a running dev server). Do not mark the ticket done, check off its visual-verification criterion, or claim success on it until the human confirms — a ticket cannot close on that criterion without their explicit sign-off.

## Quality gate

Whenever this work runs the repo's quality gate, run the repo's smart (affected-only) gate when it has one (for example `npm run check:verify:smart`). Run the full gate only when the owner asks for it, or once per PR where the repo requires it (`gate:full:status`; see `create-pr`, Step 3b), and then before the first push so the push skips its own run. See the session guidelines, step 8.

## Independent-review gate (required, not optional)

Before this work can be reported done, run `/review-pr --branch`, passing the current branch's name. This is a hard gate, not an advisory step: self-review by the same session that wrote the code has already been shown to miss real structural issues (duplicated logic, oversized files, scope creep) even when the quality gate passes cleanly — passing tests and lint is not evidence the structure is sound.

`/review-pr --branch`'s sub-agents are the fresh reviewer this gate requires: they receive only the diff and the spec, with no memory of the implementation session's own reasoning or shortcuts. Do not substitute a self-review pass (re-reading your own diff in this same conversation) for actually invoking the skill.

- Address every `blocking` finding before reporting done.
- `non-blocking` and `suggestion` findings may be deferred, but only with the user's explicit sign-off on what's being deferred and why — silently dropping them is not acceptable.
- If the ticket carries a Definition of Done section (see `/to-tickets`), this gate is one of its required items — do not check that box without actually having run it.

Commit your work to the current branch.
