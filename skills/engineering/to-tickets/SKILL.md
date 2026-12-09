---
name: to-tickets
description: Break a plan, spec, or the current conversation into a set of tracer-bullet tickets, each declaring its blocking edges, published to the configured tracker (edges as text in one file per ticket locally, or native blocking links on a real tracker).
disable-model-invocation: false
---

# To Tickets

Break a plan, spec, or conversation into a set of **tickets**: tracer-bullet vertical slices, each declaring the tickets that **block** it.

The issue tracker and triage label vocabulary should have been provided to you. If not, tell the user to run `/setup-engineering-skills`.

## Process

### 1. Gather context

Work from whatever is already in the conversation context. If the user passes a reference (a spec path, an issue number or URL) as an argument, fetch it and read its full body and comments.

### 2. Explore the codebase (optional)

If you have not already explored the codebase, do so to understand the current state of the code. Ticket titles and descriptions should use the project's domain glossary vocabulary, and respect ADRs in the area you're touching.

Look for opportunities to prefactor the code to make the implementation easier. "Make the change easy, then make the easy change."

**When a ticket references a specific named component or module, this exploration is not optional.** Check its current disk state directly — does a stub or partial implementation already exist, and under exactly what path — rather than assuming. A stub with no real implementation yet still counts as "already exists": the ticket must point at it, not leave the next reader to independently derive a fresh location and risk creating a duplicate alongside it.

### 3. Draft vertical slices

Break the work into **tracer bullet** tickets.

**Every ticket must be self-sufficient for a fresh session with no memory of this conversation.** Do not assume the implementing agent will read the parent issue, this conversation, or any linked doc before starting — write each ticket as if it won't be read. This is not a hypothetical risk: a real batch of four frontier tickets was once published with only a bare "Parent: #N" text reference, and a later session found none of them actually carried enough context for a fresh start — it had to retrofit a "Context for whoever picks this up" section into all four by hand after the gap was noticed live. See Step 5's `<issue-template>`/`<local-ticket-template>` for the section this now requires on every ticket.

<vertical-slice-rules>

- Each slice cuts a narrow but COMPLETE path through every layer (schema, API, UI, tests): vertical, NOT a horizontal slice of one layer
- A completed slice is demoable or verifiable on its own
- Each slice is sized to fit in a single fresh context window
- Any prefactoring should be done first

</vertical-slice-rules>

**Consumer-first tracer.** When the spec's Acceptance Test names a real consumer, the first ticket (or the first ticket after pure prefactoring) must make that consumer's code compile and render against the new API end to end, even crudely. For example: a local link of the package into the consumer, or a story that is a copy of the consumer's target code. Later tickets refine it. Don't leave the consumer until the end, behind library merges and releases, where a wrong API is only discovered after it has shipped.

**No placeholder visual criteria.** For UI and layout work, story or demo criteria must depict the spec's stated real use case, with real-looking content and the real kinds of elements. Wording like "simple demo blocks", "placeholder boxes" or "grey blocks" is not an acceptable acceptance criterion: a demo that doesn't show the real use case can't show the owner that the design is wrong.

Give each ticket its **blocking edges**: the other tickets that must complete before it can start. A ticket with no blockers can start immediately.

**Wide refactors are the exception to vertical slicing.** A **wide refactor** is one mechanical change (rename a column, retype a shared symbol) whose **blast radius** fans across the whole codebase, so a single edit breaks thousands of call sites at once and no vertical slice can land green. Don't force it into a tracer bullet; sequence it as **expand–contract**. First expand: add the new form beside the old so nothing breaks. Then migrate the call sites over in batches sized by blast radius (per package, per directory), each batch its own ticket blocked by the expand, keeping CI green batch to batch because the old form still exists. Finally contract: delete the old form once no caller remains, in a ticket blocked by every migrate batch. When even the batches can't stay green alone, keep the sequence but let them share an integration branch that all block a final integrate-and-verify ticket; green is promised only there.

**Batched parents: one ticket per repo per batch.** When the parent issue groups its work into batches and says each batch is built and reviewed together, the batch is the ticket, not the slice. Write one ticket per repo per batch, only when that batch is about to start, and list the batch's slices as a checklist of tasks inside it. Each such ticket is one branch, one PR, one `/review-pr --branch` run and one quality-gate run for the whole batch: every push runs the pre-push gate, so a ticket per slice multiplies gate runs for no extra safety. In a batch ticket:

- the Definition of Done states the gate and the review once, for the batch, and says to push only when every task is done;
- the "Context for whoever picks this up" section may list exact file paths for code that already exists and must be reused, not rebuilt (one more exception to Step 5's rule against specific file paths);
- the parent's own instructions for its batches win over the defaults in this skill.

### 4. Quiz the user

Present the proposed breakdown as a numbered list. For each ticket, show:

- **Title**: short descriptive name
- **Blocked by**: which other tickets (if any) must complete first
- **What it delivers**: the end-to-end behaviour this ticket makes work

Ask the user:

- Does the granularity feel right? (too coarse / too fine)
- Are the blocking edges correct: does each ticket only depend on tickets that genuinely gate it?
- Should any tickets be merged or split further?
- Does the first ticket prove the spec's Acceptance Test against the real consumer? If not, why not?

Iterate until the user approves the breakdown.

### 5. Publish the tickets to the configured tracker

Publish the approved tickets. **How** depends on the tracker `/setup-engineering-skills` configured; the tickets are the same either way, only the shape of the blocking edges changes:

- **Local files** → write one file per ticket under `.scratch/<feature-slug>/issues/<NN>-<slug>.md`, numbered from `01` in dependency order (blockers first). Each file's "Blocked by" lists the numbers/titles it depends on. Use the per-ticket file template below: one ticket per file, never a single combined file.
- **A real issue tracker (GitHub, Linear, …)** → publish one issue per ticket in dependency order (blockers first) so each ticket's blocking edges can reference real identifiers. Use the platform's native blocking / sub-issue relationship where it has one; otherwise set each ticket's "Blocked by" to the blocking issues. Apply the `ready-for-agent` triage label unless instructed otherwise; the tickets are agent-grabbable by construction.

**Native sub-issue linking (GitHub, mandatory when a parent issue exists):** if this breakdown was split from an existing parent issue, link every child to it via GitHub's native sub-issue relationship, not just a "Parent: #N" text reference in the body:

- When creating a new child issue: `gh issue create --parent <parent-number> ...`
- When linking an already-created child: `gh issue edit <parent-number> --add-sub-issue <child-number>`

**Exception: a child in a public repo of a parent in a private repo.** Do not link it natively, and do not name the parent or its repo in the child: a public issue must not point at a private one. Add the child's link to the parent's own checklist instead, and write the child's context so it stands alone without the parent.

A "Parent: #N" line in the body (as in `<issue-template>` below) is still useful prose context, but it is not a substitute for the native link — the native link is what drives GitHub's own progress tracking on the parent, and is what this convention requires. Neither the native link nor the "Parent: #N" line is a substitute for the "Context for whoever picks this up" section below, either: the native link communicates the *relationship*, not the *content* — an agent grabbing the child issue still needs the substance inline, not a pointer it has to go fetch and interpret cold.

Work the **frontier**: any ticket whose blockers are all done. For a purely linear chain that means top to bottom.

Do NOT close or modify any parent issue **at this publish step**. This is not a permanent rule — see "Parent issue lifecycle" below for when and how the parent does eventually close.

<local-ticket-template>

# <NN>: <Ticket title>

**Context for whoever picks this up:** a numbered reading order for the deeper source material this ticket draws from (the parent spec, a design doc, an ADR, a prior session wrap — link or name each one concretely, not "see the spec"), followed by a condensed, ticket-specific summary of the decisions/rules/situation this ticket actually depends on. Write it for a fresh session with no memory of how this ticket came to be — assume the reading-order material won't be opened, and give it what it needs anyway.

**What to build:** the end-to-end behaviour this ticket makes work, from the user's perspective, not a layer-by-layer implementation list.

**Blocked by:** the numbers/titles of the tickets that gate this one, or "None (can start immediately)".

**Status:** ready-for-agent

- [ ] Acceptance criterion 1
- [ ] Acceptance criterion 2

**Definition of Done:**

- [ ] Quality gate passes (typecheck, lint, tests)
- [ ] `/review-pr --branch` run against this ticket's branch with zero unresolved `blocking` findings
- [ ] Every acceptance criterion above is met
- [ ] No behaviour shipped beyond what this ticket describes (scope creep belongs in a new ticket, not folded in silently)

</local-ticket-template>

<issue-template>

## Parent

A reference to the parent issue on the tracker (if the source was an existing issue, otherwise omit this section).

## Context for whoever picks this up

A numbered reading order for the deeper source material this ticket draws from (the parent spec issue, a design doc, an ADR, a prior session wrap — link or name each one concretely, not "see the spec"), followed by a condensed, ticket-specific summary of the decisions/rules/situation this ticket actually depends on — not a restatement of the whole parent, just the slice this ticket needs. Write it for a fresh session with no memory of the conversation that produced this ticket: assume the parent issue and every linked doc won't be opened, and give this ticket everything required anyway. This section is required on every ticket, not optional context — see Step 3's note on why.

## What to build

The end-to-end behaviour this ticket makes work, from the user's perspective, not layer-by-layer implementation.

## Acceptance criteria

- [ ] Criterion 1
- [ ] Criterion 2

## Definition of Done

- [ ] Quality gate passes (typecheck, lint, tests)
- [ ] `/review-pr --branch` run against this ticket's branch with zero unresolved `blocking` findings
- [ ] Every acceptance criterion above is met
- [ ] No behaviour shipped beyond what this ticket describes (scope creep belongs in a new ticket, not folded in silently)

## Blocked by

- A reference to each blocking ticket, or "None (can start immediately)".

</issue-template>

In either form, avoid specific file paths or code snippets: they go stale fast. Exception: if a prototype produced a snippet that encodes a decision more precisely than prose can (state machine, reducer, schema, type shape), inline it and note briefly that it came from a prototype. Trim to the decision-rich parts, not a working demo, just the important bits.

A second exception: if a ticket references a component that already has a stub or partial implementation on disk, state its exact literal path and instruct the implementer not to create a duplicate elsewhere — the risk of a silent duplicate is worse than this one path fact going stale, since it's the component's existence being pointed at, not its internals. If checked and genuinely nothing exists yet, say so explicitly too (what was searched, when), so that check isn't left implicit for the next reader to wonder about.

**Visual acceptance criteria say what to look at, and the implementing agent checks them.** By default every criterion, including a visual one, is checked and ticked by the agent that implements the ticket (see `/implement`'s "You make every check, including visual ones"). So do not write a criterion as owner-only (`verified by the repo owner`, "needs a human") unless the repo's own instructions keep that check for a person; then name the person and the instruction. Write a visual criterion so it can be checked in a browser: name where to look (a dev-preview route, a Storybook story, the live site), what to compare it with (the reference, a screenshot), and what counts as a pass. If a part sits behind a sign-in, say so in the criterion, so the implementer knows to ask the owner to sign in in the browser.

## Parent issue lifecycle

This section documents the full lifecycle a parent issue goes through once tickets are split from it — from this skill's own publish step through to closing the epic. **The parent does not stay open indefinitely as a standing record once its children are done** — an issue with no remaining scope should close, same as any other. Closing does not lose anything: a closed issue's body and comments (the grilling decisions, the straddling-item lists, everything) stay exactly as readable and linkable as before; only the state badge changes. Leaving it open past that point produces no benefit and creates real cost — every later PR/issue sweep has to re-triage and re-explain a "why is this still open" state that has no actual answer.

- **At publish time** (this skill): child tickets link to the parent via GitHub's native sub-issue relationship (see above). The parent itself is never closed or edited here — this is the "do NOT close" instruction above, and it is scoped to this step only.
- **While children are in flight**: the parent's native sub-issue tracking shows live child-completion progress automatically. That live count is informational only — it does not by itself mean the epic is done.
- **Closing the parent — do this, don't skip it:** once every linked child is closed, close the parent too. Do not auto-close it as a side effect of the last child closing, and do not just leave it open by default either — both are wrong. Post a manual summary comment on the parent first (what shipped, links to the child PRs/issues, anything explicitly descoped along the way), then close it. The native tracker view answers "what happened"; the summary comment answers "is this epic actually finished, and how." Both are required before the parent closes, and the close itself is required once they're both in place — this is an active step to perform, not a passive default to fall back on.
