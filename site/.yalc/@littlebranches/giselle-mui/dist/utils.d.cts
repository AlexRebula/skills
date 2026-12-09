import { Theme } from '@mui/material/styles';
import * as React from 'react';
import { ComponentType, ReactNode as ReactNode$1 } from 'react';
import { TimelineDotProps } from '@mui/lab/TimelineDot';
import { Dayjs } from 'dayjs';
import { CountryCode } from 'libphonenumber-js';
import * as z from 'zod';
import { Country as Country$1 } from 'react-phone-number-input';

/**
 * Theme utility helpers for MUI CSS Variables mode.
 *
 * These are commonly needed when building themes with `extendTheme()` and
 * `theme.vars.palette.*`. They are intentionally tiny, dependency-free, and
 * safe to use in any consumer project alongside `@mui/material` v9.
 */
/**
 * Produces an `rgba(channel / alpha)` string from a MUI CSS-variable channel value.
 *
 * MUI CSS Variables mode exposes palette colours as space-separated RGB
 * channels (e.g. `theme.vars.palette.primary.mainChannel → "99 102 241"`).
 * This helper converts that channel string + an alpha value to a valid CSS Color 4
 * expression using slash syntax.
 *
 * **Why slash syntax, not comma syntax:**
 * The channel value can be either a literal string (`"99 102 241"`) or a
 * CSS `var(--mui-palette-primary-mainChannel)` reference. Slash syntax
 * (`rgba(var(...) / 0.08)`) is valid CSS and works in all cases. The older
 * comma syntax (`rgba(var(...), 0.08)`) does not work with CSS var references
 * because a single var cannot substitute multiple comma-separated arguments.
 *
 * @param channel - Space-separated RGB string or CSS `var()` reference.
 *   Matches the format of `theme.vars.palette[color].mainChannel` in MUI.
 * @param alpha - Opacity value between `0` (fully transparent) and `1` (fully opaque).
 * @returns A valid CSS Color 4 `rgba(channel / alpha)` string.
 *
 * @example
 * ```tsx
 * sx={(theme) => ({
 *   backgroundColor: channelAlpha(theme.vars.palette.primary.mainChannel, 0.08),
 * })}
 * ```
 */
declare function channelAlpha(channel: string, alpha: number | string): string;
/**
 * Converts a hex colour string to a space-separated RGB channel string
 * compatible with MUI CSS Variables palette channels.
 *
 * Use this when you need to define a custom colour in a theme that uses
 * `channelAlpha` for tinting. The output can be stored as a custom channel and
 * passed to `channelAlpha`.
 *
 * @param hex - A 6-digit hex colour string with or without the `#` prefix,
 *   e.g. `"#6366f1"` or `"6366f1"`.
 * @returns A space-separated RGB channel string, e.g. `"99 102 241"`.
 * @throws {Error} If the hex value cannot be parsed (invalid format).
 *
 * @example
 * ```ts
 * const channel = hexToChannel('#6366f1'); // "99 102 241"
 * channelAlpha(channel, 0.08);             // "rgba(99 102 241 / 0.08)"
 * ```
 */
declare function hexToChannel(hex: string): string;
/**
 * Converts a pixel value to a `rem` string using a 16px root font size baseline.
 *
 * Useful for defining typography scales in `extendTheme()` where rem units are
 * preferred for accessibility (user font-size overrides apply).
 *
 * @param px - The pixel value to convert (e.g. `14`).
 * @returns A `rem` string (e.g. `"0.875rem"`).
 *
 * @example
 * ```ts
 * pxToRem(14)  // "0.875rem"
 * pxToRem(16)  // "1rem"
 * pxToRem(24)  // "1.5rem"
 * ```
 */
declare function pxToRem(px: number): string;
/**
 * Converts a `rem` value to its pixel equivalent using a 16px root font size baseline.
 *
 * Useful when consuming a typography scale defined in `rem` and needing a numeric
 * pixel value for canvas calculations, fixed-size containers, or Storybook annotations.
 *
 * @param rem - The rem value to convert (e.g. `0.875`).
 * @returns The pixel value as a number (e.g. `14`).
 *
 * @example
 * ```ts
 * remToPx(0.875)  // 14
 * remToPx(1)      // 16
 * remToPx(1.5)    // 24
 * ```
 */
declare function remToPx(rem: number): number;

/**
 * Viewport height, in px, below which a desktop-width screen counts as
 * "short" — for example a 13-inch laptop at default scaling, whose browser
 * viewport is around 1470 × 830. MUI breakpoints only look at width, so
 * these screens otherwise get the full desktop layout, sized for taller ones.
 */
declare const SHORT_VIEWPORT_MAX_HEIGHT = 900;
/**
 * Builds a `min-width` media query for a px width. Inclusive, like MUI's own
 * `breakpoints.up()`.
 */
declare const minWidthQuery: (minWidth: number) => string;
/**
 * Builds a `max-width` media query that is exclusive of `width`, so it pairs
 * with `minWidthQuery(width)` without overlapping (MUI's `breakpoints.down()`
 * uses the same 0.05px step).
 */
declare const belowWidthQuery: (width: number) => string;
/**
 * The "short desktop" media query: at least the theme's `md` width (desktop
 * layout) and shorter than `SHORT_VIEWPORT_MAX_HEIGHT`. Use it as an `sx` key
 * for the few styles that need to shrink on short screens — one shared rule,
 * not one per resolution.
 *
 * @example
 * ```ts
 * const heroLogoSx: SxProps<Theme> = (theme) => ({
 *   width: { md: 187, lg: 238 },
 *   [shortDesktopQuery(theme)]: { width: 150 },
 * });
 * ```
 */
declare const shortDesktopQuery: (theme: Theme) => string;

/**
 * Recursive deep equality check for plain values.
 *
 * Covers the full set of value types produced by `GiselleSettingsProvider` state:
 * - Primitives: `string`, `number`, `boolean`, `null`, `undefined`
 * - Plain arrays (element-by-element comparison)
 * - Plain objects (own enumerable key comparison, recursive)
 *
 * Out of scope (not needed for settings state): `Date`, `Map`, `Set`, `RegExp`,
 * `Symbol`, class instances. If passed, these are compared by reference only.
 */
declare function isDeepEqual(a: unknown, b: unknown): boolean;

type SetCookieOptions = {
    /** Max age in seconds. */
    maxAge?: number;
    /** Cookie path. @default '/' */
    path?: string;
    /** SameSite policy. @default 'Lax' */
    sameSite?: 'Strict' | 'Lax' | 'None';
};
/**
 * Reads a cookie value by name.
 *
 * SSR-safe: returns `null` when called outside a browser context
 * (`typeof document === 'undefined'`).
 */
declare function getCookieValue(name: string): string | null;
/**
 * Writes a cookie value.
 *
 * SSR-safe: no-op when called outside a browser context.
 */
declare function setCookieValue(name: string, value: string, options?: SetCookieOptions): void;

type StatCardColor = 'primary' | 'secondary' | 'info' | 'success' | 'warning' | 'error';

/**
 * Maps a maturity/readiness percentage to a MUI palette key.
 *
 * Colours follow **MUI semantic conventions** — not the mango visual palette.
 * The mango metaphor (green = unripe, golden = ripe) is brand language used
 * in release stage labels (`resolveMaturityLabel`) and docs. The colour
 * mapping here defers to MUI standards so components read correctly to any
 * MUI-fluent developer regardless of the brand story.
 *
 * | Range    | Palette key  | Semantic meaning      |
 * |----------|--------------|-----------------------|
 * | 0–19 %   | `'error'`    | Blocked / not started |
 * | 20–39 %  | `'warning'`  | Early / at risk       |
 * | 40–59 %  | `'info'`     | In progress           |
 * | 60–79 %  | `'primary'`  | On track              |
 * | 80–100 % | `'success'`  | Stable / shipped      |
 *
 * The function clamps the input to `[0, 100]` before mapping.
 *
 * **Typical usage — derive `color` from readiness data:**
 * ```tsx
 * <StatCard
 *   label="Store Readiness"
 *   value="35%"
 *   color={resolveMaturityColor(35)}
 * />
 * ```
 */
declare function resolveMaturityColor(percent: number): StatCardColor;
/**
 * Returns a human-readable ripeness label for a maturity percentage.
 * Useful for `aria-label` text and tooltip descriptions.
 *
 * @example resolveMaturityLabel(35) → 'Early stage'
 */
declare function resolveMaturityLabel(percent: number): string;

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
/**
 * What the field hands the editor you pass in, and so what that editor must take. The library's `MarkdownEditor` (from
 * `@littlebranches/giselle-mui/lab`) takes all of it; another editor can too.
 */
interface MarkdownEditorComponentProps {
    /** The Markdown to show. */
    value: string;
    /** Called with the new Markdown after each edit, never for text the editor merely opened. */
    onChange: (markdown: string) => void;
    /** The hint shown while the document is empty. */
    placeholder?: string;
    /** The name of the writing area for screen readers. */
    label?: string;
    /** Turns on images: receives the chosen image and returns the address it was stored at. */
    onUploadImage?: (file: File) => Promise<string>;
    /** The largest image to accept, in bytes. */
    maxImageSize?: number;
    /** Places on the page a link can point to: the link form lists them, so a link to one is picked rather than typed. */
    linkTargets?: readonly MarkdownLinkTarget[];
    /** The app's glossary: the editor offers its terms from a toolbar button, and writes the pick as a link. */
    glossary?: MarkdownGlossary;
}
/** What the field hands the renderer that shows its value in view mode. */
interface MarkdownViewProps {
    /** The Markdown to draw. */
    children: string;
    /** The app's glossary: a link to one of its terms shows the definition in a tooltip. */
    glossary?: MarkdownGlossary;
}
/** The renderer that shows a Markdown value as formatted text in view mode. */
type MarkdownViewComponent = ComponentType<MarkdownViewProps>;
/**
 * The editor you pass in: a component that takes `MarkdownEditorComponentProps`, and may carry the renderer for the view
 * mode as `View`. The library's `MarkdownEditor` (from `@littlebranches/giselle-mui/lab`) does, so a form that passes it
 * shows the value as formatted text in view mode with nothing more to pass. Without a `View` the value shows as raw text.
 */
type MarkdownEditorComponent = ComponentType<MarkdownEditorComponentProps> & {
    View?: MarkdownViewComponent;
};
/** The words of the field's switch and raw box. Each falls back to an English default. */
interface MarkdownFieldLabels {
    /** The name of the Write / Markdown switch for screen readers. */
    switchLabel?: string;
    write?: string;
    markdown?: string;
    /** The label of the raw Markdown box, when the field has no `label`. */
    rawLabel?: string;
    /** The name of the writing area (the editor) for screen readers. Left out, it is the field's `label`. */
    editorLabel?: string;
    /** The hint under the raw box, when the field has no `helperText`. */
    rawHelperText?: string;
    /** The hint under the editor, when the field has no `helperText`. */
    writeHelperText?: string;
}

type ReactNode = React.ReactNode;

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

/**
 * Giselle brand primary colour — Deep grove green `#2E7D32`.
 *
 * Used as the light-mode primary. Achieves 4.76:1 contrast against white —
 * passes WCAG 2.1 AA for normal text.
 */
declare const GISELLE_PRIMARY_MAIN = "#2E7D32";
/**
 * Giselle brand primary colour in dark mode — Lime green `#76C442`.
 *
 * Lighter variant applied as `primary.main` in the dark colour scheme so
 * primary-tinted surfaces and text remain readable on dark backgrounds.
 */
declare const GISELLE_PRIMARY_DARK_MAIN = "#76C442";
/**
 * Giselle brand secondary colour — Mango gold `#F5A623`.
 *
 * The Carabao mango accent. Identical in both light and dark colour schemes.
 */
declare const GISELLE_SECONDARY_MAIN = "#F5A623";

/**
 * Storybook/demo breakpoint widths for visual tests and responsive stories.
 *
 * **These are NOT MUI's default breakpoint values.** MUI's xs starts at 0px.
 * These arrays start xs at 360px — the smallest practical device width — which
 * is the correct lower bound for visual demos. xl is intentionally omitted
 * (no common device cap exists at a single fixed width above 1200px).
 *
 * **Why not `theme.breakpoints.values`?**
 * `theme.breakpoints.values` is not available at module scope without a theme
 * instance. These constants are resolvable at import time, making them safe to
 * use in test files, story scaffold, and any non-component context.
 */
/** One entry in a breakpoint list — a human-readable label + pixel width. */
interface BreakpointEntry {
    /** Display label, e.g. `'xs — 360px'`. */
    label: string;
    /** Container width in pixels. */
    width: number;
}
/** One entry in a breakpoint grid list — adds a column count for grid layouts. */
interface BreakpointGridEntry extends BreakpointEntry {
    /**
     * Number of columns to show at this breakpoint in a grid layout.
     * Typical values: xs=1, sm=2, md=3, lg=4.
     */
    cols: number;
}
/**
 * Storybook/demo breakpoints for single-column responsive stories.
 *
 * Provides the four Storybook breakpoints (xs/sm/md/lg) in two shapes:
 * - `BREAKPOINTS` — for single-component responsive containers (no `cols`)
 * - `BREAKPOINTS_GRID` — for card/grid responsive containers (with `cols`)
 *
 * Import from `src/stories-defaults.ts` — not from here directly.
 *
 * Usage in Storybook `Responsive` stories:
 * ```tsx
 * {BREAKPOINTS.map(({ label, width }) => (
 *   <Box key={label} sx={[breakpointContainerSx, { width }]}>
 *     <Typography sx={breakpointLabelSx}>{label}</Typography>
 *     <MyComponent />
 *   </Box>
 * ))}
 * ```
 */
/**
 * Storybook demo breakpoints for single-component Responsive stories.
 * xs (360px), sm (600px), md (900px), lg (1200px).
 */
declare const BREAKPOINTS: BreakpointEntry[];
/**
 * Standard MUI breakpoints with responsive column counts for grid layouts.
 *
 * Use in Storybook `Responsive` stories for card grids:
 * ```tsx
 * {BREAKPOINTS_GRID.map(({ label, width, cols }) => (
 *   <Box key={label} sx={[breakpointContainerSx, { width }]}>
 *     <Typography sx={breakpointLabelSx}>{label}</Typography>
 *     <Box sx={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 2 }}>
 *       {items.map((item) => <MyCard key={item.id} {...item} />)}
 *     </Box>
 *   </Box>
 * ))}
 * ```
 * MUI standard breakpoints for grid-based Responsive stories.
 * Column count scales from 1 (xs) to 4 (lg).
 */
declare const BREAKPOINTS_GRID: BreakpointGridEntry[];

/**
 * Preloads a list of image URLs by creating hidden `Image` instances.
 *
 * Compatible with React 18 and React 19. Call inside `useEffect` so images
 * are preloaded after mount without creating objects on every render.
 *
 * @example
 * ```tsx
 * useEffect(() => {
 *   preloadImages(allPortraitSrcs);
 * }, [allPortraitSrcs]);
 * ```
 */
declare function preloadImages(srcs: readonly string[]): void;

/**
 * Turns a title into an address: lowercase words joined by single hyphens, with no hyphen at either end, accents dropped
 * (`Hello, World!` becomes `hello-world`, `Žabe in čaplje` becomes `zabe-in-caplje`). For a slug field that follows a
 * title field (`DynamicFieldConfig.follows`), and for the ids `PostTableOfContents` gives headings that have none.
 */
declare function slugify(title: string): string;

type DateKind = 'date' | 'time' | 'dateTime';

type SchemaErrorMessages = {
    /** Shown when the field is empty. */
    required?: string;
    /** Shown when the field has a value in the wrong format. */
    invalid?: string;
};
/** Messages of `schemaUtils.option`. */
type OptionErrorMessages = {
    notAnOption?: string;
};
/** Messages of `schemaUtils.options`. */
type OptionsErrorMessages = {
    notAnOption?: string;
    tooFew?: string;
    tooMany?: string;
};
/** Messages of `schemaUtils.date`. */
type DateErrorMessages = {
    invalidDate?: string;
    beforeMin?: string;
    afterMax?: string;
};
/** Messages of `schemaUtils.numberInRange`. */
type NumberInRangeErrorMessages = {
    notNumber?: string;
    outOfRange?: string;
};
/** Messages of `schemaUtils.phone`. */
type PhoneErrorMessages = {
    invalidPhone?: string;
};
/** Messages of `schemaUtils.code`. */
type CodeErrorMessages = {
    wrongLength?: string;
};
/** A date as the validators take it: a `Date`, a Dayjs object or an ISO text such as `2026-02-28`. */
type SchemaDateInput = Date | Dayjs | string;
/** Zod field validators for react-hook-form. */
declare const schemaUtils: {
    /**
     * A required, valid email address. An empty field and a malformed one both report an issue, and
     * only a field with a value has a code starting `invalid` that means the format is wrong.
     *
     * @example
     * const schema = z.object({ email: schemaUtils.email() });
     */
    email(options?: {
        error?: SchemaErrorMessages;
    }): z.ZodEmail;
    /**
     * One of `options`, strictly (`1` is not `'1'`).
     *
     * @example
     * const schema = z.object({ role: schemaUtils.option(ROLE_OPTIONS) });
     */
    option<O extends {
        value: string | number;
    }>(options: readonly O[], config?: {
        error?: OptionErrorMessages;
    }): z.ZodCustom<O["value"], O["value"]>;
    /**
     * A list of values that are all among `options`, with `min` and `max` on how many.
     *
     * @example
     * const schema = z.object({ tags: schemaUtils.options(TAG_OPTIONS, { min: 1, max: 3 }) });
     */
    options<O extends {
        value: string | number;
    }>(options: readonly O[], config?: {
        min?: number;
        max?: number;
        error?: OptionsErrorMessages;
    }): z.ZodCustom<O["value"][], O["value"][]>;
    /**
     * A real date (not `2026-02-31`) from a `Date`, a Dayjs object or an ISO text. A `date` is compared by day with `min` and `max`,
     * a `dateTime` by instant, a `time` has no range. Without `min` or `max` there is no limit on that side.
     *
     * @example
     * const schema = z.object({ birthday: schemaUtils.date({ kind: 'date', max: new Date() }) });
     */
    date(config: {
        kind: DateKind;
        min?: SchemaDateInput;
        max?: SchemaDateInput;
        error?: DateErrorMessages;
    }): z.ZodCustom<SchemaDateInput, SchemaDateInput>;
    /**
     * A finite number from `min` to `max`, both included. Only a number passes: `'5'` does not.
     *
     * @example
     * const schema = z.object({ volume: schemaUtils.numberInRange({ min: 0, max: 11 }) });
     */
    numberInRange(config: {
        min: number;
        max: number;
        error?: NumberInRangeErrorMessages;
    }): z.ZodCustom<number, number>;
    /**
     * A phone number `libphonenumber-js` accepts, at most `maxLength` characters. An empty text passes (add `.min(1)`-style
     * rules of your own to require one), anything that is not a text fails.
     *
     * @example
     * const schema = z.object({ phone: schemaUtils.phone({ country: 'AU', maxLength: 20 }) });
     */
    phone(config: {
        country?: CountryCode;
        maxLength: number;
        error?: PhoneErrorMessages;
    }): z.ZodCustom<string, string>;
    /**
     * A code of exactly `length` characters, digits only when `digitsOnly`. An empty text passes, anything that is not a text fails.
     *
     * @example
     * const schema = z.object({ code: schemaUtils.code({ length: 6, digitsOnly: true }) });
     */
    code(config: {
        length: number;
        digitsOnly?: boolean;
        error?: CodeErrorMessages;
    }): z.ZodCustom<string, string>;
};

/**
 * The colours a label can take. `'default'` isn't a palette key: `label.styles.ts`
 * handles it itself with the grey channel and `text.secondary`.
 */
type LabelColor = 'default' | 'primary' | 'secondary' | 'info' | 'success' | 'warning' | 'error';

/** Text the checklist shows and announces. Every entry has an English default. */
type ChecklistLabels = {
    /** Name and tooltip of the `+` button in the heading row ("Add subtask"). */
    addItem?: string;
    /**
     * The dashed row an empty list shows in place of its rows ("Add the first subtask"). Left out, it says `addItem`, so a page
     * that gave its own `addItem` is never shown English here.
     */
    addFirstItem?: string;
    /** Placeholder of the empty new row. */
    newItemPlaceholder?: string;
    /** Accessible name of each row's drag handle. */
    dragHandle?: string;
    /** Accessible name of each row's remove button. */
    removeItem?: string;
    /** Name of the heading toggle that switches the list into editing. */
    editItems?: string;
    /** Name of the heading toggle while editing. */
    doneEditing?: string;
    /**
     * Accessible name of a step's text box while it is edited, from its 1-based position and the number of steps
     * ("Step 2 of 5"). Give a string to use the same name for every step.
     */
    stepInput?: string | ((position: number, total: number) => string);
    /**
     * Accessible name of a step's drag handle in view mode (a form with Edit), from its 1-based position and the number
     * of steps ("Move step 2 of 5"). A string is used for every step.
     */
    moveStep?: string | ((position: number, total: number) => string);
    /**
     * Accessible name of a row's "open" button (shown when `onItemOpen` is set), from its 1-based position and the number
     * of rows ("Open step 2 of 5"). A string is used for every row.
     */
    openStep?: string | ((position: number, total: number) => string);
    /** Accessible name of a step's delete icon in view mode ("Delete step 2 of 5"). A string is used for every step. */
    removeStep?: string | ((position: number, total: number) => string);
    /**
     * What the polite status message says right after a step was deleted in view mode, from the deleted text ("Step
     * deleted"); the Undo button sits next to it. The delete is saved when the undo window ends.
     */
    stepRemoved?: string | ((title: string) => string);
    /** Label of the Undo button next to the "step deleted" message ("Undo"). */
    undoRemove?: string;
    /** What the status message says after an Undo put the step back, from its text ("Step restored"). */
    stepRestored?: string | ((title: string) => string);
    /** What the live region says after a step was moved in view mode, from its new position and the number of steps. */
    stepMoved?: string | ((position: number, total: number) => string);
    /** Title of the remove confirmation. */
    removeConfirmTitle?: string;
    /** Body of the remove confirmation. Say here what happens to the removed item's history. */
    removeConfirmMessage?: string | ((title: string) => string);
    /** Confirm button of the remove confirmation. */
    removeConfirm?: string;
    /** Cancel button of the remove confirmation. */
    removeCancel?: string;
    /** Accessible name of the small dot on a row whose save was sent and is not confirmed yet ("Saving"). */
    saving?: string;
    /** The button beside a refused save's message that sends it, and the saves after it, again ("Retry"). */
    retry?: string;
};
/** What a caller's list callback may return: nothing, or an error message that is shown under the list. */
type ChecklistResult = void | string | null | undefined | Promise<void | string | null | undefined>;

/** The words of the cover look. Any left out are the defaults. */
interface UploadCoverLabels {
    /** The drop zone's first line. @default 'Drop an image here' */
    dropText?: string;
    /** The drop zone's second line. @default 'or click to choose a file' */
    dropHint?: string;
    /** The first line while an image uploads. @default 'Uploading…' */
    uploadingText?: string;
    /** The second line while an image uploads. @default 'One moment.' */
    uploadingHint?: string;
    /** The label of the address box. @default 'Image address' */
    addressLabel?: string;
    /** The helper line under the address box. */
    addressHelper?: string;
    /** The note while the picture loads. @default 'Loading image…' */
    loadingText?: string;
    /** What is said when the address does not load an image. @default "That address doesn't load an image." */
    brokenText?: string;
    /** What is said when the typed address is not an `http`, `https` or relative one, so no picture is drawn. @default 'Use an http or https address.' */
    unsafeText?: string;
    /** The picture's alternative text. @default 'Image preview' */
    previewAlt?: string;
}

/** Where an image comes from: its words and the page it can be seen on. */
interface GalleryCredit {
    label: string;
    /** An `http` or `https` address. */
    href: string;
}
/** The optional text parts an image can carry, each switched on per field. */
type GalleryPart = 'title' | 'caption' | 'credit';
/** One image of a gallery field. The field's value is an array of these. */
interface GalleryImage {
    /** Made for each new image and kept when the image moves: other content can refer to an image by it. */
    id: string;
    /** The picture's address: what `onUpload` answered, or a temporary local address when there is no `onUpload`. */
    src: string;
    /** What the picture shows, for people who cannot see it. Required. */
    alt: string;
    /** A few words over the photo. Present only when the part is switched on and filled in. */
    title?: string;
    /** What the photo shows and when. Present only when the part is switched on and filled in. */
    caption?: string;
    /** Where the photo comes from. Present only when the part is switched on and filled in. */
    credit?: GalleryCredit;
}
/** The words of a gallery field. Left out, they are English. */
interface GalleryLabels {
    /** The drop zone's text. */
    dropTitle: string;
    /**
     * The words shown on the boxes of a row: the description, the title, the caption, the credit's words and the credit's
     * link. Short, because the border of a box cuts a long floating label.
     */
    altField: string;
    titleField: string;
    captionField: string;
    creditField: string;
    creditLinkField: string;
    /** What the text box of image `position` (1-based) is called for assistive technology; it names its image. */
    altLabel: (position: number) => string;
    /**
     * @deprecated The move up and move down buttons are gone: a row is moved by its handle (dragged, or with Alt+ArrowUp and
     * Alt+ArrowDown). Kept so a consumer that sets it still compiles; it is no longer used.
     */
    moveUp: (position: number) => string;
    /** The name of the handle that drags the row of image `position` (1-based). */
    dragHandle: (position: number) => string;
    /** @deprecated See `moveUp`: no longer used. */
    moveDown: (position: number) => string;
    /** The hint of the handle, shown on hover and focus: how a row is moved. */
    dragHint: string;
    remove: (position: number) => string;
    /** The names of the optional text boxes of image `position` (1-based): its title, caption, the words of its credit and the credit's link. */
    titleLabel: (position: number) => string;
    captionLabel: (position: number) => string;
    creditLabel: (position: number) => string;
    creditLinkLabel: (position: number) => string;
    /**
     * What a row says when its image has no description yet (a freshly dropped file), in place of the description.
     */
    descriptionMissing: string;
    /** What the thumbnail of image `position` is called for assistive technology: it shows a larger picture when hovered or focused. */
    thumbnailLabel: (position: number) => string;
    /** The names of the button that opens the row of image `position` for editing, and the one that closes it. */
    expandRow: (position: number) => string;
    collapseRow: (position: number) => string;
    /** Said, politely, after an image is removed, with the button that brings it back. */
    removedNotice: string;
    undoRemoval: string;
    /** Shown while a file is uploading. */
    uploading: string;
    /** Why saving is refused when an image has no description. */
    altRequired: string;
    /** Why saving is refused when a credit lacks its words or its link, or its link is not an `http` or `https` address. */
    creditInvalid: string;
    /** Why saving is refused with fewer than `min` images. */
    minItems: (min: number) => string;
    /** Why a drop is cut short, and saving refused, with more than `max` images. */
    maxItems: (max: number) => string;
}

/** The words of a list field. Each takes the row's title or the item's label where it names one. */
interface ListFieldLabels {
    /** The names of a row's line that opens and closes it. */
    expandRow: (rowTitle: string) => string;
    collapseRow: (rowTitle: string) => string;
    /** The add button. */
    add: (itemLabel: string) => string;
    dragHandle: (rowTitle: string) => string;
    moveUp: (rowTitle: string) => string;
    moveDown: (rowTitle: string) => string;
    remove: (rowTitle: string) => string;
    /** Shown under the list while it is full. */
    full: (max: number) => string;
    /** Shown under the list while no row can be removed. */
    atMinimum: (min: number) => string;
    /** The check's message when the list has too few rows. */
    tooFew: (min: number) => string;
    /** The check's message when the list has too many rows. */
    tooMany: (max: number) => string;
    /** The check's message when a choice field holds a value that is not among its options (also used by select, radio, country and the multi-choice types). */
    notAnOption: (value: string) => string;
    /** Announced after a move. */
    moved: (rowTitle: string, position: number, total: number) => string;
    added: (rowTitle: string) => string;
    removed: (rowTitle: string) => string;
    /** Shown in place of the rows when there are none. */
    empty: string;
    /** The button that opens the list for editing in view mode. */
    edit: (label: string) => string;
    /** The hint about moving with the keyboard. */
    keyboardHint: string;
}

/** The words a group field shows. */
interface GroupFieldLabels {
    /** The button that opens the group for editing in view mode. */
    edit: (label: string) => string;
}

/** One picture in the site's library. */
interface AssetOption {
    /** What the content stores to point at it. */
    id: string;
    /** Where the picture can be loaded from, for the preview. */
    url: string;
    /** A name to find it by. */
    label?: string | null;
    /** The MIME type, such as `image/webp`. */
    mime?: string;
    bytes?: number;
    width?: number | null;
    height?: number | null;
}
/** The words of the picker. Any left out are English. */
interface AssetPickerLabels {
    choose: string;
    /** The name of the drop zone for screen readers. */
    upload: string;
    /** Shown in the drop zone. */
    dropHint: string;
    remove: string;
    uploading: string;
    /** Shown in place of the picture when there is none. */
    none: string;
    dialogTitle: string;
    dialogCancel: string;
    loading: string;
    loadFailed: string;
    /** Shown in place of the picture when a value is stored but no such picture is in the library. */
    notFound: (id: string) => string;
    /** Shown in place of the picture when the library has it but its address is not one an image may load. */
    unsafeAddress: string;
    empty: string;
    /** The accessible name of one picture in the library. */
    pick: (asset: AssetOption) => string;
    /** The alternative text of the preview. */
    current: string;
    /** Shown under a picture that is still stored as a path, not as an asset of the library. */
    legacyPath: (path: string) => string;
    /** A file of a type the library does not take; `allowed` is the list of types in words. */
    wrongType: (file: File, allowed: string) => string;
    /** A file larger than the limit; both sizes in words. */
    tooLarge: (file: File, size: string, max: string) => string;
}
/** Where the pictures come from and where a new one goes. The page owns both. */
interface AssetPickerSource {
    /** The pictures the library holds, newest first is a good order. Called when the library opens. */
    loadAssets: () => Promise<AssetOption[]>;
    /** Stores a new picture and registers it; returns it as the library now has it. Throw an `Error` to show its message. */
    onUpload?: (file: File) => Promise<AssetOption>;
    /** The address of a stored value that is not in the library list yet: an old path string, or an id. */
    resolveUrl?: (value: string) => string | undefined;
    /** Which stored values are asset ids; anything else is an old path. @default a value in UUID form */
    isAssetId?: (value: string) => boolean;
    /** The file types an upload may have, as native `accept`. @default 'image/jpeg,image/png,image/webp' */
    accept?: string;
    /** The largest upload, in bytes. @default 5 MB */
    maxSize?: number;
    labels?: Partial<AssetPickerLabels>;
}

/** How exact a single date is. `about` is a year written with a tilde (~1992): the year, not exactly. */
type TimelineDatePrecision = 'year' | 'about' | 'month' | 'day';
/** The words of the input; each defaults to English. */
interface TimelineDateLabels {
    year: string;
    about: string;
    month: string;
    day: string;
    range: string;
    from: string;
    to: string;
    /** The switch that makes a range run until now. */
    present: string;
    /** The first date of a start-and-due input (`startDue`). */
    startDate: string;
    /** The date a start-and-due input ends on, or the only one while there is no start. */
    dueDate: string;
    /** The button that adds a start date to a due date. */
    addStartDate: string;
    /** The button that takes the start date away again. */
    removeStartDate: string;
    /** Names the toggle that says how exact a date is. */
    precision: string;
    /** Names the toggle that says how exact the ends of a range are. */
    rangePrecision: string;
    /** Before the text the field will save, such as "Shown on the timeline as". */
    shownAs: string;
    /** Said when a range ends before it starts. */
    backwards: string;
    /** Said when the start date of a start-and-due date is the due date itself (one date needs no start). */
    sameStartDue: string;
    /** Said when the saved text is not one of the forms; `{text}` is the text. */
    unknownText: string;
    /** Said when a year is outside the years the timeline reads; `{min}` and `{max}` are the first and last year. */
    yearOutOfRange: string;
    /**
     * Said when a day does not exist; `{date}` is the date as typed, `{month}` and `{year}` its month and year, and `{days}`
     * how many days that month has.
     */
    notRealDate: string;
    /**
     * Said by a form's check for a text that is not one of the forms (the input says `unknownText` instead); `{label}` is
     * the field's label.
     */
    notUnderstood: string;
}

/** Whether an item is live or still a draft. */
type ItemRefStatus = 'draft' | 'published';
/** One item a reference can point at, as the page lists it. */
interface ItemRefOption {
    /** What the reference stores. */
    id: string;
    /** The item's title, in the current language (or the fallback the page chose). */
    title: string;
    status: ItemRefStatus;
    /** The item's type, in words ("Banner", "Help card"). */
    typeLabel?: string;
    /** Where the item opens, for a link. */
    href?: string;
}
/** Where the items come from and how one opens. The page owns them and filters by the allowed types. */
interface ItemRefSource {
    /** The items that can be picked, matching what was typed (`''` for all). Only the allowed, reusable ones. */
    loadOptions: (query: string) => Promise<ItemRefOption[]>;
    /** One item by id, for the title and status of a stored reference. Left out, the options are searched. */
    resolveOption?: (id: string) => Promise<ItemRefOption | undefined>;
    /** Opens an item, when it has no `href` (a drawer, for one). */
    onOpenItem?: (option: ItemRefOption) => void;
    labels?: Partial<ItemRefPickerLabels>;
}
/** The words of the item reference pickers. Any left out are English. */
interface ItemRefPickerLabels {
    search: string;
    noOptions: string;
    loading: string;
    change: string;
    /** Leaves the search box opened by Change without picking. */
    cancel: string;
    remove: string;
    /** The accessible name of the open link. */
    open: (title: string) => string;
    /** The words on the open link. */
    openButton: string;
    draft: string;
    published: string;
    /** A stored reference whose item is not found. */
    unknown: (id: string) => string;
    /** A stored reference whose lookup failed (the item may still exist). */
    loadFailed: (id: string) => string;
    /** Shown when nothing is picked. */
    none: string;
    /** The search box of a list. */
    add: (label: string) => string;
    dragHandle: (title: string) => string;
    moveUp: (title: string) => string;
    moveDown: (title: string) => string;
    removeItem: (title: string) => string;
    full: (max: number) => string;
    atMinimum: (min: number) => string;
    moved: (title: string, position: number, total: number) => string;
    /** The button that opens the field for editing in view mode. */
    edit: (label: string) => string;
}

/** The words of the icon picker. Any left out are English. */
interface IconPickerLabels {
    /** The trigger when no icon is chosen. */
    none: string;
    /** The search box's name. */
    search: string;
    /** Shown when the search finds nothing. */
    noResults: string;
    /** Shown when the page gave the picker no icons. */
    noIcons: string;
    /** The button that clears the field. */
    remove: string;
    /** The count under the grid: how many of how many icons are shown. */
    showing: (shown: number, total: number) => string;
}

/** Which underlying react-hook-form-controlled input a `DynamicFieldConfig` renders. */
type DynamicFieldType = 'text' | 'password' | 'email' | 'select' | 'multiselect' | 'autocomplete' | 'country' | 'number' | 'slider' | 'code' | 'radio' | 'rating' | 'checkbox' | 'multiCheckbox' | 'bulletList' | 'switch' | 'multiSwitch' | 'chips' | 'markdown' | 'upload' | 'uploadBox' | 'uploadAvatar' | 'gallery' | 'phone' | 'date' | 'time' | 'dateTime' | 'timelineDate' | 'list' | 'group' | 'asset' | 'choice' | 'icon' | 'color' | 'itemRef' | 'itemRefList' | 'status' | 'copyText' | 'progress' | 'image' | 'link';
/** One selectable option for a `type: 'select'` or `type: 'multiselect'` field. */
type DynamicFieldOption = {
    label: string;
    value: string | number;
    /** An Iconify name, `set:name`, drawn on the option's button in a `type: 'choice'` field. */
    icon?: string;
    /** The colour of the option's label in a `type: 'status'` field's read-only display. @default 'default' */
    color?: LabelColor;
};
/** The words of a `type: 'copyText'` field's copy button. The library has no English for them: the app gives all three. */
interface DynamicFieldCopyLabels {
    /** The accessible name of the copy button. */
    copy: string;
    /** Announced after a successful copy. */
    copied: string;
    /** Announced when the copy failed. */
    failed: string;
}
/** The words of a `type: 'link'` field's link. The library has no English for them: the app gives them. */
interface DynamicFieldLinkLabels {
    /** Said after the link's text for a screen reader, since the link opens in a new tab ("opens in a new tab"). */
    opensInNewTab: string;
}
/**
 * Declarative description of one form field — what `DynamicForm`'s `fields`
 * prop is an array of, and what `DynamicField` renders one of.
 */
/** A field that follows another: the source field's name, and how its value becomes this field's value. */
type DynamicFieldFollows = {
    field: string;
    transform: (value: string) => string;
};
/** The words of the default checks a field type has (required, dates, slider, rating, phone, code). Any left out are English. */
type DynamicFieldValidationMessages = {
    /** An empty `required` field. Left out, "<label> is required". */
    required?: (label: string) => string;
    invalidDate?: (label: string) => string;
    beforeMinDate?: (label: string, min: string) => string;
    afterMaxDate?: (label: string, max: string) => string;
    notNumber?: (label: string) => string;
    outOfRange?: (label: string, min: number, max: number) => string;
    invalidPhone?: (label: string) => string;
    wrongCodeLength?: (label: string, length: number) => string;
    tooLong?: (label: string, max: number) => string;
    invalidEmail?: (label: string) => string;
    notWhole?: (label: string) => string;
    /** A value of the wrong shape or outside what the field offers (an icon, asset, chips, colour or upload). */
    invalidValue?: (label: string) => string;
};
type DynamicFieldConfig = {
    /** react-hook-form field name — must match a key in the form's schema/defaults. */
    name: string;
    /**
     * Which control renders this field. Can change at runtime: switching
     * `type` on an already-rendered field swaps to a different underlying
     * component type, so React unmounts the old control and mounts the new
     * one cleanly (no shared state carries over between them).
     */
    type: DynamicFieldType;
    label?: string;
    helperText?: string;
    /** Required when `type` is `'select'`, `'status'`, `'multiselect'`, `'autocomplete'`, `'radio'`, `'multiCheckbox'`, `'progress'`, or `'multiSwitch'`; ignored otherwise. */
    options?: DynamicFieldOption[];
    /**
     * Initial value `DynamicForm` derives its `useForm` defaults from — a
     * `string | number` for `'text'`/`'select'`/`'phone'`/`'slider'`/
     * `'timelineDate'` (a timeline date in its saved form, such as `'1980-06-21'` or `'2017-09/2024-02'`)/
     * `'country'` (an ISO 3166-1 alpha-2 code, e.g. `'US'`), a `boolean` for
     * `'checkbox'`/`'switch'`, an array of option values for
     * `'multiselect'`/`'multiCheckbox'`/`'multiSwitch'`, or an array of strings for `'chips'` and for `'bulletList'` (the points).
     */
    defaultValue?: string | number | boolean | Array<string | number> | GalleryImage[] | Array<Record<string, unknown> | null> | Record<string, unknown>;
    /**
     * Used when `type` is `'text'`, `'email'`, `'password'` or `'markdown'`: the most characters. Left out, text fields stop at
     * 10 000 and Markdown fields at 200 000. A UX limit only (it can be bypassed): the server must cap too. Ignored otherwise.
     */
    maxLength?: number;
    /** Minimum value; used when `type` is `'slider'` (defaults to `RHFSlider`'s own default) or `'number'` (a smaller value is refused; left out, the safe-integer floor). */
    min?: number;
    /** Maximum value; used when `type` is `'slider'` (defaults to `RHFSlider`'s own default), `'rating'` (the stars, default 5) or `'number'` (a larger value is refused, never clamped; left out, the safe-integer ceiling). */
    max?: number;
    /** Used when `type` is `'number'`: refuse a fraction. A UX check only, the server must check too. */
    integer?: boolean;
    /** Used when `type` is `'rating'`: the step of the stars, such as `0.5` for half stars. Left out, whole stars. */
    precision?: number;
    /**
     * Used when `type` is `'date'` or `'dateTime'`: the earliest date accepted (a Dayjs, a `Date` or an ISO text). The picker
     * greys out earlier days and the form refuses them. Left out, year 1000. A UX check only: the server must check too.
     */
    minDate?: Dayjs | Date | string;
    /** Used when `type` is `'date'` or `'dateTime'`: the latest date accepted. Left out, year 9999. A UX check only. */
    maxDate?: Dayjs | Date | string;
    /** Used when `type` is `'code'`: how many characters the code has (and boxes are drawn). @default 6 */
    codeLength?: number;
    /** The words of this field's default checks (`validate` keeps its own message). Left out, English. */
    validationMessages?: DynamicFieldValidationMessages;
    /** Step size; only used when `type` is `'slider'` (defaults to `RHFSlider`'s own default). */
    step?: number;
    /** Used when `type` is `'upload'`: store an array of files instead of a single one. Ignored otherwise. */
    multiple?: boolean;
    /** Used when `type` is `'upload'`, `'uploadBox'` or `'gallery'`: native `<input accept>` syntax (a gallery defaults to JPEG, PNG and WebP). Ignored otherwise (`'uploadAvatar'` is always image-only). */
    accept?: string;
    /** Used when `type` is `'upload'`, `'uploadBox'`, `'uploadAvatar'` or `'gallery'`: maximum file size in bytes. Ignored otherwise. */
    maxSize?: number;
    /**
     * Used when `type` is `'upload'`, `'uploadBox'`, `'uploadAvatar'` or `'gallery'` (each file, one after another): uploads a picked or dropped file through the
     * page and answers with its address. With it the field keeps the returned address (an array of addresses with
     * `multiple`) instead of the `File`, shows that it is uploading, locks until it ends, and shows the message of a
     * rejected upload. The files are checked against `accept` and `maxSize` first. Without it the field holds the
     * `File`. Ignored for other types.
     */
    onUpload?: (file: File) => Promise<string>;
    /** Used when `type` is `'gallery'` or `'list'`: the fewest images or rows that can be saved. Ignored otherwise. */
    minItems?: number;
    /** Used when `type` is `'gallery'` or `'list'`: the most images or rows; adding locks, with the reason shown, when full. Ignored otherwise. */
    maxItems?: number;
    /**
     * Used when `type` is `'list'`: the field each row edits. Its `name` is not used; a `'group'` gives each row its own
     * fields. The value is an array with one entry per row, in the order shown.
     */
    itemField?: DynamicFieldConfig;
    /** Used when `type` is `'group'`: the nested fields, named relative to the group. The value is an object. */
    fields?: DynamicFieldConfig[];
    /** Used when `type` is `'list'`: the words of the add, move and remove buttons and of the limits (`edit` is for a standalone `ListField`). Left out, English. */
    listLabels?: Partial<ListFieldLabels>;
    /** Used when `type` is `'group'`: the words of a standalone `GroupField`'s Edit button; inside `DynamicForm` a group has none (its values are edited in place). */
    groupLabels?: Partial<GroupFieldLabels>;
    /** Used when `type` is `'list'`: the title of a row, from its value and position. Left out, "<item label> <n>". */
    itemTitle?: (value: unknown, index: number) => string;
    /**
     * Used when `type` is `'asset'`: the site's picture library (`loadAssets`), the upload that stores and registers a new
     * picture (`onUpload`), how an old path or an id becomes an address, and the allowed types and size. The value is the
     * asset id, or an old path string that still shows.
     */
    assetSource?: AssetPickerSource;
    /** Used when `type` is `'asset'`: `'side'` (the picture beside the buttons) or `'stacked'` (buttons on top, the picture under them at its own ratio). @default 'side' */
    assetLayout?: 'side' | 'stacked';
    /**
     * Used when `type` is `'icon'`: every icon the picker offers, by name (`solar:star-bold`). The page owns the list and the
     * icon data that draws the icons. The value is the icon's name.
     */
    iconNames?: readonly string[];
    /** Used when `type` is `'icon'`: the words of the picker. Left out, English. */
    iconPickerLabels?: Partial<IconPickerLabels>;
    /**
     * Used when `type` is `'itemRef'` or `'itemRefList'`: the items that can be picked (`loadOptions`, already narrowed by the
     * page to the allowed types), how a stored id is looked up and how an item opens. The value is `{ $ref: id }` (or
     * `null`), or a list of them in order for `'itemRefList'`, whose `minItems` and `maxItems` apply.
     */
    itemRefSource?: ItemRefSource;
    /** Used when `type` is `'gallery'`: the words of the field (drop zone, button names, messages). Left out, English. */
    galleryLabels?: Partial<GalleryLabels>;
    /** Used when `type` is `'gallery'`: the optional text parts each image gets boxes for (`'title'`, `'caption'`, `'credit'`). Left out, only the description. */
    galleryParts?: GalleryPart[];
    /**
     * Used when `type` is `'gallery'`: the images and their order are fixed (no drop zone, no move or remove buttons, rows
     * cannot be dragged) and only the description and the text parts can be edited, for a second language.
     */
    galleryTextOnly?: boolean;
    /**
     * Used when `type` is `'gallery'`: draws a preview of the images now, above the list in edit mode and in place of the
     * thumbnails in the read-only view (an `ImageCarousel`, for instance). Passed in rather than imported, so the form does
     * not pull a carousel and its animation library into every page.
     */
    renderGalleryPreview?: (images: GalleryImage[]) => ReactNode$1;
    /**
     * `gallery`: the widest the read-only view (the preview, or the thumbnails) may be, a number of px or a CSS width. In a form
     * that starts in view, the hover box with the pencil is then as wide as the view and not as wide as the row. Left out,
     * the view takes the whole row.
     */
    galleryPreviewMaxWidth?: number | string;
    /**
     * Used when `type` is `'upload'` (single file) or `'uploadBox'`: adds a text box next to the drop zone where an
     * address can be typed or pasted, for an image already hosted elsewhere. The typed address becomes the value, an
     * upload fills the box with its returned address, and the box is locked while an upload runs. Off by default.
     * Ignored for other types.
     */
    addressInput?: boolean;
    /**
     * Used when `type` is `'chips'`: one plain text field that splits on commas into the list, with no chips. Ignored otherwise.
     *
     * @deprecated Tags are chips: leave this out and `type: 'chips'` is the tag field (type a tag and press Enter, or paste a
     * comma-separated list and each becomes a chip). Kept only so a page that sets it keeps working until it is removed.
     */
    chipsAsText?: boolean;
    /** Used when `type` is `'upload'` with one file: `'cover'` gives the look of a cover image; `'list'` is the default. */
    uploadVariant?: 'list' | 'cover';
    /** Used with `uploadVariant="cover"`: the words of the cover look. */
    uploadLabels?: UploadCoverLabels;
    /**
     * Used when `type` is `'markdown'`: the editor to write in, for example the library's `MarkdownEditor` from
     * `@littlebranches/giselle-mui/lab`. It is passed in rather than imported so the form's own bundle does not need the
     * editor's optional libraries. Without it the field is only a raw Markdown box.
     */
    editor?: MarkdownEditorComponent;
    /**
     * Used when `type` is `'markdown'`: turns on images in the editor (toolbar, paste and drop). Receives the chosen image
     * and returns the address it was stored at; throw an `Error` to show its message under the editor.
     */
    onUploadImage?: (file: File) => Promise<string>;
    /**
     * Used when `type` is `'markdown'`: places on the page a link can point to (a timeline phase, say). The editor's link form
     * lists them, so a link to one is picked rather than typed (`#id`).
     */
    markdownLinkTargets?: readonly MarkdownLinkTarget[];
    /** Used when `type` is `'markdown'`: the app's glossary, whose terms the editor can add as links. */
    markdownGlossary?: MarkdownGlossary;
    /** Used when `type` is `'markdown'`: the largest image to accept, in bytes (the editor's own default is 5 MB). */
    maxImageSize?: number;
    /** Used when `type` is `'markdown'`: the words of the Write / Markdown switch and the raw box. */
    markdownLabels?: MarkdownFieldLabels;
    /** Used when `type` is `'markdown'`: `'card'` spaces the switch, the body and the helper line as a card of fields does (the blog's). @default 'compact' */
    markdownSpacing?: 'compact' | 'card';
    /** Used when `type` is `'markdown'` and an `editor` is passed: `false` hides the Write / Markdown switch, so the editor is the only view. @default true */
    markdownSwitch?: boolean;
    /** Used when `type` is `'phone'`; ignored otherwise. See `RHFPhoneInput`'s `defaultCountry`. */
    defaultCountry?: Country$1;
    /**
     * Used when `type` is `'date'`; ignored otherwise. The views of the date picker, as the MUI X `DatePicker`'s `views`:
     * `['year', 'month']` draws a month and year picker with no day (a value such as "Nov 2026"), and the read-only display
     * of that value shows the month and year only. Left out, the picker is a full day picker.
     *
     * @deprecated A year or month picker is a `timelineDate`: use `type: 'timelineDate'` with `timelineDatePrecisions`
     * (for example `['month']`), which saves `2026-11` instead of the first of the month. A day picker needs no `dateViews`
     * (it is the default), so the prop as a whole is deprecated.
     */
    dateViews?: ('year' | 'month' | 'day')[];
    /**
     * Used when `type` is `'timelineDate'`; ignored otherwise. The precisions offered (`'year'`, `'about'`, `'month'`,
     * `'day'`); a range's ends use the same list, never `'about'`. Left out, every precision is offered.
     */
    timelineDatePrecisions?: readonly TimelineDatePrecision[];
    /**
     * Used when `type` is `'timelineDate'`; ignored otherwise. The field's words (see `TimelineDateLabels`); English by
     * default. An empty `shownAs` leaves out the "Shown on the timeline as" line.
     */
    timelineDateLabels?: Partial<TimelineDateLabels>;
    /**
     * Used when `type` is `'timelineDate'`; ignored otherwise. A due date with an optional start date, as in a task panel: one date and an
     * "Add start date" button, saved as a range (`2026-12-01/2026-12-20`). Range and Until now are not offered. @default false
     */
    timelineDateStartDue?: boolean;
    /** Used when `type` is `'timelineDate'`; ignored otherwise. `false` offers no Range, for a start and an end kept as two fields. @default true */
    timelineDateRange?: boolean;
    /**
     * When true, this field renders as a plain read-only label showing its
     * current value instead of an editable control — the same behaviour for
     * every `DynamicFieldType`, handled once by `DynamicField` rather than
     * duplicated per field type.
     */
    disabled?: boolean;
    /**
     * Shows this field as a read-only display instead of an editable control, with the value
     * formatted for its type: the option label for selects, Yes/No for booleans (see
     * `booleanLabels`), chips for multi-value fields, an em dash when empty. Overrides the
     * form-wide `readOnly` either way; `readOnly: false` keeps one field editable in a read-only
     * form. Unlike `disabled`, which shows the raw value.
     */
    readOnly?: boolean;
    /**
     * Replaces the read-only display of this field with any node (a copy button, a status chip, a
     * formatted date). Receives the field's current value. Only used while the field is read-only
     * or disabled; the label stays.
     */
    renderValue?: (value: unknown) => ReactNode$1;
    /** Read-only text for a `'checkbox'` or `'switch'` field; defaults to `Yes` / `No`. */
    booleanLabels?: {
        true: string;
        false: string;
    };
    /**
     * Used when `type` is `'copyText'`: the words of its copy button. Required for that type, so no English word is shown; a
     * `'copyText'` field without them draws its value with no copy button. Ignored otherwise.
     */
    copyLabels?: DynamicFieldCopyLabels;
    /**
     * Used when `type` is `'link'`: the text the link shows, else the address itself. Ignored otherwise.
     */
    linkText?: string;
    /**
     * Used when `type` is `'link'`: the words of the link (`opensInNewTab`, for a screen reader). Left out, the link has no extra
     * word. Ignored otherwise.
     */
    linkLabels?: DynamicFieldLinkLabels;
    /**
     * Used when `type` is `'progress'`: the words that say how far it is ("3 of 5 done"), from the number ticked and the number
     * of options. Left out, it reads "3 / 5", which has no word to translate. Ignored otherwise.
     */
    progressLabel?: (done: number, total: number) => string;
    /**
     * Used when `type` is `'image'`: the picture's description for people who cannot see it. Left out, the picture is
     * decorative and has an empty one. Ignored otherwise.
     */
    imageAlt?: string;
    /**
     * Draws this field at the start of a normal form's button row (the blog form's Publish switch) instead of in the field
     * list. It is still an ordinary field: it is in the form's values, validation and submit. A form that starts in view, whose
     * buttons are not in a row under the fields, or a form without its submit button, keeps it in the field list.
     */
    inActions?: boolean;
    /** Switch only: the label while it is on; left out, `label` shows. Read-only view uses `booleanLabels`. */
    checkedLabel?: string;
    /** Switch only: the label while it is off; left out, `label` shows. Read-only view uses `booleanLabels`. */
    uncheckedLabel?: string;
    /** Text field in a plain form (`startsInView={false}`): takes `transform(source value)` while the source changes, until edited by hand. */
    follows?: DynamicFieldFollows;
    /** Native `autoComplete` token (for example `'email'`) for the text-like types. Left out, autofill stays off. */
    autoComplete?: string;
    /** Marks the field required: an asterisk, and "<label> is required" (`validationMessages.required`) for an empty value. */
    required?: boolean;
    /**
     * A check the form runs on a filled-in value (not when a `resolver` is given): return a message to refuse it. It runs
     * after the default check of the field's type (a real date inside its range, a slider or rating inside its bounds, a
     * valid phone number, a code of the right length), which it adds to. UX only: the server must check every value again.
     */
    validate?: (value: unknown) => string | undefined;
    /**
     * Says in one sentence what saving this field's change does elsewhere ("Moves Phase 3 from position 3 to 5"), called with
     * the new value, the saved value and all the form's values as they stand (the new one included). Return a sentence and the
     * form shows it with Apply and Cancel before the change is saved; Cancel puts the saved value back. Return nothing when the
     * change has no effect to warn about. Only a top-level field's own preview runs (a field inside a group or list field is saved with its parent). Runs in view mode on a field's own save, and on a form-wide save for every changed field.
     */
    effectPreview?: (next: unknown, previous: unknown, values: Record<string, unknown>) => string | null | undefined;
    /** Live field: fires `(next, previous)` on each user change, even in a read-only form; a returned string or rejection reverts it and shows the error. See `DynamicForm`. */
    onChange?: (next: unknown, previous: unknown) => void | string | null | undefined | Promise<void | string | null | undefined>;
    /** Takes the whole row in a two-column `DynamicForm` (a long text, a checklist). Has no effect in a one-column form. */
    fullWidth?: boolean;
    /**
     * Leaves this field out of the read-only display (a form-wide `readOnly`, or a form that starts in view outside edit mode).
     * It shows again while editing. Use it for a value another part of the page already shows, such as a title that is
     * the drawer's heading. A field with `readOnly: false` is not hidden.
     */
    hideWhenReadOnly?: boolean;
    /**
     * Draws this text field as the heading of the `DetailsDrawer` it is in while the form is being edited: large, in
     * the heading style, in place of the drawer's static title (which is the only place the title shows in view mode, so
     * a heading field is left out of the read-only display inside a drawer). It keeps its label, required marker and
     * validation message. Outside a drawer, or when not editing, it is a normal full-width field. Use it on one `'text'`
     * field.
     */
    heading?: boolean;
    /**
     * Used when `type` is `'multiCheckbox'`: turns the checklist into one whose items can be edited in place. It gets a
     * heading row (the label, a "ticked / total" badge, a `+` button and an edit toggle), and `options` become the
     * items: each `value` is the item's stable id, each `label` its text. The caller owns the items: it saves each
     * action through the `on…Item` callbacks and passes the updated `options` back. Ticks stay live through `onChange`.
     * A `multiCheckbox` without this behaves as before.
     */
    itemsEditable?: boolean;
    /** Controls whether an `itemsEditable` list is being edited. Leave it out and the list's own toggle switches it. */
    itemsEditing?: boolean;
    /** Fires when the list's edit toggle is used. */
    onItemsEditingChange?: (editing: boolean) => void;
    /** A new item was entered (`+`, then Enter or leaving a filled row). A returned message or rejection is shown under the list. */
    onAddItem?: (title: string) => ChecklistResult;
    /** An item's text was changed and left. */
    onRenameItem?: (id: string | number, title: string) => ChecklistResult;
    /** An item was dragged, or moved with Alt+Arrow on its handle; `toIndex` is its index in the new order. */
    onMoveItem?: (id: string | number, toIndex: number) => ChecklistResult;
    /** An item was removed, after the user confirmed. */
    onRemoveItem?: (id: string | number) => ChecklistResult;
    /**
     * Used with `itemsEditable`: holds the list changes as a draft until Save instead of reporting each one at once. The
     * form must be `startsInView`; the list is editable while the form is being edited. `onSubmit` receives the draft as
     * `data['<name>Items']`, an array of `{ id, label }` in the new order (an item added in the draft has an id starting
     * with `new:`); Cancel drops it. The `onAddItem` and the other callbacks are not called.
     */
    itemsDraft?: boolean;
    /**
     * Used with `itemsEditable`: `false` makes it a plain editable list with no ticks: no checkbox on a row and no "ticked
     * / total" badge, and `onChange` is not used. Drag handle, in-place text editing, `+`, delete with Undo and
     * `onItemOpen` all stay. In a draft the value has no "checked" meaning: `onSubmit` receives the items in order as
     * `data['<name>Items']` (`{ id, label }[]`), like any step list. @default true
     */
    itemsCheckable?: boolean;
    /**
     * Used with `itemsEditable`: what stands before each row. `'checkbox'` is the checklist (the default; `'none'` when
     * `itemsCheckable` is `false`); `'none'` a plain list; `'bullet'` a bullet list: a dot before each text, the heading
     * shows the number of items in brackets instead of the "ticked / total" badge, the `helperText` sits directly under the
     * heading, and the add control is a "+ Add item" button at the end of the list (its words are `itemLabels.addItem`). A
     * bullet list has no ticks. Drag handle, in-place editing, delete with Undo and `onItemOpen` stay. @default 'checkbox'
     */
    itemMarker?: 'checkbox' | 'bullet' | 'none';
    /**
     * Used with `itemsEditable`: shows an "open" icon button on every row (named by `itemLabels.openStep(position, total)`,
     * default "Open step 2 of 5") that calls this with the row's `value`, so the caller can open a panel for the row's
     * other fields. A tab stop of its own. Left out, no button.
     */
    onItemOpen?: (value: string) => void;
    /** Text of an `itemsEditable` list: the add tooltip, drag handle and remove button names, the removal confirmation. */
    itemLabels?: ChecklistLabels;
    /**
     * Used when `type` is `'text'`: draws a multi-line box. While a form that starts in view is being edited, Enter in it adds a
     * line (in a single-line field Enter moves to the next field instead).
     *
     * @deprecated A multi-line text is Markdown. Use `type: 'markdown'` (with the library's `MarkdownEditor` as `editor`), the
     * field every CMS multi-line text now uses. The bare multi-line box stays only for a form that is not CMS content.
     */
    multiline?: boolean;
    /** Used with `multiline`: how many rows the box starts at. @default 3 */
    minRows?: number;
    /** Used with `multiline`: how many rows the box grows to with its text before it scrolls inside. @default 12 */
    maxRows?: number;
    /** Used when `type` is `'text'`, `'password'` or `'email'`: the hint shown while the field is empty. */
    placeholder?: string;
    /**
     * Used when `type` is `'text'`, `'password'` or `'email'`: draws the field bare, with no floating label and no outline, only the text
     * and its hint. The `label` stays as the input's accessible name. For a field that sits in a surface of its own that has the border (a
     * composer, a card), so the field does not draw a second one. @default false
     */
    bare?: boolean;
    /**
     * Where the label sits in the read-only display of a form (the view mode of a form that starts in view, and `readOnly`):
     * `'side'` puts it on the left of the value, on one row, like a short field in a task panel; `'heading'` puts it above
     * the value, like a long field. Every label has the same size and weight. Left out, a multi-line text, `'markdown'`,
     * `'multiCheckbox'`, `'upload'`, `'uploadBox'` or `'code'` field has its label above and every other type is a side row.
     */
    labelPlacement?: 'side' | 'heading';
    /** Optional accordion group this field belongs to — see `DynamicForm`. */
    group?: string;
};

/** One check: the message when the value is refused, `undefined` when it is fine. */
type FieldCheck = (value: unknown) => string | undefined;
/** The words of the blank-text check, from the field's label. */
type BlankMessage = (label: string) => string;
/** A text that is only spaces: the server trims it away, so the form says so rather than saving nothing. */
declare const notBlank: (label: string, message?: BlankMessage) => FieldCheck;
/** A text that must match a pattern (checked on the trimmed text, as the server trims before it checks). */
declare const matchesPattern: (pattern: RegExp, message: string) => FieldCheck;
/** The field with extra checks run after its own: the first message wins. */
declare function withChecks(field: DynamicFieldConfig, checks: readonly FieldCheck[]): DynamicFieldConfig;
/**
 * The fields with extra checks added, by field name. A list's rows take the checks named `<list name>[]` and a group's
 * nested fields are named `<group name>.<field name>` (a list of groups: `<list name>[].<field name>`). A name that
 * matches no field is a mistake and throws, so a renamed field cannot silently lose its check.
 */
declare function addChecks(fields: readonly DynamicFieldConfig[], byName: Record<string, FieldCheck | readonly FieldCheck[]>): DynamicFieldConfig[];
/** Every text and Markdown field, and every row of a list of texts, refuses a value of only spaces (the label names it). */
declare function refuseBlankText(fields: readonly DynamicFieldConfig[], message?: BlankMessage): DynamicFieldConfig[];

/** The rows that belong on `page`. */
declare function rowInPage<T>(data: T[], page: number, rowsPerPage: number): T[];
/** How many blank rows keep a later page as tall as the full ones before it. */
declare function emptyRows(page: number, rowsPerPage: number, arrayLength: number): number;
/** A `[].sort()` comparator for a column, given by key or dot path. */
declare function getComparator<Row>(order: 'asc' | 'desc', orderBy: PropertyKey): (a: Row, b: Row) => number;

/**
 * One ISO 3166-1 alpha-2 country entry — name, dial code, and ISO code.
 *
 * Shared across every phone/country picker in this library — `RHFPhoneInput`
 * today (see `../../components/material/input/rhf-phone-input/`), and the
 * planned `RHFCountrySelect` next — so they never drift into two
 * differently-sorted or differently-labelled country lists.
 */
type Country = {
    /** ISO 3166-1 alpha-2 code, e.g. `'US'`. Matches `react-phone-number-input`'s own `CountryCode` type. */
    code: string;
    /** English display name, e.g. `'United States'`. */
    label: string;
    /** E.164 calling code including the leading `+`, e.g. `'+1'`. */
    phone: string;
};
/**
 * Every country `react-phone-number-input` (and the `libphonenumber-js`
 * metadata it bundles) recognises, as `{ code, label, phone }`, sorted
 * alphabetically by `label`.
 *
 * Built from `libphonenumber-js`'s `getCountries()` /
 * `getCountryCallingCode()` (ISO codes + dial codes — the metadata package
 * `react-phone-number-input` is built on; see `RHFPhoneInput`'s README for why
 * that was added) and the runtime's own `Intl.DisplayNames` (English names).
 * No hand-maintained country list to keep in sync. Importing the metadata
 * package directly keeps this file free of React, so the server-safe `utils`
 * entry can export it.
 *
 * A handful of `libphonenumber-js` codes are region groupings rather than
 * countries `Intl.DisplayNames` can name — those are dropped rather than
 * shown with a raw ISO code standing in for their label.
 */
declare const COUNTRIES: Country[];

export { BREAKPOINTS, BREAKPOINTS_GRID, type BlankMessage, type BreakpointEntry, type BreakpointGridEntry, COUNTRIES, type CodeErrorMessages, type Country, type DateErrorMessages, type FieldCheck, GISELLE_PRIMARY_DARK_MAIN, GISELLE_PRIMARY_MAIN, GISELLE_SECONDARY_MAIN, type NumberInRangeErrorMessages, type OptionErrorMessages, type OptionsErrorMessages, type PhoneErrorMessages, SHORT_VIEWPORT_MAX_HEIGHT, type SchemaDateInput, type SchemaErrorMessages, type SetCookieOptions, addChecks, assignMilestoneSidesByDone, belowWidthQuery, channelAlpha, emptyRows, getComparator, getCookieValue, hexToChannel, isDeepEqual, matchesPattern, minWidthQuery, notBlank, preloadImages, pxToRem, refuseBlankText, remToPx, resolveMaturityColor, resolveMaturityLabel, rowInPage, schemaUtils, setCookieValue, shortDesktopQuery, slugify, withChecks };
