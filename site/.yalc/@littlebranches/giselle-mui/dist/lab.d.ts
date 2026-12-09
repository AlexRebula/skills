import * as React from 'react';
import React__default, { ReactNode as ReactNode$1, ElementType, HTMLAttributes } from 'react';
import { BoxProps } from '@mui/material/Box';
import { TimelineDotProps } from '@mui/lab/TimelineDot';
import { PaperProps } from '@mui/material/Paper';
import { Breakpoint, SxProps, Theme } from '@mui/material/styles';
import { CardProps } from '@mui/material/Card';

/** A place on the page a link can point to: the editor's link form offers it by `label` and writes `#id`. */
interface MarkdownLinkTarget {
    /** The `id` of the element on the page, without the `#`. */
    id: string;
    /** What the link form shows for it, for example the title of a timeline phase. */
    label: string;
}
/** A word the site has a definition for. In the text it is an ordinary Markdown link to the word's page. */
interface MarkdownGlossaryTerm {
    /** The address of the word's page, for example `/glossary/agent`. A link to exactly this address is the term. */
    href: string;
    /** The word, as the tooltip and the editor's list show it. */
    title: string;
    /** A short definition, shown in the tooltip. */
    description: string;
}
/** The words of the glossary features, so the app can say them in its own language. Each falls back to English. */
interface MarkdownGlossaryLabels {
    /** The editor's toolbar button. @default 'Glossary term' */
    button?: string;
    /** The link inside the tooltip. @default 'Read definition' */
    readDefinition?: string;
    /** The label of the editor's list of terms. @default 'Term' */
    term?: string;
    /** The button that starts a new term, followed by the selected word. @default 'Create term' */
    create?: string;
    /** The new term's word field. @default 'Word' */
    word?: string;
    /** The new term's definition field. @default 'Short definition' */
    definition?: string;
    /** The button that creates the new term and links it. @default 'Create and link' */
    createAndLink?: string;
    /** The button back from a new term to the list. @default 'Back to the list' */
    back?: string;
    /** Shown when the new word already has a term. @default 'This word already has a term.' */
    exists?: string;
    /** The button that inserts the picked term. @default 'Insert' */
    insert?: string;
    /** The button that takes the term's link off. @default 'Remove' */
    remove?: string;
}
/** A term as the author types it in the editor, before the app has stored it and given it a page. */
type MarkdownGlossaryDraft = Pick<MarkdownGlossaryTerm, 'title' | 'description'>;
/** The app's glossary: the terms it has, and optionally its own words for the glossary features. */
interface MarkdownGlossary {
    terms: readonly MarkdownGlossaryTerm[];
    /**
     * Turns on creating a term from the editor. The app stores the term, makes its page and returns it with its address;
     * the editor then links it. Throw an `Error` to show its message in the form. Add the term to `terms` too, so that
     * readers get its tooltip.
     */
    onCreate?: (draft: MarkdownGlossaryDraft) => Promise<MarkdownGlossaryTerm>;
    labels?: MarkdownGlossaryLabels;
}

/** Props for `MarkdownContent`. Native attributes, `sx` and `ref` go to its root `<div>`. */
interface MarkdownContentProps extends Omit<BoxProps, 'children' | 'ref'> {
    /** The Markdown source of a whole document, such as a blog post body. GitHub-flavoured; raw HTML is not rendered. */
    children: string;
    /**
     * Called with the id (without the `#`) when a link that points to a place on the page (`#id`) is clicked, instead of the
     * browser's own jump. The page decides what the link does, for example opening a timeline card; call `preventDefault`
     * elsewhere if it should not scroll. Without it such a link behaves as any other.
     *
     * The id is text from the content, so treat it as untrusted: look it up in the page's own list of places (as a timeline
     * does with its phases) and ignore one that is not there. Never build a selector or a URL from it, for example
     * `document.querySelector('#' + id)`.
     */
    onAnchorClick?: (id: string) => void;
    /**
     * The app's glossary. A link whose address is one of its terms shows the term's definition in a tooltip, with a "Read
     * definition" link; every other link is unchanged. Keep `terms` the same array between renders.
     */
    glossary?: MarkdownGlossary;
}

/**
 * Renders a Markdown document (GitHub-flavoured, with highlighted code) in the theme's type scale and palette.
 * Raw HTML in the source is never rendered, and unsafe link targets are dropped. With a `glossary`, a link to one of
 * its terms shows the definition in a tooltip.
 */
declare const MarkdownContent: React__default.ForwardRefExoticComponent<MarkdownContentProps & React__default.RefAttributes<HTMLDivElement>>;

/**
 * Border style of the connector line.
 * - `'solid'` (default) — the original filled 2px bar.
 * - `'dashed'` / `'dotted'` — a thin border-based line instead, the same technique
 *   `DecorativeMark`'s `'border-line'` kind uses (`border-left` + `currentColor`).
 */
type SpineConnectorLineStyle = 'solid' | 'dashed' | 'dotted';

/** How wide the spine's casing is either side of the line, in px: the page-coloured edge that keeps it readable. */
declare const SPINE_CASING_PX = 2;

/**
 * A vertical scale for the timeline's dots, supplied by the app: where a date belongs on the spine.
 *
 * Positions are measured in px from the top of the timeline list (the area under the sticky header, which is also
 * where `spineBackground` is painted), and must grow down the list: with the default newest-first order, an older date
 * returns a larger position.
 */
interface TimelineSpineScale {
    /**
     * Where a date's dot centre belongs, in px from the top of the timeline list, or `null` when the date is off the
     * scale. A row whose date is off the scale keeps its normal layout.
     */
    positionOf: (date: Date) => number | null;
    /** The scale's full height in px. The scaled rows fill at least this much, so anything painted to it shows in full. */
    height: number;
}

type ReactNode = React.ReactNode;

/** MUI palette keys that carry mainChannel — derived from TimelineDot's own color prop. */
type HighlightedPaletteKey = Exclude<NonNullable<TimelineDotProps['color']>, 'inherit' | 'grey'>;
/** Structured rich content rendered inside a task details modal or drawer. */
interface TaskDetails {
    /** Optional short summary rendered above the main content. */
    summary?: ReactNode;
    /** Arbitrary rich content for modal/drawer presentation. */
    content?: ReactNode;
    /** Optional nested tasks shown inside the details surface. */
    tasks?: Task[];
}
/**
 * Base unit for any trackable work item in the timeline.
 *
 * `TimelinePhase`, `TimelineMilestone`, and every nested sub-task all share this shape.
 * The shared base keeps phase/milestone/task shapes consistent for done-state propagation.
 *
 * - All `children` done → parent can be auto-marked done.
 * - Any `children` un-done → parent reverts to not-done.
 * - Current timeline UI/callback plumbing is position-based and supports one visible
 *   nested `children` level for interactive toggling.
 */
type Task = {
    /** Stable identifier for this work item. */
    key: number | string;
    /** Display text for this work item. */
    title: string;
    /**
     * The longer name, shown instead of `title` when the entry is hovered or opened. Optional: with none, `title` stays.
     */
    longTitle?: string;
    /** Optional summary shown inline when the parent accordion row expands. */
    description?: string;
    /** How `description` is written. `'markdown'` shows it as formatted text (as plain text in a one-line preview). @default 'text' */
    descriptionFormat?: 'text' | 'markdown';
    /** Human-readable date label. */
    date?: string;
    /** Whether this task is complete. */
    done?: boolean;
    /** Optional icon slot rendered in the leading dot. */
    icon?: ReactNode;
    /** Optional palette key for the leading dot. */
    color?: TimelineDotProps['color'];
    /** Optional node drawn in the task's row between its tick or bullet and its title, such as a small icon. Left out, the row is as it was. */
    leading?: ReactNode;
    /** Optional rich details rendered in a modal or drawer. */
    details?: TaskDetails;
    /**
     * Nested sub-tasks.
     *
     * Data may include deeper nesting, but current timeline rendering/toggle callbacks
     * operate on one visible nested level.
     *
     * Replaces the legacy flat `details: string[]` field. Migrate data files by converting
     * each string to `{ title: string }`.
     */
    children?: Task[];
};
/**
 * A single platform / tech-stack entry for `TimelinePhase.platforms`.
 *
 * - **Preferred form:** `{ icon: ReactNode; label: string }` — renders a tooltip-wrapped icon slot.
 *   Use `<GiselleIcon icon={...} width={24} />` or any icon element.
 * - **String form:** backward-compatibility shim only. The string is rendered as a plain text
 *   label chip with no icon slot. Strings are **not** interpreted as icon IDs.
 *   Prefer the object form for all new entries.
 */
type TimelinePlatformItem = {
    icon: ReactNode;
    label: string;
} | string;
/**
 * A milestone on the timeline spine — a tracked point-in-time event between two phases.
 *
 * Extends `Task` — every milestone has its own `done` state and can carry nested sub-tasks
 * via `children`. The legacy `details: string[]` flat array is preserved for backward
 * compatibility but superseded by `children`.
 */
type TimelineMilestone = Task & {
    /** Human-readable date shown on the milestone badge (e.g. `'Mar 2022'`). */
    date: string;
    /** Display title of the milestone. */
    title: string;
    /** The longer name, shown instead of `title` when the card is hovered or opened. Optional. */
    longTitle?: string;
    /**
     * Short description shown when the milestone card is hovered or expanded.
     * Provides context about what this milestone is and why it matters.
     */
    description?: string;
    /** How `description` is written. `'markdown'` shows it as formatted text (and in the dot's tooltip as plain text). @default 'text' */
    descriptionFormat?: 'text' | 'markdown';
    /** Icon rendered inside the milestone dot. Pass any ReactNode icon slot. */
    icon: ReactNode;
    /** MUI TimelineDot color. */
    color?: TimelineDotProps['color'];
    /**
     * @deprecated Use `children` (inherited from `Task`) instead.
     *
     * Kept for backward compatibility. The component renders `children` first; when
     * absent it falls back to mapping these strings to `{ title: string }` Task objects.
     * Migrate data files by converting `details: ['text']` to `children: [{ title: 'text' }]`.
     */
    details?: string[];
    /** Dims the milestone badge and card — mirrors the phase-level `done` flag. */
    done?: boolean;
    /** Renders the milestone badge in error (red) colour when not done. */
    overdue?: boolean;
    /** Marks this milestone as newly added — renders a "NEW" dot near the title. Clear once seen. */
    new?: boolean;
    /**
     * Overrides the spine dot circle background colour.
     * Accepts any CSS colour string (e.g. `'#111'`).
     * Useful when a brand icon has a specific colour that clashes with the palette-derived background.
     */
    dotBg?: string;
    /**
     * Custom tooltip shown on the milestone dot in the centre spine.
     *
     * When omitted the tooltip is computed automatically:
     * - **Read-only mode:** first sentence of `description` (capped at 72 characters) →
     *   falls back to the entry's resting title + `date` when `description` is absent.
     * - **Checklist mode:** status label (`Done`, `Blocking`, etc.) + `date`.
     *
     * Set this explicitly to override the computed value with a custom metric or note.
     */
    dotTooltip?: string;
    /**
     * Which column this milestone renders in.
     *
     * Inherits the parent `phase.side` when omitted — the milestone appears in the
     * same column as its phase card. Set explicitly to place the milestone in the
     * **opposite** column (e.g. a tech-context event on a professional phase that
     * should appear in the "Education & Open Source" column).
     */
    side?: 'left' | 'right';
    /**
     * Rendered as this milestone's `id` in the full view, and the name `reveal(anchor)` opens it by (see
     * `TimelineTwoColumnHandle`). Unique across the whole timeline; a page links to it as `#<anchor>`.
     */
    anchor?: string;
};
type TimelinePhase = Task & {
    /** Numeric sort key. Fractional keys (e.g. 4.5) interleave life events between roles. */
    key: number;
    /** Display title of the phase — shown as the card heading. */
    title: string;
    /**
     * The longer name of the phase. Optional.
     *
     * **Three-level disclosure model:**
     * - REST (collapsed): `title`
     * - HOVER (before click): `longTitle` (or `title` if omitted) + `description`
     * - EXPANDED (after click): `longTitle` (or `title` if omitted) + `description` + `details[]`
     */
    longTitle?: string;
    /** Short summary paragraph shown below the title on the default card view.
     * Optional for `variant: 'marker'` entries, which have no card. */
    description?: string;
    /** How `description` is written. `'markdown'` shows it as formatted text (and in the dot's tooltip as plain text). @default 'text' */
    descriptionFormat?: 'text' | 'markdown';
    /** Human-readable date range (e.g. `'Jan 2020 – Mar 2022'`). Also used for automatic overdue detection in checklist mode. */
    date: string;
    /** Icon rendered inside the TimelineDot. Size is controlled via CSS (wrapping Box sets `& svg: { width, height }`) — pass any ReactNode icon slot. */
    icon: ReactNode;
    /** MUI TimelineDot color. */
    color?: TimelineDotProps['color'];
    /** Which column this item appears in. */
    side: 'left' | 'right';
    /**
     * @deprecated Use `children` (inherited from `Task`) instead.
     *
     * Kept for backward compatibility. The component renders `children` first; when
     * absent it falls back to mapping these strings to `{ title: string }` Task objects.
     * Migrate data files by converting `details: ['text']` to `children: [{ title: 'text' }]`.
     */
    details?: string[];
    /**
     * Custom tooltip shown on the phase dot in the centre spine.
     *
     * When omitted the tooltip is computed automatically:
     * - **Read-only mode:** first sentence of `description` (capped at 72 characters) →
     *   falls back to the entry's resting title + `date` when `description` is absent.
     * - **Checklist mode:** status label (`Done`, `Blocking`, etc.) + `date`.
     *
     * Set this explicitly to override the computed value with a custom metric, status
     * note, or any text not derived from `description`.
     */
    dotTooltip?: string;
    /**
     * Tech stack icons for this entry. Each item provides a `ReactNode` icon and an accessible label.
     * Renders as a horizontal strip of icon slots with a tooltip per item.
     * Use `<GiselleIcon icon={...} width={24} />` or any icon element.
     *
     * Also accepts a plain `string[]` for backward compatibility — strings are rendered as labels
     * with no icon slot. Prefer the `{ icon, label }` form for full icon rendering.
     *
     * See {@link TimelinePlatformItem} for the full union type.
     */
    platforms?: TimelinePlatformItem[];
    /**
     * Label displayed above the tech stack strip.
     * @default 'Tech Stack'
     */
    platformsLabel?: string;
    /**
     * 'scenario' — coloured left border + badge label (used for scheduling scenarios with multiple options).
     * 'life-event' — coloured left border + tinted background (used in career timeline).
     * 'marker' — spine-only: dot + floating label, no card. For single point-in-time events
     *             that don't warrant a full phase card (e.g. a certification date, a visa grant).
     */
    variant?: 'scenario' | 'life-event' | 'marker';
    /** Label shown as a badge above the card when variant='scenario'. */
    scenarioLabel?: string;
    /** Marks this phase as past-due without being done.
     * Renders the dot and connector in error (red) colour as a visual warning.
     */
    overdue?: boolean;
    /** Marks this phase as currently in progress — renders a pulsing badge above the card. */
    active?: boolean;
    /**
     * Nested milestone keypoints on the connector spine between this phase and the next.
     * Each milestone renders as a coloured badge dot on the spine.
     */
    milestones?: TimelineMilestone[];
    /**
     * Client logos shown as a horizontal strip directly in the card (always visible).
     * Each entry is a public path (e.g. '/assets/icons/clients/nbn.svg') plus an accessible name.
     */
    clients?: Array<{
        name: string;
        logo: string;
    }>;
    /** Label displayed above the client logo strip. Set this to something meaningful, e.g. 'Delivered for' or 'Trusted by'. */
    clientsLabel?: string;
    /**
     * Project/product logos shown as a horizontal strip — for showcasing your own work, side-projects, or open-source.
     * Each entry is a public path plus an accessible name.
     */
    projects?: Array<{
        name: string;
        logo: string;
    }>;
    /** Label displayed above the projects logo strip. E.g. 'Open source' or 'Current projects'. */
    projectsLabel?: string;
    /** Marks this phase as newly added — renders a pulsing "NEW" badge on the card. Clear this flag once the audience has seen the update. */
    new?: boolean;
    /**
     * Label for the pulsing active badge above the card.
     * @default 'Now'
     */
    activeLabel?: string;
    /** Suppress the date label inside the card. Useful when the date is obvious from context (e.g. active/"Now" entries). */
    hideDate?: boolean;
    /**
     * Suppress the `MetricCardDecoration` and corner icon for this specific step.
     * By default both are shown on all non-highlighted cards regardless of `side`.
     */
    hideDecoration?: boolean;
    /**
     * Optional personal photo displayed as a block image at `maxWidth: 200px` below the description.
     * Use for historic snapshots, childhood photos, or other memorable moments on the timeline.
     * For a single photo. Use `photos` when you have more than one.
     */
    photo?: {
        src: string;
        alt: string;
    };
    /**
     * Multiple personal photos rendered as stacked thumbnails below the description.
     * Each photo is displayed as a rounded block image at `maxWidth: 200px`.
     * Use when you have two or more photos for the same moment. Takes precedence over `photo`
     * when both are provided.
     */
    photos?: Array<{
        src: string;
        alt: string;
    }>;
    /**
     * Text alignment for card content. Defaults to `'left'` regardless of which column the card
     * sits in. Set to `'right'` from the data layer when right-aligned content is intentional.
     * @default 'left'
     */
    textAlign?: 'left' | 'right';
    /**
     * Optional footer slot rendered at the bottom of the card's always-visible content area,
     * below all icon strips and above the expandable detail bullets.
     *
     * Use for interactive elements (play buttons, links, counters) that belong contextually
     * to the card but aren't part of the expandable detail section.
     *
     * ```tsx
     * footer={<PlayButton />}
     * ```
     */
    footer?: ReactNode;
    /**
     * Rendered as this phase card's `id` in the full view, and the name `reveal(anchor)` opens it by (see
     * `TimelineTwoColumnHandle`). Unique across the whole timeline; a page links to it as `#<anchor>`. Ignored on a
     * `variant: 'marker'` phase, which has no card to open.
     */
    anchor?: string;
};
/**
 * The ref handle of `TimelineTwoColumn`.
 *
 * ```tsx
 * const timelineRef = useRef<TimelineTwoColumnHandle>(null);
 * <TimelineTwoColumn ref={timelineRef} phases={phases} />
 * timelineRef.current?.reveal('career-first-job');
 * ```
 */
type TimelineTwoColumnHandle = {
    /**
     * Opens the phase card or milestone whose `anchor` matches (closing any other), scrolls it to just below the sticky
     * headers, moves focus to it and outlines it briefly. With reduced motion the scroll jumps and the outline doesn't
     * fade. Below `md` the compact view does the same with its accordion, or opens a milestone's details. Does nothing
     * for an unknown anchor.
     */
    reveal: (anchor: string) => void;
};
type TimelineTwoColumnProps = Omit<BoxProps, 'children'> & {
    /** The ordered list of phases to render. Sorted internally by date (active first, then newest → oldest). */
    phases: TimelinePhase[];
    /**
     * Enables interactive checklist behaviour:
     * - Phase and milestone dots become clickable to toggle done state.
     * - Each sub-item in an open card gets a tick button to toggle its done state.
     * - Done items are dimmed with a grayscale filter and a checkmark icon.
     * - Past-due items (date in the past, not done, not active) are highlighted in red.
     * - Manual `overdue: true` on a phase forces the red state regardless of date.
     *
     * When omitted (default), the timeline is read-only: no click-to-done, no overdue
     * detection, and the sub-items in an open card are a plain list with nothing to press. Hover
     * effects are limited to closed cards with expandable details.
     */
    checklist?: boolean;
    /**
     * Called when the user clicks a phase dot to toggle its done state.
     * Only fires when `checklist` is true.
     * Receives the phase `key` and the new `done` value.
     */
    onPhaseDoneToggle?: (key: number, done: boolean) => void;
    /**
     * Called when a milestone's done state changes in a checklist: the user clicks its dot, or ticks its phase (which
     * ticks every milestone under it), or ticks or unticks its last task. Fires once for each milestone that changed.
     * Receives the parent phase `key`, the milestone `index`, and the new `done` value.
     */
    onMilestoneDoneToggle?: (phaseKey: number, milestoneIndex: number, done: boolean) => void;
    /**
     * Called when a task (sub-item) of a milestone or phase changes in a checklist: the user toggles it, or ticks its
     * milestone or phase (which ticks every task under it). Fires once for each task that changed. Without `checklist`
     * the sub-items have no tick buttons.
     *
     * Receives the parent phase `key`, the milestone `index` (or `null` for phase-level tasks),
     * the task `index`, and the new `done` value.
     */
    onTaskDoneToggle?: (phaseKey: number, milestoneIndex: number | null, taskIndex: number, done: boolean) => void;
    /**
     * Controlled selection — the key of the currently selected phase.
     * When set, the matching phase dot is shown in its active (enlarged) state.
     * Intended for hero navigation use: the parent controls which phase is focused.
     */
    selectedPhaseKey?: number;
    /**
     * Called when the user clicks a phase dot while `checklist` is false.
     * Receives the phase `key`. Use together with `selectedPhaseKey` for
     * controlled hero navigation.
     */
    onPhaseSelect?: (key: number) => void;
    /**
     * Called with the phase `key` when a phase card is clicked (or opened with Enter or Space), and the card does not expand:
     * the page shows the phase's details somewhere else, such as a panel. Every card is then clickable, with or without
     * sub-items.
     */
    onPhaseOpen?: (key: number) => void;
    /**
     * Sort direction for non-active, non-done phases.
     * - `'desc'` (default) — newest end-date first. Use for career/past timelines.
     * - `'asc'` — oldest end-date first. Use for roadmap/future timelines so the
     *   soonest upcoming phase appears directly below the active phases.
     * - `'key'` — sort by `phase.key` ascending. Use when the key encodes the
     *   intended sequence (e.g. a roadmap where phase number is the ordering
     *   criterion, not the end date). Deterministic regardless of array insertion order.
     * @default 'desc'
     */
    sortOrder?: 'asc' | 'desc' | 'key';
    /**
     * Minimum vertical space (px) allocated per milestone slot on the spine.
     * Controls the breathing room between collapsed milestone cards.
     * Increase when cards are too close; decrease when the timeline feels too tall.
     * @default 60
     */
    milestoneSlotHeight?: number;
    /**
     * Gap (px) added below each phase card — appended as `paddingBottom` on the card column.
     * Because it is measured from the bottom edge of every card (not the top of the li),
     * the visual gap between consecutive phase cards is always exactly
     * `phaseCardGap + column top padding (~6px)`, regardless of individual card height.
     * @default 90
     */
    phaseCardGap?: number;
    /**
     * Bottom offset (px) of the year-boundary label chip from the end of the spine connector.
     * Controls the breathing room between the year label and the next phase dot below it.
     * @default 30
     */
    yearLabelMarginBottom?: number;
    /**
     * Extra space (px) reserved below a phase card's own height before the first
     * milestone dot on the spine. Added on top of the card's real measured height (or,
     * before that measurement lands on first paint, folded into a small multiple of
     * `milestoneSlotHeight` instead — see `PHASE_CARD_RESERVE_SLOTS`).
     *
     * Widening this only affects the gap before the *first* milestone of each phase —
     * every later milestone-to-milestone gap is always exactly `milestoneSlotHeight`
     * px apart regardless of this value, since the reserve is additive to the phase
     * `<li>`'s own height rather than carved out of the milestones' existing spacing.
     * @default 40
     */
    phaseCardClearanceMargin?: number;
    /**
     * Set of item keys that the current viewer has already marked as seen.
     * Key format: `"phase-${phase.key}"` for phases, `"ms-${phaseKey}-${milestoneIndex}"` for milestones.
     * Controlled externally — pair with `onMarkViewed` and a persistence hook (e.g. localStorage).
     * When a key is present in this set, the corresponding card shows a filled "viewed" eye indicator.
     */
    viewedKeys?: Set<string>;
    /**
     * Called when the user clicks the "mark as viewed" eye button on a phase card or milestone badge.
     * Receives the item key in `"phase-${key}"` or `"ms-${phaseKey}-${mi}"` format.
     * The parent is responsible for persisting this (localStorage, server, etc.).
     */
    onMarkViewed?: (key: string) => void;
    /**
     * Icon rendered inside the expandable-details count badge on phase cards and milestone badges.
     * Accepts any `ReactNode` — typically a small icon at 14–16px.
     *
     * Defaults to an inline SVG subtask icon (parent rect → L-line → child rect) that is
     * bundled with the component, so it renders immediately with zero flicker.
     *
     * Pass `null` to suppress the icon and show only the count number.
     *
     * @example
     * ```tsx
     * import { Icon } from '@iconify/react';
     * <TimelineTwoColumn expandableIcon={<Icon icon="tabler:subtask" width={14} />} phases={phases} />
     * ```
     */
    expandableIcon?: ReactNode;
    /**
     * Called when the user applies a date-repair action (e.g. "Make sequential") from
     * the `PhaseWarningPopover`. Receives the full updated `phases` array with corrected dates.
     *
     * **When provided:** the corner overlap-warning badge on each conflicting `PhaseCard`
     * opens a rich `PhaseWarningPopover` with range sliders, a mini Gantt ruler, and
     * Make sequential + Apply/Cancel controls.
     *
     * **When omitted (default):** the badge shows only a plain string tooltip — no interactive
     * popover, no date editing. This is the read-only mode.
     *
     * Pair with a state setter to keep `phases` in sync:
     *
     * ```tsx
     * const [phases, setPhases] = useState(initialPhases);
     * <TimelineTwoColumn phases={phases} onPhasesChange={setPhases} />
     * ```
     */
    onPhasesChange?: (updated: TimelinePhase[]) => void;
    /**
     * Whether phases whose date ranges overlap get the ⚠ "Date overlap" corner badge. Right for a plan, where an overlap
     * is usually a scheduling mistake; turn it off where overlaps are normal, such as a career timeline with study
     * alongside work, where the badge would read as an error. Off, the overlap check does not run at all, so
     * `onPhasesChange` has no badge to open its repair popover from either.
     * @default true
     */
    dateConflicts?: boolean;
    /**
     * Border style of every `SpineConnector` line in the timeline.
     * @default 'dashed' — `TimelineTwoColumn`'s own default (`SpineConnector` itself still
     * defaults to `'solid'` when used standalone). `dotColor` (per-phase) is not configurable
     * here — it stays derived from each phase's own data, only the shared line style/alpha
     * are exposed at this level.
     */
    spineLineStyle?: SpineConnectorLineStyle;
    /**
     * Alpha (0–1) applied to every `SpineConnector` line's colour tint.
     * @default 0.30 — same as `SpineConnector`'s own standalone default.
     */
    spineAlpha?: number;
    /**
     * Edges every `SpineConnector` line in the page colour either side (`SPINE_CASING_PX`), the way maps draw roads,
     * so the spine keeps its colour and still reads over a strong `spineBackground`.
     * @default false
     */
    spineCasing?: boolean;
    /**
     * Custom content for the left column header slot, rendered as a sticky row
     * pinned above the timeline (see `headerStickyOffset`) — a thin pass-through
     * to `ColumnLabelsRow`'s own `leftContent` prop. Omitting both `headerLeft`
     * and `headerRight` renders no header at all (default): this is opt-in, not
     * a change to the read-only/checklist layout below it.
     *
     * For plain string labels, wrap them yourself (`<Typography variant="overline">`)
     * or render `ColumnLabelsRow` standalone above `TimelineTwoColumn` instead —
     * these two props exist for content a plain label can't express (an icon, a
     * link, a control), which is why they take `ReactNode` rather than `string`.
     */
    headerLeft?: React.ReactNode;
    /** Custom content for the right column header slot — see `headerLeft`. */
    headerRight?: React.ReactNode;
    /** A small control centred on the spine in the column-labels row: `ColumnLabelsRow`'s `centerContent`. */
    headerCenter?: React.ReactNode;
    /**
     * Extra content rendered inside the sticky header, directly above the
     * `ColumnLabelsRow` label row — full width, not split into a left/right
     * column pair like `headerLeft`/`headerRight`. Sticks together with the
     * label row as one unit (same `headerStickyOffset`). See `headerFooter`
     * for the equivalent slot below the label row.
     *
     * Renders whenever `headerLeft`, `headerRight`, `headerTop`, or
     * `headerFooter` is given.
     */
    headerTop?: React.ReactNode;
    /**
     * Extra content rendered inside the sticky header, directly below the
     * `ColumnLabelsRow` label row and above the timeline itself — full width,
     * not split into a left/right column pair like `headerLeft`/`headerRight`.
     * Sticks together with the label row as one unit (same `headerStickyOffset`).
     * See `headerTop` for the equivalent slot above the label row.
     *
     * Renders whenever `headerLeft`, `headerRight`, `headerTop`, or
     * `headerFooter` is given — `headerFooter`/`headerTop` alone (with both
     * label slots omitted) still shows the sticky header block, just with an
     * empty label row.
     */
    headerFooter?: React.ReactNode;
    /**
     * A decorative layer behind the spine, centred horizontally on it and as tall as the timeline body (below the sticky
     * header, so it does not run under it), clipped to that box. Any React node; the component supplies no data and no
     * drawing, only the layer. It paints under the phase and marker rows and under the sticky header, is `aria-hidden`
     * and `pointer-events: none`, and renders in the full-width view only (the compact view has no spine). Omitting it
     * (or passing `null` or `false`) renders nothing extra: the timeline list is not wrapped.
     *
     * Decoration only: do not put content here that someone needs to read or click.
     */
    spineBackground?: React.ReactNode;
    /**
     * Lays the full view's dots out on a vertical scale the app supplies, instead of spacing rows by their content: each
     * phase and milestone dot is centred on `positionOf` of its own date (the date the timeline sorts by: the end of a
     * range, read to the month; "present" is today). Use it to line the dots up with something drawn to a scale in
     * `spineBackground`; the component knows nothing about what that is.
     *
     * - Dots closer than `SPINE_SCALE_MIN_DOT_GAP_PX` (edge to edge) stack; the dots after them catch up at the next gap.
     * - The scaled rows fill at least `height`; the rows after the last one on the scale keep their normal layout below.
     * - The timeline's own year labels are hidden on the scaled rows.
     * - The scale starts `SPINE_SCALE_TOP_INSET_PX` below the top of the timeline, clear of the sticky header, and the
     *   `spineBackground` layer moves down with it, so positions stay measured from the top of the background.
     * - Cards keep their content and may overlap: style them back (faded, inert) while the scale is on.
     * - Turning it on or off keeps the row nearest the top of the screen in place, and animates (instant under reduced
     *   motion). Nothing is measured on resize or when a card opens: positions come from dates alone.
     *
     * Keep the object stable (`useMemo`, state or a module constant): a new object each render lays the rows out again.
     * Omitting it (or passing `undefined`) keeps the normal layout. Full view only: the compact view is unchanged.
     */
    spineScale?: TimelineSpineScale;
    /**
     * Holds every phase/milestone dot that is under the sticky header, as a
     * small trail inside it: read from where each dot (`data-timeline-dot-key`)
     * sits, at most once per animation frame while the page scrolls or resizes,
     * so a fast scroll or a jump collects every dot it passes. Renders in its
     * own slot above `headerTop`, so it
     * composes with `headerTop`/`headerFooter`/`headerLeft`/`headerRight`
     * rather than competing with them for the same space.
     *
     * On by default: unlike the other header slots, this isn't content a
     * consumer opts into supplying — it's a `TimelineTwoColumn`-owned
     * behaviour that needs `headerStickyOffset` and nothing else to make
     * sense. Set to `false` to opt out entirely (no scroll or resize listener,
     * no trail row) — e.g. a consumer building their
     * own scroll-driven header instead.
     * @default true
     */
    dotTrail?: boolean;
    /**
     * Whether the sticky header becomes a raised card once the timeline is under it: it takes the card surface and slides a few
     * pixels down from the page's own header, over the first items. Set to `false` to keep it flat where it is pinned, at
     * `headerStickyOffset`, with its opaque background, so it never slides over the items or leaves a gap above itself.
     * Has no effect without a sticky header.
     * @default true
     */
    liftHeader?: boolean;
    /**
     * Top offset (px) for the sticky header, for a consumer whose own fixed or
     * sticky header already occupies the top of the viewport. Has no effect
     * unless `headerLeft`/`headerRight`/`headerTop`/`headerFooter`/`dotTrail`
     * is also given.
     * @default 0
     */
    headerStickyOffset?: number;
    /** Glossary words: a link in a card's Markdown description to one of them shows its meaning in a tooltip. */
    glossary?: MarkdownContentProps['glossary'];
};
/**
 * Sidebar content for a timeline section page.
 *
 * Contains the heading, description paragraphs, and optional status chip shown
 * alongside `TimelineTwoColumn` in a two-column section layout.
 */
interface TimelineSidebar {
    /** Short label shown above `heading` (e.g. a section eyebrow/kicker). */
    overline: string;
    /** Main sidebar heading. */
    heading: string;
    /** Body paragraphs, rendered in order below `heading`. */
    body: string[];
    /** Optional status chip label rendered near the heading (e.g. `'In progress'`). */
    statusChip?: string;
}
/**
 * Column header labels for the two columns of a `TimelineTwoColumn` layout.
 *
 * Both `leftSubtitle` and `rightSubtitle` are optional short-description lines
 * rendered below the column label.
 */
interface TimelineColumnLabels {
    /** Label shown above the left column. */
    left: string;
    /** Optional short-description line rendered below the left column label. */
    leftSubtitle?: string;
    /** Label shown above the right column. */
    right: string;
    /** Optional short-description line rendered below the right column label. */
    rightSubtitle?: string;
}
/**
 * Aggregated props for a complete timeline section — sidebar, column labels, and phases.
 *
 * Pass the result of a data factory directly to a timeline section view component:
 * ```tsx
 * const data: TimelineSectionData = createCareerTimelineSectionData();
 * <CareerTimelineSection {...data} />
 * ```
 */
interface TimelineSectionData {
    /** Sidebar heading, body, and optional status chip. */
    sidebar: TimelineSidebar;
    /** Labels for the two `TimelineTwoColumn` columns. */
    columnLabels: TimelineColumnLabels;
    /** The phases to render. */
    phases: TimelinePhase[];
}

type PhaseCardProps = Omit<BoxProps, 'children'> & {
    /** The timeline phase data to render. */
    phase: TimelinePhase;
    /** Runtime done override from the parent timeline (local toggle state). Defaults to phase.done. */
    done?: boolean;
    /** Runtime overdue override from the parent timeline. Adds a red warning border to the card. */
    overdue?: boolean;
    /** Set by the parent when this phase's date range overlaps another phase. Shows a ⚠ Date overlap badge. */
    dateConflict?: boolean;
    /** Human-readable explanation of the overlap rendered in a Tooltip on the badge. */
    dateConflictLabel?: string;
    /**
     * Controlled expansion state. When provided together with `onRequestExpand`,
     * the card operates in controlled mode and the parent owns the open/close state.
     */
    isExpanded?: boolean;
    /** Called when the user clicks or keys the card to toggle details. Controlled mode only. */
    onRequestExpand?: () => void;
    /** When true, suppresses box-shadow so the card appears flat (used when another card is expanded). */
    suppressElevation?: boolean;
    /**
     * When true, the viewed eye indicator shows as filled (success colour).
     * Only renders the indicator when `onMarkViewed` is also provided.
     */
    isViewed?: boolean;
    /**
     * Called when the user clicks the viewed eye button. Provide this to enable the indicator.
     * The parent is responsible for persisting the viewed state.
     */
    onMarkViewed?: () => void;
    /**
     * Icon rendered in the expandable-details count badge. Defaults to the bundled inline SVG subtask icon.
     * Pass `null` to suppress the icon and show only the count number.
     */
    expandableIcon?: ReactNode$1;
    /**
     * Which column the card sits in — controls which outer edge the viewed eye button floats on.
     * - `'right'` (default): right bottom corner (outer edge, away from spine).
     * - `'left'`: left bottom corner (mirrored outer edge, away from spine).
     */
    columnSide?: 'left' | 'right';
    /**
     * The page opens the phase's details elsewhere when the card is clicked (see `TimelineTwoColumnProps.onPhaseOpen`), so
     * the card is clickable even with no sub-items; `onRequestExpand` then opens that panel instead of expanding the card.
     */
    opensPanel?: boolean;
    /**
     * Forwarded from `TimelineTwoColumn.onPhasesChange`.
     *
     * When provided, the corner overlap-warning badge opens a rich `PhaseWarningPopover`
     * (range sliders + mini Gantt ruler + Apply/Cancel) instead of a plain string tooltip.
     * The popover calls this with the full updated phases array on "Apply".
     *
     * When omitted, the badge is read-only — plain tooltip only.
     */
    onPhasesChange?: (updated: TimelinePhase[]) => void;
    /**
     * The full `phases` array from `TimelineTwoColumn` — passed down only when
     * `onPhasesChange` is also provided. Used by `PhaseWarningPopover` to compute
     * the conflict group and to merge updated dates on Apply.
     */
    allPhases?: TimelinePhase[];
    /**
     * Done state for each task (sub-item) in this phase, keyed by `String(task.key)`.
     * `idx-${n}` fallback keys are accepted for compatibility with legacy index-based wiring.
     * Falls back to `task.done` from the data when absent.
     */
    taskDoneStates?: Record<string, boolean>;
    /**
     * Called when the user clicks a task toggle icon.
     * When provided, task rows are interactive; when absent they are decorative.
     */
    onToggleTask?: (taskIndex: number, done: boolean) => void;
    /**
     * Shows the card as one line ("<date> · <title>") while it is closed: the timeline sets it on rows laid out by
     * `spineScale`, where stacked cards would otherwise cover each other. Opening the card shows it in full. @default false
     */
    oneLine?: boolean;
};

/**
 * Expandable card for a single timeline phase.
 *
 * Renders the phase title, description, date, optional icon strips (platforms,
 * clients, projects), and a collapsible bullet-point detail section.
 * Operates in controlled mode when `onRequestExpand` is provided; falls back to
 * internal toggle state otherwise.
 *
 * Status badge (overdue / active / scenario) is resolved automatically from props.
 *
 * **Quality status (18 Sep 2026):** DoD 20/27 · Best practices not re-audited
 */
declare function PhaseCard({ phase, done, overdue, dateConflict, dateConflictLabel, isExpanded, onRequestExpand, opensPanel, suppressElevation, expandableIcon, isViewed, onMarkViewed, columnSide, onPhasesChange, allPhases, taskDoneStates, onToggleTask, oneLine, sx, ...other }: PhaseCardProps): React.JSX.Element;

type MilestoneBadgeProps = Omit<PaperProps, 'children'> & {
    /** The milestone data object from the parent phase's `milestones` array. */
    milestone: TimelineMilestone;
    /** Dims and desaturates the card. Mirrors the checklist done state from the parent timeline. */
    done?: boolean;
    /** Whether this card's details section is currently expanded. Controlled by the parent accordion. */
    isExpanded: boolean;
    /** Called when the user clicks or keys Enter/Space to toggle this card open or closed. */
    onRequestExpand: () => void;
    /** When true, suppresses box-shadow so the card appears flat (used when another card is expanded). */
    suppressElevation?: boolean;
    /**
     * Icon rendered in the expandable-details count badge. Defaults to the bundled inline SVG subtask icon.
     * Pass `null` to suppress the icon and show only the count number.
     */
    expandableIcon?: ReactNode$1;
    /**
     * Stable unique id prefix used to construct the `aria-controls` / `id` pair for the
     * expandable details region. Should be unique across all milestones on the page
     * (e.g. `"${phaseKey}-${milestoneIndex}"`). Falls back to a sanitised title slug
     * when omitted, which can collide if two milestones share the same title.
     */
    stableId?: string;
    /**
     * When true, the viewed eye indicator shows as filled (success colour).
     * Only renders when `onMarkViewed` is also provided.
     */
    isViewed?: boolean;
    /** Called when the user clicks the viewed eye button. Parent handles persistence. */
    onMarkViewed?: () => void;
    /**
     * Which column this milestone sits in. Left-column milestones right-align their
     * collapsed title and inline elements so text sits flush against the centre spine.
     * Alignment resets to left when the card is expanded.
     * @default 'right'
     */
    columnSide?: 'left' | 'right';
    /**
     * Done state for each task (sub-item) in this milestone, keyed by `String(task.key)`.
     * `idx-${n}` fallback keys are accepted for compatibility with legacy index-based wiring.
     * Falls back to `task.done` from the data when absent.
     */
    taskDoneStates?: Record<string, boolean>;
    /**
     * Called when the user clicks a task toggle icon.
     * When provided, task rows are interactive; when absent they are decorative.
     */
    onToggleTask?: (taskIndex: number, done: boolean) => void;
    /**
     * Shows the card as one line ("<date> · <title>") while it is closed: the timeline sets it on rows laid out by
     * `spineScale`, where stacked cards would otherwise cover each other. Opening the card shows it in full. @default false
     */
    oneLine?: boolean;
};

/**
 * Milestone card — spine-adjacent badge that expands/collapses on click.
 * Expansion is controlled externally (accordion: at most one open per phase).
 * The parent wrapper in TimelineTwoColumn owns z-index and blur animations.
 *
 * **Quality status (18 Sep 2026):** DoD 19/27 · Best practices not re-audited
 */
declare function MilestoneBadge({ milestone: m, done, isExpanded, onRequestExpand, suppressElevation, expandableIcon, stableId, isViewed, onMarkViewed, columnSide, taskDoneStates, onToggleTask, oneLine, sx, ...other }: MilestoneBadgeProps): React.JSX.Element;

type TimelineDotComponentProps = Omit<BoxProps, 'color' | 'onClick'> & {
    /** Icon to render inside the dot. Accepts a `width` prop for sizing. */
    icon?: ReactNode$1;
    /** MUI palette key — controls background colour and shadow tint. @default 'primary' */
    color?: HighlightedPaletteKey;
    /**
     * Size variant.
     * - `'phase'`: 42px (all states). Active state adds a pulsing ring halo — no size change.
     * - `'milestone'`: 34px fixed.
     * @default 'phase'
     */
    size?: 'phase' | 'milestone';
    /** Shows pulsing ring halo around the dot (phase size only). Does not change dot size. */
    active?: boolean;
    /**
     * Done state — replaces icon with animated checkmark and dims milestone badges.
     * In checklist mode this is driven by the toggle state; in read-only mode it
     * reflects `phase.milestones[].done` from the data model.
     */
    done?: boolean;
    /**
     * Increment on each done/undone toggle to remount the icon wrapper
     * and restart the spring-pop animation cleanly.
     */
    animationKey?: number;
    /**
     * Overrides the dot circle background colour. Accepts any CSS colour string (e.g. `'#111'`).
     * Useful when a brand icon has a specific colour that clashes with the palette-derived background.
     * Ignored when `done=true` — done dots always render success-green.
     */
    dotBg?: string;
    /** Makes the dot clickable. Omit for decorative (read-only) dots. */
    onClick?: () => void;
};

/**
 * Unified dot circle for the timeline component.
 *
 * Replaces both the inner content of MUI `<TimelineDot>` in `timeline-two-column.tsx`
 * and the badge circle in `MilestoneBadge`. The outer separator / positioning wrapper
 * remains in the parent.
 *
 * Two mutually exclusive inner states:
 * 1. `done` → animated checkmark SVG (always success/green — see `resolveEffectiveColor`)
 * 2. default → `icon` prop
 *
 * Active dots show a pulsing ring halo via `::after`.
 * In checklist mode pass `onClick`, `role`, `aria-checked`, `aria-label`, `tabIndex`.
 *
 * ## Overflow strategy
 *
 * The outer Box has `overflow: visible` so the `::after` ring (which extends 5 px
 * outside via `inset: -5`) is not clipped. An inner clip Box with `overflow: hidden`
 * and `border-radius: 50%` keeps the icon inside the circle shape.
 *
 * **Quality status (18 Sep 2026):** DoD 19/27 · Best practices not re-audited
 */
declare function TimelineDot({ icon, color, size, active, done, animationKey, dotBg, onClick, onKeyDown, role, 'aria-checked': ariaChecked, 'aria-label': ariaLabel, tabIndex, className, sx, ...other }: TimelineDotComponentProps): React.JSX.Element;

/**
 * Two-column alternating timeline.
 *
 * Phases are sorted automatically (active pinned first, then newest → oldest).
 * Each phase renders a dot on the central spine and a card in the left or right
 * column depending on `phase.side`. Milestone dots appear at equal intervals
 * along the spine between consecutive phases.
 *
 * Two modes:
 * - **Default (read-only):** cards are expandable on click; no done/overdue state.
 * - **Checklist:** pass `checklist` to enable dot-click toggling, done dimming,
 *   and automatic overdue detection (past date + not done + not active → red).
 *
 * For hero navigation use, pass `selectedPhaseKey` + `onPhaseSelect` to control
 * which phase dot appears active from the outside.
 *
 * To open one item from elsewhere on the page (a link in a bio), give it an `anchor` and call
 * `reveal(anchor)` on the ref — see `TimelineTwoColumnHandle`.
 *
 * **Quality status (19 Sep 2026):** DoD 23/27 · Best practices 13/13
 */
declare const TimelineTwoColumn: React.ForwardRefExoticComponent<Omit<TimelineTwoColumnProps, "ref"> & React.RefAttributes<TimelineTwoColumnHandle>>;

type ChecklistProgress = {
    /** Items done. */
    done: number;
    /** Items in all. */
    total: number;
    /** `done` of `total`, rounded to a whole percent; 0 for an empty timeline. */
    percent: number;
};
/**
 * Progress through a checklist timeline, from the `done` fields in `phases`: each step of a phase is one item, and a
 * phase with no steps is one item of its own. Milestones are not counted. A page header or a stepper shows the same
 * number as the cards do.
 */
declare function getChecklistProgress(phases: TimelinePhase[]): ChecklistProgress;

/** Props for the `ColumnLabelsRow` component. */
type ColumnLabelsRowProps = Omit<BoxProps, 'children'> & {
    /** Content for the left column header slot — a label, an icon, a control, a link, anything. */
    leftContent?: ReactNode$1;
    /** Content for the right column header slot — see `leftContent`. */
    rightContent?: ReactNode$1;
    /** A small control centred on the spine between the labels; takes no room, at most 80px wide, inert while folded. */
    centerContent?: ReactNode$1;
    /**
     * Folds the row away: it takes no height and fades out, and unfolds again when this goes back to `false` (with no
     * animation under reduced motion). The labels stay in the document and the accessibility tree while it is folded,
     * so assistive technology can still read them. Interactive content in a slot stays focusable.
     * @default false
     */
    collapsed?: boolean;
};

/**
 * Column-header labels rendered above `TimelineTwoColumn`'s two columns.
 *
 * `leftContent`/`rightContent` are the label slots, resolved independently
 * per side, and `centerContent` sits in the gap between them over the spine —
 * see the README's Design decisions.
 *
 * **Quality status (25 Sep 2026):** DoD 23/27 · Best practices not re-audited
 */
declare function ColumnLabelsRow({ leftContent, rightContent, centerContent, collapsed, sx, ...other }: ColumnLabelsRowProps): React.JSX.Element;
declare namespace ColumnLabelsRow {
    var displayName: string;
}

/** Minimum space between two neighbouring dots on the scale, edge to edge: dots that share a date stack this far apart. */
declare const SPINE_SCALE_MIN_DOT_GAP_PX = 16;

/**
 * Props for `TimelineCompact`.
 *
 * Accepts the same `phases` array as `TimelineTwoColumn` — no separate data model.
 * Swap at a breakpoint without changing the data layer:
 *
 * ```tsx
 * {isMobile
 *   ? <TimelineCompact phases={phases} />
 *   : <TimelineTwoColumn phases={phases} columnLabels={...} sidebar={...} />
 * }
 * ```
 *
 * The props below mirror the equivalent `TimelineTwoColumnProps` — they are passed
 * through automatically when `TimelineTwoColumn` switches to compact on mobile.
 */
interface TimelineCompactProps extends BoxProps {
    /**
     * Timeline phases to render as accordion rows.
     *
     * Each phase maps to one accordion item:
     * - Summary: coloured dot + title + date
     * - Details: description text + task children list + milestone list
     */
    phases: TimelinePhase[];
    /**
     * Enables interactive checklist behaviour:
     * - Phase and milestone dots become clickable to toggle done state.
     * - Done items render with a green dot and reduced opacity.
     * - Task children render as checkboxes.
     * @see TimelineTwoColumnProps.checklist
     */
    checklist?: boolean;
    /**
     * Sort direction for phases and milestones — mirrors `TimelineTwoColumnProps.sortOrder`.
     * @default 'desc'
     * @see TimelineTwoColumnProps.sortOrder
     */
    sortOrder?: 'asc' | 'desc' | 'key';
    /**
     * Set of viewed phase keys. `phase-${phase.key}` is added when a phase accordion is opened.
     * @see TimelineTwoColumnProps.viewedKeys
     */
    viewedKeys?: Set<string>;
    /**
     * Called when a phase accordion is opened for the first time — key format `phase-${phase.key}`.
     * @see TimelineTwoColumnProps.onMarkViewed
     */
    onMarkViewed?: (key: string) => void;
    /**
     * Room (px) left above an item `reveal(anchor)` scrolls to, for the page's own fixed header — the same value as
     * `TimelineTwoColumnProps.headerStickyOffset`, which passes it through.
     * @default 0
     */
    headerStickyOffset?: number;
    /**
     * Called when the user clicks a phase dot in checklist mode.
     * @see TimelineTwoColumnProps.onPhaseDoneToggle
     */
    onPhaseDoneToggle?: (key: number, done: boolean) => void;
    /**
     * Called when the user clicks a milestone dot in checklist mode.
     * @see TimelineTwoColumnProps.onMilestoneDoneToggle
     */
    onMilestoneDoneToggle?: (phaseKey: number, milestoneIndex: number, done: boolean) => void;
    /**
     * Called when the user toggles a task checkbox.
     * @see TimelineTwoColumnProps.onTaskDoneToggle
     */
    onTaskDoneToggle?: (phaseKey: number, milestoneIndex: number | null, taskIndex: number, done: boolean) => void;
}
/**
 * The ref handle of `TimelineCompact`: the compact view's `reveal(anchor)`. `TimelineTwoColumn`'s own `reveal` calls it
 * below `md`.
 */
type TimelineCompactHandle = {
    /**
     * Opens the phase whose `anchor` matches, or the phase holding that milestone (closing any other). A milestone with
     * details opens its details dialog; otherwise the item is scrolled below the page header, focused and outlined.
     * Does nothing for an unknown anchor.
     */
    reveal: (anchor: string) => void;
};

/**
 * Collapsible accordion view of timeline phases and milestones,
 * optimised for mobile and narrow-viewport contexts.
 *
 * One phase = one accordion row. Expanding a row reveals its milestones in
 * the order controlled by `sortOrder`. In checklist mode each phase and
 * milestone row shows a completion toggle.
 *
 * Shares the same `TimelinePhase` data model as `TimelineTwoColumn` — the
 * same dataset can render both views from a single source.
 *
 * Forwards a ref (`TimelineCompactHandle`) whose `reveal(anchor)` opens a phase
 * or milestone by its `anchor`, like `TimelineTwoColumn`'s.
 *
 * **Quality status (17 Sep 2026):** DoD 25/27 · Best practices 13/13
 */
declare const TimelineCompact: React.ForwardRefExoticComponent<Omit<TimelineCompactProps, "ref"> & React.RefAttributes<TimelineCompactHandle>>;

interface TaskDetailsRendererProps extends BoxProps {
    task: Task;
    checklist?: boolean;
    /** Index-based done state array — position `i` maps to the task at index `i`. Use `Record<string, boolean>` shape for keyed components like `MilestoneBadge`. */
    taskDoneState?: boolean[];
    onTaskToggle?: (taskIdx: number) => void;
    emptyState?: ReactNode$1;
}

/**
 * Renders the detailed content for a single timeline task or milestone.
 *
 * Handles all content variants in priority order:
 * - Inline `description` string → rendered as `body2` text.
 * - `details.summary` → ReactNode summary paragraph.
 * - `details.content` → ReactNode free-form content block.
 * - Nested `tasks` array → rendered via `TaskList` (optionally in checklist mode).
 *
 * Falls back to `emptyState` text when no content is present.
 *
 * **Quality status (18 Sep 2026):** DoD 16/27 · Best practices 13/13 — README missing · no stories · JSDoc prop coverage incomplete · no roadmap
 * @internal — used by `TaskDetailsModal` and `PhaseAccordionRow`.
 */
declare function TaskDetailsRenderer({ task, checklist, taskDoneState, onTaskToggle, emptyState, sx, ...other }: TaskDetailsRendererProps): React.JSX.Element;

/**
 * Resolves a `TimelineDotProps['color']` value to a `HighlightedPaletteKey` safe
 * for indexing into `theme.vars.palette[color]`.
 *
 * - `done=true` always returns `'success'` (green checkmark — same convention as
 *   `TimelineTwoColumn`'s done-dot colour enforcement rule).
 * - `'inherit'` and `'grey'` fall back to `'primary'` — neither maps to a
 *   `mainChannel`-capable palette slot.
 * - `undefined` falls back to `'primary'`.
 */
declare function resolveCompactColor(color: TimelineDotProps['color'] | undefined, done?: boolean): HighlightedPaletteKey;

/** Diameter (px) of the coloured dot in the accordion phase summary row. */
declare const COMPACT_PHASE_DOT_SIZE = 32;
/** Diameter (px) of the coloured dot in each milestone row.
 * Smaller than the phase dot to establish visual hierarchy (phase = 32 px, milestone = 24 px).
 * Matches the proportional ratio used by `TimelineTwoColumn` (42 px phase, 34 px milestone). */
declare const COMPACT_MILESTONE_DOT_SIZE = 24;
/**
 * Size (px) of the icon rendered inside the phase summary dot.
 * Must be smaller than `COMPACT_PHASE_DOT_SIZE` to fit inside the circle.
 */
declare const COMPACT_PHASE_ICON_SIZE = 18;
/**
 * Minimum acceptable diameter for the phase dot.
 * Must stay at or above this to remain glanceable at mobile font scales.
 */
declare const COMPACT_MIN_PHASE_DOT_SIZE = 18;
/**
 * Minimum acceptable diameter for the milestone dot.
 * Must stay at or above this to remain visible as a distinct element.
 */
declare const COMPACT_MIN_MILESTONE_DOT_SIZE = 18;

/** The four parts of a page header, top to bottom. Each can be pinned as a smaller row under the top bar. */
type MinimisingHeaderRow = 'breadcrumb' | 'title' | 'description' | 'tabs';
/**
 * A part of the header: the node the page shows, or a function that is asked for it, with `false` for the page and `true` for
 * the pinned row (give a smaller one: a plain `<p>` for the title, `noWrap` text for the description). A plain node is used for
 * both.
 */
type MinimisingHeaderPart = ReactNode$1 | ((pinned: boolean) => ReactNode$1);
/**
 * How far down the pinned rows start, in px: the height of the page's top bar. A number is one height; an object gives a height
 * from each of MUI's breakpoints up (`{ xs: 56, sm: 64 }`).
 */
type MinimisingHeaderOffset = number | Partial<Record<Breakpoint, number>>;
/**
 * Props for `<MinimisingHeader>`. `sx` is merged onto the root `Box`, which takes the ref; other `Box` props reach it too.
 */
interface MinimisingHeaderProps extends Omit<BoxProps, 'children' | 'ref' | 'title'> {
    /** The trail over the title. Left out, there is no such row. */
    breadcrumb?: MinimisingHeaderPart;
    /** The page's title. Left out, there is no such row. */
    title?: MinimisingHeaderPart;
    /** The paragraph under the title. Left out, there is no such row. */
    description?: MinimisingHeaderPart;
    /** The tabs under the description. The pinned tabs are the only pinned row a person can use. Left out, there is no such row. */
    tabs?: MinimisingHeaderPart;
    /** The height of the page's top bar, under which the rows are pinned. @default 0 */
    topOffset?: MinimisingHeaderOffset;
    /** The height of each pinned row, in px; any left out is the default (breadcrumb 24, title 28, description 20, tabs 36). */
    rowHeights?: Partial<Record<MinimisingHeaderRow, number>>;
    /** The space above the first pinned row, in px. @default 8 */
    padding?: number;
}

/**
 * MinimisingHeader — a page header (a breadcrumb, a title, a description and tabs) that pins smaller versions of its parts under
 * the page's top bar as the page scrolls. As soon as a part starts to slide under the top bar, and the rows pinned above it, a
 * small row for it is pinned in its place, in the same order, so the page keeps its context in view and no part is ever half
 * hidden without its small version. The pinned rows take no room in the page: the page does not move when one appears.
 *
 * It measures where each part is when the window scrolls or resizes. Give each part as a node, or as a function that draws a
 * smaller one for the pinned row (`(pinned) => …`). `topOffset` is the height of the top bar the rows go under.
 *
 * @example
 * <MinimisingHeader
 *   topOffset={{ xs: 56, sm: 64 }}
 *   breadcrumb={<Breadcrumbs items={items} />}
 *   title={(pinned) => (pinned ? <Typography variant="subtitle1">{title}</Typography> : <PageHeader title={title} />)}
 *   description={<Typography>{description}</Typography>}
 *   tabs={<Tabs value={view} onChange={onChange}>…</Tabs>}
 * />
 */
declare const MinimisingHeader: React.ForwardRefExoticComponent<MinimisingHeaderProps & React.RefAttributes<HTMLDivElement>>;

/**
 * The top bar's height at a window width, in px. A number is the same everywhere; an object gives the height from each breakpoint
 * up, so the one of the widest breakpoint the window has reached counts (the narrowest given one below them all, 0 with none).
 */
declare function resolveTopOffset(offset: MinimisingHeaderOffset | undefined, windowWidth: number, breakpoints: Record<Breakpoint, number>): number;
/**
 * The height the whole pile takes when every one of `rows` is shown: the space above and each row. The last row has no space
 * under it, so the pile's bottom line is drawn inside it.
 */
declare function stackHeight(heights: Partial<Record<MinimisingHeaderRow, number>> | undefined, padding: number, rows?: readonly MinimisingHeaderRow[]): number;
/**
 * Which rows are pinned, given where the top edge of each part of the page header is, in px from the top of the window. A row is
 * pinned as soon as its part starts to slide under the pile: its top edge has reached the top of the slot the row would fill,
 * which is under the top bar, the space above the pile and the rows pinned before it. The rows come in order, so one is never
 * pinned before the one above it, and a part that is not given is skipped. The tabs are the exception when their bottom edge is
 * given (`bottoms.tabs`): they pin only once the page's tabs have slid all the way under, their bottom at the bottom of the slot,
 * so the pinned tabs' line lands on the page tabs' line and the two are never seen at once (the page's tabs are taller).
 */
declare function pinnedRows(tops: Partial<Record<MinimisingHeaderRow, number>>, topOffset: number, heights: Partial<Record<MinimisingHeaderRow, number>> | undefined, padding: number, bottoms?: Partial<Record<MinimisingHeaderRow, number>>): Record<MinimisingHeaderRow, boolean>;
/**
 * Where the window must be scrolled to (from the top of the page) for a view whose top is `viewTop` px down the page to sit
 * one `gap` under the pinned header. `pileBottom` is where the pinned header ends, in px from the top of the window: the top
 * bar plus `stackHeight()`.
 */
declare function pinnedViewScrollTop(viewTop: number, pileBottom: number, gap?: number): number;
/**
 * Scrolls the window so `view` (the tab panel after a switch of tab) sits right under the pinned header, so the tabs never move
 * on screen when the view changes. Call it only when the tabs were pinned at the switch; tabs still in the page stay where they are.
 */
declare function scrollToPinnedView(view: HTMLElement, pileBottom: number, gap?: number): void;
/**
 * The least height of a view, as a CSS length: the window less the pinned header, the gap under it and the page's own space
 * under the view. That much page is enough to scroll until the view's top sits one gap under the pinned header, so a switch of
 * view never has to move the tabs, and no more: with more, the page could be scrolled until the view's top slid under the pile.
 */
declare function viewMinHeight(pileBottom: number, gap?: number, bottomSpace?: number): string;

/** What a column's filter compares. */
type DataTableFilterType = 'text' | 'number' | 'date';
/**
 * How a filter compares a cell's value with its `filter`, named as AG Grid names them. For a date, `lessThan` reads as
 * "before" and `greaterThan` as "after".
 */
type DataTableFilterOperator = 'contains' | 'notContains' | 'equals' | 'notEqual' | 'startsWith' | 'endsWith' | 'lessThan' | 'greaterThan' | 'blank' | 'notBlank';
/** The words of the column menu and the filter bar. Any left out are English. */
interface DataTableMenuLabels {
    /** The accessible name of a column's menu button, from the column's label. */
    columnMenu?: (columnLabel: string) => string;
    /** The menu item that sorts the column ascending. */
    sortAscending?: string;
    /** The menu item that sorts the column descending. */
    sortDescending?: string;
    /** The menu item that opens the column's filter. */
    filter?: string;
    /** The menu item that opens the sort choices. */
    sortMenu?: string;
    /** The menu item that opens the choices for moving the column. */
    moveColumn?: string;
    /** The item that moves the column one place left. */
    moveLeft?: string;
    /** The item that moves the column one place right. */
    moveRight?: string;
    /** The menu item that hides the column. */
    hideColumn?: string;
    /** @deprecated Not used: columns are shown again from the toolbar's Columns panel, not from a plus in the header. */
    showHiddenColumns?: string;
    /** The accessible name of the filter popover, from the column's label. */
    filterTitle?: (columnLabel: string) => string;
    /** The accessible name of the operator list. */
    operator?: string;
    /** The label of the value input. */
    value?: string;
    /** The button that applies the filter. */
    apply?: string;
    /** The button that removes the column's filter. */
    clear?: string;
    /** What a refused value says: out of range, not a number or day, too long, or an operator the column does not offer. @default 'Enter a valid value.' */
    invalidValue?: string;
    /** The words for an operator on a column of this type, for example "Contains" or, for a date, "Before". */
    operatorLabel?: (operator: DataTableFilterOperator, filterType: DataTableFilterType) => string;
    /** The accessible name of the bar of active filters. */
    filters?: string;
    /** The accessible name of a chip's remove button, from the chip's text ("Status contains paid"). */
    removeFilter?: (summary: string) => string;
    /** The button that removes every filter. */
    clearAll?: string;
}
/** What a screen reader is told while a row is moved: which step of the move, the row and where it stands now. */
interface DataTableReorderEvent {
    type: 'lift' | 'move' | 'drop' | 'cancel';
    /** The row's id. */
    id: string | number;
    /** The row's place in the table now, counting from 1. For `move` and `drop`, the place it is over. */
    position: number;
    /** How many rows the table has. */
    total: number;
}

/** The words of the toolbar's panels. Any left out are English. */
interface DetailsTableToolbarLabels {
    /** The Columns button, which opens the panel that shows and hides columns. The key keeps its old name. @default 'Columns' */
    options?: string;
    /** The Columns panel's heading. */
    showHideColumns?: string;
    /** How many columns are hidden, beside that heading. */
    hiddenCount?: (count: number) => string;
    /** The Filter button while filters are in force, with how many. */
    filterCount?: (count: number) => string;
    /** The Filter panel when no filter is in force. */
    noFilters?: string;
    /** The label of the column choice that starts a new filter. */
    addFilter?: string;
    /** The button of that choice before a column is picked. */
    pickColumn?: string;
    /** What a filter value field says when its value is not one the column can be filtered by. */
    invalidValue?: string;
    /** The label of the Sort panel's column choice. */
    sortBy?: string;
    /** The Sort panel's choice that sorts by no column. */
    noSort?: string;
    /** The label of the Sort panel's direction choice. */
    direction?: string;
    /** The Sort panel's button that removes the sort. */
    clearSort?: string;
    /** The search button's and the box's accessible name. */
    search?: string;
    /** The search box's placeholder. */
    searchPlaceholder?: string;
    /** The accessible name of the button that empties the search box. */
    clearSearch?: string;
    /** The More button's accessible name: the menu of the page's extra actions, and at phone width of Sort, Columns, the toggle and the help. */
    more?: string;
    /** The info button's accessible name and its menu item, which show the table's hint. */
    help?: string;
    /** The accessible name of the status line's group of quick filters. */
    quickFilters?: string;
    /** The count at the right of the status line (`toolbarCount`), for example "178 of 622". */
    shownOf?: (shown: number, total: number) => string;
}
/** The words `DetailsTable` shows itself. Give them in the page's language; any left out are English. */
interface DetailsTableLabels {
    /** The table's hint, behind the toolbar's info button. */
    hint?: string;
    /** Shown instead of the table when there are no rows. */
    empty?: string;
    /** @deprecated Not used: the toolbar's Columns button (`toolbar.options`) replaced the old Columns button. */
    columns?: string;
    /** @deprecated Not used: the Columns panel counts the hidden columns (`toolbar.hiddenCount`). */
    columnsHidden?: (count: number) => string;
    /** A columns menu item's accessible name. */
    showColumn?: (columnLabel: string) => string;
    /** Shown under the header when the filters leave no row. */
    noMatches?: string;
    /** The words of the column menus and the filter bar. Any left out are English. */
    menu?: DataTableMenuLabels;
    /** The words of the toolbar: its Filter, Sort and Columns panels, the search, the More menu, the status line and the chips. Any left out are English. */
    toolbar?: DetailsTableToolbarLabels;
    /** The hint behind the toolbar's info button while rows can be moved (`reorderable`). */
    reorderHint?: string;
    /** The drag handle's accessible name (`reorderable`). */
    reorderRow?: string;
    /** The sentence a screen reader is told as a row is lifted, moved, dropped or put back (`reorderable`). */
    reorderAnnouncement?: (event: DataTableReorderEvent) => string;
    /** What a screen reader is told about a lifted row (`reorderable`). */
    reorderInstructions?: string;
    /** The panel's close button. */
    closeDetails?: string;
    /** The accessible name of the panel's "..." menu button (see `getRowMenuItems`). */
    rowMenu?: string;
    /** What the panel says while a new row is being made (`pending`). */
    pending?: string;
    /** The accessible name of the bar on the top of the page while rows are on their way (`loading`). @default 'Loading…' */
    loading?: string;
    /** The message above the rows when they could not be loaded (`loadFailed`). */
    loadFailed?: string;
    /** The message above the rows when they have not come after `slowAfterMs` (`loading`). */
    loadSlow?: string;
    /** The button of those two messages. @default 'Try again' */
    retry?: string;
    /** The accessible name of the bar over the table while a change is on its way (`busy`). */
    busy?: string;
    /** The label of the page size choice (`pagination`). */
    rowsPerPage?: string;
    /** The range shown in the pager, for example "1–25 of 34" (`pagination`). */
    rowsShown?: (from: number, to: number, total: number) => string;
    /** The previous page button's accessible name (`pagination`). */
    previousPage?: string;
    /** The next page button's accessible name (`pagination`). */
    nextPage?: string;
    /** The accessible name and tooltip of a row's trash button, from the row's title (`onRemoveRow`). */
    removeRow?: (title: string) => string;
    /** The accessible name of a row's checkbox, from the row's title (`selectable`). */
    selectRow?: (title: string) => string;
    /** The accessible name of the header checkbox that ticks every row on the page (`selectable`). */
    selectAll?: string;
    /** What the floating bar says, for example "3 rows selected" (`selectable`). */
    selected?: (count: number) => string;
    /** The accessible name of the bar's trash button (`onRemoveSelected`). */
    removeSelected?: string;
    /** The accessible name of the bar's close button, which clears the selection (`selectable`). */
    clearSelection?: string;
    /**
     * What the dragged element says while several ticked rows are dragged together, from how many, in the site's own word for its
     * rows ("3 components").
     * @default (count) => `${count} items`
     */
    dragging?: (count: number) => string;
}

/** What a member may do on the site. Mirrors the SDK's roles by value; the library never imports them. */
type MemberRole = 'owner' | 'editor' | 'member';
/** `invited`: the invitation is sent and not yet accepted. `active`: the person has signed in. */
type MemberState = 'invited' | 'active';
interface MembersBoardMember {
    /** Stable: the person's id (the SDK's `userId`). It is what `onSetRole` and `onRemove` are given. */
    id: string;
    email: string;
    /** What the person is called, when known; the list names them by it and shows the email in its own column. */
    name?: string | null;
    role: MemberRole;
    state: MemberState;
}
/**
 * What a call answers. Nothing (or `undefined`, `null`, an empty text) means it worked. A text is a refusal, in the site's words
 * (the last owner cannot be removed, an existing member cannot be invited), and is shown where the person acted. A call that throws
 * is shown as `words.failed`; the library never shows a thrown error's own message.
 */
type MembersBoardAnswer = void | string | null | undefined;
interface MembersBoardWords {
    columns: {
        name: string;
        email: string;
        role: string;
        state: string;
    };
    roles: Readonly<Record<MemberRole, string>>;
    states: Readonly<Record<MemberState, string>>;
    /** The small heading over the drawer's title: what one row is called ("Member"). */
    detailsLabel: string;
    /** The label of the role field in the drawer. */
    roleLabel: string;
    /** The toolbar's plus and its menu, one entry per role; `member` is the default the plus runs. */
    invite: Readonly<Record<MemberRole, string>>;
    /** The accessible name of the box the address to invite is typed in. */
    inviteEmail: string;
    /** Said under the table when there is no member. */
    empty: string;
    /** Refused before any call: the address is not an email address. */
    invalidEmail: string;
    /** Refused before any call: the address already belongs to a member. */
    alreadyMember: string;
    /** Refused before any call: the last owner would be removed or demoted. */
    lastOwner: string;
    /** The drawer menu's item that removes the member. */
    remove: string;
    /** The tooltip and accessible name of a row's remove button, from the member's name. */
    removeLabel: (name: string) => string;
    /** The notice while Undo is on offer. */
    removed: (name: string) => string;
    /** The notice once the removal has gone through. */
    removedDone: string;
    undo: string;
    retry: string;
    dismiss: string;
    /** Said when a call throws (offline, a server error). */
    failed: string;
    /** The accessible name of the drawer's "..." menu. */
    menu: string;
    /** The role field's save and its announcements. */
    save: string;
    cancel: string;
    saving: string;
    saved: string;
    invalid: string;
    /** What a yes/no property reads as; the members have none, but the drawer's words are complete. */
    yes: string;
    no: string;
    /** The table's own words (the empty text is `empty`). */
    table: DetailsTableLabels;
}
interface MembersBoardProps extends Omit<BoxProps, 'children' | 'ref'> {
    /** Everyone on the site, as the site holds it. A change to the list (after a call has worked) is the site giving the members again. */
    members: readonly MembersBoardMember[];
    /**
     * Whether the viewer may change the members (in the SDK, an owner). `false` is a read-only list: no Invite, no menu, and the role in
     * the drawer is shown, not edited.
     */
    canEdit: boolean;
    /** Invites a person by email with a role. Answer a refusal's text, or nothing when it worked. */
    onInvite: (input: {
        email: string;
        role: MemberRole;
    }) => MembersBoardAnswer | Promise<MembersBoardAnswer>;
    /** Changes a member's role. Answer a refusal's text, or nothing. */
    onSetRole: (id: string, role: MemberRole) => MembersBoardAnswer | Promise<MembersBoardAnswer>;
    /** Removes a member. Answer a refusal's text, or nothing. */
    onRemove: (id: string) => MembersBoardAnswer | Promise<MembersBoardAnswer>;
    words: MembersBoardWords;
    /** The roles on offer and their order. @default every role, owner first */
    roles?: readonly MemberRole[];
    /** The key the table remembers a person's hidden and moved columns under. Left out, the toolbar has no Columns button. */
    columnsStorageKey?: string;
    /** Opens this member's drawer at the start. */
    defaultOpenId?: string;
}

/**
 * MembersBoard: who is on a site, as the library's timeline board in its list view. A member is a row (name, email, role, state);
 * a click opens the one details drawer, where the role is changed and from whose menu the member is removed; the toolbar's plus
 * invites a person (the address is typed under the table, the plus's menu picks the role). It holds no data and calls no backend:
 * the site gives the members and three calls, and a call answers a refusal's text or throws. It disables what the viewer may not do
 * (`canEdit`) by leaving the controls out.
 *
 * @example
 * <MembersBoard members={members} canEdit={isOwner} words={words} onInvite={invite} onSetRole={setRole} onRemove={remove} />
 */
declare const MembersBoard: React.ForwardRefExoticComponent<MembersBoardProps & React.RefAttributes<HTMLDivElement>>;

/** Every role, owner first. */
declare const MEMBER_ROLES: readonly MemberRole[];

interface TaskListProps extends BoxProps {
    /** The task items to render. */
    tasks: Task[];
    /**
     * When `true`, renders a `Checkbox` before each task title so users can
     * toggle individual tasks done.
     * @default false
     */
    checklist?: boolean;
    /**
     * Resolved done-state per task (0-indexed, matches `tasks` array order).
     * When provided, overrides `task.done` for display and accessibility.
     * Must have the same length as `tasks`.
     */
    taskDoneState?: boolean[];
    /**
     * Called when the user toggles a task checkbox.
     * Receives the 0-based index of the toggled task.
     * Has no effect when `checklist={false}`.
     */
    onTaskToggle?: (taskIndex: number) => void;
    /**
     * Controls left-padding level.
     * - `'phase'` — top-level task list, `pl: 2` (default)
     * - `'milestone'` — nested under a milestone card, `pl: 3`
     * @default 'phase'
     */
    indent?: 'phase' | 'milestone';
}

/**
 * Renders a flat list of `Task` items for use inside timeline cards,
 * detail drawers, and modals.
 *
 * In **checklist mode** (`checklist={true}`) each row shows a `Checkbox`
 * that the consumer controls via `taskDoneState` + `onToggle`. In read-only
 * mode the list is purely presentational and tasks marked `done` in the
 * data receive a line-through style.
 *
 * Use `indent="milestone"` when the list sits inside a milestone card to
 * add an extra level of left padding relative to the phase-level baseline.
 *
 * **Quality status (18 Sep 2026):** DoD 23/27 · Best practices 13/13
 */
declare function TaskList({ tasks, checklist, taskDoneState, onTaskToggle, indent, sx, ...other }: TaskListProps): React.JSX.Element;

/** Props for `MarkdownEditor`. Native attributes, `sx` and `ref` go to its root `<div>`. */
interface MarkdownEditorProps extends Omit<BoxProps, 'children' | 'ref' | 'onChange'> {
    /**
     * The Markdown the editor shows. It is read when the editor first appears, and again whenever it changes to
     * something the editor did not itself just hand back through `onChange`.
     */
    value: string;
    /**
     * Called with the new Markdown after each edit. It is never called for text the editor merely opened, so a
     * document that is opened and left alone keeps exactly the characters it came with.
     */
    onChange: (markdown: string) => void;
    /** The hint shown while the document is empty. */
    placeholder?: string;
    /**
     * The name of the writing area for screen readers.
     * @default 'Post body'
     */
    label?: string;
    /** Shows the document but takes no edits. */
    disabled?: boolean;
    /**
     * Turns on images: a toolbar button, pasting and dropping. It receives the chosen image and returns the address it
     * was stored at, which the editor puts in the document. Throw an `Error` to show its message under the editor.
     * Without it the image button is hidden and images cannot be added.
     */
    onUploadImage?: (file: File) => Promise<string>;
    /**
     * The largest image to accept, in bytes.
     * @default 5242880 (5 MB)
     */
    maxImageSize?: number;
    /**
     * Places on the page a link can point to. Given, the link form also lists them (by `label`) and writes the pick as
     * `#<id>`, so a link to a timeline phase, say, is chosen rather than typed. Typing `#id` always works.
     */
    linkTargets?: readonly MarkdownLinkTarget[];
    /**
     * The app's glossary. Given terms, the toolbar has a "Glossary term" button: select text, pick a term, and the text
     * becomes an ordinary link to the term's page (with nothing selected, the term's own word is inserted). A term whose
     * address a link may not use (see the link rule) is left out of the list.
     */
    glossary?: MarkdownGlossary;
}

/**
 * A rich-text editor that reads and writes Markdown: what the author sees is formatted, what is stored is Markdown.
 * It looks like the blog's own text (`MarkdownContent`). It only hands back Markdown after an edit, so a document that
 * is opened and left alone keeps exactly the characters it came with. When the editor does write Markdown, its
 * habits (`_x_` written as `*x*`, a blank line before a list) are normalised, and the `&amp;` and `&gt;` it adds to
 * plain text are undone. With `onUploadImage`, images can be added from a button, by pasting, or by dropping.
 */
declare const MarkdownEditor: React__default.ForwardRefExoticComponent<MarkdownEditorProps & React__default.RefAttributes<HTMLDivElement>>;

/** Props for `MarkdownPreviewPanel`. Native attributes, `sx` and `ref` go to its root, an MUI `Card`. */
interface MarkdownPreviewPanelProps extends Omit<CardProps, 'children' | 'ref' | 'title'> {
    /** The Markdown to show, such as a form's draft body. */
    markdown: string;
    /** @default 'Preview' */
    title?: ReactNode$1;
    subheader?: ReactNode$1;
    /** Shown while the Markdown is empty. @default 'Nothing to preview yet. Start writing and it shows up here.' */
    emptyText?: ReactNode$1;
    /** Lists the headings above the text, as links. @default true */
    showToc?: boolean;
    /** The text above the headings. @default 'On this page' */
    tocTitle?: string;
    /** Which heading levels the list holds. @default [2, 3] */
    tocLevels?: number[];
    /**
     * The app's glossary, as for `MarkdownContent`: a link to one of its terms shows the definition in a tooltip, so the
     * preview matches the page. Keep `terms` the same array between renders.
     */
    glossary?: MarkdownGlossary;
}

/**
 * A live preview of Markdown, as a card beside a form (the `aside` of `DynamicForm`): the text as the site renders it
 * (`MarkdownContent`), with the list of its headings above it as links (`PostTableOfContents`), redrawn when the headings
 * change. For a generated editor that edits a Markdown body, as the blog form's preview does.
 */
declare const MarkdownPreviewPanel: React__default.ForwardRefExoticComponent<MarkdownPreviewPanelProps & React__default.RefAttributes<HTMLDivElement>>;

/** Whether a post is visible on the public blog. */
type PostFormStatus = 'draft' | 'published';
/** What the form edits. The page decides what each field is stored as. */
interface PostFormValues {
    title: string;
    /** The post's address: lowercase words joined by hyphens. */
    slug: string;
    description: string;
    tags: string[];
    /** Address of the cover image. Empty for no cover. */
    coverImageUrl: string;
    bodyMarkdown: string;
    status: PostFormStatus;
}
/** Props for `PostForm`. Native attributes, `sx` and `ref` go to its root `<div>`, which holds the `<form>`. */
interface PostFormProps extends Omit<BoxProps, 'children' | 'ref' | 'onSubmit'> {
    /** Starting values. Leave out for a new post. */
    initialValues?: Partial<PostFormValues>;
    /** Called with the values when the form is valid and submitted. */
    onSubmit: (values: PostFormValues) => void | Promise<void>;
    /** Shows a Cancel button when given. */
    onCancel?: () => void;
    /** Shows a Delete button, behind a confirmation, when given. */
    onDelete?: () => void | Promise<void>;
    /** A message from the page, such as a failed save. Shown above the buttons. */
    error?: string;
    /**
     * Height of anything fixed or sticky above the form, such as a top bar: a number of px or a CSS length. The sticky
     * preview stays below it instead of sliding under. Defaults to 0.
     */
    stickyOffset?: number | string;
    /**
     * Shows an "Upload image" button by the cover field when given. It receives the chosen image and returns the
     * address it was stored at, which the form puts in the cover field. Throw an `Error` to show its message.
     */
    onUploadCover?: (file: File) => Promise<string>;
    /** The largest cover image to accept, in bytes. Defaults to 5 MB. */
    maxCoverSize?: number;
    /**
     * Turns on images in the post body: an Image button in the editor, and pasting and dropping. It receives the chosen
     * image and returns the address it was stored at, which the editor puts in the post. Throw an `Error` to show its
     * message. Without it the body has no image button.
     */
    onUploadImage?: (file: File) => Promise<string>;
    /** The largest body image to accept, in bytes. Defaults to 5 MB. */
    maxImageSize?: number;
}

/**
 * A form for writing or changing a blog post, in two equal columns: the fields as cards on the left (details and the
 * Markdown body) and the live preview on the right, at least as tall as the fields. A publish switch and the buttons run
 * along the bottom. It is `DynamicForm` underneath, set up with the blog's fields and look; it edits plain values and
 * hands them to `onSubmit`, and saving is up to the page.
 */
declare const PostForm: React__default.ForwardRefExoticComponent<PostFormProps & React__default.RefAttributes<HTMLDivElement>>;

/** Props for `PostHero`. Native attributes, `sx` and `ref` go to its root `<header>`. */
interface PostHeroProps extends Omit<BoxProps<'header'>, 'children' | 'ref' | 'title'> {
    /** The post's title, rendered as the page's `h1`. */
    title: string;
    /** A sentence under the title, such as what a list page holds or a word's short definition. */
    subtitle?: string;
    /** When the post was published, as an ISO date string. Shown as "19 Apr 2026", read in UTC. */
    publishedAt?: string;
    /** Shown as "6 min read". */
    readingTimeMinutes?: number;
    /** The cover image, shown behind the title on a dark overlay. Without one, a plain brand-colour cover. */
    coverUrl?: string | null;
    /** Shown as small labels under the title. No filtering. */
    tags?: readonly string[];
}

/**
 * A page's banner: the title over the cover on a dark overlay, with an optional sentence under it and, for a blog post,
 * the date, reading time and tags.
 * Without a cover, a plain brand-colour gradient takes its place.
 */
declare const PostHero: React__default.ForwardRefExoticComponent<PostHeroProps & React__default.RefAttributes<HTMLElement>>;

/** Props for `PostTableOfContents`. Native attributes, `sx` and `ref` go to its root `<nav>`. */
interface PostTableOfContentsProps extends Omit<BoxProps<'nav'>, 'children' | 'ref'> {
    /**
     * The `id` of the element that holds the article, such as the one around `MarkdownContent`. Its headings are
     * listed, so the element must already be on the page when this mounts.
     */
    contentId: string;
    /**
     * Which heading levels to list, as numbers from 1 to 6. The default is 2 and 3: sections and their sub-sections,
     * since a post's title is its `h1`.
     * @default [2, 3]
     */
    levels?: number[];
    /**
     * The text above the list, which also names the navigation for screen readers.
     * @default 'On this page'
     */
    title?: string;
    /**
     * The height, in px, of anything sticky at the top of the screen, such as a header. A chosen heading stops below it
     * instead of sliding under it.
     * @default 96
     */
    scrollOffset?: number;
    /**
     * What scrolls: the `window` (a page), or the `nearest` scrollable ancestor of the article (a panel or dialog that
     * scrolls on its own). With `nearest`, the heading being read follows that element's scroll.
     * @default 'window'
     */
    scrollContainer?: 'window' | 'nearest';
    /**
     * Whether choosing a link writes `#heading` to the address bar. Switch it off where the page's address belongs to
     * something else, such as a dashboard.
     * @default true
     */
    updateHash?: boolean;
    /**
     * Whether a `#heading` already in the address scrolls to that heading when this mounts.
     * @default true
     */
    scrollToHash?: boolean;
}

/**
 * A list of an article's headings, as links that scroll smoothly to each one, with the heading being read marked.
 * It reads the headings from the page once it has mounted, so it always matches what is shown, and gives any heading
 * without an `id` one so it can be linked to. Shows nothing for an article with no headings. Smooth scrolling is
 * switched off for people who ask their system to reduce motion.
 */
declare const PostTableOfContents: React__default.ForwardRefExoticComponent<PostTableOfContentsProps & React__default.RefAttributes<HTMLElement>>;

/** Props for `PostCard`. Native attributes, `sx` and `ref` go to its root `Card`. */
interface PostCardProps extends Omit<CardProps, 'children' | 'ref' | 'title'> {
    /** The post's title: the card's heading and the text of its one link. */
    title: string;
    /** Where the card links to: the post's page. */
    href: string;
    /** When the post was published, as an ISO date string. Shown as "19 Apr 2026", read in UTC. */
    publishedAt: string;
    /** Shown as "6 min read". */
    readingTimeMinutes: number;
    /** A short summary, clamped to three lines. */
    description?: string;
    /** The cover image. Without one, a brand-colour cover with the title on it. */
    coverUrl?: string | null;
    /** Shown as small labels. No filtering. */
    tags?: readonly string[];
    /** Renders the link, e.g. Next.js `Link`. Defaults to a plain `<a>`. */
    LinkComponent?: ElementType;
}

/** Props for `PostList`. Native attributes, `sx` and `ref` go to its root `<ul>`. */
interface PostListProps extends Omit<BoxProps<'ul'>, 'children' | 'ref'> {
    /** The posts, in the order to show them. Each card's own `LinkComponent` wins over the list's. */
    posts: readonly PostCardProps[];
    /** Renders every card's link, e.g. Next.js `Link`. Defaults to a plain `<a>`. */
    LinkComponent?: ElementType;
}

/** A blog's posts as a grid of cards, in a real list, in the order given. */
declare const PostList: React__default.ForwardRefExoticComponent<PostListProps & React__default.RefAttributes<HTMLUListElement>>;

/**
 * One post in a blog grid: the cover, title, summary, date, reading time and tags. The title's link stretches over the
 * whole card, so the card is one click target and a single keyboard stop.
 */
declare const PostCard: React__default.ForwardRefExoticComponent<PostCardProps & React__default.RefAttributes<HTMLDivElement>>;

/**
 * Transforms a `TimelinePhase[]` array so that each milestone's column placement
 * is derived automatically from its `done` state:
 *
 * - `done: true`  → `side: 'left'`  (Complete column)
 * - `done: false` → `side: 'right'` (Remaining column)
 *
 * **When to use:**
 * For checklist-style timelines where the two columns represent "Complete" and
 * "Remaining" — and the column a milestone belongs to is a function of its progress
 * state, not of a manual data entry.
 *
 * **Explicit overrides are preserved:**
 * If a milestone already has an explicit `side` property set in the data, that value
 * is kept unchanged. The auto-assignment only fills in milestones where `ms.side` is
 * `undefined`.
 *
 * **Where this logic lives (architectural rationale):**
 * The library's `TimelineTwoColumn` component does not automatically re-route milestones
 * based on `done` because it has no knowledge of the columns' semantic meaning — a
 * consumer could use "Past / Future", "Professional / Personal", or any other axis.
 * This transform lives in the consuming app's data layer (`sections-api/`), which is
 * where business semantics belong. The library exports the function so consumers don't
 * have to rediscover the correct `side` mapping pattern.
 *
 * @example
 * ```ts
 * // In sections-api/store-readiness/data.tsx
 * import { assignMilestoneSidesByDone } from '@littlebranches/giselle-mui';
 *
 * export const storeReadinessPhases = assignMilestoneSidesByDone(rawPhases);
 * ```
 */
declare function assignMilestoneSidesByDone(phases: TimelinePhase[]): TimelinePhase[];

/** One stop of a `<Walktour>`. */
interface WalktourStep {
    /** CSS selector of the element to frame, for example `[data-tour="plan-checklist"]`. */
    target: string;
    /** Heading of the tooltip. */
    title: ReactNode$1;
    /** Body text of the tooltip. */
    content: ReactNode$1;
    /**
     * Where the tooltip sits relative to the target.
     * @default 'bottom'
     */
    placement?: 'top' | 'bottom' | 'left' | 'right' | 'center';
}
/** Button and announcement text, so an app can translate it. */
interface WalktourLabels {
    /** @default 'Next' */
    next?: string;
    /** @default 'Back' */
    back?: string;
    /** Ends the tour early, from the second step on. @default 'Skip' */
    skip?: string;
    /** @default 'Finish' */
    finish?: string;
    /** Accessible name of the close button. @default 'Close' */
    close?: string;
}
/**
 * Props for `<Walktour>`.
 *
 * The tour is not persisted: whether a visitor has already seen it is for the
 * consuming app to remember.
 */
interface WalktourProps {
    /** The stops of the tour, in order. */
    steps: WalktourStep[];
    /** Controlled: whether the tour is showing. Pair with `onClose` and `onFinish`. */
    open?: boolean;
    /**
     * Uncontrolled: whether the tour starts showing.
     * @default false
     */
    defaultOpen?: boolean;
    /** Fires with the new step index each time the visitor moves between steps. */
    onStepChange?: (index: number) => void;
    /** Fires when the visitor presses the primary button on the last step. */
    onFinish?: () => void;
    /** Fires when the visitor dismisses the tour early, with the close button, the skip button or Escape. */
    onClose?: () => void;
    /** Translatable button text. */
    labels?: WalktourLabels;
    /**
     * Thickness of the solid frame between the target and the edge of the spotlight, in pixels.
     * @default 16
     */
    spotlightPadding?: number;
}

/**
 * Walktour — a guided tour: dims the page, frames each step's target with a
 * spotlight and shows a tooltip with the step's title and text, a progress
 * bar, skip and back buttons, a close button and a "Next (1/5)" button.
 *
 * Built on the MIT-licensed `react-joyride` (an optional peer dependency);
 * the tooltip and every colour come from the theme. Escape closes the tour.
 * Whether a visitor has already seen it is not remembered here: that is for
 * the consuming app.
 *
 * @example
 * <Walktour
 *   steps={[{ target: '[data-tour="plan"]', title: 'Plan', content: 'Your checklist.' }]}
 *   defaultOpen
 *   onFinish={() => markTourSeen()}
 * />
 *
 * **Quality status (9 Nov 2026):** DoD not audited · Best practices not re-audited
 */
declare function Walktour({ open, defaultOpen, onFinish, onClose, ...other }: WalktourProps): React__default.JSX.Element | null;
declare namespace Walktour {
    var displayName: string;
}

/**
 * One image of the library, typed here by its shape so the library needs no CMS package: the SDK's asset with its
 * `usageCount` (`listWithUsage`) fits as it is.
 */
interface MediaLibraryAsset {
    id: string;
    /** The file's path in the bucket. */
    path: string;
    mime: string;
    bytes: number;
    width: number | null;
    height: number | null;
    /** A name to find the file by. Without one the path's last part is shown. */
    label: string | null;
    /** The alt text per language code; a language with none is absent. */
    alts: Readonly<Record<string, string | undefined>>;
    /** How many places use the image. */
    usageCount: number;
}
/** One place that uses an image: the SDK's asset usage fits as it is. */
interface MediaUsage {
    /** What holds the image: content (`item`), a page layout, or a page's share image. */
    sourceKind: 'item' | 'layout' | 'page';
    sourceId: string;
    /** The item's title or the page's key. */
    sourceLabel: string;
    /** The language of the entry, or `null` when it has none. */
    sourceLanguage: string | null;
    inPublished: boolean;
    inNewest: boolean;
    /** Only an older version holds it (restoring that version would bring the picture back). */
    inHistory: boolean;
}
/**
 * What `onDelete` gives back. `deleted: true` when the image is gone (`objectRemoved: false` says its file could not be
 * removed from storage and stays as an orphan); `deleted: false` with `usages` when it was refused because it is used.
 */
type MediaDeleteOutcome = {
    deleted: true;
    objectRemoved?: boolean;
} | {
    deleted: false;
    usages: readonly MediaUsage[];
};
/**
 * Every word of the media library, and every one required, so no English default reaches a screen in another language.
 * Build them with `createMediaLibraryWords(catalog)` from `@littlebranches/giselle-mui/cms-words`.
 */
interface MediaLibraryWords {
    empty: string;
    /** Shown for an image with no label and no usable path. */
    unnamed: string;
    /** What one image is called above its title in the drawer: "Image". */
    kindLabel: string;
    /** The list's column heads. */
    columns: {
        preview: string;
        name: string;
        size: string;
        usage: string;
        alt: string;
    };
    dimensions: (width: number, height: number) => string;
    /** A size in bytes in the language's units: `120 KB`, `1.4 MB`. */
    fileSize: (bytes: number) => string;
    /** The usage count: "Not used anywhere", "Used in 3 places". */
    usedOn: (count: number) => string;
    altMissing: string;
    /** From the names of the languages that have an alt text, joined. */
    altSet: (languages: string) => string;
    /** The labels of the drawer's fields; `usages` and `preview` also name their groups. */
    fields: {
        preview: string;
        file: string;
        replace: string;
        replaceHelp: string;
        usages: string;
    };
    altHelp: string;
    altField: (language: string) => string;
    /** The drawer's Save, its pending and Cancel words, and what is announced after a save. */
    altSave: string;
    altSaving: string;
    altCancel: string;
    altSaved: string;
    altFailed: string;
    /** Announced when a save is refused because a field is invalid. */
    invalid: string;
    /** An alt text over its limit, from its field's label and the limit. */
    tooLong: (label: string, max: number) => string;
    /** Replacing a file. */
    replacing: string;
    replaced: string;
    replaceFailed: string;
    /** A file of a type the library does not accept, from the file and what is allowed ("a JPEG, PNG or WebP image"). */
    wrongType: (file: File, allowed: string) => string;
    /** A file over the size limit, from the file, its size and the limit. */
    tooLarge: (file: File, size: string, max: string) => string;
    /** The where-used field: while it loads, and when it could not be loaded. */
    usagesLoading: string;
    usagesFailed: string;
    kinds: {
        item: string;
        layout: string;
        page: string;
    };
    inPublished: string;
    inNewest: string;
    inHistory: string;
    /** The accessible name of the drawer's "..." menu button. */
    menu: string;
    /** The name and tooltip of a row's trash button, and the drawer menu's item, from the image's name. */
    delete: (name: string) => string;
    /** The drawer menu's item that deletes the image. */
    deleteImage: string;
    /** Said while Undo is on offer after one image is deleted, and after several are. */
    removing: (name: string) => string;
    removingMany: (count: number) => string;
    undo: string;
    /** Said once the server has deleted the image. */
    deleted: string;
    deletedFileKept: string;
    deleteInUse: string;
    deleteFailed: string;
    retry: string;
    dismiss: string;
    /** The table's own words: its toolbar, column menus, pager and selection. */
    table: DetailsTableLabels;
    /** Language codes to their names (`{ sl: 'Slovenščina' }`); a code with no name shows as the code. */
    languages: Readonly<Record<string, string>>;
}
/** Props for `MediaLibrary`. Native attributes, `sx` and `ref` go to the root `div`. */
interface MediaLibraryProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /** The images, newest first; the site refreshes them after a save, a replacement or a delete. */
    assets: readonly MediaLibraryAsset[];
    /** The language codes an alt text can be written in, in the order shown; the first one is where a field is focused. */
    languages: readonly string[];
    /** The address the browser loads an image from (a public bucket address). Anything but `http:`, `https:`, `blob:` or a relative address is not shown. */
    getUrl: (asset: MediaLibraryAsset) => string;
    /** Saves the alt text of every language at once (an empty one is left out). Reject to show `words.altFailed`. */
    onSaveAlts: (asset: MediaLibraryAsset, alts: Record<string, string>) => Promise<void>;
    /**
     * Replaces the image's file: upload the new file under a new name, then point the asset at it (the SDK's
     * `replaceAssetFile`). Every reference keeps working. Reject to show `words.replaceFailed`.
     */
    onReplace: (asset: MediaLibraryAsset, file: File) => Promise<void>;
    /** Where an image is used (the SDK's `assets.usages`), loaded when the image's details open. */
    onLoadUsages: (asset: MediaLibraryAsset) => Promise<readonly MediaUsage[]>;
    /**
     * Deletes the image if nothing uses it (the SDK's `deleteUnusedAsset`). Answer `{ deleted: false, usages }` when it
     * is used (the SDK's `AssetInUseError`); the details then show where. Reject for any other failure.
     */
    onDelete: (asset: MediaLibraryAsset) => Promise<MediaDeleteOutcome>;
    /**
     * The ids of the images that changed since the person last looked (the parent says which: it knows when they last looked). Each gets a
     * change dot at the front of its row, drawn by the board (its `list.rowMarker`): in the row's left margin, taking no width, so the columns
     * stay in line. Given (even empty), the marker column is drawn; left out, no image is marked. Pass a stable array.
     */
    changedIds?: readonly string[];
    /** What the change dot means, said to screen readers. Say it in the app's language. @default 'Something changed' */
    changedLabel?: string;
    /** The types a replacement may have. @default 'image/jpeg,image/png,image/webp' */
    accept?: string;
    /** The largest replacement in bytes. A UX limit only: the storage must cap too. @default 5 MB */
    maxBytes?: number;
    /** The longest alt text. A UX limit only: the database caps too. @default 200 */
    maxAltLength?: number;
    /** Every word, in the site's language. */
    words: MediaLibraryWords;
    /** MUI sx forwarded to the root. */
    sx?: SxProps<Theme>;
}

/**
 * The media library: every image as a row of the timeline board, with its size and how many places use it. A row opens the
 * image in the one details drawer: its picture, an alt text per language and a replacement file saved together, and where it is
 * used. Deleting is the board's own delete (with Undo) and is refused, with where the image is used, while anything uses it.
 * The site owns the data and the calls (the SDK's asset store and the server helpers); this view only asks and says.
 */
declare const MediaLibrary: React.ForwardRefExoticComponent<MediaLibraryProps & React.RefAttributes<HTMLDivElement>>;

export { COMPACT_MILESTONE_DOT_SIZE, COMPACT_MIN_MILESTONE_DOT_SIZE, COMPACT_MIN_PHASE_DOT_SIZE, COMPACT_PHASE_DOT_SIZE, COMPACT_PHASE_ICON_SIZE, type ChecklistProgress, ColumnLabelsRow, type ColumnLabelsRowProps, type HighlightedPaletteKey, MEMBER_ROLES, MarkdownContent, type MarkdownContentProps, MarkdownEditor, type MarkdownEditorProps, type MarkdownGlossary, type MarkdownGlossaryDraft, type MarkdownGlossaryLabels, type MarkdownGlossaryTerm, MarkdownPreviewPanel, type MarkdownPreviewPanelProps, type MediaDeleteOutcome, MediaLibrary, type MediaLibraryAsset, type MediaLibraryProps, type MediaLibraryWords, type MediaUsage, type MemberRole, type MemberState, MembersBoard, type MembersBoardAnswer, type MembersBoardMember, type MembersBoardProps, type MembersBoardWords, MilestoneBadge, type MilestoneBadgeProps, MinimisingHeader, type MinimisingHeaderOffset, type MinimisingHeaderPart, type MinimisingHeaderProps, type MinimisingHeaderRow, PhaseCard, type PhaseCardProps, PostCard, type PostCardProps, PostForm, type PostFormProps, type PostFormStatus, type PostFormValues, PostHero, type PostHeroProps, PostList, type PostListProps, PostTableOfContents, type PostTableOfContentsProps, SPINE_CASING_PX, SPINE_SCALE_MIN_DOT_GAP_PX, type Task, type TaskDetails, TaskDetailsRenderer, TaskList, type TaskListProps, type TimelineColumnLabels, TimelineCompact, type TimelineCompactHandle, type TimelineCompactProps, TimelineDot, type TimelineDotComponentProps, type TimelineMilestone, type TimelinePhase, type TimelinePlatformItem, type TimelineSectionData, type TimelineSidebar, type TimelineSpineScale, TimelineTwoColumn, type TimelineTwoColumnHandle, type TimelineTwoColumnProps, Walktour, type WalktourLabels, type WalktourProps, type WalktourStep, assignMilestoneSidesByDone, getChecklistProgress, pinnedRows, pinnedViewScrollTop, resolveCompactColor, resolveTopOffset, scrollToPinnedView, stackHeight, viewMinHeight };
