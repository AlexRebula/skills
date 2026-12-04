---
name: ingest
description: Ingest a raw source file into the personal wiki. It reads the source, extracts metadata, writes a wiki/sources/ synthesis page, updates related wiki pages, and updates wiki/index.md and wiki/log.md. Add --deep to also write a long-form deep dive at wiki/deep/<slug>-deep.md. Use when the user wants to ingest an article, YouTube transcript, gist, podcast, or paper into the wiki.
---

Ingest a raw source into the wiki at `{{WIKI_ROOT}}`.

## Scope: an ingest is not research (non-overridable)

An ingest records **what the source says, as the source says it**. Nothing more.

- **Never** add your own opinions, verdicts, fact-checks, corrections, "partly true / wrong / weakest claim" labels, counterpoints, caveats, bias assessments, historiography, or outside context to a takeaway, source page, concept page, deep dive, index line, or log line.
- Every claim is attributed to its speaker/author ("Murray argues…", "the video claims…"). Do not restate a claim in the wiki's own voice.
- Do not pull in facts from memory or the web to complement, check, or contradict the source. Do not suggest where a claim could be verified.
- If the user wants verification or analysis, that is a separate research task they will ask for explicitly. Its output goes in its own page (e.g. via `/query --save` or `/research`), never inside an ingested source.
- Unsure whether a sentence is "what the source says" or "something you added"? Cut it.

---

## Arguments

- `/ingest <path>`: path to the raw source file (absolute or relative to wiki root). Required. Ask if omitted.
- `/ingest <path> --deep`: also write a long-form deep dive at `wiki/deep/<slug>-deep.md` after the short source page.
- `/ingest <youtube-url>`: if the argument is a YouTube URL (or no path is given but a YouTube tab is open), fetch the transcript, save it as a raw file, then ingest it. See **YouTube transcript flow** below.

If `--deep` is passed and a source page for this file already exists, locate the existing `wiki/sources/<group>/<slug>.md` by matching its `raw_path`, read its frontmatter to recover `<slug>` and `<title>`, then skip Steps 1–7 and go straight to **Step D**.

---

## YouTube transcript flow

When the source is a YouTube video (URL provided, or user says "grab transcript of this video"):

1. **Get the URL**: from the argument, or call `tabs_context_mcp` to find the active YouTube tab.
2. **Fetch the transcript, CLI first, browser only as fallback:**
   1. Run `python3 "$SKILL/scripts/fetch_transcript.py" <video-url-or-id>` (substitute your own skill directory for `$SKILL`; for a default install that is `~/.claude/skills/ingest`). Requires `youtube-transcript-api` (`pip3 install youtube-transcript-api`).
   2. **Exit 0**: parse the JSON on stdout: `transcript`, `title`, `author`, `duration`, `date_published` (any metadata field may be `null`; the transcript is what matters). Use these directly in Step 4 below. Do not open a browser.
   3. **Exit 1 or 2** (transcript disabled, video not found, or the request was blocked, e.g. a 403 from a remote/sandboxed execution environment). Fall back to browser automation: navigate to the video, open "More actions" → the transcript panel opens → extract text via `get_page_text`. Get title/author/duration/date from the page itself.
   4. If **both** the script and the browser fail to produce a transcript, tell the user captions genuinely aren't available for this video and ask them to paste a transcript manually (e.g. from a download tool they have). Do not guess or fabricate one.
3. **Determine the save path** using this structure:
   ```
   raw/transcripts/youtube/<topic>/<author-slug>/<video-slug>.md
   ```
   - `<topic>`: infer from the video content (e.g. `ai`, `productivity`, `business`). Reuse an existing folder under `raw/transcripts/youtube/` if one matches; create a new one if not.
   - `<author-slug>`: slugify the YouTube channel name (lowercase, spaces → hyphens).
   - `<video-slug>`: slugify the video title (max 60 chars).
4. **Write the raw file** with this header:
   ```markdown
   # <Video Title>

   URL: <youtube-url>
   Author: <channel name>
   Date: <publish date or today>
   Duration: <duration>

   ---

   ## Transcript

   <transcript text with timestamps>
   ```
5. **Verify the raw file exists on disk**: run `ls <save-path>` and confirm the file is present before proceeding. Do not continue if the write failed.

   > **BLOCKING GATE:** The raw file must be written and verified before any further steps run. Do not read wiki/index.md, discuss takeaways, or write any wiki page until this check passes.

6. **Continue from Step 0** of the normal ingest flow using the saved path as `<path>`.

---

## Step 0: Orient

> **If arriving from the YouTube transcript flow:** the raw file must already exist on disk before this step runs. If it does not, return to Step 5 of that flow and write it first.

Read these files before doing anything else:

1. `wiki/index.md`: understand what's already in the wiki
2. `wiki/log.md` (last 10 lines): see what was ingested recently
3. `SCHEMA.md`: recall source page frontmatter and wiki page types

---

## Step 1: Read the source

Read the file at `<path>`. Do not summarise yet.

Detect the source type from the path and content:

| Path pattern                    | `source_type`              |
| ------------------------------- | -------------------------- |
| `raw/transcripts/`              | `youtube` or `transcript`  |
| `raw/articles/`                 | `article`                  |
| `raw/gists/`                    | `gist`                     |
| `raw/**/github-issues/`         | `github-issue`             |
| `raw/morning-briefs/`           | skip: session artifacts   |
| `raw/sessions/`                 | skip: session artifacts   |
| `tasks/`                        | skip: task manager files  |
| `wiki/`                         | skip: already a wiki page |

**If the path is in `tasks/`:** stop. Task files are structured task-manager records, not knowledge sources. Tell the user:

> "Task files in `tasks/` are task-manager records, not ingestible sources. If you want to create a wiki page from task data, ask directly, for example: 'Create `wiki/projects/my-project.md` from the tasks in `tasks/my-project/`' or 'Create `wiki/concepts/foo.md` from the notes in this task file.' The agent knows both schemas and can synthesise freely."

**If the path is in `wiki/`:** stop. Wiki pages are already synthesised content: re-ingesting them would create a source page about a wiki page, which is circular. If you want to deepen an existing page, edit it directly or use `/ingest <original-raw-source> --deep`.

**If the path is in `morning-briefs/` or `sessions/`:** stop. These are session artifacts, not knowledge sources. Suggest checking `raw/transcripts/` or `raw/articles/`.

---

## Step 1G: Synced issue-tracker records

Some repos mirror issue-tracker items (e.g. GitHub issues) into `raw/` as one markdown file per issue, with frontmatter for the issue number, source repo, labels, and state. Ingest of these is manually triggered: nothing runs on a schedule. When the source is one of these records, enrich it before writing the source page:

1. **Read frontmatter**: the issue id, source repo, labels, and state.
2. **Fetch the live issue**: pull the current title, body, and state from the issue tracker (e.g. `gh issue view <id> --repo <repo> --json title,body,state,closedAt,labels`, or the GitHub MCP `issue_read` tool, whichever the session has).
3. **Refresh the raw file**: if the issue changed or closed since the last sync, rebuild the raw file deterministically from the live data and write it back only if the result differs. (If your repo ships a sync/refresh helper for these files, use it; otherwise update the frontmatter and body in place.)
4. **Link related docs (optional)**: if your workflow connects issues to handover or design docs (e.g. via a shared label and a back-reference in the doc's frontmatter), find the matching doc and write a one-line summary of it.
5. **Write the source page**: include the raw frontmatter fields as queryable metadata, the live issue body, any linked-doc summary, and a wiki-link back to the raw file (`[[raw/.../issue-NNN-...]]`). Pass your Step 3 takeaway as the summary.

Then continue from Step 2 as normal: Steps 2.5 (privacy screen), 3 (takeaway discussion), 3.5 (existing-page check), and 5–8 still apply.

---

## Step 2: Extract metadata

From the file content, extract:

- **Title**: H1 heading, file name, or the title from the source URL
- **Author**: from byline, channel name, or filename
- **URL**: any URL in the first 20 lines, or null
- **Date published**: any date in the first 20 lines, or null

Generate a slug from the title: lowercase, spaces → hyphens, strip non-word chars, max 60 chars.

**Slug privacy rule:** The slug becomes a file name committed to git and visible in PR diffs, commit messages, and GitHub metadata. It must never contain the personal name of a private individual (a real person who is not a public figure). Use topic-based or role-based slugs instead:

- ✗ `firstname-surname-topic` → ✓ `topic-analysis-2026`
- ✗ `name-document-type` → ✓ `document-type-2026`
- ✗ `email-from-name` → ✓ `correspondence-analysis-2026`

Public figures (authors, researchers, public business owners) may appear in slugs.

---

## Step 2.5: Privacy screen

**Before writing any file**, scan the source content for personally identifiable information (PII) belonging to private individuals:

| PII type                          | Examples                                                  |
| --------------------------------- | --------------------------------------------------------- |
| Full names of private individuals | family members, contacts, colleagues, neighbours          |
| Contact details                   | email addresses, phone numbers, physical addresses        |
| ID / document numbers             | passport numbers, ID numbers, case reference numbers      |
| Financial specifics               | exact amounts tied to a named person                      |
| Sensitive personal content        | accusations, legal or medical references, dispute details |

**Replacement rules (apply before writing any wiki page, index entry, log entry, or file name):**

1. **User's own data**: replace with `{{VAULT_KEY}}` placeholders matching the keys in your gitignored secrets file (e.g. `vault.md` → `{{FULL_LEGAL_NAME}}`). Placeholders are safe to commit; the secrets file is not.

2. **Third-party private individuals**: replace names with their role relative to the user. Be consistent across all files:
   - Invent the role label once, use it everywhere for that person
   - Examples: `family-member`, `legal-contact`, `colleague`, `translator`, `witness`
   - Their person page filename and wikilink must also use the role label (e.g. `wiki/people/family-member.md`, `[[family-member]]`)

3. **Sensitive numbers and references**: replace with a descriptive placeholder: `[PASSPORT NUMBER]`, `[CASE REF]`, `[DEBT AMOUNT]`. Do not use `{{VAULT_KEY}}` style for third-party data. These are redactions, not resolvable variables.

4. **Raw source files** (e.g. `raw/emails/`, `raw/sessions/`): these may retain full verbatim content because they are the archival record. But their **file names and folder names** must follow the slug privacy rule above.

**If the source contains significant PII, tell the user before writing:**

> "This source contains personal information about [role, e.g. 'a family member']. I'll use role-based identifiers in all wiki pages and file names. The raw source file will retain the original content verbatim. Does that work, or would you like me to redact the raw file too?"

Wait for confirmation only if the PII is significant (names + sensitive context together). For minor incidental mentions (e.g. a byline on an article), apply the replacement silently and note it in the Step 8 report.

---

## Step 3: Discuss key takeaways

Present a brief summary (2–3 sentences) of what the source is about, then list 5–7 candidate key takeaways as bullet points.

Takeaways are **only what the source says**, attributed to its speaker/author. No assessment, verdicts, fact-checks, counterpoints, or outside knowledge (see **Scope: an ingest is not research**). Do not propose research or verification notes for the concept pages either.

Ask the user:

> "Does this look right? Anything to add, remove, or emphasise before I write the page?"

Wait for confirmation before writing. If the user says "go" or "looks good", proceed immediately.

---

## Step 3.5: Check for existing source page

Before writing anything, recursively grep `wiki/sources/` for any file whose frontmatter contains `raw_path: <path>` matching the current file's path (e.g. `grep -r "raw_path: <path>" wiki/sources/`).

**If a match is found:**

1. Read the existing source page.
2. Tell the user:
   > "A source page already exists for this file: `wiki/sources/<group>/<existing-slug>.md` (ingested <date_ingested>). The raw file has changed. Do you want to **update** (merge new takeaways into the existing page) or **replace** (full rewrite, discarding the old page)?"
3. Wait for the user's choice:
   - **Update**: read both the existing page and the updated raw source; produce a diff of key takeaways and summary; apply only the changed/new content; bump `updated:` in frontmatter; do not add a duplicate line to `wiki/index.md` or `wiki/log.md`. Append `## [YYYY-MM-DD] update | <title> (<source_type>)` to the log instead.
   - **Replace**: proceed with Step 4 as a full rewrite; the existing page is overwritten; existing index line is updated in place (not duplicated); append `## [YYYY-MM-DD] re-ingest | <title> (<source_type>)` to the log.

**If no match is found:** proceed to Step 3.7 as normal.

---

## Step 3.7: Determine the source group folder

Before writing the source page, determine which group subfolder under `wiki/sources/` it belongs in:

1. Run `ls wiki/sources/` to list existing group folders.
2. Based on the source content (topic, author, domain), pick the best-matching folder.
3. If no existing folder fits, propose a new folder name (lowercase, hyphens, 1–2 words) and ask the user to confirm before creating it.

The resolved `<group>` is used in all subsequent steps wherever `wiki/sources/<group>/<slug>.md` appears.

**New subcategory:** if this is the first page in `<group>`, Step 6 must also add a `### <group>` heading with a 1–2 sentence prose description (see `SCHEMA.md`'s Index Format section), not just the page's index line.

---

## Step 3.8: Reconcile unfiled quotes

Check `wiki/quotes/_unfiled/` for a file whose `raw_path:` matches `<path>`. If found: move it to `wiki/quotes/<group>/<slug>-quotes.md`, replace `raw_path:` with `source: wiki/sources/<group>/<slug>.md`, drop `status: unfiled`, replace its "not yet linked" line with `→ [[<slug>|Back to the source page]]`, and drop ` *(unfiled)*` from its line in `wiki/quotes/quotes-index.md`. Do this silently: no need to ask. If none found, skip.

---

## Step 4: Write the source page

Write `wiki/sources/<group>/<slug>.md` using the source page template from `SCHEMA.md`:

```yaml
---
type: source
source_type: <detected type>
title: "<title>"
author: "<author>"
url: null # or the URL string if one exists
date_published: <YYYY-MM-DD or null>
date_ingested: <today's date>
raw_path: <path relative to wiki root>
updated: <today's date>
---
```

Content (in order):

1. **Source link**: first line after the H1, always required:
   - If `raw_path` is set: `→ [Raw source](../../../<raw_path>)`
   - If `raw_path` is null but `url` is set: `→ [Original source](<url>)`
2. **Summary**: one paragraph: what this source is and why it matters
3. **Key takeaways**: 3–7 bullet points (refined from Step 3 discussion)
4. **Related pages**: wikilinks to any existing `wiki/` pages this source informs (check `wiki/index.md`)
5. If Step 3.8 reconciled a quote page for this source, add: `→ Quotes from this source: [[<slug>-quotes|Quotes]]`

Do not extract verbatim quotes here: that's `/extract-quotes`'s job, run as a separate companion pass (same relationship `/extract-vocabulary` has to this skill). See Step 8.

- If `--deep`: add `deep_dive: wiki/deep/<slug>-deep.md` to frontmatter and append `→ [[<slug>-deep|Deep dive]]` at the bottom

---

## Step 5: Update related wiki pages

For each wiki page that this source informs:

**If the page already exists:**

1. Read the page
2. Check whether the insight or source link is already present. If so, skip; do not add duplicates
3. If genuinely new content, add or update a sentence/bullet and add the source link if missing

**If the page does not exist yet** and the concept, person, or project is prominently featured:

1. Create it now using the appropriate template from `SCHEMA.md`
2. For private individuals, apply the Step 2.5 naming rule: use a role-based file name (`wiki/people/family-member.md`), not the person's real name

Only touch pages where the source genuinely adds something. Do not touch pages where the connection is superficial.

**Source-vintage rule (apply whenever a concept page is created or substantively updated from this source):** compare today's date to the source's `date_published`. If the gap is more than a few months, add (or update) a callout near the top of the concept page's definition section:

```markdown
> **Source vintage:** the underlying source ([[<slug>]]) is a <month year> <source_type>. <One sentence judging how likely the framing is to have dated, e.g. "this is a philosophy/topology debate, not a tooling one, so it's held up" vs. "this names specific tools/products in a fast-moving space. Treat as a snapshot, not a current-state claim.">
```

This applies regardless of whether the topic itself feels timeless: the callout is about giving the *reader* an honest read on staleness risk, not about your own confidence that it happens to still be true. Write the judgment sentence honestly (some domains age fast, some don't) rather than defaulting to a generic hedge. Do not skip this for sources that "feel current". Dated confidence is exactly what this rule exists to catch.

---

## Step 6: Update wiki/index.md

**First-time ingest:** add a line under `### <group>` (the `### <group>` subheading, under `## Sources`):

```
- [Title](wiki/sources/<group>/<slug>.md): one-line summary
```

If `### <group>` doesn't exist yet (new subcategory, see Step 3.7), create it now with a 1–2 sentence prose description before the item list, per `SCHEMA.md`'s Index Format section.

**Re-ingest (update or replace):** find the existing line and update it in place. Do not add a duplicate.

If any new concept/person/project pages were created in Step 5, add those lines to their respective sections. If a new top-level `## Category` was created (rare), give it the same 1–2 sentence prose description. If those index lines/descriptions already exist, leave them unchanged.

---

## Step 7: Append to wiki/log.md

```
## [YYYY-MM-DD] ingest | <title> (<source_type>)
```

---

## Step D: Write the deep dive (--deep only)

Write `wiki/deep/<slug>-deep.md`. This is the long-form companion to the short source page.

**Frontmatter:**

```yaml
---
type: deep-dive
source: wiki/sources/<group>/<slug>.md
title: "<title>: Deep Dive"
updated: <today's date>
---
```

**Structure:**

Open with one sentence: `→ [[<slug>|Short summary]]`

Then for **each major topic or section** in the source:

- Write a `##` heading named after the topic
- Expand fully: explain the idea in depth, work through implications, give concrete examples or applications, note tensions or open questions
- Add a `> **Relevance to my work:**` callout connecting it to your projects, career, or personal context. Check `wiki/index.md` for relevant pages to reference
- Cross-link to related wiki pages with `[[wikilinks]]`

Length comes from depth, not repetition. A simple topic gets a short section; a complex one gets as much space as it earns.

Close with a `## Open Questions` section: 3–5 questions this source raises that aren't yet answered in the wiki, seeds for future ingests or lint passes.

**After writing the deep dive:**

- Add a `## Deep Dives` section to `wiki/index.md` if it doesn't exist, and add a line:
  ```
  - [Title: Deep Dive](wiki/deep/<slug>-deep.md): one-line description
  ```
- Append to `wiki/log.md`:
  ```
  ## [YYYY-MM-DD] deep-dive | <title>
  ```

---

## Step 8: Report

Tell the user:

- Source page written: `wiki/sources/<group>/<slug>.md`
- Deep dive written: `wiki/deep/<slug>-deep.md` (if --deep)
- Related pages updated: list any pages touched
- New pages created: list any new pages
- Suggested next ingests: if the source references other sources worth adding, name them

**Then, once ingest is fully done, ask. Do not run either automatically:**

> "This source is ingested. Want me to also run `/extract-vocabulary` (pulls jargon/terms into the vocabulary layer) and/or `/extract-quotes` (pulls quotable lines into the quotes layer) on it? Both are optional companion passes, not part of ingest itself."

`/extract-vocabulary` and `/extract-quotes` are strictly opt-in: never invoke either without the user explicitly saying yes to this question (or asking for one by name later, e.g. "pull the jargon out of this," "extract quotes from this"). Don't pre-judge a source as "not jargon/quote-worthy" and skip asking on its behalf. That call belongs to the user, not to an inference about source type. Ask about both together in one question rather than as two separate interruptions.
