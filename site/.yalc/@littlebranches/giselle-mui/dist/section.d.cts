import * as React from 'react';
import React__default, { ReactNode, RefObject } from 'react';
import { BoxProps } from '@mui/material/Box';
import { MotionValue, MotionProps } from 'framer-motion';
import { Breakpoint, SxProps, Theme } from '@mui/material/styles';
import { DialogProps } from '@mui/material/Dialog';

interface AboutHeroLogo {
    src: string;
    alt: string;
}
interface AboutHeroCta {
    label: string;
    href?: string;
    onClick?: () => void;
    /** @default 'contained' */
    variant?: 'contained' | 'outlined' | 'text';
    /** Anchor `target`, e.g. `'_blank'` for an external CTA. */
    target?: string;
    /** Anchor `rel`, e.g. `'noopener'` — pair with `target="_blank"`. */
    rel?: string;
}
/** Two-stop dark gradient overlay drawn over `backgroundImageUrl`. */
interface AboutHeroBackgroundOverlay {
    /** Opacity at the bottom of the section (0–1). */
    startAlpha: number;
    /** Opacity at the top of the section (0–1). */
    endAlpha: number;
}
interface AboutHeroSectionProps extends Omit<BoxProps, 'children' | 'title'> {
    /**
     * Main heading text, rendered via `SectionTitle` (`titleComponent="h1"`) — same
     * heading composition as this library's other section components. No
     * `txtGradient` accent-word prop: `SectionTitle`'s gradient is a fixed
     * `theme.palette.text.primary`-based fade that doesn't adapt to a white-text
     * context, so it renders illegibly over this component's mandatory photo
     * background (see `about-hero-section.tsx`'s own doc comment). Compose a
     * colored accent word directly within `title` instead, e.g.
     * `<>Who Am <Box component="span" sx={{ color: 'primary.main' }}>I?</Box></>`.
     */
    title: ReactNode;
    /** Small label above the title, in the hero's white text. */
    caption?: ReactNode;
    /** Opening paragraph — rendered first among the structured body blocks. */
    intro?: ReactNode;
    /** A short, emphasized statement — rendered between `intro` and `experience`. */
    statement?: ReactNode;
    /** Closing/experience paragraph — rendered last among the structured body blocks. */
    experience?: ReactNode;
    /** Client/partner logo strip rendered below the body copy. */
    logos?: AboutHeroLogo[];
    cta?: AboutHeroCta;
    /**
     * Full-bleed background photo, rendered behind the section content. Required —
     * this component's entire layout (fixed height, content pinned near the
     * bottom, narrow text column) exists specifically to sit over a photo.
     */
    backgroundImageUrl: string;
    /** Dark gradient drawn over `backgroundImageUrl`. */
    backgroundOverlay?: AboutHeroBackgroundOverlay;
}

/**
 * `AboutHeroSection` — full-bleed, fixed-height "about" hero: a photo background
 * with a dark gradient overlay, a narrow white-text column pinned near the
 * bottom on desktop (auto-height and centered on mobile), a staggered
 * scroll-entrance animation per content block, an optional client/partner logo
 * strip, and a single primary CTA.
 *
 * Reproduces the reference app's own `AboutHero` exactly: fixed height,
 * bottom-pinned narrow text column, and a staggered `framer-motion` entrance.
 * (A lighter-weight, framer-motion-free sibling — `BioHeroSection` — existed
 * for a background-less use case but was removed as dead code; see
 * `docs/component-inventory.md`. This component was never a substitute for
 * it and is unaffected by its removal.)
 *
 * The heading composes with this library's own `SectionTitle`
 * (`title`, `titleComponent="h1"`) — the same heading pattern
 * `FaqSection`/`TestimonialsWallSection`/`FeatureFlowSection` already use,
 * rather than a bespoke `ReactNode` slot. No `txtGradient`: `SectionTitle`'s
 * gradient accent is a fixed `theme.palette.text.primary`-based fade that
 * doesn't adapt to a white-text context, so it renders illegibly over this
 * component's mandatory photo background (confirmed visually — verified the
 * same gap exists in `TestimonialsWallSection`'s own background-image mode,
 * not something new here). Compose a colored accent word directly within
 * `title` instead, matching the reference's own solid-color treatment. Its
 * entrance animation is a single fade-in for the whole heading block — this
 * does not reproduce the reference's own `AnimateText` (a per-word/line
 * reveal).
 *
 * The logo strip composes `ClientLogoStrip` rather than rendering
 * its own inline `<img>` markup — this section only supplies alignment/
 * spacing (`aboutHeroLogoStripSx`), while size, gap, and the flat-white
 * silhouette filter are `ClientLogoStrip`'s own concern.
 *
 * The section shell composes `PageSection` rather than its own
 * `Box component="section"` + `Container` — `decoration={false}` (this hero
 * has never had the canonical corner/border frame), `containerComponent={MotionContainer}`
 * (so the container itself drives the staggered entrance below), and
 * `containerPy={0}` (this component's own vertical padding lives on the root
 * `sx`, not the container). Every hero-specific behavior — the fixed height,
 * the composited background+gradient, the bottom-pinned content column —
 * needed no new capability on `PageSection`; all of it already worked through
 * its existing `sx`/`containerSx` escape hatches.
 *
 * @example
 * ```tsx
 * <AboutHeroSection
 *   title={<>Who Am <Box component="span" sx={{ color: 'primary.main' }}>I?</Box></>}
 *   intro={<Typography variant="h6">Product designer & engineer.</Typography>}
 *   statement={<Typography>What I enjoy most is...</Typography>}
 *   experience={<Typography>I've worked across...</Typography>}
 *   backgroundImageUrl="/images/about-hero.jpg"
 *   backgroundOverlay={{ startAlpha: 0.9, endAlpha: 0.35 }}
 *   logos={[{ src: '/logos/acme.svg', alt: 'Acme' }]}
 *   cta={{ label: 'Contact me', href: '/contact', target: '_blank', rel: 'noopener' }}
 * />
 * ```
 *
 * **Quality status (18 Sep 2026):** DoD 25/27 · Best practices not audited
 */
declare const AboutHeroSection: React__default.ForwardRefExoticComponent<Omit<AboutHeroSectionProps, "ref"> & React__default.RefAttributes<HTMLElement>>;

type HeroSlotProps = {
    heading?: ReactNode;
    text?: ReactNode;
    actions?: ReactNode;
    icons?: ReactNode;
};

/** Parallax depth multipliers for each slot layer. Negative values move the layer upward on scroll. */
type ParallaxMultipliers = {
    /** Logo layer multiplier. Default: `-7` (moves furthest — creates deepest depth). */
    logo?: number;
    /** Heading layer multiplier. Default: `-6`. */
    heading?: number;
    /** Text/description layer multiplier. Default: `-5`. */
    text?: number;
    /** Actions layer multiplier. Default: `-4` (moves least — shallowest depth). */
    actions?: number;
    /** Icons strip layer multiplier. Default: `-4` (same plane as actions). */
    icons?: number;
};
/** Props for `ScrollParallaxHeroSection`. */
type ScrollParallaxHeroSectionProps = Omit<BoxProps, 'children'> & HeroSlotProps & {
    /**
     * Logo slot — wrapped in the deepest parallax layer (y1).
     *
     * Recommended: `<InteractiveHeroLogo>` with an `<img>` or SVG logo as the child.
     */
    logo?: ReactNode;
    /**
     * Background slot — renders below the content layer, not parallaxed.
     *
     * Fills the entire hero area. Use for gradient panels, blurred images, or animated shapes.
     */
    background?: ReactNode;
    /**
     * Parallax depth multipliers for each slot layer.
     *
     * Defaults: `{ logo: -7, heading: -6, text: -5, actions: -4 }`.
     * Negative values move the layer upward as the user scrolls down.
     */
    parallax?: ParallaxMultipliers;
};
/** Return value of `useScrollPercent`. */
type UseScrollPercentResult = {
    /** Ref to attach to the hero section root element (measures height for percent calculation). */
    elementRef: RefObject<HTMLDivElement | null>;
    /**
     * Scroll progress through the hero as a clamped integer in [0, 100].
     * Updated on every scroll event via `useMotionValueEvent`.
     */
    percent: number;
    /** Raw window `scrollY` `MotionValue<number>` from framer-motion's `useScroll`. */
    scrollY: MotionValue<number>;
};

/**
 * `ScrollParallaxHeroSection` — full-viewport hero section with depth-layered scroll parallax.
 *
 * The section fixes itself to the viewport while the user scrolls through it and fades out
 * as it leaves view. Each slot (`logo`, `heading`, `text`, `actions`, `icons`) is wrapped
 * in its own spring-physics parallax layer with a configurable depth multiplier, creating
 * a three-dimensional depth illusion.
 *
 * All visible content is provided as slot props — the component owns the scroll frame
 * and the parallax physics, not the content.
 *
 * **Usage:**
 * ```tsx
 * <ScrollParallaxHeroSection
 *   logo={<InteractiveHeroLogo><YourLogo /></InteractiveHeroLogo>}
 *   heading={<AnimatedHeroHeading subheading="Welcome to" highlight="Platform Name" />}
 *   text={<Typography variant="body2">A short description of what you build.</Typography>}
 *   actions={<HeroButtonsRow items={buttons} />}
 *   background={<YourBackground />}
 * />
 * ```
 *
 * **Custom layout offset:** to push the hero beneath a sticky header, use the `sx` prop:
 * ```tsx
 * <ScrollParallaxHeroSection
 *   sx={{ mt: 'calc(var(--your-header-height) * -1)' }}
 *   ...
 * />
 * ```
 *
 * **Quality status (18 Sep 2026):** DoD 18/27 · Best practices not re-audited
 */
declare function ScrollParallaxHeroSection({ logo, heading, text, actions, icons, background, parallax, sx, ...other }: ScrollParallaxHeroSectionProps): React.JSX.Element;

/** Props for `AnimatedHeroHeading`. */
type AnimatedHeroHeadingProps = Omit<BoxProps, 'sx' | 'children'> & {
    /**
     * The plain-text portion before the animated highlight span.
     * Rendered as a text node inside the `<h1>`.
     */
    subheading: string;
    /**
     * The highlighted word(s). Rendered with an infinitely cycling linear gradient
     * animation using `theme.vars.palette.primary.main` and `theme.vars.palette.warning.main`.
     */
    highlight: string;
    /**
     * Motion props for the fade-in wrapper `motion.div`.
     * Defaults to `fade('inUp', { distance: 24 })`.
     */
    motionProps?: MotionProps;
    /**
     * Additional sx overrides applied to the `<h1>` Box element.
     *
     * Use to override `fontFamily`, `maxWidth`, `textAlign`, etc.
     */
    sx?: BoxProps['sx'];
};

/**
 * `AnimatedHeroHeading` — an animated `<h1>` with a cycling gradient highlight span.
 *
 * The heading fades in on mount via `motionProps` (defaults to `fade('inUp', { distance: 24 })`).
 * The `highlight` word animates its gradient `backgroundPosition` infinitely, creating a
 * colour-wash effect using `theme.vars.palette.primary.main` and `theme.vars.palette.warning.main`.
 *
 * **Usage:**
 * ```tsx
 * <AnimatedHeroHeading
 *   subheading="The work of"
 *   highlight="Platform Team"
 * />
 * ```
 *
 * **Custom font family:**
 * ```tsx
 * <AnimatedHeroHeading
 *   subheading="The work of"
 *   highlight="Platform Team"
 *   sx={(theme) => ({ fontFamily: theme.typography.fontSecondaryFamily })}
 * />
 * ```
 *
 * **Note:** `fontFamily` is not baked in — it is intentionally left to the consumer.
 * Override via `sx` to apply any custom typeface from the active theme.
 *
 * **Ref and passthrough target:** the outer `motion.div` only exists to carry the
 * fade-in `motionProps` — it has no other props and nothing a consumer would want a
 * handle on. `ref` and `...other` are forwarded to the inner `<h1>` Box instead, since
 * that is the semantically meaningful DOM node (and the one every other `Box`-wrapping
 * component in this library exposes a ref to).
 *
 * **Quality status (18 Sep 2026):** DoD 22/27 · Best practices not re-audited
 */
declare const AnimatedHeroHeading: React__default.ForwardRefExoticComponent<Omit<AnimatedHeroHeadingProps, "ref"> & React__default.RefAttributes<HTMLHeadingElement>>;

/**
 * How far the page has scrolled through the element `elementRef` is attached to, from 0 to 100.
 * `scrollY` is the window's raw scroll value, for driving parallax layers.
 *
 * @example
 * ```tsx
 * const { elementRef, percent, scrollY } = useScrollPercent();
 * ```
 */
declare function useScrollPercent(): UseScrollPercentResult;

/**
 * Turns the window's scroll position into a sprung y offset for a parallax layer.
 *
 * `distance` multiplies how far through the hero the page has scrolled, as a percentage from 0 to 100. So a
 * `distance` of `-7` moves the layer up by as much as 700px. The hero's height is read on every scroll event, so the
 * offset follows it if it resizes.
 *
 * @example
 * ```tsx
 * const { elementRef, scrollY } = useScrollPercent();
 * const y = useTransformY(scrollY, elementRef, -7);
 * return <motion.div style={{ y }}>{children}</motion.div>;
 * ```
 */
declare function useTransformY(scrollY: MotionValue<number>, heroRef: RefObject<HTMLDivElement | null>, distance: number): MotionValue<number>;

/** A single FAQ entry. */
type FaqItem = {
    /** The question text, also used as the accordion panel key. */
    question: string;
    /** The answer content — any valid React node. */
    answer: ReactNode;
};
/** Props for the {@link FaqSection} component. */
type FaqSectionProps = Omit<BoxProps, 'children' | 'ref'> & {
    /** Overline caption above the heading. @default 'FAQs' */
    caption?: string;
    /** Main `h2` heading. @default 'Frequently Asked' */
    title?: string;
    /** Gradient-accent word appended after `title`. @default 'Questions' */
    txtGradient?: string;
    /** FAQ items rendered as animated accordions. */
    faqs: FaqItem[];
    /** Heading in the contact footer. @default 'Still have questions?' */
    contactTitle?: string;
    /** Body text below the contact heading. */
    contactDescription?: string;
    /**
     * `href` for the contact button.
     * When omitted, the entire contact footer section is hidden.
     */
    contactHref?: string;
    /** Label for the contact button. @default 'Contact us' */
    contactLabel?: string;
    /**
     * Icon for the contact button.
     * - `string` → rendered via `GiselleIcon` (e.g. `'solar:letter-bold'`).
     * - `ReactNode` → rendered as-is.
     */
    contactIcon?: ReactNode | string;
};

/**
 * `FaqSection` renders a full FAQ section with scroll-triggered animated
 * accordions, decorative SVG elements (visible at ≥1440 px), and an optional
 * contact footer.
 *
 * Powered by `framer-motion` — import from `@littlebranches/giselle-mui/motion`.
 *
 * ## Usage
 *
 * ```tsx
 * import { FaqSection } from '@littlebranches/giselle-mui/motion';
 *
 * <FaqSection
 *   caption="Support"
 *   title="Frequently Asked"
 *   txtGradient="Questions"
 *   faqs={[
 *     { question: 'How do I get started?', answer: <p>Create an account…</p> },
 *   ]}
 *   contactHref="/contact"
 *   contactLabel="Send a message"
 *   contactIcon="solar:letter-bold"
 * />
 * ```
 *
 * ## Contact footer
 * The footer is hidden unless `contactHref` is provided.
 *
 * ## Icon
 * Pass a Giselle icon string (e.g. `'solar:letter-bold'`) to `contactIcon`
 * and `GiselleIcon` renders it automatically. Pass a `ReactNode` to supply
 * any custom icon element instead.
 */
declare function FaqSection({ caption, title, txtGradient, faqs, contactTitle, contactDescription, contactHref, contactLabel, contactIcon, sx, ...other }: FaqSectionProps): React.JSX.Element;

/** Heading levels `SectionTitle`'s `titleComponent`/`titleVariant` accept. */
type SectionTitleHeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

/** Palette color keys accepted by AnimatedGradientText. */
type PaletteColorKey = 'primary' | 'secondary' | 'info' | 'success' | 'warning' | 'error';

/**
 * The interactive-state tokens at `theme.giselle.states`: one source for how anything clickable looks when it is
 * hovered, pressed, selected, current, dimmed, disabled or keyboard-focused.
 *
 * Every colour is a theme CSS variable, so the tokens follow the colour scheme and the colour preset on their own.
 * Each entry is shaped to spread straight into an `sx` object; `interactiveStateSx` combines them.
 */
interface GiselleInteractiveStates {
    /** The hover wash, from `palette.action.hover`. No movement. */
    hover: {
        backgroundColor: string;
    };
    /** The pressed wash: the hover wash, twice as strong. */
    pressed: {
        backgroundColor: string;
    };
    /** The chosen value: a soft primary tint, with the label and icon in primary. */
    /**
     * `backgroundColor` is the soft primary tint. `color` is the content colour on it: a darker shade of the primary in
     * light mode and a lighter one in dark mode, so text reaches 4.5:1 for any primary (the brand colour itself does not).
     */
    selected: {
        backgroundColor: string;
        color: string;
    };
    /**
     * The item linked to something open elsewhere: raised (z12, z20 on hover), lifted 2px, and on the lighter paper
     * surface in dark mode.
     */
    current: {
        boxShadow: string;
        hoverBoxShadow: string;
        /** How far the item lifts, in px. */
        lift: number;
        /** The surface a current item takes in dark mode. */
        darkBackgroundColor: string;
    };
    /** A card-like surface on hover: the theme's z8 elevation shadow and nothing else (see `cardHoverElevationSx`). */
    card: {
        hoverBoxShadow: string;
    };
    /**
     * The other members of a group while one is current: a veil in the item's own surface colour, at `veil` strength
     * (0 to 1), over the whole item. No opacity: the item stays solid. The veil goes on hover and keyboard focus.
     */
    dimmed: {
        veil: number;
    };
    /** Not available: a stronger veil (see `dimmed`), a not-allowed cursor, and no hover wash. Wins over every other state. */
    disabled: {
        veil: number;
        cursor: string;
    };
    /** The one keyboard focus ring, shown on `:focus-visible` only. */
    focusRing: {
        outline: string;
        outlineOffset: number;
    };
}
/** Partial tokens, for overriding some of the defaults (`themeOverrides.giselle.states`). */
type GiselleInteractiveStatesOverrides = {
    [K in keyof GiselleInteractiveStates]?: Partial<GiselleInteractiveStates[K]>;
};
/** The library's own branch of the theme. */
interface GiselleThemeExtension {
    states: GiselleInteractiveStates;
}
declare module '@mui/material/styles' {
    interface Theme {
        /** The library's own theme branch. `states` holds the interactive-state tokens. */
        giselle: GiselleThemeExtension;
    }
    interface ThemeOptions {
        /** Overrides for the library's own theme branch; unset tokens keep their defaults. */
        giselle?: {
            states?: GiselleInteractiveStatesOverrides;
        };
    }
    interface CssVarsThemeOptions {
        /** Overrides for the library's own theme branch; unset tokens keep their defaults. */
        giselle?: {
            states?: GiselleInteractiveStatesOverrides;
        };
    }
}

/**
 * How a row is laid out: `'row'` (a full-width row with a large icon, title
 * and description) or `'tile'` (a compact paper tile with a tinted icon
 * square and the title only, meant to sit in a grid).
 */
type ExpandableRowVariant = 'row' | 'tile';

/** Every `HighlightCardProvenanceStatus`, in one place, for code that has to check a status at runtime. */
declare const HIGHLIGHT_CARD_PROVENANCE_STATUSES: readonly ["original", "upstream", "modified", "inherited"];

/**
 * One slide in a `HighlightCarousel`. Deliberately generic (`title`/
 * `description`, not e.g. `headline`/`detail`) — this shape is reused for
 * any kind of documentation content, not just marketing highlights: a
 * skill-flow's individual skills, for instance, are exactly a list of these.
 */
interface HighlightCard {
    /** Tells this card from the others when two have the same title (a frame's identity). Left out, the position is used. */
    id?: string;
    title: string;
    description: string;
    /** Slide background image. Falls back to a neutral placeholder when omitted. */
    media?: string;
    /** Optional link — e.g. to a full docs page for this card's subject. */
    href?: string;
    /**
     * The words of the link. Left out they are `Learn more`. Given with no `href` they are shown as plain words, not as a
     * link (a credit whose address cannot be linked, for example).
     */
    linkLabel?: string;
    /** Opens the link in a new tab, with `rel="noopener noreferrer"`. Left out it opens in the same tab. */
    linkNewTab?: boolean;
    /** When to reach for the card's subject, as one inline-markdown sentence. */
    whenToUse?: string;
    /**
     * The card's subject in 3 to 5 words, like a slogan, for a space too small for its description: the engine room
     * shows it in place of the description when the panel is too narrow to draw that at a readable size.
     */
    tagline?: string;
    /** An icon for the card's subject, as an Iconify id (`solar:ticket-bold-duotone`): the engine room draws it on the skill's package. */
    icon?: string;
    /** Where the card's subject came from, e.g. whether a skill is original or forked. */
    provenance?: HighlightCardProvenance;
}
/** `'original'` (no upstream), `'upstream'` (unchanged), `'modified'` (changed) or `'inherited'` (since removed upstream). */
type HighlightCardProvenanceStatus = (typeof HIGHLIGHT_CARD_PROVENANCE_STATUSES)[number];
/** A card subject's provenance: its status, plus what changed when it's `'modified'`. */
interface HighlightCardProvenance {
    status: HighlightCardProvenanceStatus;
    /** Only for `'modified'`: one side-by-side diff per changed file. */
    diffs?: readonly HighlightCardDiffFile[];
    /**
     * Only for `'modified'`, when `diffs` isn't given: where to fetch them from when they're first
     * asked for, as JSON of the same shape (a non-empty array of `{ file, rows }`). Keeps a large
     * diff out of the data every visitor downloads.
     */
    diffsUrl?: string;
    /** The upstream commit the subject was taken from, as a full or short sha. */
    upstreamSha?: string;
    /** Where that upstream commit (or the subject at it) can be seen. */
    upstreamUrl?: string;
    /** When the subject last changed here, as an ISO 8601 date. */
    lastUpdated?: string;
}
/** One changed file of a `'modified'` card subject, as side-by-side diff rows. */
interface HighlightCardDiffFile {
    file: string;
    rows: readonly HighlightCardDiffRow[];
}
/** One side-by-side diff row; a side the row type doesn't have is `null`. */
interface HighlightCardDiffRow {
    type: 'context' | 'add' | 'remove' | 'change';
    oldLineNumber: number | null;
    oldContent: string | null;
    newLineNumber: number | null;
    newContent: string | null;
}
/**
 * The controls a `HighlightCarousel` shows:
 * - `'overlay'` — a counter and two round arrows over the top-right corner of the image.
 * - `'dots-below'` — a row of dots centred below the card, off the image; the
 *   current slide's dot stretches into a pill, and each dot jumps to its slide.
 */
type HighlightCarouselNavigation = 'overlay' | 'dots-below';

/**
 * Palette colour key for the panel's background tint (`detailPanelSx`).
 * `'grey'` is the one key with no `.main`/`.mainChannel` shape (it isn't a
 * standard MUI `PaletteColor`), so it maps to a fixed grey channel instead
 * of the templated `--mui-palette-<key>-mainChannel` the other six share.
 */
type DetailPanelColorKey = 'primary' | 'secondary' | 'info' | 'success' | 'warning' | 'error' | 'grey';
/** One high-impact stat block shown above the panel's long description. */
interface DetailPanelMetric {
    /** Large headline value, e.g. `'20+'`. */
    value: string;
    label: string;
    sublabel?: string;
    /** Iconify icon name, rendered via `GiselleIcon`. */
    icon?: string;
}
/**
 * One technology/tool entry for the panel's tech chip list. The consumer
 * owns icon resolution entirely: no app-specific lookup map or asset
 * directory is involved. `icon` is an Iconify icon name, rendered via
 * `GiselleIcon`.
 */
interface DetailPanelTechnology {
    name: string;
    icon: string;
}
/**
 * One step of a stepped long description (`DetailPanelItem.longDescription` as an array). With
 * `highlightStepper` on, each step is one step of the vertical stepper in the left column.
 */
interface DetailPanelStep {
    /** The step's title: the button that opens it. */
    title: string;
    /** The step's text, shown while it is open. A string renders as inline markdown (`InlineMarkdown`). */
    content: ReactNode;
    /**
     * Index into `highlightCards` of the card this step shows in the carousel. Left out, the step keeps whichever
     * card is showing.
     */
    card?: number;
}
/** The item shape `DetailPanel` renders. */
interface DetailPanelItem {
    id: string;
    /** Iconify icon name, rendered via `GiselleIcon`. */
    icon: string;
    title: string;
    description: string;
    /**
     * Prose shown in the panel; a string renders as inline markdown (`InlineMarkdown`). Falls back to `description`.
     * An array of `DetailPanelStep`s is the same prose in parts: with `highlightStepper` on each part is a step of
     * the stepper, otherwise the parts' contents render one after another with their titles left out.
     */
    longDescription?: ReactNode | readonly DetailPanelStep[];
    technologies?: readonly DetailPanelTechnology[];
    highlightCards?: readonly HighlightCard[];
    /** 1–3 high-impact stat blocks shown above the long description. */
    metrics?: readonly DetailPanelMetric[];
}

/** What a {@link FeatureFlowCardLinkRenderer} is called with. */
interface FeatureFlowCardLinkProps {
    /** The card's own `href`, or `'#'` when it uses the `javascript:` scheme or can't be parsed. */
    href: string;
    /** The link's visible content. */
    children: ReactNode;
    /** The card being linked. */
    card: HighlightCard;
}
/** Renders a card's link with the consumer's own link component (e.g. a router link). */
type FeatureFlowCardLinkRenderer = (link: FeatureFlowCardLinkProps) => ReactNode;
/** Renders an optional per-card adornment (an icon or badge) before the card's name. */
type FeatureFlowCardAdornmentRenderer = (card: HighlightCard) => ReactNode;

/**
 * Where the column sticks, as a CSS `top`: a single value, or one per breakpoint.
 * The column is only sticky from `md`, so a single value applies from `md` up.
 */
type StickyImageColumnStickyTop = number | string | Partial<Record<Breakpoint, number | string>>;

/** One high-impact stat block shown above an item's long description. */
type FeatureFlowMetric = DetailPanelMetric;
/**
 * One technology/tool entry for an item's tech chip list.
 * The consumer owns icon resolution entirely: no app-specific lookup map or
 * asset directory is involved. `icon` is an Iconify icon name, rendered via
 * `GiselleIcon`.
 */
type FeatureFlowTechnology = DetailPanelTechnology;
/**
 * One slide in an item's highlight-card carousel. Deliberately generic
 * (`title`/`description`, not e.g. `headline`/`detail`) — this shape is
 * reused for any kind of documentation content, not just marketing
 * highlights (see #200): a skill-flow's individual skills, for instance,
 * are exactly a list of these.
 */
type FeatureFlowHighlightCard = HighlightCard;
/** A highlight card's provenance (`FeatureFlowHighlightCard['provenance']`). */
type FeatureFlowCardProvenance = HighlightCardProvenance;
/** Where a highlight card's subject came from: original, upstream, modified or inherited. */
type FeatureFlowCardProvenanceStatus = HighlightCardProvenanceStatus;
/** One changed file in a `'modified'` card's provenance diffs. */
type FeatureFlowCardDiffFile = HighlightCardDiffFile;
/** One side-by-side row of a `FeatureFlowCardDiffFile`. */
type FeatureFlowCardDiffRow = HighlightCardDiffRow;
/** A single feature/expertise item rendered in the description column. */
interface FeatureFlowItem {
    /**
     * Identifies the item. The flow keeps its selected, previewed and expanded rows by `id`, so it must be
     * unique and stay the same for the same item whenever `items` changes (for example when it is filtered).
     */
    id: string;
    /** Iconify icon name, rendered via `GiselleIcon`. */
    icon: string;
    title: string;
    description: string;
    /**
     * One sentence about the flow as a whole: what it is, who it is for and what its skills achieve (about 110
     * characters). Optional; an item without one draws nothing for it. The engine room panel draws it above the belt
     * unless a running skill's outcome line replaces it (under the scene where it does not fit there), and adds it to the text for assistive
     * technology after `description`.
     */
    summary?: string;
    subtitle?: string;
    /** Per-item image sequence shown in the sticky image column on hover. */
    imgUrl?: readonly string[];
    /**
     * Prose shown in the expanded detail panel; a string renders as inline markdown (`InlineMarkdown`). Falls back to
     * `description`. An array of `DetailPanelStep`s is the same prose in parts, shown as the steps of a vertical
     * stepper when `highlightStepper` is on (see `DetailPanelItem.longDescription`).
     */
    longDescription?: ReactNode | readonly DetailPanelStep[];
    technologies?: readonly FeatureFlowTechnology[];
    highlightCards?: readonly FeatureFlowHighlightCard[];
    /** 1–3 high-impact stat blocks shown above the long description. */
    metrics?: readonly FeatureFlowMetric[];
    /** `true` when the highlight cards run as a fixed sequence a panel can number; omit for a set to pick from. */
    ordered?: boolean;
}
/** The sticky image column's source(s). */
interface FeatureFlowImage {
    src: string;
    alt: string;
    sx?: SxProps<Theme>;
    /**
     * Where the image column sticks (default 80px from md). Raise it by the same
     * amount when `sx` raises the card with a negative `top`, so the stuck image
     * still clears a sticky header.
     */
    stickyTop?: StickyImageColumnStickyTop;
    /** Fallback hover-stack image sequence, used when an item has no `imgUrl`. */
    stackSources?: readonly string[];
    /**
     * Two image sources swapped based on page scroll direction.
     * Index 0 = scrolling down, index 1 = scrolling up. Takes priority over
     * `stackSources` while the page is actively scrolling.
     */
    scrollImages?: readonly [string, string];
}
type FeatureFlowGridSize = Readonly<{
    xs?: number;
    md?: number;
    lg?: number;
}>;
/**
 * Palette colour key for the expanded detail panel's background tint —
 * same vocabulary as `HeroSectionProps['color']`, plus `'grey'` for a
 * neutral tint that matches a page's own background instead of a brand
 * colour. Owned by `DetailPanel` now (`detail-panel/types.ts`); aliased
 * here so this remains a non-breaking surface.
 */
type FeatureFlowDetailColorKey = DetailPanelColorKey;
/**
 * `FeatureFlow` props: the rows, right column, detail panel and sub-nav,
 * without any section-level chrome. Rest props and `sx` go to its root
 * `<div>`.
 */
interface FeatureFlowProps extends Omit<BoxProps, 'children'> {
    caption?: string;
    /**
     * Heading rendered above the rows. Omit it when something else already
     * heads the flow (e.g. a `PageSubsectionIntro`) — no heading renders then.
     */
    title?: string;
    /** Gradient-accent word appended after `title`, rendered on its own span. */
    txtGradient?: string;
    description?: ReactNode;
    items: readonly FeatureFlowItem[];
    /**
     * The built-in sticky image column's source(s). Optional once
     * `renderRightPanel` replaces that column; its sources (with each item's
     * `imgUrl`) are still preloaded when passed. With neither, the column only
     * shows the items' own `imgUrl`s.
     */
    image?: FeatureFlowImage;
    /** Which side the description column renders on. @default 'left' */
    layoutDirection?: 'left' | 'right';
    /** @default { xs: 0, md: 8 } */
    columnSpacing?: Readonly<{
        xs?: number;
        md?: number;
    }>;
    /** @default derived from `layoutDirection` */
    descriptionGridSize?: FeatureFlowGridSize;
    /** @default derived from `layoutDirection` */
    imageGridSize?: FeatureFlowGridSize;
    /**
     * Overrides what renders in the image column: called with the currently
     * previewed item (hover, focus, or last-selected) and whether that
     * item's own detail panel is expanded. Defaults to the built-in
     * `StickyImageColumn` (driven by `image`) when omitted — for
     * example, a skills-documentation consumer could render a heading and
     * short description here instead of an image, swapping to a fuller
     * carousel-style view once expanded.
     */
    renderRightPanel?: FeatureFlowRenderRightPanel;
    /**
     * Overrides what renders in the expanded detail panel's right column:
     * called with the currently expanded item. Defaults to the built-in
     * `HighlightCarousel` (gated on `item.highlightCards` being non-empty)
     * when omitted — e.g. a documentation consumer could render an
     * `Accordion` per highlight card instead of a one-at-a-time carousel.
     * Always called when provided, regardless of `item.highlightCards` — the
     * consumer decides what "no data" looks like, same as `renderRightPanel`.
     */
    renderHighlightPanel?: (item: DetailPanelItem) => ReactNode;
    /**
     * Which controls the expanded detail panel's built-in `HighlightCarousel`
     * shows: a counter and arrows over the image's top-right corner
     * (`'overlay'`), or a row of dots centred below the card (`'dots-below'`).
     * No effect with `renderHighlightPanel`, or when `expandable` is `false`.
     * @default 'overlay'
     */
    highlightNavigation?: HighlightCarouselNavigation;
    /**
     * Shows an item's stepped `longDescription` (an array of `DetailPanelStep`s) as a vertical stepper in the expanded
     * detail panel's left column, in place of the prose, after the metric cards. Picking a step shows
     * the card it names, and the carousel's arrows or dots open the matching step. Below `md` the carousel column is
     * hidden and the open step shows its card under its text. Items whose `longDescription` is not an array render as
     * before. No effect with `renderHighlightPanel`, or when `expandable` is `false`.
     * @default false
     */
    highlightStepper?: boolean;
    /**
     * How the items render in the description column: `'row'` (full-width rows
     * with icon, title and description) or `'tile'` (compact tiles in a
     * two-column grid, each with a tinted icon square and its title only; the
     * right panel shows the previewed item's description). Widen the column
     * with `descriptionGridSize` for tiles.
     * @default 'row'
     */
    rowVariant?: ExpandableRowVariant;
    /**
     * Whether clicking a row expands a detail panel below the flow. Set it to
     * `false` for selection only: clicking or tapping a row, or pressing Enter or
     * Space on it, selects it, and the selection holds until another row is
     * selected. Hovering or focusing a row only highlights it: the right panel
     * always shows the selected row. Nothing expands: no detail panel, no
     * loading bar, no scroll to a panel, and no floating sub-nav (it moves
     * between detail panels, and there are none). The rows are a `tablist`
     * (named by `tabsLabel`) of `tab`s with `aria-selected`, never
     * `aria-expanded`, with manual activation: one Tab stop, arrow keys, Home
     * and End move between them; the right panel is the `tabpanel`, named by the
     * selected row. Every row can be selected, whether or not it has expansion
     * data. `renderRightPanel` always gets `isExpanded: false`, and
     * the right panels leave out their default select-to-expand hint, which
     * would promise an expansion. `renderHighlightPanel`, `detailPanelColor`
     * and `itemDetailSx` have no effect then.
     * @default true
     */
    expandable?: boolean;
    /**
     * The rows' accessible name as a tab list, when `expandable` is `false` (for
     * example the heading of the subsection the flow sits in). Without it, `title`
     * names them, if there is one.
     */
    tabsLabel?: string;
    /**
     * Palette colour the expanded detail panel's background/border-top are
     * tinted with (`detailPanelSx`) — the same `channelAlpha(mainChannel, …)`
     * technique `HeroSectionProps['color']` uses, so it looks correct in both
     * light and dark mode with no hardcoded hex values. Pass `'grey'` for a
     * neutral tint that reads as part of the page rather than the brand
     * colour — useful when a consumer's own detail-panel content (e.g. an
     * `Accordion` via `renderHighlightPanel`) needs a plain backdrop to show
     * its own hover/expanded state against.
     * @default 'primary'
     */
    detailPanelColor?: FeatureFlowDetailColorKey;
    /**
     * `sx` merged onto the expanded detail panel's own root (after
     * `detailPanelSx`, so it can override anything `detailPanelColor` sets,
     * or any other built-in style) — distinct from this component's own root
     * `sx`, which targets the root element (`FeatureFlowSection`'s outer
     * `<section>`, or `FeatureFlow`'s root `<div>`), not the detail panel
     * specifically.
     */
    itemDetailSx?: SxProps<Theme>;
}
/**
 * Renders the right column: called with the currently previewed item (hover,
 * focus, or last-selected) and whether that item's own detail panel is
 * expanded.
 */
type FeatureFlowRenderRightPanel = (activeItem: FeatureFlowItem, isActiveExpanded: boolean) => ReactNode;
/** The part of a `FeatureFlowItem` a right panel reads; `renderRightPanel`'s `activeItem` fits it as is. */
type FeatureFlowPanelItem = Pick<FeatureFlowItem, 'title' | 'description' | 'summary' | 'highlightCards' | 'ordered'>;
/** The one props contract every right panel for `renderRightPanel` takes, so any panel can stand in for another. */
interface FeatureFlowPanelProps extends Omit<BoxProps, 'children' | 'title'> {
    /** The stage to show: its title, description, summary, highlight cards and whether they run in order. */
    item: FeatureFlowPanelItem;
    /** Whether the stage's detail panel is open. Switches the hint line. */
    isExpanded: boolean;
    /** Renders the link for each card that has an `href`. @default an anchor to the card's `href` */
    renderLink?: FeatureFlowCardLinkRenderer;
    /**
     * Renders something before each card's name.
     * @default a `ProvenanceIcon` for a card with `provenance` in the stage and constellation panels;
     * the puppet theatre and engine room panels show nothing until a renderer is given
     */
    renderAdornment?: FeatureFlowCardAdornmentRenderer;
    /**
     * The hint line while the stage is not expanded. `null` shows no hint. A hint
     * given here shows in any flow; the default is left out of a flow with
     * `expandable={false}`, where selecting a stage opens nothing.
     * @default 'Select this stage to browse each skill in more depth.'
     */
    collapsedHint?: ReactNode;
    /**
     * The hint line once the stage is expanded. `null` shows no hint.
     * @default 'Browse each skill in more depth below.'
     */
    expandedHint?: ReactNode;
    /** Rendered tag for the title heading. Its visual size is the panel's own. @default 'h3' */
    titleComponent?: SectionTitleHeadingLevel;
    /** MUI sx prop: forwarded to the root element. */
    sx?: SxProps<Theme>;
}
/**
 * `FeatureFlowSection` props: every `FeatureFlow` prop plus the section-level
 * `decoration`. Rest props and `sx` go to the outer `<section>`.
 */
interface FeatureFlowSectionProps extends FeatureFlowProps {
    /**
     * Renders the standard `PageSection` decorative frame (corner marks,
     * border lines) around the whole section.
     * @default true
     */
    decoration?: boolean;
}

/**
 * `FeatureFlowSection` — a scrollable list of expandable feature items paired
 * with a sticky image column that reacts to hover and scroll direction.
 * Clicking an item with expansion data (metrics, technologies, highlight
 * cards, or a long description) opens a detail panel below the grid; a
 * floating sub-nav appears once any item is expanded and tracks which one
 * is active.
 *
 * A thin `PageSection` around the same content `FeatureFlow` renders — use
 * `FeatureFlow` directly to place the flow inside a section of your own (e.g.
 * a `PageSubsection`). `image` is optional once `renderRightPanel` is given.
 * `expandable={false}` makes it selection only: a click selects a row and
 * nothing expands (no detail panel, loading bar or sub-nav).
 *
 * @example
 * ```tsx
 * <FeatureFlowSection
 *   title="What I work on"
 *   items={[
 *     {
 *       id: 'design-systems',
 *       icon: 'solar:widget-bold-duotone',
 *       title: 'Design systems',
 *       description: 'Consistent, accessible UI at scale.',
 *       technologies: [{ name: 'React', icon: 'logos:react' }],
 *       metrics: [{ value: '20+', label: 'Components shipped' }],
 *     },
 *   ]}
 *   image={{ src: '/images/design-systems.png', alt: 'Design systems preview' }}
 * />
 * ```
 *
 * **Quality status (18 Sep 2026):** DoD 19/27 · Best practices 10/13
 */
declare const FeatureFlowSection: React__default.ForwardRefExoticComponent<Omit<FeatureFlowSectionProps, "ref"> & React__default.RefAttributes<HTMLElement>>;

/**
 * `FeatureFlow` — `FeatureFlowSection`'s content without the section: the
 * expandable rows and right panel in one content-width container, with the
 * loading bar, expanded detail panel and floating sub-nav below it at full
 * width. It renders no `<section>`, no decorative frame, no vertical padding,
 * and no heading unless `title` is passed — so it can sit in a
 * `PageSubsection`'s full-width slot under that subsection's own intro.
 *
 * `image` is optional once `renderRightPanel` replaces the image column.
 *
 * `expandable={false}` runs it as selection only: a click selects a row (and the
 * selection holds), and nothing expands below, so there is no detail panel,
 * loading bar or floating sub-nav.
 *
 * @example
 * ```tsx
 * <PageSubsection intro={<PageSubsectionIntro title="Skills" leadText="…" />}>
 *   <FeatureFlow
 *     items={stages}
 *     renderRightPanel={(item, isExpanded) => <StagePanel item={item} isExpanded={isExpanded} />}
 *     renderHighlightPanel={(item) => <CardList item={item} />}
 *   />
 * </PageSubsection>
 * ```
 *
 * **Quality status (28 Sep 2026):** not yet audited
 */
declare const FeatureFlow: React__default.ForwardRefExoticComponent<Omit<FeatureFlowProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/**
 * `FeatureFlowStagePanel` is a ready-made right panel for a feature flow's
 * `renderRightPanel`: the active stage's title and description, its highlight
 * cards as a list (name and one-line description), and a hint line that
 * changes once the stage is expanded.
 *
 * - **Card links:** a card with an `href` renders its name through
 *   `renderLink` (an anchor by default), so a consumer can route through
 *   its framework's own link component. A `javascript:` href reaches the
 *   renderer as `'#'`. A card without an `href` renders its name as plain
 *   text that still takes keyboard focus, so Tab reaches every card.
 * - **Adornments:** `renderAdornment` renders something before each card's
 *   name, such as an icon or badge. Omitted, a card with `provenance` shows
 *   a `ProvenanceIcon` and any other card shows nothing extra.
 * - **Hints:** `collapsedHint` / `expandedHint`, switched by `isExpanded`. `null` shows no
 *   hint. In a flow with `expandable={false}` the default `collapsedHint` is left out.
 * - **Layout:** sticky from `md`, where the rows and this panel sit side by side.
 *
 * @example
 * ```tsx
 * <FeatureFlowSection
 *   items={items}
 *   renderRightPanel={(item, isExpanded) => (
 *     <FeatureFlowStagePanel item={item} isExpanded={isExpanded} />
 *   )}
 * />
 * ```
 *
 * **Quality status (28 Sep 2026):** DoD 23/27 · Best practices not audited
 */
declare const FeatureFlowStagePanel: React__default.ForwardRefExoticComponent<Omit<FeatureFlowPanelProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/** Default hint while the stage's detail panel is closed. */
declare const FEATURE_FLOW_STAGE_PANEL_COLLAPSED_HINT = "Select this stage to browse each skill in more depth.";
/** Default hint once the stage's detail panel is open below the rows. */
declare const FEATURE_FLOW_STAGE_PANEL_EXPANDED_HINT = "Browse each skill in more depth below.";

/** The part of a `FeatureFlowItem` the stage panel reads: every right panel's `FeatureFlowPanelItem`. */
type FeatureFlowStagePanelItem = FeatureFlowPanelItem;
/**
 * Props for `<FeatureFlowStagePanel>`: the shared `FeatureFlowPanelProps`.
 * Its title's visual size stays `h3` whatever `titleComponent` is.
 */
type FeatureFlowStagePanelProps = FeatureFlowPanelProps;

/**
 * `FeatureFlowConstellationPanel` is a right panel for a feature flow's
 * `renderRightPanel`, taking the shared `FeatureFlowPanelProps`. The
 * active stage is a constellation in a layered space scene cut from paper,
 * and an astronaut, the agent, reaches for each skill.
 *
 * - **Scene:** far stars, nebula bands, a ringed planet and a moon, drifting
 *   debris and a planet's surface behind the constellation, and rocks in
 *   front of it, as `ParallaxScene` layers: they move with a mouse pointer,
 *   the page scroll and a slow drift at rest. The constellation and its
 *   text stay still, so hover targets never move (the astronaut only floats
 *   a little).
 * - **Stars:** each highlight card is a paper star, placed by a layout
 *   seeded from the stage's title (the same stage always gets the same
 *   constellation), clear of the text and the astronaut.
 * - **Labels and the agent:** hovering or focusing a star shows its
 *   `SkillLabel` (slash name after its adornment, `whenToUse` in full,
 *   invocation line), and the astronaut's tether reaches out to it. The
 *   adornment is `renderAdornment`'s, or by default a `ProvenanceIcon` for a
 *   card with `provenance`. The label sits beside the star's link, not
 *   inside it, and its adornment isn't `aria-hidden`, so an interactive
 *   adornment is reachable: Tab goes from the star to it. While focus is
 *   inside a label, the pointer can't close it. Escape closes the label and
 *   the tether, and hands focus inside the label back to the star; otherwise
 *   it moves neither focus nor the pointer.
 * - **Order:** an `ordered` stage lists its stars in an `<ol>`, joins them
 *   by one line in card order and shows `SequenceMarkers` (step numbers and
 *   arrows); any other stage is a `<ul>` whose lines branch as a tree, with
 *   no numbers, arrows or sequence.
 * - **Links:** a star whose card has an `href` is that link, rendered through
 *   `renderLink` (an anchor by default); a `javascript:` href becomes `'#'`.
 *   A star without one is still focusable, for its label.
 * - **Motion:** a stage switch fades the old constellation out, then brings
 *   the new stars in one after another and draws an ordered stage's line
 *   through them. The astronaut floats slowly; its tether stays still, so
 *   its end never leaves the star it points at. With reduced motion
 *   (framer-motion's `MotionConfig` setting, which defaults to the user's
 *   preference), the layers, the astronaut and the stars hold still and
 *   only fades remain.
 * - **Colour:** every colour is a role set from the active theme's palette.
 *
 * Uses `m.*`, so a `LazyMotion` ancestor must provide the features.
 */
declare const FeatureFlowConstellationPanel: React__default.ForwardRefExoticComponent<Omit<FeatureFlowPanelProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/** The part of a `FeatureFlowItem` the constellation panel reads: every right panel's `FeatureFlowPanelItem`. */
type FeatureFlowConstellationPanelItem = FeatureFlowPanelItem;
/**
 * Props for `<FeatureFlowConstellationPanel>`: the shared
 * `FeatureFlowPanelProps`, so it can stand in for any other right panel.
 */
type FeatureFlowConstellationPanelProps = FeatureFlowPanelProps;

/** A theme palette colour by name, such as `'primary.main'` or `'common.white'`. */
type PaletteToken = string;

/** What a skill's run leaves on the belt. */
type OutcomePackageKind = 'question' | 'doc' | 'ticket' | 'code' | 'diff' | 'pr';

/** How the decoration shows under the belt, all of it in the scene's units (the scene is 1000 wide). */
interface EngineRoomDecorationFade {
    /** How blurred the decoration is away from the active cog. @default 14 */
    blur: number;
    /** How visible it is away from the active cog, from 0 to 1. @default 0.1 */
    rest: number;
    /** How visible, and sharp, it is at the centre of the spotlight round the active cog, from 0 to 1. @default 0.5 */
    spot: number;
    /** How far the spotlight reaches: it fades from its centre into the blurred decoration at this distance. @default 120 */
    radius: number;
}

/** A shade of a palette colour. */
type GradientShade = 'light' | 'main' | 'dark';

/** The part of a `FeatureFlowItem` the engine room panel reads: every right panel's `FeatureFlowPanelItem`. */
type FeatureFlowEngineRoomPanelItem = FeatureFlowPanelItem;
/** What can run a skill: the pointer resting on its cog, focus reaching it, or a click, tap, Enter or Space. */
type EngineRoomTrigger = 'hover' | 'focus' | 'click';
/** When a skill runs: the same shape every panel's `interaction` option has. */
interface EngineRoomInteraction {
    /**
     * What selects and runs a skill. `'click'` is a click or tap on a cog, and Enter or
     * Space on its control; `'hover'` and `'focus'` also run a skill on hover or focus.
     * Without them, hover and focus only highlight. @default ['click']
     */
    triggers: readonly EngineRoomTrigger[];
}
/**
 * The feel of the motion. Every number has a default (`ENGINE_ROOM_DEFAULT_TUNING`) and a test pins the
 * defaults, so a change to one is made on purpose. Times are in seconds unless a name says `Ms`.
 */
interface EngineRoomTuning {
    /** How fast the flow cog's rim moves once it is at full speed, and so the belt, in units per second. */
    runSpeed: number;
    /** How a skill cog eases in to the flow cog and back out: the time constant of the glide. */
    glideTau: number;
    /** How the flow cog eases up to speed once a skill cog has meshed. */
    spinUpTau: number;
    /** How the flow cog coasts to a stop after the skill lets go. */
    spinDownTau: number;
    /** How a skill cog that has let go winds down. */
    coastTau: number;
    /** How far along its glide a skill cog counts as meshed, and starts driving the flow cog (from 0 to 1). */
    engageAt: number;
    /** How far along its glide a skill cog has turned to line its teeth up with the flow cog's gaps (from 0 to 1). */
    alignBy: number;
    /** How long a cog stays active after the pointer leaves it, so the pointer cannot flicker it on and off. */
    graceMs: number;
    /**
     * How long the new stage takes to fade in when the stage changes, in milliseconds: the scene's own backdrop is laid
     * over it and fades away. `0` switches at once. It stays under reduced motion, where only fades remain.
     */
    stageFadeMs: number;
}
/** Where the active skill's name and blurb show: in the flow cog's hole, or in a line under the scene. */
type EngineRoomCaptionPlacement = 'inside' | 'bottom';
/**
 * Where the line about what a run produces sits above the belt: centred in the room the packages leave above them,
 * or `geometry.outcomeTop` down from the top of the scene.
 */
type EngineRoomOutcomePlacement = 'center' | 'top';
/**
 * Which cogs show their number: only an `ordered` stage's (the panel contract: only a sequence
 * is numbered), every stage's, or none.
 */
type EngineRoomNumbers = 'ordered' | 'always' | 'never';
/** What one skill's run leaves on the belt. */
interface EngineRoomOutcome {
    /** The package on the belt. @default the kind for the skill's place: the six kinds in turn */
    kind?: OutcomePackageKind;
    /**
     * A line above the belt saying what the run produces, on a pill, while this skill runs. Without one no pill is
     * drawn, and nothing is written while no skill runs.
     */
    text?: string;
}
/**
 * The scene's backdrop in place of its fade: a gradient through shades of the scene colour only (owner, 5 Oct 2026),
 * from the top left to the bottom right, from the theme. A gradient is never two colours.
 */
interface EngineRoomBackdrop {
    /** The scene colour's shades it runs through, spread evenly. @default ENGINE_ROOM_BACKDROP_FALLBACK_SHADES (light, main, dark) */
    shades?: readonly GradientShade[];
}
/**
 * Every size and spacing that shapes the scene's look (owner, 7 Oct 2026), each with a default
 * (`ENGINE_ROOM_DEFAULT_GEOMETRY`, the values the panel has always drawn with). Lengths are in the scene's units
 * (the scene is 1000 wide by default) unless they say px. A value that is not a finite number keeps its default, and
 * a value that cannot fit is clamped to the nearest that does: each field says how.
 */
interface EngineRoomGeometry {
    /**
     * How wide the scene is at least, in units, centred on the flow cog, so the belt runs off both sides of the cogs.
     * Clamped to at least the ring's own width with the smallest flow cog. @default 1000
     */
    sceneWidth: number;
    /**
     * How far the scene reaches above the belt's top edge, in units: the line above the belt sits in it and the packages
     * ride at its foot. Clamped to at least a package's height at its standard size and its lift, and to at most what
     * leaves the ring room in `sceneHeight` with the smallest flow cog; past that, `flowRadius` is cut back to fit (the
     * lower bound wins when `sceneHeight` is too short for both). @default 216
     */
    headroom: number;
    /** The flow cog's hole when the skill's text is written in it, as a share of its pitch radius. Clamped to 0.1 to 0.9. @default 0.8 */
    flowHole: number;
    /**
     * How far inside the hole's edge the text in the flow cog stays, in units of the reference flow cog (it scales with
     * the flow cog). Clamped to 0 to half the hole's radius at the reference flow cog, for the `flowHole` asked for.
     * @default 8
     */
    holeInset: number;
    /** How far apart packages are on the belt, start to start, in belt pitches. Clamped to at least 1. @default 4.2 */
    packageSpacing: number;
    /**
     * The least distance between two packages, start to start, in package widths. Clamped to at least 1, so packages
     * never overlap. @default 2.5
     */
    packageSpacingWidths: number;
    /** How far outside the belt's left end a package joins, in units past its own width. Clamped to at least 0, so it never shows up inside the scene. @default 12 */
    packageEntryGap: number;
    /** How far past the belt's right end a package goes before it is dropped, in units past its own width. Clamped to at least 0. @default 24 */
    packageExitGap: number;
    /** How far a package rides above the belt's top edge, in units. Clamped to at least 0. @default 2 */
    packageLift: number;
    /** How much wider than its cog a skill's hover lane is, on each side, in units. Clamped to at least 0. @default 12 */
    laneMargin: number;
    /**
     * The share of the distance between two meshed cogs' centres a hover lane may use. Clamped to 0 to 0.5, so
     * neighbours' lanes never meet. @default 0.47
     */
    laneShare: number;
    /**
     * The strength of the veil behind the line above the belt, from 0 to 1. Clamped to 0 to 1; its colour is picked for
     * AA contrast at this strength. @default 0.16
     */
    veilOpacity: number;
    /** The strength of the veil behind the name under a hovered or focused cog, from 0 to 1. Clamped to 0 to 1. @default 0.85 */
    labelVeilOpacity: number;
    /** The gap between a cog's teeth and the name under it, in units. Clamped to at least 0. @default 10 */
    labelGap: number;
    /** The padding left and right of the name under a cog, in units. Clamped to at least 0. @default 12 */
    labelPadX: number;
    /** The padding above and below the name under a cog, in units. Clamped to at least 0. @default 7 */
    labelPadY: number;
    /** How much of a cog's hole its number may fill, across and up, as a share of the hole's diameter. Clamped to 0.1 to 1. @default 0.75 */
    numberHoleFill: number;
    /**
     * How far from the top of the scene the line above the belt sits, as a share of the scene's height, when
     * `outcomePlacement` is `'top'`. Clamped to 0 to 0.5. @default 0.06
     */
    outcomeTop: number;
    /** How wide the line above the belt may be, as a share of the scene's width. Clamped to 0.1 to 1. @default 0.8 */
    outcomeMaxWidth: number;
    /** The least height of the room for the line above the belt, in px. Clamped to at least 0. @default 40 */
    outcomeMinHeight: number;
    /** The least height of the caption under the scene, in px, so the card does not change size. Clamped to at least 0. @default 84 */
    captionMinHeight: number;
}
/**
 * Every text size in the scene (owner, 7 Oct 2026), each with a default (`ENGINE_ROOM_DEFAULT_TEXT`). Sizes in the
 * flow cog are in units of the reference flow cog (radius 182) and scale with the flow cog; a line's spacing and the
 * gaps round it grow with its size. A value that is not a finite number keeps its default. No text is ever drawn
 * below the theme's readable size (see `ENGINE_ROOM_READABLE_TEXT`), whatever is set here, and a size too big to fit
 * is clamped, as each field says.
 */
interface EngineRoomTextSizes {
    /**
     * The flow's title while no skill runs, centred in the flow cog, in reference units. Clamped to 1 to the most that
     * leaves a line of six characters at the hole's centre. @default 34
     */
    title: number;
    /** The flow's title at the top of the flow cog while a skill runs, in reference units. Clamped as `title`. @default 20 */
    runningTitle: number;
    /** The word FLOW under the title while no skill runs, in reference units. Clamped as `title`. @default 13 */
    word: number;
    /** The word FLOW while a skill runs, in reference units. Clamped as `title`. @default 11 */
    runningWord: number;
    /** The active skill's slash name in the flow cog, in reference units. Clamped as `title`, for the monospace face. @default 17 */
    name: number;
    /**
     * The active skill's blurb in the flow cog, and its tagline in the blurb's place, in reference units. Clamped as
     * `title`; it gets only the lines the hole has room for. @default 16
     */
    blurb: number;
    /** The name under a hovered or focused cog, in the scene's units. Clamped to at least 1. @default 24 */
    cogLabel: number;
    /**
     * The cogs' numbers, as a multiple of the ring's own size for them (which follows the skill cogs' size). Clamped to
     * 0.1 at least, and to no bigger than fits a cog's hole (`geometry.numberHoleFill`). @default 1
     */
    numberScale: number;
    /**
     * The line above the belt, as a multiple of the theme's `body1` size. Clamped so it is never under the theme's
     * `caption` size. @default 1
     */
    outcomeScale: number;
}
/** The palette colour of a scene's backdrop. */
type EngineRoomColor = PaletteColorKey;
/** A colour on the scene: one palette token, used as it is, or a list the scene picks from for contrast with the backdrop. */
type EngineRoomColorChoice = PaletteToken | readonly PaletteToken[];
/** The engine room's own options, on top of the shared `FeatureFlowPanelProps`. */
interface EngineRoomOptions {
    /** When a skill runs. */
    interaction?: EngineRoomInteraction;
    /**
     * The skills group's accessible name. For an `ordered` stage the default says the order is a suggestion; nothing
     * visible does. @default `Skills in <the stage's title>`, and `Skills in <the stage's title>, in suggested order` for an ordered stage
     */
    skillsLabel?: string;
    /**
     * The skills group's description (`aria-describedby`), for assistive technology only: how to run a skill from the
     * keyboard. The visible hint under the scene is for the pointer.
     * @default 'Press Enter or Space to select a skill. Its details follow the list.'
     */
    skillsHint?: string;
    /** Before a linked skill's slash name in the link to its page, under the scene. @default 'Open' */
    openLinkPrefix?: string;
    /** The feel of the motion. Anything left out keeps its default. */
    tuning?: Partial<EngineRoomTuning>;
    /** Where the active skill's name and blurb show. @default 'inside' */
    captionPlacement?: EngineRoomCaptionPlacement;
    /**
     * Where the line about what a run produces sits above the belt: centred in the room the packages leave above them,
     * or, with `'top'`, `geometry.outcomeTop` down from the top of the scene. @default 'center'
     */
    outcomePlacement?: EngineRoomOutcomePlacement;
    /**
     * Which cogs show their number: every cog, only those of an `ordered` stage, or none. The numbers are drawn in the
     * hidden scene, so they never tell assistive technology there is a sequence: an unordered stage stays a plain list.
     * @default 'always'
     */
    numbers?: EngineRoomNumbers;
    /** What each skill's run leaves on the belt, by the skill's `title`. A skill left out gets the default package and no line. */
    outcomes?: Readonly<Record<string, EngineRoomOutcome>>;
    /**
     * The selected skill, by its card's `title`, for a consumer that keeps the selection itself (for example a list of the
     * skills beside the panel). When it changes, that skill runs as if its cog were clicked. `null`, or a title not in the
     * stage, selects none. Left out, the panel keeps its own selection.
     */
    selectedSkill?: string | null;
    /** Called with a skill's card `title` when a cog or a skill's control is chosen, whether the selection is the panel's own or not. */
    onSelectedSkillChange?: (skill: string) => void;
    /**
     * The scene's colour: the backdrop fades from its main shade to its dark one in the light scheme, and is a deep tint
     * of it over the background in the dark one. Every colour on it (the text, the numbers, the slash name, the border,
     * the cogs) is picked per scheme for WCAG contrast with it, over a scrim that keeps the text readable over the
     * decoration. @default ENGINE_ROOM_DEFAULT_COLOR ('primary')
     */
    sceneColor?: EngineRoomColor;
    /**
     * A gradient through shades of the scene colour, top left to bottom right, in place of the fade: never another
     * colour. The colours on it are picked for contrast with it, as on the fade.
     */
    backdrop?: EngineRoomBackdrop;
    /**
     * The text's colour (the flow title, the blurb, the word FLOW, the caption, the idle hint), the cogs' numbers, and the
     * slash name in the light scheme: a palette token, or a list the scene picks from per colour scheme, the first that
     * reaches 4.5:1 against every point of the backdrop and over the decoration, with the weakest scrim that lets one.
     * One token is used as it is. @default ENGINE_ROOM_TEXT_CANDIDATES (white, then black)
     */
    textColor?: EngineRoomColorChoice;
    /**
     * The keyboard focus ring's colour. Where it does not reach 3:1 against the backdrop, white or black, whichever
     * does, is drawn in its place. Its width is the theme's focus ring's. @default ENGINE_ROOM_FOCUS_COLOR (`primary.main`, the theme's ring)
     */
    focusColor?: PaletteToken;
    /**
     * The resting cogs' colour (the skill cogs not meshed, the flow cog and the gear cluster): a palette token, or a list
     * the scene picks from, per colour scheme, the first that reaches 3:1 against every point of the backdrop at
     * `restCogOpacity`, and the closest when none does. One token is used as it is, so check its contrast.
     * @default ENGINE_ROOM_COG_CANDIDATES (white, then black)
     */
    cogColor?: EngineRoomColorChoice;
    /**
     * The meshed skill cog's colour, picked the same way at full opacity.
     * @default ENGINE_ROOM_ACTIVE_COG_CANDIDATES (`warning.light`, then white, then black)
     */
    activeCogColor?: EngineRoomColorChoice;
    /**
     * From 0 to 1, the opacity of every skill cog's body but the meshed one's, so the meshed cog stands out at full
     * strength: the dimmed state. The flow cog is never faded, and the numbers and the focus ring keep theirs. @default ENGINE_ROOM_REST_COG_OPACITY (the theme's dimmed opacity)
     */
    restCogOpacity?: number;
    /**
     * How big a resting skill cog is drawn, as a share of its true size. It grows with its glide, so it is full size, and
     * meshes, when it reaches the flow cog. @default ENGINE_ROOM_REST_COG_SCALE (0.9)
     */
    restCogScale?: number;
    /**
     * The flow cog's pitch radius, in units: the whole number of teeth nearest it, at the tooth size every cog and the
     * belt share, so a bigger flow cog has more teeth of the same size. The skill cogs rest on the bigger orbit, the
     * belt stays joined to the top of the flow cog, the text in the cog grows with it, and the scene keeps its size.
     * It is capped at the biggest that leaves room for the lowest skill cog: `data-flow-teeth` on the scene says what
     * was drawn. A bigger one than the scene has room for needs a taller scene: see `sceneHeight`. @default 296 (74 teeth)
     */
    flowRadius?: number;
    /**
     * How tall the scene is, in units. The belt stays `geometry.headroom` (216) below the top whatever this is, so a taller scene is more
     * room under it for a bigger flow cog (radius about 200 at 800, 260 at 900, 316 at 1000 for six skills), and the
     * width stays 1000. Change it only for a flow cog `flowRadius` cannot otherwise reach. @default 1000
     */
    sceneHeight?: number;
    /** The flow cog's title: written in the flow cog, large while no skill is active and smaller, at the top, while one runs. @default the stage's title */
    flowLabel?: string;
    /** Whether the word FLOW is written under the flow's title in the flow cog. @default false */
    flowWord?: boolean;
    /**
     * A graphic painted behind the whole scene, under the scrim, the cogs and the text: blurred and faint, and sharp
     * and stronger in a circle round the active cog, which it follows as the cog glides in. It covers the whole card,
     * top to bottom, at its own proportions (cropped, never squeezed), so draw it for a box about 1000 wide and 640
     * tall, and anchor it to the bottom: an `img` is anchored
     * by the panel, an `svg` by its own `preserveAspectRatio="xMidYMax slice"`. It has no fill of its own: draw it on
     * nothing, in a theme palette token such as `common.white`. Left out, it is the gear cluster: a crowd of gears
     * that turn very slowly. `null` shows no decoration.
     * @default the gear cluster
     */
    decoration?: ReactNode;
    /** How the decoration shows. @default ENGINE_ROOM_DEFAULT_DECORATION_FADE */
    decorationFade?: Partial<EngineRoomDecorationFade>;
    /**
     * The sizes and spacings of the scene: the scene's width and headroom above the belt, the flow cog's hole, the
     * packages' spacing, gaps and lift, the hover lanes, the veils, the borders, the name under a cog, the numbers' room
     * and the line above the belt. Anything left out keeps its default; a value that cannot fit is clamped (see
     * `EngineRoomGeometry`). @default ENGINE_ROOM_DEFAULT_GEOMETRY
     */
    geometry?: Partial<EngineRoomGeometry>;
    /**
     * Every text size in the scene: the flow's title, the word FLOW, the skill's name and blurb in the flow cog, the
     * name under a cog, the numbers and the line above the belt. Anything left out keeps its default; text is never
     * drawn below the theme's readable size, and a size too big is clamped (see `EngineRoomTextSizes`).
     * @default ENGINE_ROOM_DEFAULT_TEXT
     */
    text?: Partial<EngineRoomTextSizes>;
}
/**
 * Props for `<FeatureFlowEngineRoomPanel>`: the shared `FeatureFlowPanelProps`, so it can stand in for any
 * other right panel, plus the engine room's own optional `EngineRoomOptions`.
 */
interface FeatureFlowEngineRoomPanelProps extends FeatureFlowPanelProps, EngineRoomOptions {
}

/**
 * `FeatureFlowEngineRoomPanel` is a right panel for a feature flow's
 * `renderRightPanel`, taking the shared `FeatureFlowPanelProps`. The active
 * stage is an engine room: one big flow cog stands for the stage, a small
 * numbered cog for each skill sits round it, and a flat, toothed conveyor belt
 * runs across the top, touched only by the flow cog.
 *
 * - **One skill at a time, chosen on purpose.** A click or tap on a skill's cog,
 *   or Enter or Space on its control, selects it: it glides to the flow cog, turns
 *   to line its teeth up, meshes and spins it. Only then does the flow cog spin,
 *   and it drives the belt. The skill stays meshed and running, its name, blurb
 *   and adornment showing, until another is chosen (or the stage changes).
 *   Hovering or focusing a skill only highlights its cog, unless
 *   `interaction.triggers` adds `'hover'` or `'focus'`, which run it while the
 *   pointer or focus is on it and nothing is selected.
 * - **A selection kept outside.** With `selectedSkill`, the selection is the
 *   consumer's, by the skill's card `title`: when it changes, that skill runs as
 *   if its cog were clicked. `onSelectedSkillChange` reports every choice made in
 *   the panel, so a list of the skills beside it can follow the cogs and drive them.
 * - **The belt carries what the skill produces.** Packages join outside its left
 *   end while the skill runs; each skill puts its own kind on the belt. While a
 *   skill runs whose `outcomes` entry has a line, it is written above the belt
 *   on a pill; nothing is written while no skill runs, and no pill is drawn for
 *   a skill without a line. Its room is kept, so nothing moves. While no skill
 *   runs, or runs one without a line, the item's `summary` is written in that same
 *   slot instead, and goes while a skill with a line runs. The slot is in the scene while its text fits above the
 *   belt, else in the flow at the top of the card, so the summary is always above the belt.
 * - **The skill's name and blurb** show inside the flow cog, or under the scene. In
 *   the flow cog the blurb shows where the scene is drawn wide enough to read it;
 *   on a narrower one the skill's tagline takes its place, and where neither fits
 *   only the name. The tagline is written under the scene unless it is in the cog.
 * - **Order.** An `ordered` stage lists its skills in an `<ol>`; any other stage
 *   is a `<ul>`. Every cog is numbered by default, as in the approved sketch
 *   (`numbers` changes that); the numbers are drawn in the hidden scene, so they
 *   never tell assistive technology there is a sequence.
 * - **The gear cluster.** Behind the cogs, under the belt, a crowd of gears
 *   turns very slowly: blurred and faint, and sharp round the active cog. It is
 *   the default `decoration`; a consumer's own art replaces it, and `null` shows
 *   none.
 * - **Keyboard and assistive technology.** The drawing is hidden from assistive
 *   technology. The skills are a group named by the stage (`skillsLabel`; an
 *   ordered stage's name adds that the order is a suggestion), a list
 *   whose every item is a toggle button (`aria-pressed`: the selected skill) with
 *   its slash name and when to use it as text. Tab reaches each skill in turn,
 *   and arrow keys, Home and End move between them too; Enter or Space selects
 *   one, whatever the triggers are. A focused
 *   skill shows a ring round its cog (or its text under the scene), as does a
 *   hovered cog.
 * - **Links.** A skill is its toggle button, so a skill with an `href` gets a
 *   link to its page (`openLinkPrefix` and its slash name, through `renderLink`)
 *   in the line under the scene while it is selected, after its adornment.
 * - **Adornment.** The selected (or running) skill's adornment is written before
 *   its name under the scene: `renderAdornment`, or by default a `ProvenanceIcon`
 *   for a card with `provenance`, as the other panels show, drawn here in the scene's
 *   own text colour (the caption sets the icon's CSS variables). The skills come before
 *   the scene in the page, so Tab goes through them, then the adornment, then the
 *   link.
 * - **Colour** is always a theme palette token. The backdrop is a fade of one
 *   palette colour (`sceneColor`, default `primary`), or a consumer's gradient
 *   (`backdrop`). Every colour on it is picked per scheme for WCAG contrast with
 *   it (text and numbers 4.5:1, cogs and border 3:1), over a scrim between the
 *   decoration and the cogs, as in the highlight carousel, sized so the text
 *   reads over the decoration too; a test checks every palette colour.
 * - **Reduced motion:** nothing glides or spins, and the active skill's cog sits
 *   meshed.
 *
 * Built from the `motion/` parts: `CogRing` draws the cogs and the belt,
 * `OutcomePackage` the packages. The motion is a pure model run on animation
 * frames only while something moves; see the README.
 */
declare const FeatureFlowEngineRoomPanel: React__default.ForwardRefExoticComponent<Omit<FeatureFlowEngineRoomPanelProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/** The part of a `FeatureFlowItem` the puppet theatre panel reads: every right panel's `FeatureFlowPanelItem`. */
type FeatureFlowPuppetTheatrePanelItem = FeatureFlowPanelItem;
/**
 * A scene that stays put: the visitor tabs or hovers through its items, the
 * backdrop layers follow the pointer, and the floor, curtains and frame never
 * move.
 */
interface PuppetTheatreStaticMode {
    kind: 'static';
    /**
     * Whether the backdrop layers follow the pointer.
     * @default true
     */
    pointer?: boolean;
    /**
     * Whether the backdrop layers drift slowly at rest.
     * @default true
     */
    drift?: boolean;
}
/**
 * A scene the characters travel through: the layers scroll sideways at
 * different rates and the floor scrolls with them.
 */
interface PuppetTheatreTravellingMode {
    kind: 'travelling';
    /**
     * Which way the scenery passes.
     * @default 'left'
     */
    direction?: 'left' | 'right';
    /** How fast the floor scrolls, in viewBox units per second. The layers scale from it by depth. */
    speed: number;
}
/** Whether a scene stays put or travels. */
type PuppetTheatreMode = PuppetTheatreStaticMode | PuppetTheatreTravellingMode;
/** The time of day a backdrop is painted for. */
type PuppetTheatreTimeOfDay = 'dawn' | 'morning' | 'day' | 'golden-hour' | 'evening' | 'dusk' | 'night';
/** The air the backdrop is painted in. */
type PuppetTheatreAtmosphere = 'clear' | 'overcast' | 'dust';
/**
 * How the clouds are drawn: `'soft'` for a calm static stage, `'billow'` for
 * large backlit masses, `'faceted'` for low-poly shapes.
 */
type PuppetTheatreCloudStyle = 'soft' | 'billow' | 'faceted';
/** The floor's material. */
type PuppetTheatreFloor = 'planks' | 'path';
/** What dresses the stage around the action. In a static scene the curtains and the frame are fixed. */
interface PuppetTheatreStage {
    floor: PuppetTheatreFloor;
    /** Realistic velvet curtains, or none. */
    curtains: 'velvet' | 'none';
    /** A wooden frame around the stage, or none. */
    frame: 'wood' | 'none';
}
/** What starts a puppet's perform beat. */
type PuppetTheatreTrigger = 'hover' | 'focus' | 'click';
/**
 * When a puppet performs. What it does is the puppet's own `perform` gesture,
 * so both are data.
 */
interface PuppetTheatreInteraction {
    /**
     * What starts the beat.
     * @default ['hover', 'focus']
     */
    triggers: readonly PuppetTheatreTrigger[];
}
/** The options the puppet theatre adds to the shared panel props. Every one is optional. */
interface PuppetTheatreOptions {
    /**
     * Whether the scene stays put or travels.
     * @default { kind: 'static' }
     */
    mode?: PuppetTheatreMode;
    /**
     * The time of day the backdrop is painted for.
     * @default 'golden-hour'
     */
    timeOfDay?: PuppetTheatreTimeOfDay;
    /**
     * The air the backdrop is painted in.
     * @default 'clear'
     */
    atmosphere?: PuppetTheatreAtmosphere;
    /**
     * How the clouds are drawn.
     * @default 'soft'
     */
    cloudStyle?: PuppetTheatreCloudStyle;
    /** The floor, curtains and frame. */
    stage?: PuppetTheatreStage;
    /** When a puppet performs. */
    interaction?: PuppetTheatreInteraction;
}
/**
 * Props for `<FeatureFlowPuppetTheatrePanel>`: the shared
 * `FeatureFlowPanelProps`, so it can stand in for any other right panel, plus
 * the theatre's own optional `PuppetTheatreOptions`.
 */
interface FeatureFlowPuppetTheatrePanelProps extends FeatureFlowPanelProps, PuppetTheatreOptions {
}

/**
 * `FeatureFlowPuppetTheatrePanel` is a right panel for a feature flow's
 * `renderRightPanel`, taking the shared `FeatureFlowPanelProps`. The active
 * stage is a puppet theatre: each highlight card is a marionette standing on
 * the stage floor, worked from above by strings that run off the top of the
 * frame. The stage's title, description and hint sit quietly at the edges.
 *
 * - **Puppets:** each skill's puppet is picked from its name and stands where
 *   the stage's size calls for, in one row or several in depth. They are the
 *   rig's placeholder examples until the modelled puppets exist.
 * - **Perform:** hovering or focusing a puppet (configurable through
 *   `interaction.triggers`) works it through its gesture and opens its
 *   `SkillLabel`: the slash name (after any `renderAdornment`), when to use it
 *   in full, and its invocation line, kept inside the frame.
 * - **Order:** an `ordered` stage lists its puppets in an `<ol>` and shows
 *   `SequenceMarkers` (step numbers and arrows); any other stage is a `<ul>`
 *   with neither.
 * - **Links:** a puppet whose card has an `href` is that link, rendered
 *   through `renderLink` (an anchor by default); a `javascript:` href becomes
 *   `'#'`. A puppet without one is still focusable, for its label.
 * - **A static stage:** the backdrop layers follow the mouse pointer and drift
 *   slowly (`mode`); the floor and the puppets never move with them. Touch
 *   never moves the layers.
 * - **Colour:** every colour is a theme palette token, resolved from the
 *   active theme, so the scene follows the theme.
 * - **Reduced motion:** the layers hold still and the puppets hold their rest
 *   pose, strings drawn (framer-motion's `MotionConfig` `reducedMotion`
 *   setting, which defaults to the user's preference).
 *
 * The time of day, atmosphere, cloud style and stage dressing options, and a
 * travelling scene, are declared in `types.ts` and are not built yet.
 *
 * Uses `m.*` through `ParallaxScene`, so a `LazyMotion` ancestor must provide
 * the features.
 */
declare const FeatureFlowPuppetTheatrePanel: React__default.ForwardRefExoticComponent<Omit<FeatureFlowPuppetTheatrePanelProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/** Every word `DiffModal` shows or announces. */
interface DiffModalCopy {
    /** Before the subject's name in the title ("What's different in"). */
    titlePrefix: string;
    /** The title when there is no name ("What's different"). */
    title: string;
    /** The close button's accessible name. */
    closeLabel: string;
    /** Before the upstream commit's short sha ("upstream"). */
    upstreamLabel: string;
    /** Before the last-updated date ("updated"). */
    updatedLabel: string;
    /** The file tabs' accessible name. */
    filesLabel: string;
    /** Announced before a line that was added. */
    addedLabel: string;
    /** Announced before a line that was removed. */
    removedLabel: string;
    /** Shown while the diff is wider than its box and can be scrolled sideways. */
    scrollHint: string;
    /** Shown, and announced, while the diff loads. */
    loadingLabel: string;
    /** Shown, and announced, when the diff couldn't be loaded. */
    failedMessage: string;
    /** The link to `changesHref` under `failedMessage`. */
    failedLinkLabel: string;
}
/** Whether the diff is shown, still loading, or couldn't be loaded. */
type DiffModalState = 'ready' | 'loading' | 'failed';
/** Props for `<DiffModal>`. Other `Dialog` props, such as `disableRestoreFocus`, go to the dialog. */
interface DiffModalProps extends Omit<DialogProps, 'children' | 'open' | 'onClose' | 'title'> {
    /** Whether the dialog is shown. */
    open: boolean;
    /** Called when the dialog asks to close: the close button, Escape or the backdrop. */
    onClose: () => void;
    /** What changed, shown in the title after `copy.titlePrefix`; without it the title is `copy.title`. */
    name?: string;
    /** One side-by-side diff per changed file; a tab for each. Only read while `state` is `'ready'`. */
    files?: readonly HighlightCardDiffFile[];
    /**
     * `'loading'` shows a loading message in place of the diff; `'failed'` shows `copy.failedMessage`,
     * with a link to `changesHref` when there is one. The title and header show in every state.
     * @default 'ready'
     */
    state?: DiffModalState;
    /** Where else the changes can be seen: linked when the diff couldn't be loaded. A `javascript:` URL becomes `'#'`. */
    changesHref?: string;
    /** The upstream commit, shown short in the header. */
    upstreamSha?: string;
    /** Where that commit can be seen: the short sha links to it. A `javascript:` URL becomes `'#'`. */
    upstreamUrl?: string;
    /** When it last changed here, as an ISO 8601 date; shown as "5 Sep 2026". */
    lastUpdated?: string;
    /** Any of the words, over the defaults. @default DIFF_MODAL_DEFAULT_COPY */
    copy?: Partial<DiffModalCopy>;
}

/**
 * `DiffModal` shows what changed in something taken from upstream, such as a skill: one
 * side-by-side diff per changed file, a tab for each, with the upstream commit and the date
 * it last changed in the header.
 *
 * - **A modal dialog.** MUI `Dialog`: focus moves in and stays in, Escape and the backdrop
 *   ask to close, and the page behind is inert. It fills the screen on small screens.
 * - **Tabs for files.** Each tab shows what its file adds and removes; it opens on
 *   `SKILL.md` when the diff has it.
 * - **Lines.** An unchanged line shows once; a changed line shows its old and new sides
 *   next to each other. Added and removed lines carry a sign and words for assistive
 *   technology as well as their tint, so colour is never the only signal.
 * - **Loading on demand.** While `state` is `'loading'` the dialog is already open, with its
 *   title and header, and a loading message in place of the diff; `'failed'` shows a short
 *   message and, with a `changesHref`, a link to it. Both are announced.
 * - **Copy comes from props.** Every word has a neutral default.
 */
declare function DiffModal({ open, onClose, name, files, state, changesHref, upstreamSha, upstreamUrl, lastUpdated, copy, sx, ...other }: DiffModalProps): React.JSX.Element;

/** The default words. They name no collection and no author. */
declare const DIFF_MODAL_DEFAULT_COPY: Readonly<DiffModalCopy>;

/** What a `ProvenanceIcon` says about one status. */
interface ProvenanceIconStatusCopy {
    /** The status in a few words ("From upstream"): the icon button's accessible name and the popover's heading. */
    label: string;
    /** A sentence or two on what the status means, shown under the heading. Inline content only. */
    description: ReactNode;
}
/** The copy for every provenance status. */
type ProvenanceIconCopy = Record<HighlightCardProvenanceStatus, ProvenanceIconStatusCopy>;
/** Per-status overrides of `ProvenanceIcon`'s copy: any status, and either field of it. */
type ProvenanceIconCopyOverrides = Partial<Record<HighlightCardProvenanceStatus, Partial<ProvenanceIconStatusCopy>>>;
/** Props for `<ProvenanceIcon>`. Rest props, `sx` and `ref` go to the root `span`. */
interface ProvenanceIconProps extends Omit<BoxProps<'span'>, 'children' | 'ref'> {
    /** Where the skill came from: its status picks the glyph, colour and copy. */
    provenance: HighlightCardProvenance;
    /** Per-status words, merged field by field over the defaults. @default PROVENANCE_ICON_DEFAULT_COPY */
    copy?: ProvenanceIconCopyOverrides;
    /**
     * A `'modified'` skill's "See what changed" link, used when `provenance` has neither `diffs` nor a
     * `diffsUrl`; no link without it. With a `diffsUrl` that fails to load, the dialog links to it
     * instead. A `javascript:` href becomes `'#'`.
     */
    changesHref?: string;
    /** @default 'See what changed' */
    changesLabel?: ReactNode;
    /**
     * The skill's name, in the title of the diff dialog that "See what changed" opens when there are
     * `diffs` or a `diffsUrl`.
     */
    name?: string;
    /** Words for that diff dialog, over its defaults. @default DIFF_MODAL_DEFAULT_COPY */
    diffCopy?: Partial<DiffModalCopy>;
}

/**
 * `ProvenanceIcon` shows where a skill came from as a small status icon:
 * original, upstream, modified or inherited. Its explanation is in a
 * popover, so a dense list of skills stays quiet at rest.
 *
 * - **Opening:** hover, focus or a tap opens the popover. A pointer click
 *   never closes it: the click's own focus has already opened it. Enter and
 *   Space toggle it, as on any disclosure button.
 * - **Closing:** it closes `PROVENANCE_ICON_CLOSE_DELAY` (150) ms after the
 *   pointer has left and focus is no longer inside, so the pointer can
 *   cross from the icon to the popover. Escape closes it at once, however
 *   it opened (hover included), without moving focus; from inside the
 *   popover, it puts focus back on the icon.
 * - **Keyboard:** the popover sits right after the icon in the DOM, so Tab
 *   reaches its link next.
 * - **Semantics:** the icon is a button named by its status's `label`, with
 *   `aria-expanded` and `aria-controls` pointing at the popover. The popover
 *   is a plain disclosure region, not a tooltip, because it can hold a link.
 * - **What changed:** a `'modified'` skill with a `changesHref` (a
 *   `javascript:` one becomes `'#'`) gets a
 *   "See what changed" link in the popover. With `provenance.diffs`, the
 *   button opens them in a `DiffModal` instead; with `provenance.diffsUrl`,
 *   it opens the dialog at once and loads them, once per URL per page.
 * - **Copy:** every word comes from `copy` and `changesLabel`, over neutral
 *   defaults that name no one.
 * - **Colour:** each status has its own theme palette colour. A host that can't
 *   read it, such as on a coloured scene, recolours the button with three CSS
 *   variables (`PROVENANCE_ICON_COLOR_VAR`, `PROVENANCE_ICON_FOCUS_COLOR_VAR` and
 *   `PROVENANCE_ICON_HOVER_BG_VAR`), each falling back to the colour it has without them.
 *
 * @example
 * ```tsx
 * <ProvenanceIcon
 *   provenance={{ status: 'modified' }}
 *   changesHref="/skills/draft-spec"
 *   copy={{ modified: { label: 'Adapted from the original' } }}
 * />
 * ```
 */
declare const ProvenanceIcon: React__default.ForwardRefExoticComponent<ProvenanceIconProps & React__default.RefAttributes<HTMLSpanElement>>;

/**
 * The default words for each status. They name no one: a consumer that
 * wants to credit an upstream author passes its own through `copy`.
 */
declare const PROVENANCE_ICON_DEFAULT_COPY: Readonly<ProvenanceIconCopy>;
/** The default text of a modified skill's link to what changed. */
declare const PROVENANCE_ICON_DEFAULT_CHANGES_LABEL = "See what changed";
/** The glyph's colour (default: the status's palette `main`). */
declare const PROVENANCE_ICON_COLOR_VAR = "--provenance-icon-color";
/** The keyboard focus outline's colour (default: the status's palette `main`). */
declare const PROVENANCE_ICON_FOCUS_COLOR_VAR = "--provenance-icon-focus-color";
/** The tint under the button while it is hovered or its popover is open (default: the theme's `action.hover`). */
declare const PROVENANCE_ICON_HOVER_BG_VAR = "--provenance-icon-hover-bg";

/**
 * The feature flow's default adornment for a card: a `ProvenanceIcon` for a card with
 * `provenance`, nothing otherwise. A `'modified'` card's "See what changed" opens its
 * `provenance.diffs` (or loads them from its `provenance.diffsUrl`) in a dialog titled with the
 * card's `title`, or links to its `href` when it has neither.
 *
 * Defined once, here, and read as the default by the card accordion list and by every scene
 * panel that shows an adornment. It lives in `motion/` because the accordion list does, and no
 * `motion/` file imports from `section/`.
 */
declare function renderDefaultFeatureFlowCardAdornment(card: HighlightCard): ReactNode;

interface IntegrationsShowcaseImage {
    src: string;
    alt: string;
}
interface IntegrationsShowcaseSectionProps extends Omit<BoxProps, 'title'> {
    /** Short overline label rendered above the heading — proxied to `SectionTitle`. */
    caption?: ReactNode;
    /** Main heading text — proxied to `SectionTitle`. */
    title: ReactNode;
    /** Gradient-accent word appended to `title` — proxied to `SectionTitle`. */
    txtGradient?: string;
    /** Supporting description text below the heading — proxied to `SectionTitle`. */
    description?: ReactNode;
    /** The single large illustration/screenshot rendered in the right column. */
    image: IntegrationsShowcaseImage;
}

/**
 * `IntegrationsShowcaseSection` — a two-column marketing block: a
 * `SectionTitle` (caption/title/gradient/description) on one side, a single
 * large illustration or screenshot on the other, framed with a decorative
 * dot-bracket + vertical line accent at the column boundary. The accent
 * group and the illustration animate in once on scroll into view; the
 * heading/description do not.
 *
 * Distinct from `FeatureFlowSection` (scrollable item list + sticky
 * crossfading image + expand panel) — this component has no interactive
 * state; its only use of `framer-motion` is a one-time entrance reveal, via
 * the shared `MotionViewport` primitive and `m.*` components (not
 * `motion.*` — see `MotionViewport`'s own doc comment for why raw
 * `motion.*` would defeat `LazyMotion` bundle-splitting for a consumer's
 * whole app, or break outright in a `LazyMotion strict` tree).
 *
 * @example
 * ```tsx
 * <IntegrationsShowcaseSection
 *   caption="Integrations"
 *   title="Connect your stack"
 *   description="Works with the tools your team already uses."
 *   image={{ src: '/screenshots/dashboard.png', alt: 'Product dashboard' }}
 * />
 * ```
 *
 * **Quality status (18 Sep 2026):** DoD 22/27 · Best practices not re-audited
 */
declare const IntegrationsShowcaseSection: React__default.ForwardRefExoticComponent<Omit<IntegrationsShowcaseSectionProps, "ref"> & React__default.RefAttributes<HTMLElement>>;

/** Responsive masonry column counts, one per MUI breakpoint. All keys optional. */
interface TestimonialsWallColumns {
    xs?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
}
/** A single card in the wall — fully prop-driven, no hardcoded content. */
interface TestimonialWallItem {
    /** Stable identity for the React list key. */
    id: string;
    /** The quoted testimonial/recommendation text. */
    quote: ReactNode;
    /** The person being quoted. */
    authorName: string;
    /** Short supporting line under the name (role, company, relationship — caller's choice). */
    authorRole?: ReactNode;
    /** Avatar image URL. When absent, the avatar falls back to the author's initial. */
    avatarSrc?: string;
    /** When the testimonial was given. Accepts a `Date` or an ISO-parsable string. */
    date: Date | string;
    /** External URL to the original testimonial (e.g. a LinkedIn recommendation, a review site). */
    sourceUrl?: string;
    /** Accessible label/text for the source link. @default 'View source' */
    sourceLabel?: string;
}
interface TestimonialsWallSectionProps extends Omit<BoxProps, 'title'> {
    /** Short overline label rendered above the heading. Only rendered when `title` is also supplied. */
    caption?: ReactNode;
    /** Main heading text. The whole heading column (caption/title/description) is omitted when this is absent. */
    title?: ReactNode;
    /** Gradient-accent word appended to `title` — proxied to `SectionTitle`. */
    txtGradient?: string;
    /** Supporting description text below the heading. Only rendered when `title` is also supplied. */
    description?: ReactNode;
    /** The testimonial cards to render. An empty array renders the section with no cards. */
    items: TestimonialWallItem[];
    /**
     * Optional background image URL. When supplied, the root gets a tinted-dark
     * background treatment and cards switch to a frosted-glass surface with
     * light text, matching a common "wall over hero imagery" marketing pattern.
     */
    backgroundImageUrl?: string;
    /**
     * Responsive masonry column counts.
     * @default { xs: 1, sm: 2, md: 3 }
     */
    columns?: TestimonialsWallColumns;
    /**
     * Masonry gutter, in theme spacing units.
     * @default 3
     */
    spacing?: number;
    /** One section-level "view source" button below the heading — distinct from each item's own per-card `sourceUrl`. Omitted when not supplied. */
    sourceUrl?: string;
    /** Label for the section-level source button. @default 'View source' */
    sourceLabel?: string;
    /**
     * Optional leading icon for the section-level source button (e.g. a
     * platform logo when `sourceUrl` links to a specific one, like LinkedIn).
     * Forwarded to the underlying `Button`'s `startIcon`. Purely decorative —
     * omitted entirely when not supplied, same as `sourceUrl` itself.
     */
    sourceIcon?: ReactNode;
    /**
     * Constrains the section to a fixed height (in px) on `md` and up, hiding
     * overflow at the root and making the masonry column internally
     * scrollable while the heading column stays vertically centered and
     * never scrolls — matching the reference's fixed-height, internally
     * scrolling wall. Mobile (`xs`) always keeps its natural, unbounded
     * height regardless of this prop, same as the reference. Omitted (the
     * default) keeps the section's natural, content-driven height, growing
     * to fit any number of cards — the right choice for most callers, and
     * required for `columns` configurations wider than the reference's
     * two-column default, where an internal scroll region would otherwise
     * hide most of the wall.
     */
    boundedHeight?: number;
}

/**
 * `TestimonialsWallSection` — a masonry (responsive multi-column) wall of
 * testimonial/recommendation cards, each showing an avatar, author name,
 * date, quoted text, and an optional "view source" link. Fully prop-driven:
 * no hardcoded testimonial content.
 *
 * An optional `caption`/`title`/`description` heading renders in its own
 * column next to the wall (hidden entirely when none are supplied), and an
 * optional `backgroundImageUrl` switches the whole section to a dark,
 * tinted-image treatment with frosted-glass cards.
 *
 * Distinct from `QuoteCard`, which is a single block-quote primitive, not a
 * multi-card wall layout.
 *
 * **Checked against the reference** (a private consuming app's own testimonials
 * page section): this reproduces its masonry-over-background-image
 * treatment, its per-card anatomy (quote mark, quote, avatar, name,
 * role/date line), and its scroll-triggered staggered entrance animation —
 * none of which the ticket's own acceptance criteria spelled out. The
 * reference's single "view source" CTA under the heading is now supported
 * too, via the generic `sourceUrl`/`sourceLabel` props (added once a real
 * ticket asked for it — see README.md "Design decisions" for why it wasn't
 * added speculatively when this component was first built, and the two-column
 * layout's default column count, which stayed deliberately different).
 *
 * Composes `PageSection` rather than its own `Box component="section"`
 * — `decoration={false}` (this wall has never had the canonical corner/border
 * frame, matching `AboutHeroSection`'s/`FaqSection`'s own precedent) and
 * `containerPy={0}` (vertical rhythm already lives on `testimonialsWallRootSx`'s
 * own `py`, so `SectionContainer`'s default wouldn't just be redundant, it'd
 * double up). A caller-supplied `id` (or any other standard section prop —
 * `data-*`, `aria-*`, etc.) passes straight through via `{...other}`, exactly
 * as it did onto the previous plain `Box`.
 *
 * Uses the shared `MotionViewport` primitive for its scroll-triggered
 * stagger container (not a hand-rolled `motion.div`, and not `motion.*` at
 * all — every animated element here is `m.*`, framer-motion's `LazyMotion`-
 * compatible variant, matching this library's own established convention:
 * see `MotionViewport`'s own doc comment for why plain `motion.*` would
 * silently defeat bundle-splitting, or break outright, in a consumer's
 * `LazyMotion strict` tree). This also means the entrance animation now
 * disables on `sm` and below by default (`MotionViewport`'s own
 * `disableAnimateOnMobile`), and uses the library's shared `0.05s` stagger
 * timing rather than a component-specific value. `MotionViewport`'s own
 * default `viewport.amount` (`0.3`, i.e. 30% of the trigger element's own
 * height must intersect the viewport) is overridden back down to `'some'`
 * here — this component's default, unbounded height scales with item count
 * (arbitrarily tall for a large `items` array), making any fixed fraction
 * unreachable at real viewport sizes; see `README.md` "Known bugs fixed"
 * for the incident this originally traces to.
 *
 * Each masonry item wrapper also carries a small `minHeight` floor
 * (`testimonialsWallMasonryItemSx`) — see that constant's own doc comment for
 * why: `@mui/lab`'s `Masonry` abandons its entire layout pass, permanently,
 * the first time any item's measured height reads `0`, which is what left
 * every card stuck at its pre-animation `opacity: 0` instead of fading in on
 * scroll — a masonry-specific failure mode this component's other
 * `framer-motion`-driven siblings (e.g. `IntegrationsShowcaseSection`) never
 * hit.
 *
 * `boundedHeight` reproduces the reference's other defining trait: a fixed
 * section height on `md+` with the masonry column scrolling its own
 * overflow internally, so the heading column beside it stays put instead of
 * scrolling away — omitted by default, since most callers want the
 * section's natural, content-driven height instead.
 *
 * @example
 * ```tsx
 * <TestimonialsWallSection
 *   caption="Testimonials"
 *   title="What people say"
 *   items={[
 *     {
 *       id: '1',
 *       quote: 'A genuinely great collaborator.',
 *       authorName: 'Jordan Rivera',
 *       authorRole: 'Engineering Lead',
 *       date: '2026-01-12',
 *     },
 *   ]}
 * />
 * ```
 *
 * **Quality status (18 Sep 2026):** DoD 22/27 · Best practices not re-audited
 */
declare const TestimonialsWallSection: React__default.ForwardRefExoticComponent<Omit<TestimonialsWallSectionProps, "ref"> & React__default.RefAttributes<HTMLElement>>;

/**
 * Props for `<ServicesShell>`.
 *
 * See README.md for the planned API.
 */
interface ServicesShellProps extends Omit<BoxProps<'section'>, 'component' | 'children'> {
    /** Section content. Wrapped in `MotionViewport` + `SectionContainer` — see README. */
    children: ReactNode;
    /** MUI sx prop — forwarded to the root `<section>` element. */
    sx?: SxProps<Theme>;
}

/**
 * `ServicesShell` — the canonical animated section wrapper: a
 * `<section>` root whose content scroll-animates in via `MotionViewport`,
 * width-constrained by `SectionContainer`.
 *
 * Recomposes existing primitives rather than hand-rolling either layer:
 * `SectionContainer` already defaults to `maxWidth="lg"` /
 * `py: { xs: 8, md: 12 }` and is DoD-complete, so it is used directly
 * instead of a bespoke `Container`; `MotionViewport` already implements the
 * scroll-triggered stagger entrance, so it is used directly instead of a
 * bespoke `framer-motion` wrapper.
 *
 * See `PageSection` (`../../material/layout/page-section/`) for the
 * decorated, non-animated sibling of this shape — the two are deliberately
 * separate components, not variants of one another; see this component's
 * own README "Relationship to `PageSection`".
 *
 * @example
 * ```tsx
 * <ServicesShell>
 *   <Typography variant="h2">Section heading</Typography>
 * </ServicesShell>
 * ```
 *
 * **Quality status (18 Sep 2026):** DoD 23/27 · Best practices not re-audited
 */
declare const ServicesShell: React__default.ForwardRefExoticComponent<Omit<ServicesShellProps, "ref"> & React__default.RefAttributes<HTMLElement>>;

export { type AboutHeroBackgroundOverlay, type AboutHeroCta, type AboutHeroLogo, AboutHeroSection, type AboutHeroSectionProps, AnimatedHeroHeading, type AnimatedHeroHeadingProps, DIFF_MODAL_DEFAULT_COPY, DiffModal, type DiffModalCopy, type DiffModalProps, type EngineRoomColor, type EngineRoomColorChoice, FEATURE_FLOW_STAGE_PANEL_COLLAPSED_HINT, FEATURE_FLOW_STAGE_PANEL_EXPANDED_HINT, FaqSection as FaqAccordion, type FaqSectionProps as FaqAccordionProps, type FaqItem, FaqSection, type FaqSectionProps, FeatureFlow, type FeatureFlowCardDiffFile, type FeatureFlowCardDiffRow, type FeatureFlowCardProvenance, type FeatureFlowCardProvenanceStatus, FeatureFlowConstellationPanel, type FeatureFlowConstellationPanelItem, type FeatureFlowConstellationPanelProps, FeatureFlowEngineRoomPanel, type FeatureFlowEngineRoomPanelItem, type FeatureFlowEngineRoomPanelProps, type FeatureFlowGridSize, type FeatureFlowHighlightCard, type FeatureFlowImage, type FeatureFlowItem, type FeatureFlowMetric, type FeatureFlowPanelItem, type FeatureFlowPanelProps, type FeatureFlowProps, FeatureFlowPuppetTheatrePanel, type FeatureFlowPuppetTheatrePanelItem, type FeatureFlowPuppetTheatrePanelProps, FeatureFlowSection, type FeatureFlowSectionProps, FeatureFlowStagePanel, type FeatureFlowStagePanelItem, type FeatureFlowStagePanelProps, type FeatureFlowTechnology, type IntegrationsShowcaseImage, IntegrationsShowcaseSection, type IntegrationsShowcaseSectionProps, PROVENANCE_ICON_COLOR_VAR, PROVENANCE_ICON_DEFAULT_CHANGES_LABEL, PROVENANCE_ICON_DEFAULT_COPY, PROVENANCE_ICON_FOCUS_COLOR_VAR, PROVENANCE_ICON_HOVER_BG_VAR, type ParallaxMultipliers, ProvenanceIcon, type ProvenanceIconCopy, type ProvenanceIconCopyOverrides, type ProvenanceIconProps, type ProvenanceIconStatusCopy, ScrollParallaxHeroSection as ScrollParallaxHero, type ScrollParallaxHeroSectionProps as ScrollParallaxHeroProps, ScrollParallaxHeroSection, type ScrollParallaxHeroSectionProps, ServicesShell, type ServicesShellProps, type TestimonialWallItem, type TestimonialsWallColumns, TestimonialsWallSection, type TestimonialsWallSectionProps, type UseScrollPercentResult, renderDefaultFeatureFlowCardAdornment, useScrollPercent, useTransformY };
