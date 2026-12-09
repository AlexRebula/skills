import { Transition, Variants, MotionProps, ViewportOptions, MotionValue } from 'framer-motion';
import * as React from 'react';
import React__default, { ReactNode, AriaAttributes, RefObject, ComponentPropsWithoutRef, SVGProps } from 'react';
import { BoxProps } from '@mui/material/Box';
import { SxProps, Theme, Breakpoint } from '@mui/material/styles';
import { StackProps } from '@mui/material/Stack';
import { LinkProps } from '@mui/material/Link';
import { DialogProps } from '@mui/material/Dialog';
import { AlertProps } from '@mui/material/Alert';

/**
 * Default enter transition.
 *
 * Duration: **0.64 s**. Easing: `cubic-bezier(0.43, 0.13, 0.23, 0.96)` — smooth ease-in-out.
 * Override any property via `opts`.
 */
declare const transitionEnter: (opts?: Transition) => Transition;
/**
 * Default exit transition.
 *
 * Duration: **0.48 s**. Same easing as enter. Override any property via `opts`.
 */
declare const transitionExit: (opts?: Transition) => Transition;

type Side = 'Up' | 'Down' | 'Left' | 'Right';
type SideDirection = `${'in' | 'out'}${Side}`;
type Direction = 'in' | 'out' | SideDirection;
type TransitionOptions = {
    transitionIn?: Transition;
    transitionOut?: Transition;
};

type FadeDirection = Direction;
type FadeOptions = TransitionOptions & {
    /** Distance in px for directional fade. @default 120 */
    distance?: number;
};

/**
 * Motion variants that fade an element, optionally while it moves.
 *
 * @example
 * ```tsx
 * <motion.div variants={fade('inUp', { distance: 24 })} initial="initial" animate="animate" exit="exit" />
 * ```
 */
declare const fade: (direction: FadeDirection, options?: FadeOptions) => Variants;

type ContainerOptions = TransitionOptions;

/**
 * Motion variants for a parent that animates its children one after another, in reverse on exit.
 *
 * @example
 * ```tsx
 * <motion.div variants={container()} initial="initial" animate="animate" exit="exit">
 *   <motion.div variants={fade('inUp')} />
 * </motion.div>
 * ```
 */
declare const container: (options?: ContainerOptions) => Variants;

type SlideDirection = SideDirection;
type SlideOptions = TransitionOptions & {
    /** Distance in px. @default 160 */
    distance?: number;
};

/**
 * Motion variants that only move an element, with no change in opacity.
 *
 * @example
 * ```tsx
 * <motion.div variants={slide('inLeft')} initial="initial" animate="animate" exit="exit" />
 * ```
 */
declare const slide: (direction: SlideDirection, options?: SlideOptions) => Variants;

type ScaleDirection = `${'in' | 'out'}${'' | 'X' | 'Y'}`;
type ScaleOptions = TransitionOptions;

/**
 * Motion variants that scale and fade an element, on both axes or just one (`X` or `Y`).
 *
 * @example
 * ```tsx
 * <motion.div variants={scale('inX')} initial="initial" animate="animate" exit="exit" />
 * ```
 */
declare const scale: (direction: ScaleDirection, options?: ScaleOptions) => Variants;

type BounceDirection = Direction;
type BounceOptions = {
    /** Distance in px for directional bounce. @default 720 */
    distance?: number;
    transition?: Transition;
};

/**
 * Bounce motion `Variants` factory.
 *
 * Supports 10 directions: `'in'`, `'inUp'`, `'inDown'`, `'inLeft'`, `'inRight'`,
 * `'out'`, `'outUp'`, `'outDown'`, `'outLeft'`, `'outRight'`.
 *
 * @example
 * ```tsx
 * <motion.div variants={bounce('inUp')} initial="initial" animate="animate" />
 * ```
 */
declare const bounce: (direction: BounceDirection, options?: BounceOptions) => Variants;

type RotateDirection = 'in' | 'out';
type RotateOptions = TransitionOptions & {
    /** Rotation in degrees. @default 360 */
    deg?: number;
};

/**
 * Motion variants that spin and fade an element.
 *
 * @example
 * ```tsx
 * <motion.div variants={rotate('in')} initial="initial" animate="animate" exit="exit" />
 * ```
 */
declare const rotate: (direction: RotateDirection, options?: RotateOptions) => Variants;

type FlipDirection = `${'in' | 'out'}${'X' | 'Y'}`;
type FlipOptions = TransitionOptions;

/**
 * Motion variants that rotate an element in 3D around its `X` or `Y` axis.
 *
 * @example
 * ```tsx
 * <motion.div variants={flip('inY')} initial="initial" animate="animate" exit="exit" />
 * ```
 */
declare const flip: (direction: FlipDirection, options?: FlipOptions) => Variants;

type ZoomDirection = Direction;
type ZoomOptions = TransitionOptions & {
    /** Distance in px for directional zoom. @default 720 */
    distance?: number;
};

/**
 * Motion variants that scale an element to or from nothing, optionally while it moves.
 *
 * @example
 * ```tsx
 * <motion.div variants={zoom('inUp')} initial="initial" animate="animate" exit="exit" />
 * ```
 */
declare const zoom: (direction: ZoomDirection, options?: ZoomOptions) => Variants;

/**
 * Scale targets for `whileHover` and `whileTap`.
 *
 * @example
 * ```tsx
 * <motion.button whileHover={hover(1.05)} whileTap={tap()} />
 * ```
 */
declare const hover: (scale?: number) => {
    scale: number;
};
declare const tap: (scale?: number) => {
    scale: number;
};
/** A snappy spring for presses. */
declare const transitionTap: (overrides?: Transition) => Transition;
/** A short ease for hovers. */
declare const transitionHover: (overrides?: Transition) => Transition;

type MotionContainerProps = Omit<BoxProps, 'animate' | 'children'> & Omit<MotionProps, 'children' | 'animate'> & {
    /**
     * When `action` is `false` (default), the container always animates in.
     * When `action` is `true`, use the `animate` prop to toggle between
     * the `'animate'` and `'exit'` states.
     * @default false
     */
    action?: boolean;
    /** Controls playback when `action` is `true`. @default false */
    animate?: boolean;
    children?: React__default.ReactNode;
};

/**
 * Animates its children one after another. Children should use `fade`, `slide` or another variant
 * factory. With `action`, the `animate` prop switches between shown and hidden instead of playing on
 * mount. It uses `motion.div`, so it needs no `LazyMotion` provider.
 *
 * @example
 * ```tsx
 * <MotionContainer>
 *   <motion.div variants={fade('inUp')}>Item</motion.div>
 * </MotionContainer>
 * ```
 */
declare function MotionContainer({ action, animate, ...boxProps }: MotionContainerProps): React.JSX.Element;

/**
 * Props for `MotionViewport`.
 *
 * Extends `BoxProps` only — framer-motion props are managed internally.
 * The animation is fully encapsulated: `initial`, `whileInView`, `variants`,
 * and `exit` are not forwarded by consumers.
 */
type MotionViewportProps = Omit<BoxProps, 'animate' | 'children'> & {
    /**
     * Framer-motion viewport intersection options.
     * Merged with defaults `{ once: true, amount: 0.3 }`.
     */
    viewport?: ViewportOptions;
    /**
     * Disable the scroll-triggered animation on `sm` and below.
     * On small screens the section is often already fully visible on mount,
     * making the stagger animation jarring rather than pleasant.
     * @default true
     */
    disableAnimateOnMobile?: boolean;
    children?: React__default.ReactNode;
};

/**
 * Animates its children one after another, once, when it scrolls into view. Children should use
 * `fade`, `slide` or another variant factory. Small screens skip the animation by default, so content
 * can't start off screen on first render.
 *
 * It uses `m.div`, so it needs a `LazyMotion` ancestor, and it works inside a `LazyMotion strict` tree.
 *
 * @example
 * ```tsx
 * <MotionViewport>
 *   <m.div variants={fade('inUp')}>Title</m.div>
 * </MotionViewport>
 * ```
 */
declare function MotionViewport({ disableAnimateOnMobile, viewport, ...boxProps }: MotionViewportProps): React.JSX.Element;

type HeroBackgroundProps = BoxProps & {
    /**
     * Optional background image layered beneath the SVG decoration, above the
     * gradient. Renders correctly with or without it — no default image is
     * bundled, so consumers supply their own asset path.
     */
    backgroundImageSrc?: string;
    /**
     * Dark-mode variant of `backgroundImageSrc`. When supplied, `backgroundImageSrc`
     * renders in light mode and this image renders in dark mode instead — swapped
     * via CSS (`theme.applyStyles('dark', ...)`), not a JS color-scheme read, so
     * there's no hydration-mismatch flash on first paint.
     *
     * Ignored if `backgroundImageSrc` is omitted. If omitted itself, `backgroundImageSrc`
     * (or no image at all) renders in both modes — fully backward compatible.
     */
    backgroundImageSrcDark?: string;
};

/**
 * `HeroBackground` is a full-width animated hero backdrop: a radial-gradient
 * tint layer, an optional background image with a gradient-fade overlay
 * fading its edges into the page background, and an animated decoration
 * layer reproducing the reference app's own hero background exactly
 * — a `1440×1080` masked SVG canvas (a 12-line-per-axis grid,
 * two stroked ring accents, one filled center accent, two plus-marks), plus
 * a 5-colour dot constellation rendered *outside* that canvas and its mask
 * so the dots stay fully visible everywhere, each floating on its own
 * continuous loop. Driven entirely by this package's own theme tokens. The
 * gradient-fade overlay reuses this package's own from-scratch `bgGradient`
 * mixin equivalent (`giselle/tokens/mixins.ts`) rather
 * than the reference app's proprietary `theme.mixins.bgGradient` (not part
 * of this package's own theme) or a second, divergent implementation of the
 * same technique; no app-specific asset-path config — an optional
 * `backgroundImageSrc` prop takes its place. A `backgroundImageSrcDark`
 * variant swaps in for dark mode via a plain CSS toggle (`theme.applyStyles`),
 * not a JS color-scheme read, so there's no hydration-mismatch flash.
 *
 * Sits behind page content (`pointer-events: none`, negative `z-index`) and
 * never causes overflow — position it inside a positioned ancestor
 * (`position: relative`) that defines the area it should fill.
 *
 * Reveals immediately on mount (`initial`/`animate`, no `whileInView`) rather
 * than waiting for scroll — this component is a page's very first,
 * above-the-fold content in every real usage, so gating its own entrance on
 * scrolling into view would be backwards.
 *
 * Built from this package's own existing `container`/`fade` motion-variant
 * factories for the decoration layer's entrance stagger — no ad-hoc
 * animation logic (each dot's own continuous float loop, and the center
 * accent's one-time grow-in, are separate animations layered underneath
 * that entrance). Uses `motion.div`, not `m.div`, so no `LazyMotion`
 * ancestor is required.
 *
 * @example
 * ```tsx
 * <Box sx={{ position: 'relative' }}>
 *   <HeroBackground backgroundImageSrc="/images/hero.webp" />
 *   <Box sx={{ position: 'relative' }}>Hero content</Box>
 * </Box>
 * ```
 *
 * **Quality status (18 Sep 2026):** DoD 23/27 · Best practices not re-audited — SonarQube not verified.
 * Decoration layer's literal shape/position/colour data corrected against
 * the real reference source, replacing earlier placeholder
 * values.
 */
declare const HeroBackground: React__default.ForwardRefExoticComponent<Omit<HeroBackgroundProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/** How far back an item sits: `near` is full size and opacity, `far` is smallest and faintest. */
type FloatingIconCloudDepth = 'near' | 'mid' | 'far';
/** An explicit position: `x` and `y` are percentages of the container's width and height from its centre, so ±50 is the edge. */
type FloatingIconCloudItemPosition = {
    x: number;
    y: number;
};
type FloatingIconCloudItemBase = {
    /** Accessible label: the image's `alt` text, or the icon node's `aria-label`. Also the tooltip. */
    label: string;
    /** Where this item sits, replacing its computed scatter position. */
    position?: FloatingIconCloudItemPosition;
    /** A short blurb shown in a rich tooltip on hover or focus; the item also becomes focusable. */
    description?: ReactNode;
    /** An icon beside the label in the rich tooltip; used only with a description. */
    tooltipIcon?: ReactNode;
    /** How the item floats in `float` mode; omit for the default up-and-down bob. */
    drift?: FloatingIconCloudDrift;
    /** Depth layer: scales and fades the item; omit for full size and opacity. */
    depth?: FloatingIconCloudDepth;
};
/** An item drawn from an image URL. */
type FloatingIconCloudImageItem = FloatingIconCloudItemBase & {
    /** Icon/logo image source — any URL the consumer's own asset supplies. */
    src: string;
    icon?: never;
};
/** An item drawn from a node, such as an icon component. */
type FloatingIconCloudNodeItem = FloatingIconCloudItemBase & {
    /** The icon to draw; it brings its own size. */
    icon: ReactNode;
    src?: never;
};
/** Scroll parallax per depth layer: a multiplier on the scroll-through percentage; negative moves up. */
type FloatingIconCloudParallax = Partial<Record<FloatingIconCloudDepth, number>>;
/** How a floating item drifts: up and down (`bob`), sideways (`sway`), or in a small circle (`orbit`). */
type FloatingIconCloudDrift = 'bob' | 'sway' | 'orbit';
/** `float` bobs forever; `static` scales in once as the item enters view. */
type FloatingIconCloudMotion = 'float' | 'static';
type FloatingIconCloudItem = FloatingIconCloudImageItem | FloatingIconCloudNodeItem;
type FloatingIconCloudProps = {
    /** Icon/logo items to scatter. Fully generic — no preset item list is bundled. */
    items: FloatingIconCloudItem[];
    /**
     * Seed for the deterministic pseudo-random layout. The same `items` +
     * `seed` always lays out identically; change it to reshuffle the cloud.
     * @default 1
     */
    seed?: number;
    /**
     * Motion mode; nothing animates for visitors who prefer reduced motion.
     * @default 'float'
     */
    motion?: FloatingIconCloudMotion;
    /** Scroll parallax per depth layer: `true` for the defaults, or per-layer multipliers. */
    parallax?: boolean | FloatingIconCloudParallax;
    /** MUI sx prop — forwarded to root element. */
    sx?: SxProps<Theme>;
};

/**
 * `FloatingIconCloud` scatters a fully generic set of icon/logo images
 * around a central focal point, each bobbing independently on an infinite
 * loop. Positioning is deterministic — the same `items` + `seed` always lay
 * out identically — driven entirely by `computeFloatingIconCloudPositions`,
 * a pure, independently-tested utility with no JSX.
 *
 * No preset item list is bundled; any consumer supplies its own icon set via
 * `items: { label, src }[]`. Each icon is wrapped in a `Tooltip` showing
 * `label` on hover/focus.
 *
 * @example
 * ```tsx
 * <FloatingIconCloud
 *   items={[
 *     { label: 'React', src: '/icons/react.svg' },
 *     { label: 'TypeScript', src: '/icons/typescript.svg' },
 *   ]}
 * />
 * ```
 *
 * **Quality status (17 Sep 2026):** DoD 26/27 · Best practices not re-audited
 */
declare const FloatingIconCloud: React__default.ForwardRefExoticComponent<FloatingIconCloudProps & React__default.RefAttributes<HTMLDivElement>>;

type TextSlotProps = {
    sx?: SxProps<Theme>;
};
/** Heading levels `SectionTitleAnimated`'s `titleComponent`/`titleVariant` accept. */
type SectionTitleAnimatedHeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
/** Which motion-variant factory drives the entrance animation. */
type SectionTitleAnimatedVariant = 'fade' | 'scale' | 'zoom';
/**
 * Direction accepted by `animationDirection`. `fade` and `zoom` accept the
 * 10-direction union (`FadeDirection`/`ZoomDirection`); `scale` accepts its
 * own 6-direction union. Pick a direction that matches `animationVariant`.
 */
type SectionTitleAnimatedDirection = FadeDirection | ScaleDirection | ZoomDirection;
type SectionTitleAnimatedProps = Omit<BoxProps, 'title'> & {
    /** Main heading text. */
    title: ReactNode;
    /** Short overline label rendered above the heading. */
    caption?: ReactNode;
    /** Supporting description text rendered below the heading. */
    description?: ReactNode;
    /**
     * Optional gradient accent word appended to `title`, matching the static
     * `SectionTitle`'s `txtGradient` behaviour.
     */
    txtGradient?: string;
    /** @default 'h2' */
    titleComponent?: SectionTitleAnimatedHeadingLevel;
    /** @default 'h2' */
    titleVariant?: SectionTitleAnimatedHeadingLevel;
    /** `sx` overrides for individual text slots. */
    slotProps?: {
        title?: TextSlotProps;
        caption?: TextSlotProps;
        description?: TextSlotProps;
    };
    /**
     * Motion-variant factory used for each slot's entrance animation.
     * @default 'fade'
     */
    animationVariant?: SectionTitleAnimatedVariant;
    /**
     * Direction passed to the chosen variant factory. Defaults per
     * `animationVariant` when omitted: `'inUp'` for `fade`/`zoom`, `'in'` for
     * `scale` (which doesn't accept the 10-direction union the other two share).
     */
    animationDirection?: SectionTitleAnimatedDirection;
    /** Distance in px for directional `fade`/`zoom` animations. Ignored by `scale`. */
    animationDistance?: number;
    /** Overrides the enter transition (duration/ease/delay) for every slot. */
    transitionIn?: Transition;
    /**
     * Framer-motion viewport intersection options for the scroll trigger.
     * Merged with defaults `{ once: true, amount: 0.3 }`.
     */
    viewport?: ViewportOptions;
};

/**
 * `SectionTitleAnimated` is the `/motion`-subpath animated counterpart to the
 * default (static) `SectionTitle`/`SectionCaption` pair: the same stacked
 * heading group, but each slot fades (or scales/zooms) into place once, the
 * first time it scrolls into the viewport.
 *
 * Built entirely from this package's existing motion-variant factories
 * (`fade`/`scale`/`zoom` for the per-slot entrance, `container` for the
 * stagger) — no ad-hoc animation logic. Uses `motion.div`, not `m.div`, so
 * no `LazyMotion` ancestor is required — consistent with every other
 * `/motion`-subpath export.
 *
 * ## Usage
 *
 * ```tsx
 * <SectionTitleAnimated
 *   caption="What we offer"
 *   title="Build better"
 *   txtGradient="faster"
 *   description="A set of tools that removes boilerplate and encodes best practices."
 * />
 * ```
 *
 * @see SectionTitle — the static (non-animated) default export.
 */
declare const SectionTitleAnimated: React__default.ForwardRefExoticComponent<Omit<SectionTitleAnimatedProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

interface UseScrollParallaxResult {
    /** Attach to the element whose scroll position drives the parallax. */
    ref: React__default.RefObject<HTMLDivElement | null>;
    /**
     * Five spring-smoothed `y` motion values, slowest → fastest
     * (`layers[0]` ±40px … `layers[4]` ±200px).
     *
     * Use only the layers you need — unused layers have no runtime cost.
     */
    layers: [
        MotionValue<number>,
        MotionValue<number>,
        MotionValue<number>,
        MotionValue<number>,
        MotionValue<number>
    ];
}

/**
 * Returns 5 spring-smoothed parallax `y` motion values driven by element scroll.
 *
 * Spring physics: `mass: 0.1, damping: 20, stiffness: 300`.
 * Each layer travels a different distance (±40 → ±200 px) as the element
 * scrolls through the viewport.
 *
 * @example
 * ```tsx
 * const { ref, layers } = useScrollParallax();
 * return (
 *   <div ref={ref}>
 *     <motion.div style={{ y: layers[0] }}>Back layer (slowest)</motion.div>
 *     <motion.div style={{ y: layers[2] }}>Mid layer</motion.div>
 *     <motion.div style={{ y: layers[4] }}>Front layer (fastest)</motion.div>
 *   </div>
 * );
 * ```
 */
declare function useScrollParallax(): UseScrollParallaxResult;

type HoverPhase = 'idle' | 'artistic' | 'portrait';
type PortraitDirection = 'forward' | 'left' | 'right' | 'up' | 'down' | 'up-left' | 'up-right' | 'down-left' | 'down-right';
type PortraitSource = {
    direction: PortraitDirection;
    src: string | readonly string[];
};
/** Shared transition descriptor used by all animated layers. */
type FadeTransition = {
    duration: number;
    ease?: readonly [number, number, number, number];
};
type FramerMotionConflictingEvents = 'onAnimationStart' | 'onAnimationEnd' | 'onAnimationIteration' | 'onDrag' | 'onDragStart' | 'onDragEnd' | 'onDragOver' | 'onDragEnter' | 'onDragLeave' | 'onDragExit' | 'onDrop';
type InteractiveHeroLogoProps = Omit<BoxProps, 'sx' | 'children' | 'ref' | FramerMotionConflictingEvents> & {
    /** sx applied to the inner content container (not the 3D-perspective root). */
    sx?: BoxProps['sx'];
    /** sx applied to the outermost perspective root Box. */
    rootSx?: BoxProps['sx'];
    frameSources?: readonly string[];
    artisticLogoSrc?: string;
    /**
     * Alt text shared by the original logo and artistic logo layers.
     * @default 'Logo'
     */
    logoAlt?: string;
    portraitSrc?: string;
    portraitSources?: readonly PortraitSource[];
    /** @default 'Portrait' */
    portraitAlt?: string;
    /**
     * Once the portrait has been activated, keep it on screen after the pointer
     * leaves, facing forward, instead of fading back to the logo.
     * @default false
     */
    persistPortrait?: boolean;
    /**
     * CSS selector for an ancestor that tracks the pointer instead of the logo's
     * own box, e.g. `'section'` to let the whole hero steer the portrait. The
     * portrait is still activated by hovering (or tapping) the logo itself.
     * Falls back to the logo's own box when nothing matches.
     */
    pointerAreaSelector?: string;
    children?: ReactNode;
};

/**
 * An interactive logo component with three hover phases:
 *
 * - **idle** — logo at rest; the real, theme-reactive logo (`children`, via
 *   `OriginalLogoLayer`) is visible — deliberately not the artistic overlay,
 *   since a static image can't reflect a consumer's active theme/branding
 *   (confirmed as a real defect: with the artistic overlay shown at rest,
 *   changing the consuming app's live color/typography settings had no
 *   visible effect on the logo at all, because the theme-reactive layer
 *   underneath was invisible until hover)
 * - **artistic** — on first hover; the artistic overlay fades in over the
 *   original logo as a special hover treatment
 * - **portrait** — after the activation delay, a directional portrait fills
 *   the space and tracks pointer position around the logo
 *
 * Supports frame-scrub animation via `frameSources`, directional portraits via
 * `portraitSources`, and respects `prefers-reduced-motion` throughout.
 *
 * `pointerAreaSelector` lets a larger ancestor (e.g. the whole hero section)
 * steer the logo and portrait; `persistPortrait` keeps an activated portrait on
 * screen after the pointer leaves. A tap on the logo (touch or pen) activates
 * the portrait at once, since touch has no hover.
 *
 * **Quality status (18 Sep 2026):** DoD 20/27 · Best practices not re-audited — SonarQube not verified · size-constant regression tests missing · JSDoc prop coverage incomplete (frameSources/artisticLogoSrc/portraitSrc/portraitSources) · inline MotionValue-based `style` object not extracted to a styles.ts factory · README has no distinct Library safety section · no explicit `displayName`
 */
declare function InteractiveHeroLogo({ sx, rootSx, frameSources, artisticLogoSrc, logoAlt, portraitSrc, portraitSources, portraitAlt, persistPortrait, pointerAreaSelector, children, ...other }: InteractiveHeroLogoProps): React.JSX.Element;

type HeroButtonItem = {
    /** Button label text. */
    label: string;
    /** Navigation target passed to MUI `Button` as `href`. */
    href: string;
    /**
     * MUI Button variant.
     * @default 'contained'
     */
    variant?: 'contained' | 'outlined' | 'text';
    /** Anchor `target`, e.g. `'_blank'` for an external link. Forwarded as-is. */
    target?: string;
    /**
     * Anchor `rel`, e.g. `'noopener'` — pair with `target="_blank"` per standard
     * security practice for links opening in a new tab. Forwarded as-is.
     */
    rel?: string;
    /** Icon before the label, forwarded to MUI `Button` as `startIcon`. */
    startIcon?: ReactNode;
    /** Icon after the label, forwarded to MUI `Button` as `endIcon`. */
    endIcon?: ReactNode;
};
type HeroButtonsRowProps = Omit<BoxProps, 'children'> & {
    /** Ordered list of button items to render. */
    items: HeroButtonItem[];
    /**
     * framer-motion props forwarded to the `motion.div` wrapper around each button.
     * Use variant-based animation (`variants`, `initial`, `animate`) or explicit
     * spring values here.
     */
    motionProps?: MotionProps;
};

/**
 * An animated row of CTA buttons for hero sections.
 *
 * Each button is wrapped in a `motion.div` so entrance animations can be
 * applied via `motionProps`. Pass variant-based animation values via
 * `motionProps` to stagger or fade in each button independently.
 *
 * ```tsx
 * import { fade } from '@littlebranches/giselle-mui/motion';
 *
 * <HeroButtonsRow
 *   items={[
 *     { label: 'View work', href: '#work' },
 *     { label: 'Contact', href: '#contact', variant: 'outlined' },
 *     { label: 'GitHub', href: 'https://github.com/…', target: '_blank', rel: 'noopener' },
 *   ]}
 *   motionProps={{ variants: fade('inUp', { distance: 24 }) }}
 * />
 * ```
 *
 * **Quality status (18 Sep 2026):** DoD 21/27 · Best practices not re-audited — button minWidth/height not named constants (no `.const.ts`/regression test); README has no distinct Library safety section; no explicit `displayName`/`forwardRef`; SonarQube not verified
 */
declare function HeroButtonsRow({ items, motionProps, sx, ...other }: HeroButtonsRowProps): React.JSX.Element;

type FloatingSubNavItem = {
    id: string;
    label: string;
    /** Icon to display inside the button. Pass a `<GiselleIcon />` or any `ReactNode`. */
    icon: ReactNode;
};
type FloatingSubNavProps = {
    /** Ordered list of items to display as icon buttons. */
    items: FloatingSubNavItem[];
    /**
     * The id of the currently active item.
     * When `null` the nav is hidden (slides out via `AnimatePresence` exit).
     */
    activeId: string | null;
    /** Called whenever the user presses a button. Always switches — never toggles. */
    onSelect: (id: string) => void;
    /**
     * When `true` the nav uses `position: sticky` within its parent container
     * instead of `position: fixed` relative to the viewport.
     *
     * @default false
     */
    sticky?: boolean;
};

/**
 * `FloatingSubNav` renders a compact pill of icon-only navigation buttons
 * that floats above the page content. Supports a **fixed** (viewport) variant
 * and a **sticky** (parent-contained) variant.
 *
 * **Quality status (17 Sep 2026):** DoD 24/27 · Best practices not re-audited
 */
declare function FloatingSubNav({ items, activeId, onSelect, sticky }: FloatingSubNavProps): React.JSX.Element;

type FloatingSideNavItem = {
    id: string;
    label: string;
    /** The tooltip on hover and focus, when it should say more than the label. @default the label */
    tooltip?: string;
    /** Icon to display above the label. Pass a `<GiselleIcon />` or any `ReactNode`. */
    icon: ReactNode;
};
type FloatingSideNavProps = {
    /** Ordered list of items to display as icon+label buttons. */
    items: FloatingSideNavItem[];
    /** Whether the nav is mounted; consumer-supplied, animates via `AnimatePresence`. */
    isVisible: boolean;
    /** Id of the currently active item, or `null`; independent of `isVisible`. */
    activeId: string | null;
    /** Called with `item.id` when the user presses an item. Always switches — never toggles. */
    onSelect: (id: string) => void;
    /**
     * Viewport width, in px, from which the nav is the left-hand column instead
     * of the bottom bar. Defaults to the theme's `xl` breakpoint (1536px). Use a
     * width where the column fits beside your content — e.g. 1440 beside a
     * 1200px container — and keep it at or above `lg`, where labels show. On a
     * screen shorter than `SHORT_VIEWPORT_MAX_HEIGHT`, the column uses smaller
     * items and is centred below the desktop header.
     * @default theme.breakpoints.values.xl
     */
    columnFrom?: number;
    /** MUI sx prop — forwarded to root element. */
    sx?: SxProps<Theme>;
};

/**
 * `FloatingSideNav` is a floating navigation pill whose placement depends on
 * the viewport: below `xl` (1536px) a horizontal bar centred at the bottom of
 * the viewport; from `xl` up a vertical column on the left edge, vertically
 * centred. The switch is CSS media queries, so there is no hydration flicker.
 * In the bar, items are square icon-only buttons (with a Tooltip standing in
 * for the label) below `lg`, and a stacked icon-above-label button at `lg`+;
 * the column always shows labels. Sizes are chosen so 9 items fit 320px.
 * `columnFrom` moves the bar-to-column switch to any width; on a short
 * screen the column uses smaller items and is centred below the header.
 * Only the entrance animation axis and Tooltip placement follow a
 * `useMediaQuery` (default: bar, so SSR and first paint match the bar).
 *
 * Props-only, no internal scroll tracking: the consumer supplies `isVisible`
 * and `activeId` from its own scroll-position logic, matching how
 * `FloatingSubNav` is built. The two are independent axes — the nav can be
 * mounted (`isVisible`) with no item active (`activeId={null}`).
 *
 * Three nested layers, not one — matching `FloatingSubNav`/`NavPill`'s own
 * split: an outer plain `Box` (`floatingSideNavWrapperSx`) owns the static
 * `position:fixed` placement and static centering `transform`; a
 * `motion.div` owns the enter/exit animation; the innermost `Box` (the real
 * `<nav>`, `floatingSideNavPillSx`) owns only visual styling. Framer-motion
 * manages `transform` directly for whatever it animates, so a static
 * centering transform on the *same* element as an animated one gets silently
 * discarded — this split is required, not stylistic (13 Sep 2026 fix).
 *
 * @example
 * ```tsx
 * <FloatingSideNav
 *   items={items}
 *   isVisible={scrolledPastHero}
 *   activeId={activeSectionId}
 *   onSelect={scrollToSection}
 * />
 * ```
 *
 * **Quality status (17 Sep 2026):** DoD 26/27 · Best practices not re-audited
 */
declare const FloatingSideNav: React__default.ForwardRefExoticComponent<FloatingSideNavProps & React__default.RefAttributes<HTMLElement>>;

/**
 * Icon size, in px, responsive across breakpoints. Controls the icon slot's `SvgIcon` width/height via its
 * `width: 1em; height: 1em` internal sizing rule (see `floatingSideNavIconSx`).
 */
declare const SIDE_NAV_ITEM_ICON_SIZE: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
};
/** A footprint scale: px per breakpoint, `xl` being the side column's (no bottom space). */
type SideNavFootprintScale = {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
};
/**
 * Distance, in px, from the viewport's bottom edge to the bar, per breakpoint.
 * `xl` is 0: from `xl` up the nav is a left-hand column, not a bottom bar.
 */
declare const SIDE_NAV_BOTTOM: SideNavFootprintScale;
/**
 * The bar's outer height, in px, per breakpoint: one item plus padding and
 * border on both sides. `xl` is 0: from `xl` up there is no bar.
 */
declare const SIDE_NAV_HEIGHT: SideNavFootprintScale;
/**
 * Total bottom clearance, in px, per breakpoint: the bar's height plus its
 * bottom margin. Pad the end of the page by this once so nothing is hidden
 * behind the bar. `xl` is 0: the side column takes no bottom space.
 */
declare const SIDE_NAV_BOTTOM_CLEARANCE: SideNavFootprintScale;
/** Distance, in px, from the viewport's left edge to the side column (from `xl` up). */
declare const SIDE_NAV_SIDE_LEFT = 20;
/** The side column's outer width, in px (from `xl` up): one 76px item plus padding and border. */
declare const SIDE_NAV_SIDE_WIDTH: number;
/** Distance, in px, from the viewport's left edge to the side column's right edge (from `xl` up). */
declare const SIDE_NAV_SIDE_RIGHT_EDGE: number;
/** Side length, in px, of each (square) item in the compact column. */
declare const SIDE_NAV_COMPACT_ITEM_SIZE = 64;
/** Icon size, in px, in the compact column. */
declare const SIDE_NAV_COMPACT_ICON_SIZE = 26;
/** Label font size, in px, in the compact column. */
declare const SIDE_NAV_COMPACT_LABEL_FONT_SIZE = 10;
/** The compact column's outer height, in px, for `count` items. */
declare const getSideNavCompactColumnHeight: (count: number) => number;

/** Media query: from `columnFrom` up. */
declare const floatingSideNavColumnQuery: (columnFrom: number) => string;
/**
 * Media query: the side column on a short screen (shorter than
 * `SHORT_VIEWPORT_MAX_HEIGHT`). The compact sizes below apply here.
 */
declare const floatingSideNavShortColumnQuery: (columnFrom: number) => string;

/** Every mark kind `DecorativeMark` knows how to render. */
type DecorativeMarkKind = 'corner-plus' | 'corner-x' | 'border-line' | 'triangle-left' | 'triangle-down' | 'dot';
/**
 * Props for `<DecorativeMark>` — one small geometric accent, positioned
 * entirely via `sx`. `kind` selects the shape; `vertical` is only
 * meaningful for `kind: 'border-line'`. Passthrough is deliberately limited
 * to `id`/`className`/`aria-*` — the selected `kind` renders either an
 * `<svg>` or a plain `<div>`, and each has its own incompatible event-handler
 * shape, so a generic full-element passthrough can't be typed safely across
 * both.
 */
interface DecorativeMarkProps extends AriaAttributes {
    kind: DecorativeMarkKind;
    /** Only meaningful for `kind: 'border-line'`. @default false */
    vertical?: boolean;
    /** Positions and sizes this mark. Required for anything beyond the default (unpositioned) placement. */
    sx?: SxProps<Theme>;
    id?: string;
    className?: string;
}

/**
 * One decorative element, positioned entirely via `sx` — an alias of
 * `DecorativeMarkProps`, imported from its new standalone home
 * rather than defined locally. Real usage across the sections that
 * inspired this shape never shares fixed offsets (an inset corner mark
 * here, a flush-to-the-edge one there), so a closed enum of preset
 * positions can't cover it.
 */
type DecorationElement = DecorativeMarkProps;

/** Heading levels `SectionTitle`'s `titleComponent`/`titleVariant` accept. */
type SectionTitleHeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

/**
 * The call to action rendered centred beneath the intro text.
 */
interface PageSubsectionIntroCta {
    /** Button text. */
    label: string;
    /** Link target. The consuming app supplies it, so it can point wherever its navigation needs. */
    href: string;
    /** End icon. @default a forward arrow, unless `startIcon` is set */
    icon?: ReactNode;
    /** Icon before the label, e.g. a brand mark. */
    startIcon?: ReactNode;
    /** Where the link opens. `_blank` also sets `rel="noopener"`. */
    target?: '_blank' | '_self';
}
/**
 * Props for `<PageSubsectionIntro>`.
 */
interface PageSubsectionIntroProps extends Omit<BoxProps, 'title' | 'children'> {
    /** Short overline label above the title. */
    caption?: ReactNode;
    /** Main heading text. Inside a `PageSubsection`, this heading labels the subsection. */
    title: ReactNode;
    /** Accent word appended to `title`, drawn with a fading gradient. */
    titleHighlight?: string;
    /** The intro's lead sentence, emphasised at full text strength. */
    leadText: ReactNode;
    /** Text after the lead sentence, dimmed. Omit it to render the lead alone. */
    restText?: ReactNode;
    /** The call to action. Omit it to render no button. */
    cta?: PageSubsectionIntroCta;
    /** Rendered tag for the title heading. Its visual size stays `h3`. @default 'h3' */
    titleComponent?: SectionTitleHeadingLevel;
    /**
     * `true` renders the default marks (a left-pointing triangle and a vertical
     * dashed line). `false` renders none. Pass an array to render a custom set.
     * @default true
     */
    decoration?: boolean | DecorationElement[];
    /** MUI sx prop: forwarded to the root element. */
    sx?: SxProps<Theme>;
}

/**
 * `PageSubsectionIntro` is the standard intro for a `PageSubsection`: a
 * two-column grid with a `SectionTitle` on one side and the intro text on the
 * other (the lead sentence emphasised, the rest dimmed), plus an optional call
 * to action centred beneath.
 *
 * - **Labelled region:** the title is a plain `h1`–`h6`, so an enclosing
 *   `PageSubsection` finds it and labels its `<section>` with it. No id or
 *   hook is involved. Outside one, it renders the same layout.
 * - **Entrance:** the intro text and CTA fade in as the intro scrolls into
 *   view, and stay still when the user prefers reduced motion.
 * - **Decoration:** a left-pointing triangle and a vertical dashed line by
 *   default, drawn with `DecorativeMark`. `decoration={false}` removes them;
 *   an array replaces them.
 *
 * Needs a framer-motion `LazyMotion` ancestor, like `MotionViewport`.
 *
 * @example
 * ```tsx
 * <PageSection title="Open Source">
 *   <PageSubsection
 *     intro={
 *       <PageSubsectionIntro
 *         title="Components"
 *         leadText="Accessible building blocks."
 *         cta={{ label: 'Browse components', href: '#components' }}
 *       />
 *     }
 *   >
 *     <ShowcaseStrip />
 *   </PageSubsection>
 * </PageSection>
 * ```
 *
 * **Quality status (28 Sep 2026):** DoD 24/27 · Best practices not audited
 */
declare const PageSubsectionIntro: React__default.ForwardRefExoticComponent<Omit<PageSubsectionIntroProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/** Palette colour key for the progress bar fill. */
type ScrollProgressColor = 'primary' | 'secondary' | 'info' | 'success' | 'warning' | 'error';
type ScrollProgressProps = Omit<BoxProps, 'children' | 'style'> & {
    /** Bar thickness in px. @default 4 */
    thickness?: number;
    /** Palette colour key. @default 'primary' */
    color?: ScrollProgressColor;
    /**
     * Scroll progress source (a 0–1 framer-motion `MotionValue`). When omitted,
     * the bar tracks the page's own vertical scroll position internally via
     * {@link useScrollProgress} — no wiring required to drop this in as-is.
     * Pass one explicitly (e.g. from `useScrollProgress('container')`) to track
     * a scrollable container instead of the whole page.
     */
    progress?: MotionValue<number>;
    sx?: SxProps<Theme>;
};
/** Scroll target for {@link useScrollProgress} — the whole document, or a scrollable container. */
type UseScrollProgressTarget = 'document' | 'container';
type UseScrollProgressReturn = {
    /** 0–1 scroll progress `MotionValue` for the chosen target. */
    scrollYProgress: MotionValue<number>;
    /** Attach to the scrollable container element when `target` is `'container'`. Unused for `'document'`. */
    elementRef: RefObject<HTMLDivElement | null>;
};

/**
 * `ScrollProgress` — a thin, fixed bar that fills left-to-right as the user
 * scrolls down the page.
 *
 * Owns its own scroll tracking: drop it in with no props and it tracks the
 * page's vertical scroll position via {@link useScrollProgress} internally.
 * Pass `progress` explicitly (e.g. from `useScrollProgress('container')`) to
 * drive it from a scrollable container instead of the whole document.
 *
 * @example
 * ```tsx
 * // Page-level — no wiring required
 * <ScrollProgress />
 *
 * // Container-scoped
 * const { scrollYProgress, elementRef } = useScrollProgress('container');
 * <Box ref={elementRef} sx={{ overflowY: 'auto', height: 400 }}>
 *   <ScrollProgress progress={scrollYProgress} sx={{ position: 'absolute' }} />
 *   {content}
 * </Box>
 * ```
 *
 * **Quality status (13 Sep 2026):** DoD 26/27 · Best practices not audited — `yalc` validation not run
 */
declare const ScrollProgress: React__default.ForwardRefExoticComponent<Omit<ScrollProgressProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/**
 * Tracks scroll position as a 0–1 `MotionValue`, via framer-motion's own
 * `useScroll()` — no manual `scroll` event listener, no `window.scrollY` math.
 *
 * `target: 'document'` (the default) tracks the whole page — attach nothing,
 * just call the hook. `target: 'container'` tracks a single scrollable
 * element instead — attach the returned `elementRef` to it.
 *
 * @example
 * ```tsx
 * // Page-level (default) — this is what `ScrollProgress` does internally
 * // when no `progress` prop is supplied.
 * const { scrollYProgress } = useScrollProgress();
 *
 * // Container-scoped
 * const { scrollYProgress, elementRef } = useScrollProgress('container');
 * return <Box ref={elementRef} sx={{ overflowY: 'auto' }}>{children}</Box>;
 * ```
 */
declare function useScrollProgress(target?: UseScrollProgressTarget): UseScrollProgressReturn;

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
interface HighlightCarouselProps extends Omit<BoxProps, 'children'> {
    cards: readonly HighlightCard[];
    /**
     * Which controls show, and where. With `'dots-below'`, `sx`, `ref` and any
     * other root props go to an outer wrapper that holds the card and the dots
     * below it.
     * @default 'overlay'
     */
    navigation?: HighlightCarouselNavigation;
    /**
     * The shown card's index, when something outside the carousel owns it (a stepper, say). Given, the carousel is
     * controlled: its arrows and dots only report the card they want through `onActiveIndexChange`, and the card
     * shown follows this prop. An index past either end wraps, so `-1` is the last card. Left out, the carousel
     * keeps the index itself, starting at the first card, as before.
     */
    activeIndex?: number;
    /**
     * Called with the index of the card the carousel wants to show, whenever an arrow or a dot picks one, whether or
     * not it is controlled. The index is always in range: stepping past either end wraps.
     */
    onActiveIndexChange?: (index: number) => void;
    /**
     * The card's width over height, such as `'4 / 3'`. Given, the card's height follows its width, so it is the same
     * shape at any width. Left out, the card keeps its fixed height of 570 px, as before.
     */
    ratio?: string;
}

/**
 * `HighlightCarousel` — a self-contained, one-at-a-time carousel for a set
 * of `HighlightCard`s. A standalone atom, exported from the package barrel:
 * originally built for `FeatureFlowSection`'s expanded detail panel, now
 * independent so other compositions (e.g. `TimelineTwoColumn`) can reuse it.
 *
 * Images crossfade only (never slide); the title/description text below slides
 * in directionally with the selected slide. A fixed gradient scrim sits
 * above the images so text stays legible regardless of slide content.
 *
 * `navigation` picks the controls: a counter and prev/next arrows over the
 * image's top-right corner (`'overlay'`, the default), or a row of dots
 * centred below the card (`'dots-below'`), where the current slide's dot
 * stretches into a pill and each dot jumps to its slide. The current slide is
 * announced politely when it changes.
 *
 * It keeps its own index by default. Pass `activeIndex` to control it from outside (a stepper that picks the card,
 * for example) and `onActiveIndexChange` to hear which card an arrow or a dot picked.
 *
 * **Quality status (18 Sep 2026):** DoD 18/27 · Best practices not re-audited — arrow icon size hardcoded (no `.const.ts`); inline `transition` object on `m.div` not extracted per Step 3b; README missing Library safety/Related; no Responsive story; roadmap.md not in Step 10b template format; SonarQube not verified
 */
declare const HighlightCarousel: React__default.ForwardRefExoticComponent<Omit<HighlightCarouselProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/** Where a photo comes from: a label, and the page it can be seen on. */
interface ImageCarouselCredit {
    /** The words of the credit, for example `Source: ORF`. */
    label: string;
    /** The page the photo comes from. Only an `http` or `https` address becomes a link; anything else is shown as plain text. */
    href: string;
}
/** One image of an `ImageCarousel`. */
interface ImageCarouselItem {
    /** A stable identifier: it stays when the image moves in the list. */
    id: string;
    /** The picture's address. */
    src: string;
    /** What the picture shows, for people who cannot see it. */
    alt: string;
    /** A few words: over the photo in the `'over'` look, above the caption under it in the `'below'` look. */
    title?: string;
    /** What the photo shows and when. Over the photo with `captionPlacement="over"`, under it otherwise. */
    caption?: string;
    /** Where the photo comes from: under the photo in the `'below'` look, inside it with the other words in the `'over'` look. */
    credit?: ImageCarouselCredit;
}
/**
 * Where the words of an image go:
 * - `'over'` — over the photo, on a dark veil, with the dots below (the look of the campaign site's hero). The photo is
 *   drawn as a decorative backdrop, so the title and caption carry the content.
 * - `'below'` — under the photo: its title (when it has one), its caption, then its credit; the dots under that. The
 *   photos crossfade and the words slide, as in the `'over'` look.
 */
type ImageCarouselCaptionPlacement = 'over' | 'below';
interface ImageCarouselProps extends Omit<BoxProps, 'children'> {
    /** The images, in order. An empty list draws nothing; one image draws no dots and no arrows. */
    items: readonly ImageCarouselItem[];
    /** The name of the carousel, for people who cannot see it. */
    label: string;
    /** @default 'below' */
    captionPlacement?: ImageCarouselCaptionPlacement;
    /**
     * Turns to the next image by itself after this many milliseconds. Off when left out. It stops for good as soon as the
     * visitor moves the carousel (an arrow, a dot, a key or a swipe), waits while they hover it or it has focus, and never
     * runs when they asked for reduced motion.
     */
    autoTurnMs?: number;
    /** Shows the previous and next arrows when there is more than one image. @default true */
    arrows?: boolean;
    /**
     * Width over height of the photo's frame, such as `'4 / 3'`, so its height follows its width. In the `'below'` look it
     * defaults to `'4 / 3'`. In the `'over'` look, left out, the frame keeps the fixed height of 570 px it has always had;
     * given, it follows the ratio like the other look, so both can be the same shape.
     */
    ratio?: string;
}

/**
 * `ImageCarousel` — a list of images shown one at a time, with dots, previous and next arrows, a swipe or drag, and the
 * arrow keys. Each image can carry a title, a caption and a credit that change with it.
 *
 * Two looks, by `captionPlacement`: the words over the photo on a dark veil (built on `HighlightCarousel`), or under the
 * photo (a frame cropped to `ratio`, its caption, its credit as a link, the dots). `autoTurnMs` turns it by itself:
 * it stops for good as soon as the visitor moves it, waits while they hover or focus it, and never runs with reduced
 * motion. No images draws nothing; one image draws no dots and no arrows.
 *
 * @example
 * <ImageCarousel
 *   label="Photos of the team"
 *   items={[{ id: 'a', src: '/a.jpg', alt: 'The team in the gym', caption: 'The team, 2008.' }]}
 * />
 */
declare const ImageCarousel: React__default.ForwardRefExoticComponent<Omit<ImageCarouselProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/**
 * Scroll-linked entrance transform for the image card as a whole — opacity,
 * y-offset, scale, and blur. Additive to the column's own per-image opacity
 * crossfade (keyed to `activeSrc`), which this does not affect. Each field
 * also accepts a plain value so callers outside a scroll-driven context
 * (stories, tests) can render the column at a fixed resting state.
 */
interface ImageRevealStyle {
    opacity: MotionValue<number> | number;
    y: MotionValue<number> | number;
    scale: MotionValue<number> | number;
    filter: MotionValue<string> | string;
}
/**
 * Where the column sticks, as a CSS `top`: a single value, or one per breakpoint.
 * The column is only sticky from `md`, so a single value applies from `md` up.
 */
type StickyImageColumnStickyTop = number | string | Partial<Record<Breakpoint, number | string>>;
interface StickyImageColumnProps extends Omit<StackProps, 'children'> {
    /** The src that should be fully visible right now. */
    activeSrc: string;
    /** In-flow src used purely to give the sticky column its natural height. */
    ghostSrc: string;
    /** Every src this column may ever show — all permanently mounted, crossfaded via opacity. */
    allSrcs: readonly string[];
    alt: string;
    /**
     * Scroll-progress-driven entrance transform. The consumer computes this
     * (e.g. via its own `useScroll`/`useTransform` wiring) from this column's
     * scroll-into-view position — this component only ever applies it.
     * @default { opacity: 1, y: 0, scale: 1, filter: 'none' } — fully revealed, at rest
     */
    revealStyle?: ImageRevealStyle;
    /**
     * Where the column sticks while the page scrolls past it. Raise it when the
     * card is offset upwards with a negative `top` in `sx`, so the stuck card
     * still clears a sticky header: e.g. `sx={{ top: -170 }}` with
     * `stickyTop={80 + 170}` keeps the card's top at 80px while stuck.
     * @default 80 (from md)
     */
    stickyTop?: StickyImageColumnStickyTop;
}

/**
 * `StickyImageColumn` — a sticky, scroll-aware image column that crossfades
 * between sources. Presentational only: all hover-stack/scroll-direction
 * timing and the `revealStyle` transform are computed by the consumer and
 * passed down — this component only ever applies them. A standalone atom
 * (originally built for `FeatureFlowSection`'s image column, now
 * independent of it).
 *
 * Every src in `allSrcs` is permanently mounted; only `activeSrc` is opaque.
 * This crossfades on `activeSrc` changes with no image remount/flicker.
 * `ghostSrc` renders invisibly in-flow purely to give the sticky column its
 * natural height, so `position: sticky` has room to travel within the tall
 * grid track next to it.
 *
 * `revealStyle` drives a scroll-linked entrance transform (opacity, y,
 * scale, blur) on the card's inner content. It's additive to the per-image
 * crossfade below: the whole card settles into place while whichever frame
 * is active still crossfades independently underneath. Applied one level in
 * from the card's own outer `Box` (which owns `stickyImageColumnCardSx`'s own
 * `transform: translateX(-50%)` centering) rather than on that outer `Box`
 * itself, so the two transforms don't collide.
 *
 * `stickyTop` moves where the column sticks (default 80px from md), e.g. to
 * balance a card raised with a negative `top` in `sx`.
 *
 * `sx` styles the inner image card specifically (border-radius, shadow,
 * background) — not the root sticky wrapper. All other passthrough props
 * (`className`, event handlers, `data-*`/`aria-*`, etc.) go to the root
 * `Stack` as usual.
 *
 * **Quality status (18 Sep 2026):** DoD 22/27 · Best practices not re-audited — README missing Library safety/Related sections; no Responsive story; roadmap.md not in Step 10b template format; SonarQube not verified
 */
declare const StickyImageColumn: React__default.ForwardRefExoticComponent<Omit<StickyImageColumnProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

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
interface DetailPanelProps extends Omit<BoxProps, 'children'> {
    /**
     * The currently-expanded item, or `null` when none is expanded. This
     * component is always mounted — it owns its own enter/exit animation and
     * layout-height transition internally, rather than the parent
     * conditionally rendering it.
     */
    item: DetailPanelItem | null;
    /**
     * Fires with the rendered panel's DOM node (and its item's id) once
     * mounted, and with `null` once it unmounts. Lets the parent scroll a
     * newly-expanded panel into view without holding a ref to this component
     * itself — there's no single stable root to ref, since which item is
     * showing changes over time and at most one is ever mounted.
     */
    onNodeRef?: (itemId: string, node: HTMLDivElement | null) => void;
    /**
     * Overrides what renders in the right column: called with the currently
     * expanded item. Defaults to the built-in `HighlightCarousel` (gated on
     * `item.highlightCards` being non-empty) when omitted — e.g. a
     * documentation consumer could render an `Accordion` per highlight card
     * instead of a one-at-a-time carousel. Always called when provided,
     * regardless of `item.highlightCards` — the consumer decides what "no
     * data" looks like.
     */
    renderHighlightPanel?: (item: DetailPanelItem) => ReactNode;
    /**
     * Which controls the built-in `HighlightCarousel` shows (see
     * `HighlightCarouselNavigation`). No effect with `renderHighlightPanel`.
     * @default 'overlay'
     */
    highlightNavigation?: HighlightCarouselNavigation;
    /**
     * Shows a stepped `longDescription` (an array of `DetailPanelStep`s) as a vertical stepper in the left column,
     * in place of the prose, after the metric cards. Each step opens to its text, with Back and
     * Next under it. The stepper and the carousel share what is shown: picking a step shows the card it names
     * (`step.card`), and the carousel's arrows or dots open the first step that names that card, or else the nearest
     * earlier one. Below `md` the carousel column is hidden and the open step shows its card under its text.
     * Items whose `longDescription` is not an array render as before. No effect with `renderHighlightPanel`.
     * @default false
     */
    highlightStepper?: boolean;
    /**
     * Palette colour the panel's background/border-top are tinted with.
     * @default 'primary'
     */
    detailPanelColor?: DetailPanelColorKey;
}

/**
 * `DetailPanel` — an expanded 2-column panel that animates open below a
 * grid or list when an item with expansion data is selected. A standalone
 * atom (originally built for `FeatureFlowSection`'s own expanded panel, now
 * independent of it and of its own const/styles/utils).
 *
 * Always mounted, regardless of `item`: owns its own `AnimatePresence`
 * enter/exit crossfade and the outer `m.div layout` height transition
 * between different items' panel heights. A consumer composing this as a
 * sibling of other absolutely/stickily-positioned content (rather than
 * nesting it inside that content's own stacking context) keeps a
 * higher-`zIndex` sibling free to out-rank this panel — relevant since
 * framer-motion's `layout` prop keeps a persistent, non-`'none'` `transform`
 * on this node even at rest, which makes it establish its own CSS stacking
 * context.
 *
 * Left column: icon + title, metrics grid, long description, technology
 * chips. Right column: the highlight-card carousel (when present), or
 * `renderHighlightPanel`'s own content when provided.
 *
 * `ref` is forwarded to the outer `m.div layout` wrapper: the one node that
 * stays mounted regardless of which item (or none) is currently showing.
 * This is distinct from `onNodeRef`, which targets the inner, per-item
 * content `Box` for scroll-into-view purposes — both coexist.
 *
 * **Quality status (18 Sep 2026):** DoD 18/27 · Best practices not re-audited — icon sizes hardcoded (no `.const.ts` entries/regression tests); inline `initial`/`animate`/`exit`/`transition` objects on `m.div` not extracted per Step 3b; README missing Library safety/Related; no Responsive story; roadmap.md not in Step 10b template format; SonarQube not verified
 */
declare const DetailPanel: React__default.ForwardRefExoticComponent<Omit<DetailPanelProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/** Props for `DetailPanelCardLink`. */
interface DetailPanelCardLinkProps extends Omit<LinkProps, 'href' | 'onClick' | 'children'> {
    /** The card to show, numbered from 1 as in the carousel's counter ("1/5"). */
    card: number;
    /** The words that link to the card. */
    children: ReactNode;
}

/**
 * `DetailPanelCardLink` — words in a stepper step's text that show a highlight card. A real
 * `<a href="#card-N">`, so it reads as a link to assistive tech. A plain click shows the card and keeps the open
 * step; a modified click (new tab) is left to the browser. Outside a `DetailPanel` stepper, or for a card the
 * panel does not have, it renders as its words alone.
 *
 * In a step's string content write `[words](#card-N)` instead; this component is for text that is a React node.
 */
declare const DetailPanelCardLink: React__default.ForwardRefExoticComponent<Omit<DetailPanelCardLinkProps, "ref"> & React__default.RefAttributes<HTMLAnchorElement>>;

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
 * Native button attributes this component's root can safely forward as-is —
 * everything except `onFocus`/`onClick`/`onMouseEnter` (fully owned already,
 * driven by `onHover`/`onSelect` instead) and `title`/`children` (`title` is
 * repurposed as this row's own heading text). `ButtonBase` renders as a
 * plain native button here (see #192 — the entrance animation moved to an
 * outer `m.div`), so there's no framer-motion handler-signature conflict to
 * account for.
 */
type SafeButtonProps = Omit<ComponentPropsWithoutRef<'button'>, 'onFocus' | 'onClick' | 'onMouseEnter' | 'title' | 'children'>;
/**
 * How a row is laid out: `'row'` (a full-width row with a large icon, title
 * and description) or `'tile'` (a compact paper tile with a tinted icon
 * square and the title only, meant to sit in a grid).
 */
type ExpandableRowVariant = 'row' | 'tile';
/** A row's state, as its props give it. */
interface ExpandableRowState {
    isSelected: boolean;
    isExpanded: boolean;
    /**
     * Whether this row has expansion data — gates the hover/press/selected/
     * current *visual* treatment. The row itself is a real, focusable
     * `ButtonBase` regardless of this value; a row without expansion data
     * just doesn't get an `onClick` handler and stays visually quiet.
     */
    expandable: boolean;
}
interface ExpandableRowProps extends SafeButtonProps {
    /** Solar icon name, rendered at the row's leading edge. */
    icon: string;
    title: string;
    description: string;
    /**
     * Whether this row is interactive: its item has expansion data (metrics,
     * technologies, highlight cards, or a long description), or the list around
     * it lets every row be selected (`ExpandableRowList`'s `selectionOnly`).
     * Every row is a real `ButtonBase` regardless of this value (see #198) — it
     * only gates the visual hover/press/selected/expanded treatment and whether
     * `onSelect` is wired.
     */
    expandable: boolean;
    /** Persistent: this is the last-clicked item (only meaningful when `expandable`). */
    isSelected: boolean;
    /** This item's detail panel is currently open (only meaningful when `expandable`). */
    isExpanded: boolean;
    /** Fires on mouse enter — makes this the previewed item. */
    onHover: () => void;
    /** Fires on focus — makes this the previewed item (keyboard equivalent of `onHover`). */
    onFocus: () => void;
    /** Fires on click. Only wired when `expandable` — never called otherwise. */
    onSelect: () => void;
    /**
     * `'tile'` renders a compact tile: a tinted icon square and the title,
     * without the description.
     * @default 'row'
     */
    variant?: ExpandableRowVariant;
    /**
     * `'toggle'`: a toggle button whose `aria-pressed` is `isSelected`.
     * `'tab'`: a `tab` whose `aria-selected` is `isSelected`, for a list that is a
     * `tablist` (`ExpandableRowList`'s `selectionOnly`); the list owns its ids,
     * `tabIndex` and arrow keys.
     * @default 'toggle'
     */
    selectionRole?: 'toggle' | 'tab';
    /**
     * The palette colour a tile's icon square uses. Only read when `variant` is
     * `'tile'`.
     * @default 'primary'
     */
    tint?: PaletteColorKey;
    /**
     * This row's id within an enclosing `StateGroup`: while another member is
     * current, this row dims. Without it, the row takes no part in a group.
     */
    stateGroupId?: string;
    /** MUI sx prop: merged with the row's own computed styles. */
    sx?: SxProps<Theme>;
}

/**
 * `ExpandableRow` — one row in an expandable list, e.g. a description
 * column paired with a detail panel. Always a real, focusable `ButtonBase`
 * — including items with no expansion data (`expandable: false`):
 * clicking/activating those does nothing (no `onClick` wired), but they
 * stay a genuine button rather than a different element type, since
 * hovering or focusing any row (expandable or not) can still drive other
 * state elsewhere in the consumer (e.g. `FeatureFlowSection`'s image
 * column — see #198). `expandable` only gates the *visual*
 * hover/press/selected/current treatment in `expandableRowSx`. A
 * standalone atom, independent of any specific consumer's const/styles.
 *
 * Its states come from the interactive-state standard (`interactiveStateSx`):
 * the selected or expanded row is **current** (raised, z12 and a 2px lift), a
 * selected tab is also **selected** (tinted), and with `stateGroupId` inside a
 * `StateGroup` it **dims** while another member is current. No state draws a
 * border or an accent; keyboard focus shows the theme's focus ring.
 *
 * The entrance fade lives on an outer `m.div`, not on `ButtonBase` itself
 * (see #192). Framer-motion leaves a permanent inline `style="opacity: 1"`
 * on whatever element plays a `variants` animation, and an inline style
 * always beats a class-based `:hover`/`:active` rule — animating a separate
 * wrapper keeps that residual style off the interactive element entirely,
 * so `expandableRowSx`'s hover/active opacity works with a plain rule.
 *
 * `selectionRole: 'tab'` makes it a `tab` (`aria-selected`) rather than a toggle
 * button (`aria-pressed`), for a list that is a `tablist`.
 *
 * `variant: 'tile'` renders the same button as a compact tile for a grid: a
 * tinted icon square and the title only. The description is left out, since
 * the consumer's preview panel (e.g. `FeatureFlow`'s right panel) shows it.
 *
 * **Quality status (18 Sep 2026):** DoD 20/27 · Best practices not re-audited — leading icon size hardcoded (no `.const.ts`/regression test); README missing Library safety/Related; no Responsive story; roadmap.md not in Step 10b template format; SonarQube not verified
 */
declare const ExpandableRow: React__default.ForwardRefExoticComponent<ExpandableRowProps & React__default.RefAttributes<HTMLButtonElement>>;

interface ExpandableRowListProps {
    caption?: string;
    title?: string;
    /** Gradient-accent word appended after `title`, rendered on its own span. */
    txtGradient?: string;
    description?: ReactNode;
    items: readonly DetailPanelItem[];
    selectedItemIndex: number;
    expandedItemId: string | null;
    /** Fires on hover or focus of a row — makes it the previewed item. */
    onItemHover: (index: number) => void;
    /** Fires on click of an expandable row, or of any row with `selectionOnly`. */
    onItemSelect: (item: DetailPanelItem, index: number) => void;
    /**
     * Resets the previewed item back to the last-selected one. Fires on
     * mouse-leave of the row group, or once keyboard focus truly leaves it
     * (not when it moves from one row to the next within it).
     */
    onLeave: () => void;
    /**
     * `'tile'` lays the items out as compact tiles in a grid (one column on
     * phones, two from `sm`), each with the next palette colour as its tint.
     * @default 'row'
     */
    variant?: ExpandableRowVariant;
    /**
     * Whether the other rows dim while one is current. The dimming veil is painted in the page's colour, so on a section
     * with its own backdrop it shows as a fill: turn this off there.
     * @default true
     */
    dimOthers?: boolean;
    /**
     * Every row can be selected, whether or not its item has expansion data, and
     * `onItemSelect` fires for each. For a caller whose rows only select and open
     * nothing (it passes `expandedItemId: null`), so no row is inert.
     * @default false
     */
    selectionOnly?: boolean;
    /**
     * With `selectionOnly`: the start of the tabs' ids (`<prefix>-tab-<index>`) and
     * of the panel they control (`<prefix>-panel`), so the caller can give its panel
     * that id and name it by the selected tab (`selectionTabId`, `selectionPanelId`).
     * Without it, the list makes its own.
     */
    tabIdPrefix?: string;
    /** With `selectionOnly`: the tab list's accessible name. Without it, `title` names it, if there is one. */
    tabsLabel?: string;
}

/**
 * `ExpandableRowList` — an optional section title followed by a list of
 * `ExpandableRow`s, wiring each row's hover/focus/click callbacks to
 * index-based state the caller owns (`selectedItemIndex`, `expandedItemId`). A standalone atom (originally built for
 * `FeatureFlowSection`'s description column, now independent of it).
 *
 * `variant: 'tile'` renders the same items as compact tiles in a grid, each
 * taking the next palette colour as its tint (`tileTintAt`).
 *
 * The rows are a `StateGroup` (the interactive-state standard): while one row
 * is current (selected, or its detail panel open), the other rows dim. Tiles
 * keep full opacity; their current tile just raises.
 *
 * `selectionOnly` makes every row selectable, with or without expansion data,
 * for a caller whose rows only select and never open anything. The rows are then
 * a `tablist` (WAI-ARIA tabs, manual activation): each row a `tab` with
 * `aria-selected`, controlling the caller's panel (`tabIdPrefix`). The selected
 * tab is the one Tab stop; arrow keys, Home and End move focus between tabs, and
 * click, Enter or Space selects one. Hover and focus only highlight a row.
 *
 * **Deliberately fragment-rooted, no `forwardRef`/`sx`/`...other`.** Unlike
 * the standalone atoms it composes (`ExpandableRow`), a single
 * positionable/stylable unit, this component's `SectionTitle` and row-list
 * `Stack` are meant to flow directly into a caller's own layout as siblings
 * — wrapping them in a single root would add API surface nothing uses and
 * change how they sit in that layout for no benefit. If a real styling need
 * ever appears, that's the trigger to revisit this, not before (mirrors the
 * codebase's own "don't promote speculatively" rule for shared components).
 *
 * **Quality status (18 Sep 2026):** DoD 20/27 · Best practices not re-audited — SonarQube not verified · JSDoc prop coverage incomplete · README missing Library safety/Related sections · roadmap.md not in the Step 10b template format · onBlur group-exit check not extracted to utils · no Responsive story
 */
declare function ExpandableRowList({ caption, title, txtGradient, description, items, selectedItemIndex, expandedItemId, onItemHover, onItemSelect, onLeave, variant, dimOthers, selectionOnly, tabIdPrefix, tabsLabel, }: ExpandableRowListProps): React.JSX.Element;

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
/** One labelled group of cards, matched to the item's cards by title. */
interface FeatureFlowCardGroup {
    /** Shown above the group's cards. */
    label: string;
    /** Titles of the cards in this group. Cards keep the item's own order within the group. */
    cardTitles: readonly string[];
}
interface FeatureFlowCardAccordionListProps extends Omit<BoxProps, 'children'> {
    /** The expanded item — the `renderHighlightPanel` argument. Only its `highlightCards` are read. */
    item: Pick<DetailPanelItem, 'highlightCards'>;
    /** Paragraphs per card, keyed by card title. A card with none shows its `description`. Strings render as inline markdown. */
    paragraphs?: Readonly<Record<string, readonly ReactNode[]>>;
    /** Labelled groups, in order; ungrouped cards follow, unlabelled. A lone group shows no label. */
    groups?: readonly FeatureFlowCardGroup[];
    /** Renders each card's link when it has an `href`. Defaults to a plain anchor. */
    renderLink?: FeatureFlowCardLinkRenderer;
    /** Renders something before each card's name. @default a `ProvenanceIcon` for a card with `provenance` */
    renderAdornment?: FeatureFlowCardAdornmentRenderer;
    /**
     * Visible content of each card's link.
     * @default 'Learn more'
     */
    linkLabel?: ReactNode;
    /**
     * Replaces every accordion's expand icon (e.g. a chevron).
     * @default the theme's plus/minus icon
     */
    expandIcon?: ReactNode;
}

/**
 * Renders an expanded feature-flow item's highlight cards as accordions, one open at a time,
 * for `FeatureFlowSection`'s `renderHighlightPanel`.
 */
declare const FeatureFlowCardAccordionList: React__default.ForwardRefExoticComponent<Omit<FeatureFlowCardAccordionListProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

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

/** A theme palette colour by name, such as `'primary.main'` or `'common.white'`. */
type PaletteToken = string;

/** What a skill's run leaves on the belt. */
type OutcomePackageKind = 'question' | 'doc' | 'ticket' | 'code' | 'diff' | 'pr';
/** A theme palette colour by name, such as `'primary.main'` or `'background.paper'`. */
type OutcomePackageToken = PaletteToken;
/**
 * One shape of a package's drawing, in package units (`OUTCOME_PACKAGE_WIDTH`
 * by `OUTCOME_PACKAGE_HEIGHT`, the top left at the origin). Colours are theme
 * palette tokens, never colour values.
 */
interface OutcomePackageShape {
    /** The path, in absolute commands. */
    d: string;
    /** A filled shape. Omit for an outline. */
    fill?: OutcomePackageToken;
    /** A stroked shape. Omit for a solid one. */
    stroke?: OutcomePackageToken;
    /** @default OUTCOME_PACKAGE_MARK_WIDTH */
    strokeWidth?: number;
}
/** How one kind of package looks when the consumer sets nothing. */
interface OutcomePackageKindSpec {
    /** The shape of the body: a plain card, or a ticket with a notch in each side. */
    outline: 'card' | 'ticket';
    /** The body's palette token. */
    body: OutcomePackageToken;
    /** The palette token of the marks drawn on the body (lines and glyph), or their main colour. */
    mark: OutcomePackageToken;
    /** The marks on the body, drawn in `mark` (a colour given as `mark` is replaced by the consumer's `markColor`). */
    marks: (mark: OutcomePackageToken) => OutcomePackageShape[];
}
/**
 * Props for `<OutcomePackage>`. Rest props, `sx` and `ref` go to the root `svg`. `size` sets the width and height,
 * so the `svg`'s own `width` and `height` are left out.
 */
interface OutcomePackageProps extends Omit<BoxProps<'svg'>, 'children' | 'ref' | 'color' | 'width' | 'height'> {
    /** What the package is: picks the body's outline and the marks on it. */
    kind: OutcomePackageKind;
    /**
     * Its width, the height following its proportions. Leave it out: every package is drawn at the standard
     * `OUTCOME_PACKAGE_SIZE`. A scene that draws in its own units passes the width that lands on that size on screen.
     * @default OUTCOME_PACKAGE_SIZE
     */
    size?: number;
    /**
     * An icon for what the package holds, as an Iconify id (`solar:ticket-bold-duotone`): drawn centred on the body in
     * the mark colour, in place of the kind's own marks. The kind still sets the shape and the colours.
     */
    icon?: string;
    /** The body's palette token. @default the kind's own, from `OUTCOME_PACKAGE_KINDS` */
    color?: OutcomePackageToken;
    /** A second palette token: with it the body fades from `color` at the top to this at the bottom. */
    gradientTo?: OutcomePackageToken;
    /** The palette token of the marks. @default the kind's own */
    markColor?: OutcomePackageToken;
    /** The palette token of the outline drawn round the body. Nothing is drawn with a `borderWidth` of 0. */
    borderColor?: OutcomePackageToken;
    /** The outline's width in package units. @default 0 */
    borderWidth?: number;
    /** The body's corner radius in package units; it can't be more than the body allows. @default OUTCOME_PACKAGE_CORNER_RADIUS */
    cornerRadius?: number;
    /** From 0 to 1, over the whole package. @default 1 */
    opacity?: number;
    /** The accessible name. The package is decorative (hidden from assistive technology) without one. */
    title?: string;
}

/**
 * `OutcomePackage` draws one package: what a skill's run leaves on the belt
 * (a question, a document, a ticket, code, a diff or a pull request).
 *
 * - **Colour.** Every colour is a theme palette token, resolved from the
 *   active theme, so a package follows the theme and its colour scheme.
 *   Give `color` and `markColor` to recolour it, `gradientTo` to fade its
 *   body, `borderColor` and `borderWidth` for an outline.
 * - **Shape.** `cornerRadius` rounds or squares the body; a ticket keeps its
 *   notches. It is drawn at the standard `OUTCOME_PACKAGE_SIZE`; `size` is only for a scene that draws it in its
 *   own units to land on that size on screen.
 * - **Decorative unless named.** Without a `title` the drawing is hidden from
 *   assistive technology, as the scene that shows it says what it means.
 */
declare const OutcomePackage: React__default.ForwardRefExoticComponent<OutcomePackageProps & React__default.RefAttributes<SVGSVGElement>>;

/** The package's proportions, in package units: every shape is drawn in a box this size. */
declare const OUTCOME_PACKAGE_WIDTH = 46;
declare const OUTCOME_PACKAGE_HEIGHT = 38;
/** @default for `cornerRadius`, in package units. */
declare const OUTCOME_PACKAGE_CORNER_RADIUS = 6;
/** Every kind of package, in the order a flow tends to make them. */
declare const OUTCOME_PACKAGE_KIND_ORDER: readonly OutcomePackageKind[];

/**
 * How each kind of package looks when the consumer sets nothing: its outline,
 * its colours (theme palette tokens) and its marks. A kind is data, so a new
 * kind is a new entry. The paper kinds are white in every colour scheme, so they
 * stand out on a dark belt as well as a light one.
 */
declare const OUTCOME_PACKAGE_KINDS: Record<OutcomePackageKind, OutcomePackageKindSpec>;

/**
 * What a gear meshes with, above it in the hierarchy: another gear (`teeth`), or a
 * belt, a rack of teeth in a line (no `teeth`). `toothThickness` is how much thicker
 * than the standard fit its teeth are, in modules, as drawn.
 */
interface MeshParent {
    teeth?: number;
    toothThickness?: number;
}
/** What a gear meshes with: the parent that drives it and the gear it drives. Either, both or neither. */
interface MeshNeighbours {
    /** The gear or belt above it: its gaps are what this gear's teeth must fit. */
    parent?: MeshParent;
    /** A gear below it, which it leaves room for: this gear's teeth are kept thin enough that the child can still fit. */
    child?: {
        teeth: number;
    };
}
/** How a gear's teeth fit the gaps of the gear or belt it meshes with, and the room it leaves the gear it drives. */
interface ToothFit {
    /** What was asked for, in modules: the default for a gear that meshes with a parent when none was given. */
    requested: number;
    /** What is drawn, in modules: the request, kept within the limits of a tooth and within `max`. It can never overlap. */
    thickness: number;
    /** The thickest the teeth can be here, in modules: the parent's gaps and the room the child needs both count. */
    max: number;
    /** Whether what was asked for fits. */
    fits: boolean;
    /** How far past `max` the request is, in modules; 0 when it fits. */
    overBy: number;
    /** Whether any allowed thickness fits: false when the neighbours' teeth leave no room at all. */
    possible: boolean;
}

/**
 * The whole number of teeth of the cog whose pitch radius is nearest `radius` at this tooth size, never fewer
 * than `GEAR_MIN_TEETH`. A cog grows one tooth at a time, `module / 2` units of radius for each, so a radius
 * between two sizes snaps to the nearer one and the teeth keep their size and spacing.
 */
declare const teethForRadius: (radius: number, module: number) => number;
/**
 * The thickest teeth, in modules, that a gear of `teeth` teeth can have and still
 * mesh with its `parent` (a gear, or a belt) without its teeth touching the
 * parent's at any moment of the turn, given the thickness the parent's teeth have.
 * It is found from the outlines that are drawn, turned through `GEAR_MESH_PHASES`
 * moments of one tooth, and looked at once for each pair.
 *
 * The limit shrinks as the parent's teeth get thicker and, a little, as the gear
 * gets bigger. It is at least `GEAR_TOOTH_THICKNESS_MIN` (see `resolveToothFit` for
 * whether any thickness fits) and never more than `GEAR_TOOTH_THICKNESS_MAX`.
 */
declare function maxMeshToothThickness(teeth: number, module: number, parent: MeshParent): number;
/**
 * The thickest teeth a parent (a gear of `parentTeeth` teeth, or a belt when that
 * is left out) can have and still leave room for a gear of `childTeeth` teeth with
 * the thinnest teeth allowed. A parent thicker than this would leave the child no
 * thickness that fits.
 */
declare function maxParentToothThickness(parentTeeth: number | undefined, module: number, childTeeth: number): number;
/**
 * The thickness a gear's teeth get by default when it meshes with a parent: the
 * thickest that fits, less `GEAR_MESH_FIT_MARGIN`, so the teeth fill the parent's
 * gaps as fully as they can without touching. A belt's teeth are always filled
 * this way. A gear no smaller than its parent keeps the standard tooth, 0.
 */
declare function meshedToothThickness(teeth: number, module: number, parent: MeshParent): number;
/**
 * How a gear's teeth fit, and the thickness to draw them with. `requested` is the
 * thickness asked for; leave it `undefined` for the default (the thickest that
 * fits a parent, or the standard tooth with no parent).
 *
 * `max` is the thickest the teeth can be here: the point where they would touch
 * the parent's, less `GEAR_MESH_FIT_MARGIN`, and the same for the room the child
 * below needs. The thickness drawn is the request held within the limits of a
 * tooth and within `max`, so a request past the limit is drawn at the limit, never
 * overlapping, and `fits` says it was past.
 */
declare function resolveToothFit(teeth: number | undefined, module: number, requested: number | undefined, neighbours?: MeshNeighbours): ToothFit;

/** Which way a cog turns on screen. */
type CogSpinDirection = 'clockwise' | 'counterclockwise';
/** A cog that turns on its own. */
interface CogSpin {
    /** How fast it turns, in degrees per second. Nothing turns at 0. */
    speed: number;
    /** @default 'clockwise' */
    direction?: CogSpinDirection;
}
/**
 * The shape and look of a cog, as `<Cog>` (its own `svg`) and `<CogShape>`
 * (inside a scene's `svg`) both take it. Sizes are in scene units: a unit is a
 * pixel until a scene scales its `svg`.
 */
interface CogAppearanceProps {
    /**
     * How many teeth; a whole number, at least `GEAR_MIN_TEETH`. The pitch radius is `teeth * module / 2`.
     * @default COG_DEFAULT_TEETH, unless `radius` is given
     */
    teeth?: number;
    /**
     * The cog's pitch radius, in units, in place of `teeth`: the cog gets the whole number of teeth nearest that
     * radius, so its teeth keep the same size and spacing and a bigger radius means more of them. A cog grows
     * `module / 2` units of radius for each tooth, so a radius between two sizes snaps to the nearer one. It wins
     * over `teeth`.
     */
    radius?: number;
    /** The tooth size. Cogs and belts mesh only when theirs match. @default GEAR_DEFAULT_MODULE */
    module?: number;
    /** Where the cog is turned to, in degrees clockwise: 0 has a tooth straight up. @default 0 */
    rotation?: number;
    /** Set to make the cog turn on its own, starting from `rotation`. Still under reduced motion. */
    spin?: CogSpin;
    /** The body's palette token. @default COG_DEFAULT_COLOR */
    color?: PaletteToken;
    /** A second palette token: the body fades from `color` at the top to this at the bottom. It turns with the cog. */
    gradientTo?: PaletteToken;
    /** The palette token of the outline drawn round the teeth. Nothing is drawn with a `borderWidth` of 0. */
    borderColor?: PaletteToken;
    /** The outline's width in units. @default 0 */
    borderWidth?: number;
    /**
     * The palette token of a border drawn outside the body only: it follows the outline of the teeth exactly, sharp
     * corners and all, and the edge of the hole too, where it lies inside the hole. It is never drawn on the body. It
     * sits behind the body, so `borderColor` and the body are drawn over it. Nothing is drawn with an
     * `outerBorderWidth` of 0.
     */
    outerBorderColor?: PaletteToken;
    /** How far the outer border reaches out from the body, round the teeth and into the hole, in units. The cog's own size does not change. @default 0 */
    outerBorderWidth?: number;
    /**
     * Measure `outerBorderWidth` in CSS pixels on screen instead of units, whatever the drawing's scale and the cog's own
     * `scale` (SVG `vector-effect: non-scaling-stroke`): for a keyboard focus ring that must keep the theme's width.
     * The halo, if any, stays in units. @default false
     */
    outerBorderNonScaling?: boolean;
    /**
     * A line just outside the outer border, `width` units wide, in its own palette token: a two-colour outline whose
     * outer colour can contrast with what is behind the cog where the border's own colour cannot. Drawn only with the
     * outer border.
     */
    outerBorderHalo?: {
        color: PaletteToken;
        width: number;
    };
    /** From 0 to 1, over the whole cog. @default 1 */
    opacity?: number;
    /**
     * From 0 to 1, over the body only: the outer border and anything drawn on the cog (its children) keep their own
     * opacity, so a faded cog's number stays as readable as before. @default 1
     */
    bodyOpacity?: number;
    /** The hole through the middle, as a share of the pitch radius; 0 for none. @default COG_DEFAULT_HOLE */
    hole?: number;
    /**
     * How much thicker each tooth is than the standard fit, in modules, measured at the pitch circle (a negative
     * number is thinner). Only the teeth change: the cog is the same size.
     *
     * With `mesh.parent` (the cog or belt it meshes with) the default is the thickest that fits that parent's gaps,
     * so a smaller cog fills them as fully as it can, and a request past that limit is drawn at the limit: a cog's
     * teeth never overlap what it meshes with. Without a parent the default is 0, the standard tooth.
     */
    toothThickness?: number;
    /**
     * What the cog meshes with, so its teeth can fit. `parent` is the cog or belt above it (leave out `teeth` for a
     * belt) and the thickness its teeth have; `child` is a cog below it, which this cog leaves room for.
     */
    mesh?: MeshNeighbours;
}
/** Props for `<CogShape>`. Rest props go to the `g` that places the cog. */
interface CogShapeProps extends CogAppearanceProps, Omit<SVGProps<SVGGElement>, 'ref' | 'children' | 'color' | 'opacity' | 'rotate' | 'transform' | 'radius'> {
    /** The x of the cog's centre in the scene, in units. @default 0 */
    cx?: number;
    /** The y of the cog's centre in the scene, in units. @default 0 */
    cy?: number;
    /** How big the cog is drawn, about its own centre: 1 is its true size. Its teeth shrink with it, so a scaled cog no longer meshes. @default 1 */
    scale?: number;
    /** Drawn at the cog's centre, in the hole, and does not turn with the cog (a number, a name). */
    children?: ReactNode;
}

/** Props for `<Cog>`. Rest props, `sx` and `ref` go to the root `svg`. */
interface CogProps extends CogAppearanceProps, Omit<BoxProps<'svg'>, 'children' | 'ref' | 'color' | 'opacity' | 'rotate' | 'radius'> {
    /** The width in pixels; the cog is round, so the height is the same. @default the cog's own width, in units */
    size?: number;
    /** Drawn at the cog's centre, in the hole, in cog units (the centre is 0, 0). It does not turn with the cog. */
    children?: ReactNode;
    /** The accessible name. The cog is decorative (hidden from assistive technology) without one. */
    title?: string;
}

/**
 * `Cog` draws one cog in an `svg` of its own. It is the atom the engine-room
 * scene is built from: the flow cog and every skill cog are cogs, and a belt
 * meshes with them.
 *
 * - **Sharp teeth of a fixed size.** `teeth` sets how many (or `radius` does, at
 *   the nearest whole tooth), and `module` how big each is. A cog with fewer teeth is smaller, not finer, so cogs of one
 *   module always mesh.
 * - **Configurable.** Its colours (theme palette tokens: `color`, `gradientTo`,
 *   `borderColor`, `outerBorderColor`), `borderWidth`, `outerBorderWidth`, `opacity`, `bodyOpacity`, `hole`, `toothThickness`,
 *   `rotation` and `spin` (speed and direction).
 * - **Colour.** Every colour is a theme palette token, so a cog follows the
 *   theme and its colour scheme.
 * - **Decorative unless named.** Without a `title` the drawing is hidden from
 *   assistive technology; the scene that shows it says what it means.
 *
 * To put several cogs in one `svg`, use `CogShape`.
 */
declare const Cog: React__default.ForwardRefExoticComponent<CogProps & React__default.RefAttributes<SVGSVGElement>>;

/**
 * `CogShape` draws one cog as SVG `g` content, centred on (`cx`, `cy`), so a
 * scene can put many cogs in one `svg` and one coordinate system. `<Cog>` is
 * the same drawing in an `svg` of its own.
 *
 * - **Sharp teeth.** Every tooth is a trapezoid with a flat top and root and
 *   straight flanks; nothing is rounded.
 * - **Tooth size is the module.** The pitch radius is `teeth * module / 2`,
 *   so a cog with fewer teeth is a smaller cog with the same size of tooth,
 *   and any two cogs (or a belt) of one module can mesh.
 * - **Teeth that fit.** Tell it what it meshes with (`mesh`) and its teeth
 *   default to the thickest that fits that parent's gaps; a `toothThickness`
 *   past that limit is drawn at the limit, so its teeth never overlap. It says
 *   how they fit in `data-tooth-fit`: `ok`, `too-thick` (the request was past
 *   the limit) or `no-room` (no thickness fits).
 * - **Colour.** Every colour is a theme palette token, resolved from the
 *   active theme, so a cog follows the theme and its colour scheme.
 * - **Turning.** `rotation` turns it to an angle; `spin` sets it turning on its
 *   own from there. The `children` sit in the hole and do not turn with it.
 * - **Reduced motion.** A spinning cog holds still at `rotation`; it follows
 *   framer-motion's `MotionConfig` `reducedMotion` setting, which defaults to
 *   the user's preference.
 */
declare const CogShape: React__default.ForwardRefExoticComponent<CogShapeProps & React__default.RefAttributes<SVGGElement>>;

/** An opaque colour's red, green and blue channels, each 0–255. */
type Rgb = readonly [number, number, number];

/**
 * What a belt is drawn on: the opaque colours behind it in a colour scheme (every stop of a gradient), given that
 * scheme's raw palette and its name. The belt picks its body and edge to stand out from every one of them.
 */
type ConveyorBeltBackdrop = (palette: object, scheme: 'light' | 'dark') => readonly Rgb[];
/**
 * The shape and look of a conveyor belt, as `<ConveyorBelt>` (its own `svg`)
 * and `<ConveyorBeltShape>` (inside a scene's `svg`) both take it. Sizes are in
 * scene units: a unit is a pixel until a scene scales its `svg`.
 */
interface ConveyorBeltAppearanceProps {
    /** How wide the belt is. It is flat and endless: its body and teeth run past both ends. @default CONVEYOR_BELT_DEFAULT_WIDTH */
    width?: number;
    /** The thickness of the flat body above the teeth. @default CONVEYOR_BELT_DEFAULT_BODY_HEIGHT */
    bodyHeight?: number;
    /** The tooth size. It must match the cog that drives the belt. @default GEAR_DEFAULT_MODULE */
    module?: number;
    /** Where a gap between two teeth is centred when `offset` is 0: the x a cog's tooth enters at. @default half the width */
    gapAt?: number;
    /** How far the teeth are shifted to the right, in units. The teeth repeat every pitch, so any distance is fine. @default 0 */
    offset?: number;
    /** Set to make the belt move on its own, in units per second: positive to the right, negative to the left. Still under reduced motion. */
    speed?: number;
    /**
     * The body and teeth's palette token. Without it, and without `edgeColor`, the belt picks its own colours so that
     * they reach 3:1 against its `backdrop` in each colour scheme (see `backdrop`). @default picked for contrast
     */
    color?: PaletteToken;
    /**
     * The palette token of the light edge along the top. Without it, and without `color`, the belt picks its own
     * colours for contrast with its `backdrop`. Give only one of the two and the other takes its fixed default
     * (`CONVEYOR_BELT_DEFAULT_COLOR`, `CONVEYOR_BELT_DEFAULT_EDGE_COLOR`). @default picked for contrast
     */
    edgeColor?: PaletteToken;
    /**
     * What the belt is drawn on, so it can pick colours that stand out from it (WCAG 1.4.11, 3:1) in each colour
     * scheme: the dark grey body with a light edge wherever the body reaches 3:1, a light grey body with a dark edge
     * where it does not. It has no effect when `color` or `edgeColor` is given. @default the theme's paper
     */
    backdrop?: ConveyorBeltBackdrop;
    /** The edge's thickness; 0 for none. @default CONVEYOR_BELT_DEFAULT_EDGE_WIDTH */
    edgeWidth?: number;
    /** From 0 to 1, over the whole belt. @default 1 */
    opacity?: number;
    /**
     * How much thicker each tooth is than the standard fit, in modules, measured at the pitch line (a negative number
     * is thinner). The belt is the top of the hierarchy: its teeth set the gaps the flow cog must fit, and through
     * it the gaps of every cog below. With `mesh.child`, a request past what leaves that cog room is drawn at the
     * most that does. @default 0
     */
    toothThickness?: number;
    /** The cog the belt meshes with, which the belt leaves room for. */
    mesh?: {
        child?: {
            teeth: number;
        };
    };
}
/** Props for `<ConveyorBeltShape>`. Rest props go to the `g` that places the belt. */
interface ConveyorBeltShapeProps extends ConveyorBeltAppearanceProps, Omit<SVGProps<SVGGElement>, 'ref' | 'children' | 'color' | 'opacity' | 'width' | 'offset' | 'speed' | 'transform'> {
    /** The x of the belt's top left corner in the scene, in units. @default 0 */
    x?: number;
    /** The y of the belt's top edge in the scene, in units. @default 0 */
    y?: number;
    /** Drawn over the belt, in belt units: the top edge is at y = 0, so what rides on the belt is at a negative y. */
    children?: ReactNode;
}

/** Props for `<ConveyorBelt>`. Rest props, `sx` and `ref` go to the root `svg`. */
interface ConveyorBeltProps extends ConveyorBeltAppearanceProps, Omit<BoxProps<'svg'>, 'children' | 'ref' | 'color' | 'opacity' | 'width' | 'offset' | 'speed'> {
    /** Room above the belt's top edge, in units, for what rides on it (a package is about 38 high). @default 0 */
    headroom?: number;
    /** Drawn over the belt, in belt units: the top edge is at y = 0, so what rides on the belt sits at a negative y, within `headroom`. */
    children?: ReactNode;
    /** The accessible name. The belt is decorative (hidden from assistive technology) without one. */
    title?: string;
}

/**
 * `ConveyorBelt` draws a flat, endless conveyor belt with teeth underneath, in
 * an `svg` of its own. It is an atom of the engine-room scene: the flow cog's
 * teeth mesh with the belt's, so the flow cog's turn moves the belt.
 *
 * - **Tooth size is the module.** The teeth are the size of a cog's of the same
 *   `module` and one pitch apart, so a cog meshes with them however many teeth
 *   it has. `gapAt` says where a gap sits, so a cog's tooth can enter it.
 * - **Moving.** `offset` shifts the teeth, and `speed` moves the belt on its
 *   own (units per second, negative to go left).
 * - **Configurable.** `width`, `bodyHeight`, `module`, its colours (theme
 *   palette tokens: `color`, `edgeColor`; left out, the belt picks its own for 3:1
 *   contrast with its `backdrop` in each colour scheme), `edgeWidth` and `opacity`.
 * - **Things riding on it.** `children` are drawn over the belt in belt units
 *   (the top edge is at y = 0), within `headroom`, the room kept above it.
 * - **Decorative unless named.** Without a `title` the drawing is hidden from
 *   assistive technology.
 *
 * To put a belt in a scene's own `svg`, use `ConveyorBeltShape`.
 */
declare const ConveyorBelt: React__default.ForwardRefExoticComponent<ConveyorBeltProps & React__default.RefAttributes<SVGSVGElement>>;

/**
 * `ConveyorBeltShape` draws a conveyor belt as SVG `g` content, its top left
 * corner at (`x`, `y`), so a scene can put it in the same `svg` as its cogs.
 * `<ConveyorBelt>` is the same drawing in an `svg` of its own.
 *
 * - **Flat, endless, toothed underneath.** A flat body with a light edge along
 *   its top, and teeth pointing down. The body and teeth run past both ends.
 * - **Tooth size is the module.** The teeth are the size of a cog's of the same
 *   module, one pitch apart, so a cog meshes with them. `gapAt` says where a gap
 *   between two teeth sits, so a cog's tooth can enter it.
 * - **Teeth thickness.** `toothThickness` thickens or thins the teeth. The belt is
 *   the top of the hierarchy: what it sets is what the flow cog, and through it
 *   every cog below, has to fit. Tell it the cog below (`mesh.child`) and a
 *   thickness that would leave that cog no room is drawn at the most that does.
 * - **Moving.** `offset` shifts the teeth (a scene sets it from the driving
 *   cog's turn), or `speed` moves the belt on its own.
 * - **Colour.** Every colour is a theme palette token, resolved from the active
 *   theme. Without `color` and `edgeColor` the belt picks its own, for 3:1 contrast
 *   (WCAG 1.4.11) against its `backdrop` in each colour scheme: the dark grey body with a
 *   light edge wherever that stands out, a light body with a dark edge where it does not.
 * - **Reduced motion.** A moving belt holds still; it follows framer-motion's
 *   `MotionConfig` `reducedMotion` setting, which defaults to the user's
 *   preference.
 *
 * `children` are drawn over the belt in belt units: the top edge is at y = 0,
 * so what rides on the belt sits at a negative y.
 */
declare const ConveyorBeltShape: React__default.ForwardRefExoticComponent<ConveyorBeltShapeProps & React__default.RefAttributes<SVGGElement>>;

/** A point in the ring's own space: the flow cog's centre is (0, 0), `y` pointing down. */
interface CogRingPoint {
    x: number;
    y: number;
}
/** How skill cogs are sized to fit round the flow cog. Every number has a default; none changes the tooth size. */
interface CogRingSizing {
    /** The most teeth a skill cog has: the size it keeps while there is room. @default COG_RING_MAX_TEETH */
    maxTeeth?: number;
    /** The fewest teeth a skill cog has, once the flow is crowded. @default GEAR_MIN_TEETH */
    minTeeth?: number;
    /** How far a skill cog rests from meshing, in modules, from pitch circle to pitch circle. @default COG_RING_HOME_GAP */
    homeGap?: number;
    /** The widest that rest distance may grow to, in modules, once even the fewest teeth don't fit. @default COG_RING_MAX_HOME_GAP */
    maxHomeGap?: number;
    /** The free space kept between neighbouring skill cogs' tips (and along the path one takes to mesh), in modules. @default COG_RING_COG_CLEARANCE */
    cogClearance?: number;
    /** The free space kept between a skill cog's tips and the belt's teeth, in modules. @default COG_RING_BELT_CLEARANCE */
    beltClearance?: number;
}
/** What `layoutCogRing` is given. */
interface CogRingLayoutOptions extends CogRingSizing {
    /** How many skill cogs: the number of skills the flow holds. */
    count: number;
    /** The flow cog's teeth; it never changes with the skill count, and neither does the belt's. @default COG_RING_FLOW_TEETH */
    flowTeeth?: number;
    /** The tooth size for the flow cog, every skill cog and the belt. @default GEAR_DEFAULT_MODULE */
    module?: number;
}
/** What `cogRingViewBox` can be asked for beyond the layout. */
interface CogRingViewBoxOptions {
    /** The tooth size the belt is drawn with. @default GEAR_DEFAULT_MODULE */
    module?: number;
    /** Whether the belt is above the flow cog, so the box reaches up to it. @default true */
    showBelt?: boolean;
    /** Extra room above the belt, in units. @default 0 */
    headroom?: number;
    /** The least width the box has, on both sides of the flow cog. */
    minWidth?: number;
    /** The least height the box has: the flow cog grows down into what the cogs do not use. */
    minHeight?: number;
}
/** What `fitFlowTeeth` is given: the layout's options (but not the flow cog's teeth, which it finds) and the frame. */
interface CogRingFlowFitOptions extends Omit<CogRingLayoutOptions, 'flowTeeth'> {
    /** How tall the frame is, in units. */
    frameHeight: number;
    /** How wide the frame is, in units; the ring is kept no wider. */
    frameWidth?: number;
    /** Room above the belt, in units. @default 0 */
    headroom?: number;
}
/** One skill cog's places, in the ring's own space. */
interface CogRingCog {
    /** Its place in the flow, from 0. The first is top left; they run down the left, along the bottom and up the right. */
    index: number;
    /** The direction from the flow cog's centre to this cog, in radians clockwise from straight up. */
    angle: number;
    /** Where it rests. */
    home: CogRingPoint;
    /** Where it meshes with the flow cog. */
    mesh: CogRingPoint;
}
/** The size of the box the flow cog and the resting skill cogs fit in, in the ring's own space. */
interface CogRingBounds {
    minX: number;
    maxX: number;
    minY: number;
    maxY: number;
}
/** The box a ring is drawn in, in the ring's own space. */
interface CogRingViewBox {
    left: number;
    top: number;
    width: number;
    height: number;
    /** Where the belt's top edge sits: `headroom` below `top`. The belt stays on the flow cog whatever room is left above it. */
    beltTop: number;
}
/** How a flow's skills are laid round its flow cog. */
interface CogRingLayout {
    /** How many skill cogs. */
    count: number;
    /** The flow cog's teeth. */
    flowTeeth: number;
    /** The tooth size, the same for every cog and the belt. */
    module: number;
    /** The teeth each skill cog has: fewer as the flow holds more skills. */
    teeth: number;
    /** The flow cog's pitch radius. */
    flowRadius: number;
    /** A skill cog's pitch radius. */
    skillRadius: number;
    /** How far a skill cog rests from meshing, in units. */
    homeGap: number;
    /** Whether every skill cog fits with the clearances asked for. It does not when there are more skills than the ring holds. */
    fits: boolean;
    /** The cogs, in order. */
    cogs: CogRingCog[];
    /** The box round the flow cog and the resting cogs. */
    bounds: CogRingBounds;
}
/** One skill cog at one moment of a scene's motion. */
interface CogRingCogFrame {
    /** How far it has glided from rest to meshed: 0 is at rest, 1 is meshed with the flow cog. @default 0 */
    progress?: number;
    /** Its own turn, in degrees clockwise. @default 0 */
    rotation?: number;
}
/**
 * The whole ring at one moment, worked out by the scene that uses it. Every
 * number here is a state the ring draws as it is given: the ring keeps no
 * time of its own, so the scene owns the glide, the turning and the easing.
 */
interface CogRingFrame {
    /** The flow cog's turn, in degrees clockwise. @default 0 */
    flowRotation?: number;
    /** How far the belt's teeth have moved to the right, in units. @default 0 */
    beltOffset?: number;
    /** The skill cogs' states, in order. A cog with no entry rests. */
    cogs?: readonly CogRingCogFrame[];
}
/** Props for `<CogRing>`. Rest props, `sx` and `ref` go to the root `svg`. */
interface CogRingProps extends CogRingSizing, Omit<BoxProps<'svg'>, 'children' | 'ref' | 'color' | 'width' | 'height'> {
    /** How many skill cogs: the number of skills the flow holds. */
    skillCount: number;
    /** @default COG_RING_FLOW_TEETH, unless `flowRadius` is given */
    flowTeeth?: number;
    /**
     * The flow cog's pitch radius, in units, in place of `flowTeeth`: it gets the whole number of teeth nearest that
     * radius, so its teeth keep their size and spacing and a bigger flow cog has more of them. The belt and the
     * skill cogs follow: the belt stays joined to the top of the flow cog and each skill cog rests on the bigger
     * orbit. A cog grows `module / 2` units of radius for each tooth. It wins over `flowTeeth`, and is read at the
     * `module` given: the same radius at half the module has twice the teeth.
     */
    flowRadius?: number;
    /** @default GEAR_DEFAULT_MODULE */
    module?: number;
    /**
     * The thickness of the belt's teeth, in modules. The belt is the top of the hierarchy: what it sets, the flow cog's
     * teeth fit, and through them the skill cogs'. A thicker belt tooth narrows the belt's gaps, so the flow cog's
     * teeth get thinner, and the skill cogs' thicker. @default 0 (the standard tooth)
     */
    beltToothThickness?: number;
    /**
     * The thickness of the flow cog's teeth, in modules. By default the thickest that fits the belt's gaps, and
     * never more than that: a request past it is drawn at the limit. The flow cog also leaves room for the skill
     * cogs. Without a belt it is the standard tooth.
     */
    flowToothThickness?: number;
    /**
     * The thickness of the skill cogs' teeth, in modules. By default the thickest that fits the flow cog's gaps,
     * given the thickness the flow cog's teeth really have, and never more than that: a request past it is drawn at
     * the limit, so a skill cog's teeth never overlap the flow cog's.
     */
    skillToothThickness?: number;
    /** The skill cog that is meshed with the flow cog, from 0; none is when this is `null` or left out. */
    activeIndex?: number | null;
    /** Whether the meshed skill cog, the flow cog and the belt turn. Nothing turns without an `activeIndex`. @default false */
    spinning?: boolean;
    /** How fast the belt moves when it does, in units per second: the flow cog's rim speed. @default COG_RING_BELT_SPEED */
    beltSpeed?: number;
    /**
     * What the belt is drawn on, so it picks a body and an edge that stand out from it (3:1) in each colour scheme: see
     * `ConveyorBeltShape`'s `backdrop`. @default the theme's paper
     */
    beltBackdrop?: ConveyorBeltBackdrop;
    /**
     * The ring at one moment, for a scene that moves it (see `CogRingFrame`). With a `frame` each skill cog sits
     * `progress` of the way from rest to meshed, every cog and the belt turn as given, and `spinning` and
     * `beltSpeed` have no effect, so nothing animates on its own. The cog at `activeIndex` is still drawn in
     * `activeColor`, and never faded by `restOpacity`, but its place and its `restScale` growth follow its `progress`,
     * not `activeIndex`. It never changes the box the ring is drawn in: `minWidth`, `minHeight` and `headroom` keep
     * it. Without one the ring draws as before.
     */
    frame?: CogRingFrame;
    /** Drawn in the flow cog's hole, in the ring's own space centred on the flow cog, and not turning with it. */
    flowChildren?: ReactNode;
    /** Drawn over the belt in belt units: the belt's top edge is at y = 0, so what rides on it sits at a negative y. Not drawn with `showBelt` off. */
    beltChildren?: ReactNode;
    /** How far the drawing reaches above the belt, in units, so what rides on the belt is not cut off. The belt stays on the flow cog. @default 0 */
    headroom?: number;
    /** The least width the drawing has, in units, centred on the flow cog: the belt runs the whole of it, so it bleeds off both sides of a scene wider than the cogs. */
    minWidth?: number;
    /**
     * The least height the drawing has, in units, so a scene keeps the same frame whatever the flow cog's size: the
     * belt stays where it is (`headroom` below the top) and the flow cog grows downward into the room under it.
     */
    minHeight?: number;
    /**
     * The skill cog with keyboard focus, from 0: it gets the focus ring, the only ring the ring draws, so focus is
     * visible whether or not it is running, and its body is at full strength (`restOpacity` does not fade it). On the
     * `activeIndex` the ring is added to the active cog, which keeps `activeColor`. An index that is not one of the
     * cogs is ignored.
     */
    focusedIndex?: number | null;
    /**
     * The focus ring's colour: a palette token or a CSS colour, drawn outside the focused cog's teeth and inside its
     * hole. A scene sets it when the theme's ring colour falls short of 3:1 on its backdrop.
     * @default the theme focus ring's colour (`theme.giselle.states.focusRing`)
     */
    focusColor?: PaletteToken;
    /**
     * The focus ring's width, in CSS pixels on screen, whatever the drawing's scale or the cog's `restScale`. Nothing is
     * drawn with 0. @default the theme focus ring's width (`theme.giselle.states.focusRing`)
     */
    focusWidth?: number;
    /** Drawn last, over everything, in the ring's own space (the flow cog's centre is (0, 0), `y` pointing down). */
    children?: ReactNode;
    /** How big the flow cog's hole is, as a share of its pitch radius: a scene that writes inside it asks for more room. @default COG_RING_FLOW_HOLE */
    flowHole?: number;
    /** Written in the flow cog's hole, in `numberColor`: what the flow is called. `showNumbers` does not hide it. */
    flowLabel?: string;
    /**
     * Whether the belt is drawn. With it off, `beltChildren`, `beltToothThickness`, `beltSpeed` and a frame's
     * `beltOffset` have no effect, and `headroom` is measured from the top of the cogs. @default true
     */
    showBelt?: boolean;
    /** The flow cog's palette token. @default COG_RING_FLOW_COLOR */
    flowColor?: PaletteToken;
    /** A resting skill cog's palette token. @default COG_RING_SKILL_COLOR */
    skillColor?: PaletteToken;
    /** The meshed skill cog's palette token. @default COG_RING_ACTIVE_COLOR */
    activeColor?: PaletteToken;
    /**
     * From 0 to 1, the opacity of the body of every skill cog but the meshed one, so the meshed one stands out at full
     * strength: the dimmed state. A scene on the interactive-state standard passes `1 - theme.giselle.states.dimmed.veil`.
     * The flow cog is never faded, nor a focused cog (a dimmed item returns to full strength on focus). Numbers and the
     * focus ring keep their own opacity. With no `activeIndex`, or one that is not one of the cogs, every skill cog but
     * a focused one is faded. @default 1
     */
    restOpacity?: number;
    /**
     * How big a resting skill cog is drawn, as a share of its true size. A cog grows with its glide, so it is full size,
     * and its teeth mesh, when it reaches the flow cog. Without a `frame` the active cog is meshed, so full size; with
     * one, every cog's size follows its own `progress`, the active one's too. @default 1
     */
    restScale?: number;
    /** The skill cogs' numbers' size, in units, in place of the one worked out from the cogs: a scene sets it to keep them readable. No effect with `showNumbers` off. */
    numberSize?: number;
    /** The palette token of the numbers in the skill cogs. @default COG_RING_NUMBER_COLOR */
    numberColor?: PaletteToken;
    /** The palette token of the number in the skill cog that is active or has focus. @default numberColor */
    activeNumberColor?: PaletteToken;
    /** Whether each skill cog shows its number. Leave them off for a flow whose skills are not a sequence. Off wins over `numberSize` and `activeNumberColor`: no number is drawn. @default true */
    showNumbers?: boolean;
    /** The accessible name. The drawing is decorative (hidden from assistive technology) without one. */
    title?: string;
}
/** What `resolveCogRingFit` is given: the layout's options, with the thickness asked for at each level. */
interface CogRingFitOptions extends CogRingLayoutOptions {
    /** Whether the belt is there. Without it the flow cog has no parent. @default true */
    showBelt?: boolean;
    beltToothThickness?: number;
    flowToothThickness?: number;
    skillToothThickness?: number;
}
/**
 * How the teeth fit down the hierarchy, from the belt through the flow cog to the skill cogs. Each level's limit
 * comes from the thickness the level above actually has, so a change at the top follows all the way down.
 */
interface CogRingFit {
    /** The belt, or `null` without one. The belt has no parent: it is only kept thin enough to leave the flow cog room. */
    belt: ToothFit | null;
    /** The flow cog, in the belt's gaps, leaving room for the skill cogs. */
    flow: ToothFit;
    /** The skill cogs, in the flow cog's gaps. */
    skill: ToothFit;
    /** Whether every level fits as asked. */
    fits: boolean;
}

/**
 * `CogRing` draws a flow: one flow cog with a skill cog for each skill round
 * it, under a conveyor belt that only the flow cog touches. It is the unit that
 * shows how a flow's size shapes its cogs.
 *
 * - **The flow cog and the belt never change.** Their teeth's size and count
 *   are the same whatever the flow holds.
 * - **Skill cogs give way.** The more skills, the fewer teeth each skill cog
 *   has, and so the smaller it is; the size of a tooth never changes, so any of
 *   them meshes with the flow cog. `layoutCogRing` works it out.
 * - **Teeth fit down the hierarchy.** The belt is at the top, the flow cog under
 *   it and the skill cogs under that. By default each level's teeth are the
 *   thickest that fit the gaps of the level above, as that level really is, so a
 *   change to the belt's teeth follows all the way down; a thickness asked for
 *   past the limit is drawn at the limit, so no level ever overlaps the one
 *   above it. `data-tooth-fit` says whether every request fit, and
 *   `resolveCogRingFit` gives the numbers.
 * - **Order.** The first skill is top left; the rest run down the left, along
 *   the bottom and up the right. None sits in the sector under the belt.
 * - **One at a time.** Give an `activeIndex` and that cog rests meshed with the
 *   flow cog, its teeth in the flow cog's gaps. With `spinning`, it turns the
 *   flow cog, which moves the belt, all at the speeds meshing needs.
 * - **Colour.** Every colour is a theme palette token.
 * - **States, from the theme.** The active cog is current: its own colour, full
 *   strength and full size, with no ring round it. The rest are dimmed by
 *   `restOpacity`. The focused cog gets the one ring, the theme's keyboard focus
 *   ring (`theme.giselle.states.focusRing`), in screen pixels.
 * - **Decorative unless named.** Without a `title` the drawing is hidden from
 *   assistive technology.
 *
 * This is the drawing at rest or at one state; the hover, the glide and the
 * belt's boxes belong to the scene that uses it.
 */
declare const CogRing: React__default.ForwardRefExoticComponent<CogRingProps & React__default.RefAttributes<SVGSVGElement>>;

/**
 * How `count` skills are laid round the flow cog, and how many teeth each
 * skill cog gets.
 *
 * The teeth come from the count: the most (`maxTeeth`) while there is room,
 * fewer as the flow holds more skills, down to `minTeeth`. Only when even the
 * fewest teeth don't fit at the usual rest distance does that distance grow,
 * up to `maxHomeGap`. Past that the layout still comes back, with the fewest
 * teeth and `fits` false, so a caller can say the flow is too big.
 *
 * The flow cog's teeth, the belt's and the tooth size are never touched.
 */
declare function layoutCogRing(options: CogRingLayoutOptions): CogRingLayout;
/** The teeth each skill cog gets for `count` skills. */
declare const skillCogTeeth: (count: number, options?: Omit<CogRingLayoutOptions, "count">) => number;
/** The most skill cogs that fit round the flow cog with the sizing given. */
declare function maxSkillCogs(options?: Omit<CogRingLayoutOptions, 'count'>): number;
/**
 * How the teeth fit down the hierarchy of a flow: the belt, the flow cog it
 * drives, and the skill cogs the flow cog drives. The belt sits at the top, so
 * its thickness is settled first; the flow cog's teeth are then fitted to the
 * belt's gaps (and kept thin enough to leave the skill cogs room), and the skill
 * cogs' to the gaps of the flow cog as it really is. A change to the belt
 * therefore reaches every cog below it.
 *
 * Each level's thickness is the default (the thickest that fits) unless one was
 * asked for, and a request past the limit is drawn at the limit, so no level ever
 * overlaps the one above. `fits` says whether every request was within its limit.
 */
declare function resolveCogRingFit(options: CogRingFitOptions): CogRingFit;
/**
 * Where a skill cog is when it has glided `progress` of the way from rest to
 * meshed. 0 is exactly its rest place and 1 exactly its mesh place; anything
 * outside that range is held to it.
 */
declare function cogPlace(cog: CogRingCog, progress: number): CogRingPoint;
/**
 * The box `CogRing` draws in, in the ring's own space: the cogs, the belt above
 * them (its pitch line touches the top of the flow cog) and a margin, plus any
 * `headroom` above the belt. The belt runs the whole width, so its width is
 * what a scene keeps what rides on it within.
 */
declare function cogRingViewBox(layout: CogRingLayout, options?: CogRingViewBoxOptions): CogRingViewBox;
/**
 * The most teeth the flow cog can have, no more than `teeth`, for the whole ring to fit a frame `frameHeight` units
 * tall with `headroom` above the belt, and, when `frameWidth` is given, no wider than it. The belt stays where it is
 * in such a frame and the flow cog grows down into it, so the lowest skill cog is what runs out of room first, or,
 * in a tall frame, the skill cogs at its sides.
 */
declare function fitFlowTeeth(teeth: number, options: CogRingFlowFitOptions): number;

/** Props for `<MeshFitAlert>`. Rest props, `sx` and `ref` go to the root `Alert`. */
interface MeshFitAlertProps extends Omit<AlertProps, 'severity' | 'children' | 'variant'> {
    /** How the teeth fit: from `resolveToothFit`, or `resolveCogRingFit` for a ring. Nothing is shown for one that fits, or for `null`. */
    fit: ToothFit | null | undefined;
    /** Which cog it is about, in the words the warning uses: "Skill cog", "Flow cog". */
    label: string;
}

/**
 * `MeshFitAlert` warns that a cog's teeth are too thick for the gaps of the cog or
 * belt they mesh into. It shows nothing while they fit, so a story or a scene can
 * always include it: it speaks only when a thickness is pushed past what the gaps
 * permit.
 *
 * Every story or scene that puts cogs in mesh should show one for each level of
 * the hierarchy, from `resolveToothFit` or `resolveCogRingFit`. A test fails for a
 * story that meshes cogs and does not.
 *
 * The components never draw teeth that overlap: a thickness past the limit is
 * drawn at the limit. The warning is how someone finds out their request was cut.
 */
declare const MeshFitAlert: React__default.ForwardRefExoticComponent<Omit<MeshFitAlertProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/** Props for `AnimatedTabPanel`. Every other `Box` prop, and the ref, reach the root. */
interface AnimatedTabPanelProps extends Omit<BoxProps, 'children'> {
    /** The active panel's content. */
    children: ReactNode;
    /** Active tab index — keys the AnimatePresence transition on tab change. */
    activeIndex: number;
}

/**
 * AnimatedTabPanel — a tab's content that animates when the tab changes: the outgoing panel fades out to the left,
 * then the incoming one fades in from the right. Each panel is keyed by `activeIndex`, so a jump between tabs that are
 * not next to each other (0 to 3) swaps straight to the new one. The root clips the panels, so the transition never
 * widens the page; with reduced motion the panels only fade. Every other `Box` prop, and the ref, reach the root.
 *
 * @example
 * <AnimatedTabPanel activeIndex={tab}>{panels[tab]}</AnimatedTabPanel>
 *
 * **Quality status (30 Oct 2026):** DoD not audited · Best practices not re-audited
 */
declare const AnimatedTabPanel: React__default.ForwardRefExoticComponent<Omit<AnimatedTabPanelProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/** One slide of a `BreakdownCarouselView`: its label in the tab row, and its content. */
interface BreakdownCarouselSlide {
    id: string;
    label: string;
    /** Anything: the slide's content is not constrained. */
    content: ReactNode;
}
/** Props for `BreakdownCarouselView`. Every other `Box` prop, and the ref, reach the root. */
interface BreakdownCarouselViewProps extends Omit<BoxProps, 'children'> {
    slides: BreakdownCarouselSlide[];
    /** Initially active slide id; the first slide when omitted or matching none. @default first slide */
    defaultActiveId?: string;
}

/**
 * BreakdownCarouselView — one breakdown at a time: a row of labels (MUI `Tabs`, scrollable) above the active slide's
 * content, which an `AnimatedTabPanel` swaps with a fade and slide when another label is clicked. It starts on
 * `defaultActiveId`, or the first slide when that is omitted or matches none. The panel is tied to its label for
 * assistive technology. Every other `Box` prop, and the ref, reach the root.
 *
 * @example
 * <BreakdownCarouselView slides={[{ id: 'week', label: 'This week', content: <WeekChart /> }]} />
 *
 * **Quality status (30 Oct 2026):** DoD not audited · Best practices not re-audited
 */
declare const BreakdownCarouselView: React__default.ForwardRefExoticComponent<Omit<BreakdownCarouselViewProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/** One row of a `BreakdownExpandingView`: its header, and the detail it opens to. */
interface BreakdownExpandingItem {
    id: string;
    /** The header's label, always shown. */
    label: string;
    /** Shown at the end of the header, e.g. a total. */
    summary?: ReactNode;
    /** The detail the row opens to. */
    content: ReactNode;
}
/** Props for `BreakdownExpandingView`. Every other `Box` prop, and the ref, reach the root. */
interface BreakdownExpandingViewProps extends Omit<BoxProps, 'children'> {
    items: BreakdownExpandingItem[];
    /** The row open to begin with. Omitted, every row starts closed. */
    defaultExpandedId?: string;
}

/**
 * BreakdownExpandingView — a breakdown that opens in place: one `BreakdownExpandingViewItem` per item, its header
 * always shown, its detail opening with a smooth height animation when the header is clicked and closing when it is
 * clicked again. One row is open at a time (an accordion), starting with `defaultExpandedId` if given. Every other
 * `Box` prop, and the ref, reach the root.
 *
 * @example
 * <BreakdownExpandingView items={[{ id: 'build', label: 'Build', summary: '15 skills', content: <SkillList /> }]} />
 *
 * **Quality status (30 Oct 2026):** DoD not audited · Best practices not re-audited
 */
declare const BreakdownExpandingView: React__default.ForwardRefExoticComponent<Omit<BreakdownExpandingViewProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/** One panel of a `BreakdownStackedView`. */
interface BreakdownStackedItem {
    id: string;
    /** A heading above the panel's content. Omitted, the panel has none. */
    label?: string;
    content: ReactNode;
}
/** Props for `BreakdownStackedView`. Every other `Box` prop, and the ref, reach the root. */
interface BreakdownStackedViewProps extends Omit<BoxProps, 'children'> {
    items: BreakdownStackedItem[];
}

/**
 * BreakdownStackedView — a whole breakdown at a glance: every panel (a `BreakdownStackedViewPanel`) shown at once, one
 * under another, with nothing to expand or collapse. On mount the panels fade up in turn; with reduced motion they are
 * simply there. Every other `Box` prop, and the ref, reach the root.
 *
 * @example
 * <BreakdownStackedView items={[{ id: 'build', label: 'Build', content: <SkillList /> }]} />
 *
 * **Quality status (30 Oct 2026):** DoD not audited · Best practices not re-audited
 */
declare const BreakdownStackedView: React__default.ForwardRefExoticComponent<Omit<BreakdownStackedViewProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/** One period on an `ExpandingPeriodStrip`, e.g. a month. */
interface StripPeriod {
    id: string;
    label: string;
}
/** Props for `ExpandingPeriodStrip`. Every other `Box` prop, and the ref, reach the root. */
interface ExpandingPeriodStripProps extends Omit<BoxProps, 'children' | 'onSelect'> {
    periods: StripPeriod[];
    /** The active period, when the caller controls it. */
    activeId?: string;
    /** The period active to begin with, when the strip keeps its own. @default the first period */
    defaultActiveId?: string;
    /** Called with a period's `id` when it is picked. */
    onSelect?: (id: string) => void;
    /** How many periods the compact strip shows. @default 4 */
    compactCount?: number;
    /** The toggle's label while compact. @default 'Show all' */
    expandLabel?: string;
    /** The toggle's label while expanded. @default 'Show fewer' */
    collapseLabel?: string;
}

/**
 * ExpandingPeriodStrip — a period picker that stays small: a few period chips (the first `compactCount`, or those
 * ending on the active one) and a toggle that opens the strip to every period. Picking one marks it, calls `onSelect`
 * with its `id` and closes the strip again. The chips move with a layout animation as the strip opens and closes, so
 * nothing jumps; with reduced motion they move at once. The active period is either controlled (`activeId`) or kept by
 * the strip (`defaultActiveId`). Every other `Box` prop, and the ref, reach the root.
 *
 * @example
 * <ExpandingPeriodStrip periods={months} defaultActiveId="jun" onSelect={setMonth} />
 *
 * **Quality status (30 Oct 2026):** DoD not audited · Best practices not re-audited
 */
declare const ExpandingPeriodStrip: React__default.ForwardRefExoticComponent<Omit<ExpandingPeriodStripProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/** Props for `HorizontalScrollRail`. Every other `Box` prop, and the ref, reach the root. */
interface HorizontalScrollRailProps extends Omit<BoxProps, 'children'> {
    /** The items, laid out in one row. */
    children: ReactNode;
    /** Show the back and forward arrows at the ends. @default true */
    showArrows?: boolean;
    /** How far an arrow scrolls the rail, in px. @default 240 */
    scrollAmount?: number;
    /** The gap between items, in theme spacing units. @default 2 */
    gap?: number;
    /** Let a mouse drag the rail sideways. @default true */
    dragToScroll?: boolean;
    /** The back arrow's accessible name. @default 'Scroll back' */
    backLabel?: string;
    /** The forward arrow's accessible name. @default 'Scroll forward' */
    forwardLabel?: string;
}

/**
 * HorizontalScrollRail — a row of items that scrolls sideways, its scrollbar hidden: back and forward arrows at the
 * ends scroll it by `scrollAmount` and are disabled at the matching end, and a mouse can drag it. A press that moves
 * more than a few pixels becomes a drag and its click is swallowed, so a child is only clicked by a real click; touch
 * scrolls natively. Every other `Box` prop, and the ref, reach the root.
 *
 * @example
 * <HorizontalScrollRail>{cards.map((card) => <Card key={card.id} {...card} />)}</HorizontalScrollRail>
 *
 * **Quality status (30 Oct 2026):** DoD not audited · Best practices not re-audited
 */
declare const HorizontalScrollRail: React__default.ForwardRefExoticComponent<Omit<HorizontalScrollRailProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

export { AnimatedTabPanel, type AnimatedTabPanelProps, type BreakdownCarouselSlide, BreakdownCarouselView, type BreakdownCarouselViewProps, type BreakdownExpandingItem, BreakdownExpandingView, type BreakdownExpandingViewProps, type BreakdownStackedItem, BreakdownStackedView, type BreakdownStackedViewProps, Cog, type CogAppearanceProps, type CogProps, CogRing, type CogRingBounds, type CogRingCog, type CogRingCogFrame, type CogRingFit, type CogRingFitOptions, type CogRingFrame, type CogRingLayout, type CogRingLayoutOptions, type CogRingPoint, type CogRingProps, type CogRingSizing, type CogRingViewBox, CogShape, type CogShapeProps, type CogSpin, type CogSpinDirection, ConveyorBelt, type ConveyorBeltAppearanceProps, type ConveyorBeltProps, ConveyorBeltShape, type ConveyorBeltShapeProps, DIFF_MODAL_DEFAULT_COPY, DetailPanel, DetailPanelCardLink, type DetailPanelCardLinkProps, type DetailPanelColorKey, type DetailPanelItem, type DetailPanelMetric, type DetailPanelProps, type DetailPanelStep, type DetailPanelTechnology, DiffModal, type DiffModalCopy, type DiffModalProps, ExpandableRow, ExpandableRowList, type ExpandableRowListProps, type ExpandableRowProps, type ExpandableRowState, type ExpandableRowVariant, ExpandingPeriodStrip, type ExpandingPeriodStripProps, type FadeTransition, FeatureFlowCardAccordionList, type FeatureFlowCardAccordionListProps, type FeatureFlowCardAdornmentRenderer, type FeatureFlowCardGroup, type FeatureFlowCardLinkProps, type FeatureFlowCardLinkRenderer, FloatingIconCloud, type FloatingIconCloudItem, type FloatingIconCloudProps, FloatingSideNav, type FloatingSideNavItem, type FloatingSideNavProps, FloatingSubNav, type FloatingSubNavItem, type FloatingSubNavProps, HeroBackground, type HeroBackgroundProps, type HeroButtonItem, HeroButtonsRow, type HeroButtonsRowProps, type HighlightCard, type HighlightCardDiffFile, type HighlightCardDiffRow, type HighlightCardProvenance, type HighlightCardProvenanceStatus, HighlightCarousel, type HighlightCarouselNavigation, type HighlightCarouselProps, HorizontalScrollRail, type HorizontalScrollRailProps, type HoverPhase, ImageCarousel, type ImageCarouselCaptionPlacement, type ImageCarouselCredit, type ImageCarouselItem, type ImageCarouselProps, type ImageRevealStyle, InteractiveHeroLogo, type InteractiveHeroLogoProps, MeshFitAlert, type MeshFitAlertProps, type MeshNeighbours, type MeshParent, MotionContainer, type MotionContainerProps, MotionViewport, type MotionViewportProps, OUTCOME_PACKAGE_CORNER_RADIUS, OUTCOME_PACKAGE_HEIGHT, OUTCOME_PACKAGE_KINDS, OUTCOME_PACKAGE_KIND_ORDER, OUTCOME_PACKAGE_WIDTH, OutcomePackage, type OutcomePackageKind, type OutcomePackageKindSpec, type OutcomePackageProps, type OutcomePackageShape, type OutcomePackageToken, PROVENANCE_ICON_COLOR_VAR, PROVENANCE_ICON_DEFAULT_CHANGES_LABEL, PROVENANCE_ICON_DEFAULT_COPY, PROVENANCE_ICON_FOCUS_COLOR_VAR, PROVENANCE_ICON_HOVER_BG_VAR, PageSubsectionIntro, type PageSubsectionIntroCta, type PageSubsectionIntroProps, type PortraitDirection, type PortraitSource, ProvenanceIcon, type ProvenanceIconCopy, type ProvenanceIconCopyOverrides, type ProvenanceIconProps, type ProvenanceIconStatusCopy, SIDE_NAV_BOTTOM, SIDE_NAV_BOTTOM_CLEARANCE, SIDE_NAV_COMPACT_ICON_SIZE, SIDE_NAV_COMPACT_ITEM_SIZE, SIDE_NAV_COMPACT_LABEL_FONT_SIZE, SIDE_NAV_HEIGHT, SIDE_NAV_ITEM_ICON_SIZE, SIDE_NAV_SIDE_LEFT, SIDE_NAV_SIDE_RIGHT_EDGE, SIDE_NAV_SIDE_WIDTH, ScrollProgress, type ScrollProgressColor, type ScrollProgressProps, SectionTitleAnimated, type SectionTitleAnimatedDirection, type SectionTitleAnimatedHeadingLevel, type SectionTitleAnimatedProps, type SectionTitleAnimatedVariant, StickyImageColumn, type StickyImageColumnProps, type StripPeriod, type ToothFit, type UseScrollParallaxResult, type UseScrollProgressReturn, type UseScrollProgressTarget, bounce, cogPlace, cogRingViewBox, container, fade, fitFlowTeeth, flip, floatingSideNavColumnQuery, floatingSideNavShortColumnQuery, getSideNavCompactColumnHeight, hover, layoutCogRing, maxMeshToothThickness, maxParentToothThickness, maxSkillCogs, meshedToothThickness, renderDefaultFeatureFlowCardAdornment, resolveCogRingFit, resolveToothFit, rotate, scale, skillCogTeeth, slide, tap, teethForRadius, transitionEnter, transitionExit, transitionHover, transitionTap, useScrollParallax, useScrollProgress, zoom };
