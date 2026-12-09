import * as _mui_material_styles from '@mui/material/styles';
import { Theme, Palette, Shadows, ThemeVars, CSSObject, CssVarsThemeOptions, SxProps, CssVarsTheme, Breakpoint } from '@mui/material/styles';
import * as React$1 from 'react';
import React__default, { ReactNode as ReactNode$1, ReactElement, ComponentType, MouseEventHandler, HTMLAttributes, ElementType, AriaAttributes, Ref } from 'react';
import { CardProps } from '@mui/material/Card';
import { DrawerProps } from '@mui/material/Drawer';
import { IconButtonProps } from '@mui/material/IconButton';
import { BoxProps } from '@mui/material/Box';
import { IconProps } from '@iconify/react';
import { ChipProps } from '@mui/material/Chip';
import { TooltipProps } from '@mui/material/Tooltip';
import { TypographyProps } from '@mui/material/Typography';
import { AccordionProps as AccordionProps$1 } from '@mui/material/Accordion';
import { AccordionDetailsProps } from '@mui/material/AccordionDetails';
import { AccordionSummaryProps } from '@mui/material/AccordionSummary';
import { RadioProps } from '@mui/material/Radio';
import { ButtonBaseProps } from '@mui/material/ButtonBase';
import { SliderProps } from '@mui/material/Slider';
import { ButtonGroupProps } from '@mui/material/ButtonGroup';
import { TextFieldProps } from '@mui/material/TextField';
import { FieldValues, UseFormReturn, Resolver } from 'react-hook-form';
import { PaperProps } from '@mui/material/Paper';
import { GridProps } from '@mui/material/Grid';
import { ContainerProps } from '@mui/material/Container';
import { BreadcrumbsProps as BreadcrumbsProps$1 } from '@mui/material/Breadcrumbs';
import { AppBarProps } from '@mui/material/AppBar';
import { LinkProps } from '@mui/material/Link';
import { FabProps } from '@mui/material/Fab';
import { StepProps } from '@mui/material/Step';
import { StepButtonProps } from '@mui/material/StepButton';
import { StepperProps } from '@mui/material/Stepper';
import * as _mui_material_Select from '@mui/material/Select';
import { SelectProps } from '@mui/material/Select';
import { CheckboxProps } from '@mui/material/Checkbox';
import { SwitchProps } from '@mui/material/Switch';
import { Country as Country$1 } from 'react-phone-number-input';
export { Country as PhoneCountry } from 'react-phone-number-input';
import { DatePickerProps } from '@mui/x-date-pickers/DatePicker';
import { TimePickerProps } from '@mui/x-date-pickers/TimePicker';
import { DateTimePickerProps } from '@mui/x-date-pickers/DateTimePicker';
import { AutocompleteProps } from '@mui/material/Autocomplete';
import { MuiOtpInputProps } from 'mui-one-time-password-input';
import { RadioGroupProps } from '@mui/material/RadioGroup';
import { RatingProps } from '@mui/material/Rating';
import { AlertProps } from '@mui/material/Alert';
import { Dayjs } from 'dayjs';
import { StackProps } from '@mui/material/Stack';
import { DialogProps } from '@mui/material/Dialog';
import { TableRowProps } from '@mui/material/TableRow';
import { TableHeadProps } from '@mui/material/TableHead';
import { TableCellProps } from '@mui/material/TableCell';
import { TablePaginationProps } from '@mui/material/TablePagination';
import { TableContainerProps } from '@mui/material/TableContainer';
import { TimelineDotProps } from '@mui/lab/TimelineDot';
import { ApexOptions } from 'apexcharts';

/**
 * A single icon entry in the flat icon map.
 *
 * `body` — The raw SVG path content — everything that would go _inside_ the
 *   `<svg>` wrapper tag, not including the wrapper itself.
 *
 *   HOW TO GET THE BODY STRING FOR ANY ICON:
 *   1. Browse https://icon-sets.iconify.design/ and find your icon.
 *   2. Click the icon → "Download" → switch to "JSON" tab. You will see the
 *      raw `body` string. Alternatively:
 *   3. Install the icon set package: `npm install --save-dev @iconify-json/solar`
 *   4. Open `node_modules/@iconify-json/solar/icons.json`
 *   5. Find your icon by name (e.g. "rocket-bold-duotone") and copy the `body` value.
 *   6. Paste it as-is — do NOT wrap it in `<svg>...</svg>` tags.
 *
 *   COMMON MISTAKES WHEN COPYING SVG BODIES:
 *   ❌ Copying the full SVG file: `<svg viewBox="..." xmlns="..."><path .../></svg>`
 *      → The `<svg>` wrapper is added by @iconify/react. Including it yourself
 *        produces nested `<svg>` elements and breaks the icon.
 *   ❌ Keeping the `xmlns` attribute: `<path xmlns="http://www.w3.org/2000/svg" .../>`
 *      → The `xmlns` is already on the outer `<svg>`. Repeating it on inner
 *        elements is harmless in browsers but clutters the body string.
 *   ❌ Using `fill="black"` or `fill="#000000"` for monochrome icons
 *      → Use `fill="currentColor"` instead. This makes the icon inherit the CSS
 *        `color` property, so `sx={{ color: 'primary.main' }}` works.
 *   ✅ Correct body (Solar icon): `'<path fill="currentColor" d="M12 2c..." />'`
 *   ✅ Correct body (logo, multi-path): `'<path fill="#3178c6" d="..." /><path fill="#fff" d="..." />'`
 *
 * `width` — viewBox width. **Omit** for icons with a 24×24 viewBox (Solar,
 *   simple-icons, mdi, ph, lucide, etc.). **Required** for icons with a
 *   non-24 viewBox — the `logos:` collection commonly uses 256px or larger.
 *   To find the correct value: check the `width` field in the icon's source
 *   `icons.json`, or inspect the `viewBox` attribute of the raw SVG file.
 *
 * `height` — viewBox height. Same rule as `width`.
 */
interface GiselleIconData {
    body: string;
    width?: number;
    height?: number;
}
/**
 * A flat map of icon entries keyed by `"prefix:name"` strings.
 *
 * @example
 * const icons: GiselleIconMap = {
 *   'solar:rocket-bold-duotone': { body: '...' },
 *   'logos:react': { body: '...' },
 *   'logos:angular-icon': { width: 256, height: 271, body: '...' },
 * };
 */
type GiselleIconMap = Record<string, GiselleIconData>;
/**
 * Creates an idempotent icon registrar from a flat icon map.
 *
 * **Idempotent** means: safe to call multiple times, but only does work once.
 * The first call registers all icons with `@iconify/react`. Every subsequent
 * call is a no-op (it returns immediately without re-registering). This means
 * you can call `registerIcons()` at module level in multiple files without
 * worrying about duplicate registrations or performance penalties.
 *
 * Groups the flat `"prefix:name"` entries into per-prefix Iconify collections
 * and registers them with `@iconify/react`'s `addCollection` on the first call.
 *
 * Call the returned function at module level in your consuming/client app —
 * not inside a React component, not in a `useEffect` hook — so the store is
 * populated before any `GiselleIcon` attempts to render.
 *
 * @param icons - Flat map of `"prefix:name"` → icon data entries.
 * @returns An idempotent `registerIcons()` function.
 *
 * @example
 * // src/icon-sets.ts  (in your consuming/client app)
 * import { createIconRegistrar } from '@littlebranches/giselle-mui';
 *
 * export const registerIcons = createIconRegistrar({
 *   'solar:rocket-bold-duotone': { body: '...' },
 *   'logos:react': { body: '...' },
 *   'logos:typescript-icon': { width: 256, height: 256, body: '...' },
 * });
 */
declare function createIconRegistrar(icons: GiselleIconMap): () => void;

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

type UseLocalStorageReturn<T> = {
    state: T;
    setState: (partial: Partial<T>) => void;
    setField: <K extends keyof T>(key: K, value: T[K]) => void;
    resetState: (defaults: T) => void;
};
/**
 * SSR-safe React hook for persisting state in `localStorage`.
 *
 * - Reads from storage on mount; falls back to `initialValue` when nothing is stored.
 * - Writes to storage on every state change.
 * - Provides `setState` (partial merge), `setField` (single typed key), and `resetState`.
 * - Safe to call in a Next.js RSC tree — `window` access is guarded server-side.
 */
declare function useLocalStorage<T extends object>(key: string, initialValue: T): UseLocalStorageReturn<T>;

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
/** The options for `interactiveStateSx`. States add together; `disabled` wins over the rest. */
interface InteractiveStateOptions {
    /** The chosen value: primary tint and primary content colour. */
    selected?: boolean;
    /** Linked to something open elsewhere: raised and lifted. A current item is never dimmed. */
    current?: boolean;
    /** Receded while another member of its group is current, under a veil in its surface colour; gone on hover and keyboard focus. */
    dimmed?: boolean;
    /** Not available: wins over hover, current and dimmed. A selected item keeps its tint, under the veil. */
    disabled?: boolean;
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
 * What the tokens are built from: any MUI theme. A CSS-variables theme (`extendTheme`, or `createTheme` with
 * `cssVariables`) gives tokens that are CSS variables; a plain one gives fixed colours from its palette.
 */
interface InteractiveStatesTheme {
    palette: Palette;
    shadows?: Shadows;
    vars?: ThemeVars;
    cssVarPrefix?: string;
}
/**
 * The default interactive-state tokens for a theme. On a CSS-variables theme every colour is one of the theme's
 * CSS variables (the shadows too, by the theme's own prefix), so the tokens follow the colour scheme and a colour
 * preset that rewrites the primary variables, with no theme rebuild. A theme without CSS variables gets the same
 * tokens as fixed values from its palette and `shadows`.
 */
declare function createInteractiveStates(theme: InteractiveStatesTheme): GiselleInteractiveStates;
/**
 * The theme's interactive-state tokens. A theme that already carries a full set (the preset, or anything passed
 * through `withInteractiveStates`) gets its own back as it is. Otherwise the defaults are built, any tokens the
 * theme carries (for example from `themeOverrides.giselle.states`) are laid over them key by key, and the result
 * is kept for that theme object.
 */
declare function resolveInteractiveStates(theme: InteractiveStatesTheme): GiselleInteractiveStates;
/**
 * The same theme with `theme.giselle.states` filled in (see `resolveInteractiveStates`). Returns a new theme
 * object; the one passed in is left as it was.
 */
declare function withInteractiveStates<T extends InteractiveStatesTheme>(theme: T): T & {
    giselle: GiselleThemeExtension;
};

/**
 * The veil's colour at a strength (0 to 1): the item's own surface (`INTERACTIVE_STATE_SURFACE_VAR`, the theme's
 * paper when unset) mixed with transparent, that is, the surface colour at that alpha over the item's content.
 */
declare function stateVeilColour(theme: Theme, strength: number): string;
/**
 * The veil of a dimmed or disabled item: a layer at the item's own edges, over everything in it, in its surface
 * colour at `strength`. The item stays solid. The item must be a positioned box (relative, absolute, sticky) for the
 * veil to cover it, and must not use `::after` itself: `dimmedVeilSx` and `disabledVeilSx` position it for you.
 */
declare function stateVeilSx(theme: Theme, strength: number): CSSObject;
/**
 * A tint (any CSS colour at `strength`, 0 to 1) mixed solid onto the page background (`background.default`): the
 * same look as the tint laid over the page, but opaque, so nothing behind the surface shows through.
 */
declare function solidTintColour(theme: Theme, tint: string, strength: number): string;
/**
 * A dimmed item's look outside `interactiveStateSx` (a component that does not use the full helper): the item as a
 * positioned box, under the theme's dimmed veil. Spread it into the item's styles while the item is dimmed.
 */
declare function dimmedVeilSx(theme: Theme): CSSObject;
/** A disabled item's look outside `interactiveStateSx`: the item as a positioned box, under the disabled veil. */
declare function disabledVeilSx(theme: Theme): CSSObject;
/**
 * A solid surface for an item on the standard: its colour, and `INTERACTIVE_STATE_SURFACE_VAR` set to it so the veil
 * of a dimmed or disabled state is drawn in the same colour. The colour must be opaque.
 */
declare function solidSurfaceSx(colour: string): CSSObject;
/**
 * The one way to style an interactive element's states, from the theme's `theme.giselle.states` tokens. Use it as an
 * `sx` value (or one entry of an `sx` array); it returns a theme callback.
 *
 * - **Every state**: the hover wash, the stronger pressed wash, and the focus ring on `:focus-visible` only.
 * - **`selected`**: a soft primary tint with the content in primary. The washes stack over the tint.
 * - **`current`**: the z12 shadow and a 2px lift; z20 on hover; the lighter paper surface in dark mode.
 * - **`dimmed`**: a veil in the item's own surface colour over the whole item (`stateVeilSx`), with the hover wash
 *   kept; the veil lifts on hover and `:focus-visible`. Ignored on a current item. No opacity: the item stays solid.
 * - **`disabled`**: wins over everything — the stronger disabled veil, a not-allowed cursor, no washes, no raise, no
 *   dim. A selected item keeps its tint (under the veil) so its value stays readable.
 *
 * A dimmed or disabled item is made a positioned box (`position: relative`) for its veil: an item that must stay
 * absolute or sticky sets its own position after this helper. It sets `INTERACTIVE_STATE_SURFACE_VAR` to its own
 * surface colour (`solidSurfaceSx`) when that is not the theme's paper.
 *
 * Shadow, lift, the veil and colour animate (`INTERACTIVE_STATE_TRANSITION_MS`); under
 * `prefers-reduced-motion: reduce` every change is instant (a current item still lifts, it just does not move
 * there). Washes and tints are background-image layers, so they sit over whatever surface colour the element has,
 * and change without a fade. Not for an element that sets its own `backgroundImage`.
 */
declare function interactiveStateSx({ selected, current, dimmed, disabled, }?: InteractiveStateOptions): (theme: Theme) => CSSObject;

/**
 * How strongly a dimmed group member steps back: the strength of the veil in its own surface colour laid over it
 * (0 is none, 1 hides it). The item itself stays solid, so nothing behind it shows through. The theme's
 * `text.secondary` is set so that dimmed text keeps 4.5:1 over `background.default` and `background.paper` in light
 * and dark mode at this value (`interactive-states.contrast.test.ts`).
 */
declare const INTERACTIVE_STATE_DIMMED_VEIL: number;
/** How strongly a disabled item steps back: the strength of its veil (see `INTERACTIVE_STATE_DIMMED_VEIL`). */
declare const INTERACTIVE_STATE_DISABLED_VEIL: number;
/**
 * The CSS variable an item with its own surface sets to that surface's solid colour, so the veil of a dimmed or
 * disabled state is drawn in it. Unset, the veil takes the theme's `background.paper`.
 */
declare const INTERACTIVE_STATE_SURFACE_VAR: "--giselle-state-surface";

interface StateGroupProps {
    /**
     * The id of the member that is current (linked to something open elsewhere), or `null`/`undefined` for none.
     * Members compare it with the id they pass to `useStateGroupMember`.
     */
    current?: string | null;
    /**
     * Whether the other members dim while one is current. Leave it `false` until the visitor has interacted with the
     * group (opened an item, used a control), so a current item first shows only its raise.
     * @default true
     */
    active?: boolean;
    /** The members, at any depth. */
    children: ReactNode$1;
}
/** A member's states within its group, ready to spread into `interactiveStateSx`. */
interface StateGroupMemberState {
    /** This member is the group's current one. */
    current: boolean;
    /** Another member is current and the group is active. */
    dimmed: boolean;
}

/**
 * Opt-in grouping for the interactive-state standard: while one member is `current`, the others dim. Renders no
 * element of its own, so it wraps any layout. Members read their state with `useStateGroupMember(id)` and pass it
 * to `interactiveStateSx`. A lone current item outside a group just raises.
 *
 * ```tsx
 * <StateGroup current={openId} active={hasInteracted}>
 *   {items.map((item) => <Row key={item.id} id={item.id} />)}
 * </StateGroup>
 * ```
 *
 * `active` defaults to `true`: the others dim as soon as one member is current. A group that should first show only
 * the raise (the Services demo) passes `active={hasInteracted}`; every group in this library passes it explicitly.
 */
declare function StateGroup({ current, active, children }: StateGroupProps): React$1.JSX.Element;
declare namespace StateGroup {
    var displayName: string;
}

/**
 * A member's states within the nearest `StateGroup`: `current` when the group's current id is this one, `dimmed`
 * when another member is current and the group is active. Outside a group, both are `false`.
 *
 * ```tsx
 * const memberState = useStateGroupMember(id);
 * <ButtonBase sx={interactiveStateSx({ selected, ...memberState })} />
 * ```
 */
declare function useStateGroupMember(id: string): StateGroupMemberState;

/**
 * Props for `<StateSlot>`. It takes every `Box` prop, and forwards its ref to the root `div`.
 */
interface StateSlotProps extends BoxProps {
    /**
     * The id this slot passes to `useStateGroupMember`: the slot is current while the group's `current` equals it.
     * Not the DOM `id`, which stays a plain `Box` prop.
     */
    memberId: string;
}

/**
 * One control's slot in a `StateGroup`. It is raised while its member is the group's current one and dimmed while
 * another member is current and the group is active; outside a group it is neither. Put it around the control
 * itself, inside any layout that adds text below (such as `ControlWithBlurb`), so the raise does not take the text
 * with it.
 */
declare const StateSlot: React$1.ForwardRefExoticComponent<Omit<StateSlotProps, "ref"> & React$1.RefAttributes<HTMLDivElement>>;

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
 * The Giselle brand theme options — the raw input to `extendTheme()`.
 *
 * Use this constant when you need to deep-merge Giselle palette defaults
 * with consumer overrides before resolving the final theme. Prefer
 * `giselleTheme` when you only need the already-resolved theme object.
 */
declare const giselleThemeOptions: CssVarsThemeOptions;
/**
 * The Giselle brand theme preset.
 *
 * A ready-to-use result of `extendTheme()` carrying the full Giselle palette
 * for both light and dark colour schemes.
 *
 * **Usage — with `ThemeProvider` directly:**
 * ```tsx
 * import { ThemeProvider } from '@mui/material/styles';
 * import { giselleTheme } from '@littlebranches/giselle-mui';
 *
 * <ThemeProvider theme={giselleTheme}>
 *   <App />
 * </ThemeProvider>
 * ```
 *
 * **Usage — via `GiselleThemeProvider` (zero-config):**
 * ```tsx
 * import { GiselleThemeProvider } from '@littlebranches/giselle-mui';
 *
 * <GiselleThemeProvider>
 *   <App />
 * </GiselleThemeProvider>
 * ```
 *
 * **Palette decisions:**
 * - `primary`   — Deep grove green / Lime (dark mode): the tree foundation
 * - `secondary` — Mango gold: the fruit accent, unchanged between modes
 * - `info`      — Accessible blue (standard MUI default family)
 * - `success`   — Leaf green `#388E3C` — distinct from primary to avoid ambiguity
 * - `warning`   — Amber orange `#ED6C02` — warm, complements the mango gold family
 * - `error`     — Standard red `#D32F2F`
 *
 * Carries the interactive-state tokens at `theme.giselle.states` (see `interactiveStateSx`).
 */
declare const giselleTheme: Omit<_mui_material_styles.Theme, "applyStyles"> & _mui_material_styles.CssVarsTheme & {
    giselle: GiselleThemeExtension;
};

interface NestedChecklistState {
    /** Whether the parent item is done (all children done). */
    parentDone: boolean;
    /**
     * Whether the parent checkbox should display indeterminate state.
     * `true` when at least one but not all children are done.
     */
    indeterminate: boolean;
    /** Current done state for each child, indexed by position. */
    childrenDone: boolean[];
    /**
     * Toggle the parent.
     * - Transitioning to `true`: marks ALL children done.
     * - Transitioning to `false`: marks ALL children undone.
     */
    toggleParent: () => void;
    /**
     * Toggle one child by index.
     * - If all children are now done → parent becomes done.
     * - If any child is now undone → parent becomes undone.
     */
    toggleChild: (index: number) => void;
}
/**
 * Manages the cascade done-state relationship between a parent item
 * (an accordion / phase) and its child items (milestones / tasks).
 *
 * ## Cascade rules
 *
 * | Action | Effect |
 * |---|---|
 * | Toggle parent → done | All children → done |
 * | Toggle parent → undone | All children → undone |
 * | Toggle child → all done | Parent → done |
 * | Toggle child → any undone | Parent → undone |
 *
 * ## Usage in TimelineCompact
 *
 * ```tsx
 * const { parentDone, indeterminate, childrenDone, toggleParent, toggleChild } =
 *   useNestedChecklist(phase.done ?? false, milestones.map(ms => ms.done ?? false));
 *
 * <Accordion
 *   checklist
 *   done={parentDone}
 *   indeterminate={indeterminate}
 *   onDoneButtonClick={toggleParent}
 *   title={phase.title}
 * >
 *   {milestones.map((ms, i) => (
 *     <MilestoneRow key={i} done={childrenDone[i]} onToggle={() => toggleChild(i)} />
 *   ))}
 * </Accordion>
 * ```
 *
 * @param initialParentDone - Initial done state for the parent.
 * @param initialChildrenDone - Initial done state for each child, positionally indexed.
 */
declare function useNestedChecklist(initialParentDone: boolean, initialChildrenDone: boolean[]): NestedChecklistState;

type StatCardColor = 'primary' | 'secondary' | 'info' | 'success' | 'warning' | 'error';
/**
 * Data-layer representation of a single `StatCard` entry.
 *
 * Use this type in data factory files instead of defining a local equivalent.
 * The view layer maps `iconId` to `<GiselleIcon icon={iconId} />` — no `ReactNode`
 * is stored in the data layer.
 *
 * ```ts
 * const stats: StatCardItem[] = [
 *   { label: 'Components', value: '10 of ~20', color: 'primary', iconId: 'solar:widget-bold-duotone', sparkline: [3,4,5,6,7,8,9,10] },
 * ];
 * ```
 */
interface StatCardItem {
    label: string;
    value: string | number;
    trend?: number;
    trendLabel?: string;
    color: StatCardColor;
    /** Iconify icon ID — rendered as `<GiselleIcon icon={iconId} />` in the view layer. */
    iconId: string;
    sparkline?: number[];
}
interface StatCardProps extends Omit<CardProps, 'title' | 'color'> {
    /** Card label, e.g. `"Weekly sales"`. */
    label: string;
    /** Pre-formatted display value, e.g. `"714k"` or `"551"`. */
    value: string | number;
    /**
     * Trend percentage. Positive = upward trend (green arrow), negative = downward (red arrow).
     *
     * @example 2.6 → `+2.6%`
     */
    trend?: number;
    /** Supplementary label next to the trend, e.g. `"last week"`. */
    trendLabel?: string;
    /**
     * Icon slot — accepts any `ReactNode`. No icon-library dependency inside this component.
     *
     * ```tsx
     * icon={<GiselleIcon icon="solar:widget-bold-duotone" width={28} />}
     * ```
     */
    icon?: ReactNode$1;
    /**
     * Palette key controlling background tint, trend colour, and sparkline colour.
     * @default 'primary'
     */
    color?: StatCardColor;
    /**
     * Chart slot — accepts any `ReactNode`. Renders bottom-right inside the card.
     *
     * No chart-library dependency inside this component. Pass a pre-configured
     * chart element from the consumer. Use `STAT_CARD_SPARKLINE_OPTIONS` from
     * `stat-card.styles.ts` as the base options for the canonical 84×56 slot.
     *
     * ```tsx
     * chart={
     *   <ReactApexChart
     *     type="line"
     *     series={[{ data: sparkline }]}
     *     options={{ ...STAT_CARD_SPARKLINE_OPTIONS, colors: [theme.palette.primary.dark] }}
     *     width={84}
     *     height={56}
     *   />
     * }
     * ```
     */
    chart?: ReactNode$1;
    /**
     * Decoration slot — any `ReactNode`, rendered behind the content in an
     * `aria-hidden`, click-through layer that the card clips at its edges. The
     * graphic is stretched to fill the layer, so any SVG works: an Iconify icon
     * via `GiselleIcon`, an inline or SVGR component, or a CSS-masked `<span>`
     * for an SVG file with its own colours. It inherits the card's colour, so
     * shapes drawn in `currentColor` pick up the palette tint. Pass `null` to
     * render no decoration.
     *
     * ```tsx
     * decoration={<GiselleIcon icon="tabler:square-rounded-filled" />}
     * ```
     *
     * @default <StatCardShape />
     */
    decoration?: ReactNode$1;
    /**
     * MUI `sx` for the decoration layer — position, `width`/`height`, `opacity`,
     * `color`. Merged over the default: `STAT_CARD_DECORATION_SIZE` square at
     * `top: -20, left: -20`.
     *
     * ```tsx
     * decorationSx={{ top: 0, left: -20, width: 240, height: 240, opacity: 0.24, color: 'primary.main' }}
     * ```
     */
    decorationSx?: SxProps<Theme>;
    /** MUI `sx` override on the root `Card`. */
    sx?: SxProps<Theme>;
}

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

/** The rows that belong on `page`. */
declare function rowInPage<T>(data: T[], page: number, rowsPerPage: number): T[];
/** How many blank rows keep a later page as tall as the full ones before it. */
declare function emptyRows(page: number, rowsPerPage: number, arrayLength: number): number;
/** A `[].sort()` comparator for a column, given by key or dot path. */
declare function getComparator<Row>(order: 'asc' | 'desc', orderBy: PropertyKey): (a: Row, b: Row) => number;

type SortOrder = 'asc' | 'desc';
interface UseTableStateProps {
    defaultDense?: boolean;
    defaultOrderBy?: string;
    defaultSelected?: string[];
    defaultRowsPerPage?: number;
    defaultCurrentPage?: number;
    defaultOrder?: SortOrder;
}
type UseTableStateReturn = ReturnType<typeof useTableState>;
/**
 * Holds the sort, selection, paging and density state of a hand-built MUI table. Pair it with
 * `SortableTableHead`, `TablePager`, `TableRowsSkeleton` and `TableRowFiller`.
 *
 * @example
 * ```tsx
 * const table = useTableState({ defaultOrderBy: 'name' });
 * const sorted = [...rows].sort(getComparator(table.order, table.orderBy));
 * ```
 */
declare function useTableState(props?: UseTableStateProps): {
    dense: boolean;
    setDense: React$1.Dispatch<React$1.SetStateAction<boolean>>;
    onChangeDense: (event: React.ChangeEvent<HTMLInputElement>) => void;
    onRowDeleted: (rowsOnPage: number) => void;
    onRowsDeleted: (rowsOnPage: number, rowsInTotal: number) => void;
    page: number;
    setPage: React$1.Dispatch<React$1.SetStateAction<number>>;
    rowsPerPage: number;
    setRowsPerPage: React$1.Dispatch<React$1.SetStateAction<number>>;
    onResetPage: () => void;
    onChangePage: (_event: unknown, nextPage: number) => void;
    onChangeRowsPerPage: (event: React.ChangeEvent<HTMLInputElement>) => void;
    selected: string[];
    setSelected: React$1.Dispatch<React$1.SetStateAction<string[]>>;
    onSelectRow: (id: string) => void;
    onSelectAllRows: (checked: boolean, ids: string[]) => void;
    order: "desc" | "asc";
    setOrder: React$1.Dispatch<React$1.SetStateAction<"desc" | "asc">>;
    orderBy: string;
    setOrderBy: React$1.Dispatch<React$1.SetStateAction<string>>;
    onSort: (id: string) => void;
};

interface GiselleThemeProviderProps {
    /** Child components that will receive the Giselle theme. */
    children: ReactNode$1;
    /**
     * Partial theme options deep-merged on top of the Giselle brand defaults.
     *
     * Use for targeted adjustments — swapping the primary colour, adjusting typography
     * scale — while keeping the rest of the Giselle palette intact.
     *
     * Ignored when `theme` is provided.
     *
     * **Example — override primary to blue:**
     * ```tsx
     * <GiselleThemeProvider
     *   themeOverrides={{ colorSchemes: { light: { palette: { primary: { main: '#1976d2' } } } } }}
     * >
     *   <App />
     * </GiselleThemeProvider>
     * ```
     */
    themeOverrides?: CssVarsThemeOptions;
    /**
     * A fully custom theme created with `extendTheme()`. When provided,
     * `themeOverrides` is ignored and this theme is used as-is.
     *
     * **Example:**
     * ```tsx
     * import { extendTheme } from '@mui/material/styles';
     *
     * const myTheme = extendTheme({ colorSchemes: { light: { palette: { primary: { main: '#e91e63' } } } } });
     *
     * <GiselleThemeProvider theme={myTheme}>
     *   <App />
     * </GiselleThemeProvider>
     * ```
     */
    theme?: CssVarsTheme;
    /**
     * Initial color scheme applied before the user or system preference is read.
     *
     * @default 'system'
     */
    defaultMode?: 'light' | 'dark' | 'system';
    /**
     * Where MUI stores the visitor's light/dark mode. Pass the same key to MUI's `InitColorSchemeScript` (with
     * `attribute="data-mui-color-scheme"`) so the stored mode is applied before the first paint.
     * @default 'mui-mode' (MUI's own default)
     */
    modeStorageKey?: string;
    /** Where MUI stores the resolved light/dark scheme; pass the same key to `InitColorSchemeScript`. */
    colorSchemeStorageKey?: string;
}

/**
 * Zero-config theme provider for `@littlebranches/giselle-mui`.
 *
 * Ships with the Giselle brand palette (Deep grove green + Mango gold) as
 * the default — wrap your application and every MUI component gets the
 * correct theme with no extra setup.
 *
 * ## Usage — zero config
 * ```tsx
 * import { GiselleThemeProvider } from '@littlebranches/giselle-mui';
 *
 * export default function RootLayout({ children }: { children: React.ReactNode }) {
 *   return (
 *     <html lang="en" suppressHydrationWarning>
 *       <body>
 *         <GiselleThemeProvider>{children}</GiselleThemeProvider>
 *       </body>
 *     </html>
 *   );
 * }
 * ```
 *
 * ## Usage — partial overrides
 * ```tsx
 * <GiselleThemeProvider
 *   themeOverrides={{ colorSchemes: { light: { palette: { primary: { main: '#1976d2' } } } } }}
 * >
 *   <App />
 * </GiselleThemeProvider>
 * ```
 *
 * ## Usage — fully custom theme
 * ```tsx
 * import { extendTheme } from '@mui/material/styles';
 *
 * const myTheme = extendTheme({ colorSchemes: { light: { palette: { primary: { main: '#e91e63' } } } } });
 *
 * <GiselleThemeProvider theme={myTheme}><App /></GiselleThemeProvider>
 * ```
 *
 * Also emits default values for the shared `--layout-header-mobile-height` /
 * `--layout-header-desktop-height` CSS custom properties at `:root`, so any
 * component that reads them (e.g. in Storybook, with no consuming app's own
 * layout wrapper present) resolves a real value. A consuming app's own
 * declaration of the same variable names — even on `body`, as
 * a consuming app's layout shell already does — still wins; no
 * override prop is needed for this, it's ordinary CSS cascade behaviour.
 *
 * Renders `<CssBaseline>` — required, not decorative, in CSS-variables mode:
 * without it, any un-`<Typography>`-wrapped text (a raw string in a plain
 * `<Box>`, for instance) never picks up the theme's `fontFamily` at all and
 * silently falls back to the browser's own default font. See this folder's
 * README's "Design decisions" for the full explanation.
 *
 * **Quality status (25 Sep 2026):** DoD 23/27 · Best practices not re-audited
 */
declare function GiselleThemeProvider({ children, themeOverrides, theme, defaultMode, modeStorageKey, colorSchemeStorageKey, }: GiselleThemeProviderProps): React$1.JSX.Element;

type GiselleDefaultMode = NonNullable<GiselleThemeProviderProps['defaultMode']>;
/**
 * The light/dark mode the visitor gets until they choose one: the surrounding `GiselleThemeProvider`'s
 * `defaultMode` (`'system'` outside one). A settings drawer compares the current mode against it to tell whether the
 * mode was changed.
 */
declare function useGiselleDefaultMode(): GiselleDefaultMode;

/**
 * Minimum contract for all settings state shapes managed by `GiselleSettingsProvider`.
 * Every consumer's settings type must include `version` for storage migration support.
 */
type BaseSettingsState = {
    version: string;
};
/**
 * Context value exposed by `GiselleSettingsProvider`.
 * Access via `useGiselleSettings<TState>()`.
 */
type GiselleSettingsContextValue<TState> = {
    /** Current persisted settings state. */
    state: TState;
    /**
     * Partially update the settings state.
     * The supplied object is shallow-merged with the current state.
     *
     * **Example:**
     * ```ts
     * setState({ mode: 'dark' }); // only overrides `mode`
     * ```
     */
    setState: (partial: Partial<TState>) => void;
    /**
     * Update a single typed field.
     * Key and value are correlated at the type level — no stringly-typed APIs.
     *
     * **Example:**
     * ```ts
     * setField('mode', 'dark');
     * setField('fontSize', 16);
     * ```
     */
    setField: <K extends keyof TState>(key: K, value: TState[K]) => void;
    /**
     * The `defaultSettings` the provider was given: the reset target, and what a settings drawer reads to decide which
     * options to show (an option appears only if its key is present) and what each option's own reset goes back to.
     */
    defaultSettings: TState;
    /** `true` when the current state differs from `defaultSettings` (deep comparison). */
    canReset: boolean;
    /** Reset state to `defaultSettings` and clear persisted storage. */
    onReset: () => void;
    /** Whether the settings panel drawer is open. */
    openDrawer: boolean;
    /** Close the settings panel drawer. */
    onCloseDrawer: () => void;
    /** Toggle the settings panel drawer open/closed. */
    onToggleDrawer: () => void;
};
/**
 * Custom storage adapter for `GiselleSettingsProvider`.
 *
 * Implement this interface to use a custom storage backend (e.g. IndexedDB,
 * server-synced state, or a cookie library with custom serialisation options).
 *
 * **Example (IndexedDB via a simple wrapper):**
 * ```ts
 * const myAdapter: StorageAdapter<MySettings> = {
 *   get: () => indexedDBStore.get('settings'),
 *   set: (value) => indexedDBStore.set('settings', value),
 *   clear: () => indexedDBStore.delete('settings'),
 * };
 *
 * <GiselleSettingsProvider storage={myAdapter} defaultSettings={defaults}>
 *   <App />
 * </GiselleSettingsProvider>
 * ```
 */
type StorageAdapter<TState> = {
    /** Read the stored settings. Returns `null` when nothing is stored. */
    get: () => TState | null;
    /** Write the full settings object to storage. */
    set: (value: TState) => void;
    /** Remove the stored settings (called on `onReset`). */
    clear: () => void;
};
/**
 * Props for `GiselleSettingsProvider<TState>`.
 */
type GiselleSettingsProviderProps<TState extends BaseSettingsState> = {
    /** Child components that receive settings via context. */
    children?: ReactNode$1;
    /**
     * Default settings — used when nothing is persisted, and as the reset target.
     *
     * Must include a `version` field. Increment the version whenever the settings
     * schema changes to trigger an automatic reset on clients that have stale storage.
     *
     * **Example:**
     * ```ts
     * const defaultSettings = { version: '2', mode: 'light', fontSize: 14 };
     * ```
     */
    defaultSettings: TState;
    /**
     * Pre-resolved initial state from a server layer (e.g. Next.js RSC reading cookies).
     *
     * Pass this to avoid a hydration mismatch when the stored value differs from the
     * server-rendered default. When omitted, the provider reads from storage in a
     * mount-only `useEffect` (after the first render).
     */
    initialState?: TState;
    /**
     * Storage key used when `storage` is `'localStorage'` or `'cookie'`.
     *
     * @default 'giselle-settings'
     */
    storageKey?: string;
    /**
     * Storage backend.
     *
     * - `'localStorage'` — default; SSR-safe, reads/writes `window.localStorage`
     * - `'cookie'` — reads/writes `document.cookie`; pair with `initialState` from an
     *   RSC layer for SSR hydration without a flash
     * - `StorageAdapter<TState>` — fully custom adapter for any storage backend
     *
     * @default 'localStorage'
     */
    storage?: 'localStorage' | 'cookie' | StorageAdapter<TState>;
};

/**
 * The library's standard settings state. Every key but `version` is optional: an app opts a setting in by
 * including its key in its defaults, and a settings drawer shows only the settings whose keys are present.
 *
 * `mode` is not here — light/dark stays with MUI's own colour-scheme storage (`useColorScheme`, applied before
 * paint by `InitColorSchemeScript`).
 */
type GiselleStandardSettings = BaseSettingsState & {
    /** `'high'` darkens the light scheme's page background so surfaces stand out. */
    contrast?: 'default' | 'high';
    /** Text direction. The library sets `dir` on `<html>`; right-to-left styling needs the app's RTL cache. */
    direction?: 'ltr' | 'rtl';
    /** Dashboard layouts: a narrower content area on very wide screens. Stored only; the app's layout reads it. */
    compactLayout?: boolean;
    /** Dashboard layouts: where the navigation sits. Stored only; the app's layout reads it. */
    navLayout?: 'vertical' | 'horizontal' | 'mini';
    /** Dashboard layouts: whether the navigation blends with the page or stands apart. Stored only. */
    navColor?: 'integrate' | 'apparent';
    /** Name of the primary colour preset (`'default'` keeps the theme's own primary). */
    primaryColor?: string;
    /** `id` of the body font option (see `GiselleFontOption`). */
    fontFamily?: string;
    /** Root font size in px; every `rem` scales with it. */
    fontSize?: number;
};
/** A primary colour preset: the six shades the theme's `primary` palette needs. */
type GiselleColorPreset = {
    /** The preset's name for people: a settings drawer's swatch is called this (e.g. `'Blue'`). */
    label?: string;
    lighter: string;
    light: string;
    main: string;
    dark: string;
    darker: string;
    contrastText: string;
};
/**
 * A body font a settings drawer offers. The app loads the font itself (the library never does); `fontFamily` is
 * the CSS value to apply, e.g. `"'Inter', sans-serif"` or a `next/font` variable `'var(--font-inter)'`.
 */
type GiselleFontOption = {
    /** Stored in the settings and on `<html data-giselle-font>`: lowercase letters, digits and hyphens. */
    id: string;
    /** Shown in the drawer. */
    label: string;
    /** The CSS `font-family` value. */
    fontFamily: string;
};
/** What the standard settings CSS is built from — the library's defaults, or an app's own. */
type GiselleSettingsConfig = {
    /** Presets by name. `'default'` needs no entry: it keeps the theme's own primary. */
    presets: Record<string, GiselleColorPreset>;
    /** Body font options; the first is the default. */
    fonts: readonly GiselleFontOption[];
    /** Root font size the theme was designed at, in px; no rule is emitted for it, so the visitor's own default stands. */
    defaultFontSize: number;
    /** Light-scheme page background under high contrast. */
    highContrastBackground: string;
    /** The theme's CSS variable prefix (`''` for an unprefixed theme). @default 'mui' */
    cssVarPrefix?: string;
    /**
     * How the theme marks the dark scheme on `<html>` (its `colorSchemeSelector`): high contrast applies whenever it
     * isn't dark, including before any scheme is set. @default '[data-mui-color-scheme="dark"]'
     */
    darkSchemeSelector?: string;
};

/**
 * Props for `SettingsDrawer`. Its state, defaults, `canReset` and open state all come from the surrounding
 * `GiselleSettingsProvider`; mode comes from MUI's `useColorScheme`.
 */
interface SettingsDrawerProps extends Omit<DrawerProps, 'open' | 'onClose' | 'anchor' | 'children' | 'sx' | 'ref'> {
    /** Presets and fonts the drawer offers — pass the same config as the CSS bridge. @default GISELLE_SETTINGS_CONFIG */
    config?: GiselleSettingsConfig;
    /** MUI sx forwarded to the drawer's panel. */
    sx?: SxProps<Theme>;
    /**
     * Keep the page scrollable while the drawer is open, so a sticky header stays in place; `false` restores MUI's
     * scroll lock. @default true
     */
    disableScrollLock?: boolean;
}

/**
 * The settings drawer: a side panel over the page where a visitor changes the standard settings — mode, contrast,
 * colour preset, body font and size (plus right-to-left, compact and nav when an app opts into them), with
 * fullscreen, a reset per block and "Reset all" (with a dot, and a matching name, while anything differs from its
 * default — the mode included).
 *
 * Everything comes from the surrounding `GiselleSettingsProvider`: an option shows only if its key is in the
 * provider's `defaultSettings`, and each block resets to that default. Mode is MUI's own (`useColorScheme`); it is
 * always offered, and "Reset all" resets it to the theme provider's `defaultMode`. Open the drawer with
 * `SettingsButton`, or the provider's `onToggleDrawer`.
 */
declare const SettingsDrawer: React$1.ForwardRefExoticComponent<SettingsDrawerProps & React$1.RefAttributes<HTMLDivElement>>;

/** Props for `SettingsButton`: an `IconButton` whose content, name and click are wired to the settings drawer. */
type SettingsButtonProps = Omit<IconButtonProps, 'children' | 'ref'>;

/**
 * The gear an app puts in its header: opens and closes the settings drawer, with a dot (and a matching name) while
 * the settings or the mode differ from their defaults. Render it inside the same `GiselleSettingsProvider` as the
 * drawer.
 */
declare const SettingsButton: React$1.ForwardRefExoticComponent<SettingsButtonProps & React$1.RefAttributes<HTMLButtonElement>>;

/** Props for `FullscreenButton`: an `IconButton` whose own content and pressed state are managed. */
type FullscreenButtonProps = Omit<IconButtonProps, 'children' | 'ref'>;

/**
 * Enters and leaves fullscreen for the page, in the settings drawer's header. A toggle: its name, tooltip and
 * `aria-pressed` say which way it goes, and it follows the browser when fullscreen is left some other way (Esc).
 * Renders nothing where the browser has no Fullscreen API.
 */
declare const FullscreenButton: React$1.ForwardRefExoticComponent<FullscreenButtonProps & React$1.RefAttributes<HTMLButtonElement>>;

/**
 * A color-swatch option: an icon tinted with `color`, inside a selectable
 * surface — not a bare color circle (the reference app's own preset picker
 * tints a single shared icon per option, it never renders plain color dots).
 * `label` is required and used as the accessible name only — swatches show
 * no visible caption, matching the reference's icon-only convention for
 * this specific kind.
 */
interface OptionListSwatchItem {
    id: string;
    kind: 'swatch';
    /** A 3- or 6-digit hex color (e.g. `#0288D1`) the icon is tinted with. Validated before use. */
    color: string;
    icon: ReactNode$1;
    label: string;
}
/**
 * An icon option. `label` is required — the icon is `aria-hidden`, so `label`
 * is the option's only accessible name, whether or not it's also shown as text.
 */
interface OptionListIconItem {
    id: string;
    kind: 'icon';
    icon: ReactNode$1;
    label: string;
    /**
     * Optional per-option `sx`, merged onto this option's own `SelectableCard`
     * (after the shared icon-card layout styles). For consumers whose options
     * carry their own inline styling — e.g. a font-family picker previewing
     * each choice in its own typeface — rather than a list-wide style that
     * would apply identically to every option.
     */
    sx?: SxProps<Theme>;
    /** Hides the visible caption text below the icon. @default false */
    hideCaption?: boolean;
}
/** A text-label-only option. */
interface OptionListLabelItem {
    id: string;
    kind: 'label';
    label: string;
}
type OptionListItem = OptionListSwatchItem | OptionListIconItem | OptionListLabelItem;
/**
 * Props for `<OptionList>`. A Tier 3 composition component — the item shape
 * is the real API surface; container props stay minimal (docs/components/api-design-rules.md).
 */
interface OptionListProps extends Omit<BoxProps, 'onChange' | 'children' | 'sx' | 'defaultValue' | 'ref'> {
    /** The options to render, each declaring its own render-kind. */
    options: OptionListItem[];
    /** The currently selected option's `id`. */
    value: string;
    /** Called with the clicked option's `id`. */
    onChange: (id: string) => void;
    /** Grid column count. @default 3 */
    columns?: number;
    /** MUI sx prop — forwarded to root element. */
    sx?: SxProps<Theme>;
}

/** Props for `ColorPresetOptions`: a swatch grid of primary colour presets. */
interface ColorPresetOptionsProps extends Omit<OptionListProps, 'options' | 'onChange'> {
    /** Presets by name (`'default'` excluded: it is always shown first, as `defaultColor`). */
    presets: Record<string, GiselleColorPreset>;
    /** The colour shown for `'default'`: the theme's own primary. */
    defaultColor: string;
    /** The selected preset's name. */
    value: string;
    /** Called with a preset's name when its swatch is chosen. */
    onChangeOption: (name: string) => void;
}

/**
 * The grid of primary colour presets in the settings drawer: one swatch per preset, the theme's own colour
 * (`'default'`) first, each a toggle button with an accessible name. Built on `OptionList`'s swatch kind, like
 * `FontFamilyOptions` is built on its icon kind.
 */
declare const ColorPresetOptions: React$1.ForwardRefExoticComponent<ColorPresetOptionsProps & React$1.RefAttributes<HTMLDivElement>>;

/**
 * Generic settings state provider for MUI applications.
 *
 * Persists UI settings (color mode, font size, direction, etc.) to `localStorage`
 * and exposes them via `useGiselleSettings<TState>()`. Includes built-in drawer
 * open/close state for a settings panel.
 *
 * ## Zero-config usage
 * ```tsx
 * type MySettings = { version: string; mode: 'light' | 'dark' };
 * const defaultSettings: MySettings = { version: '1', mode: 'light' };
 *
 * <GiselleSettingsProvider defaultSettings={defaultSettings}>
 *   <App />
 * </GiselleSettingsProvider>
 * ```
 *
 * ## Reading settings
 * ```ts
 * const { state, setField, canReset, onReset } = useGiselleSettings<MySettings>();
 * ```
 *
 * ## Storage backends
 * ```tsx
 * // Default — localStorage
 * <GiselleSettingsProvider defaultSettings={defaults}><App /></GiselleSettingsProvider>
 *
 * // Cookie-based (pair with initialState from RSC for SSR hydration)
 * <GiselleSettingsProvider storage="cookie" defaultSettings={defaults}><App /></GiselleSettingsProvider>
 *
 * // Custom adapter
 * <GiselleSettingsProvider storage={myAdapter} defaultSettings={defaults}><App /></GiselleSettingsProvider>
 * ```
 *
 * ## Schema migration
 * Increment `version` in `defaultSettings` whenever the settings shape changes.
 * The provider resets all stored state automatically when a version mismatch is detected.
 *
 * **Quality status (18 Sep 2026):** DoD 21/27 · Best practices not re-audited
 */
declare function GiselleSettingsProvider<TState extends BaseSettingsState>({ children, defaultSettings, initialState, storageKey, storage, }: GiselleSettingsProviderProps<TState>): React$1.JSX.Element;

/**
 * Props for `GiselleThemeAndSettingsProvider` — a convenience wrapper that
 * composes `GiselleThemeProvider` and `GiselleSettingsProvider` in one component
 * and optionally bridges settings state to the MUI color scheme.
 */
type GiselleThemeAndSettingsProviderProps<TState extends BaseSettingsState> = GiselleSettingsProviderProps<TState> & {
    /**
     * Partial theme options deep-merged on top of the Giselle brand defaults.
     * Ignored when `theme` is provided. Same as `GiselleThemeProviderProps.themeOverrides`.
     */
    themeOverrides?: CssVarsThemeOptions;
    /**
     * A fully custom theme created with `extendTheme()`. When provided, `themeOverrides`
     * is ignored. Same as `GiselleThemeProviderProps.theme`.
     */
    theme?: CssVarsTheme;
    /**
     * Initial color scheme applied before settings are read.
     * Same as `GiselleThemeProviderProps.defaultMode`.
     *
     * @default 'system'
     */
    defaultMode?: 'light' | 'dark' | 'system';
    /**
     * Map settings state to an MUI color scheme mode.
     *
     * When provided, the MUI color scheme is synced to the returned value
     * whenever settings change. Use this to drive `light`/`dark`/`system` mode
     * from your settings state.
     *
     * **Example:**
     * ```ts
     * getMode={(s) => s.mode}
     * ```
     */
    getMode?: (state: TState) => 'light' | 'dark' | 'system' | undefined;
};

/**
 * Convenience wrapper that composes `GiselleThemeProvider` and
 * `GiselleSettingsProvider` in a single component, with an optional bridge
 * that syncs settings state to the MUI color scheme.
 *
 * ## Zero-config usage
 * ```tsx
 * const defaultSettings = { version: '1', mode: 'light' as const };
 *
 * <GiselleThemeAndSettingsProvider defaultSettings={defaultSettings}>
 *   <App />
 * </GiselleThemeAndSettingsProvider>
 * ```
 *
 * ## With color scheme sync
 * ```tsx
 * <GiselleThemeAndSettingsProvider
 *   defaultSettings={defaultSettings}
 *   getMode={(s) => s.mode}
 * >
 *   <App />
 * </GiselleThemeAndSettingsProvider>
 * ```
 *
 * ## With cookie storage + SSR hydration
 *
 * Read the stored settings server-side (e.g. via Next.js `cookies()`), parse them,
 * and pass as `initialState` to avoid a flash of default settings on first render.
 * ```tsx
 * // In a Next.js RSC (app/layout.tsx) — read + parse the stored cookie
 * const raw = (await cookies()).get('giselle-settings')?.value ?? null;
 * const initialState = raw ? (JSON.parse(raw) as typeof defaultSettings) : undefined;
 *
 * <GiselleThemeAndSettingsProvider
 *   defaultSettings={defaultSettings}
 *   initialState={initialState}
 *   storage="cookie"
 *   getMode={(s) => s.mode}
 * >
 *   <App />
 * </GiselleThemeAndSettingsProvider>
 * ```
 *
 * **Quality status (18 Sep 2026):** DoD 22/27 · Best practices not re-audited
 */
declare function GiselleThemeAndSettingsProvider<TState extends BaseSettingsState>({ children, defaultSettings, initialState, storageKey, storage, themeOverrides, theme, defaultMode, getMode, }: GiselleThemeAndSettingsProviderProps<TState>): React$1.JSX.Element;

/**
 * Access the Giselle settings context.
 *
 * Must be called within a `<GiselleSettingsProvider>` tree.
 * Pass the same `TState` type that was used on the provider for full type safety.
 *
 * **Example:**
 * ```ts
 * const { state, setField, canReset, onReset } = useGiselleSettings<MySettings>();
 * ```
 *
 * @throws {Error} When called outside a `GiselleSettingsProvider`.
 */
declare function useGiselleSettings<TState extends BaseSettingsState>(): GiselleSettingsContextValue<TState>;

type GiselleSettingsCssBridgeProps = {
    /**
     * Presets, fonts and the rest the CSS is built from. Keep it stable (a module constant): the CSS is rebuilt when
     * this object changes. @default GISELLE_SETTINGS_CONFIG
     */
    config?: GiselleSettingsConfig;
};
/**
 * Applies the standard settings to the page: renders the CSS that maps `<html data-giselle-*>` attributes to the
 * theme (`getGiselleSettingsCss`), and keeps those attributes in step with the settings provider's state. Render it
 * inside a `GiselleSettingsProvider` holding `GiselleStandardSettings`; the pre-paint script sets the same
 * attributes before React runs, and this takes over once it does (before the next paint, so nothing flashes).
 */
declare function GiselleSettingsCssBridge({ config, }: GiselleSettingsCssBridgeProps): React$1.JSX.Element;

type GiselleSettingsScriptOptions = {
    /** Where the settings are stored: the same `storage` the settings provider uses. @default 'cookie' */
    storage?: 'cookie' | 'localStorage';
    /** The same `storageKey` the settings provider uses. @default 'giselle-settings' */
    storageKey?: string;
    /** The `version` of the app's default settings; stored settings from another version are ignored. */
    version?: string;
};
/**
 * The pre-paint script's source: reads the stored standard settings and sets their `<html>` attributes (see
 * `GISELLE_SETTINGS_ATTRIBUTES`) before the first paint, so a static page shows the visitor's settings without a
 * flash. Only values matching `GISELLE_SETTINGS_VALUE_PATTERN` are set; anything unreadable is ignored.
 */
declare function getGiselleSettingsScript({ storage, storageKey, version, }?: GiselleSettingsScriptOptions): string;
/**
 * The pre-paint script as an element, for the app's `<head>` (next to MUI's `InitColorSchemeScript`, which does
 * the same for light/dark mode). Its text is generated by the library from the options above, never from stored
 * data, which is why it is set as inline HTML.
 */
declare function GiselleSettingsScript(options: GiselleSettingsScriptOptions): React$1.JSX.Element;

type CssRules = Record<string, Record<string, string>>;
/**
 * The CSS that turns `<html data-giselle-*>` attributes into the theme's look, keyed only on attributes so it works
 * on the first paint of a static page (the pre-paint script sets them before React runs) and needs no theme rebuild:
 *
 * - **preset:** the primary palette variables (all six shades, their channels, and the primary shadow);
 * - **contrast `high`:** the page background, whenever the scheme isn't dark;
 * - **font:** the body font variable the theme's typography reads (headings keep the theme's heading font);
 * - **font size:** the root font size, so every `rem` scales. None is set for the default size, so a visitor's own
 *   browser font size still applies when they haven't chosen one.
 *
 * Preset and font names that aren't safe attribute values are skipped.
 */
declare function getGiselleSettingsCss(config: GiselleSettingsConfig): CssRules;

/**
 * Which `<html>` attribute carries each standard setting. One table for both writers — the pre-paint script
 * (`getGiselleSettingsScript`) and the React side (`applyGiselleSettingsAttributes`) — so they can't drift.
 */
declare const GISELLE_SETTINGS_ATTRIBUTES: {
    readonly contrast: "data-giselle-contrast";
    readonly primaryColor: "data-giselle-preset";
    readonly fontFamily: "data-giselle-font";
    readonly fontSize: "data-giselle-font-size";
    readonly compactLayout: "data-giselle-compact";
    readonly navLayout: "data-giselle-nav-layout";
    readonly navColor: "data-giselle-nav-color";
    readonly direction: "dir";
};
/** A setting's value as an attribute value, or `null` when it is missing or not a safe value. */
declare function toGiselleAttributeValue(value: unknown): string | null;
/**
 * Sets each standard setting present in `settings` as its attribute on `element` (usually `<html>`), and returns
 * the attributes it set. A setting that is absent is left alone — the app didn't opt into it, so an attribute it
 * set itself (its own `<html dir>`, say) stays; one that is present but unsafe has its attribute removed. The CSS
 * from `getGiselleSettingsCss` does the rest.
 */
declare function applyGiselleSettingsAttributes(element: Element, settings: Partial<GiselleStandardSettings>): string[];

/** Bump when the standard settings' shape changes: stored settings from an older version are then dropped. */
declare const GISELLE_STANDARD_SETTINGS_VERSION = "1";
/** The cookie (or localStorage) key the standard settings are stored under, unless an app chooses its own. */
declare const GISELLE_SETTINGS_STORAGE_KEY = "giselle-settings";
/** The font size slider's range, in px. */
declare const GISELLE_FONT_SIZE_RANGE: {
    readonly min: 12;
    readonly max: 20;
    readonly step: 1;
};
/** The five primary colour presets offered besides `'default'` (which keeps the theme's own primary). */
declare const GISELLE_COLOR_PRESETS: Record<string, GiselleColorPreset>;
/**
 * The default body fonts. The first is the theme's own body font, so choosing it changes nothing. The app loads
 * whichever it offers; pass your own list when your fonts load under other names (e.g. `next/font` variables).
 */
declare const GISELLE_FONT_OPTIONS: readonly GiselleFontOption[];
/** Every standard setting at its default. An app keeps the keys it wants its drawer to show. */
declare const GISELLE_DEFAULT_SETTINGS: Required<GiselleStandardSettings>;
/** The library's default CSS config: the presets and fonts above, and the theme's own grey for high contrast. */
declare const GISELLE_SETTINGS_CONFIG: GiselleSettingsConfig;
/**
 * The CSS variable the theme's body font reads (`theme.typography.fontFamily` is
 * `var(--giselle-font-body, <the theme's own stack>)`), so a font choice is a variable, not a theme rebuild.
 */
declare const GISELLE_BODY_FONT_VAR = "--giselle-font-body";

/**
 * Props for {@link GiselleIcon}.
 *
 * Extends `Omit<React.HTMLAttributes<HTMLSpanElement>, 'style' | 'className' | 'children'>`
 * to support `id`, `aria-*`, `data-*`, and other standard HTML attributes forwarded
 * to the outer `Box component="span"` wrapper.
 *
 * Not extending `BoxProps` or `IconProps` directly — `@iconify/react` types `display` as
 * `string | number`, which conflicts with MUI Box's `ResponsiveStyleValue<Display>`.
 * `className` and `style` are intentionally kept as explicit props because they are
 * forwarded to the inner `Icon` SVG element, not the outer wrapper.
 */
interface GiselleIconProps extends Omit<React__default.HTMLAttributes<HTMLSpanElement>, 'style' | 'className' | 'children'> {
    /**
     * Iconify icon identifier in the format `"prefix:name"`,
     * e.g. `"solar:rocket-bold-duotone"` or `"logos:react"`.
     */
    icon: string;
    /**
     * MUI `sx` prop for theming, spacing, color, and responsive styles.
     * Applied to the outer `Box component="span"` wrapper.
     */
    sx?: SxProps<Theme>;
    /**
     * Icon width in pixels (or any valid CSS length string).
     * @default 20
     */
    width?: number | string;
    /**
     * Icon height in pixels (or any valid CSS length string).
     * Defaults to `width` when omitted, keeping icons square by default.
     */
    height?: number | string;
    /** HTML `class` attribute forwarded to the inner `Icon` SVG element. */
    className?: string;
    /** Inline style forwarded to the inner `Icon` SVG element. */
    style?: React__default.CSSProperties;
    /**
     * Flip the icon horizontally, vertically, or both.
     * @example `"horizontal"` | `"vertical"` | `"horizontal,vertical"`
     */
    flip?: IconProps['flip'];
    /**
     * Rotate the icon.
     * Accepts 0–3 (quarter-turn increments) or a CSS angle string like `"90deg"`.
     */
    rotate?: IconProps['rotate'];
}

/**
 * GiselleIcon — zero-dependency icon component with MUI `sx` support.
 *
 * A thin wrapper around `@iconify/react`'s `Icon` that adds the full MUI `sx`
 * API for theming, spacing, and responsive styles.
 *
 * @example
 * // Default size (20px square)
 * import { GiselleIcon } from '@littlebranches/giselle-mui';
 * <GiselleIcon icon="solar:rocket-bold-duotone" />
 *
 * @example
 * // Custom size with sx theming
 * <GiselleIcon icon="logos:typescript-icon" width={36} sx={{ color: 'primary.main' }} />
 *
 * @example
 * // As a ReactNode slot inside MetricCard
 * import { MetricCard, MetricCardDecoration, GiselleIcon } from '@littlebranches/giselle-mui';
 * <MetricCard
 *   value="20+"
 *   label="Years"
 *   icon={<GiselleIcon icon="solar:clock-circle-bold-duotone" width={36} />}
 *   decoration={<MetricCardDecoration color="primary" />}
 * />
 *
 * It does not render again when its parent renders with the same props. The icon library redraws its SVG on every render,
 * and a redraw between the mouse going down and coming up on a button makes the browser drop the click: the first click
 * on an icon button would do nothing whenever focusing the button re-renders its parent.
 *
 * **Quality status (17 Sep 2026):** DoD 24/27 · Best practices 13/13
 */
declare function GiselleIconBase({ icon, width, height, sx, className, style, flip, rotate, ...other }: GiselleIconProps): React$1.JSX.Element;
declare const GiselleIcon: React$1.MemoExoticComponent<typeof GiselleIconBase>;

/** Props for `ChangeDot`. */
interface ChangeDotProps extends BoxProps {
    /**
     * What the dot means, said to screen readers after the content beside it. Say it in the app's language.
     * @default 'Something changed'
     */
    label?: string;
}

/**
 * `ChangeDot` — a small primary-colour dot saying something changed here since the person last looked, centred beside
 * its content (a tab's label) or on its own in a row (a sidebar item). It only draws; the app decides when to render it.
 */
declare const ChangeDot: React__default.ForwardRefExoticComponent<Omit<ChangeDotProps, 'ref'> & React__default.RefAttributes<HTMLSpanElement>>;

type StatusLabelStatus = 'active' | 'inactive' | 'pending' | 'review' | 'done' | 'cancelled' | 'overdue' | 'draft' | 'published';
type StatusColorKey = 'success' | 'warning' | 'info' | 'error' | 'default';
interface StatusLabelProps extends Omit<ChipProps, 'label' | 'color' | 'icon'> {
    status: StatusLabelStatus;
    /** Override the default label derived from status. */
    label?: string;
}

/**
 * StatusLabel — soft-variant chip that maps a workflow status to an MUI
 * palette key and renders the canonical label for that status.
 *
 * The chip background is a 16% tint of the palette colour's main channel,
 * matching the soft variant pattern used across the design system.
 *
 * @example
 * ```tsx
 * <StatusLabel status="active" />
 * <StatusLabel status="pending" label="Awaiting approval" />
 * ```
 *
 * **Quality status (18 Sep 2026):** DoD 19/27 · Best practices 13/13
 */
declare const StatusLabel: React__default.ForwardRefExoticComponent<Omit<StatusLabelProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/**
 * Props for the {@link SelectableLabel} component.
 *
 * Extends MUI `ChipProps` — `size`, `disabled`, `sx`, and all other MUI
 * `Chip` props are forwarded to the root element unchanged. `onClick` and
 * `icon` are omitted because `SelectableLabel` owns them internally (the
 * click handler drives `onSelectedChange`; the icon slot shows the
 * selected-state checkmark).
 */
interface SelectableLabelProps extends Omit<ChipProps, 'onClick' | 'icon'> {
    /** Whether this label is currently selected — maps to `aria-pressed`. */
    selected: boolean;
    /** Called with the next selected value when the label is activated. */
    onSelectedChange?: (nextSelected: boolean) => void;
    /**
     * Opts the label into the nearest `StateGroup` under this id: raised (current) while the group's `current` equals
     * this id, dimmed while another member is current and the group is active. Without it, the label ignores any group
     * around it.
     */
    stateGroupId?: string;
}

/**
 * A toggleable chip for multi-select filter groups, built on MUI `Chip` (the theme's `soft` variant: a quiet wash and no border) with the same interactive states
 * as `SelectableCard`, all from the theme's tokens: selected is a soft primary tint with the label and checkmark in
 * primary, keyboard focus is the theme's focus ring, and inside a `StateGroup` a label given a `stateGroupId` raises
 * while current and dims while another member is.
 *
 * **Quality status (18 Sep 2026):** DoD 21/27 · Best practices not re-audited
 */
declare const SelectableLabel: React$1.ForwardRefExoticComponent<Omit<SelectableLabelProps, "ref"> & React$1.RefAttributes<HTMLDivElement>>;

/**
 * Props for the {@link CopyableCommand} component.
 *
 * Extends MUI `BoxProps` (minus `children`, which the component owns, and
 * `onCopy`, whose native clipboard-event meaning is replaced by the callback
 * below): `sx`, `id`, `className`, `data-*`, `aria-*` and all other `Box`
 * props are forwarded to the root element.
 */
interface CopyableCommandProps extends Omit<BoxProps, 'children' | 'onCopy'> {
    /** The text shown, and the exact text written to the clipboard. */
    command: string;
    /**
     * Accessible label of the copy button.
     * @default 'Copy command'
     */
    copyLabel?: string;
    /**
     * Text announced to assistive technology (through a polite live region)
     * after a successful copy.
     * @default 'Copied'
     */
    copiedLabel?: string;
    /**
     * Text announced to assistive technology when the copy failed (neither the
     * Clipboard API nor the fallback worked).
     * @default 'Copy failed. Select the text and copy it manually.'
     */
    copyFailedLabel?: string;
    /**
     * How long (ms) the "Copied" or failed state stays before reverting.
     * @default 2000
     */
    resetAfterMs?: number;
    /** Called after every copy attempt with whether it succeeded. */
    onCopy?: (success: boolean) => void;
}

/**
 * A command line with a copy button: monospace, wraps on narrow screens (no
 * sideways scroll), selectable, and copyable in one click or key press.
 *
 * Copies with `navigator.clipboard.writeText`, falling back to a hidden
 * textarea and `document.execCommand('copy')` when the Clipboard API is missing
 * or refuses. After a copy the button shows a check (or, if it failed, an error
 * glyph) for `resetAfterMs`, and the result is announced through a visually hidden polite live region. The reset
 * timer is cleared on a new copy and on unmount.
 *
 * ```tsx
 * <CopyableCommand command="npx skills@latest add some-org/some-skills" />
 * ```
 */
declare const CopyableCommand: React$1.ForwardRefExoticComponent<Omit<CopyableCommandProps, "ref"> & React$1.RefAttributes<HTMLDivElement>>;

/**
 * Props for `<RichTooltip>`.
 */
interface RichTooltipProps extends Omit<TooltipProps, 'title' | 'children' | 'sx' | 'arrow' | 'disableInteractive' | 'slots' | 'slotProps'> {
    /** The element the tooltip describes. Like MUI's `Tooltip`, it must hold a ref. */
    children: ReactElement;
    /** The heading: usually a name. */
    title: ReactNode$1;
    /** A short body under the heading. */
    description?: ReactNode$1;
    /** An icon beside the heading. */
    icon?: ReactNode$1;
    /** Whether the pointer can move onto the tooltip and keep it open (default `false`). */
    interactive?: boolean;
    /** MUI sx prop: forwarded to the tooltip card. */
    sx?: SxProps<Theme>;
}

/**
 * A tooltip card: a heading with an optional icon and a short body, over MUI's `Tooltip`.
 *
 * **Quality status (20 Oct 2026):** DoD not audited · Best practices not audited
 *
 * @example
 * ```tsx
 * <RichTooltip title="React" description="A short note.">
 *   <button type="button">React</button>
 * </RichTooltip>
 * ```
 */
declare function RichTooltip({ children, title, description, icon, interactive, sx, ...other }: RichTooltipProps): React$1.JSX.Element;
declare namespace RichTooltip {
    var displayName: string;
}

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

interface GlossaryTermTooltipProps {
    /** The term the link stands for. */
    term: MarkdownGlossaryTerm;
    /** Where "Read definition" goes: the address of the link itself, as the renderer has already checked it. */
    href: string;
    /**
     * The words of the link inside the tooltip.
     * @default 'Read definition'
     */
    readLabel?: string;
    /** Run when "Read definition" is clicked, for a renderer that handles its own link clicks. */
    onReadClick?: MouseEventHandler<HTMLAnchorElement>;
    /** The link in the text. It must hold a ref, as an `<a>` or MUI's `Link` does. */
    children: ReactElement;
}

/**
 * A link to a glossary word's page, with the word's definition in a tooltip. The tooltip opens on hover and on keyboard
 * focus, stays open while the pointer is on it, and ends with a "Read definition" link. A touch screen has no hover, so
 * a tap simply follows the link.
 */
declare function GlossaryTermTooltip({ term, href, readLabel, onReadClick, children, }: GlossaryTermTooltipProps): React$1.JSX.Element;
declare namespace GlossaryTermTooltip {
    var displayName: string;
}

/** Every word the map shows, so an app can give them in its own language. */
interface GlossaryWordMapLabels {
    /** The title over the map, and its name for a screen reader. */
    title: string;
    /** Over the words this word builds on (left of the seed). */
    buildsOn: string;
    /** Over the words that mention this word (right of the seed). */
    mentionedBy: string;
    /** Under the drawing until a word is pointed at. */
    hint: string;
    /** After the definition of a word this word builds on. */
    buildsOnNote: string;
    /** After the definition of a word that mentions this word. */
    mentionedByNote: string;
}
/** Props for `GlossaryWordMap`. Every other `nav` prop, and the ref, reach the root. */
interface GlossaryWordMapProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
    /** The word the page is about: the seed on the bough. */
    term: MarkdownGlossaryTerm;
    /** The words this word's text links to. They hang left of the seed. */
    buildsOn?: readonly MarkdownGlossaryTerm[];
    /** The words whose text links to this word. They hang right of the seed. */
    mentionedBy?: readonly MarkdownGlossaryTerm[];
    /** Any of the map's words; the rest stay as `DEFAULT_WORD_MAP_LABELS`. */
    labels?: Partial<GlossaryWordMapLabels>;
    /** Renders each word's link, e.g. Next.js `Link`. Defaults to a plain `<a>`. */
    LinkComponent?: ElementType;
    /** `title` reaches the title's `Typography`, e.g. to make it a heading; its `sx` is added to the default. */
    slotProps?: {
        title?: GlossaryWordMapTitleProps;
    };
    sx?: SxProps<Theme>;
}
/** The title's `Typography` props, with the element it renders as. */
type GlossaryWordMapTitleProps = Partial<TypographyProps> & {
    component?: ElementType;
};

/**
 * A glossary word drawn as a willow. The word is a seed on a bough; the words it builds on hang on strands to its left,
 * the words that mention it to its right, among quiet strands with no word. Every word is a real link in a list: wide,
 * the lists sit over the drawing, each word under its strand; narrow (a phone), the drawing goes and the lists show
 * plainly, each word with its definition. Pointing at or focusing a word quietens the others and shows its meaning.
 */
declare const GlossaryWordMap: React__default.ForwardRefExoticComponent<GlossaryWordMapProps & React__default.RefAttributes<HTMLElement>>;

/**
 * The colours a label can take. `'default'` isn't a palette key: `label.styles.ts`
 * handles it itself with the grey channel and `text.secondary`.
 */
type LabelColor = 'default' | 'primary' | 'secondary' | 'info' | 'success' | 'warning' | 'error';
/** How a label is drawn. */
type LabelVariant = 'soft' | 'filled' | 'outlined' | 'inverted';
interface LabelProps extends Omit<BoxProps, 'color'> {
    /** How the label is drawn. @default 'soft' */
    variant?: LabelVariant;
    /** Tints the background and text. @default 'default' */
    color?: LabelColor;
    /** Icon in its own spaced slot before the content. */
    startIcon?: ReactElement | null;
    /** Icon in its own spaced slot after the content. */
    endIcon?: ReactElement | null;
    /** Dims the label. Visual only, as a label has no interactive behaviour. @default false */
    disabled?: boolean;
}

/**
 * A small, static badge-shaped label for tags, categories, and short pieces of
 * status text — four visual treatments (`filled`, `outlined`, `soft`,
 * `inverted`) across the six MUI palette colors plus `default`.
 *
 * String children are auto-capitalized (first letter only) so callers can
 * pass raw values (e.g. `"active"`) without pre-formatting them; non-string
 * children pass through untouched.
 *
 * Unlike `StatusLabel` (fixed workflow-status vocabulary) and
 * `SelectableLabel` (an interactive toggle), `Label` is a general-purpose,
 * non-interactive text badge with no built-in meaning — the caller supplies
 * both the content and, via `color`, the semantic intent.
 *
 * **Quality status (18 Sep 2026):** DoD 27/27 · Best practices not audited
 */
declare const Label: React__default.ForwardRefExoticComponent<Omit<LabelProps, "ref"> & React__default.RefAttributes<HTMLSpanElement>>;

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
 * `DecorativeMark` — one small geometric accent (a corner plus/X-mark, a
 * dashed border line, a triangle, or a dot), selected by `kind`. Purely
 * presentational (`aria-hidden`, no pointer events), positioning-agnostic
 * (the caller positions it entirely via `sx`), and reusable outside
 * `PageSection` — the component that previously owned this logic privately.
 *
 * @example
 * ```tsx
 * <Box
 *   sx={{ position: 'relative', containerType: 'inline-size', containerName: DECORATION_CONTAINER_NAME }}
 * >
 *   <DecorativeMark kind="corner-plus" sx={{ top: 72, left: 72 }} />
 * </Box>
 * ```
 */
declare const DecorativeMark: React__default.ForwardRefExoticComponent<DecorativeMarkProps & React__default.RefAttributes<HTMLDivElement | SVGSVGElement>>;

interface InlineMarkdownProps extends Omit<BoxProps<'span'>, 'children' | 'component' | 'ref'> {
    /** Inline markdown: `` `code` ``, `[text](https://…)`, `**bold**` and `**[text](https://…)**`. Anything else renders as text. */
    children: string;
    /** The app's glossary. A link whose address is one of its terms shows the term's definition in a tooltip. */
    glossary?: MarkdownGlossary;
}

/**
 * Renders a string's inline markdown (code, links, bold) as elements in a `<span>`, with only https links as anchors.
 * With a `glossary`, a link to one of its terms is an anchor too (a path such as `/glossary/agent` included) and shows
 * the definition in a tooltip.
 *
 * **Quality status (29 Sep 2026):** DoD 24/27 · Best practices not audited
 */
declare const InlineMarkdown: React__default.ForwardRefExoticComponent<InlineMarkdownProps & React__default.RefAttributes<HTMLSpanElement>>;

interface AvatarItem {
    id: string;
    name: string;
    avatarSrc?: string;
}
interface AvatarRowProps {
    items: AvatarItem[];
    /** Id of the currently selected avatar. */
    activeId?: string;
    onSelect?: (id: string) => void;
    sx?: SxProps<Theme>;
}

/**
 * AvatarRow — a horizontal strip of circular avatars where one can be
 * highlighted as active via a ring indicator.
 *
 * Falls back to two-letter initials derived from `name` when `avatarSrc` is
 * absent. Clicking an avatar fires `onSelect` with the item's `id`.
 *
 * @example
 * ```tsx
 * <AvatarRow
 *   items={[{ id: '1', name: 'Alice Johnson' }, { id: '2', name: 'Bob Smith', avatarSrc: '/bob.jpg' }]}
 *   activeId="1"
 *   onSelect={(id) => setActive(id)}
 * />
 * ```
 *
 * **Quality status (18 Sep 2026):** DoD 12/19 · Best practices not re-audited
 */
declare function AvatarRow({ items, activeId, onSelect, sx }: AvatarRowProps): React$1.JSX.Element;
declare namespace AvatarRow {
    var displayName: string;
}

/**
 * Props for the {@link Accordion} component.
 *
 * Extends MUI `AccordionProps` — all expand/collapse controls (`expanded`,
 * `onChange`, `defaultExpanded`, `TransitionComponent`, etc.) are forwarded
 * to the underlying MUI Accordion unchanged.
 */
type AccordionProps = Omit<AccordionProps$1, 'children' | 'title'> & {
    /** Content displayed in the accordion summary row (the always-visible part). */
    title: ReactNode$1;
    /** Content revealed inside the accordion when it is expanded. */
    children?: ReactNode$1;
    /**
     * Enables checklist mode.
     *
     * When `true`, a done-toggle control appears before the title. The control is
     * **independent** from the expand/collapse trigger — activating it toggles the
     * `done` state without opening or closing the accordion.
     *
     * - Without `checkIcon`: renders a MUI `Checkbox` (default).
     * - With `checkIcon`: renders an `IconButton` with 3-state icon feedback
     *   (idle / hover+focus / done). See `checkIcon` prop for details.
     *
     * @default false
     */
    checklist?: boolean;
    /**
     * Controlled done state for the checklist toggle.
     *
     * - `true` → done
     * - `false` → pending
     *
     * Has no effect when `checklist` is `false`.
     *
     * @default false
     */
    done?: boolean;
    /**
     * Called when the done-toggle is activated.
     *
     * Receives the **next** done state — the value the control will transition
     * **to** after the interaction (the opposite of the current `done` prop).
     *
     * Has no effect when `checklist` is `false`.
     *
     * ```tsx
     * <Accordion
     *   checklist
     *   done={task.done}
     *   onDoneButtonClick={(isDone) => updateTask(task.id, { done: isDone })}
     *   title={task.title}
     * >
     *   <Typography>{task.description}</Typography>
     * </Accordion>
     * ```
     */
    onDoneButtonClick?: (nextDone: boolean) => void;
    /**
     * Custom icon for the **idle undone** state of the checklist toggle.
     *
     * When provided, the MUI `Checkbox` is replaced by an `IconButton` that
     * displays three different icons depending on interaction state:
     *
     * | State                       | Icon shown                  |
     * | --------------------------- | --------------------------- |
     * | Undone + idle               | `checkIcon` (this prop)     |
     * | Hover **or** keyboard focus | `checkHoverIcon` (outlined green check) |
     * | Done + idle                 | `checkDoneIcon` (filled green check)    |
     * | Done + hover/focus          | `checkHoverIcon` (outlined check → signals "click to undo") |
     *
     * Keyboard behaviour: Tab focuses the button (showing the outlined check),
     * Space / Enter toggles the done state.
     *
     * Both hover and focus icons can be overridden via `checkHoverIcon`.
     * The done icon can be overridden via `checkDoneIcon`.
     *
     * Ignored when `checklist` is `false`.
     *
     * ```tsx
     * // Circle icon as the "not done yet" state
     * <Accordion
     *   checklist
     *   checkIcon={<svg width={20} height={20}><circle cx={12} cy={12} r={9} /></svg>}
     *   done={task.done}
     *   onDoneButtonClick={(isDone) => updateTask(task.id, { done: isDone })}
     *   title={task.title}
     * >
     *   ...
     * </Accordion>
     * ```
     */
    checkIcon?: ReactNode$1;
    /**
     * Icon shown when the item is done and the button is **not** hovered/focused.
     *
     * Default: built-in filled green check circle SVG.
     * Override with your own `ReactNode` to use a different done indicator.
     *
     * Only used in icon-button mode (when `checkIcon` is provided).
     */
    checkDoneIcon?: ReactNode$1;
    /**
     * Icon shown when the button is **hovered or keyboard-focused**, regardless of
     * done state.
     *
     * Default: built-in outlined green check circle SVG.
     * Provides visual feedback that the button is interactive and hints at the
     * "toggle" action. When the item is done, this icon also signals "click to undo".
     *
     * Only used in icon-button mode (when `checkIcon` is provided).
     */
    checkHoverIcon?: ReactNode$1;
    /**
     * When `true`, the `Checkbox` renders in indeterminate state — used when some
     * but not all child items are done. Has no effect in icon-button mode
     * (`checkIcon` provided) or when `checklist` is `false`.
     *
     * Wire this from a `useNestedChecklist` result: `indeterminate={indeterminate}`.
     *
     * @default false
     */
    indeterminate?: boolean;
    /**
     * The flush look: the title sits on the container's own edge (no side padding in the header or the details), and the
     * hover and open wash reaches 8px beyond the text on each side instead of being a card the text sits inside. Use it where
     * the accordions share a column with labels and fields and their text should line up with them, as the rows of a list do.
     * The default (`false`) is the card, unchanged.
     *
     * @default false
     */
    flush?: boolean;
    /**
     * Interactive element rendered before the title — replaces `leadingIcon` when
     * the leading slot must be clickable (e.g. a phase dot in checklist mode).
     *
     * Unlike `leadingIcon` (which is wrapped in `aria-hidden`), `leadingAction`
     * is rendered as-is. The consumer is responsible for accessibility
     * (`role`, `aria-label`, `onClick`, etc.).
     *
     * Cannot be used together with `checklist` — checklist owns the leading slot.
     * If both are provided, `checklist` takes precedence.
     *
     * ```tsx
     * <Accordion
     *   leadingAction={
     *     <PhaseDot color={color} onClick={handleToggle} aria-label="Toggle phase done" />
     *   }
     *   trailingContent={<Typography variant="caption">{phase.date}</Typography>}
     *   title={phase.title}
     * >
     *   ...
     * </Accordion>
     * ```
     */
    leadingAction?: ReactNode$1;
    /**
     * Interactive element rendered **after** the whole header, beside it and not inside it (a remove button, for example).
     * The header is itself a button, so a button placed in `trailingContent` would be a button inside a button; this slot
     * sits in the row next to the header, after the expand arrow. Rendered as-is: the consumer gives it its accessible
     * name and its click, and a click on it does not open or close the accordion.
     */
    trailingAction?: ReactNode$1;
    /**
     * Optional content rendered **after** the title inside the summary row
     * (e.g. a date label, a status badge).
     *
     * Rendered inside the same flex row as the title — consumers are responsible
     * for alignment (`ml: 'auto'`, `flexShrink: 0`, etc.) if needed.
     *
     * ```tsx
     * trailingContent={
     *   <Typography variant="caption" sx={{ ml: 'auto', flexShrink: 0 }}>
     *     {phase.date}
     *   </Typography>
     * }
     * ```
     */
    trailingContent?: ReactNode$1;
    /**
     * Optional icon rendered before the title when `checklist` is `false`.
     *
     * Pass a `ReactNode` — typically a `<GiselleIcon icon="solar:..." />`.
     * The wrapper is `aria-hidden` because the icon is decorative.
     *
     * Ignored when `checklist` is `true` (the done-toggle control replaces it).
     */
    leadingIcon?: ReactNode$1;
    /**
     * The expand/collapse indicator icon on the right side of the summary row.
     *
     * Passed directly to MUI `AccordionSummary`'s `expandIcon` prop.
     * Typical usage:
     * ```tsx
     * expandIcon={<GiselleIcon icon="solar:alt-arrow-down-bold" width={16} />}
     * ```
     */
    expandIcon?: ReactNode$1;
    /**
     * Props forwarded to the inner MUI `AccordionSummary` (the clickable header).
     *
     * Use it for anything the summary element itself needs: a stable `id` /
     * `aria-controls` pair, `data-*` attributes, event handlers or extra `sx`.
     *
     * - A caller `id` or `aria-controls` replaces the generated one. MUI gives
     *   the collapsible region the summary's `aria-controls` as its `id`, so the
     *   pair stays linked.
     * - A caller `sx` is merged **after** the accordion's own summary styles, so
     *   it wins on any property both set.
     * - The summary content always comes from `title` and `trailingContent`, and
     *   the icon from `expandIcon`.
     *
     * ```tsx
     * <Accordion
     *   title={question}
     *   summaryProps={{ id: 'faq-panel0-header', 'aria-controls': 'faq-panel0-content' }}
     * >
     *   {answer}
     * </Accordion>
     * ```
     *
     * Not the same as `slotProps`, which MUI's `Accordion` itself receives
     * (`slotProps.region`, `slotProps.transition`, …).
     *
     * @default undefined
     */
    summaryProps?: Partial<Omit<AccordionSummaryProps, 'children' | 'expandIcon'>>;
    /**
     * Props forwarded to the inner MUI `AccordionDetails` (the element that
     * wraps `children`): `data-*` attributes, an `id`, `sx`, and so on.
     *
     * @default undefined
     */
    detailsProps?: Partial<Omit<AccordionDetailsProps, 'children'>>;
};

/**
 * A generic, accessible accordion component that can represent any
 * collapsible content — FAQ entries, tasks, settings sections, etc.
 *
 * ## Checklist mode
 *
 * When `checklist` is `true`, a done-toggle `Checkbox` appears before the
 * title. The checkbox is **independent** from the expand/collapse trigger:
 *
 * - Clicking the **checkbox** calls `onDoneButtonClick(nextDone)` without
 *   opening or closing the accordion.
 * - Clicking the **title / summary area** expands or collapses the accordion
 *   without toggling the done state.
 *
 * This is WCAG 2.2 AA compliant — the checkbox and the summary are sibling
 * `<button>` / `<input>` elements, never nested inside each other.
 *
 * ## Ids and ARIA
 *
 * The summary gets a generated `id` and an `aria-controls` that names the
 * collapsible panel. Pass `summaryProps={{ id, 'aria-controls' }}` to use
 * your own pair instead. Each id appears once in the rendered markup.
 *
 * ## Usage
 *
 * ```tsx
 * // Basic — the chevron expand icon and flat, no-shadow styling are the
 * // theme default; no `expandIcon` or `sx` needed.
 * <Accordion title="What is this?">
 *   <Typography>It is a generic accordion.</Typography>
 * </Accordion>
 *
 * // Task (checklist mode)
 * <Accordion
 *   title={task.title}
 *   checklist
 *   done={task.done}
 *   onDoneButtonClick={(isDone) => updateTask(task.id, { done: isDone })}
 * >
 *   <Typography>{task.description}</Typography>
 * </Accordion>
 * ```
 *
 * **Quality status (02 Sep 2026):** DoD 21/22 · Best practices 13/13 — SonarQube not verified
 */
declare function Accordion({ title, children, flush, checklist, done, indeterminate, onDoneButtonClick, leadingIcon, leadingAction, trailingAction, trailingContent, expandIcon, checkIcon, checkDoneIcon, checkHoverIcon, summaryProps, detailsProps, sx, ...other }: AccordionProps): React$1.JSX.Element;

/**
 * Minimum touch target size (px) for the done-toggle checkbox.
 *
 * WCAG 2.5.8 (Level AA) requires interactive targets to be at least 24 × 24 px.
 * MUI Checkbox in `size="small"` mode renders a 38 × 38 px touch target by
 * default, which exceeds this minimum. This constant documents the floor so
 * regression tests can enforce it even if the checkbox padding is ever changed.
 */
declare const ACCORDION_DONE_MIN_TOUCH_TARGET = 24;

/**
 * OptionList — a single-select grid of color-swatch, icon, or text-label options.
 *
 * Each option declares its own render-kind (`swatch` | `icon` | `label`), so a
 * single list can mix kinds if needed. Selection is fully controlled via
 * `value`/`onChange` — the component owns no internal state.
 *
 * All three kinds render inside `SelectableCard`, this library's existing
 * accessible selection-card primitive — a swatch option shows a shared icon
 * tinted with its own color, rather than a plain filled color circle. Every state
 * comes from the theme's interactive-state tokens: the selected option shows the
 * soft primary tint, and wrapping the list in a `StateGroup` (keyed by option `id`)
 * raises the group's current option and dims the rest.
 *
 * @example
 * <OptionList
 *   value={preset}
 *   onChange={setPreset}
 *   options={[
 *     { id: 'green', kind: 'swatch', color: '#2E7D32', icon: <PaletteIcon />, label: 'Green' },
 *     { id: 'blue', kind: 'swatch', color: '#1565C0', icon: <PaletteIcon />, label: 'Blue' },
 *   ]}
 * />
 *
 * **Quality status (17 Sep 2026):** DoD 23/27 · Best practices not audited
 */
declare const OptionList: React__default.ForwardRefExoticComponent<OptionListProps & React__default.RefAttributes<HTMLDivElement>>;

/**
 * Props for `<ControlWithBlurb>` — a layout primitive that pairs an
 * arbitrary control with a short description beneath it. See README.md
 * for the design rationale.
 *
 * Extends `BoxProps` (minus `children`, redeclared below as required) so
 * that arbitrary passthrough — `id`, `data-*`, `aria-*`, `className`, etc. —
 * forwarded via `{...other}` in the component is actually reachable through
 * the public type, not silently swallowed by the type checker.
 */
interface ControlWithBlurbProps extends Omit<BoxProps, 'children'> {
    /** The control being described (a switch, radio, checkbox, button, etc). */
    children: ReactNode$1;
    /** Description text rendered below the control. */
    blurb: string;
}

/**
 * ControlWithBlurb — pairs an arbitrary control (`children`) with a short
 * description (`blurb`) rendered beneath it.
 *
 * The component has no opinion about what the control is — a switch, radio,
 * checkbox, button, or anything else — it only owns the layout and
 * typography of the pairing, so it slots into any form regardless of which
 * control it wraps.
 *
 * The root is `role="group"` with `aria-describedby` pointing at the blurb,
 * so assistive tech announces the description when entering the group —
 * deliberately not injected onto `children` directly, since MUI's own
 * `Switch`/`Checkbox`/`Radio` forward passthrough props to a non-focusable
 * wrapper `<span>`, not the underlying `<input>`, which would make a
 * cloned `aria-describedby` silently inert for the exact controls this
 * component's own stories demonstrate.
 *
 * @example
 * <ControlWithBlurb blurb="Send a weekly summary email.">
 *   <Switch checked={enabled} onChange={handleChange} />
 * </ControlWithBlurb>
 *
 * **Quality status (17 Sep 2026):** DoD 26/27 · Best practices not re-audited
 */
declare const ControlWithBlurb: React__default.ForwardRefExoticComponent<Omit<ControlWithBlurbProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/**
 * Props for `<OptionWithBlurb>`: a card-style radio option with a label, an optional icon and an optional
 * description.
 *
 * Every `RadioProps` prop (`value`, `checked`, `disabled`, `name`, `onChange`, `slotProps`, …) is forwarded to the
 * underlying MUI `Radio`, except the three styling props, `sx`, `className` and `style`, which style the card: like
 * every other giselle-mui component, its styling reaches the root element.
 */
interface OptionWithBlurbProps extends Omit<RadioProps, 'children' | 'ref'> {
    /** The option's label, always shown, and the radio's accessible name. */
    label: string;
    /** Muted text below the label; also the radio's accessible description. */
    description?: string;
    /** Optional icon shown beside the label. Decorative: it is hidden from assistive tech. */
    icon?: ReactNode$1;
}

/**
 * OptionWithBlurb — a card-style radio option: the radio on the leading edge, the label (with an optional icon)
 * and a muted description below it. The whole card is a `<label>`, so clicking anywhere on it selects the option.
 *
 * It works inside a MUI `RadioGroup` like a plain `Radio`: the group's `value`, `name` and `onChange` reach it
 * through MUI's own radio-group context, and the card shows the selected tint when its radio is the group's value
 * (or when `checked` is set). The radio's `<input>` is labelled by the label and described by the description, so
 * the description is announced as a description, not as part of the option's name.
 *
 * @example
 * <RadioGroup value={plan} onChange={(event) => setPlan(event.target.value)}>
 *   <OptionWithBlurb value="basic" label="Basic" description="Public repositories only." />
 *   <OptionWithBlurb value="pro" label="Pro" description="Unlimited private repositories." />
 * </RadioGroup>
 *
 * **Quality status (29 Oct 2026):** DoD not audited · Best practices not re-audited
 */
declare const OptionWithBlurb: React__default.ForwardRefExoticComponent<OptionWithBlurbProps & React__default.RefAttributes<HTMLLabelElement>>;

/**
 * Props for {@link ToggleCard}.
 *
 * Extends MUI `ButtonBaseProps` (minus `children`, which `ToggleCard` owns internally) —
 * `disabled`, `onClick`, `sx`, and all other `ButtonBase` props are forwarded to the root
 * element unchanged. `disabled` also suppresses `onClick` natively, since the root element
 * is a real `<button>`.
 */
type ToggleCardProps = Omit<ButtonBaseProps, 'children' | 'action'> & {
    /** Leading icon slot. Decorative — hidden from assistive tech via `aria-hidden`. */
    icon: ReactNode$1;
    /** Primary label text. The card's only accessible name. */
    label: string;
    /**
     * Selected/checked state. Reflected by the default `Switch` and by the card's
     * selected state (the theme's soft primary tint, with the icon and label in
     * primary). Fully controlled — `ToggleCard` holds no internal state.
     * @default false
     */
    selected?: boolean;
    /**
     * Opts the card into the nearest `StateGroup` under this id (see
     * `SelectableCard`): raised while it is the group's current member, dimmed
     * while another one is.
     */
    stateGroupId?: string;
    /**
     * When provided, renders an info affordance next to the label that shows this text
     * in a tooltip on hover/focus.
     */
    tooltip?: string;
    /**
     * Custom trailing action slot — replaces the default `Switch`. Use for actions that
     * aren't a simple on/off toggle (e.g. a chevron, a menu button).
     *
     * Shadows `ButtonBaseProps['action']` (an imperative ref for triggering ripple
     * effects) — omitted above since `ToggleCard` has no use for it and the name is a
     * better fit for this slot.
     */
    action?: ReactNode$1;
};

/**
 * ToggleCard — an icon + label control with a switch (or a custom action slot)
 * and an optional tooltip, supporting selected/disabled states.
 *
 * Built on `SelectableCard` — the whole row is a single `ButtonBase`, so there
 * is exactly one interactive/focusable element per card. The default `Switch`
 * action is rendered with `pointerEvents: 'none'`: it visually reflects
 * `selected` but never intercepts the click itself, avoiding a nested
 * interactive control inside the card's own button.
 *
 * Fully controlled — `ToggleCard` holds no internal state. `disabled` also
 * suppresses `onClick` natively, since the root element is a real `<button>`.
 *
 * Library-ready: only `@mui/material` dependencies — no `minimal-shared/utils`,
 * no `Iconify`.
 *
 * @example
 * // Default — icon, label, switch
 * <ToggleCard icon={<BellIcon />} label="Email notifications" selected={enabled} onClick={toggle} />
 *
 * @example
 * // With a tooltip info affordance
 * <ToggleCard
 *   icon={<ShieldIcon />}
 *   label="Two-factor authentication"
 *   tooltip="Requires a verification code at every sign-in."
 *   selected={mfaEnabled}
 *   onClick={toggleMfa}
 * />
 *
 * @example
 * // Custom action slot instead of the default Switch
 * <ToggleCard icon={<PlanIcon />} label="Pro plan" action={<Chip label="Active" size="small" />} />
 *
 * **Quality status (17 Sep 2026):** DoD 24/27 · Best practices not re-audited
 */
declare const ToggleCard: React__default.ForwardRefExoticComponent<Omit<ToggleCardProps, "ref"> & React__default.RefAttributes<HTMLButtonElement>>;

/**
 * Props for `<FontSizeSlider>`. A Tier 2 selective extension of MUI
 * `SliderProps` (docs/components/api-design-rules.md) — narrows `value` and
 * `onChange` to the single-thumb numeric contract this component actually
 * supports, and drops `defaultValue` since the component is always
 * controlled and owns no internal state.
 */
interface FontSizeSliderProps extends Omit<SliderProps, 'value' | 'onChange' | 'defaultValue'> {
    /** Current font size, in px. Fully controlled — the component owns no internal state. */
    value: number;
    /** Called with the new font size, in px, as the thumb moves. */
    onChange: (value: number) => void;
}

/**
 * Continuous font-size slider — a controlled, single-thumb numeric range
 * with the current value always shown on the thumb (formatted as `<value>px`).
 *
 * Unlike `OptionList`, this is not a "pick one of N options" control: the
 * value is any number between `min` and `max`, not a fixed preset from a
 * data array. Use `FontSizeSlider` wherever a reader adjusts body text size
 * on a continuous scale; use `OptionList` for a small, fixed set of named
 * choices (e.g. font family).
 *
 * Fully controlled — the component owns no internal state. `defaultValue`
 * is intentionally omitted from the props (see `types.ts`); pass `value`
 * and update it from `onChange`.
 *
 * **Quality status (07 Sep 2026):** DoD n/27 = 26/27 · Best practices not re-audited —
 * see roadmap.md for open improvements.
 */
declare const FontSizeSlider: React$1.ForwardRefExoticComponent<Omit<FontSizeSliderProps, "ref"> & React$1.RefAttributes<HTMLSpanElement>>;

/**
 * Default minimum selectable font size, in px, when `min` is not supplied.
 */
declare const FONT_SIZE_SLIDER_DEFAULT_MIN = 12;
/**
 * Default maximum selectable font size, in px, when `max` is not supplied.
 */
declare const FONT_SIZE_SLIDER_DEFAULT_MAX = 24;

/**
 * Props for `<FontFamilyOptions>`. A Tier 3 composition component
 * (docs/components/api-design-rules.md) — `options` is the real API surface,
 * not a wrapped MUI primitive.
 */
interface FontFamilyOptionsProps extends Omit<OptionListProps, 'options' | 'value' | 'onChange' | 'columns' | 'sx'> {
    /** The available font-family names, e.g. `['Inter Variable', 'Public Sans Variable']`. */
    options: readonly (string | FontFamilyOptionItem)[];
    /** Shared decorative icon rendered above every option's name. */
    icon: ReactNode$1;
    /**
     * The currently selected font-family name. Fully controlled — the
     * component owns no internal state. Typed `string` rather than a
     * project-specific settings-state union, so any consumer can supply it.
     */
    value: string;
    /** Called with the clicked option's font-family name. */
    onChangeOption: (newOption: string) => void;
    /** MUI sx prop — forwarded to the root element (`OptionList`'s grid). */
    sx?: SxProps<Theme>;
}
/**
 * A font option given as an object: shown as `label`, previewed in `fontFamily` exactly as given (any CSS value, a
 * `next/font` variable included), and reported to `onChangeOption` as `value`. A plain string option is its own
 * label (minus a `" Variable"` suffix), value and family name.
 */
interface FontFamilyOptionItem {
    value: string;
    label: string;
    fontFamily: string;
}

/**
 * A 2-column grid of font-family choices, each previewed in its own
 * typeface — composes the existing `OptionList` primitive (`icon`-kind
 * items) rather than rebuilding button-grid styling from scratch.
 *
 * Fully controlled — the component owns no internal state. Pass `value`
 * and update it from `onChangeOption`.
 *
 * A `" Variable"` suffix is stripped from each option's displayed name
 * (e.g. `"Inter Variable"` → `"Inter"`) — variable-font packages commonly
 * ship under that family name, but the suffix is an implementation detail
 * the reader doesn't need to see. The option's `value`/id keeps the
 * original, unstripped name, so it still matches the font-family name a
 * consumer's data actually uses.
 *
 * **Quality status (09 Sep 2026):** DoD n/27 = 26/27 · Best practices not re-audited —
 * see roadmap.md for open improvements.
 */
declare const FontFamilyOptions: React$1.ForwardRefExoticComponent<FontFamilyOptionsProps & React$1.RefAttributes<HTMLDivElement>>;

/**
 * Suffix stripped from a font-family name before it is displayed, e.g.
 * `"Inter Variable"` → `"Inter"`. Variable-font packages commonly ship under
 * a `"<Name> Variable"` family name; the suffix is an implementation detail
 * the reader doesn't need to see.
 */
declare const FONT_FAMILY_OPTIONS_VARIABLE_SUFFIX = " Variable";
/**
 * Generic system-font fallback stack appended after a specific font-family
 * name, so a preview never falls back to the browser's serif default while
 * a requested font is loading or unavailable.
 */
declare const FONT_FAMILY_OPTIONS_FALLBACK_STACK = "-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif";
/** Grid column count for the option list. */
declare const FONT_FAMILY_OPTIONS_COLUMNS = 2;

/** One kind on offer in a `SplitButtonMenu`. */
interface SplitButtonMenuItem {
    /** The words of the item. For the first item they also name the plus button and show in its tooltip. */
    label: string;
    /** Called when the item is chosen, or, for the first item, when the plus button is clicked. */
    onClick: () => void;
    /** An icon before the label. It is decorative: the label says the same thing. */
    icon?: ReactNode$1;
    /** A short tag at the right edge of the item, for example `Default`. */
    hint?: string;
}
/**
 * Props for `<SplitButtonMenu>`. Other `ButtonGroup` props (`size`, `disabled`, `aria-*`, `data-*`, …) reach the root.
 */
interface SplitButtonMenuProps extends Omit<ButtonGroupProps, 'children' | 'variant' | 'onClick'> {
    /** The kinds on offer. The first is the default: the plus button runs it, the menu lists them all. With one item there is no chevron and no menu; with none, nothing is drawn. */
    items: SplitButtonMenuItem[];
    /**
     * The accessible name of the chevron button that opens the menu.
     * @default 'More options'
     */
    menuLabel?: string;
}

declare const SplitButtonMenu: React$1.ForwardRefExoticComponent<Omit<SplitButtonMenuProps, "ref"> & React$1.RefAttributes<HTMLDivElement>>;

/**
 * Props for the {@link ToggleIconButton} component.
 *
 * Extends MUI `IconButtonProps` — `size`, `disabled`, `color`, `sx`, `aria-label`,
 * and all other MUI `IconButton` props are forwarded to the root element unchanged.
 * `children` and `onClick` are omitted because `ToggleIconButton` owns them internally.
 * `aria-pressed` is omitted because it is always set from the `pressed` prop.
 *
 * **WCAG note:** Always provide a descriptive `aria-label` that communicates the
 * current state and what will happen on activation, e.g.:
 * - `aria-label={pressed ? 'Remove from favourites' : 'Add to favourites'}`
 * - `aria-label={pressed ? 'Mark as not done' : 'Mark as done'}`
 */
type ToggleIconButtonProps = Omit<IconButtonProps, 'children' | 'onClick' | 'aria-pressed'> & {
    /**
     * Whether the button is currently in the pressed (active) state.
     * Controls which icon is displayed at idle and sets `aria-pressed`.
     */
    pressed: boolean;
    /**
     * Icon displayed when the button is idle and not pressed.
     * Required — this is the primary visual indicator of the button's purpose.
     */
    idleIcon: ReactNode$1;
    /**
     * Icon displayed when `pressed` is `true` and the button is not hovered or focused.
     * Default: built-in filled green check circle SVG.
     */
    pressedIcon?: ReactNode$1;
    /**
     * Icon displayed on hover or keyboard focus, regardless of `pressed` state.
     * Signals "this button is interactive — click/press to toggle."
     * Default: built-in outlined green check circle SVG.
     */
    hoverIcon?: ReactNode$1;
    /**
     * Called when the button is activated (click, Space, Enter).
     * Receives the **next** pressed state — the value the button will transition to.
     *
     * Named `onPressedChange` to avoid conflict with React's native HTML `onToggle`
     * event (`ToggleEventHandler`) which has an incompatible signature.
     */
    onPressedChange?: (nextPressed: boolean) => void;
};

/**
 * Icon button with three CSS-driven icon states and `aria-pressed` semantics.
 *
 * A generic binary toggle that makes no assumptions about what "pressed" means —
 * the consumer supplies the icons and the label. `Accordion` uses it for its
 * done-toggle; a calendar might use it for a favourite-day marker; a list item
 * might use it for a bookmark.
 *
 * ## Icon states
 *
 * | Interaction state            | Icon shown       |
 * | ---------------------------- | ---------------- |
 * | Idle + not pressed           | `idleIcon`       |
 * | Idle + pressed               | `pressedIcon`    |
 * | Hover **or** keyboard focus  | `hoverIcon`      |
 *
 * Switching is **CSS-only** — no JS hover state — which eliminates the
 * "stuck hover" bug that occurs on rapid pointer movement.
 *
 * ## Keyboard
 *
 * Tab to focus (shows `hoverIcon`), Space / Enter to toggle.
 * MUI `IconButton` natively handles Space / Enter as click events.
 *
 * ## WCAG 2.2 AA
 *
 * - `aria-pressed` communicates the binary pressed / not-pressed state.
 * - Always pass a descriptive `aria-label` that reflects the **current** state
 *   and what will happen on the next activation, e.g.:
 *   `aria-label={pressed ? 'Remove from favourites' : 'Add to favourites'}`
 * - `size="small"` on the underlying `IconButton` produces a ≥ 30 px touch
 *   target (exceeds the 24 px WCAG 2.5.8 minimum).
 *
 * ## Usage
 *
 * ```tsx
 * <ToggleIconButton
 *   pressed={isFavourite}
 *   idleIcon={<GiselleIcon icon="solar:star-outline" width={20} />}
 *   pressedIcon={<GiselleIcon icon="solar:star-bold" width={20} />}
 *   hoverIcon={<GiselleIcon icon="solar:star-bold" width={20} />}
 *   onPressedChange={setIsFavourite}
 *   aria-label={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
 * />
 * ```
 *
 * **Quality status (18 Sep 2026):** DoD 20/27 · Best practices 13/13
 */
declare function ToggleIconButton({ pressed, idleIcon, pressedIcon, hoverIcon, onPressedChange, sx, ...other }: ToggleIconButtonProps): React$1.JSX.Element;

/**
 * Width and height (px) of the default built-in SVG icons inside `ToggleIconButton`.
 *
 * Set to 20 px — the WCAG 1.4.11 minimum for interactive icons.
 * Never reduce below 20.
 */
declare const TOGGLE_ICON_SIZE = 20;
/**
 * Minimum touch target size (px) for `ToggleIconButton`.
 *
 * WCAG 2.5.8 (Level AA) requires interactive targets to be at least 24 × 24 px.
 * MUI `IconButton` in `size="small"` mode renders a ≥ 30 px touch target by
 * default, which exceeds this minimum. This constant documents the floor so
 * regression tests can enforce it if the button padding is ever changed.
 */
declare const TOGGLE_MIN_TOUCH_TARGET = 28;

/**
 * Props for `<RHFTextField>` — a controlled `TextField` wired to a
 * react-hook-form field via `Controller`/`useFormContext`. See README.md
 * for the design rationale.
 *
 * Extends `TextFieldProps` (minus `name`, `value`, `onChange`, `onBlur`,
 * `error` — all owned by the react-hook-form `Controller` render prop, not
 * settable by the caller) so the rest of MUI `TextField`'s public API
 * (`label`, `placeholder`, `variant`, `size`, `multiline`, `disabled`, ...)
 * passes straight through via `{...other}`.
 */
interface RHFTextFieldProps extends Omit<TextFieldProps, 'name' | 'value' | 'onChange' | 'onBlur' | 'error'> {
    /** react-hook-form field name — must match a key registered in the form's schema/defaults. */
    name: string;
    /**
     * The most characters typing or pasting allows. A UX limit only (it can be bypassed), so the server must cap too.
     * @default 10000
     */
    maxLength?: number;
}

/**
 * A `TextField` bound to a react-hook-form field. Render it inside a `<Form>` or another
 * `FormProvider`.
 *
 * `type="number"` renders a text input with a numeric keyboard, so a value in progress like `"12."`
 * can show. The stored value is cleaned on each keystroke and becomes a number on blur.
 *
 * Autofill is off by default through `autoComplete="new-password"`, because most browsers ignore
 * `"off"` and would put saved data into unrelated fields. Pass `autoComplete` (e.g.
 * `"current-password"`) to opt a field back in.
 *
 * Typing and pasting stop at `maxLength` (default `DEFAULT_TEXT_MAX_LENGTH`, 10 000 characters; a `slotProps.limits.maxLength`
 * wins over both). This is a UX limit only: it can be bypassed, so the server must enforce its own cap.
 *
 * @example
 * <RHFTextField name="email" label="Email address" />
 */
declare const RHFTextField: React__default.ForwardRefExoticComponent<Omit<RHFTextFieldProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/**
 * A single lookup point for every react-hook-form-wrapped input this
 * library ships, so a consumer can write `<Field.Text name="email" />`
 * instead of importing `RHFTextField` (and, as more entries are added,
 * `RHFSelect`, `RHFAutocomplete`, ...) by name individually.
 */
declare const Field: {
    Text: React$1.ForwardRefExoticComponent<Omit<RHFTextFieldProps, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
};

/**
 * Props for `<Form>` — react-hook-form's `FormProvider` plus a plain
 * `<form>` element. See README.md for the design rationale.
 */
type FormProps<T extends FieldValues = FieldValues> = {
    /** Submit handler — typically `methods.handleSubmit(onValid)`. */
    onSubmit?: () => void;
    /** Form fields — usually `RHFTextField`/`Field.Text` and friends. */
    children: ReactNode$1;
    /** The return value of `useForm<T>()` — supplies `control`, `handleSubmit`, etc. to every descendant field via context. */
    methods: UseFormReturn<T>;
};

/**
 * Form — pairs react-hook-form's own `FormProvider` (makes `methods`
 * available to every descendant field via `useFormContext()`, which
 * `RHFTextField`/`Field.Text` and friends call internally) with a plain
 * `<form>` element, so a consumer only needs one wrapper around its fields.
 *
 * `noValidate` is always set — this library's fields report validation
 * errors through react-hook-form/zod, not the browser's own HTML5
 * validation UI, so the two are never allowed to disagree.
 *
 * `autoComplete="off"` on the `<form>` root is a browser-compatibility
 * belt-and-braces alongside each field's own `autoComplete="new-password"`
 * (see `RHFTextField`) — most browsers ignore `autoComplete="off"` on the
 * form itself but a few still honour it, and setting both costs nothing.
 *
 * No `ref` forwarding: the generic type parameter `T` makes `forwardRef`
 * substantially more awkward (it needs an `as`-cast the type checker can't
 * verify on its own), and no known consumer needs a ref to the `<form>`
 * itself — `methods` (react-hook-form's own `UseFormReturn`) already
 * exposes everything a caller would reach for one to do. Ported as-is
 * from an internal reference app's `form-provider.tsx`, which also had no
 * ref forwarding.
 *
 * @example
 * const methods = useForm({ resolver: zodResolver(schema) });
 * <Form methods={methods} onSubmit={methods.handleSubmit(onValid)}>
 *   <RHFTextField name="email" label="Email" />
 * </Form>
 *
 * **Quality status (17 Sep 2026):** DoD 22/27 · Best practices not audited
 */
declare function Form<T extends FieldValues = FieldValues>({ children, onSubmit, methods, }: FormProps<T>): React$1.JSX.Element;
declare namespace Form {
    var displayName: string;
}

type MetricCardColor = 'primary' | 'secondary' | 'info' | 'success' | 'warning' | 'error';
interface MetricCardProps extends PaperProps {
    /** Pre-formatted display value, e.g. `"20+"` or `"<600ms"`. */
    value: string | number;
    /** Primary label rendered below the value. */
    label: string;
    /** Optional second-line detail rendered below the label. */
    sublabel?: string;
    /**
     * Icon slot rendered at the top-right of the card.
     * Accepts any `ReactNode` — the component has no icon-library dependency.
     *
     * @example
     * import { GiselleIcon, MetricCard } from '@littlebranches/giselle-mui';
     * <MetricCard icon={<GiselleIcon icon="solar:clock-circle-bold-duotone" width={36} />} ... />
     */
    icon?: ReactNode$1;
    /**
     * Palette color key used for the icon tint.
     * @default 'primary'
     */
    color?: MetricCardColor;
    /**
     * Optional decoration rendered in a zero-interaction layer behind the card content.
     * The decoration positions itself; the card clips it via `overflow: hidden`.
     *
     * @example
     * import { MetricCard, MetricCardDecoration } from '@littlebranches/giselle-mui';
     * <MetricCard decoration={<MetricCardDecoration color="primary" />} ... />
     */
    decoration?: ReactNode$1;
}

interface MetricCardDecorationProps extends BoxProps {
    /**
     * Palette color used for the gradient fill.
     * @default 'primary'
     */
    color?: MetricCardColor;
}

/**
 * The rotated gradient shape behind a `MetricCard`, which clips it. Pass it as the card's `decoration`.
 *
 * @example
 * <MetricCard decoration={<MetricCardDecoration color="primary" />} />
 */
declare const MetricCardDecoration: React__default.ForwardRefExoticComponent<Omit<MetricCardDecorationProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/**
 * MetricCard — compact stat card with a large value, label, icon slot, and decoration slot.
 *
 * Library-ready: zero icon-library dependency. Pass any `ReactNode` into `icon` and `decoration`.
 *
 * Has the theme's `z4` custom shadow by default. An explicit `elevation` swaps it for MUI's own
 * elevation shadow; `sx` can override `boxShadow` directly.
 *
 * @example
 * import { MetricCard, MetricCardDecoration, GiselleIcon } from '@littlebranches/giselle-mui';
 *
 * <MetricCard
 *   value="20+"
 *   label="Years"
 *   sublabel="of experience"
 *   color="primary"
 *   icon={<GiselleIcon icon="solar:clock-circle-bold-duotone" width={36} />}
 *   decoration={<MetricCardDecoration color="primary" />}
 * />
 *
 * **Quality status (18 Sep 2026):** DoD 23/27 · Best practices 13/13 — SonarQube not verified · JSDoc prop coverage incomplete
 */
declare function MetricCard({ value, label, sublabel, icon, color, decoration, elevation, sx, ...other }: MetricCardProps): React$1.JSX.Element;

interface SelectableCardProps extends ButtonBaseProps {
    /**
     * Whether this card is in the selected/pressed state.
     * Maps to `aria-pressed` and shows the theme's selected state: a soft primary tint with the content in primary.
     * @default false
     */
    selected?: boolean;
    /**
     * Opts the card into the nearest `StateGroup` under this id: it is raised (current) while the group's `current`
     * equals this id, and dims while another member is current and the group is active. Without it, the card ignores
     * any group around it.
     */
    stateGroupId?: string;
}

/**
 * SelectableCard — an accessible, clickable card surface.
 *
 * Built on `ButtonBase` so it is:
 * - A native `<button>` element (keyboard-activatable via Enter/Space)
 * - Focusable (tabIndex=0 by default, -1 when disabled)
 * - Screen-reader friendly (aria-pressed reflects selection state)
 * - Disabled state handled natively (aria-disabled, no pointer events)
 *
 * Every state comes from the theme's interactive-state tokens (`interactiveStateSx`): selected is a soft primary
 * tint with the content in primary (no ring), hover and pressed are washes, disabled fades, and keyboard focus is the
 * theme's one focus ring. Inside a `StateGroup`, a card given a `stateGroupId` is raised while it is the group's
 * current member and dims while another one is.
 *
 * @example
 * // Basic selectable option card
 * <SelectableCard selected={plan === 'starter'} onClick={() => setPlan('starter')}>
 *   <Typography>Starter — $9/mo</Typography>
 * </SelectableCard>
 *
 * @example
 * // Disabled state
 * <SelectableCard selected disabled>
 *   <Typography>Current plan</Typography>
 * </SelectableCard>
 *
 * @example
 * // In a group: the card linked to the open panel raises, the others dim
 * <StateGroup current={openPlanId}>
 *   {plans.map((plan) => (
 *     <SelectableCard key={plan.id} stateGroupId={plan.id} onClick={() => open(plan.id)}>...</SelectableCard>
 *   ))}
 * </StateGroup>
 *
 * @example
 * // Custom padding via sx
 * <SelectableCard selected={isSelected} sx={{ p: 3, borderRadius: 2 }} onClick={...}>
 *   ...children...
 * </SelectableCard>
 *
 * **Quality status (18 Sep 2026):** DoD 24/27 · Best practices 13/13 — SonarQube not verified
 */
declare function SelectableCard({ selected, disabled, stateGroupId, children, sx, ...other }: SelectableCardProps): React$1.JSX.Element;

type QuoteColor = 'primary' | 'secondary' | 'info' | 'success' | 'warning' | 'error';
interface QuoteCardProps extends PaperProps {
    /** The full text of the quote. Rendered in italics inside the card body. */
    quote: string;
    /**
     * Attribution name displayed below the quote, e.g. `"Jane Smith"`.
     * Omit to hide the attribution row entirely.
     */
    author?: string;
    /**
     * Source or context label displayed next to the author, e.g. `"Platform Team"`.
     * A separator dot is only rendered when both `author` and `source` are present.
     */
    source?: string;
    /**
     * Accent color key applied to the background tint, border, and decorative quote mark.
     * Accepts any MUI palette color key.
     * @default 'primary'
     */
    color?: QuoteColor;
}

/**
 * A warm, readable block-quote card built on MUI Paper.
 *
 * Extends `PaperProps` — callers can pass `elevation` for shadow depth and
 * `variant="outlined"` to switch to a border-only surface.
 * Colors are driven by MUI CSS variables so it adapts to light/dark mode and
 * any custom theme without additional configuration.
 *
 * **Theming via sx:**
 * ```tsx
 * <QuoteCard sx={{ borderRadius: 4, p: 4 }} ... />
 * ```
 *
 * **Theming via elevation:**
 * ```tsx
 * <QuoteCard elevation={4} ... />
 * ```
 *
 * **Theming via color:**
 * ```tsx
 * <QuoteCard color="info" ... />
 * ```
 *
 * @example
 * <QuoteCard
 *   quote="Leave every file a little better than you found it."
 *   author="Jane Smith"
 *   source="Platform Team"
 *   elevation={0}
 * />
 *
 * **Quality status (18 Sep 2026):** DoD 23/27 · Best practices 13/13 — SonarQube not verified · styles test misses a factory
 */
declare function QuoteCard({ quote, author, source, color, elevation, sx, ...other }: QuoteCardProps): React$1.JSX.Element;

/** One secondary figure on a `BalanceSummaryCard`. */
interface BalanceStat {
    label: string;
    value: string | number;
    /** The change, in percent: positive draws an arrow up, negative an arrow down, zero `0%` with no arrow. */
    trend?: number;
}
interface BalanceAction {
    label: string;
    /** Icon slot — pass any ReactNode icon. */
    icon: ReactNode$1;
    onClick?: () => void;
}
interface BalanceSummaryCardProps extends Omit<PaperProps, 'children'> {
    /** Primary headline value, e.g. '$49,990'. */
    balance: string;
    /** Label above the balance value, e.g. 'Total Balance'. */
    balanceLabel?: string;
    /** Secondary stats — typically income and expense figures with optional trends. */
    stats: BalanceStat[];
    /** Quick-action buttons row (e.g. Send, Add card, Request). */
    actions?: BalanceAction[];
    /** Chart slot rendered below the stats row. Pass a sparkline or line chart ReactNode. */
    chart?: ReactNode$1;
}

/**
 * BalanceSummaryCard — an account balance at a glance: the balance as a headline, a row of secondary figures with
 * their trends, a row of quick-action buttons, and a slot for a chart.
 *
 * Each stat is a `BalanceSummaryStat`: a positive trend shows a green arrow up, a negative one a red arrow down, and
 * the direction is named for screen readers. The actions row and the chart are left out when not given. Every other
 * `Paper` prop, and the ref, reach the root.
 *
 * @example
 * <BalanceSummaryCard
 *   balanceLabel="Total balance"
 *   balance="$49,990"
 *   stats={[{ label: 'Income', value: '$9,990', trend: 2.6 }, { label: 'Expenses', value: '$1,989', trend: -1.2 }]}
 *   actions={[{ label: 'Send', icon: <SendIcon />, onClick: send }]}
 * />
 *
 * **Quality status (30 Oct 2026):** DoD not audited · Best practices not re-audited
 */
declare const BalanceSummaryCard: React__default.ForwardRefExoticComponent<Omit<BalanceSummaryCardProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/** A palette colour a line item or chip can take. */
type BudgetItemColor = 'primary' | 'secondary' | 'info' | 'success' | 'warning' | 'error';
interface BudgetItem {
    label: string;
    amount: number;
    /** Share of the total, 0–100: drawn as a bar and a label. Omitted, the item has neither. */
    percentage?: number;
    /** MUI palette key for the category colour indicator. @default 'primary' */
    color?: BudgetItemColor;
}
interface BudgetBreakdownCardProps extends Omit<PaperProps, 'children'> {
    title: string;
    /** The total: a number is formatted like the amounts; a string is shown as it is. */
    total: number | string;
    /** An ISO 4217 code (`'AUD'`) formats amounts as that currency; anything else (`'$'`) goes before the number. */
    currency?: string;
    /** The locale amounts are formatted in. @default 'en-AU' */
    locale?: string;
    items: BudgetItem[];
    /** Optional donut chart slot rendered alongside the breakdown rows. */
    chart?: ReactNode$1;
}

/**
 * BudgetBreakdownCard — a total split into categories: the title and total, then one row per category with a colour
 * dot, its amount and, when given, its share as a bar (each a `BudgetBreakdownItem`). An optional chart (a donut,
 * say) sits beside the rows.
 *
 * Amounts and a numeric total are formatted in `locale` with `currency`: an ISO 4217 code formats them as that
 * currency, anything else goes before the number. A string total is shown as it is. Every other `Paper` prop, and the
 * ref, reach the root.
 *
 * @example
 * <BudgetBreakdownCard
 *   title="Monthly budget"
 *   total={3000}
 *   currency="AUD"
 *   items={[{ label: 'Rent', amount: 1800, percentage: 60, color: 'info' }, { label: 'Food', amount: 900, percentage: 30 }]}
 * />
 *
 * **Quality status (30 Oct 2026):** DoD not audited · Best practices not re-audited
 */
declare const BudgetBreakdownCard: React__default.ForwardRefExoticComponent<Omit<BudgetBreakdownCardProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

type CostCategory = 'capex' | 'opex' | 'investment' | 'opportunity';
/** A palette colour a category chip can take. */
type CostClassificationColor = 'primary' | 'secondary' | 'info' | 'success' | 'warning' | 'error';
interface CostClassificationItem {
    label: string;
    amount: number;
    /** Consumer-defined category. Common values: capex / opex / investment / opportunity. Use `CostCategory | (string & {})` to preserve autocomplete while allowing extension. */
    category: CostCategory | (string & {});
    /** When set, renders an 'Amortized over N months' note below the label. */
    amortizedMonths?: number;
    /** MUI palette key for the category chip colour. @default 'primary' */
    color?: CostClassificationColor;
}
interface CostClassificationCardProps extends Omit<PaperProps, 'children'> {
    title: string;
    items: CostClassificationItem[];
    /** Label beside the total, e.g. 'Total investment'. The total row shows only when this is given. */
    totalLabel?: string;
    /** An ISO 4217 code (`'AUD'`) formats amounts as that currency; anything else (`'$'`) goes before the number. */
    currency?: string;
    /** The locale amounts are formatted in. @default 'en-AU' */
    locale?: string;
}

/**
 * CostClassificationCard — costs sorted by kind: one row per cost with its category as a coloured chip, its label and
 * its amount, a note on any cost spread over months, and, when `totalLabel` is given, the summed total.
 *
 * Amounts are formatted in `locale` with `currency`: an ISO 4217 code formats them as that currency, anything else
 * goes before the number. Every other `Paper` prop, and the ref, reach the root.
 *
 * @example
 * <CostClassificationCard
 *   title="Course costs"
 *   currency="AUD"
 *   totalLabel="Total investment"
 *   items={[{ label: 'Laptop', amount: 2400, category: 'capex', amortizedMonths: 24 }, { label: 'Fee', amount: 1200, category: 'investment' }]}
 * />
 *
 * **Quality status (30 Oct 2026):** DoD not audited · Best practices not re-audited
 */
declare const CostClassificationCard: React__default.ForwardRefExoticComponent<Omit<CostClassificationCardProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/**
 * Props for `CreditCardDisplay`.
 *
 * An intentional exception to the library's `Paper` → card pattern: the root is a `div` (MUI `Box`), not a `Paper`,
 * because the card draws its own payment-card surface (gradient, proportions) rather than a `Paper`'s, so its props
 * extend the `div`'s attributes rather than `PaperProps`. See the README's design decisions.
 */
interface CreditCardDisplayProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /** Full card number — only the last 4 digits are displayed; the rest are masked. */
    cardNumber: string;
    cardHolder: string;
    /** Expiry date string, e.g. '08/26'. Shown as it is. */
    expiry: string;
    /** Card network logo slot — pass an `<img>` or SVG ReactNode (Visa, Mastercard, etc.). */
    networkLogo?: ReactNode$1;
    /** The caption above the card holder's name. @default 'Card holder' */
    cardHolderLabel?: string;
    /** The caption above the expiry date. @default 'Expires' */
    expiryLabel?: string;
    sx?: SxProps<Theme>;
}

/**
 * CreditCardDisplay — a payment card drawn as one: the network logo top right, the number with all but its last four
 * digits masked, and the holder's name and expiry along the bottom.
 *
 * Only the last four digits of `cardNumber` reach the DOM, in the text or any attribute; screen readers hear "Card
 * ending in 4242" rather than the dots. The expiry is shown exactly as given. Every other `div` prop, and the ref,
 * reach the root.
 *
 * @example
 * <CreditCardDisplay cardNumber="4111 1111 1111 4242" cardHolder="Sample Holder" expiry="08/29" networkLogo={<VisaLogo />} />
 *
 * **Quality status (30 Oct 2026):** DoD not audited · Best practices not re-audited
 */
declare const CreditCardDisplay: React__default.ForwardRefExoticComponent<CreditCardDisplayProps & React__default.RefAttributes<HTMLDivElement>>;

interface FeaturedItemCardProps extends Omit<PaperProps, 'children'> {
    title: string;
    description?: string;
    /** Badge label overlaid on the image, e.g. 'NEW' or 'FEATURED'. */
    badge?: string;
    /** Image slot filling the top of the card — pass `<img src=... />` or any ReactNode. */
    image: ReactNode$1;
    /** CTA button slot — pass a MUI `<Button>`. */
    action?: ReactNode$1;
}

/**
 * FeaturedItemCard — one item put forward: an image across the top with an optional badge over its corner, then the
 * title, an optional description, and an optional action at the card's foot.
 *
 * The image slot clips what it holds to the card, and an `<img>` or SVG in it fills the card's width. Every other
 * `Paper` prop, and the ref, reach the root.
 *
 * @example
 * <FeaturedItemCard
 *   title="Design systems course"
 *   description="Twelve weeks of components."
 *   badge="NEW"
 *   image={<img src="/course.jpg" alt="" />}
 *   action={<Button variant="contained">Enrol</Button>}
 * />
 *
 * **Quality status (30 Oct 2026):** DoD not audited · Best practices not re-audited
 */
declare const FeaturedItemCard: React__default.ForwardRefExoticComponent<Omit<FeaturedItemCardProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

interface HeroBannerCardProps extends Omit<PaperProps, 'children'> {
    title: string;
    subtitle?: string;
    description?: string;
    /** CTA button slot — pass a MUI `<Button>` with the desired label and handler. */
    action?: ReactNode$1;
    /** Illustration slot rendered on the right side — pass an `<img>` or SVG element. */
    illustration?: ReactNode$1;
}

/**
 * HeroBannerCard — a wide welcome or announcement banner: the title, an optional subtitle and description, and an
 * optional action on the left; an optional illustration on the right. On a narrow screen the illustration stacks
 * under the text.
 *
 * The title is the banner's `h2`. Every other `Paper` prop, and the ref, reach the root.
 *
 * @example
 * <HeroBannerCard
 *   title="Welcome back"
 *   subtitle="Your week so far"
 *   description="Three reviews are waiting for you."
 *   action={<Button variant="contained">Open reviews</Button>}
 *   illustration={<img src="/welcome.svg" alt="" />}
 * />
 *
 * **Quality status (30 Oct 2026):** DoD not audited · Best practices not re-audited
 */
declare const HeroBannerCard: React__default.ForwardRefExoticComponent<Omit<HeroBannerCardProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/** A palette colour a stat's indicator can take. */
type PeriodStatColor = 'primary' | 'secondary' | 'info' | 'success' | 'warning' | 'error';
/** One stat row on a `PeriodSummaryCard`. */
interface PeriodStat {
    label: string;
    value: string | number;
    /** The change, in percent: drawn as an arrow and a signed figure. Omitted, the row has no trend. */
    trend?: number;
    /** MUI palette key for the row's colour indicator. @default 'primary' */
    color?: PeriodStatColor;
}
interface PeriodSummaryCardProps extends Omit<PaperProps, 'children'> {
    /** Period label, e.g. 'This Week' or 'January 2026'. */
    period: string;
    title?: string;
    stats: PeriodStat[];
    /** Optional chart slot rendered below the stats. */
    chart?: ReactNode$1;
}

/**
 * PeriodSummaryCard — a period's figures at a glance: the period as the card's heading, an optional title under it, one
 * row per stat (each a `PeriodSummaryStat`, with a coloured dot, its value and an optional trend), and an optional chart
 * below.
 *
 * Every other `Paper` prop, and the ref, reach the root.
 *
 * @example
 * <PeriodSummaryCard
 *   period="This week"
 *   title="Engineering"
 *   stats={[{ label: 'Commits', value: 42, trend: 12, color: 'success' }, { label: 'Reviews', value: 9, trend: -5 }]}
 * />
 *
 * **Quality status (30 Oct 2026):** DoD not audited · Best practices not re-audited
 */
declare const PeriodSummaryCard: React__default.ForwardRefExoticComponent<Omit<PeriodSummaryCardProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

interface PromoInviteCardProps extends Omit<PaperProps, 'children' | 'onSubmit'> {
    title: string;
    description?: string;
    /** Placeholder text for the email input. @default 'Enter your email' */
    inputPlaceholder?: string;
    /** Submit button label. @default 'Invite Now' */
    submitLabel?: string;
    onSubmit?: (email: string) => void;
}

/**
 * PromoInviteCard — an invite or sign-up prompt: the title, an optional description, and an email field of the form layer
 * with a submit button.
 *
 * Submitting calls `onSubmit` with the typed email and clears the input, ready for the next one. The form layer's
 * email check runs first: an empty or invalid email is refused with a message and `onSubmit` is not called. The card owns no
 * network logic and never reloads the page. The input's placeholder is also its accessible name. Every other `Paper`
 * prop, and the ref, reach the root.
 *
 * @example
 * <PromoInviteCard title="Invite a friend" description="You both get a month free." onSubmit={sendInvite} />
 *
 * **Quality status (30 Oct 2026):** DoD not audited · Best practices not re-audited
 */
declare const PromoInviteCard: React__default.ForwardRefExoticComponent<Omit<PromoInviteCardProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/** One contact a `QuickTransferCard` can send to. */
interface QuickTransferContact {
    id: string;
    name: string;
    avatarSrc?: string;
}
interface QuickTransferCardProps extends Omit<PaperProps, 'children'> {
    contacts: QuickTransferContact[];
    /** Formatted balance to display, e.g. '$5,000'. */
    balance?: string;
    /** @default 'Transfer now' */
    submitLabel?: string;
    /**
     * Called with the picked contact's `id` and the amount as typed, when the transfer is submitted. Only a valid amount gets
     * here: finite, more than 0 and at most `maxAmount`.
     */
    onTransfer?: (contactId: string, amount: string) => void;
    /** The amount input's label. @default 'Amount' */
    amountLabel?: string;
    /** The most one transfer can send; a larger amount is refused with a message, never cut down. @default 1000000 */
    maxAmount?: number;
}

/**
 * QuickTransferCard — send money to someone in a couple of taps: an optional balance, a row of contacts that scrolls
 * sideways (each a `QuickTransferContactButton`), an amount, and a transfer button.
 *
 * One contact is picked at a time. The amount is a number field of the form layer: it must be finite, more than 0 and
 * at most `maxAmount`, and a value outside that is refused with a message, never cut down; the button stays disabled until a valid amount is typed.
 * Submitting without a contact asks for one; submitting calls `onTransfer` with the contact's `id` and the amount as typed. The card owns no network logic and never reloads
 * the page. Every other `Paper` prop, and the ref, reach the root.
 *
 * @example
 * <QuickTransferCard balance="$5,000" contacts={[{ id: 'sam', name: 'Sam' }, { id: 'kim', name: 'Kim' }]} onTransfer={send} />
 *
 * **Quality status (30 Oct 2026):** DoD not audited · Best practices not re-audited
 */
declare const QuickTransferCard: React__default.ForwardRefExoticComponent<Omit<QuickTransferCardProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/** A quantifiable return: a number with an optional unit and trend. */
interface MaterialROIItem {
    label: string;
    value: string | number;
    /** Shown after the value, e.g. `'%'` or `'hours'`. */
    unit?: string;
    /** The change, in percent: drawn as an arrow and a signed figure. */
    trend?: number;
}
/** A qualitative return: a label and a sentence, with an optional icon. */
interface NonMaterialROIItem {
    label: string;
    /** Qualitative description of the non-material return. */
    value: string;
    /** Decorative: hidden from screen readers. */
    icon?: ReactNode$1;
}
interface ROIComparisonCardProps extends Omit<PaperProps, 'children'> {
    title: string;
    materialItems: MaterialROIItem[];
    nonMaterialItems: NonMaterialROIItem[];
    /** Optional bar chart slot for the material column, under its items. */
    chart?: ReactNode$1;
    /** The material column's heading. @default 'Material returns' */
    materialLabel?: string;
    /** The non-material column's heading. @default 'Non-material returns' */
    nonMaterialLabel?: string;
}

/**
 * ROIComparisonCard — what something returns, in two columns: the material returns (numbers, each a `ROIMaterialItem`
 * with an optional unit and trend, and an optional chart under them) and the non-material ones (each a
 * `ROINonMaterialItem`: a label, a sentence and an optional icon), with a rule between. The columns sit side by side
 * from the `sm` breakpoint and stack below it.
 *
 * Every other `Paper` prop, and the ref, reach the root.
 *
 * @example
 * <ROIComparisonCard
 *   title="Mentoring"
 *   materialItems={[{ label: 'Hours saved', value: 120, unit: 'hours', trend: 8 }]}
 *   nonMaterialItems={[{ label: 'Confidence', value: 'Ships without a senior on call.' }]}
 * />
 *
 * **Quality status (30 Oct 2026):** DoD not audited · Best practices not re-audited
 */
declare const ROIComparisonCard: React__default.ForwardRefExoticComponent<Omit<ROIComparisonCardProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

type ScenarioVariableType = 'toggle' | 'range' | 'select';
type ScenarioOutcomeFormat = 'currency' | 'days' | 'percent' | 'text';
interface ScenarioVariableOption {
    label: string;
    value: unknown;
}
interface ScenarioVariable {
    key: string;
    label: string;
    type: ScenarioVariableType;
    defaultValue: unknown;
    /** For 'select': option objects. For 'range': `[min, max]` tuple. Unused for 'toggle'. */
    options?: ScenarioVariableOption[] | [number, number];
    /** Step size for range inputs. @default 1 */
    step?: number;
}
interface ScenarioOutcome {
    key: string;
    value: unknown;
}
interface ScenarioOutcomeDefinition {
    key: string;
    label: string;
    format: ScenarioOutcomeFormat;
    /** For `'currency'`: an ISO 4217 code (`'AUD'`) formats as that currency; anything else (`'$'`) goes before the number. */
    currency?: string;
}
interface ScenarioComparisonProps extends Omit<PaperProps, 'children'> {
    /** The panel's heading. Omitted, the panel has none. */
    title?: string;
    variables: ScenarioVariable[];
    /** Pure function — no side effects. Receives current values, returns computed outcomes. */
    compute: (values: Record<string, unknown>) => ScenarioOutcome[];
    outcomes: ScenarioOutcomeDefinition[];
    /** The locale numbers are formatted in. @default 'en-AU' */
    locale?: string;
}

/**
 * ScenarioComparison — a what-if panel: an input per variable (a switch, a slider or a select, each a
 * `ScenarioVariableControl`) and the outcomes they lead to, recomputed as the inputs change.
 *
 * `compute` is called with every variable's value, by key, on the first render and again on each change; it must be
 * pure. Each outcome shows the value `compute` returned for its key, formatted by its `format` in `locale`, or a dash
 * when it returned none. The controls sit beside the outcomes from the `md` breakpoint and above them below it. Every
 * other `Paper` prop, and the ref, reach the root.
 *
 * @example
 * <ScenarioComparison
 *   title="Team plan"
 *   variables={[{ key: 'team', label: 'Team size', type: 'range', defaultValue: 4, options: [1, 10] }]}
 *   compute={({ team }) => [{ key: 'cost', value: Number(team) * 1000 }]}
 *   outcomes={[{ key: 'cost', label: 'Monthly cost', format: 'currency', currency: 'AUD' }]}
 * />
 *
 * **Quality status (30 Oct 2026):** DoD not audited · Best practices not re-audited
 */
declare const ScenarioComparison: React__default.ForwardRefExoticComponent<Omit<ScenarioComparisonProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/**
 * Base ApexCharts options for the `StatCard` sparkline slot (84×56 px).
 *
 * Spread this and add `colors` to match the card's palette:
 *
 * ```ts
 * options={{ ...STAT_CARD_SPARKLINE_OPTIONS, colors: [theme.palette[color].dark] }}
 * ```
 */
declare const STAT_CARD_SPARKLINE_OPTIONS: ApexOptions;

/**
 * StatCard — KPI summary card with icon, trend indicator, and optional chart slot.
 *
 * The gradient background is built from the palette's `lightChannel` via `channelAlpha`.
 *
 * The `chart` slot accepts any `ReactNode` — no chart-library dependency inside this
 * component. Use `STAT_CARD_SPARKLINE_OPTIONS` as the base options for the canonical
 * 84×56 slot and override `colors` with the palette key's dark token.
 *
 * The `decoration` slot defaults to `StatCardShape`; pass any SVG graphic instead and
 * size, position, fade, or tint its layer with `decorationSx`.
 *
 * @example
 * ```tsx
 * <StatCard
 *   label="Components"
 *   value="9"
 *   trend={12.5}
 *   trendLabel="this month"
 *   color="primary"
 *   icon={<GiselleIcon icon="solar:widget-bold-duotone" width={28} />}
 *   chart={
 *     <ReactApexChart
 *       type="line"
 *       series={[{ data: [4, 5, 6, 7, 8, 9] }]}
 *       options={{ ...STAT_CARD_SPARKLINE_OPTIONS, colors: [theme.palette.primary.dark] }}
 *       width={84}
 *       height={56}
 *     />
 *   }
 * />
 * ```
 *
 * **Quality status (18 Sep 2026):** DoD 23/27 · Best practices 13/13 — SonarQube not verified · `isUp` derived inline in `.tsx`
 */
declare function StatCard({ label, value, trend, trendLabel, icon, color, chart, decoration, decorationSx, sx, ...other }: StatCardProps): React$1.JSX.Element;

interface StatCardRowProps extends Omit<GridProps, 'children' | 'container'> {
    /** Items to render as `StatCard` tiles in the responsive grid row. */
    items: StatCardItem[];
    /**
     * Optional factory to render the `chart` slot for each item.
     *
     * Use this to wire sparklines from `@littlebranches/giselle-mui/chart` in the consuming app.
     * When omitted, cards render without a chart — the main bundle stays chart-free.
     *
     * @example
     * ```tsx
     * renderChart={(item) =>
     *   item.sparkline ? (
     *     <ReactApexChart
     *       type="line"
     *       series={[{ data: item.sparkline }]}
     *       options={{ ...STAT_CARD_SPARKLINE_OPTIONS, colors: [theme.palette[item.color].dark] }}
     *       width={84}
     *       height={56}
     *     />
     *   ) : null
     * }
     * ```
     */
    renderChart?: (item: StatCardItem) => ReactNode$1;
}

/**
 * `StatCardRow` — responsive grid of `StatCard` tiles.
 *
 * Accepts a `StatCardItem[]` and maps each entry to a `StatCard`, laid out in a
 * responsive grid row: full-width on xs, two columns on sm, four columns on md+.
 *
 * The `renderChart` prop is intentionally optional so the component stays in the
 * **main bundle** without pulling in ApexCharts. Pass a factory function when you
 * want sparklines — wire `ReactApexChart` inside the factory, imported from the
 * `/charts` subpath.
 *
 * @example
 * ```tsx
 * // Minimal — no sparklines
 * <StatCardRow items={stats} />
 *
 * // With sparklines (consuming app imports from /charts subpath)
 * <StatCardRow
 *   items={stats}
 *   renderChart={(item) =>
 *     item.sparkline ? (
 *       <ReactApexChart
 *         type="line"
 *         series={[{ data: item.sparkline }]}
 *         options={{ ...STAT_CARD_SPARKLINE_OPTIONS, colors: [theme.palette[item.color].dark] }}
 *         width={84}
 *         height={56}
 *       />
 *     ) : null
 *   }
 * />
 * ```
 *
 * **Quality status (18 Sep 2026):** DoD 23/27 · Best practices not re-audited — SonarQube not verified · no `displayName`/`React.forwardRef` (wraps MUI `Grid`)
 */
declare function StatCardRow({ items, renderChart, sx, ...other }: StatCardRowProps): React$1.JSX.Element;

interface ProfileStat {
    label: string;
    value: string | number;
}
interface ProfileSummaryCardProps extends Omit<PaperProps, 'children'> {
    name: string;
    role?: string;
    avatarSrc?: string;
    stats: ProfileStat[];
}

/**
 * **Quality status (18 Sep 2026):** DoD 19/27 · Best practices not re-audited — SonarQube not verified · JSDoc prop coverage incomplete · no Responsive story
 */
declare function ProfileSummaryCard({ name, role, avatarSrc, stats, sx, ...other }: ProfileSummaryCardProps): React$1.JSX.Element;

interface ShowcaseTileProps extends Omit<PaperProps, 'children'> {
    children: ReactNode$1;
    /**
     * Minimum width applied to the tile, so visually dissimilar content is
     * normalized to a consistent frame width.
     * @default SHOWCASE_TILE_MIN_WIDTH
     */
    minWidth?: number | string;
    /**
     * Minimum height applied to the tile, so visually dissimilar content is
     * normalized to a consistent frame height.
     * @default SHOWCASE_TILE_MIN_HEIGHT
     */
    minHeight?: number | string;
}

/**
 * ShowcaseTile — generic, content-agnostic `Paper`-based surface that frames
 * arbitrary content in a consistent flat, centered box.
 *
 * It has no content-type-specific logic and no animation/motion behaviour — a
 * static frame only. Use it to give visually dissimilar components (a status
 * chip, a metric card, a paragraph) the same visual weight when shown side by
 * side, for example in a component showcase.
 *
 * Styling reuses this library's existing design tokens — `palette.background.paper`
 * for the background (the same token `SelectableCard` sources its own surface from),
 * matching the flat, borderless, shadowless look of `TestimonialsWallCard`'s own
 * tiles. The forwarded `elevation` prop (default `0`, no shadow — the same default
 * `MetricCard`/`QuoteCard` use) is available for a caller that wants a shadow instead.
 *
 * @example
 * <ShowcaseTile>
 *   <StatusLabel status="active" />
 * </ShowcaseTile>
 *
 * @example
 * <ShowcaseTile minWidth={280} minHeight={200}>
 *   <MetricCard value="20+" label="Years" />
 * </ShowcaseTile>
 *
 * **Quality status (21 Sep 2026):** DoD 25/27 — SonarQube not verified · `yalc` validation not
 * run, no consuming app available
 */
declare const ShowcaseTile: React__default.ForwardRefExoticComponent<Omit<ShowcaseTileProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/**
 * Default minimum width (px) of a `ShowcaseTile`.
 * Large enough to hold a compact chip or a small card without the tile collapsing to its
 * content's width, and never below the WCAG 2.5.5 AA minimum target size (44px).
 */
declare const SHOWCASE_TILE_MIN_WIDTH = 200;
/**
 * Default minimum height (px) of a `ShowcaseTile`.
 * Tall enough to vertically center a single line of content with breathing room, and never
 * below the WCAG 2.5.5 AA minimum target size (44px) — keeps the tile legible on mobile.
 */
declare const SHOWCASE_TILE_MIN_HEIGHT = 160;

/**
 * A single action item rendered as a `Tooltip` + `IconButton`.
 *
 * The `icon` slot accepts any `ReactNode` — use `<GiselleIcon ... />` to fill it.
 */
interface IconActionItem {
    /**
     * Tooltip label shown on hover.
     */
    tooltip: string;
    /**
     * Icon rendered inside the button.
     *
     * @example
     * import { GiselleIcon } from '@littlebranches/giselle-mui';
     * { tooltip: 'Edit', icon: <GiselleIcon icon="solar:pen-bold" /> }
     */
    icon: ReactNode$1;
    /**
     * Click handler for the button.
     */
    onClick?: IconButtonProps['onClick'];
    /**
     * `href` for link behaviour. Requires `component` to be set to a link element
     * (e.g. `RouterLink`) that handles the `href` prop.
     */
    href?: string;
    /**
     * Overrides the root element of `IconButton` — e.g. pass `RouterLink` together
     * with `href` to make the button navigate.
     */
    component?: React__default.ElementType;
    /**
     * Disables the button and prevents interaction.
     * @default false
     */
    disabled?: boolean;
    /**
     * `aria-label` for the button. Defaults to the `tooltip` value.
     */
    'aria-label'?: string;
    /**
     * Extra placement for the Tooltip.
     * @default 'bottom'
     */
    tooltipPlacement?: TooltipProps['placement'];
}
interface IconActionBarProps extends BoxProps {
    /**
     * Array of action items rendered as `Tooltip` + `IconButton` pairs.
     *
     * Each item configures the tooltip label, icon, click behaviour, and optional
     * link target (`href` + `component`).
     *
     * When omitted the bar renders the default Edit / View / Print / Send / Share set.
     *
     * @example
     * ```tsx
     * import { GiselleIcon, IconActionBar } from '@littlebranches/giselle-mui';
     *
     * <IconActionBar
     *   actions={[
     *     { tooltip: 'Edit', icon: <GiselleIcon icon="solar:pen-bold" />, onClick: onEdit },
     *     { tooltip: 'Delete', icon: <GiselleIcon icon="solar:trash-bin-trash-bold" />, onClick: onDelete },
     *   ]}
     * />
     * ```
     *
     * @example
     * ```tsx
     * // Link action using a router component
     * import { GiselleIcon, IconActionBar } from '@littlebranches/giselle-mui';
     *
     * <IconActionBar
     *   actions={[
     *     {
     *       tooltip: 'Edit',
     *       icon: <GiselleIcon icon="solar:pen-bold" />,
     *       component: RouterLink,
     *       href: `/invoices/${id}/edit`,
     *     },
     *   ]}
     * />
     * ```
     */
    actions?: IconActionItem[];
}

/**
 * Default actions rendered when no `actions` prop is supplied.
 *
 * Uses the same Solar icon set as the source reference (invoice toolbar):
 * Edit, View, Print, Send, Share.
 */
declare const DEFAULT_ICON_ACTIONS: IconActionItem[];

/**
 * IconActionBar — a horizontal row of icon buttons, each paired with a tooltip.
 *
 * Renders a `Box` containing `Tooltip` + `IconButton` pairs. Each item is
 * fully configurable: icon slot, tooltip label, click handler, link target,
 * disabled state, and tooltip placement.
 *
 * When `actions` is omitted the bar defaults to the standard document toolbar
 * set: **Edit, View, Print, Send, Share**.
 *
 * ```tsx
 * import { GiselleIcon, IconActionBar } from '@littlebranches/giselle-mui';
 *
 * // Minimal — default actions
 * <IconActionBar />
 *
 * // Custom actions
 * <IconActionBar
 *   actions={[
 *     { tooltip: 'Edit', icon: <GiselleIcon icon="solar:pen-bold" />, onClick: handleEdit },
 *     { tooltip: 'Delete', icon: <GiselleIcon icon="solar:trash-bin-trash-bold" />, onClick: handleDelete },
 *   ]}
 * />
 * ```
 *
 * **Quality status (17 Sep 2026):** DoD 23/27 · Best practices 13/13
 */
declare function IconActionBar({ actions, sx, ...other }: IconActionBarProps): React$1.JSX.Element;

/** Controls the visual order and flow direction of the two columns. */
type ShowcaseRowOrientation = 'row' | 'row-reverse' | 'column' | 'column-reverse';
/** Optional text block rendered in the left/top column. */
type TwoColumnShowcaseRowText = {
    /** Short uppercase label rendered above the heading. */
    overline?: string;
    /** Main heading text. */
    heading?: string;
    /** Supporting description paragraph. */
    description?: string;
};
type TwoColumnShowcaseRowProps = Omit<GridProps, 'direction' | 'container' | 'columnSpacing' | 'rowSpacing' | 'sx' | 'children'> & {
    /**
     * Optional text block rendered in the first column.
     * When omitted the layout is single-column (controls only).
     */
    text?: TwoColumnShowcaseRowText;
    /**
     * Custom content in the text column, after the description: a stepper or a list that explains the controls
     * beside it. The text column renders when `text` or `textContent` is given.
     */
    textContent?: React__default.ReactNode;
    /**
     * Content rendered in the controls column.
     * Accepts any `ReactNode` — form controls, cards, previews, etc.
     */
    controls: React__default.ReactNode;
    /**
     * Controls the visual order and flow direction of the two columns.
     * - `'row'`            → text left,    controls right  (default)
     * - `'row-reverse'`    → controls left, text right
     * - `'column'`         → text top,     controls bottom
     * - `'column-reverse'` → controls top, text bottom
     *
     * At `xs` the orientation is always `'column'` regardless of this value.
     *
     * @default 'row'
     */
    orientation?: ShowcaseRowOrientation;
    /**
     * `alignItems` applied to the controls `Stack`.
     *
     * @default 'flex-start'
     */
    controlsAlign?: React__default.CSSProperties['alignItems'];
    /** `sx` applied to the text column `Stack`. */
    textSx?: SxProps<Theme>;
    /** `sx` applied to the controls column `Stack`. */
    controlsSx?: SxProps<Theme>;
    /** `sx` applied to the root `Grid` container. */
    sx?: SxProps<Theme>;
};

/**
 * `TwoColumnShowcaseRow` lays out a text description alongside an interactive
 * controls area in a responsive two-column grid.
 *
 * ## Layout behaviour
 * - At `md+` the columns sit side by side, each taking half the container width.
 * - At `xs` the layout always stacks vertically regardless of `orientation`.
 * - When `text` is omitted the entire width is given to the `controls` slot.
 *
 * ## Orientation
 * Use `orientation` to swap which column comes first, or to force a stacked
 * layout at all breakpoints:
 *
 * ```tsx
 * // Text left, controls right (default)
 * <TwoColumnShowcaseRow text={{ heading: 'Theme' }} controls={<PresetPicker />} />
 *
 * // Controls only — full width column layout
 * <TwoColumnShowcaseRow controls={<DashboardPreview />} orientation="column" />
 * ```
 *
 * **Quality status (18 Sep 2026):** DoD 21/27 · Best practices 13/13 — SonarQube not verified
 */
declare function TwoColumnShowcaseRow({ text, textContent, controls, orientation, controlsAlign, textSx, controlsSx, sx, ...other }: TwoColumnShowcaseRowProps): React$1.JSX.Element;

type TextSlotProps = {
    sx?: SxProps<Theme>;
};
/** Heading levels `SectionTitle`'s `titleComponent`/`titleVariant` accept. */
type SectionTitleHeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
type SectionTitleProps = Omit<BoxProps, 'title'> & {
    /**
     * Optional gradient accent word appended to `title`.
     * Rendered with reduced opacity and a horizontal gradient that fades from
     * `text.primary` to a 20% alpha of the same channel.
     */
    txtGradient?: string;
    /** Main heading text. */
    title: ReactNode$1;
    /**
     * Rendered tag for the heading - independent of `titleVariant` (its visual
     * size), matching how MUI's own `Typography` separates `component` from
     * `variant`. Set this alone to change only the semantic tag while keeping
     * this component's default `h2` sizing (e.g. a page's one real `<h1>`
     * that should still look identical to every other `SectionTitle` on the
     * page). Combine with `titleVariant` when nesting a real heading hierarchy
     * (a section's own subsection using `titleComponent="h3"` at a visually
     * smaller `titleVariant="h3"`, for instance).
     * @default 'h2'
     */
    titleComponent?: SectionTitleHeadingLevel;
    /**
     * Visual size/weight for the heading - independent of `titleComponent`
     * (its semantic tag). Defaults to `'h2'` sizing regardless of
     * `titleComponent`, so a `titleComponent="h1"` heading still looks
     * identical to every other `SectionTitle` unless a different
     * `titleVariant` is explicitly requested.
     * @default 'h2'
     */
    titleVariant?: SectionTitleHeadingLevel;
    /**
     * Short overline label rendered above the heading.
     * Styled as `overline` typography in `text.disabled` colour.
     */
    caption?: ReactNode$1;
    /**
     * Supporting description text rendered below the heading.
     * Styled as `body1` in `text.secondary` colour.
     */
    description?: ReactNode$1;
    /**
     * `sx` overrides for individual text slots.
     */
    slotProps?: {
        title?: TextSlotProps;
        caption?: TextSlotProps;
        description?: TextSlotProps;
        /**
         * `sx` override for the `txtGradient` accent span. Needed whenever a
         * caller renders `SectionTitle` over a dark/tinted background: the
         * default gradient fades from the light theme's own `text.primary`,
         * which reads as invisible (near-black on dark) without an override.
         */
        txtGradient?: TextSlotProps;
    };
};

type SectionCaptionProps = Omit<BoxProps, 'title'> & {
    /** Overline label text. */
    title: ReactNode$1;
};

/** The overline above a section heading. Exported so a consumer can use the overline on its own. */
declare const SectionCaption: React$1.ForwardRefExoticComponent<Omit<SectionCaptionProps, "ref"> & React$1.RefAttributes<HTMLSpanElement>>;

/**
 * A stacked heading group: an optional caption, a heading with an optional fading accent word, and
 * an optional description.
 *
 * `titleComponent` sets the tag and `titleVariant` the size, separately. Use `titleComponent="h1"`
 * for a page's one real H1 and it still looks like every other section title, or set both to `h3`
 * for a smaller nested section.
 *
 * @example
 * ```tsx
 * <SectionTitle caption="What we offer" title="Build better" txtGradient="faster" />
 * ```
 */
declare function SectionTitle({ title, txtGradient, caption, description, titleComponent, titleVariant, slotProps, sx, ...other }: SectionTitleProps): React$1.JSX.Element;

interface SectionContainerProps extends Omit<ContainerProps, 'maxWidth'> {
    /**
     * MUI `Container` maxWidth. Controls the max-width breakpoint of the section content.
     * @default 'lg'
     */
    maxWidth?: ContainerProps['maxWidth'];
    /**
     * Vertical padding applied to the section via `py` shorthand.
     * Accepts a single value or a responsive object keyed by MUI breakpoints.
     * @default { xs: 8, md: 12 }
     */
    py?: number | Partial<Record<'xs' | 'sm' | 'md' | 'lg' | 'xl', number>>;
    /** MUI `sx` override on the root `Container`. */
    sx?: SxProps<Theme>;
}

/**
 * The standard section wrapper: a `Container` with consistent padding above and below.
 *
 * @example
 * ```tsx
 * <SectionContainer maxWidth="md" py={{ xs: 6, md: 10 }}>...</SectionContainer>
 * ```
 */
declare function SectionContainer({ maxWidth, py, sx, ...containerProps }: SectionContainerProps): React$1.JSX.Element;

interface PageHeaderProps extends Omit<BoxProps, 'children' | 'title'> {
    /** The page's title, rendered as its `h1`. */
    title: string;
    /** Breadcrumbs slot rendered above the title. */
    breadcrumbs?: ReactNode$1;
    /** Action buttons slot rendered at the trailing edge. */
    actions?: ReactNode$1;
}

/**
 * The header at the top of a page's content: its title, with optional breadcrumbs above and actions at the trailing
 * edge. The title is the page's `h1`, so render one `PageHeader` per page.
 *
 * @example
 * ```tsx
 * <PageHeader
 *   title="Invoices"
 *   breadcrumbs={<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Invoices' }]} />}
 *   actions={<Button variant="contained">New invoice</Button>}
 * />
 * ```
 */
declare const PageHeader: React$1.ForwardRefExoticComponent<Omit<PageHeaderProps, "ref"> & React$1.RefAttributes<HTMLDivElement>>;

/**
 * Every decorative piece `PageSection` knows how to render — an alias of
 * `DecorativeMarkKind`. Kept as its own exported name so
 * `PageSection`'s public API is unchanged for existing consumers; the
 * rendering itself now lives in the standalone `DecorativeMark` component.
 */
type DecorationKind = DecorativeMarkKind;
/**
 * One decorative element, positioned entirely via `sx` — an alias of
 * `DecorativeMarkProps`, imported from its new standalone home
 * rather than defined locally. Real usage across the sections that
 * inspired this shape never shares fixed offsets (an inset corner mark
 * here, a flush-to-the-edge one there), so a closed enum of preset
 * positions can't cover it.
 */
type DecorationElement = DecorativeMarkProps;
/**
 * Props for `<PageSection>`.
 */
interface PageSectionProps extends Omit<BoxProps<'section'>, 'component' | 'title'> {
    /**
     * Section content. `PageSubsection`s among the direct children (fragments and
     * `.map()` arrays are flattened) render as-is; every run of other children is
     * wrapped in a `SectionContainer`. A component that merely renders a
     * `PageSubsection` isn't recognised and is wrapped like any other child.
     */
    children: React.ReactNode;
    /**
     * The section heading, rendered above `children` in its own `SectionContainer`
     * built from the `container*` props. A string renders as a `SectionTitle`
     * (an `h2`); any other node renders as given.
     */
    title?: React.ReactNode;
    /**
     * `true` renders the canonical frame (2 corner plus-marks, 3 border
     * lines — the treatment every section used before this component
     * existed). `false` renders none. Pass an array to render a fully custom
     * set of decorative elements instead.
     * @default true
     */
    decoration?: boolean | DecorationElement[];
    /**
     * `children` is wrapped in a `SectionContainer` by default — that's the whole
     * point: every section built on `PageSection` gets the same content
     * width and vertical rhythm for free, instead of each one hand-rolling
     * its own `Container` (as every section did before this existed; see
     * `SectionContainer`'s own README). These four props forward to it, and to
     * every other `SectionContainer` `PageSection` renders (the `title`'s, and
     * one per run of non-subsection children).
     */
    containerMaxWidth?: ContainerProps['maxWidth'];
    /** @default SectionContainer's own default, `{ xs: 8, md: 12 }` */
    containerPy?: SectionContainerProps['py'];
    containerSx?: SxProps<Theme>;
    /**
     * Swaps the inner `SectionContainer`'s rendered element — e.g.
     * `containerComponent={MotionContainer}` so the container itself also
     * drives a `framer-motion` stagger context, matching what a section with
     * per-block entrance animation needs. `SectionContainer` already forwards
     * `component` to MUI's own `Container`; this just exposes that.
     */
    containerComponent?: ContainerProps['component'];
    /**
     * Rendered as an additional sibling of the `SectionContainer`, inside
     * `<section>` but outside the width-constrained container — for content
     * that must not be nested inside another container (like a detail panel
     * with its own internal `Container`, which would otherwise double up on
     * horizontal padding) or that intentionally needs the full section width
     * (like a sticky sub-nav).
     */
    unconstrainedChildren?: React.ReactNode;
    /** MUI sx prop: forwarded to the root `<section>` element. */
    sx?: SxProps<Theme>;
}

/**
 * `PageSection` — the canonical section wrapper: a consistent decorative
 * frame (corner marks, border lines, and other subtle accents, configurable
 * via `decoration`) around a `SectionContainer`, giving every section built
 * on it the same content width and vertical rhythm for free. `decoration`:
 * `true` (the default) renders the canonical frame every section used
 * before this component existed; `false` renders none; an array of
 * `DecorationElement`s renders a fully custom set — real usage across the
 * sections this was extracted from never shares fixed offsets, so each
 * element positions itself via its own `sx`.
 *
 * `children` is wrapped in a `SectionContainer` — every section previously
 * hand-rolled its own `Container` + padding (see `SectionContainer`'s own
 * README), which is precisely the inconsistency this component exists to
 * remove. The exception is `PageSubsection`: a direct child that is one
 * (after flattening fragments and `.map()` arrays) renders as-is, so it can
 * keep its own intro constrained and its element full-width. Runs of other
 * children between subsections are each wrapped in their own
 * `SectionContainer`, so a section can mix an ordinary block with a list of
 * subsections. `title` renders above everything, in its own `SectionContainer`
 * (a string becomes a `SectionTitle` `h2`). Every container is built from the
 * same props. Use `containerMaxWidth`/`containerPy`/`containerSx` for the rare
 * section that needs different container behaviour, rather than reaching
 * around `PageSection` to add a second `Container` inside it. `containerComponent`
 * covers the one case those three can't: swapping the inner `Container`'s
 * rendered element (e.g. `component={MotionContainer}`, for a section that
 * needs the container itself to also drive a `framer-motion` stagger context)
 * — `SectionContainer` already forwards `component` to MUI's own `Container`,
 * this just exposes that same forwarding through `PageSection`.
 *
 * Each decoration element renders via the standalone `DecorativeMark`
 * component — `PageSection` no longer owns that rendering logic
 * itself, just the canonical-frame preset and the `decoration` resolution.
 *
 * @example
 * ```tsx
 * <PageSection>
 *   <Typography variant="h2">Section heading</Typography>
 * </PageSection>
 *
 * // A list of subsections: each intro constrained, each element full-width.
 * <PageSection title="Open Source">
 *   {products.map((product) => (
 *     <PageSubsection key={product.key} intro={<ProductIntro {...product} />}>
 *       <ProductShowcase {...product} />
 *     </PageSubsection>
 *   ))}
 * </PageSection>
 * ```
 *
 * **Quality status (28 Sep 2026):** DoD 20/27 · Best practices not re-audited
 */
declare const PageSection: React__default.ForwardRefExoticComponent<Omit<PageSectionProps, "ref"> & React__default.RefAttributes<HTMLElement>>;

/**
 * Props for `<PageSubsection>`.
 */
interface PageSubsectionProps extends Omit<BoxProps<'section'>, 'component' | 'children'> {
    /**
     * Rendered inside the subsection's own `SectionContainer`. Its first `h1`-`h6`
     * labels the section (given a generated id if it has none).
     */
    intro: React.ReactNode;
    /** The full-width element: rendered after the intro, outside the `SectionContainer`. */
    children?: React.ReactNode;
    /** Forwarded to the intro's `SectionContainer`. @default SectionContainer's own `'lg'` */
    containerMaxWidth?: ContainerProps['maxWidth'];
    /** Forwarded to the intro's `SectionContainer`. @default SectionContainer's own `{ xs: 8, md: 12 }` */
    containerPy?: SectionContainerProps['py'];
    /** Forwarded to the intro's `SectionContainer`. */
    containerSx?: SxProps<Theme>;
    /** MUI sx prop: forwarded to the root `<section>` element. */
    sx?: SxProps<Theme>;
}

/**
 * `PageSubsection` pairs a width-constrained `intro` with a full-width element
 * (its `children`), as one labelled `<section>`. List any number of them as
 * direct children of a `PageSection`: it leaves them unwrapped, so each one
 * manages its own width.
 *
 * The section labels itself: after mount it finds the first `h1`-`h6` in the
 * intro, gives it a generated id if it has none, and points `aria-labelledby`
 * at it. The intro needs no wiring of its own.
 *
 * @example
 * ```tsx
 * <PageSection title="Open Source">
 *   {products.map((product) => (
 *     <PageSubsection key={product.key} intro={<ProductIntro {...product} />}>
 *       <ProductShowcase {...product} />
 *     </PageSubsection>
 *   ))}
 * </PageSection>
 * ```
 *
 * **Quality status (28 Sep 2026):** DoD 24/27 · Best practices not audited
 */
declare const PageSubsection: React__default.ForwardRefExoticComponent<Omit<PageSubsectionProps, "ref"> & React__default.RefAttributes<HTMLElement>>;

/** One crumb in the trail. */
interface BreadcrumbItem {
    /** The crumb's text. */
    label: string;
    /**
     * Where the crumb links to. Ignored on the last crumb, which is the current page. An href using the `javascript:`
     * scheme becomes `'#'`.
     */
    href?: string;
}
/**
 * Props for `<Breadcrumbs>`.
 *
 * Every MUI `Breadcrumbs` prop except `children` (`separator`, `maxItems`, `itemsBeforeCollapse`, `sx`, `aria-*`, …)
 * is forwarded to it.
 */
interface BreadcrumbsProps extends Omit<BreadcrumbsProps$1, 'children'> {
    /** The crumbs, in order, from the top of the hierarchy to the current page. */
    items: BreadcrumbItem[];
}

/**
 * Breadcrumbs — a breadcrumb trail built from an `items` array, on MUI's `Breadcrumbs`.
 *
 * A crumb with an `href` is a link; one without is plain text. The last crumb is the current page: always plain
 * text, marked `aria-current="page"`, even when it has an `href`. The trail is a `nav` named "Breadcrumb" unless
 * an `aria-label` is passed. MUI's own separator and `maxItems` collapse are kept, and every other MUI
 * `Breadcrumbs` prop is forwarded to it.
 *
 * @example
 * <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Invoices', href: '/invoices' }, { label: 'INV-204' }]} />
 *
 * **Quality status (29 Oct 2026):** DoD not audited · Best practices not re-audited
 */
declare const Breadcrumbs: React__default.ForwardRefExoticComponent<Omit<BreadcrumbsProps, "ref"> & React__default.RefAttributes<HTMLElement>>;

interface AppSidebarNavItem {
    id: string;
    label: string;
    icon?: ReactNode$1;
    href?: string;
    active?: boolean;
    children?: AppSidebarNavItem[];
    /**
     * Draws a small dot at the end of the row to say something changed in that part of the app since the
     * person last looked. The sidebar only draws it; the app decides when it is set.
     */
    badge?: 'dot';
    /**
     * What the dot means, said to screen readers after the label. Defaults to `Something changed`.
     * Say it in the app's language.
     */
    badgeLabel?: string;
}
interface AppSidebarProps extends Omit<DrawerProps, 'children'> {
    items: AppSidebarNavItem[];
    /** Logo slot rendered at the top of the sidebar. */
    logo?: ReactNode$1;
    /** Footer slot rendered at the bottom of the sidebar. */
    footer?: ReactNode$1;
    /**
     * Component used to render item links, so client-side routers can take over navigation
     * (for example `next/link`). Defaults to a plain anchor.
     */
    linkComponent?: ElementType;
    /** Accessible name of the navigation landmark. Defaults to `Main`. */
    navLabel?: string;
}

/**
 * `AppSidebar` — the vertical navigation panel of an application shell: a logo slot, a nav tree
 * with icons, an active-route highlight and expandable nested items, and a footer slot.
 *
 * It is a permanent MUI `Drawer` by default. For a collapsible mobile sidebar, pass
 * `variant="temporary"` with `open` and `onClose`; every other `Drawer` prop is forwarded.
 */
declare const AppSidebar: React__default.ForwardRefExoticComponent<Omit<AppSidebarProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/** One link rendered by `PublicNav`'s nav-links list. */
interface PublicNavItem {
    /** Link label. */
    label: string;
    /** Link destination. */
    href: string;
}
/**
 * Props for {@link PublicNav}.
 *
 * Extends `Omit<AppBarProps, 'children'>` — `PublicNav` owns `children`
 * internally (it composes logo, nav links, theme control, and sign-in from
 * its own dedicated props instead of a generic slot), so every other MUI
 * `AppBar` prop (`position`, `color`, `elevation`, `sx`, etc.) is forwarded
 * to the root element unchanged.
 */
interface PublicNavProps extends Omit<AppBarProps, 'children'> {
    /**
     * Logo/brand element rendered at the start of the bar.
     * @default a built-in `Logo` reading "Giselle"
     */
    logo?: ReactNode$1;
    /**
     * Ordered nav links — rendered inline on the desktop presentation and
     * inside the mobile drawer on the mobile presentation. An empty list
     * renders no links, no hamburger and no drawer: only the logo and the
     * right-hand controls (`actions`, the theme control, sign-in).
     * @default a small built-in sample set
     */
    navItems?: PublicNavItem[];
    /**
     * Current color-scheme mode for the settings/theme control.
     * Uncontrolled by default: when omitted, `PublicNav` reads and drives MUI's
     * own `useColorScheme` directly, so it works with zero extra wiring inside
     * any app already wrapped in a CSS-vars-enabled `ThemeProvider`
     * (e.g. `GiselleThemeProvider`).
     */
    colorMode?: 'light' | 'dark';
    /**
     * Called with the next mode whenever the theme control is activated.
     * Required to actually change the mode when `colorMode` is controlled —
     * `PublicNav` never assumes how a controlling parent stores the mode.
     */
    onColorModeChange?: (nextMode: 'light' | 'dark') => void;
    /**
     * Sign-in affordance label.
     * @default 'Sign in'
     */
    signInLabel?: string;
    /**
     * Called when the sign-in affordance is activated.
     * `PublicNav` never imports auth or routing — the caller owns what
     * "sign in" does.
     */
    onSignInClick?: () => void;
    /** Href for the sign-in affordance — renders it as a link when provided. */
    signInHref?: string;
    /**
     * Shows the theme control. Turn it off when the theme is changed somewhere else (a settings drawer, say).
     * @default true
     */
    showThemeToggle?: boolean;
    /**
     * Shows the sign-in affordance. Turn it off for a site with nothing to sign in to.
     * @default true
     */
    showSignIn?: boolean;
    /**
     * Extra header controls (e.g. a settings button), shown on the right before
     * the theme control, on every screen size.
     */
    actions?: ReactNode$1;
    /**
     * The MUI breakpoint at which the desktop presentation (inline nav links,
     * no hamburger) takes over from the mobile presentation (hamburger +
     * drawer).
     * @default 'md'
     */
    navBreakpoint?: Breakpoint;
}

/**
 * `PublicNav` — a public marketing-site header/nav: logo, nav links, a
 * settings/theme control, and a sign-in affordance, with structurally
 * distinct desktop and mobile presentations.
 *
 * ## Desktop (at and above `navBreakpoint`, default `'md'`)
 * Logo on the left, inline nav links, theme control, and sign-in affordance
 * on the right — no hamburger trigger.
 *
 * ## Mobile (below `navBreakpoint`)
 * Logo plus a hamburger trigger on the left, which opens a `Drawer`
 * containing the logo and a vertically-stacked nav-links list. The theme
 * control and sign-in affordance stay visible on the bar itself at every
 * width — they never move into the drawer.
 *
 * Both presentations are always mounted; MUI breakpoint `sx` toggles which
 * one is visible, matching the pattern MUI's own responsive nav examples use
 * (render both, hide one via CSS) rather than branching in JS on a media
 * query hook.
 *
 * ## Theme control
 * `colorMode`/`onColorModeChange` make the theme control controlled. Left
 * uncontrolled, `PublicNav` reads and drives MUI's own `useColorScheme`
 * directly — no extra wiring needed inside an app already wrapped in a
 * CSS-vars-enabled `ThemeProvider` (e.g. `GiselleThemeProvider`).
 *
 * ## Sign-in
 * `PublicNav` never imports auth or routing. `onSignInClick`/`signInHref`
 * are plain callbacks/hrefs — the caller owns what "sign in" actually does.
 *
 * ## Scroll surface
 * The bar is fully transparent at rest (`color="transparent"`, no
 * background) so it can sit over a hero without its own visible chrome.
 * Once the page scrolls past the top (via MUI's own `useScrollTrigger`, no
 * custom scroll listener), it gains a translucent, blurred background and a
 * real drop shadow (the theme's own `z8` token, see `scrolledShadowSx` in
 * `public-nav.styles.ts` — applied via `sx` since MUI's own `elevation` prop
 * can't drive this here: a global `MuiAppBar` theme override unconditionally
 * strips `boxShadow` from every `AppBar`'s `elevation`-driven style, but
 * `sx` isn't affected by that override). The resting hairline border fades
 * out as this shadow fades in, so exactly one elevation cue is visible at a
 * time. Pass an explicit `elevation` prop to control `AppBar`'s own
 * elevation semantics independently (z-index stacking, the underlying
 * `Paper` class) — it no longer drives the visible shadow itself, but stays
 * available for consumers already relying on it. The background/shadow
 * swap isn't independently overridable (it exists only to keep the
 * transparent-at-rest bar legible once content scrolls behind it).
 *
 * @example Zero config
 * ```tsx
 * <PublicNav />
 * ```
 *
 * @example Custom links and a routed sign-in page
 * ```tsx
 * <PublicNav
 *   navItems={[{ label: 'Work', href: '/work' }, { label: 'Blog', href: '/blog' }]}
 *   signInHref="/login"
 * />
 * ```
 *
 * **Quality status (17 Sep 2026):** DoD 25/27 · Best practices not re-audited — SonarQube not verified · `yalc push` validation not run (no consuming app available in this environment)
 */
declare const PublicNav: React__default.ForwardRefExoticComponent<Omit<PublicNavProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/**
 * Theme-derived inputs handed to a `BrandLogo` consumer's `children` render
 * function. Resolved from the active Giselle MUI theme — themed by default,
 * overridable by the consuming app the same way any other theme token is
 * (via the theme passed into `GiselleThemeProvider`), with no separate
 * override API of its own.
 */
interface BrandLogoThemeInputs {
    /** The theme's resolved primary palette shades. */
    colors: {
        light: string;
        main: string;
        dark: string;
    };
    /**
     * Returns a DOM id for the given gradient name, unique to this `BrandLogo`
     * instance. Use it for every SVG `<linearGradient id>` your artwork
     * defines, so multiple `BrandLogo` instances rendered on one page never
     * collide over shared gradient ids.
     */
    getGradientId: (name: string) => string;
}
interface BrandLogoProps extends Omit<LinkProps, 'children'> {
    /**
     * Renders the brand mark's own SVG artwork (the full `<svg>...</svg>`,
     * including its own `viewBox`). The mark's geometry is the consuming
     * app's concern, not this library's — `BrandLogo` only resolves themed
     * colors and generates collision-safe gradient ids for it to use.
     */
    children: (inputs: BrandLogoThemeInputs) => React.ReactNode;
    /**
     * Disables pointer events on the root link.
     * @default false
     */
    disabled?: boolean;
}

/**
 * `BrandLogo` — a themed link shell for a brand mark, colored entirely
 * from theme palette tokens.
 *
 * `BrandLogo` owns no artwork of its own. The mark's actual SVG geometry is
 * the consuming app's concern — `BrandLogo` only resolves themed colors
 * (Giselle-themed by default, overridable by the consumer like any other
 * theme token, with no separate override API) and generates collision-safe
 * gradient ids, handing both to `children` to render the artwork with.
 *
 * `BrandLogo` never imports a routing library — it renders a plain MUI
 * `Link` with an `href` prop, matching this library's standing rule that
 * components stay routing-agnostic.
 *
 * @example
 * ```tsx
 * <BrandLogo href="/">
 *   {({ colors, getGradientId }) => (
 *     <svg viewBox="0 0 100 100" width="100%" height="100%">
 *       <defs>
 *         <linearGradient id={getGradientId('mark')} x1="0" y1="0" x2="1" y2="1">
 *           <stop stopColor={colors.dark} />
 *           <stop offset="1" stopColor={colors.light} />
 *         </linearGradient>
 *       </defs>
 *       <path d="..." fill={`url(#${getGradientId('mark')})`} />
 *     </svg>
 *   )}
 * </BrandLogo>
 * ```
 *
 * **Quality status (18 Sep 2026):** DoD 20/27 · Best practices not audited
 */
declare const BrandLogo: React__default.ForwardRefExoticComponent<Omit<BrandLogoProps, "ref"> & React__default.RefAttributes<HTMLAnchorElement>>;

/**
 * The Alex Rebula brand mark, for a consumer that wants this mark rather than
 * its own, such as `PublicNav`'s `Logo`. It lives outside `BrandLogo`, which
 * owns no artwork, so no consumer gets this mark by default.
 */
declare function AlexRebulaBrandMark({ colors, getGradientId }: BrandLogoThemeInputs): React$1.JSX.Element;

/** One text link rendered inside a {@link PublicFooterLinkGroup}. */
interface PublicFooterLink {
    /** Link label. */
    name: string;
    /** Link destination. */
    href: string;
}
/** One headline + link-list column rendered in `PublicFooter`'s link-groups row. */
interface PublicFooterLinkGroup {
    /** Column headline, e.g. "Company" or "Legal". */
    headline: string;
    /** Ordered links rendered under the headline. */
    links: PublicFooterLink[];
}
/** One icon-only social link rendered in `PublicFooter`'s social row. */
interface PublicFooterSocialLink {
    /** Accessible label and tooltip text, e.g. "Twitter" or "LinkedIn". */
    label: string;
    /** Profile/page URL. */
    href: string;
    /** Icon rendered inside the button — use `<GiselleIcon ... />` to fill it. */
    icon: ReactNode$1;
}
/**
 * Props for {@link PublicFooter}.
 *
 * A Tier 3 composition component (per `docs/components/api-design-rules.md`): the
 * link-group and social-link arrays are the real API surface, not a specific MUI
 * base — `PublicFooter` extends `Omit<BoxProps, 'children'>` only for pass-through
 * root-element props (`sx`, `component`, etc.), since it owns `children` internally.
 */
interface PublicFooterProps extends Omit<BoxProps, 'children'> {
    /**
     * Logo/brand element rendered above the bio text.
     * @default a built-in wordmark link reading "Giselle"
     */
    logo?: ReactNode$1;
    /**
     * Short bio/tagline paragraph rendered under the logo.
     * @default a built-in sample tagline
     */
    bio?: ReactNode$1;
    /**
     * Icon-only social links rendered under the bio.
     * @default a built-in sample set (Twitter, Facebook, Instagram, LinkedIn)
     */
    socialLinks?: PublicFooterSocialLink[];
    /**
     * Headline + link-list columns rendered alongside the bio/social column.
     * @default a built-in sample set (site nav, legal, contact)
     */
    linkGroups?: PublicFooterLinkGroup[];
    /**
     * Name shown in the copyright line. The year is always computed at render
     * time — never hardcoded.
     * @default 'Your name'
     */
    copyrightHolder?: string;
    /**
     * The MUI breakpoint at which the layout switches from a single centered
     * stacked column to a two-part row (bio/socials on the left, link-group
     * columns on the right).
     * @default 'md'
     */
    layoutQuery?: Breakpoint;
}

/**
 * `PublicFooter` — the standard site-wide footer for a public marketing site:
 * a logo, a short bio/tagline, a row of social icon buttons, multiple columns
 * of headline + link groups, and a copyright line with a dynamically computed
 * year.
 *
 * A Tier 3 composition component (per `docs/components/api-design-rules.md`):
 * `socialLinks` and `linkGroups` are data arrays, so the component is a thin
 * shell rendering them rather than a wrapper around one specific MUI base.
 *
 * ## Layout
 * Below `layoutQuery` (default `md`), the bio/socials block and the link-group
 * columns stack into one centered column. At and above it, they split into a
 * two-part row — bio/socials on the left, link-group columns on the right —
 * matching the structurally distinct desktop/mobile split `PublicNav` uses for
 * the header.
 *
 * ## Social icons
 * Reuses the existing `IconActionBar` primitive (icon + tooltip + optional
 * link) instead of a second icon-row component — the same reuse pattern
 * `ThemeToggleButton` follows for `ToggleIconButton` in `PublicNav`.
 *
 * ## Copyright year
 * Always computed via `new Date().getFullYear()` at render time — never a
 * hardcoded year.
 *
 * @example Zero config
 * ```tsx
 * <PublicFooter />
 * ```
 *
 * @example Custom brand and link groups
 * ```tsx
 * <PublicFooter
 *   logo={<Typography sx={{ fontWeight: 800 }}>Acme Co.</Typography>}
 *   copyrightHolder="Acme Co."
 *   linkGroups={[
 *     { headline: 'Product', links: [{ name: 'Pricing', href: '/pricing' }] },
 *   ]}
 * />
 * ```
 *
 * **Quality status (17 Sep 2026):** DoD 24/27 · Best practices not re-audited — SonarQube not verified · `yalc push` validation not run (no consuming app available in this environment)
 */
declare const PublicFooter: React__default.ForwardRefExoticComponent<Omit<PublicFooterProps, "ref"> & React__default.RefAttributes<HTMLElement>>;

/**
 * Props for the {@link BackToTopButton} component.
 *
 * Extends MUI `FabProps` — `color`, `size`, `disabled`, `sx`, and all other
 * `Fab` props are forwarded to the root element unchanged. `children` and
 * `onClick` are omitted because `BackToTopButton` owns them internally: it
 * always renders `icon` and always scrolls to the top on click.
 */
type BackToTopButtonProps = Omit<FabProps, 'children' | 'onClick'> & {
    /**
     * Scroll distance in px past which the button becomes visible.
     * @default 240
     */
    scrollThreshold?: number;
    /**
     * Icon rendered inside the button.
     * @default a built-in up-arrow icon
     */
    icon?: ReactNode$1;
};

/**
 * `BackToTopButton` — a floating button that appears once the page has been
 * scrolled past `scrollThreshold` and smooth-scrolls back to the top on click.
 *
 * Owns its own scroll tracking via {@link useScrollVisibility} — drop it in
 * with no props and it works. No framer-motion dependency: the show/hide
 * transition is a plain CSS `transform` transition, not a spring animation,
 * so this component ships in the main bundle rather than the `/motion`
 * subpath.
 *
 * @example
 * ```tsx
 * <BackToTopButton />
 *
 * // Custom icon and a lower reveal threshold
 * <BackToTopButton icon={<ArrowUpwardIcon />} scrollThreshold={120} />
 * ```
 *
 * **Quality status (13 Sep 2026):** DoD 26/27 · Best practices not audited — `yalc` validation not run
 */
declare const BackToTopButton: React__default.ForwardRefExoticComponent<Omit<BackToTopButtonProps, "ref"> & React__default.RefAttributes<HTMLButtonElement>>;

/** Button size (width and height), in px. */
declare const BACK_TO_TOP_BUTTON_SIZE = 48;
/** WCAG 2.2 AA minimum touch target size, in px. */
declare const BACK_TO_TOP_BUTTON_WCAG_MIN_SIZE = 24;
/** Default scroll distance in px past which the button becomes visible. */
declare const BACK_TO_TOP_BUTTON_DEFAULT_SCROLL_THRESHOLD = 240;

/** One step of a `GiselleStepper`. */
interface GiselleStepperItem {
    /** Stable key for the step. */
    id: string;
    /** The step's title. */
    title: ReactNode$1;
    /** Shown in the circle. The large icon circle needs one on every step; otherwise every circle shows its number. */
    icon?: ReactNode$1;
    /** Shown under the title while the step is open. Vertical steppers only. */
    content?: ReactNode$1;
    /** Marks the step as reached. */
    completed?: boolean;
    /**
     * Makes the step's circle tick it: a press on the circle calls this with the new state (the opposite of `completed`). The
     * circle is a button of its own beside the step's, so the step still opens on a click of its title. Vertical steppers with step
     * buttons only; left out, the circle is only a mark.
     */
    onToggleCompleted?: (completed: boolean) => void;
    /** The accessible name of the circle's tick, from the step's state ("Mark Prepare as done"). Needed with `onToggleCompleted`. */
    toggleLabel?: string;
    /** Disables the step's button. */
    disabled?: boolean;
    /** A caption under the title. */
    optional?: ReactNode$1;
    /** Extra props for the step's MUI `Step`. */
    stepProps?: Omit<StepProps, 'children' | 'index' | 'last' | 'active' | 'completed' | 'disabled'>;
    /** Extra props for the step's button, for example an `aria-controls` naming a panel elsewhere. */
    buttonProps?: Omit<StepButtonProps, 'children' | 'icon' | 'optional' | 'ref'>;
}
/** Props for `GiselleStepper`. Every MUI `Stepper` prop passes through, except `children` and `activeStep`. */
interface GiselleStepperProps extends Omit<StepperProps, 'children' | 'activeStep'> {
    /** The steps, in order. */
    items: readonly GiselleStepperItem[];
    /**
     * A completed step's circle is a green check, not the tint an open one has. Small (numbered) circles only.
     * @default false
     */
    completedCheck?: boolean;
    /** The open step. Given, the stepper is controlled; left out, it keeps the step itself. */
    activeIndex?: number;
    /** Called with the step a title, Back or Next picks. A horizontal stepper has step buttons only when this is given. */
    onActiveIndexChange?: (index: number) => void;
    /**
     * Back and Next under the open step's content.
     * @default false
     */
    showActions?: boolean;
    /**
     * Keeps a clicked title where it is on screen when the step above it closes.
     * @default false
     */
    anchorClickedStep?: boolean;
    /**
     * Text of the Back button.
     * @default 'Back'
     */
    backLabel?: string;
    /**
     * Text of the Next button.
     * @default 'Next'
     */
    nextLabel?: string;
    /**
     * Light-on-dark colours for a dark background.
     * @default false
     */
    inverted?: boolean;
}

/**
 * MUI's `Stepper` with this library's one look for every stepper; every MUI `Stepper` prop passes through.
 * See the README for the behaviour.
 *
 * **Quality status (21 Oct 2026):** DoD 25/27 · Best practices not audited
 */
declare const GiselleStepper: React__default.ForwardRefExoticComponent<Omit<GiselleStepperProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/** Props for `GiselleStepperActions`. Every `div` attribute passes through to the row. */
interface GiselleStepperActionsProps extends HTMLAttributes<HTMLDivElement> {
    /** The open step. A value outside the steps is held to the nearest end. */
    activeIndex: number;
    /** How many steps there are. */
    stepCount: number;
    /** Called with the step Back or Next picks. */
    onActiveIndexChange: (index: number) => void;
    /**
     * Text of the Back button.
     * @default 'Back'
     */
    backLabel?: string;
    /**
     * Text of the Next button.
     * @default 'Next'
     */
    nextLabel?: string;
    sx?: SxProps<Theme>;
}

/**
 * Back and Next buttons for a list of steps, with the same look and first/last rules wherever steps are used.
 *
 * **Quality status (21 Oct 2026):** DoD 25/27 · Best practices not audited
 */
declare const GiselleStepperActions: React__default.ForwardRefExoticComponent<GiselleStepperActionsProps & React__default.RefAttributes<HTMLDivElement>>;

/** Size scale for `TitledBlock` — controls spacing and title typography. */
type TitledBlockSize = 'small' | 'large';
/**
 * Props for `<TitledBlock>`.
 *
 * Not extending a single MUI component's props directly — `TitledBlock` composes
 * `Box` + `Typography` + `IconButton` internally, so `BoxProps` (its root element)
 * is extended only for style/passthrough props, with `title` and `children`
 * redeclared for this component's own contract.
 */
interface TitledBlockProps extends Omit<BoxProps, 'title' | 'children' | 'defaultValue'> {
    /** Block title, rendered above `children`. */
    title: ReactNode$1;
    /** Block content. */
    children: ReactNode$1;
    /** Controls spacing and title typography scale. @default 'small' */
    size?: TitledBlockSize;
    /**
     * Current value this block represents. Compared against `defaultValue`
     * (deep equality) to decide whether the reset action renders.
     */
    value?: unknown;
    /** Default value `value` is compared against. */
    defaultValue?: unknown;
    /**
     * Reset handler. The reset action only renders when this is provided
     * **and** `value` differs from `defaultValue` — matching the reference's
     * `canReset` behaviour.
     */
    onReset?: () => void;
    /** Icon slot for the reset action. @default a built-in "restart" icon */
    resetIcon?: ReactNode$1;
    /** Accessible label for the reset action button. @default 'Reset' */
    resetLabel?: string;
    /** MUI sx prop: forwarded to the root element. */
    sx?: SxProps<Theme>;
}

/**
 * `TitledBlock` — a titled group of related content, in a small/large size
 * scale, with an optional "reset to default" action.
 *
 * The reset action only renders when both `onReset` is provided **and**
 * `value` differs from `defaultValue` (deep comparison via `isDeepEqual`) —
 * matching the reference app's `canReset` behaviour. `value`/`defaultValue`
 * are plain data: `TitledBlock` does not depend on any particular state
 * source (it composes with `GiselleSettingsProvider`'s `state`/`defaultSettings`,
 * but works with any "current vs. default" value pair).
 *
 * @example
 * ```tsx
 * <TitledBlock
 *   title="Font size"
 *   size="small"
 *   value={fontSize}
 *   defaultValue={defaultFontSize}
 *   onReset={() => setFontSize(defaultFontSize)}
 * >
 *   <Slider value={fontSize} onChange={(_, v) => setFontSize(v as number)} />
 * </TitledBlock>
 * ```
 *
 * **Quality status (18 Sep 2026):** DoD 26/27 · Best practices not re-audited
 */
declare const TitledBlock: React__default.ForwardRefExoticComponent<Omit<TitledBlockProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/** Palette color keys accepted by AnimatedGradientText. */
type PaletteColorKey = 'primary' | 'secondary' | 'info' | 'success' | 'warning' | 'error';
interface AnimatedGradientTextProps extends Omit<BoxProps, 'color'> {
    /**
     * The palette colour the gradient runs through, in its own shades only (its dark to its light and back), from the
     * theme. @default 'primary'
     */
    color?: PaletteColorKey;
    /**
     * Animation cycle duration in seconds. Must be positive.
     * @default 3
     */
    duration?: number;
}

/**
 * Text with a gradient that keeps moving, made from shades of one palette colour. It uses a CSS
 * animation, so it follows the theme and colour scheme with no JavaScript loop.
 *
 * @example
 * ```tsx
 * <AnimatedGradientText color="primary">Open Source</AnimatedGradientText>
 * ```
 */
declare function AnimatedGradientText({ color, duration, component, sx, ...boxProps }: AnimatedGradientTextProps): React$1.JSX.Element;

/** One icon + label pair in a TechIconStrip. */
interface TechIconItem {
    /** Icon node — any `ReactNode` (GiselleIcon, SVG, `<img>`, etc.). */
    icon: ReactNode$1;
    /**
     * Display label shown below the icon.
     * Must be unique within the `items` array — used as the React list key.
     */
    label: string;
}
interface TechIconStripProps extends Omit<BoxProps, 'children' | 'title'> {
    /** Array of icon + label pairs to display. */
    items: TechIconItem[];
    /** Optional section heading rendered above the strip as `overline` text. */
    heading?: string;
    /**
     * When `true`, items wrap around the horizontal centre rather than
     * left-aligning to the container edge.
     * @default false
     */
    centeredWrap?: boolean;
}

/**
 * Horizontal strip of icon + label pairs.
 *
 * Use for "Technologies used", "Built with", or any icon-labelled collection.
 * The strip wraps automatically when the container is too narrow.
 *
 * A thin preset over the shared `IconStrip` base (`material/data-display/icon/icon-strip`) — this component owns no icon size or color of its own. Both come
 * entirely from whatever `ReactNode` each item's `icon` is, e.g.
 * `<GiselleIcon icon="..." width={32} />`. Previously this component forced every
 * icon to 32px via CSS regardless of what the consumer passed — that enforcement
 * is gone; pass the size you actually want per icon.
 *
 * @example
 * ```tsx
 * <TechIconStrip
 *   heading="Technologies"
 *   items={[
 *     { icon: <GiselleIcon icon="solar:code-bold" width={32} />, label: 'TypeScript' },
 *     { icon: <GiselleIcon icon="solar:database-bold" width={32} />, label: 'PostgreSQL' },
 *   ]}
 * />
 * ```
 *
 * **Quality status (18 Sep 2026):** DoD 22/27 · Best practices not re-audited
 */
declare function TechIconStrip({ items, heading, centeredWrap, sx, ...other }: TechIconStripProps): React$1.JSX.Element;

/** One client/partner logo in a ClientLogoStrip. */
interface ClientLogoStripItem {
    /** Logo image source. */
    src: string;
    /** Alt text — should identify the client/partner by name. */
    alt: string;
}
interface ClientLogoStripProps extends Omit<BoxProps, 'children'> {
    /** Array of client/partner logos to display. */
    logos: ClientLogoStripItem[];
    /**
     * MUI `sx` applied to the flex row that actually holds the logos — use this
     * for alignment/spacing that must reach the row itself (e.g. `justifyContent`,
     * `mt`). The component's own `sx` prop applies to the outer wrapper instead.
     */
    listSx?: BoxProps['sx'];
}

/**
 * `ClientLogoStrip` — a row of client/partner brand logos, each forced to a
 * flat white silhouette (`brightness(0) invert(1)`) so any source logo
 * colors read cleanly over a dark background. Matches the reference app's
 * own `ClientLogoStrip` (`icon-strip/client-logo-strip.tsx`) pixel-for-pixel:
 * 20px logo height, 12px gap, same filter.
 *
 * A thin preset over the shared `IconStrip` base (`material/data-display/icon/icon-strip`) — this component's own concern is exactly the logo image styling
 * (`clientLogoStripImageSx`); layout (flex row, wrap, gap) is `IconStrip`'s.
 *
 * @example
 * ```tsx
 * <ClientLogoStrip
 *   logos={[
 *     { src: '/logos/acme.svg', alt: 'Acme logo' },
 *     { src: '/logos/globex.svg', alt: 'Globex logo' },
 *   ]}
 * />
 * ```
 *
 * **Quality status (17 Sep 2026):** DoD 22/27 · Best practices not re-audited
 */
declare function ClientLogoStrip({ logos, sx, listSx, ...other }: ClientLogoStripProps): React$1.JSX.Element;

/** One item in an `IconStrip`. */
interface IconStripItem {
    /** Unique key for this item within the strip. */
    key: string;
    /**
     * The icon or logo to render — fully caller-composed (e.g.
     * `<GiselleIcon icon="solar:code-bold" width={32} sx={{ color: 'primary.main' }} />`
     * or `<Box component="img" src="/logo.svg" sx={{ height: 20 }} />`). `IconStrip`
     * applies no size or color of its own — both come entirely from whatever the
     * caller passes here.
     */
    icon: ReactNode$1;
    /**
     * Optional caption rendered below the icon. When present, `icon` is wrapped in
     * an `aria-hidden` slot (the label carries the accessible meaning). When
     * omitted, `icon` renders directly with no wrapper — it must then carry its
     * own accessible name (e.g. an `<img alt="...">`, or an icon with its own
     * `aria-label`).
     */
    label?: ReactNode$1;
    /**
     * Optional tooltip shown on hover/focus, wrapping whichever content this item
     * renders (a bare icon, or an icon + `label` pair). Independent of `label` —
     * an item can have a visible `label`, a hover-only `tooltip`, both, or neither.
     */
    tooltip?: ReactNode$1;
}
interface IconStripProps extends Omit<BoxProps, 'children' | 'title'> {
    /** Items to render — icon + label pairs, or bare icons/logos. */
    items: IconStripItem[];
    /** Optional overline heading rendered above the strip. */
    heading?: ReactNode$1;
    /**
     * When `true`, items wrap around the horizontal centre rather than
     * left-aligning to the container edge.
     * @default false
     */
    centeredWrap?: boolean;
    /**
     * Gap (theme spacing units) between items.
     * @default 3
     */
    gap?: number;
    /**
     * MUI `sx` applied to the flex row that actually holds the items. Use this
     * for alignment/spacing that must reach the row itself (e.g. `justifyContent`,
     * `mt`) — the strip's own `sx` prop (via `BoxProps`) applies to the outer
     * wrapper instead, which also contains `heading` when set.
     */
    listSx?: BoxProps['sx'];
    /** MUI sx merged after the heading's own styles (spacing, colour, type), for one use. */
    headingSx?: BoxProps['sx'];
}

/**
 * `IconStrip` — generic base for every icon/logo row in this library
 * (`TechIconStrip`, `ClientLogoStrip`, `PlatformIconStrip`, and any future
 * preset): an optional overline heading, a wrapping flex row of items, and
 * one consistent item shape (`{ icon, label?, tooltip? }`).
 *
 * Deliberately owns **no** icon size or color. `icon` is a fully
 * caller-composed `ReactNode` — a `GiselleIcon` with its own `width`/`sx`, a
 * `Box component="img"` with its own `sx`, anything. This strip only lays
 * items out; each named preset supplies its own default sizing/coloring by
 * constructing that `ReactNode` itself rather than asking this component to
 * enforce it.
 *
 * `label` and `tooltip` are independent: an item can have a visible caption,
 * a hover-only tooltip, both, or neither.
 *
 * @example
 * ```tsx
 * <IconStrip
 *   heading="Technologies"
 *   items={[
 *     { key: 'ts', icon: <GiselleIcon icon="logos:typescript-icon" width={32} />, label: 'TypeScript' },
 *     { key: 'logo', icon: <Box component="img" src="/logo.svg" alt="Acme" sx={{ height: 20 }} /> },
 *     { key: 'react', icon: <GiselleIcon icon="logos:react" width={24} />, tooltip: 'React' },
 *   ]}
 * />
 * ```
 *
 * **Quality status (17 Sep 2026):** DoD 21/27 · Best practices not re-audited
 */
declare function IconStrip({ items, heading, centeredWrap, gap, sx, listSx, headingSx, ...other }: IconStripProps): React__default.JSX.Element;

/** One item in a `PlatformIconStrip` — a bare icon, optionally tooltipped. */
interface PlatformIconStripItem {
    /** Unique key for this item within the strip. */
    key: string;
    /**
     * The icon to render — fully caller-composed (e.g.
     * `<GiselleIcon icon="logos:react" width={24} />`). No size or color is
     * applied by this component; the `icon` node governs both.
     */
    icon: ReactNode$1;
    /**
     * Hover/focus tooltip naming this icon. Since items render with no visible
     * caption, either this or the `icon` node's own accessible name (e.g. an
     * `aria-label`) should identify it.
     */
    tooltip?: ReactNode$1;
}
interface PlatformIconStripProps extends Omit<BoxProps, 'children' | 'title'> {
    /** Icons to display — bare, tooltip-identified, no visible per-item caption. */
    items: PlatformIconStripItem[];
    /** Optional overline heading rendered above the strip. */
    title?: ReactNode$1;
    /**
     * When `true`, items wrap around the horizontal centre rather than
     * left-aligning to the container edge.
     * @default false
     */
    centeredWrap?: boolean;
    /** MUI sx merged after the title heading's own styles, passed to `IconStrip`'s `headingSx`. */
    headingSx?: BoxProps['sx'];
}

/**
 * `PlatformIconStrip` — a row of bare, tooltip-identified icons (technologies,
 * platforms, tools) with no visible per-item caption — matching the reference
 * app's own compact "tools I use" treatment, distinct from `TechIconStrip`'s
 * icon-plus-visible-caption pattern.
 *
 * A thin preset over the shared `IconStrip` base (`material/data-display/icon/icon-strip`) — this component owns no icon size or color; both come entirely
 * from whatever `ReactNode` each item's `icon` is.
 *
 * @example
 * ```tsx
 * <PlatformIconStrip
 *   title="Tools I Use"
 *   centeredWrap
 *   items={[
 *     { key: 'react', icon: <GiselleIcon icon="logos:react" width={24} />, tooltip: 'React' },
 *     { key: 'ts', icon: <GiselleIcon icon="logos:typescript-icon" width={24} />, tooltip: 'TypeScript' },
 *   ]}
 * />
 * ```
 *
 * **Quality status (18 Sep 2026):** DoD 20/27 · Best practices not audited
 */
declare function PlatformIconStrip({ items, title, centeredWrap, headingSx, sx, ...other }: PlatformIconStripProps): React$1.JSX.Element;

/** One selectable option — the visible `label` can differ from the stored `value`. */
type RHFSelectOption = {
    label: string;
    value: string | number;
};
/**
 * Props for `<RHFSelect>` — a controlled MUI `Select` wired to a
 * react-hook-form field via `useController`. See README.md
 * for the design rationale.
 *
 * Extends `SelectProps` (minus `name`/`value`/`onChange`/`onBlur`/`error`
 * — all owned by the react-hook-form field, not
 * settable by the caller) so the rest of MUI `Select`'s public API
 * (`multiple`, `size`, `variant`, `disabled`, ...) passes straight through
 * via `{...other}`.
 */
interface RHFSelectProps extends Omit<SelectProps, 'name' | 'value' | 'onChange' | 'onBlur' | 'error' | 'children' | 'multiple'> {
    /** react-hook-form field name — must match a key registered in the form's schema/defaults. */
    name: string;
    /** The options rendered as `MenuItem`s, in order. */
    options: RHFSelectOption[];
    label?: ReactNode$1;
    helperText?: ReactNode$1;
    /** Called after an option is picked and the form's value has been set. */
    onValueChange?: () => void;
}

/**
 * A `Select` bound to a react-hook-form field. Render it inside a `<Form>`.
 *
 * @example
 * <RHFSelect name="country" label="Country" options={options} />
 */
declare const RHFSelect: React__default.ForwardRefExoticComponent<Omit<RHFSelectProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/**
 * Props for `<RHFPhoneInput>` — an international phone-number `TextField`
 * wired to a react-hook-form field via `useController`. See
 * README.md for the design rationale.
 *
 * Extends `TextFieldProps` (minus `name`/`value`/`onChange`/`onBlur`/`error`/
 * `type`/`select` — all owned by the field and the phone
 * widget itself, not settable by the caller) so the rest of MUI `TextField`'s
 * public API (`size`, `variant`, `margin`, `disabled`, ...) passes straight
 * through to the rendered input.
 */
interface RHFPhoneInputProps extends Omit<TextFieldProps, 'name' | 'value' | 'onChange' | 'onBlur' | 'error' | 'type' | 'select'> {
    /** react-hook-form field name — must match a key registered in the form's schema/defaults. */
    name: string;
    label?: ReactNode$1;
    helperText?: ReactNode$1;
    /**
     * ISO 3166-1 alpha-2 code (e.g. `'US'`) the country dropdown starts on
     * when the field has no value yet. Passed straight through to
     * `react-phone-number-input`.
     */
    defaultCountry?: Country$1;
    /**
     * When `true` (the default), numbers are formatted/stored in E.164
     * international form (`+1 213 373 4253`) regardless of the selected
     * country. Set `false` to store/format in the selected country's national
     * form instead.
     */
    international?: boolean;
}

/**
 * RHFPhoneInput — an international phone-number input controlled by a
 * react-hook-form field via `Controller`/`useFormContext`. Must be rendered
 * inside a `<Form>` (or any other react-hook-form `FormProvider`) so
 * `useFormContext()` can find the form's `control`.
 *
 * Wraps `react-phone-number-input`'s `PhoneInput`, pointing its
 * `inputComponent` at a MUI `TextField` (so the field itself matches every
 * other input in this library) and its `flagComponent` at this library's
 * own `GiselleIcon` (so country flags reuse the existing `@iconify/react`
 * wiring — see `CountryFlag` above — instead of a second flag-image
 * dependency). Built fresh against `react-hook-form`'s own `Controller` API
 * and `react-phone-number-input`'s own docs — not ported from any vendor
 * source.
 *
 * The stored/validated value is always a single E.164-ish string (e.g.
 * `"+12133734253"`), the same shape `react-phone-number-input` itself
 * produces — validate it with its own `isValidPhoneNumber`/
 * `isPossiblePhoneNumber` helpers in the form's schema.
 *
 * @example
 * <RHFPhoneInput name="phone" label="Phone number" defaultCountry="US" />
 *
 * **Quality status (17 Sep 2026):** DoD 18/27 · Best practices not re-audited
 */
declare const RHFPhoneInput: React__default.ForwardRefExoticComponent<Omit<RHFPhoneInputProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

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

/** The words of the pair, from the form's `submitLabel` and `cancelLabel`. */
interface SingleEditLabels {
    save: string;
    cancel: string;
}

/** Uploads one file and answers with the address it can be found at. A rejection is the failure; its message is shown. */
type UploadCallback = (file: File) => Promise<string>;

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
/** Props for `AssetPicker`. Native attributes, `sx` and `ref` go to its root `<div>`. */
interface AssetPickerProps extends Omit<BoxProps, 'children' | 'ref' | 'onChange' | 'defaultValue'>, AssetPickerSource {
    /** The stored value: an asset id, an old path string, or empty. */
    value: string;
    /** Called with the new value (an asset id, or `''` when removed) and the picked asset. */
    onChange: (value: string, asset?: AssetOption) => void;
    label?: ReactNode$1;
    helperText?: ReactNode$1;
    /** Shows `helperText` as an error. */
    error?: boolean;
    /** Offers a Remove button while a picture is set. */
    clearable?: boolean;
    /**
     * `'side'`: the picture beside the buttons. `'stacked'`: the library button and the drop zone on top, the picture under
     * them at its own ratio and as wide as it can be (a cover, a banner). The picture is never cropped in either.
     * @default 'side'
     */
    layout?: 'side' | 'stacked';
    /** Shows the picture only, with no buttons. */
    readOnly?: boolean;
    disabled?: boolean;
}

/** How exact a single date is. `about` is a year written with a tilde (~1992): the year, not exactly. */
type TimelineDatePrecision = 'year' | 'about' | 'month' | 'day';
/** One date: a year, and, by its precision, a month (1 to 12) and a day. */
interface TimelineDatePoint {
    precision: TimelineDatePrecision;
    year: number;
    /** 1 to 12; set for `month` and `day`. */
    month?: number;
    /** Set for `day`. */
    day?: number;
}
/** One end of a range: a year, a month or a day (never `about`). */
type TimelineDateRangeEnd = TimelineDatePoint & {
    precision: 'year' | 'month' | 'day';
};
/** What a timeline date text names: one date, or a range that ends on a date or runs until now. */
type TimelineDateValue = {
    kind: 'point';
    point: TimelineDatePoint;
} | {
    kind: 'range';
    from: TimelineDateRangeEnd;
    to: TimelineDateRangeEnd | 'present';
};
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
/** Props of `TimelineDateInput`, the controlled date input. It needs a `LocalizationProvider` (`AdapterDayjs`) above it. */
interface TimelineDateInputProps {
    /**
     * The date in its saved form (`1980-06-21`, `2016-09`, `~1992`, `2017-09/2024-02`, `2024-03/`), or a text saved before
     * that form existed ("21 Jun 1980", "Sep 2017 to Feb 2024"), which is read and left as it is until a date is picked.
     */
    value: string;
    /** Called with the date in its saved form (see `storeTimelineDate`), or with an empty text while it is not complete. */
    onChange: (text: string) => void;
    /**
     * The precisions offered, in any order (they are shown as year, about a year, month, day). A range's ends use the same
     * list, never `about`. Left out, every precision is offered.
     */
    precisions?: readonly TimelineDatePrecision[];
    /** `false` offers no Range, for a form that keeps a start and an end as two fields. @default true */
    allowRange?: boolean;
    label?: ReactNode$1;
    /**
     * A due date with an optional start date, as in a task panel: one date, and a button that adds a start date before it, saved
     * as a range (`2026-12-01/2026-12-20`). Range and Until now are not offered; the other precisions are. @default false
     */
    startDue?: boolean;
    /** Names the input for assistive technology when `label` is left out because the page already shows it. */
    accessibleName?: string;
    helperText?: ReactNode$1;
    error?: boolean;
    disabled?: boolean;
    onBlur?: () => void;
    /** Replaces any of the words (English by default). An empty `shownAs` leaves out the "Shown on the timeline as" line. */
    labels?: Partial<TimelineDateLabels>;
}
/** Props of `RHFTimelineDate`: the input bound to a react-hook-form field whose value is the date text. */
interface RHFTimelineDateProps extends Omit<TimelineDateInputProps, 'value' | 'onChange' | 'onBlur' | 'error'> {
    /** react-hook-form field name. */
    name: string;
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
/** What the single and the list picker share. */
interface ItemRefPickerBaseProps extends Omit<BoxProps, 'children' | 'ref' | 'onChange' | 'defaultValue'>, ItemRefSource {
    label?: ReactNode$1;
    helperText?: ReactNode$1;
    /** Shows `helperText` as an error. */
    error?: boolean;
    /** Shows the picked items with their links only. */
    readOnly?: boolean;
    disabled?: boolean;
    /** Read-only: shows an Edit button that calls this. */
    onEdit?: () => void;
}
/** Props for `ItemRefPicker`: one reference. */
interface ItemRefPickerProps extends ItemRefPickerBaseProps {
    /** The id of the picked item, or `null`. */
    value: string | null;
    onChange: (id: string | null, option?: ItemRefOption) => void;
    /** Offers a Remove button while an item is picked. */
    clearable?: boolean;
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
/**
 * Props for `<RHFIconPicker>`: an icon chosen from a searchable grid of the icons the page offers, bound to a
 * react-hook-form field. The field stores the icon's name, `set:name` (`solar:star-bold`).
 */
interface RHFIconPickerProps {
    /** react-hook-form field name. */
    name: string;
    /** Every icon the picker offers, by name (`solar:star-bold`). The page owns the list and the icon data that draws them. */
    iconNames: readonly string[];
    label?: ReactNode$1;
    helperText?: ReactNode$1;
    /** Offers a button that clears the field (an optional field). @default false */
    clearable?: boolean;
    disabled?: boolean;
    labels?: Partial<IconPickerLabels>;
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
/** The state of a step list's queued saves, as `DynamicForm` hands it to the list. */
interface DynamicFieldItemsSave {
    /** The rows whose save was sent (or waits to be) and is not confirmed yet. */
    saving: Array<string | number>;
    /** A save that failed or was refused: the rows it carried and the message. The saves after it wait. */
    error?: {
        items: Array<string | number>;
        message: string;
    };
    /** Sends the failed save again, then the ones waiting after it. */
    onRetry: () => void;
}
interface DynamicFieldProps {
    field: DynamicFieldConfig;
    /** Form-wide read-only default, set by `DynamicForm`; `field.readOnly` overrides it. */
    readOnly?: boolean;
    /**
     * Set by `DynamicForm` when it draws a `heading` field inside a `DetailsDrawer`: the large heading style, as an editor
     * and, when read-only, as an editable value without a visible label that takes the heading's type.
     */
    asHeading?: boolean;
    /**
     * Set by `DynamicForm` in the view mode of a form that starts in view: makes this field's value (and each step text of a
     * list) an editable target; activating it calls this with the field's name (and the step's position).
     */
    onEditRequest?: (target: {
        name: string;
        step?: number;
    }) => void;
    /**
     * Set by `DynamicForm` on the one field the user activated in view mode: that field (or, with `step`, that one step
     * text) is drawn as an editor while the rest of the form stays read-only. `onDone` is called when a step text
     * finishes (or Enter is pressed in a `heading` field, `'save'` only): `'save'` on Enter, Ctrl or Cmd with Enter, or blur; `'cancel'` on Escape. `refocus` is true when a key
     * ended it, so focus goes back to the field's view-mode value.
     */
    onItemsCommit?: (name: string, announcement: string, items?: Array<string | number>) => Promise<boolean>;
    /**
     * Set by `DynamicForm` on a step list in view mode: the rows whose queued save is not confirmed yet, a save that failed
     * or was refused (the queue waits), and the retry that resumes it.
     */
    itemsSave?: DynamicFieldItemsSave;
    singleEdit?: {
        /** @internal The name of the field being edited, when it is a field inside this one (a group's or a list row's); left out when it is this field. */
        name?: string;
        step?: number;
        onDone: (action: 'save' | 'cancel', refocus: boolean) => void;
        /** The words of the Save and Cancel buttons a step text shows beside it while it is edited (a step list only). */
        labels?: SingleEditLabels;
        /** Turns the step's buttons off while a save runs. */
        busy?: boolean;
    };
}

/**
 * DynamicField — dispatches one `DynamicFieldConfig` to the react-hook-form
 * -controlled input that renders it (`RHFTextField` for `'text'`/`'password'`/`'email'`,
 * `RHFSelect` for `'select'`, `RHFMultiSelect` for `'multiselect'`,
 * `RHFAutocomplete` for `'autocomplete'`, `RHFCountrySelect` for
 * `'country'`, `RHFNumberInput` for `'number'`, `RHFSlider` for `'slider'`,
 * `RHFCode` for `'code'`, `RHFRadioGroup` for `'radio'`, `RHFRating` for
 * `'rating'`, `RHFCheckbox`/`RHFSwitch` for `'checkbox'`/`'switch'`,
 * `RHFMultiCheckbox`/`RHFMultiSwitch` for `'multiCheckbox'`/`'multiSwitch'` (`ChecklistField` for a
 * `'multiCheckbox'` with `itemsEditable`),
 * `RHFUpload`/`RHFUploadBox`/`RHFUploadAvatar` for
 * `'upload'`/`'uploadBox'`/`'uploadAvatar'`, `RHFPhoneInput` for `'phone'`,
 * `RHFDatePicker`/`RHFTimePicker`/`RHFDateTimePicker` for `'date'`/`'time'`/
 * `'dateTime'`, `ChipsField` for `'chips'`), or to a shared
 * read-only display when `field.readOnly` (or the form-wide `readOnly`) or
 * `field.disabled` is set. Must be rendered inside a
 * `<Form>` (or any other react-hook-form `FormProvider`) **and**, when any
 * field renders one of the three date/time types, a `@mui/x-date-pickers`
 * `LocalizationProvider` — the same contract those components require
 * directly (see `../../input/rhf-date-picker/README.md`).
 *
 * `field.type` and `field.disabled` can change at runtime — the branch
 * below returns a different component type per case, and React already
 * unmounts/remounts cleanly whenever the element type at a given position
 * changes between renders, so switching either one never leaves stale
 * state (a half-registered `Controller`, a stray subscription) behind from
 * the previous case.
 *
 * The disabled/read-only behaviour is handled once, here, rather than
 * duplicated inside every individual field type — every
 * `DynamicFieldType` gets the exact same label-only display when
 * `disabled` is set, via `ReadOnlyFieldValue`.
 *
 * **Quality status (18 Sep 2026):** DoD 23/27 · Best practices not yet audited
 */
declare function DynamicField({ field: fieldProp, readOnly, asHeading, onEditRequest, singleEdit: singleEditProp, onItemsCommit, itemsSave, }: DynamicFieldProps): React$1.JSX.Element | null;
declare namespace DynamicField {
    var displayName: string;
}

/** What a page sets once for every dynamic form below it. A field that passes its own value always wins. */
type DynamicFormDefaultsValue = {
    /**
     * The editor every Markdown field writes in, for example the library's `MarkdownEditor` from
     * `@littlebranches/giselle-mui/lab`. Passed in rather than imported, because the form's own bundle must not need the
     * editor's optional libraries. Without it (and without the field's own `editor`) a Markdown field is a raw box.
     */
    markdownEditor?: MarkdownEditorComponent;
    /** Every icon the icon picker of every `type: 'icon'` field offers, by name (`solar:star-bold`). */
    iconNames?: readonly string[];
};
type DynamicFormDefaultsProps = DynamicFormDefaultsValue & {
    children: ReactNode$1;
};

/** The defaults set by the nearest `DynamicFormDefaults` above, or none. */
declare function useDynamicFormDefaults(): DynamicFormDefaultsValue;
/**
 * Set once per app, above its forms: gives every Markdown field its `markdownEditor` and every icon field its
 * `iconNames`, so no form has to pass them. A field can still pass its own, which wins. A provider nested inside another
 * overrides only what it sets. Without a provider, forms behave as before.
 *
 * @example
 * <DynamicFormDefaults markdownEditor={MarkdownEditor} iconNames={SOLAR_ICON_NAMES}>
 *   <App />
 * </DynamicFormDefaults>
 */
declare function DynamicFormDefaults({ markdownEditor, iconNames, children, }: DynamicFormDefaultsProps): React$1.JSX.Element;
declare namespace DynamicFormDefaults {
    var displayName: string;
}

type DistributiveOmit<T, K extends keyof T> = T extends unknown ? Omit<T, K> : never;
/**
 * Props for `<RHFMultiSelect>` — a controlled MUI `Select` (`multiple`)
 * wired to a react-hook-form field via `useController`. See
 * README.md for the design rationale.
 *
 * Reuses `RHFSelectOption` from the sibling `rhf-select/` folder rather than
 * duplicating the same `{ label; value }` shape.
 *
 * Extends `SelectProps` (minus `name`/`value`/`onChange`/`onBlur`/`error`/
 * `multiple` — all owned by this component or the react-hook-form
 * field, not settable by the caller) so the rest of MUI
 * `Select`'s public API (`size`, `variant`, `disabled`, ...) passes straight
 * through via `{...other}`.
 */
type RHFMultiSelectProps = DistributiveOmit<SelectProps<(string | number)[]>, 'name' | 'value' | 'onChange' | 'onBlur' | 'error' | 'children' | 'multiple'> & {
    /** react-hook-form field name — must match a key registered in the form's schema/defaults. */
    name: string;
    /** The options rendered as `MenuItem`s, in order. */
    options: RHFSelectOption[];
    label?: ReactNode$1;
    helperText?: ReactNode$1;
    /** The fewest options that can be on; checked by the form, so it does not block turning one off. UX only: the server must check too. */
    minItems?: number;
    /** The most options that can be on: once reached, the others lock and the reason is shown. UX only: the server must check too. */
    maxItems?: number;
    /** The words of the limit messages (`tooMany`); left out, English. */
    listLabels?: Partial<ListFieldLabels>;
};

/**
 * A multiple `Select` with a checkbox per option, whose form value is an array. Render it inside a
 * `<Form>`.
 *
 * @example
 * <RHFMultiSelect name="tags" label="Tags" options={options} />
 */
declare const RHFMultiSelect: React__default.ForwardRefExoticComponent<(Omit<Omit<_mui_material_Select.FilledSelectProps & _mui_material_Select.BaseSelectProps<(string | number)[]>, "error" | "value" | "multiple" | "children" | "onBlur" | "onChange" | "name"> & {
    name: string;
    options: RHFSelectOption[];
    label?: React__default.ReactNode;
    helperText?: React__default.ReactNode;
    minItems?: number;
    maxItems?: number;
    listLabels?: Partial<ListFieldLabels>;
}, "ref"> | Omit<Omit<_mui_material_Select.StandardSelectProps & _mui_material_Select.BaseSelectProps<(string | number)[]>, "error" | "value" | "multiple" | "children" | "onBlur" | "onChange" | "name"> & {
    name: string;
    options: RHFSelectOption[];
    label?: React__default.ReactNode;
    helperText?: React__default.ReactNode;
    minItems?: number;
    maxItems?: number;
    listLabels?: Partial<ListFieldLabels>;
}, "ref"> | Omit<Omit<_mui_material_Select.OutlinedSelectProps & _mui_material_Select.BaseSelectProps<(string | number)[]>, "error" | "value" | "multiple" | "children" | "onBlur" | "onChange" | "name"> & {
    name: string;
    options: RHFSelectOption[];
    label?: React__default.ReactNode;
    helperText?: React__default.ReactNode;
    minItems?: number;
    maxItems?: number;
    listLabels?: Partial<ListFieldLabels>;
}, "ref">) & React__default.RefAttributes<HTMLDivElement>>;

/**
 * Props for `<RHFCheckbox>` — a single controlled MUI `Checkbox` wired to a
 * react-hook-form field via `useController`. See README.md for
 * the design rationale.
 *
 * Extends `CheckboxProps` (minus `name`/`checked`/`onChange`/`onBlur`/`value`
 * — all owned by the react-hook-form field, not settable
 * by the caller) so the rest of MUI `Checkbox`'s public API (`size`,
 * `color`, `disabled`, ...) passes straight through via `{...other}`.
 */
interface RHFCheckboxProps extends Omit<CheckboxProps, 'name' | 'checked' | 'onChange' | 'onBlur' | 'value'> {
    /** react-hook-form field name — must match a key registered in the form's schema/defaults. */
    name: string;
    /** Rendered next to the checkbox via `FormControlLabel`. */
    label?: ReactNode$1;
    helperText?: ReactNode$1;
}

/**
 * A `Checkbox` bound to a react-hook-form field. Render it inside a `<Form>`.
 *
 * @example
 * <RHFCheckbox name="terms" label="I accept the terms" />
 */
declare const RHFCheckbox: React__default.ForwardRefExoticComponent<Omit<RHFCheckboxProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/** One checkbox in an `<RHFMultiCheckbox>` group — the visible `label` can differ from the stored `value`. */
type RHFMultiCheckboxOption = {
    label: string;
    value: string | number;
};
/**
 * Props for `<RHFMultiCheckbox>` — a group of MUI `Checkbox`es bound to a
 * single react-hook-form field whose value is an array, wired via
 * `useController`. See README.md for the design rationale.
 *
 * Extends `CheckboxProps` (minus `name`/`checked`/`onChange`/`onBlur`/`value`
 * — all owned internally, not settable by the caller) so per-checkbox MUI
 * props (`size`, `color`, `disabled`, ...) pass through to every option via
 * `{...other}`.
 */
interface RHFMultiCheckboxProps extends Omit<CheckboxProps, 'name' | 'checked' | 'onChange' | 'onBlur' | 'value'> {
    /** react-hook-form field name — must match a key registered in the form's schema/defaults, and hold an array value. */
    name: string;
    /** The checkboxes rendered, in order. */
    options: RHFMultiCheckboxOption[];
    /** Rendered above the group via `FormLabel`. */
    label?: ReactNode$1;
    helperText?: ReactNode$1;
    /** Lays the group out horizontally instead of the default vertical stack. */
    row?: boolean;
    /** The fewest options that can be on; checked by the form, so it does not block turning one off. UX only: the server must check too. */
    minItems?: number;
    /** The most options that can be on: once reached, the others lock and the reason is shown. UX only: the server must check too. */
    maxItems?: number;
    /** The words of the limit messages (`tooMany`); left out, English. */
    listLabels?: Partial<ListFieldLabels>;
}

/**
 * A group of `Checkbox`es whose form value is the array of chosen option values. Render it inside a
 * `<Form>`.
 *
 * @example
 * <RHFMultiCheckbox name="topics" label="Pick some" options={options} />
 */
declare const RHFMultiCheckbox: React__default.ForwardRefExoticComponent<Omit<RHFMultiCheckboxProps, "ref"> & React__default.RefAttributes<HTMLFieldSetElement>>;

/**
 * Props for `<RHFSwitch>` — a single controlled MUI `Switch` wired to a
 * react-hook-form field via `useController`. See README.md for
 * the design rationale.
 *
 * Extends `SwitchProps` (minus `name`/`checked`/`onChange`/`onBlur`/`value`
 * — all owned by the react-hook-form field, not settable
 * by the caller) so the rest of MUI `Switch`'s public API (`size`, `color`,
 * `disabled`, ...) passes straight through via `{...other}`.
 */
interface RHFSwitchProps extends Omit<SwitchProps, 'name' | 'checked' | 'onChange' | 'onBlur' | 'value'> {
    /** react-hook-form field name — must match a key registered in the form's schema/defaults. */
    name: string;
    /** Rendered next to the switch via `FormControlLabel`. */
    label?: ReactNode$1;
    helperText?: ReactNode$1;
}

/**
 * A `Switch` bound to a react-hook-form field. Render it inside a `<Form>`.
 *
 * @example
 * <RHFSwitch name="newsletter" label="Send me the newsletter" />
 */
declare const RHFSwitch: React__default.ForwardRefExoticComponent<Omit<RHFSwitchProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/** One switch in an `<RHFMultiSwitch>` group — the visible `label` can differ from the stored `value`. */
type RHFMultiSwitchOption = {
    label: string;
    value: string | number;
};
/**
 * Props for `<RHFMultiSwitch>` — a group of MUI `Switch`es bound to a single
 * react-hook-form field whose value is an array, wired via
 * `useController`. See README.md for the design rationale.
 *
 * Extends `SwitchProps` (minus `name`/`checked`/`onChange`/`onBlur`/`value`
 * — all owned internally, not settable by the caller) so per-switch MUI
 * props (`size`, `color`, `disabled`, ...) pass through to every option via
 * `{...other}`.
 */
interface RHFMultiSwitchProps extends Omit<SwitchProps, 'name' | 'checked' | 'onChange' | 'onBlur' | 'value'> {
    /** react-hook-form field name — must match a key registered in the form's schema/defaults, and hold an array value. */
    name: string;
    /** The switches rendered, in order. */
    options: RHFMultiSwitchOption[];
    /** Rendered above the group via `FormLabel`. */
    label?: ReactNode$1;
    helperText?: ReactNode$1;
    /** Lays the group out horizontally instead of the default vertical stack. */
    row?: boolean;
    /** The fewest options that can be on; checked by the form, so it does not block turning one off. UX only: the server must check too. */
    minItems?: number;
    /** The most options that can be on: once reached, the others lock and the reason is shown. UX only: the server must check too. */
    maxItems?: number;
    /** The words of the limit messages (`tooMany`); left out, English. */
    listLabels?: Partial<ListFieldLabels>;
}

/**
 * A group of `Switch`es whose form value is the array of chosen option values. Render it inside a
 * `<Form>`.
 *
 * @example
 * <RHFMultiSwitch name="alerts" label="Pick some" options={options} />
 */
declare const RHFMultiSwitch: React__default.ForwardRefExoticComponent<Omit<RHFMultiSwitchProps, "ref"> & React__default.RefAttributes<HTMLFieldSetElement>>;

/** What an RHF field for one of these components stores: a real `File` the
 * user just picked, or a `string` URL for a file already uploaded
 * elsewhere (e.g. an existing avatar loaded from the server). */
type UploadFileValue = File | string;

/**
 * Props for `<RHFUpload>` — a react-hook-form-controlled file picker with a
 * native drag-and-drop zone. See README.md for the design rationale.
 *
 * Unlike `RHFTextField`/`RHFSelect`, this doesn't extend a MUI input's own
 * props type: there is no single MUI component this wraps (the drop zone,
 * preview list, and hidden `<input type="file">` are all hand-built), so
 * the public API is this purpose-built prop set instead of an `Omit<...>`.
 */
interface RHFUploadProps {
    /** react-hook-form field name — must match a key registered in the form's schema/defaults. */
    name: string;
    /**
     * When true, the field stores an array of files and the drop zone/input
     * accept multiple at once; when false (default), it stores at most one
     * `UploadFileValue`.
     */
    multiple?: boolean;
    /** Native `<input accept>` syntax: `"image/*"`, `".pdf"`, `"image/png,.jpg"`. */
    accept?: string;
    /**
     * Maximum size in bytes; files over this are rejected with a helper-text error. Left out, 10 MB applies (`DEFAULT_MAX_UPLOAD_BYTES`); `Infinity` means no limit. A UX limit only: the server must enforce its own.
     */
    maxSize?: number;
    label?: ReactNode$1;
    helperText?: ReactNode$1;
    disabled?: boolean;
    /** Called after a file is removed from the field's value via its own remove button. */
    onRemove?: (file: UploadFileValue) => void;
    /**
     * Uploads a picked or dropped file through the page and answers with its address. With it the field keeps the
     * returned address (an array of addresses with `multiple`) instead of the `File`, shows that it is uploading, locks
     * until it ends, and shows the failure of a rejected upload. Files are checked against `accept` and `maxSize` first.
     */
    onUpload?: UploadCallback;
    /**
     * Adds a text box next to the drop zone where an address can be typed or pasted (for an image already hosted
     * elsewhere). It becomes the field's value, an upload fills the box with its returned address, and the box is locked
     * while an upload runs. Single file only: ignored with `multiple`. Off by default.
     */
    addressInput?: boolean;
    /** `'list'` (default) lists the chosen files under the drop zone; `'cover'` is the look of a cover image. One file only. */
    variant?: 'list' | 'cover';
    /** The words of the `'cover'` look; any left out are the defaults. Not used by the list look. */
    labels?: UploadCoverLabels;
}

/**
 * RHFUpload — a react-hook-form-controlled file picker with a drag-and-drop
 * zone, built on native `onDragEnter`/`onDragOver`/`onDrop` handlers and a
 * hidden `<input type="file">` — deliberately no `react-dropzone` or other
 * drag-and-drop dependency (see README.md "Design decisions"). Must be
 * rendered inside a `<Form>` (or any other react-hook-form `FormProvider`)
 * so `useFormContext()` can find the form's `control`.
 *
 * Stores a single `UploadFileValue` by default, or an array when
 * `multiple` is set. Built fresh against react-hook-form's own
 * `Controller` API and the native File/DataTransfer APIs — never ported
 * from the vendor's `Upload` component.
 *
 * @example
 * <RHFUpload name="attachments" label="Attachments" multiple accept="image/*,.pdf" maxSize={5 * 1024 * 1024} />
 *
 * **Quality status (17 Sep 2026):** DoD 18/27 · Best practices not audited
 */
declare const RHFUpload: React__default.ForwardRefExoticComponent<RHFUploadProps & React__default.RefAttributes<HTMLDivElement>>;

/**
 * Props for `<RHFUploadBox>` — a compact, single-file react-hook-form
 * drop zone. See README.md for the design rationale.
 */
interface RHFUploadBoxProps {
    /** react-hook-form field name — must match a key registered in the form's schema/defaults. */
    name: string;
    /** Native `<input accept>` syntax: `"image/*"`, `".pdf"`, `"image/png,.jpg"`. */
    accept?: string;
    /**
     * Maximum size in bytes; a file over this is rejected with a helper-text error. Left out, 10 MB applies (`DEFAULT_MAX_UPLOAD_BYTES`); `Infinity` means no limit. A UX limit only: the server must enforce its own.
     */
    maxSize?: number;
    helperText?: ReactNode$1;
    disabled?: boolean;
    /** Content shown inside the box when it holds no file. Defaults to an upload icon. */
    placeholder?: ReactNode$1;
    /**
     * Uploads the picked or dropped file through the page and answers with its address. With it the box keeps the
     * returned address instead of the `File`, shows that it is uploading, locks until it ends, and shows a rejected
     * upload's message.
     */
    onUpload?: UploadCallback;
    /**
     * Adds a text box under the box where an address can be typed or pasted (for an image already hosted elsewhere). It
     * becomes the field's value, an upload fills the box with its returned address, and the box is locked while an
     * upload runs. Off by default.
     */
    addressInput?: boolean;
}

/**
 * RHFUploadBox — a compact, single-file react-hook-form drop zone: a small
 * square that shows a placeholder (or an image thumbnail once a file is
 * picked) rather than `RHFUpload`'s full-width zone and file list. Built
 * on the same native `onDragEnter`/`onDragOver`/`onDrop` handlers and
 * hidden `<input type="file">` as `RHFUpload` — see that folder's
 * `rhf-upload.utils.ts`/`rhf-upload-icons.defaults.tsx`, which this component
 * imports rather than duplicating. Must be rendered inside a `<Form>` (or
 * any other react-hook-form `FormProvider`).
 *
 * Intended for inline "add one small file/image here" spots — a gallery
 * tile's own upload trigger, a compact attachment slot — where
 * `RHFUpload`'s full drop zone and file list would be oversized.
 *
 * @example
 * <RHFUploadBox name="thumbnail" accept="image/*" maxSize={2 * 1024 * 1024} />
 *
 * **Quality status (17 Sep 2026):** DoD 17/27 · Best practices not audited
 */
declare const RHFUploadBox: React__default.ForwardRefExoticComponent<RHFUploadBoxProps & React__default.RefAttributes<HTMLDivElement>>;

/**
 * Props for `<RHFUploadAvatar>` — a circular, image-only react-hook-form
 * drop zone. See README.md for the design rationale.
 */
interface RHFUploadAvatarProps {
    /** react-hook-form field name — must match a key registered in the form's schema/defaults. */
    name: string;
    /**
     * Maximum size in bytes; an over-size image is rejected with a helper-text error. Left out, 10 MB applies (`DEFAULT_MAX_UPLOAD_BYTES`); `Infinity` means no limit. A UX limit only: the server must enforce its own.
     */
    maxSize?: number;
    helperText?: ReactNode$1;
    disabled?: boolean;
    /** Diameter in pixels. */
    size?: number;
    /**
     * Uploads the picked or dropped image through the page and answers with its address. With it the avatar keeps the
     * returned address instead of the `File`, shows that it is uploading, locks until it ends, and shows a rejected
     * upload's message.
     */
    onUpload?: UploadCallback;
}

/**
 * RHFUploadAvatar — a circular, image-only react-hook-form drop zone for
 * profile-picture-style fields: a round preview that also acts as its own
 * drop target/click-to-browse trigger. `accept` is fixed to `"image/*"`
 * (not a prop) since that is this component's entire reason to exist
 * alongside `RHFUpload`/`RHFUploadBox`. Built on the same native
 * `onDragEnter`/`onDragOver`/`onDrop` handlers and hidden
 * `<input type="file">` as its siblings — see `../rhf-upload/README.md`
 * "Design decisions" for why no drag-and-drop dependency was added. Must
 * be rendered inside a `<Form>` (or any other react-hook-form
 * `FormProvider`).
 *
 * @example
 * <RHFUploadAvatar name="avatar" maxSize={2 * 1024 * 1024} />
 *
 * **Quality status (18 Sep 2026):** DoD 20/27 · Best practices not yet audited
 */
declare const RHFUploadAvatar: React__default.ForwardRefExoticComponent<RHFUploadAvatarProps & React__default.RefAttributes<HTMLDivElement>>;

/**
 * A `TimelineDateInput` bound to a react-hook-form field whose value is the date in its saved form (`1980-06-21`,
 * `2017-09/2024-02`), or a text saved before that form existed ("21 Jun 1980"). Render it inside a `<Form>` and a
 * `LocalizationProvider` (`AdapterDayjs`).
 *
 * @example
 * <RHFTimelineDate name="date" label="Date" />
 */
declare function RHFTimelineDate({ name, helperText, ...other }: RHFTimelineDateProps): React$1.JSX.Element;
declare namespace RHFTimelineDate {
    var displayName: string;
}

/**
 * A date input for a timeline, whose dates say how exact they are. A switch says how exact the date is (a year, about a
 * year, a month, a day, or a range); the date is picked with the MUI X `DatePicker` in the views that fit. The value is the
 * date in its saved form (`2012`, `~1992`, `2016-09`, `1980-06-21`, `2017-09/2024-02`, `2024-03/`), ready to save, and the
 * field shows the text the timeline will show ("Sep 2017 to Feb 2024"); an incomplete date is an empty text. A text saved
 * before the saved form existed ("21 Jun 1980") opens as it is and is saved again in the new form once a date is picked.
 * `precisions` and `allowRange` limit what is offered. Needs a `LocalizationProvider` (`AdapterDayjs`) above it.
 */
declare function TimelineDateInput({ value, onChange, label, accessibleName, helperText, error, disabled, onBlur, labels: labelOverrides, precisions, allowRange, startDue, }: TimelineDateInputProps): React$1.JSX.Element;

/**
 * What a text names, or `null` when it is not one of the forms: the saved form (`2016-09`, `2017-09/2024-02`) or one of the
 * shown texts. The text is trimmed; inside a shown text words are separated by single spaces. A range of months with the
 * first month alone ("Jan to Oct 2012") takes the year of the end.
 */
declare function parseTimelineDate(value: string): TimelineDateValue | null;
/** What a date is shown with: the language of its month names, and the words between the two ends of a range. */
interface FormatTimelineDateOptions {
    /** A BCP 47 language tag (`'sl'`), for the month names. Left out: English, as the saved text is written. */
    locale?: string;
    /** The word between the ends of a range. @default 'to' */
    to?: string;
    /** The word for a range that runs until now. @default 'present' */
    present?: string;
    /**
     * For showing only (the text is no longer one `parseTimelineDate` reads): a range joined with a dash, and what its ends
     * share said once: "19–20 Dec 2026", "19 Dec – 20 Feb 2026", "Sep – Nov 2026", else "19 Dec 2026 – 20 Feb 2027".
     */
    compact?: boolean;
}
/**
 * The text a value is shown as. With no options it is the saved text, the exact inverse of `parseTimelineDate`; with a
 * `locale` (and the site's own `to` and `present` words) it is the same date in that language, for showing only.
 */
declare function formatTimelineDate(value: TimelineDateValue, { locale, to: toWord, present, compact, }?: FormatTimelineDateOptions): string;
/**
 * The form a value is saved in: sortable text that keeps how exact the date is (`2012`, `1992~`, `2016-09`, `1980-06-21`,
 * `2017-09/2024-02`, and `2024-03/` for a range that runs until now). `parseTimelineDate` reads it back.
 */
declare function storeTimelineDate(value: TimelineDateValue): string;
/**
 * Why a value is not acceptable, in words of the labels, or `undefined` when it is: a year outside 1900 to 2100, a day that
 * does not exist, or a range that ends before it starts (compared by the parts both ends have).
 */
declare function timelineDateProblem(value: TimelineDateValue, labels?: Pick<TimelineDateLabels, 'backwards' | 'yearOutOfRange' | 'notRealDate'>): string | undefined;
/** `true` when a text is one of the forms and `timelineDateProblem` has nothing against it. */
declare const isTimelineDate: (text: string) => boolean;

/**
 * Props for `<RHFDatePicker>` — a controlled MUI X `DatePicker` wired to a
 * react-hook-form field via `useController`. See README.md
 * for the design rationale.
 *
 * Extends `DatePickerProps` (minus `name`/`value`/`onChange` — all owned by
 * the react-hook-form field, not settable by the caller)
 * so the rest of MUI X `DatePicker`'s public API (`label`, `disablePast`,
 * `minDate`, `maxDate`, `views`, ...) passes straight through via
 * `{...other}`. The stored react-hook-form value is a `Dayjs | null`.
 */
interface RHFDatePickerProps extends Omit<DatePickerProps, 'name' | 'value' | 'onChange'> {
    /** react-hook-form field name — must match a key registered in the form's schema/defaults. */
    name: string;
    /** Shown below the field when there's no validation error. */
    helperText?: ReactNode$1;
}

/**
 * A `DatePicker` bound to a react-hook-form field. Render it inside a `<Form>` and a
 * `LocalizationProvider`.
 *
 * @example
 * <RHFDatePicker name="start" label="Start" />
 */
declare const RHFDatePicker: React__default.ForwardRefExoticComponent<RHFDatePickerProps & React__default.RefAttributes<HTMLDivElement>>;

/**
 * Props for `<RHFTimePicker>` — a controlled MUI X `TimePicker` wired to a
 * react-hook-form field via `useController`. See README.md
 * for the design rationale.
 *
 * Extends `TimePickerProps` (minus `name`/`value`/`onChange` — all owned by
 * the react-hook-form field, not settable by the caller)
 * so the rest of MUI X `TimePicker`'s public API (`label`, `minTime`,
 * `maxTime`, `views`, `ampm`, ...) passes straight through via `{...other}`.
 * The stored react-hook-form value is a `Dayjs | null`.
 */
interface RHFTimePickerProps extends Omit<TimePickerProps, 'name' | 'value' | 'onChange'> {
    /** react-hook-form field name — must match a key registered in the form's schema/defaults. */
    name: string;
    /** Shown below the field when there's no validation error. */
    helperText?: ReactNode$1;
}

/**
 * A `TimePicker` bound to a react-hook-form field. Render it inside a `<Form>` and a
 * `LocalizationProvider`.
 *
 * @example
 * <RHFTimePicker name="start" label="Start" />
 */
declare const RHFTimePicker: React__default.ForwardRefExoticComponent<RHFTimePickerProps & React__default.RefAttributes<HTMLDivElement>>;

/**
 * Props for `<RHFDateTimePicker>` — a controlled MUI X `DateTimePicker`
 * wired to a react-hook-form field via `useController`. See
 * README.md for the design rationale.
 *
 * Extends `DateTimePickerProps` (minus `name`/`value`/`onChange` — all
 * owned by the react-hook-form field, not settable by
 * the caller) so the rest of MUI X `DateTimePicker`'s public API (`label`,
 * `minDateTime`, `maxDateTime`, `views`, `ampm`, ...) passes straight
 * through via `{...other}`. The stored react-hook-form value is a
 * `Dayjs | null`.
 */
interface RHFDateTimePickerProps extends Omit<DateTimePickerProps, 'name' | 'value' | 'onChange'> {
    /** react-hook-form field name — must match a key registered in the form's schema/defaults. */
    name: string;
    /** Shown below the field when there's no validation error. */
    helperText?: ReactNode$1;
}

/**
 * A `DateTimePicker` bound to a react-hook-form field. Render it inside a `<Form>` and a
 * `LocalizationProvider`.
 *
 * @example
 * <RHFDateTimePicker name="start" label="Start" />
 */
declare const RHFDateTimePicker: React__default.ForwardRefExoticComponent<RHFDateTimePickerProps & React__default.RefAttributes<HTMLDivElement>>;

/** One selectable option — the visible `label` can differ from the stored `value`. */
type RHFAutocompleteOption = {
    label: string;
    value: string | number;
};
/**
 * Props for `<RHFAutocomplete>` — a controlled MUI `Autocomplete` (single-select)
 * wired to a react-hook-form field via `useController`. See
 * README.md for the design rationale.
 *
 * Extends MUI's `AutocompleteProps` (minus the props this component owns
 * itself — `options`/`value`/`onChange`/`renderInput`, plus the multi-select
 * type parameters this component pins to single-select) so the rest of
 * `Autocomplete`'s public API (`disabled`, `size`, `fullWidth`, ...) passes
 * straight through via `{...other}`.
 */
interface RHFAutocompleteProps extends Omit<AutocompleteProps<RHFAutocompleteOption, false, false, false>, 'options' | 'value' | 'onChange' | 'renderInput' | 'getOptionLabel' | 'isOptionEqualToValue' | 'multiple'> {
    /** react-hook-form field name — must match a key registered in the form's schema/defaults. */
    name: string;
    /** The options rendered in the dropdown, in order. */
    options: RHFAutocompleteOption[];
    label?: ReactNode$1;
    helperText?: ReactNode$1;
    /** Passed through to the underlying `TextField` that renders the input. */
    textFieldProps?: Omit<TextFieldProps, 'name' | 'value' | 'onChange' | 'onBlur' | 'error'>;
}

/**
 * An `Autocomplete` bound to a react-hook-form field. The form stores the chosen option's `value`.
 * Render it inside a `<Form>`.
 *
 * @example
 * <RHFAutocomplete name="city" label="City" options={options} />
 */
declare const RHFAutocomplete: React__default.ForwardRefExoticComponent<Omit<RHFAutocompleteProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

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

/** Props for `<RHFCountrySelect>` — a controlled, single-select MUI `Autocomplete` over the shared `COUNTRIES` dataset, wired to a react-hook-form field. Extends `AutocompleteProps` minus the props this component owns itself. See README.md for the design rationale. */
interface RHFCountrySelectProps extends Omit<AutocompleteProps<Country, false, false, false>, 'options' | 'value' | 'onChange' | 'renderInput' | 'getOptionLabel' | 'isOptionEqualToValue' | 'multiple'> {
    /** react-hook-form field name — must match a key registered in the form's schema/defaults. */
    name: string;
    label?: ReactNode$1;
    helperText?: ReactNode$1;
    /** Passed through to the underlying `TextField` that renders the input. */
    textFieldProps?: Omit<TextFieldProps, 'name' | 'value' | 'onChange' | 'onBlur' | 'error'>;
}

/**
 * A searchable country picker bound to a react-hook-form field. The form stores the country code.
 * Render it inside a `<Form>`.
 *
 * @example
 * <RHFCountrySelect name="country" label="Country" />
 */
declare const RHFCountrySelect: React__default.ForwardRefExoticComponent<Omit<RHFCountrySelectProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/**
 * Props for `<RHFNumberInput>` — a thin `RHFTextField` preset that forces
 * `type="number"`. See README.md for the design rationale.
 *
 * Extends `RHFTextFieldProps` minus `type` (fixed to `'number'` by this
 * component, not settable by the caller) so the rest of `RHFTextField`'s
 * public API (`name`, `label`, `helperText`, `slotProps`, ...) passes
 * straight through via `{...other}`.
 */
type RHFNumberInputProps = Omit<RHFTextFieldProps, 'type'>;

/**
 * RHFNumberInput — a thin `RHFTextField` preset that forces `type="number"`.
 * Must be rendered inside a `<Form>` (or any other react-hook-form
 * `FormProvider`) so `useFormContext()` (called inside `RHFTextField`) can
 * find the form's `control`.
 *
 * `RHFTextField` already special-cases `type="number"`: the rendered
 * `<input>` stays `type="text"` (with a numeric `inputMode`/`pattern`) so an
 * in-progress value like `"12."` can render at all, while react-hook-form's
 * own stored value is sanitized on every keystroke and converted to a real
 * `number` on blur (`rhf-text-field.utils.ts`). `RHFNumberInput` exists
 * purely so a caller reaching for a numeric field doesn't need to remember
 * `type="number"` is the right prop on `RHFTextField` — it reuses that
 * component (and its value transforms) outright rather than reimplementing
 * any of it.
 *
 * @example
 * <RHFNumberInput name="amount" label="Amount" />
 *
 * **Quality status (17 Sep 2026):** DoD 25/27 · Best practices not re-audited
 */
declare const RHFNumberInput: React__default.ForwardRefExoticComponent<Omit<RHFNumberInputProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/**
 * Props for `<RHFSlider>` — a controlled MUI `Slider` wired to a
 * react-hook-form field via `useController`. See README.md
 * for the design rationale.
 *
 * Extends `SliderProps` (minus `name`/`value`/`onChange`/`defaultValue` —
 * all owned by the react-hook-form field, not settable
 * by the caller) so the rest of MUI `Slider`'s public API (`min`, `max`,
 * `step`, `marks`, `valueLabelDisplay`, `disabled`, ...) passes straight
 * through via `{...other}`.
 */
interface RHFSliderProps extends Omit<SliderProps, 'name' | 'value' | 'onChange' | 'defaultValue'> {
    /** react-hook-form field name — must match a key registered in the form's schema/defaults. */
    name: string;
    label?: ReactNode$1;
    helperText?: ReactNode$1;
}

/**
 * A `Slider` bound to a react-hook-form field, holding a number or a range. The field counts as
 * touched when the thumb is released. Render it inside a `<Form>`.
 *
 * @example
 * <RHFSlider name="volume" label="Volume" />
 */
declare const RHFSlider: React__default.ForwardRefExoticComponent<Omit<RHFSliderProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/**
 * Props for `<RHFCode>` — a controlled `MuiOtpInput` (one-time-password /
 * OTP box row, despite the "Code" name) wired to a react-hook-form field
 * via `useController`. See README.md for the design
 * rationale.
 *
 * Extends `MuiOtpInputProps` (minus `value`/`onChange`/`onBlur` — all owned
 * by the react-hook-form field, not settable by the
 * caller) so the rest of `mui-one-time-password-input`'s public API
 * (`length`, `autoFocus`, `validateChar`, `onComplete`, `TextFieldsProps`,
 * `gap`, ...) passes straight through via `{...other}`.
 */
interface RHFCodeProps extends Omit<MuiOtpInputProps, 'value' | 'onChange' | 'onBlur'> {
    /** react-hook-form field name — must match a key registered in the form's schema/defaults. */
    name: string;
    label?: ReactNode$1;
    helperText?: ReactNode$1;
}

/**
 * A one-time code input bound to a react-hook-form field. Render it inside a `<Form>`. It takes digits only (pass
 * `validateChar` to allow other characters) and tells the browser it is a one-time code, so a code from a text message can
 * be offered for autofill. A UX check only: the server must rate-limit attempts and expire codes.
 *
 * @example
 * <RHFCode name="code" label="Verification code" />
 */
declare const RHFCode: React__default.ForwardRefExoticComponent<Omit<RHFCodeProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/** One radio option — the visible `label` can differ from the stored `value`. */
type RHFRadioGroupOption = {
    label: string;
    value: string | number;
    /** Disables just this one option, independent of the group's own `disabled`. */
    disabled?: boolean;
};
/**
 * Props for `<RHFRadioGroup>` — a controlled MUI `RadioGroup` wired to a
 * react-hook-form field via `useController`. See README.md
 * for the design rationale.
 *
 * Extends `RadioGroupProps` (minus `name`/`value`/`onChange` — all owned by
 * the react-hook-form field, not settable by the
 * caller) so the rest of MUI `RadioGroup`'s public API (`row`, ...) passes
 * straight through via `{...other}`.
 */
interface RHFRadioGroupProps extends Omit<RadioGroupProps, 'name' | 'value' | 'onChange'> {
    /** react-hook-form field name — must match a key registered in the form's schema/defaults. */
    name: string;
    /** The options rendered as `FormControlLabel`+`Radio` pairs, in order. */
    options: RHFRadioGroupOption[];
    label?: ReactNode$1;
    helperText?: ReactNode$1;
    /** Disables every option in the group. Set `disabled` on an individual option to disable only that one. */
    disabled?: boolean;
}

/**
 * A `RadioGroup` bound to a react-hook-form field. Render it inside a `<Form>`.
 *
 * @example
 * <RHFRadioGroup name="size" label="Size" options={options} />
 */
declare const RHFRadioGroup: React__default.ForwardRefExoticComponent<Omit<RHFRadioGroupProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/**
 * Props for `<RHFRating>` — a controlled MUI `Rating` wired to a
 * react-hook-form field via `useController`. See README.md
 * for the design rationale.
 *
 * Extends `RatingProps` (minus `name`/`value`/`onChange`/`onBlur` — all
 * owned by the react-hook-form field, not settable by
 * the caller) so the rest of MUI `Rating`'s public API (`max`, `precision`,
 * `size`, `readOnly`, `icon`, `emptyIcon`, ...) passes straight through via
 * `{...other}`.
 */
interface RHFRatingProps extends Omit<RatingProps, 'name' | 'value' | 'onChange' | 'onBlur'> {
    /** react-hook-form field name — must match a key registered in the form's schema/defaults. */
    name: string;
    label?: ReactNode$1;
    helperText?: ReactNode$1;
}

/**
 * A `Rating` bound to a react-hook-form field. Render it inside a `<Form>`.
 *
 * @example
 * <RHFRating name="score" label="Your rating" />
 */
declare const RHFRating: React__default.ForwardRefExoticComponent<Omit<RHFRatingProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/**
 * A picture field over a site's library of assets: it shows the current picture, lets the user choose one from the
 * library (`loadAssets`) or upload a new one by dropping a file on the drop zone or clicking it (`onUpload`, which stores and registers it), and stores the asset's id. An
 * old value that is a path, not an id, still shows its picture until it is replaced. An upload of the wrong type or size
 * is refused before it is sent, with the reason. The page owns the library and the storage.
 */
declare const AssetPicker: React__default.ForwardRefExoticComponent<AssetPickerProps & React__default.RefAttributes<HTMLDivElement>>;

/** The words of `useAssetSource`: the picker's own, plus what is shown when an upload fails. */
interface AssetSourceLabels extends AssetPickerLabels {
    /** Shown when preparing, sending or registering an upload fails for any reason. */
    uploadFailed: string;
}
/**
 * What the page does for a library. `TPrepared` is whatever the page's server hands back to prepare an upload (for a
 * signed upload: a bucket, a path and a token); the hook only passes it along, so the library knows no storage.
 */
interface AssetSourceOperations<TPrepared> {
    /** The pictures the library holds. */
    list: () => Promise<AssetOption[]>;
    /** Asks the server to prepare an upload of `file`. */
    prepareUpload: (file: File) => Promise<TPrepared>;
    /** Sends `file` to storage, as prepared. */
    upload: (prepared: TPrepared, file: File) => Promise<void>;
    /** Registers the stored file as an asset; returns it as the library now has it. */
    register: (prepared: TPrepared, file: File) => Promise<AssetOption>;
    /** The address of a stored value the listed pictures do not cover (an old path, say). */
    resolve?: (value: string) => string | undefined;
}
interface UseAssetSourceOptions<TPrepared> {
    operations: AssetSourceOperations<TPrepared>;
    /** @default the picker's: 'image/jpeg,image/png,image/webp' */
    accept?: string;
    /** In bytes. @default the picker's: 5 MB */
    maxSize?: number;
    isAssetId?: (value: string) => boolean;
    labels?: Partial<AssetSourceLabels>;
}
/** Spread onto `AssetPicker`. */
type UseAssetSourceResult = AssetPickerSource;

/**
 * Builds the `AssetPickerSource` of a page from plain operations (list, prepare an upload, upload, register, resolve),
 * so a page writes none of the glue. An upload runs prepare, upload, register in turn; any failure shows the
 * `uploadFailed` words, never the storage's own message. The list is remembered, so a stored id resolves to its address
 * without the page's `resolve`. The source it returns keeps its identity across renders while its words and limits do not change, and calls the latest operations.
 */
declare function useAssetSource<TPrepared>(options: UseAssetSourceOptions<TPrepared>): UseAssetSourceResult;

declare const DEFAULT_ASSET_PICKER_LABELS: AssetPickerLabels;

/** One choice: the stored `value`, its visible `label` and, optionally, the name of an icon drawn on its button. */
type RHFChoiceGroupOption = {
    label: string;
    value: string | number;
    /** An Iconify name, `set:name` (`solar:align-left-bold`). */
    icon?: string;
    disabled?: boolean;
};
/** The two ways a short list of choices is drawn. */
type ChoiceGroupVariant = 'buttons' | 'chips';
/**
 * Props for `<RHFChoiceGroup>`: a short list of choices as buttons (up to 4, an icon and a label each) or as chips (5 to 8),
 * one selected, bound to a react-hook-form field.
 */
interface RHFChoiceGroupProps {
    /** react-hook-form field name. */
    name: string;
    options: RHFChoiceGroupOption[];
    label?: ReactNode$1;
    helperText?: ReactNode$1;
    /** Clicking the selected choice again clears the field (an optional field). @default false */
    clearable?: boolean;
    /** How it is drawn. @default 'buttons' for up to 4 options, else 'chips' */
    variant?: ChoiceGroupVariant;
    disabled?: boolean;
}

/**
 * A short list of choices bound to a react-hook-form field, drawn as buttons with an icon and a label (up to 4) or as
 * chips (5 to 8), one selected. With `clearable`, clicking the selected one again clears the field. Render it inside a
 * `<Form>`. A longer list belongs in a dropdown.
 *
 * @example
 * <RHFChoiceGroup name="textAlign" label="Text alignment" clearable options={[{ label: 'Left', value: 'left', icon: 'solar:align-left-bold' }]} />
 */
declare const RHFChoiceGroup: React__default.ForwardRefExoticComponent<RHFChoiceGroupProps & React__default.RefAttributes<HTMLDivElement>>;

/** One colour offered: the palette name that is stored, and its visible label. */
type RHFColorSwatchesOption = {
    value: string;
    label: string;
};
/**
 * Props for `<RHFColorSwatches>`: colours of the active theme's palette as round swatches, one selected, bound to a
 * react-hook-form field. The field stores the palette name (`primary`), never a hex value.
 */
interface RHFColorSwatchesProps {
    /** react-hook-form field name. */
    name: string;
    /** The palette colours offered. @default every colour of the theme's palette that has a `main` */
    options?: RHFColorSwatchesOption[];
    label?: ReactNode$1;
    helperText?: ReactNode$1;
    /** Clicking the selected swatch again clears the field (an optional field). @default false */
    clearable?: boolean;
    disabled?: boolean;
}

/**
 * Colours of the active theme's palette as round swatches bound to a react-hook-form field, one selected. The field
 * stores the palette name (`secondary`), so a change of theme recolours everything and no hex value is ever stored. A name
 * the theme does not have shows as a plain grey swatch. Render it inside a `<Form>`.
 *
 * @example
 * <RHFColorSwatches name="color" label="Colour" clearable />
 */
declare const RHFColorSwatches: React__default.ForwardRefExoticComponent<RHFColorSwatchesProps & React__default.RefAttributes<HTMLDivElement>>;

/**
 * An icon chosen from a searchable grid, bound to a react-hook-form field. The button shows the chosen icon and its name;
 * it opens a popover with a search box and a grid of every icon the page offers (`iconNames`), drawn as they are, loaded
 * a page at a time as the grid is scrolled. The field stores the icon's name, `set:name`. Render it inside a `<Form>`.
 *
 * @example
 * <RHFIconPicker name="iconId" label="Icon" iconNames={SOLAR_ICON_NAMES} clearable />
 */
declare const RHFIconPicker: React__default.ForwardRefExoticComponent<RHFIconPickerProps & React__default.RefAttributes<HTMLDivElement>>;

/** Props for `RHFAssetPicker`: an `AssetPicker` whose value is a react-hook-form field. */
interface RHFAssetPickerProps extends Omit<AssetPickerProps, 'value' | 'onChange' | 'error'> {
    /** react-hook-form field name; the form stores the asset id (or an old path string), `''` for none. */
    name: string;
    /** Called after the form's value has changed: a picture uploaded, chosen from the library, or removed. */
    onValueChange?: () => void;
}

/**
 * An `AssetPicker` bound to a react-hook-form field: picking or uploading a picture stores its asset id, and the field's
 * check message shows under it. Render it inside a `<Form>`.
 */
declare const RHFAssetPicker: React__default.ForwardRefExoticComponent<RHFAssetPickerProps & React__default.RefAttributes<HTMLDivElement>>;

/**
 * A reference to one item: it shows the picked item's title, its status (draft or published) and a link that opens it,
 * and picks another from the items the page offers (`loadOptions`, already narrowed to the allowed types). Stores the
 * item's id. Read-only, the picked item with its link.
 */
declare const ItemRefPicker: React__default.ForwardRefExoticComponent<ItemRefPickerProps & React__default.RefAttributes<HTMLDivElement>>;

declare const DEFAULT_ITEM_REF_LABELS: ItemRefPickerLabels;

/** Props for `ItemRefListPicker`: an ordered list of references. */
interface ItemRefListPickerProps extends ItemRefPickerBaseProps {
    /** The ids of the picked items, in the order shown. */
    value: string[];
    onChange: (ids: string[], picked?: ItemRefOption) => void;
    /** The fewest items; Remove is off at the minimum, with the reason shown. */
    minItems?: number;
    /** The most items; the search box is off when full, with the reason shown. */
    maxItems?: number;
}

/**
 * An ordered list of references: each picked item shows its title, status and a link that opens it, and can be moved
 * up or down (buttons, or Alt with an arrow on the row) or removed; a search box adds one of the items the page offers.
 * Adding stops at `maxItems` and removing at `minItems`, each with the reason shown. Stores the ids in the order shown.
 */
declare const ItemRefListPicker: React__default.ForwardRefExoticComponent<ItemRefListPickerProps & React__default.RefAttributes<HTMLDivElement>>;

/** Props for `RHFItemRefPicker`: an `ItemRefPicker` whose value is a react-hook-form field. */
interface RHFItemRefPickerProps extends Omit<ItemRefPickerProps, 'value' | 'onChange' | 'error'> {
    /** react-hook-form field name; the form stores `{ $ref: id }`, or `null` for none. */
    name: string;
}

/**
 * An `ItemRefPicker` bound to a react-hook-form field that holds a reference as a content model stores it,
 * `{ $ref: id }` (a plain id is read too), or `null`. Render it inside a `<Form>`.
 */
declare const RHFItemRefPicker: React__default.ForwardRefExoticComponent<RHFItemRefPickerProps & React__default.RefAttributes<HTMLDivElement>>;

/** Props for `RHFItemRefListPicker`: an `ItemRefListPicker` whose value is a react-hook-form field. */
interface RHFItemRefListPickerProps extends Omit<ItemRefListPickerProps, 'value' | 'onChange' | 'error'> {
    /** react-hook-form field name; the form stores `{ $ref: id }[]` in the order shown. */
    name: string;
}

/**
 * An `ItemRefListPicker` bound to a react-hook-form field that holds the references as a content model stores them,
 * `{ $ref: id }[]` in the order shown (plain ids are read too). Render it inside a `<Form>`.
 */
declare const RHFItemRefListPicker: React__default.ForwardRefExoticComponent<RHFItemRefListPickerProps & React__default.RefAttributes<HTMLDivElement>>;

/** One place an item is used: a page or another item. */
interface WhereUsedUsage {
    /** Unique in the list. */
    id: string;
    title: string;
    /** What the place is, in words ("Page", "Help section"). */
    kindLabel?: string;
    /** Where the place opens, for a link. */
    href?: string;
}
/** The words of the list. Any left out are English. */
interface WhereUsedListLabels {
    /** The heading; `itemTitle` when the page gave one. */
    title: (itemTitle?: string) => string;
    /** The sentence under the heading. */
    message: (count: number) => string;
    /** The accessible name of a link. */
    open: (usage: WhereUsedUsage) => string;
}
/** Props for `WhereUsedList`. Native attributes, `sx` and `ref` go to its root, an MUI `Alert`. */
interface WhereUsedListProps extends Omit<AlertProps, 'children' | 'title'> {
    /** Every place the item is used. */
    usages: WhereUsedUsage[];
    /** The item that could not be deleted. */
    itemTitle?: string;
    /** Opens a place that has no `href` (a drawer, for one). */
    onOpenUsage?: (usage: WhereUsedUsage) => void;
    labels?: Partial<WhereUsedListLabels>;
}

/**
 * Says why an item was not deleted: it is still used, and here is every page or item that uses it, each with a link
 * that opens it. Shown where a refused delete is reported; the page gives the list it got back. With no usages it renders
 * nothing.
 */
declare const WhereUsedList: React__default.ForwardRefExoticComponent<Omit<WhereUsedListProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

declare const DEFAULT_WHERE_USED_LABELS: WhereUsedListLabels;

/** One section of a page, as a page layout stores it: its template and the ids of the items in each slot, in order. */
interface PageLayoutSection {
    /** Unique within the page and stable, so a moved section is still recognised. */
    key: string;
    /** The key of its template. */
    template: string;
    /** The id the section is linked to on the page (`#anchor`). */
    anchor?: string;
    /** Slot key to the ids of its items, in order. A slot with no items may be left out. */
    slots: Record<string, string[]>;
}
/** One slot of a template: which block types it takes and how many. */
interface PageLayoutSlot {
    key: string;
    label: string;
    /** The block types it takes. */
    allowedTypeKeys: string[];
    /** The fewest items it needs to publish; a draft may have fewer. */
    min?: number;
    /** The most items it holds. */
    max?: number;
}
/** A named layout for a section, with its slots. */
interface PageLayoutTemplate {
    key: string;
    name: string;
    slots: PageLayoutSlot[];
}
/** A block type the "add a block" picker can offer. */
interface PageLayoutBlockType {
    key: string;
    /** In words ("Banner", "Help list"). */
    label: string;
}
/** An item that can sit in a slot, as the editor shows it. */
interface PageLayoutItem {
    id: string;
    title: string;
    typeKey: string;
    status?: 'draft' | 'published';
    /** Where it opens, for a link. */
    href?: string;
}
/** Which slot a new block is for. */
interface PageLayoutSlotTarget {
    sectionKey: string;
    slotKey: string;
}
/**
 * The words of the editor. Any left out are English. A block's row is an item reference's summary, so its words
 * (`unknown`, `open`, `openButton`, `draft`, `published`) are the item reference pickers' own.
 */
interface PageLayoutEditorLabels extends Pick<ItemRefPickerLabels, 'unknown' | 'open' | 'openButton' | 'draft' | 'published'> {
    sectionTitle: (template: string, position: number) => string;
    dragHandle: (title: string) => string;
    moveUp: (title: string) => string;
    moveDown: (title: string) => string;
    removeSection: (title: string) => string;
    sectionMoved: (title: string, position: number, total: number) => string;
    sectionAdded: (title: string) => string;
    sectionRemoved: (title: string) => string;
    /** @deprecated Not used: the drag is the browser's, with no spoken steps; the move is announced by `sectionMoved`. */
    dragPickedUp: (title: string, position: number, total: number) => string;
    dragOver: (title: string, position: number, total: number) => string;
    dragDroppedInPlace: (title: string, position: number, total: number) => string;
    dragCancelled: (title: string) => string;
    /** @deprecated Not used: the handle is moved by Alt+ArrowUp and Alt+ArrowDown (`aria-keyshortcuts`). */
    dragInstructions: string;
    addSection: string;
    chooseTemplate: string;
    noSections: string;
    addBlock: string;
    /** Shown beside a full slot's Add button. */
    slotFull: (max: number) => string;
    /** A slot below its minimum: publishing is blocked. */
    slotBelowMin: (slot: string, section: string, min: number, count: number) => string;
    emptySlot: string;
    removeBlock: (title: string) => string;
    /** The add-a-block dialog. */
    addBlockTitle: (slot: string) => string;
    blockType: string;
    createNew: (typeLabel: string) => string;
    pickExisting: string;
    searchExisting: string;
    noExisting: string;
    loading: string;
    /** Shown when creating a new block failed. */
    createFailed: (typeLabel: string) => string;
    cancel: string;
    saveDraft: string;
    publish: string;
    preview: string;
    /** Above the bar when publishing is blocked. */
    publishBlocked: string;
}
/** Props for `PageLayoutEditor`. Native attributes, `sx` and `ref` go to its root `<div>`. */
interface PageLayoutEditorProps extends Omit<BoxProps, 'children' | 'ref' | 'onChange' | 'defaultValue'> {
    /** The sections in order, as the page layout stores them. */
    sections: PageLayoutSection[];
    /** Called with the sections after every change (a move, an add, a removal, a block added or taken out). */
    onSectionsChange: (sections: PageLayoutSection[]) => void;
    /** The templates a section can use, and that "Add a section" offers. */
    templates: PageLayoutTemplate[];
    /** The block types, for their names in the "add a block" picker. */
    blockTypes: PageLayoutBlockType[];
    /** The items the sections hold, by id, for their titles and status. */
    items: Record<string, PageLayoutItem>;
    /** The reusable items of the given types that can be added to a slot, matching what was typed. */
    loadReusableItems?: (typeKeys: string[], query: string) => Promise<PageLayoutItem[]>;
    /**
     * Creates a new block of a type for a slot (the page opens it in its editor). Return the new item to put it in the slot
     * now; return nothing to add it later through `sections`. Throw an `Error` to show its message (the reason the
     * database gave); without a message, `labels.createFailed` is shown.
     */
    onCreateBlock?: (typeKey: string, target: PageLayoutSlotTarget) => void | PageLayoutItem | Promise<void | PageLayoutItem>;
    /** Opens an item with no `href`. */
    onOpenItem?: (item: PageLayoutItem) => void;
    /** The key a new section of a template gets. Left out, the template's key, numbered when taken. */
    newSectionKey?: (template: PageLayoutTemplate, sections: PageLayoutSection[]) => string;
    onSaveDraft?: () => void;
    onPublish?: () => void;
    onPreview?: () => void;
    /** Turns the buttons off while a save or a publish runs. */
    busy?: boolean;
    /** A message above the buttons, such as a refused stale save naming the newer version. */
    message?: ReactNode$1;
    labels?: Partial<PageLayoutEditorLabels>;
}

/**
 * The editor of a page's layout: its sections in order, reordered by dragging a section's handle (pointer, or Space and
 * the arrow keys) or with its Move up and Move down buttons; a section added from a template or removed; each slot
 * filled through an "add a block" picker that offers only the slot's allowed types (a new block or an existing reusable
 * one) and stops at its maximum; a warning for a slot below its minimum, which blocks Publish with the reason; and Save
 * draft, Preview and Publish. It holds no data: the sections come in and go out through props, and the page saves.
 *
 * @deprecated A page's sections are put in order in the page's details drawer (its sections as the drawer's children list), not on a
 * layout screen. Do not use this for new code; it stays until the page drawer replaces it on the sites.
 */
declare const PageLayoutEditor: React__default.ForwardRefExoticComponent<PageLayoutEditorProps & React__default.RefAttributes<HTMLDivElement>>;

declare const DEFAULT_PAGE_LAYOUT_LABELS: PageLayoutEditorLabels;

/** The words of the delete button and its confirmation. Any left out are English. */
interface DynamicFormDeleteLabels {
    /** The Delete button. */
    delete?: string;
    /** The confirmation's title. */
    title?: string;
    /** The confirmation's text. */
    message?: string;
    /** The confirmation's button that deletes. */
    confirm?: string;
    /** The confirmation's button that keeps. */
    cancel?: string;
}
/** The words of the confirmation a field's `effectPreview` asks. Any left out are English. */
interface DynamicFormEffectPreviewLabels {
    /** The confirmation's title. */
    title?: string;
    /** The button that applies the change. */
    confirm?: string;
    /** The button that drops it. */
    cancel?: string;
}
/** How the groups (the sections a form's fields are grouped into) look. */
interface DynamicFormGroupOptions {
    /** Shows the number of fields in each group's header. @default true */
    showCount?: boolean;
    /**
     * The arrow at the end of a group's header: `'theme'` leaves it to the theme's accordion arrow (the chevron every
     * card accordion shows), `'library'` is the form's own arrow, or pass an element of your own.
     * @default 'theme'
     */
    expandIcon?: 'library' | 'theme' | ReactElement;
    /**
     * Which groups start open: `'first'` (only the first), `'all'`, or the names of the groups to open. With
     * `exclusive`, only one group can be open: `'first'` opens the first, a list opens the first group of the form
     * that the list names, and `'all'` is ignored (it opens the first).
     * @default 'first'
     */
    defaultOpen?: 'first' | 'all' | string[];
    /**
     * Keeps one group open at a time: opening a group closes the one that was open, and closing the open one leaves
     * none open. The form then controls the groups' expansion. A group holding a field with an error opens when a
     * submit fails, closing the others, so the error is never hidden. `defaultOpen` still picks the group that starts
     * open (see it for `'all'` and lists).
     * @default false
     */
    exclusive?: boolean;
    /**
     * With `exclusive`: called with the name of the open group, or `false` when none is open, whenever it changes (a click,
     * a failed submit, a drag ending; the group that closes while an item is dragged is not reported), and once at the start. A page that rebuilds the form (a list it owns changed) passes the
     * last value back as `defaultOpen`, so the open group stays open.
     */
    onOpenChange?: (name: string | false) => void;
    /**
     * Stacks a group's fields in one column inside the section, with the space between them that a card of fields
     * has, instead of the form's grid (`columns` and a field's `fullWidth` then have no effect). The 8px between the
     * sections comes from the card accordion itself, stacked or not.
     * @default false
     */
    stacked?: boolean;
    /**
     * The words a group's header shows, by group name: `{ q1: 'Is it free?' }` titles the group named `q1`. The name
     * stays the group's identity (what `defaultOpen` and `exclusive` track), so a title can change while the user types
     * without closing the group. A group with no entry shows its name.
     */
    titles?: Record<string, string>;
    /**
     * Groups that are the items of a list (the questions of a FAQ), which can be moved, removed and added in the one panel: a
     * drag handle and a remove button hang in each item accordion's own side padding, shown on hover or focus (always on touch
     * screens), and an add row follows the last item. Sorting is the library's shared drag and drop: the held item is a
     * faded placeholder, the item under the pointer shows the drop gap, and Alt+ArrowUp and Alt+ArrowDown on the handle move it from the keyboard. With
     * `exclusive`, the open group closes while one is dragged, so every item is one row tall, and opens again on the drop. The form
     * only reports what was asked; the page owns the groups.
     */
    items?: DynamicFormGroupItems;
    /**
     * Draws the groups flush (the card `Accordion`'s `flush`): each group's title sits on the form's own edge, level with the
     * labels and fields around it, and the hover and open wash reaches a little past the text instead of being a card with
     * its own inset. With `items`, the drag handle and the remove button hang in the 20px beside the text edge.
     * @default false
     */
    flush?: boolean;
    /**
     * Draws the groups as accordions only when the form has more fields than this; at this many or fewer, every section is open
     * with a plain heading, so a small drawer needs no clicks. Fields named in `notCounted`, and a group's single checklist
     * named as the group (such as a Steps list), are not counted. A form with `items` always draws accordions.
     * Unset: always accordions.
     */
    accordionAbove?: number;
    /**
     * Draws a group as an accordion only when it holds a list (the groups named in `items`, or a single checklist named as the
     * group, such as Steps or Milestones). Every other group is open with a plain heading, however many fields the form has.
     * Used by the details drawer. Unset: `accordionAbove` decides.
     */
    listsOnly?: boolean;
    /** The names of fields that `accordionAbove` does not count (the title and the description of a drawer). */
    notCounted?: string[];
}
/** The words of a group item's handle, remove button and announcement. Each falls back to an English default. */
interface DynamicFormGroupItemLabels {
    /** The name of the drag handle, from the group's title. */
    dragHandle: (title: string) => string;
    /** The name of the remove button, from the group's title. */
    remove: (title: string) => string;
    /** The words of the add row. */
    add: string;
    /** What is announced when a group is picked up with the keyboard or the pointer: its title. */
    /** @deprecated Not used: a drag has no spoken pick-up step; the move is announced with `moved`. */
    pickedUp: (title: string) => string;
    /** What is announced after a move: the group's title and its new place. */
    moved: (title: string, position: number, total: number) => string;
    /** The accessible name of the grey stand-in row shown at the end of the list while `onAdd` is pending ("Adding"). */
    adding?: string;
}
/** The groups of a form that are list items; see `DynamicFormGroupOptions.items`. */
interface DynamicFormGroupItems {
    /** The names of the groups that are items, in the order they are shown. Other groups have no handle and no remove button. */
    names: readonly string[];
    /** Turns on the drag handle: called with the names in their new order. Without it the groups cannot be moved. */
    onReorder?: (names: string[]) => void;
    /** Turns on the remove button: called with the name of the group to remove. Without it the groups cannot be removed. */
    onRemove?: (name: string) => void;
    /**
     * Turns on the add row after the last item group (a plus and `labels.add`): called when it is pressed. Without it there is no add row.
     * Return a promise to show the add in progress: until it settles the plus is disabled with a small spinner (a second press does
     * nothing) and a grey stand-in row sits at the end of the list.
     */
    onAdd?: () => void | Promise<unknown>;
    /**
     * A heading for the list, drawn on the form's edge above the first item as the checklist draws its own (the title, the number
     * of items, and a plus that calls `onAdd`). With it, the add control is the heading's plus and there is no add row after the last
     * item. Left out, the list has no heading.
     */
    title?: string;
    /** The words, where the English defaults will not do. */
    labels?: Partial<DynamicFormGroupItemLabels>;
}
/** Props for `DynamicForm`. Native attributes (not `onKeyDown` or `onBlur`, which are the form's own), `sx` and `ref` go to the root `<div>` inside the `<form>`. */
interface DynamicFormProps extends Omit<BoxProps, 'children' | 'ref' | 'component' | 'onSubmit' | 'onChange' | 'columns' | 'onKeyDown' | 'onBlur'> {
    /** Declarative description of every field to render, in order. */
    fields: DynamicFieldConfig[];
    /** Called with the form's values on a valid submit. Return a string, or throw, to show it as an error. */
    onSubmit: (data: FieldValues, event?: React.BaseSyntheticEvent) => void | string | null | undefined | Promise<void | string | null | undefined>;
    /**
     * react-hook-form resolver (e.g. `zodResolver(schema)`); its messages show on the fields. It adds to the built-in checks
     * (required, allowed options, text length, email, number, files and the rest), which run first: a value the form already
     * refuses is not passed on to it. To use only this resolver, set `replaceBuiltInResolver`.
     */
    resolver?: Resolver<FieldValues>;
    /**
     * The named opt-out: with a `resolver`, skip the built-in checks so the `resolver` alone decides. Every check the
     * built-in resolver makes is then yours to make (and the server's). Logged to the console in development. Ignored
     * without a `resolver`. @default false
     */
    replaceBuiltInResolver?: boolean;
    /**
     * Lets a page beside the form (a live preview) see the draft values. Called once at the start with the starting values,
     * then after every change, also when Cancel puts the saved values back and when a refresh of `fields` changes them. It
     * receives all the values as they stand, including text that is not valid yet, as a fresh object each time, and
     * handing them over changes nothing: the fields stay draft fields, nothing is saved, and the callback is not delayed (a page that wants a
     * delay adds its own).
     */
    onValuesChange?: (values: FieldValues) => void;
    /** Keeps the submit button disabled until the form is changed and valid. @default true */
    requireDirtyAndValid?: boolean;
    /** Shows the built-in submit button. @default true */
    showSubmitButton?: boolean;
    /**
     * In a form that starts in view: shows a Save and a Cancel button beside the field (or step text, or drawer title) that is
     * open on its own. Off by default: Enter, Ctrl or Cmd with Enter, Escape and a click away already save and cancel, and
     * nothing else is drawn. The buttons use `submitLabel` and `cancelLabel`, are out of the tab order (Tab still leaves the
     * field and saves it) and keep focus in the field when pressed.
     * @default false
     */
    showFieldActions?: boolean;
    /**
     * Shows every field as a read-only value formatted for its type (a details panel; pass
     * `showSubmitButton={false}` to drop the button). A field's own `readOnly` overrides this per field. Default `false`.
     */
    readOnly?: boolean;
    /**
     * Number of columns the fields are laid out in from the `sm` breakpoint up (always one on
     * narrower screens). One suits a narrow container such as a drawer or a sign-in form; a field
     * with `fullWidth` spans the whole row in a two-column form.
     * @default 1
     */
    columns?: 1 | 2;
    /** How the groups look: a plain header, the arrow, which groups start open, and the fields stacked in one column. */
    groups?: DynamicFormGroupOptions;
    /**
     * Label of the submit button (the Save button when `startsInView`).
     * @default 'Submit' ('Save' when `startsInView`)
     */
    submitLabel?: string;
    /**
     * The form starts in view mode: the values shown as text, each field edited on its own when clicked, with its own Save and
     * Cancel beside it. There is no Edit button; a page that wants every field open at once controls `editing`, and then the
     * form-level Save and Cancel go in a `DetailsDrawer`'s bar when it sits in one. `false` is a plain form that opens in edit
     * mode with a Submit button. Replaces `readOnly` and `showSubmitButton`.
     * @default true
     */
    startsInView?: boolean;
    /**
     * Turns the whole-form edit mode (every field an input, with the form's Save and Cancel) on or off when the form starts in
     * view. There is no Edit button, so this is the only way into it: a page that wants it holds this state itself.
     */
    editing?: boolean;
    /** Called when edit mode starts (`true`) or ends (`false`). */
    onEditingChange?: (editing: boolean) => void;
    /** Where the form's Save and Cancel (and Delete) buttons are drawn, such as a `DetailsDrawer` footer element. Under the fields when left out. */
    actionsTarget?: HTMLElement | null;
    /** @default 'Cancel' */
    cancelLabel?: string;
    /**
     * A Cancel button next to the submit button in a normal form (not the Edit-mode Cancel, which every form that starts in view
     * has). Its words come from `cancelLabel`; it is disabled while a save or a delete runs. Without it there is no Cancel.
     */
    onCancel?: () => void;
    /**
     * How a normal form's buttons sit. `'inline'` (default): Cancel then the submit button in one row, the submit button
     * keeping the rest of the width. `'split'`: Delete (with `onDelete`, behind its confirmation) at the start, Cancel and
     * Save together at the end, wrapping when narrow. Ignored by a form that starts in view, whose buttons go in the drawer bar.
     * @default 'inline'
     */
    actionsLayout?: 'inline' | 'split';
    /**
     * The look of a normal form's button row. `'plain'` (default): the row alone. `'card'`: a card that sticks to the bottom
     * of the screen while the form scrolls, with a border, a shadow and the paper colour, so Save is always in reach (the
     * blog form's bar). Works with either `actionsLayout`. Ignored by a form that starts in view.
     * @default 'plain'
     */
    actionsBar?: 'plain' | 'card';
    /** How Delete asks first: `'dialog'` (default) or inline, where the button sits, using `deleteLabels` (not `message`). */
    deleteConfirm?: 'dialog' | 'inline';
    /**
     * A panel the page draws beside the fields, such as a live preview (see `onValuesChange`). From `md` up it is a second
     * column, sticky below `asideStickyOffset`; below it, it stacks under the fields. The button row stays under both.
     * Made for a page-wide form, not a drawer.
     */
    aside?: ReactNode$1;
    /**
     * With `aside`: the height of anything fixed or sticky above the form, such as a top bar, as a number of px or a CSS
     * length. The panel sticks below it and is shorter by the same amount.
     * @default 0
     */
    asideStickyOffset?: number | string;
    /** Adds a Delete button, behind a confirmation, to a form that starts in view, or to a plain form with `actionsLayout="split"`. Return a string, or throw, to show an error. */
    onDelete?: () => void | string | null | undefined | Promise<void | string | null | undefined>;
    /** The Delete button and its confirmation. */
    deleteLabels?: DynamicFormDeleteLabels;
    /** The confirmation a field's `effectPreview` shows before its change is saved. */
    effectPreviewLabels?: DynamicFormEffectPreviewLabels;
    /** Text of the Save or submit button while it runs, beside the spinner (such as "Saving…"). */
    pendingLabel?: string;
    /**
     * Text a polite live region announces after a successful save ("Phase saved").
     * A message returned by `onSubmit` is announced as it is.
     * @default 'Saved' (in a form that starts in view; a plain form says nothing unless set)
     */
    savedMessage?: string;
    /**
     * Text announced when a save is refused because a field is invalid ("Check the highlighted fields"); focus moves to
     * the first field with an error either way. The first field error's own message is announced when left out, then
     * "Some fields need your attention".
     */
    invalidMessage?: string;
}

/** The widgets a content field can ask for: the editor widgets of a content model's generated editor. */
type ContentFieldWidget = 'text' | 'textarea' | 'richtext' | 'url' | 'date' | 'number' | 'switch' | 'select' | 'choice' | 'icon' | 'color' | 'image' | 'status' | 'copy-text' | 'progress' | 'timeline-date' | 'people' | 'item-ref' | 'item-ref-list' | 'list' | 'gallery' | 'group';
/**
 * Says in one sentence what a change to this field does elsewhere in the content ("Moves Phase 3 from position 3 to 5"). It
 * hears the new value, the saved one, the content as it would be after the change, and the concrete dotted path of the field
 * that changed (`phases.2.start` for a field of a list's row). Return nothing when the change has nothing to warn about.
 */
type ContentEffectPreview = (next: unknown, previous: unknown, content: Record<string, unknown>, path: string) => string | null | undefined;
/** One option of a `status` (with the colour of its label) or of a `progress` (one item of the checklist). */
interface ContentFieldColoredOption {
    value: string;
    label: string;
    color?: LabelColor;
}
/** What every content field says about itself, whatever its widget. */
interface ContentFieldConfigBase {
    /** The dotted path of the value in the content (`title`, `address.city`); a list's element is `cards.*`. */
    path: string;
    label: string;
    help?: string;
    placeholder?: string;
    required: boolean;
    /** The accordion the field is shown in. */
    group: string;
    /** Lower first inside its group; `null` keeps the order given. */
    order: number | null;
    hidden: boolean;
    readOnly: boolean;
    defaultValue?: unknown;
    /** Shown with Apply and Cancel before a change to this field is saved; see `ContentEffectPreview`. */
    effectPreview?: ContentEffectPreview;
}
/**
 * One field of a content type's generated editor, typed by shape so any content model that describes its fields this way
 * can use the adapter (a sections SDK's `describeFields` output, for one). The library does not import that model.
 */
type ContentFieldConfig = ContentFieldConfigBase & ({
    widget: 'text' | 'textarea' | 'richtext' | 'url' | 'date';
    minLength?: number;
    maxLength?: number;
    rows?: number;
} | {
    widget: 'number';
    min?: number;
    max?: number;
    integer: boolean;
} | {
    widget: 'switch';
} | {
    widget: 'select';
    options: {
        value: string;
        label: string;
        icon?: string;
    }[];
} | {
    widget: 'choice';
    options: {
        value: string;
        label: string;
        icon?: string;
    }[];
} | {
    widget: 'icon';
} | {
    widget: 'color';
    options?: {
        value: string;
        label: string;
        icon?: string;
    }[];
} | {
    widget: 'image';
} | {
    widget: 'status';
    options: ContentFieldColoredOption[];
} | {
    widget: 'copy-text';
} | {
    widget: 'progress';
    options: ContentFieldColoredOption[];
} | {
    widget: 'timeline-date';
    precisions?: ('year' | 'about' | 'month' | 'day')[];
    range: boolean;
}
/** Reserved for a person: the value is a person's id. The library has no person picker yet, so it is drawn as a text field. */
 | {
    widget: 'people';
} | {
    widget: 'item-ref';
    allowedTypeKeys: string[];
} | {
    widget: 'item-ref-list';
    allowedTypeKeys: string[];
    min?: number;
    max?: number;
} | {
    widget: 'list';
    item: ContentFieldConfig;
    min?: number;
    max?: number;
}
/**
 * A list of pictures drawn as one gallery (many files dropped at once, a row each). `item` is the picture: a group with an `image`
 * (an asset reference) and an `alt`, and optionally a `title`, a `caption` and a `credit` group (`label`, `href`).
 */
 | {
    widget: 'gallery';
    item: ContentFieldConfig;
    min?: number;
    max?: number;
} | {
    widget: 'group';
    fields: ContentFieldConfig[];
});
/** The words of the checks the adapter adds. Any left out are English. */
interface ContentFieldMessages {
    tooShort?: (label: string, min: number) => string;
    tooLong?: (label: string, max: number) => string;
    notUrl?: (label: string) => string;
    notNumber?: (label: string) => string;
    notWhole?: (label: string) => string;
    belowMin?: (label: string, min: number) => string;
    aboveMax?: (label: string, max: number) => string;
    invalidDate?: (label: string) => string;
    dateOutOfRange?: (label: string, min: string, max: string) => string;
    notAnOption?: (label: string) => string;
    /** A text, Markdown or web address (`url`) field holding only spaces. */
    blank?: (label: string) => string;
}
/** How `fieldConfigsToDynamicFields` builds the form. Everything is optional. */
interface FieldConfigAdapterOptions {
    /** The content being edited; each field starts from the value at its path, else from its `defaultValue`. */
    values?: Record<string, unknown>;
    /** Changes to the built field, by path, applied last (a slug that `follows` the title, a callback, chips for tags). */
    overrides?: Record<string, Partial<DynamicFieldConfig>>;
    /** The editor a `richtext` field writes in (the library's `MarkdownEditor`); without it, a raw Markdown box. */
    markdownEditor?: MarkdownEditorComponent;
    /** The app's glossary: the editor of every Markdown field offers its terms. */
    markdownGlossary?: MarkdownGlossary;
    /** Turns on images in `richtext` fields: stores the file and returns its address. */
    onUploadImage?: (file: File) => Promise<string>;
    /** Every icon an `icon` field offers, by name (`solar:star-bold`); the page owns the list and the icon data. */
    iconNames?: readonly string[];
    /** The picture library and upload every `image` field uses. Without it the picker has nothing to choose from. */
    assets?: AssetPickerSource;
    /**
     * The items an `item-ref` or `item-ref-list` field offers: called once per field with its path and allowed type keys
     * (empty means every block type), it returns that field's source, which lists only the allowed, reusable items.
     */
    itemRefs?: (field: {
        path: string;
        allowedTypeKeys: string[];
    }) => ItemRefSource;
    /** Draws a `list` of plain `text` rows (tags) as one chips field instead of rows. @default false */
    textListsAsChips?: boolean;
    /** The words of the checks. */
    messages?: ContentFieldMessages;
    /** The words of the copy button of every `copy-text` field. Without them the value shows with no copy button. */
    copyLabels?: DynamicFieldCopyLabels;
    /** The words of every `timeline-date` field (the precision buttons, the range, the problems). Any left out are English. */
    timelineDateLabels?: DynamicFieldConfig['timelineDateLabels'];
    /** The words that say how far a `progress` field is ("3 of 5 done"). Without them it reads "3 / 5". */
    progressLabel?: (done: number, total: number) => string;
    /**
     * A text, Markdown or web address (`url`) field holding only spaces is refused, the field's label in the message
     * (`messages.blank`). Rows of a list of texts and fields inside a group too. @default true
     */
    refuseBlankText?: boolean;
    /**
     * The text paths written as Markdown (`summary`, `items.*.body`; a list's rows are `items.*`), usually read from the
     * content type's editor settings. Each becomes the same Markdown field: the `markdownEditor`, no switch to raw text, six
     * rows and the `markdownHelp`, with its own label, limit and starting value kept. `overrides` still win.
     */
    markdownPaths?: readonly string[];
    /** The help under a `textarea` or `richtext` field without its own, and under a field named in `markdownPaths`. Without it, English. */
    markdownHelp?: string;
    /** The words of every `gallery` field (drop zone, buttons, messages). Without them, English. */
    galleryLabels?: Partial<GalleryLabels>;
    /**
     * Draws a preview of a gallery's pictures above its rows (the library's `ImageCarousel`, for one). Passed in so the form pulls no
     * carousel into every page.
     */
    renderGalleryPreview?: (images: GalleryImage[]) => ReactNode$1;
    /** The words every `list` field uses (add, remove, move, full...). Without them, the list field's own English. */
    listLabels?: Partial<ListFieldLabels>;
    /**
     * The words of a bullet list (a top-level `list` of plain texts with no count or length rule): the add and remove
     * words come from `listLabels` when it is given, and any word set here wins. Without them, the checklist's English.
     */
    bulletLabels?: ChecklistLabels;
    /** Names an untitled row of a list by its place (`index` starts at 0). @default (index) => `Item ${index + 1}` */
    rowNumber?: (index: number) => string;
}

/** A place that uses an item: a page or another block. */
interface CmsItemUsage {
    /** Unique in the list. */
    id: string;
    title: string;
    kind: 'page' | 'block';
    /** Where the place opens, for a link. */
    href?: string;
    /** For a page: where visitors see it (`/` for the home page), so the preview can open it. */
    path?: string;
}
/** Everything the panel opens an item with. Plain data: it may come from a server. */
interface CmsItemEditorState {
    item: {
        id: string;
        title: string;
        typeKey: string;
        /** The type's name in words ("Hero"). */
        typeLabel: string;
        /** `false`: one content serves every language, so there are no language tabs. */
        translatable: boolean;
    };
    /** The language this state is for. */
    language: string;
    /** The newest saved version of this entry, which the next save is based on; `null` when none exists yet. */
    baseVersion: number | null;
    /** The newest version's status, `null` when there is none. */
    status: 'draft' | 'published' | null;
    /** The type's field descriptions: the form is built from these alone. */
    fields: ContentFieldConfig[];
    content: Record<string, unknown>;
    /** `own`: this entry's newest version; `english`: a language with no entry starts from English; `empty`: nothing yet. */
    startedFrom: 'own' | 'english' | 'empty';
    /** Only some callers (owners) may delete. */
    canDelete: boolean;
    /** Every place the item is used. */
    usedIn: CmsItemUsage[];
    /** The `richtext` text paths written in Markdown (`summary`, `items.*.body`); they use the panel's `markdownEditor`. */
    markdownPaths?: string[];
    /** The picture shown while the item's own `image` is empty, so the editor shows what visitors see. */
    defaultImage?: {
        src: string;
        alt: string;
    };
}
/** One field problem of a refused save: the dotted path (`items.1.title`) and what is wrong. */
interface CmsItemIssue {
    path: string;
    message: string;
    /** For a refused reference: why, so `words.referenceReasons` can say it. */
    code?: 'missing' | 'not-reusable' | 'cycle';
}
/** Why an operation did nothing. Raw errors never reach the panel; each refusal says what the screen needs. */
type CmsItemRefusal = {
    ok: false;
    kind: 'stale';
    newerVersion: number;
    changedBy: string | null;
} | {
    ok: false;
    kind: 'invalid';
    issues: CmsItemIssue[];
} | {
    ok: false;
    kind: 'in-use';
    places: CmsItemUsage[];
} | {
    ok: false;
    kind: 'not-found';
} | {
    ok: false;
    kind: 'forbidden';
} | {
    ok: false;
    kind: 'failed';
};
/** What every operation answers: its value, or a typed refusal. */
type CmsItemResult<T> = {
    ok: true;
    value: T;
} | CmsItemRefusal;
/** The operations of one content item. A site maps its auth-guarded server actions to these. */
interface CmsItemSource {
    /** The item in a language, ready for the form. */
    load: (itemId: string, language: string) => Promise<CmsItemResult<CmsItemEditorState>>;
    /** Saves `content` as a new draft on `baseVersion` (`null`: the entry has none yet); a stale base is refused. */
    saveDraft: (itemId: string, language: string, content: Record<string, unknown>, baseVersion: number | null) => Promise<CmsItemResult<CmsItemEditorState>>;
    /** Makes `version` (the entry's newest) the live one. */
    publish: (itemId: string, language: string, version: number) => Promise<CmsItemResult<CmsItemEditorState>>;
    /**
     * Opens the site with the editor's drafts showing (the site's preview switch). Left out, the panel has no Preview.
     * Called with the state the panel shows, whose `usedIn` places (and their `path`) say which page to open.
     */
    preview?: (itemId: string, language: string, state: CmsItemEditorState) => void;
    /** Deletes the item. Left out, the panel has no Delete. */
    remove?: (itemId: string) => Promise<CmsItemResult<void>>;
    /** The picture library and upload the item's `image` fields use. Left out, those fields have nothing to choose from. */
    assets?: AssetPickerSource;
    /** The items a reference field offers, in the language being edited. */
    itemRefs?: (field: {
        path: string;
        allowedTypeKeys: string[];
    }, language: string) => ItemRefSource;
}
/**
 * Every word of the panel, and every one required: the panel hands words down to the forms, pickers and drawer, so a word left
 * out would let an English default reach the screen. Nested labels are required in full here, though the standalone
 * components they come from keep optional labels with English defaults.
 */
interface CmsItemEditorWords {
    /** The accessible name of the language tabs. */
    languageTabs: string;
    /** A language's name, by code. */
    languages: Record<string, string>;
    notTranslated: string;
    /** Shown instead of the form when every field of the item is hidden: the block has nothing to edit yet. */
    noContent: string;
    startedFromEnglish: string;
    startedEmpty: string;
    defaultImage: {
        title: string;
        alt: string;
    };
    loading: string;
    /**
     * Said above the item when it has not come after 15 seconds ("This is taking longer than usual"), with a button to try again (`reload`). The
     * bar is then gone and the panel usable. Left out, a slow load keeps the bar and says nothing more.
     */
    loadSlow?: string;
    /** The accessible name of the drawer's loading bar while the panel loads or saves ("Saving" in English). */
    loadingBar: string;
    status: {
        published: (version: number) => string;
        draft: (version: number) => string;
        none: string;
    };
    usedOn: (count: number) => string;
    saveDraft: string;
    savingDraft: string;
    /** The Preview button, beside Save draft and Publish. */
    preview: string;
    publish: string;
    publishing: string;
    /** Beside the form while the draft has edits the server has not seen. */
    unsaved: string;
    /** After Save draft succeeded. */
    draftSaved: string;
    /** After Publish succeeded. */
    published: string;
    /** The form's own message when one field's edit went into the draft. */
    changeAdded: string;
    /** The Undo button, beside the form while the draft has changes the editor can take back. */
    undo: string;
    /** Announced after Undo took a change back. */
    undone: string;
    /** The confirmation a field's effect preview asks before a change applies. */
    effectPreview: {
        title: string;
        confirm: string;
        cancel: string;
    };
    invalidFields: string;
    reload: string;
    /** A stale save: the newer version and who saved it (when known). */
    stale: (version: number, changedBy: string | null) => string;
    /** The start of an invalid refusal, before the fields it names. */
    invalid: string;
    /** Why a reference was refused. */
    referenceReasons: Record<'missing' | 'not-reusable' | 'cycle', string>;
    /** A refusal that has no detail of its own. */
    refusals: {
        forbidden: string;
        notFound: string;
        failed: string;
    };
    delete: Required<DynamicFormDeleteLabels>;
    whereUsed: {
        title: (itemTitle?: string) => string;
        message: (count: number) => string;
        open: (usage: {
            title: string;
        }) => string;
        page: string;
        block: string;
    };
    /** The words of the form's field checks. Every one is given, so no English default can reach the screen. */
    checks: Required<ContentFieldMessages>;
    /**
     * The words of every list: the add, move and remove buttons and their announcements, the limits, a row's title when it has none
     * (`row`), and the drag handle and its announcement for a list drawn as rows. Every one is given.
     */
    list: Omit<ListFieldLabels, 'edit'> & {
        row: (index: number) => string;
        dragHandle: (title: string) => string;
        pickedUp: (title: string) => string;
    };
    /** The words of the picture picker. Every one is given. */
    assets: AssetSourceLabels;
    /** The words of the reference pickers. Every one is given. */
    references: ItemRefPickerLabels;
    /** How a switch shows its value in view mode (`Yes` and `No`). */
    booleans: {
        true: string;
        false: string;
    };
    /** The help under a Markdown field. */
    markdownHelp: string;
    /** The words of a `gallery` field (drop zone, buttons, messages). Left out, English. */
    gallery?: Partial<GalleryLabels>;
}
/** @deprecated Renamed `CmsItemEditorWords`: `CmsItemPanel` is gone and the editor is what is left. The same type. */
type CmsItemPanelWords = CmsItemEditorWords;
/**
 * What the CMS item editor (the details drawer's content mode, `ItemDetails` with `contentItem`) needs: the item, where it is loaded
 * from and saved to, the languages, and the site's words and pickers.
 */
interface CmsItemEditorOptions {
    /** The item to edit. */
    itemId: string;
    /** What the editor loads, saves, publishes and deletes through; a site maps its server actions to it. */
    source: CmsItemSource;
    /** The languages offered as tabs; with one, there are no tabs. */
    languages: string[];
    /** The language the editor opens in. @default the first of `languages` */
    defaultLanguage?: string;
    /** Every word of the editor, in the site's language. */
    words: CmsItemEditorWords;
    /** The editor `richtext` fields write in (the library's `MarkdownEditor` from `/lab`), passed in so this bundle takes no optional peer dependency. */
    markdownEditor?: MarkdownEditorComponent;
    /** The app's glossary: the editor of every Markdown field offers its terms, and writes the pick as a link. */
    glossary?: MarkdownGlossary;
    /**
     * Draws a preview of the pictures of a `gallery` field above its rows (the library's `ImageCarousel` from `/motion`), passed in so
     * this bundle pulls no carousel in. Without it a gallery shows its rows only.
     */
    renderGalleryPreview?: FieldConfigAdapterOptions['renderGalleryPreview'];
    /** After the item was deleted. */
    onDeleted?: () => void;
}

/**
 * A page's details in every language: what search results, link previews and the browser tab show. Typed here by its
 * shape, so the library needs no CMS package: a site passes its own page metadata as it is.
 */
interface PageDetailsValue {
    /** The page's title, by language code. */
    titles: Partial<Record<string, string>>;
    /** The page's description, by language code. */
    descriptions: Partial<Record<string, string>>;
    /** The picture shown when the page is shared (an asset id, or an old path), the same in every language. `null` uses the site's default. */
    shareImage: string | null;
    /** The share picture's alternative text, by language code. */
    shareImageAlts: Partial<Record<string, string>>;
}
/** The most characters each text may have. A UX limit only: the server must cap too. */
interface PageDetailsLimits {
    /** @default 120 */
    title?: number;
    /** @default 300 */
    description?: number;
    /** @default 200 */
    shareImageAlt?: number;
}
/**
 * Every word of the form, and every one required, so no English default reaches a screen in another language. Build them
 * with `createPageDetailsFormWords(catalog)` from `@littlebranches/giselle-mui/cms-words`, then override any you like.
 */
interface PageDetailsFormWords {
    /** A language's name, by code; a code with no name shows as it is. */
    languages: Record<string, string>;
    /** The title field's label, from the language's name. */
    title: (language: string) => string;
    /** The description field's label, from the language's name. */
    description: (language: string) => string;
    /** The share picture's label. */
    shareImage: string;
    /** Under the share picture: what it is for, and that empty uses the site's default picture. */
    shareImageHelp: string;
    /** The alternative text field's label, from the language's name. */
    shareImageAlt: (language: string) => string;
    /** Under the required language's alternative text: it is needed once a picture is chosen. */
    shareImageAltHelp: string;
    /** An empty required field, from its label. */
    required: (label: string) => string;
    /** A text over its limit, from its label and the limit. */
    tooLong: (label: string, max: number) => string;
    /** The Save button. */
    save: string;
    /** The Save button while the save runs. */
    saving: string;
    /** Announced after a save succeeded. */
    saved: string;
    /** Announced when Save is refused because a field is invalid. */
    invalidFields: string;
    /** The words of the picture picker. */
    assets: AssetPickerLabels;
}

/** The most characters of each text when the site passes no limits of its own. */
declare const DEFAULT_PAGE_DETAILS_LIMITS: Required<PageDetailsLimits>;

/** Everything the panel opens a page's layout with. Plain data: it may come from a server. */
interface CmsLayoutEditorState {
    /** The page whose layout this is. */
    pageKey: string;
    /** The sections in order, as the newest saved version holds them (none when the page has no layout yet). */
    sections: PageLayoutSection[];
    /** The newest saved version, which the next save is based on; `null` when the page has none yet. */
    baseVersion: number | null;
    /** The newest version's status, `null` when there is none. */
    status: 'draft' | 'published' | null;
    /** The templates "Add a section" offers, plus any the page already uses. */
    templates: PageLayoutTemplate[];
    /** The block types, for their names in the "add a block" picker. */
    blockTypes: PageLayoutBlockType[];
    /** The items the sections hold, by id. */
    items: Record<string, PageLayoutItem>;
    /** Where the editor's preview of this layout opens; `null`: the layout has no preview, so the panel shows no Preview. */
    previewPath?: string | null;
}
/** The values a coded issue is about (a section key, a slot key, a count), for its sentence. */
type CmsLayoutIssueParams = Record<string, string | number | boolean>;
/** The slot-rule codes the panel words itself (`words.issues`); any other code reads `words.issues.other`. */
type CmsLayoutIssueCode = 'layout-template-unknown' | 'layout-slot-unknown' | 'layout-item-missing' | 'layout-type-not-allowed' | 'layout-slot-max' | 'layout-slot-min' | 'layout-section-duplicate' | 'layout-invalid';
/**
 * One problem of a refused save or publish: where it is (a dotted path) and what is wrong, as a stable `code` with its
 * `params`, which the panel words in its own language. `message` is shown only for an issue with no `code`.
 */
interface CmsLayoutIssue {
    path: string;
    code?: string;
    params?: CmsLayoutIssueParams;
    message?: string;
}
/**
 * Why an operation did nothing. Raw errors never reach the panel; each refusal says what the screen needs. The kinds are
 * the item panel's, so the same server actions' answers fit; `in-use` does not happen to a layout and reads as `failed`.
 */
type CmsLayoutRefusal = {
    ok: false;
    kind: 'stale';
    newerVersion: number;
    changedBy: string | null;
} | {
    ok: false;
    kind: 'invalid';
    issues: CmsLayoutIssue[];
} | {
    ok: false;
    kind: 'in-use';
    places?: unknown;
} | {
    ok: false;
    kind: 'not-found';
} | {
    ok: false;
    kind: 'forbidden';
} | {
    ok: false;
    kind: 'failed';
};
/** What every operation answers: its value, or a typed refusal. */
type CmsLayoutResult<T> = {
    ok: true;
    value: T;
} | CmsLayoutRefusal;
/** The operations of one page's layout. A site maps its auth-guarded server actions to these. */
interface CmsLayoutSource {
    /** The page's newest layout, with the templates, block types and items the editor draws. */
    load: (pageKey: string) => Promise<CmsLayoutResult<CmsLayoutEditorState>>;
    /** Saves `sections` as a new draft on `baseVersion` (`null`: the page has none yet); a stale base is refused. */
    saveDraft: (pageKey: string, sections: PageLayoutSection[], baseVersion: number | null) => Promise<CmsLayoutResult<CmsLayoutEditorState>>;
    /** Makes `version` (the page's newest) the live one; a slot below its minimum is refused with coded issues. */
    publish: (pageKey: string, version: number) => Promise<CmsLayoutResult<CmsLayoutEditorState>>;
    /** The reusable items of the given types a slot can take, matching what was typed. Left out, "add a block" offers none. */
    reusableItems?: (pageKey: string, typeKeys: string[], query: string) => Promise<CmsLayoutResult<PageLayoutItem[]>>;
    /** Makes a new, empty block of a type; the panel puts it in the slot it was asked for. Left out, none can be made. */
    createBlock?: (pageKey: string, typeKey: string) => Promise<CmsLayoutResult<PageLayoutItem>>;
}
/**
 * Every word of the panel, and every one required, so a word left out is a type error instead of English on the screen.
 * The save model's words (status, unsaved, saved, published, stale, refusals) read as the item panel's do.
 */
interface CmsLayoutPanelWords {
    /** Every word of the layout editor inside the panel. */
    editor: PageLayoutEditorLabels;
    /** The accessible name of the placeholder while the layout loads. */
    loading: string;
    status: {
        published: (version: number) => string;
        draft: (version: number) => string;
        none: string;
    };
    /** Beside the editor while the layout has changes the server has not seen. */
    unsaved: string;
    /** After Save draft succeeded. */
    draftSaved: string;
    /** After Publish succeeded. */
    published: string;
    /** After a new block was made and put in its slot. */
    blockCreated: string;
    /** The button after `blockCreated` that saves the layout and opens the new block. */
    openNewBlock: string;
    /** The button of a stale save's notice that loads the newer version. */
    reload: string;
    /** A stale save: the newer version and who saved it (when known). */
    stale: (version: number, changedBy: string | null) => string;
    /** The start of an invalid refusal, before the problems it names. */
    invalid: string;
    /** A refusal that has no detail of its own. */
    refusals: {
        forbidden: string;
        notFound: string;
        failed: string;
    };
    /**
     * A coded issue of a refused save or publish, as a sentence. Each is given the issue's `params`, with `section` and
     * `slot` already put in words (the section's title, the slot's label); `other` is for a code the panel does not know.
     */
    issues: Record<CmsLayoutIssueCode, (params: CmsLayoutIssueParams) => string> & {
        other: string;
    };
}
/** Props for `CmsLayoutPanel`. Native attributes, `sx` and `ref` go to its root `<div>`. */
interface CmsLayoutPanelProps extends Omit<StackProps, 'children' | 'ref'> {
    /** The page whose layout is edited. */
    pageKey: string;
    /** What the panel loads, saves, publishes and creates blocks through; a site maps its server actions to it. */
    source: CmsLayoutSource;
    /** Every word of the panel, in the site's language. */
    words: CmsLayoutPanelWords;
    /**
     * Opens an item: one with no `href` in a slot, and a new block after the layout was saved (`words.openNewBlock`).
     * Left out, a new block has no Open button.
     */
    onOpenItem?: (item: PageLayoutItem) => void;
    /**
     * The layout as the page already has it (rendered on the server): the panel opens with it at once and does not load
     * it again. Ignored when it is for another page. Reload still loads through `source.load`.
     */
    initialState?: CmsLayoutEditorState;
    /** After a publish succeeded, with the published state (for example to refresh the page's server data). */
    onPublished?: (state: CmsLayoutEditorState) => void;
    /**
     * Opens the preview of the layout (the site turns its preview switch on and opens `state.previewPath`). Called after
     * unsaved changes were saved, with the saved state. Left out, or while `state.previewPath` is `null`, there is no Preview.
     */
    onPreview?: (state: CmsLayoutEditorState) => void;
    /** MUI sx forwarded to the root element. */
    sx?: SxProps<Theme>;
}

/**
 * The editor of one page's layout, around `PageLayoutEditor`, with the item panel's save model: the sections are a draft
 * saved on the version they were opened on, a stale save is refused naming the newer version and who saved it (with
 * Reload), and Publish and Preview save unsaved changes first. A new block is put in its slot and offered to open once
 * the layout is saved.
 *
 * @deprecated A page's sections are put in order in the page's details drawer (its sections as the drawer's children list), not on a
 * layout screen. Do not use this for new code; it stays until the page drawer replaces it on the sites.
 */
declare const CmsLayoutPanel: React__default.ForwardRefExoticComponent<CmsLayoutPanelProps & React__default.RefAttributes<HTMLDivElement>>;

/** What the dialog sends to make a page: the title as typed (trimmed) and the address it shows. */
interface CreatePageDraft {
    title: string;
    slug: string;
}
/**
 * One coded problem with a new page, typed here by its shape so the library needs no CMS package: the SDK's coded issue
 * fits as it is. The dialog writes the sentence from `code` and `params`, never from an English text.
 *
 * Codes the dialog words itself: `slug-reserved` and `slug-taken` (`params.slug`), `page-key-taken` (`params.pageKey`),
 * `wrong-format` (on the slug), `required` and `title-required`, and `too-big` (`params.maximum`). Any other code shows
 * `words.refused`.
 */
interface PageCheckIssue {
    /**
     * The field it is about: `'slug'`, or `'title'` (`'titles.en'` too); anything else (`'pageKey'`, `''`) is about the
     * whole page and shows above the buttons.
     */
    path: string;
    /** A stable code, such as `slug-taken`. */
    code: string;
    /** The values the sentence needs, such as `{ slug: 'about-us' }`. */
    params?: Record<string, string | number | boolean>;
}
/** What `onCreate` gives back: nothing when the page was made, or the problems it was refused for. */
type CreatePageResult = void | null | undefined | readonly PageCheckIssue[];
/** The most characters each text may have. A UX limit only: the server must cap too. */
interface CreatePageLimits {
    /** @default 120 */
    title?: number;
    /** @default 100 */
    slug?: number;
}
/**
 * Every word of the dialog, and every one required, so no English default reaches a screen in another language. Build
 * them with `createCreatePageDialogWords(catalog)` from `@littlebranches/giselle-mui/cms-words`.
 */
interface CreatePageDialogWords {
    /** The dialog's heading. */
    dialogTitle: string;
    /** The title field's label. */
    title: string;
    /** The address field's label. */
    slug: string;
    /** Under the address field: where the page will be, from the address shown. */
    slugHelp: (slug: string) => string;
    /** The Create button. */
    create: string;
    /** The Create button while the page is being made. */
    creating: string;
    /** The Cancel button. */
    cancel: string;
    /** An empty required field, from its label (`required`, `title-required`). */
    required: (label: string) => string;
    /** A text over its limit, from its label and the limit (`too-big`). */
    tooLong: (label: string, max: number) => string;
    /** An address that is not lowercase words joined by single hyphens (`wrong-format`). */
    slugFormat: string;
    /** An address a fixed part of the site uses (`slug-reserved`), from the address. */
    slugReserved: (slug: string) => string;
    /** An address another page uses (`slug-taken`), from the address. */
    slugTaken: (slug: string) => string;
    /** The page key made for the page is taken (`page-key-taken`), from the key: trying again makes a new one. */
    pageKeyTaken: (pageKey: string) => string;
    /** A refusal with a code the dialog has no words for. */
    refused: string;
    /** `onCreate` threw: the page was not made (a lost connection, say). */
    failed: string;
}
/** Props for `CreatePageDialog`. Native attributes, `sx` and `ref` go to the MUI `Dialog`'s root. */
interface CreatePageDialogProps extends Omit<DialogProps, 'open' | 'onClose' | 'children' | 'onSubmit'> {
    /** Whether the dialog is open. */
    open: boolean;
    /** Called by Cancel, Escape or a click outside (not while the page is being made), and after the page was made. */
    onClose: () => void;
    /**
     * Suggests an address from the title (the SDK's `suggestPageSlug`, or the library's `slugify`); the address follows
     * the title until it is changed by hand. Cut to `limits.slug` with no hyphen left at the end.
     */
    suggestSlug: (title: string) => string;
    /**
     * The site's own checks of a draft, run on every change: the SDK's `checkNewPage(draft, { reservedSlugs })`, say. Pure:
     * it must not call a server. Its problems show on their fields and keep Create disabled.
     */
    check?: (draft: CreatePageDraft) => readonly PageCheckIssue[];
    /**
     * Makes the page. Resolve with nothing when it was made (navigate from here), or with the problems it was refused for
     * (an address another page took, say): they show on their fields. A throw shows `words.failed`.
     */
    onCreate: (draft: CreatePageDraft) => CreatePageResult | Promise<CreatePageResult>;
    /** The most characters of the title and the address; pass the CMS's own limits. Any left out use the defaults. */
    limits?: CreatePageLimits;
    /** Every word of the dialog, in the site's language. */
    words: CreatePageDialogWords;
    /** MUI sx forwarded to the dialog's root. */
    sx?: SxProps<Theme>;
}

/**
 * "New page": a title and an address suggested from it (it follows the title until it is changed by hand). The site's
 * pure checks run on every change; `onCreate` makes the page or answers with the coded problems it was refused for (a
 * reserved or taken address), which show on their fields in the site's words.
 */
declare const CreatePageDialog: React$1.ForwardRefExoticComponent<Omit<CreatePageDialogProps, "ref"> & React$1.RefAttributes<HTMLDivElement>>;

/** The most characters of the title and the address when the site passes no limits of its own (the CMS's limits). */
declare const DEFAULT_CREATE_PAGE_LIMITS: Required<CreatePageLimits>;

/**
 * DynamicForm — renders a whole form from a `fields` config: derives
 * `useForm` default values, lays fields out in a responsive grid (two columns, or one with `columns={1}`), groups
 * them into collapsible accordion sections (first one expanded) whenever
 * any field names a `group`, and wires a submit button. Built entirely on
 * top of this library's own `Form`/`DynamicField` — it does not
 * reimplement react-hook-form wiring itself.
 *
 * @example
 * <DynamicForm
 *   fields={[
 *     { name: 'firstName', type: 'text', label: 'First name', group: 'Profile' },
 *     { name: 'country', type: 'select', label: 'Country', options: [...], group: 'Profile' },
 *   ]}
 *   onSubmit={(data) => console.log(data)}
 * />
 *
 * **Quality status (18 Sep 2026):** DoD 21/27 · Best practices not yet audited
 */
declare const DynamicForm: React$1.ForwardRefExoticComponent<DynamicFormProps & React$1.RefAttributes<HTMLDivElement>>;

/**
 * The most fields a details drawer can have and still show plain headings instead of accordions (`groups.accordionAbove`). Not
 * counted: the title, the description and the Steps list.  `DRAWER_GROUPS` uses it, so every drawer shows plain headings at 6 fields or fewer.
 */
declare const DRAWER_ACCORDION_LIMIT = 6;
/**
 * The group options every details drawer starts from, so their accordions look and behave the same. Only a list (Milestones, Steps) is an
 * accordion; every group of ordinary fields is open with a plain heading. Accordions start
 * collapsed, only one is open at a time, and they are drawn flush with the group title as a label (the way the FAQ's are). A
 * drawer adds what is its own (titles, the rows of a list) by spreading this, never by replacing it.
 */
declare const DRAWER_GROUPS: DynamicFormGroupOptions;

/**
 * Turns a content type's field descriptions into the `fields` of a `DynamicForm`: each widget becomes the form field
 * that edits it, `group` becomes the accordion, `order` sorts inside it, `hidden` fields are left out, `readOnly` shows
 * the value only, `required` and the widget's limits become checks, and the field starts from `options.values` (else
 * its default). `richtext` is a Markdown field and `url` a text field that must hold a full address. A widget the form
 * cannot draw yet is left out. `options.overrides` change any built field by its path.
 */
declare function fieldConfigsToDynamicFields(configs: readonly ContentFieldConfig[], options?: FieldConfigAdapterOptions): DynamicFieldConfig[];
/**
 * The submitted values of a form built by `fieldConfigsToDynamicFields`, back in the content's shape: a picked date as
 * `YYYY-MM-DD`, a number as a number (an empty one left out), laid over `base` (the content as it was), so a hidden
 * field and anything the form does not edit keep their values.
 */
declare function toContentValues(configs: readonly ContentFieldConfig[], data: Record<string, unknown>, base?: Record<string, unknown>): Record<string, unknown>;

/** The words of the adapter's checks, in English. */
declare const DEFAULT_CONTENT_FIELD_MESSAGES: Required<ContentFieldMessages>;

interface TableRowsSkeletonProps extends TableRowProps {
    /** Number of skeleton rows to render. @default 0 */
    rowCount?: number;
    /** Number of skeleton cells per row. @default 0 */
    cellCount?: number;
}

/**
 * Placeholder rows for a `TableBody` while its data loads. It renders sibling rows with no single
 * root element, so there is nothing for a ref to point to.
 *
 * @example
 * ```tsx
 * <TableBody>
 *   {loading ? <TableRowsSkeleton rowCount={5} cellCount={columns.length} /> : rows}
 * </TableBody>
 * ```
 */
declare function TableRowsSkeleton({ rowCount, cellCount, ...other }: TableRowsSkeletonProps): React$1.JSX.Element[];
declare namespace TableRowsSkeleton {
    var displayName: string;
}

interface TableRowFillerProps extends TableRowProps {
    /** Number of blank rows to render — usually `emptyRows(page, rowsPerPage, data.length)`. */
    emptyRows: number;
    /** Row height in px, used to size the blank filler row. */
    height?: number;
    /**
     * Column span for the filler cell — must match the number of columns in the table.
     * @default 9
     */
    colSpan?: number;
}

/**
 * A blank row that keeps a short last page as tall as the full pages before it.
 *
 * @example
 * ```tsx
 * <TableRowFiller
 *   colSpan={columns.length + 1}
 *   emptyRows={emptyRows(table.page, table.rowsPerPage, rows.length)}
 * />
 * ```
 */
declare const TableRowFiller: React__default.ForwardRefExoticComponent<Omit<TableRowFillerProps, "ref"> & React__default.RefAttributes<HTMLTableRowElement>>;

/**
 * Props for `EmptyContent`.
 */
interface EmptyContentProps extends Omit<React.ComponentProps<'div'>, 'title'> {
    /** Heading text. Defaults to `'No data'`; pass `''` to hide it. */
    title?: string;
    /** Supporting line rendered under the title. */
    description?: string;
    /**
     * Optional picture or icon rendered above the title. No built-in default —
     * a library can't assume an image asset exists in the consumer's app.
     */
    illustration?: ReactNode$1;
    /** Optional call-to-action rendered last, e.g. a `Button`. */
    action?: ReactNode$1;
    /** Renders the block on a soft tinted, dashed-bordered, rounded panel. */
    filled?: boolean;
    /** Props forwarded to the title and description `Typography` elements. */
    slotProps?: {
        title?: TypographyProps;
        description?: TypographyProps;
    };
    /** MUI sx prop: forwarded to root element. */
    sx?: SxProps<Theme>;
}

/**
 * A "nothing here yet" block, with an optional illustration, a muted title and description, and an
 * optional action.
 *
 * @example
 * ```tsx
 * <EmptyContent filled title="No orders yet" action={<Button>Create order</Button>} />
 * ```
 */
declare const EmptyContent: React__default.ForwardRefExoticComponent<Omit<EmptyContentProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/**
 * Props for `TableNoData`. Extends `TableRowProps`: `ref`, `sx` and any other
 * row props are forwarded to the root `<tr>`.
 */
interface TableNoDataProps extends TableRowProps {
    /** Renders the empty-state row only when `true`. */
    notFound: boolean;
    /** Column span for the single cell — must match the number of columns in the table. */
    colSpan: number;
    /** Props forwarded to inner slots. */
    slotProps?: {
        /** Forwarded to the inner `EmptyContent`; `filled` is fixed on. */
        emptyContent?: Omit<EmptyContentProps, 'filled'>;
    };
}

/**
 * TableNoData — a single full-width table row holding a filled `EmptyContent`,
 * shown when a table has no rows to display. Renders nothing unless `notFound`
 * is `true`, so it can sit in any table body without an extra conditional.
 *
 * @example
 * ```tsx
 * <TableBody>
 *   {dataFiltered.map((row) => <Row key={row.id} row={row} />)}
 *   <TableNoData
 *     notFound={!dataFiltered.length}
 *     colSpan={headCells.length + 1}
 *     slotProps={{ emptyContent: { title: 'No matches', description: 'Try another search.' } }}
 *   />
 * </TableBody>
 * ```
 */
declare const TableNoData: React__default.ForwardRefExoticComponent<Omit<TableNoDataProps, "ref"> & React__default.RefAttributes<HTMLTableRowElement>>;

/** `align` defaults to `left`. */
type TableHeadCellProps = Pick<TableCellProps, 'sx' | 'align'> & {
    /** Column id, passed to `onSort`. */
    id: string;
    label?: ReactNode$1;
    width?: CSSObject['width'];
    /**
     * Whether this cell is a sort control when `onSort` is given. Set `false` for a column that cannot be sorted; its
     * label stays plain.
     * @default true
     */
    sortable?: boolean;
    /**
     * A control drawn after the label, in the same cell and outside the sort control (a column menu button, say), so a
     * click on it does not sort.
     */
    adornment?: ReactNode$1;
};
type SortingProps = {
    /** Id of the sorted column. */
    orderBy?: string;
    order?: 'asc' | 'desc';
    /** Leave this out for plain labels that can't be sorted. */
    onSort?: (id: string) => void;
};
type SelectAllProps = {
    /** Used with `numSelected` to work out the select-all checkbox state. */
    rowCount?: number;
    numSelected?: number;
    /** Leave this out to hide the select-all column. */
    onSelectAllRows?: (checked: boolean) => void;
};
type SortableTableHeadProps = TableHeadProps & SortingProps & SelectAllProps & {
    headCells: TableHeadCellProps[];
};

/**
 * A header row for a hand-built MUI table, with optional sorting and a select-all checkbox.
 *
 * @example
 * ```tsx
 * <SortableTableHead
 *   headCells={columns}
 *   order={table.order}
 *   orderBy={table.orderBy}
 *   onSort={table.onSort}
 *   rowCount={rows.length}
 *   numSelected={table.selected.length}
 *   onSelectAllRows={(checked) => table.onSelectAllRows(checked, rows.map((row) => row.id))}
 * />
 * ```
 */
declare const SortableTableHead: React__default.ForwardRefExoticComponent<Omit<SortableTableHeadProps, "ref"> & React__default.RefAttributes<HTMLTableSectionElement>>;

/**
 * Props for `TableSelectedAction`.
 */
interface TableSelectedActionProps extends BoxProps {
    /** Total selectable rows — decides the select-all checkbox's checked/indeterminate state. */
    rowCount: number;
    /** How many rows are selected. The bar renders nothing when this is `0`. */
    numSelected: number;
    /** Called with the checkbox's new checked state when the select-all checkbox changes. */
    onSelectAllRows: (checked: boolean) => void;
    /** Optional bulk actions rendered at the end of the bar, e.g. a delete `IconButton`. */
    action?: ReactNode$1;
    /** Match a `size="small"` table's shorter header row. */
    dense?: boolean;
}

/**
 * TableSelectedAction — a bar that overlays a table's header row while rows
 * are selected: a select-all checkbox, an "N selected" count, and optional
 * bulk actions. Renders nothing when no rows are selected.
 *
 * Place it inside a `position: relative` container that also holds the table.
 * The bar takes the measured height of the first `thead` in that container,
 * so it always covers the header row exactly, whatever the header holds.
 *
 * @example
 * ```tsx
 * <Box sx={{ position: 'relative' }}>
 *   <TableSelectedAction
 *     numSelected={table.selected.length}
 *     rowCount={rows.length}
 *     onSelectAllRows={(checked) => table.onSelectAllRows(checked, rows.map((row) => row.id))}
 *     action={<IconButton aria-label="Delete selected">…</IconButton>}
 *   />
 *   <Table>…</Table>
 * </Box>
 * ```
 */
declare const TableSelectedAction: React__default.ForwardRefExoticComponent<Omit<TableSelectedActionProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

interface TablePagerProps extends TablePaginationProps {
    /** Shows the "Dense" density-toggle switch when true. */
    dense?: boolean;
    /** Called when the density switch is toggled — omit to hide the switch entirely. */
    onChangeDense?: (event: React.ChangeEvent<HTMLInputElement>) => void;
    /** MUI sx forwarded to the root `Box` (not the inner `TablePagination`). */
    sx?: SxProps<Theme>;
}

/**
 * A `TablePagination` with an optional density switch, for a hand-built MUI table.
 *
 * @example
 * ```tsx
 * <TablePager
 *   count={rows.length}
 *   page={table.page}
 *   onPageChange={table.onChangePage}
 *   rowsPerPage={table.rowsPerPage}
 *   onRowsPerPageChange={table.onChangeRowsPerPage}
 *   dense={table.dense}
 *   onChangeDense={table.onChangeDense}
 * />
 * ```
 */
declare const TablePager: React__default.ForwardRefExoticComponent<Omit<TablePagerProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/** One column: which row key it shows, its header, and how its cells sit. */
interface DataTableColumn<K extends string = string> {
    /** The row key this column shows. */
    key: K;
    /** The header text. */
    label: string;
    /** What the header cell shows in place of `label` (a select-all checkbox, say); `label` stays its name. */
    header?: ReactNode$1;
    /** Column width as a CSS value, e.g. '120px' or '20%'. */
    width?: string;
    /** Header and cell alignment. @default 'left' */
    align?: 'left' | 'center' | 'right';
    /**
     * Whether the header is a sort control. It takes effect only when the table is given `onSortChange`.
     * @default false
     */
    sortable?: boolean;
    /**
     * Whether the column's menu offers a filter. It takes effect only when the table is given `onFilterChange`.
     * @default false
     */
    filterable?: boolean;
    /**
     * What kind of value the column's filter compares: text, a number or a date (`yyyy-mm-dd`). It picks the operators on
     * offer and the input.
     * @default 'text'
     */
    filterType?: DataTableFilterType;
    /** Keeps the column visible: its menu has no Hide column. It takes effect only when the table is given `onColumnHide`. */
    alwaysVisible?: boolean;
    /** Pins the column in place (a select-all or remove column): it has no Move column and is not a place others can move to. */
    fixed?: boolean;
    /**
     * A marker column (a change dot): it takes no width. Its cells are drawn with no padding, and what a cell shows sits in the left margin of
     * the cell after it, so a row with no mark is not pushed out of line with a row that has one.
     */
    marker?: boolean;
    /** A bare tick column: narrow, no header text, sort, filter or menu; its cells are not dimmed. */
    tick?: boolean;
}
/** Which way a column is sorted. */
type DataTableSortDirection = 'asc' | 'desc';
/**
 * The sort a table shows: one column and a direction, in the shape of AG Grid's `sortModel`. `DataTable` only
 * displays it. The parent that owns the rows sorts them.
 */
interface DataTableSortModel<K extends string = string> {
    /** The key of the sorted column. */
    field: K;
    direction: DataTableSortDirection;
}
/** What a column's filter compares. */
type DataTableFilterType = 'text' | 'number' | 'date';
/**
 * How a filter compares a cell's value with its `filter`, named as AG Grid names them. For a date, `lessThan` reads as
 * "before" and `greaterThan` as "after".
 */
type DataTableFilterOperator = 'contains' | 'notContains' | 'equals' | 'notEqual' | 'startsWith' | 'endsWith' | 'lessThan' | 'greaterThan' | 'blank' | 'notBlank';
/** One column's filter: an operator and, except for `blank` and `notBlank`, the value to compare with. */
interface DataTableFilterCondition {
    /** The operator. */
    type: DataTableFilterOperator;
    /** The value to compare with: text, a number, or a date as `yyyy-mm-dd`. Not used by `blank` and `notBlank`. */
    filter?: string | number;
}
/**
 * The filters a table shows: one condition per column, keyed by the column's key, in the shape of AG Grid's `filterModel`.
 * A column with no entry is not filtered. `DataTable` only displays it; the parent that owns the rows filters them (or
 * `DetailsTable` does, from each column's `filterValue`).
 */
type DataTableFilterModel<K extends string = string> = Partial<Record<K, DataTableFilterCondition>>;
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
/** One item in a row's actions menu. */
interface DataTableRowAction {
    /** The menu item's text. */
    label: string;
    /** Optional icon before the label. Decorative: hidden from assistive tech. */
    icon?: ReactNode$1;
    /** Called when the item is chosen; the menu then closes. */
    onClick: () => void;
}
/** A row: a value per column key, plus the `id` used as its React key and passed to `renderActions`. */
type DataTableRow<K extends string = string> = Record<K, ReactNode$1> & {
    id: string | number;
    /**
     * The `id` of the row this one is a child of. While `reorderable`, a top-level row (no `parentId`) is dragged among the
     * top-level rows and a child only among the children of its own parent: the drag stays within the group and cannot reach the rows of other groups. Give the rows
     * in the order to show: a parent, then its children, then the next parent.
     */
    parentId?: string | number;
};
/** A child row dropped in a group (`onMoveToGroup`). */
interface DataTableMoveEvent {
    /** The moved row's id. */
    id: string | number;
    /** The `id` of the group (the parent row) it lands in: the one it was in, or another. */
    parentId: string | number;
    /** Its place among that group's children once moved, from 0. */
    index: number;
    /**
     * For a row dropped in a gap between rows: the id of the row it now follows in that group, or `null` at the top. A page of a
     * server's rows holds only part of a group, so `index` is a place among the page's rows only; these two name the rows it is
     * between, which a server can place it by whatever the page.
     */
    afterId?: string | number | null;
    /** The id of the row it now precedes in that group, or `null` at the bottom. */
    beforeId?: string | number | null;
}
/** Which group of rows an `onReorder` call is about. */
interface DataTableReorderContext {
    /** The `id` of the parent whose children were reordered, or null for the top-level rows (and for a table with no groups). */
    parentId: string | number | null;
}
/**
 * Props for `<DataTable>`. `sx` is merged onto the root container (the `TableContainer`), which takes the ref; other
 * `TableContainerProps` (`id`, `aria-*`, `data-*`, …) reach it too.
 */
interface DataTableProps<K extends string = string> extends Omit<TableContainerProps, 'children' | 'sx'> {
    /** The columns, in display order. */
    columns: DataTableColumn<K>[];
    /** The rows; each `id` must be unique. */
    rows: DataTableRow<K>[];
    /** When given, each row ends in a menu button listing the actions this returns for the row's `id`. */
    renderActions?: (id: string | number) => DataTableRowAction[];
    /**
     * The row action button's accessible name (the button shows only an icon).
     * @default 'Row actions'
     */
    actionsLabel?: string;
    /**
     * The sorted column and direction, shown on its header. `null` or left out means no column is marked. The table
     * does not sort `rows`: give it rows already in this order.
     */
    sortModel?: DataTableSortModel<K> | null;
    /**
     * Called with the next sort when a sortable header is clicked: ascending, then descending, then `null` (no sort) on
     * the same column; another column starts ascending. Without it no header is a sort control.
     */
    onSortChange?: (model: DataTableSortModel<K> | null) => void;
    /**
     * The filters to show: a chip for each in a bar above the table, and a mark on the filtered columns' menus. The table
     * does not filter `rows`: give it rows already filtered.
     */
    filterModel?: DataTableFilterModel<K>;
    /**
     * Called with the next filters when a person sets a filter in a column's menu or removes a chip. Columns need
     * `filterable` for their menu to offer a filter. Without it there are no filter controls.
     */
    onFilterChange?: (model: DataTableFilterModel<K>) => void;
    /** The words of the column menu and the filter bar, for another language. Any left out are English. */
    menuLabels?: DataTableMenuLabels;
    /**
     * Called when a person picks Move left or Move right in a column's menu. The table keeps no order: the parent reorders
     * `columns`. Without it the menus have no Move column. `fixed` columns are skipped.
     */
    onColumnMove?: (key: K, direction: 'left' | 'right') => void;
    /** Called when a person picks Hide column. The parent drops the column from `columns`. Without it the menus have no Hide column. */
    onColumnHide?: (key: K) => void;
    /**
     * Called with a row's `id` when the row is clicked, or focused and Enter or Space is pressed. The rows then show
     * a pointer, the hover and pressed washes and a keyboard focus ring, and take a tab stop. A control inside the row
     * (the actions button) does not trigger it.
     */
    onRowClick?: (id: string | number, 
    /** The click or the key press, for a page that reads Shift, Ctrl or Cmd with it. */
    event?: React.MouseEvent<HTMLTableRowElement> | React.KeyboardEvent<HTMLTableRowElement>) => void;
    /**
     * Rows marked as chosen, as the open row is (the selected tint and the bar at the left), for a page that lets a person choose
     * several rows by clicks. Giving it also stops a Shift-click from selecting text.
     */
    markedIds?: ReadonlySet<string | number>;
    /** Rows drawn dimmed (finished ones); the cells of a `tick` column keep their full colour. */
    dimmedIds?: ReadonlySet<string | number>;
    /**
     * The `id` of the row that is open somewhere else (a details drawer, say): it is highlighted with a tinted background and
     * a bar on its left edge, and carries `aria-current`. `null` or left out means no row is marked.
     */
    selectedId?: string | number | null;
    /**
     * A height (a number of px, or a CSS value) the table may grow to before its rows scroll inside it, with the header
     * kept in view at the top (plain CSS, so it never lags). Left out, the table grows with its rows and the header scrolls away with the
     * page. A map by breakpoint gives one height per breakpoint.
     */
    maxHeight?: number | string | Partial<Record<'xs' | 'sm' | 'md' | 'lg' | 'xl', number | string>>;
    /**
     * Keeps the heading row of a group (every top-level row, whether or not it has rows under it yet, see `DataTableRow.parentId`) in view,
     * right under the header, while its rows scroll: the next group's heading takes its place. Meant for a table of groups: on a flat table
     * every row would stick. Works while the rows scroll inside the table
     * (`maxHeight`); with a page scroll the header and headings are not CSS-sticky, so it has no effect there.
     * @default false
     */
    stickyGroupHeadings?: boolean;
    /**
     * Makes the page scroll instead of the table: the table is as tall as its rows, and its header stays at the top of the window
     * that far down (a number of px or a CSS length: the height of the bars the page pins above). Left out, the header sticks inside
     * `maxHeight`'s scroll. Columns wider than the table scroll sideways in the table's own box; the header follows the page's
     * scroll (it is moved down, not CSS-sticky, since a box that scrolls would hold it).
     */
    stickyHeaderOffset?: number | string | Partial<Record<'xs' | 'sm' | 'md' | 'lg' | 'xl', number | string>>;
    /**
     * Draws the active filters as removable chips above the table. `false` leaves them to the page, which draws them itself
     * (`DetailsTable` draws them in its toolbar, with its quick filter).
     * @default true
     */
    filterBar?: boolean;
    /**
     * Lets a person move rows: each row gets a drag handle that takes focus (Space or Enter lifts the row, the arrow keys
     * move it, Space or Enter drops it, Escape puts it back), and the table calls `onReorder`. The parent owns the order:
     * the table shows `rows` as given, so give it the new order in `onReorder`. Header sorting is off while this is on.
     * @default false
     */
    reorderable?: boolean;
    /**
     * Names which rows are shown rather than their order: the shut groups, say. While `reorderable`, rows slide to a new place; on the
     * draw where this changes, or where a row appears that was not drawn before, every row is in its place at once.
     */
    shownKey?: string;
    /**
     * Where each row's drag handle is while `reorderable`. `column` (the default) gives it a column of its own, and sorting and
     * filtering are off: the moved order is the order. `hover` has no column: the handle sits at the left of the row's first cell and
     * shows while the row is hovered or focused, and sorting and filtering stay as they are, so the parent turns `reorderable` on
     * only while the rows are in their own order (no sort, no filter), as `DetailsTable` does with `rowHandles`.
     * @default 'column'
     */
    reorderHandle?: 'column' | 'hover';
    /**
     * Called with the ids of the group the row is in, in their new order, when a row is dropped in a new place: every row
     * for a table with no `parentId`, the top-level rows for a top-level row, the children of one parent for a child. A table with
     * groups (rows with a `parentId`) also passes a second argument saying which group (`parentId` is null for the top
     * level); a table with none passes the ids alone, as before. It is not called when the row is dropped
     * where it was, or when the move is cancelled with Escape.
     */
    onReorder?: (ids: Array<string | number>, context?: DataTableReorderContext) => void;
    /**
     * Lets a child row be dropped in another group, not only among its own siblings: on a child of another parent, or on a
     * parent's own row (it goes to the top of that group). Called with the row, the group it lands in and its place there, for
     * every drop of a child (also within its group), in place of `onReorder`; a top-level row still moves through `onReorder`. The
     * parent owns the rows: it moves the row and gives them again. Without it a child stays in its group, as before.
     */
    onMoveToGroup?: (move: DataTableMoveEvent) => void;
    /**
     * The ids of the rows that can receive a child through `onMoveToGroup`, even with no child yet (an empty group). Left out,
     * the rows that have children.
     */
    moveGroupIds?: readonly (string | number)[];
    /**
     * Which rows can be dragged while `reorderable`. A row for which it answers `false` has no handle and cannot be lifted, but it
     * can still be dropped on (a group's heading takes a child). Left out, every row can be dragged.
     */
    isRowDraggable?: (id: string | number) => boolean;
    /**
     * Draws a full-width row after the last row of a top-level group (its heading and the rows under it), given the group's id,
     * for what belongs at the group's end, such as a "Show more". Answer `null` for no row. Only a group that has a heading row
     * (a top-level row) gets one.
     */
    renderGroupEnd?: (groupId: string | number) => ReactNode$1;
    /**
     * Groups a dragged row can be dropped on that the table does not hold (a page of a server's rows shows only some of the
     * groups). While a row is being dragged they are listed in a drawer at the right of the screen (under their `group` headings, with
     * their `count`), and a row dropped on one calls `onDropOnTarget`. Left out or empty, no drawer is drawn.
     */
    dropTargets?: readonly DataTableDropTarget[];
    /**
     * Called with the row and the target when a row is dropped on one of `dropTargets`, and with every row that moves when it is one of
     * several that are dragged together (`selectedIds`), in the order the table shows them (`[rowId]` for a row alone). The parent owns the
     * rows: it moves them and gives them again.
     */
    onDropOnTarget?: (rowId: string | number, targetId: string | number, rowIds: readonly (string | number)[]) => void;
    /**
     * The rows that are selected. Dragging one of two or more selected child rows (with `onMoveToGroup`) moves them all: they keep
     * their order and land together in the gap, and `onMoveRowsToGroup` is called once with every move. Alt+ArrowUp and Alt+ArrowDown on
     * one of them move all of them by one place. Dragging a row that is not selected moves that row alone and calls `onDragUnselected`.
     */
    selectedIds?: readonly (string | number)[];
    /**
     * Called once with every move of several rows dragged together, in the order to apply them: each move's `index`, `afterId` and
     * `beforeId` are right once the moves before it are done. Left out, `onMoveToGroup` is called for each move in that order.
     */
    onMoveRowsToGroup?: (moves: readonly DataTableMoveEvent[]) => void;
    /** Called when a row that is not selected is picked up while rows are selected: the parent clears the selection. */
    onDragUnselected?: () => void;
    /**
     * What the dragged element says while several rows are dragged together, from how many, for example "3 components".
     * @default (count) => `${count} items`
     */
    dragLabel?: (count: number) => string;
    /**
     * The drawer's accessible name, in the page's language.
     * @default 'Drop the row on a group to move it'
     */
    dropTargetsLabel?: string;
    /**
     * The drag handle's accessible name: it shows only an icon.
     * @default 'Reorder row'
     */
    reorderLabel?: string;
    /**
     * The sentence a screen reader is told as a row is lifted, moved, dropped or put back. Give it in the page's language.
     * @default English: "Row picked up, position 2 of 5."
     */
    reorderAnnouncement?: (event: DataTableReorderEvent) => string;
    /**
     * @deprecated Not used: the drag is the browser's, with no spoken instructions (the handle says `aria-keyshortcuts`, and a move is
     * announced with `reorderAnnouncement`).
     */
    reorderInstructions?: string;
    sx?: SxProps<Theme>;
}
/** A group a dragged row can be dropped on without the table holding it (`DataTableProps.dropTargets`). */
interface DataTableDropTarget {
    /** Unique, and none of the rows' ids. */
    id: string | number;
    /** What the target says. */
    label: string;
    /** A heading to list the target under, such as its kind. Targets that share one are listed together. */
    group?: string;
    /** How many rows it holds, said at the right of the target. */
    count?: number;
}

/**
 * DataTable — the bottom, internal layer of `TimelineBoard`'s list view, not a component for a screen: a screen uses the board's list
 * view or a named preset (the table standard, #1090). A typed table from `columns` and `rows`, on MUI's `Table`, with the header from
 * `SortableTableHead`.
 *
 * Each column maps a row key to a header, an alignment and a width. Rows render their values in column order, keyed
 * by `id`. With `renderActions`, every row ends in an icon button that opens a menu of that row's actions; without
 * it, there is no actions column at all.
 *
 * It displays what it is given and keeps no state: the parent owns the rows, their order and their filtering.
 * - **Sorting.** Mark columns `sortable` and pass `sortModel` and `onSortChange`: a click on a sortable header
 *   reports the next sort (ascending, descending, none), and the parent sorts the rows. The column's menu offers
 *   Sort ascending and Sort descending too.
 * - **Filtering.** Mark columns `filterable` and pass `filterModel` and `onFilterChange`: each marked column's menu has a
 *   Filter, the active filters show as removable chips above the table, and the parent filters the rows. (`DetailsTable`
 *   filters its own rows when its parent does not.)
 * - **Columns.** Pass `onColumnMove` and `onColumnHide` and each column's menu also has Move column (Move left, Move
 *   right) and Hide column; the parent reorders or drops the column in `columns`. A column marked `fixed` stays in place, and
 *   one marked `alwaysVisible` cannot be hidden.
 * - **Row click.** `onRowClick` makes each row clickable with the mouse and with Enter or Space.
 * - **Scrolling.** `maxHeight` keeps the header in view while the rows scroll inside that height. `stickyHeaderOffset` leaves the
 *   scrolling to the page instead: the header sticks to the window that far down.
 *
 * @example
 * <DataTable
 *   columns={[{ key: 'name', label: 'Name', sortable: true }, { key: 'amount', label: 'Amount', align: 'right' }]}
 *   rows={[{ id: 1, name: 'Invoice 204', amount: '$120.00' }]}
 *   sortModel={{ field: 'name', direction: 'asc' }}
 *   onSortChange={setSortModel}
 *   onRowClick={(id) => open(id)}
 * />
 *
 * **Quality status (29 Oct 2026):** DoD not audited · Best practices not re-audited
 */
declare const DataTable: <K extends string>(props: DataTableProps<K> & {
    ref?: React__default.Ref<HTMLDivElement>;
}) => React__default.ReactElement;

/** Why a filter condition is refused: the operator, a value that is missing or given where none is allowed, or the value itself. */
type DataTableFilterRefusal = 'operator' | 'noValue' | 'unexpectedValue' | 'tooLong' | 'notNumber' | 'notDay';
/**
 * Why a filter condition is not one a column of this type may have, or null when it is valid. The one rule every filter
 * goes through (`matchesFilter`, `filterRows`, the column menu's popover and the table toolbar): an operator the column
 * type offers; no value for `blank` and `notBlank`; otherwise a value that is text of 1 to `DATA_TABLE_FILTER_MAX_LENGTH`
 * characters (not only spaces), a finite number (so `1e999`, which reads as `Infinity`, is refused), or a real day as
 * `yyyy-mm-dd` (so 30 February is refused). A refused condition is never applied and never cut or repaired.
 */
declare function validateFilterCondition(condition: DataTableFilterCondition, filterType: DataTableFilterType): DataTableFilterRefusal | null;
/** A value a filter can compare: text, a number, a date as text or as milliseconds, or nothing. */
type DataTableFilterValue = string | number | null | undefined;
/**
 * Whether a cell's value passes a filter. Text compares without regard to case; a number as a number; a date by its
 * day. A condition `validateFilterCondition` refuses (an unknown operator for the column type, no value, a value that is
 * not finite, not a real day or too long) is not applied: every row passes. A value that cannot be
 * compared (text in a number column) fails every operator except `blank`, `notBlank` and `notEqual`.
 */
declare function matchesFilter(value: DataTableFilterValue, condition: DataTableFilterCondition, filterType?: DataTableFilterType): boolean;
/** How to read one column's values for a filter. */
interface DataTableFilterAccessor<Row> {
    /** The value of the column for a row. */
    getValue: (row: Row) => DataTableFilterValue;
    /** @default 'text' */
    filterType?: DataTableFilterType;
}
/**
 * The rows that pass every filter in the model (all of them must, as in AG Grid's filter model). A field with no
 * accessor is ignored. Rows come back as a copy, in their order.
 */
declare function filterRows<Row>(rows: readonly Row[], model: DataTableFilterModel | null | undefined, accessors: Readonly<Record<string, DataTableFilterAccessor<Row>>>): Row[];
/**
 * The model after setting one column's filter, or removing it when `condition` is null. A new object each time, so a
 * parent can keep it in state; other columns' filters are kept.
 */
declare function withColumnFilter<K extends string>(model: DataTableFilterModel<K> | null | undefined, field: K, condition: DataTableFilterCondition | null): DataTableFilterModel<K>;

/**
 * How the heading shrinks once the body has scrolled, so more of the body shows while the title stays visible:
 * - `none`: it keeps its size.
 * - `line`: one slim line with an accent edge; the label is hidden.
 * - `chip`: the label becomes a small chip beside a one-line title.
 * - `stacked`: a tiny label over a smaller title.
 * - `badge`: a round mark (see `titleMark`) beside a tiny label over a smaller title.
 */
type DetailsDrawerHeadingCollapse = 'none' | 'line' | 'chip' | 'stacked' | 'badge';
/**
 * Props for {@link DetailsDrawer}. Extends MUI `DrawerProps` (minus `children` and `onClose`, which the component
 * redefines); everything else is forwarded to the MUI `Drawer`.
 */
interface DetailsDrawerProps extends Omit<DrawerProps, 'children' | 'onClose' | 'title'> {
    /** The heading of the panel. */
    title?: ReactNode$1;
    /** A small label over the title, such as the kind of thing shown ("Task", "Item"). */
    label?: string;
    /** The body, which scrolls when it is taller than the screen. */
    children?: ReactNode$1;
    /**
     * Primary actions, drawn at the left of the action bar: the very top row of the panel, above the label and the
     * title, with the "more" menu and the close button at its right. The bar and the heading stay in view and only the
     * body scrolls. A `DynamicForm` inside the drawer also draws its Edit, Save and Cancel here. With no
     * actions and no menu there is no bar and the close button sits in the heading.
     */
    actions?: ReactNode$1;
    /** Secondary actions, listed in a "more" menu at the right of the action bar. */
    menuItems?: DetailsDrawerMenuItem[];
    /**
     * Accessible name of the "more" menu button.
     * @default 'More actions'
     */
    menuLabel?: string;
    /** Pinned below the body, for actions such as Save and Cancel. Nothing is drawn when it is left out. */
    footer?: ReactNode$1;
    /**
     * The width from the `sm` breakpoint up (a number is px). Below `sm` the drawer is always full width.
     * @default 520
     */
    width?: number | string;
    /**
     * Accessible name of the close button.
     * @default 'Close details'
     */
    closeLabel?: string;
    /**
     * Draws a thin progress bar at the very top of the panel, above the action bar, to show that a request is running in
     * the background. A form inside the drawer shows it by itself while one of its saves is in flight; set this for a
     * request of your own.
     */
    loading?: boolean;
    /**
     * Accessible name of the loading bar.
     * @default 'Saving'
     */
    loadingLabel?: string;
    /**
     * Shrinks the heading with a short transition once the body has scrolled a little, and back at the top. It does not
     * shrink while a form is editing the title in the heading. Left out, the style the surrounding
     * `DetailsDrawerDefaultsProvider` sets, else `'none'`.
     */
    headingCollapse?: DetailsDrawerHeadingCollapse;
    /** The round mark of the `badge` variant, such as the phase number. Without it `badge` looks like `stacked`. */
    titleMark?: ReactNode$1;
    /**
     * Turns the close button off and ignores Escape and a click outside, while the panel must stay (a new item is being
     * made). Close it again by setting this back to false.
     * @default false
     */
    closeDisabled?: boolean;
    /** Called when the close button, Escape or a click outside asks to close. */
    onClose?: () => void;
}
/** One entry of the overflow ("more") menu in the action bar. */
interface DetailsDrawerMenuItem {
    /** The text of the item. */
    label: string;
    /** Called when the item is chosen; the menu closes first. */
    onClick: () => void;
    /** Optional icon, as an Iconify name such as `solar:trash-bin-trash-bold`. */
    icon?: string;
    /** A keyboard shortcut hint shown at the right edge. It is a label only; nothing is bound. */
    shortcut?: string;
    /** Draws the item in the error colour, for an action that deletes something. */
    destructive?: boolean;
    /** Draws a divider above the item, to separate groups. */
    dividerBefore?: boolean;
}

/**
 * DetailsDrawer — a panel from the right edge with an action bar, heading, scrolling body and optional footer. It is full
 * width on the smallest screens and 520 px from `sm`, and closes by its close button, Escape or a click outside.
 *
 * @example
 * <DetailsDrawer
 *   open={open}
 *   onClose={() => setOpen(false)}
 *   label="Task"
 *   title="Fix login"
 *   footer={<Button onClick={save}>Save</Button>}
 * >
 *   <DetailsField label="Status">In progress</DetailsField>
 * </DetailsDrawer>
 */
declare const DetailsDrawer: React$1.ForwardRefExoticComponent<Omit<DetailsDrawerProps, "ref"> & React$1.RefAttributes<HTMLDivElement>>;

/** What a `DetailsDrawer` offers to a form inside it. */
interface DetailsDrawerContextValue {
    /** The element at the left of the action bar a form can portal its controls into; null until drawn. */
    actionsTarget: HTMLElement | null;
    /** Asks for the bar to be drawn; call it while the form has controls to hand over. Returns a release. */
    claimActionBar: () => () => void;
    /** The element in the heading a form can portal its heading field into; null until drawn. */
    headingTarget: HTMLElement | null;
    /** Hides the static title so the form's heading field stands in for it. Returns a release. */
    claimHeading: () => () => void;
    /** The title element a form can portal an editable view-mode title into; null until drawn (or without a `title`). */
    titleTarget: HTMLElement | null;
    /** Hides the static title text so the form's editable title, portaled into `titleTarget`, stands in for it. Returns a release. */
    claimViewTitle: () => () => void;
    /** The line above the label and the title that a panel can portal a breadcrumb into (the parent of the item shown); null until drawn. */
    breadcrumbTarget: HTMLElement | null;
    /** The row between the heading and the scrolling body that a panel can portal a pinned bar into (language tabs); null until drawn. */
    stickyTarget: HTMLElement | null;
    /** Asks for the pinned row to be drawn; call it while there is a bar to hand over. Returns a release. */
    claimSticky: () => () => void;
    /** Adds a panel's own entries to the overflow menu of the action bar (the menu is drawn while there are any). Returns a release. */
    claimMenuItems: (items: DetailsDrawerMenuItem[]) => () => void;
    /**
     * Shows the drawer's loading bar while a form inside has a save in flight. Returns a release. `label` names the bar for
     * screen readers in the claimant's language; without one the drawer's `loadingLabel` is used.
     */
    claimBusy: (label?: string) => () => void;
    /**
     * The drawer's `loadingLabel`: the name a form inside gives its own saving bar, drawn at the top of the form while a
     * field or a list in it saves.
     */
    loadingLabel?: string;
}
/** The surrounding drawer's action bar, or null outside a `DetailsDrawer`. */
declare const useDetailsDrawer: () => DetailsDrawerContextValue | null;

interface DetailsDrawerActionsProps {
    /** The controls: they are drawn in the drawer's fixed action bar, or in place when there is no drawer. */
    children: ReactNode$1;
    /** Shows the drawer's loading bar while true, as a form's own save does. No effect outside a drawer. */
    busy?: boolean;
    /** The accessible name of the loading bar while `busy`, in the panel's language. Left out, the drawer's `loadingLabel` names it. */
    busyLabel?: string;
}
/**
 * Puts a panel's own controls (a Save draft and a Publish button, say) in the surrounding `DetailsDrawer`'s fixed action bar,
 * the very top row of the panel, instead of under the form where they scroll away. The bar is drawn while this is mounted, and
 * `busy` shows the drawer's loading bar for a request the panel runs itself. Outside a drawer the controls are drawn in place.
 */
declare function DetailsDrawerActions({ children, busy, busyLabel, }: DetailsDrawerActionsProps): React$1.JSX.Element | null;

interface DetailsDrawerStickyProps {
    /** The bar: it is drawn pinned under the drawer's heading, or in place when there is no drawer. */
    children: ReactNode$1;
}
/**
 * Pins a panel's own bar (the language tabs of a content item, say) under the surrounding `DetailsDrawer`'s heading, outside the
 * scrolling body, so it stays in view while the body scrolls and sits under the heading when that shrinks. The row is drawn
 * while this is mounted. Outside a drawer the bar is drawn in place.
 */
declare function DetailsDrawerSticky({ children }: DetailsDrawerStickyProps): React$1.JSX.Element | null;

/** What every `DetailsDrawer` under a provider uses when it names nothing itself. */
interface DetailsDrawerDefaults {
    /** How the heading shrinks once the body has scrolled. A drawer's own `headingCollapse` wins. @default 'none' */
    headingCollapse?: DetailsDrawerHeadingCollapse;
}
/**
 * Sets, once for a page or an app, how every details drawer under it behaves where it names nothing itself, so each drawer
 * (the board's, a content item's, a page's) shrinks its heading the same way without being wired one by one.
 *
 * @example
 * <DetailsDrawerDefaultsProvider headingCollapse={headingStyle}>{children}</DetailsDrawerDefaultsProvider>
 */
declare function DetailsDrawerDefaultsProvider({ children, ...defaults }: DetailsDrawerDefaults & {
    children?: ReactNode$1;
}): React$1.JSX.Element;

/**
 * Adds a panel's own entries (Delete, Preview) to the overflow menu of the surrounding `DetailsDrawer`'s action bar, after the
 * drawer's own. The entries are there while the panel is mounted and follow `items`, so pass a list that changes only when an
 * entry does. Outside a drawer nothing is added.
 */
declare function useDetailsDrawerMenuItems(items: DetailsDrawerMenuItem[]): void;

/** What a cell is told besides its row. */
interface DetailsTableCellContext {
    /** How many rows are drawn under the row now, after the table's own filter and search; 0 for a row with none. */
    shownBelow: number;
}
/** One column: how its cell looks and, with a `sortValue`, what a click on its header orders the rows by. */
interface DetailsTableColumn<Row> {
    /** A unique key; it is also the `field` of the sort model. */
    key: string;
    /** The header text. */
    label: string;
    /** A CSS width, for example `'120px'`. Left out, the column shares what is left. */
    width?: string;
    /** The header's and the cells' alignment (amounts read best on the right). @default 'left' */
    align?: 'left' | 'center' | 'right';
    /**
     * The cell's content for a row. `context.shownBelow` is how many rows are drawn under this one now (after the table's filter
     * and search), for a row that has rows under it (see `DetailsTableProps.getParentId`).
     */
    render: (row: Row, context?: DetailsTableCellContext) => React$1.ReactNode;
    /** Makes the column sortable: the value rows are ordered by when `DetailsTable` sorts them itself. */
    sortValue?: (row: Row) => string | number;
    /**
     * Whether the header is a sort control. Left out, a table that sorts itself makes the columns with a `sortValue`
     * sortable, and a table whose parent sorts (`onSortChange`) makes every column sortable. Give `false` for a column
     * the parent cannot sort by. A table that sorts itself still needs a `sortValue` to order the rows.
     */
    sortable?: boolean;
    /** Makes the column filterable: the value the column's filter compares when `DetailsTable` filters the rows itself. */
    filterValue?: (row: Row) => DataTableFilterValue;
    /**
     * Whether the column's menu offers a filter. Left out, a table that filters itself makes the columns with a `filterValue`
     * filterable, and a table whose parent filters (`onFilterChange`) makes every column filterable. Give `false` for a
     * column the parent cannot filter by. A table that filters itself still needs a `filterValue` to filter the rows.
     */
    filterable?: boolean;
    /** What the filter compares: text, a number or a date (`yyyy-mm-dd`). @default 'text' */
    filterType?: DataTableFilterType;
    /** Keeps the column on screen: it is not offered in the columns menu. */
    alwaysVisible?: boolean;
    /**
     * A column that marks rows (a change dot) and takes no width: its cells have no padding and draw what they hold in the left margin of the
     * next cell. Pinned in place, always visible, with no menu; its header is the `label` drawn visually hidden (the column's accessible name).
     */
    marker?: boolean;
    /**
     * A bare tick column: a narrow column of round ticks in front of the row. No header text (the `label` is drawn visually hidden), no sort,
     * filter or menu, pinned in place, always visible, and never dimmed with a `isRowDimmed` row.
     */
    tick?: boolean;
    /**
     * Starts the column hidden, for a table that has not yet stored a choice of its own (`columnsStorageKey`): a person shows it
     * from the Columns panel. Once a choice is stored it wins. Ignored with `alwaysVisible`.
     */
    hiddenByDefault?: boolean;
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
/** A colour a quick filter's dot takes from the theme's palette. */
type DetailsTableQuickFilterColor = 'default' | 'primary' | 'secondary' | 'info' | 'success' | 'warning' | 'error';
/**
 * A quick filter: one choice of the toolbar's status line (a state, say), drawn as a small ring, the label and the count. The ring
 * is filled to its share of all the quick filters' counts (a dot stands in when none has a count). One is active at a time and the
 * page applies it: a click on an inactive one asks for it, a click on the active one clears it. Its pressed button shows it is on;
 * it is not drawn as a chip.
 */
interface DetailsTableQuickFilter {
    /** A unique key. */
    key: string;
    label: string;
    /** How many rows it would show, drawn after the label; its share of all the counts fills the ring. */
    count?: number;
    /** The ring's colour. @default 'default' */
    color?: DetailsTableQuickFilterColor;
    /** Whether it is the one in force. */
    active: boolean;
    /** Called on a click: the page turns it on, or off when it is active. */
    onClick: () => void;
    /**
     * The column whose filter (in `filterModel`) this quick filter sets, when it is one: that column's filter is then not drawn
     * as a chip while this one is active (the pressed button shows it), and "Clear all" clears it with the other column filters.
     */
    column?: string;
}
/** A toggle in the toolbar row, at its right (the board's Reorder button, say). At phone width it is an item of the More menu. */
interface DetailsTableToolbarToggle {
    label: string;
    /** Whether it is on: `aria-pressed`, and a checked item in the More menu. */
    pressed: boolean;
    onClick: () => void;
    disabled?: boolean;
    /** Why it is disabled, in a tooltip (and under the menu item). */
    hint?: string;
}
/** An extra action in the toolbar's More menu (an export, say): a link with `href`, otherwise a button. */
interface DetailsTableToolbarMenuItem {
    label: string;
    /** An Iconify name drawn before the label. */
    icon?: string;
    onClick?: () => void;
    href?: string;
    /** With `href`: download the link's target, under this file name when it is a string. */
    download?: boolean | string;
    disabled?: boolean;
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
/** How a paged table splits its rows. */
interface DetailsTablePagination {
    /**
     * About how many rows a page holds. Pages break only between top-level rows (see `getParentId`), so a row and its
     * children stay together and a page can run a little over.
     * @default 25
     */
    pageSize?: number;
    /** The page sizes a person can choose from. @default [10, 25, 50] */
    pageSizeOptions?: readonly number[];
}
interface DetailsTableProps<Row> {
    /** The rows. With `onSortChange` they are shown in the order given; without it `DetailsTable` sorts them. */
    rows: readonly Row[];
    /** A row's unique id. */
    getId: (row: Row) => string | number;
    /**
     * A row's parent: the `getId` of the row it is a child of, or undefined for a top-level row. While `reorderable`, a
     * top-level row is dragged among the top-level rows and a child only among the children of its own parent. Give the
     * rows in the order to show: a parent, then its children, then the next parent. When the table sorts or filters itself,
     * it does so by group: a sort orders the top-level rows and, by the same column, each row's children under it; a filter
     * keeps a row that passes with all its children, and a row that does not pass as context for children that do.
     */
    getParentId?: (row: Row) => string | number | undefined;
    /**
     * With `getParentId`: the top-level rows are sections. A section's row always stays, however the rows are filtered or searched, and
     * keeps only the rows under it that pass; a sort orders the rows inside each section and leaves the sections in their order.
     * @default false
     */
    sections?: boolean;
    /**
     * With `sections`: the ids of the sections drawn collapsed. Their rows are not drawn but still count in the cell's
     * `shownBelow`, so a collapsed section can say how many of its rows match the filter.
     */
    collapsedSections?: readonly (string | number)[];
    /** The columns, in display order. */
    columns: readonly DetailsTableColumn<Row>[];
    /** The sort to show. Given with `onSortChange`, the parent owns the sort and the rows' order (a server can sort). */
    sortModel?: DataTableSortModel | null;
    /** Called with the next sort when a sortable header is clicked. Without it the table keeps the sort itself. */
    onSortChange?: (model: DataTableSortModel | null) => void;
    /** The sort the table starts with, when it keeps the sort itself. */
    defaultSortModel?: DataTableSortModel | null;
    /** Called with the sort a person chose when the table keeps the sort itself, so the page can tell (to turn dragging off, say). */
    onOwnSortChange?: (model: DataTableSortModel | null) => void;
    /**
     * The filters to show, one per column key. Given with `onFilterChange`, the parent owns the filters and the rows (a
     * server can filter): the rows are shown as given, and every column offers a filter unless it says `filterable: false`.
     */
    filterModel?: DataTableFilterModel;
    /** Called with the next filters when a person sets or removes one. Without it the table filters the rows itself. */
    onFilterChange?: (model: DataTableFilterModel) => void;
    /** The filters the table starts with, when it keeps the filters itself. */
    defaultFilterModel?: DataTableFilterModel;
    /**
     * Lets a person move rows by a drag handle on each (the keyboard works too: Alt with ArrowUp or ArrowDown on the handle
     * moves the row). The parent owns the order: `rows` are shown as given and `onReorder` reports the new order. The
     * header sort is off while this is on, and `sortModel` and `onSortChange` are ignored.
     * @default false
     */
    reorderable?: boolean;
    /**
     * Lets a person move rows by a drag handle that shows in the left of a row's first cell while the row is hovered or focused:
     * no button to switch on, no column of its own (the keyboard works too: Alt with ArrowUp or ArrowDown on the handle
     * moves the row). Sorting, filtering and searching stay available, and the handles are drawn only while none of them (and no paging)
     * is in force, since only then do the rows show their own order. Takes `onReorder` and `isRowDraggable` as `reorderable` does.
     * @default false
     */
    rowHandles?: boolean;
    /**
     * Called with the ids (from `getId`) of the group the row is in, in their new order, after a row is dropped in a new
     * place: all rows when there is no `getParentId`, otherwise the top-level rows or the children of one parent. With
     * `getParentId` the second argument says which group (`parentId` is null for the top level).
     */
    onReorder?: DataTableProps['onReorder'];
    /**
     * Lets a child row (see `getParentId`) be dropped in another group while `reorderable`: on a child of another parent, or on a
     * parent's own row, which puts it at the top of that group. Called with the row, the group it lands in and its place there
     * (`DataTableMoveEvent`) for every drop of a child, in place of `onReorder`; a top-level row still moves through `onReorder`.
     * The parent moves the row and gives the rows again.
     */
    onMoveRow?: DataTableProps['onMoveToGroup'];
    /**
     * Called once with every move when several ticked rows are dragged together (see `DataTableProps.selectedIds`), or moved with
     * Alt+Arrow, in the order to apply them. Left out, `onMoveRow` is called for each.
     */
    onMoveRows?: DataTableProps['onMoveRowsToGroup'];
    /** The ids of the rows that can receive a child through `onMoveRow`, even with none yet (an empty group). Left out, the rows that have children. */
    moveGroupIds?: DataTableProps['moveGroupIds'];
    /** Which rows can be dragged while reordering; a row that cannot has no handle (see `DataTableProps.isRowDraggable`). */
    isRowDraggable?: DataTableProps['isRowDraggable'];
    /** A row drawn after the last row of a top-level group, given that group's heading row (see `DataTableProps.renderGroupEnd`); `null` for none. */
    renderGroupEnd?: (row: Row) => React$1.ReactNode;
    /** Groups a dragged row can be dropped on that the table does not hold, drawn as a strip while a row is dragged (see `DataTableProps.dropTargets`). */
    dropTargets?: DataTableProps['dropTargets'];
    /** Called when a row is dropped on one of `dropTargets`. */
    onDropOnTarget?: DataTableProps['onDropOnTarget'];
    /** The strip's accessible name, in the page's language. */
    dropTargetsLabel?: DataTableProps['dropTargetsLabel'];
    /** The small heading over the panel's title, for example "Component". */
    detailsLabel: string;
    /**
     * The small heading over the panel's title for one row, when rows are of different kinds (a phase and a component). Without it,
     * or when it answers `undefined`, every row's panel has `detailsLabel`.
     */
    getDetailsLabel?: (row: Row) => string | undefined;
    /**
     * The id of a row whose panel is open when the table first draws, for a page that is opened from an address naming the
     * row (`?open=<id>`). Read once; after that the table keeps the open row itself. An id that is not in `rows` opens nothing.
     */
    defaultOpenId?: string | number;
    /**
     * Opens a row's panel when the page asks to, for a row that has just been added: set it to the new row's id. It opens once
     * for each id, as soon as a row with that id is in `rows` (a row that arrives a moment later, from the server, is waited
     * for). After that the table keeps the open row itself, so closing the panel does not open it again.
     */
    openRowId?: string | number;
    /**
     * Called with the id of the row whose panel opens, and with null when the panel closes, so a parent can remember what is
     * open (a page that switches between this table and another view of the same rows).
     */
    onOpenChange?: (id: string | number | null) => void;
    /** The panel's title for a row. */
    getTitle: (row: Row) => string;
    /**
     * The title the open panel's frame shows, when it differs from the row's own (the panel is drawing something that belongs to the
     * row, such as one of its steps). Left out, the frame shows `getTitle(row)`. Rows keep `getTitle` for their own names.
     */
    getPanelTitle?: (row: Row) => string;
    /** Everything the panel shows for a row. It is drawn again whenever the row's data changes. */
    renderDetails: (row: Row) => React$1.ReactNode;
    /**
     * Called with the row a click (or Enter) lands on, in place of opening its panel: for a table whose rows open a screen of
     * their own. The panel then opens only through `defaultOpenId` or `openRowId`.
     */
    onRowClick?: (row: Row) => void;
    /**
     * The items of the panel's "..." menu for a row (add, move, delete). Evaluated for the open row each time it draws,
     * so an item can act on that row. An empty list draws no menu.
     */
    getRowMenuItems?: (row: Row) => DetailsDrawerMenuItem[];
    /**
     * The items of a "..." menu drawn at the end of every row of the table itself, named by `labels.rowMenu`. For a table whose
     * rows open nothing (so `getRowMenuItems`, the panel's menu, can never be reached). An item's `icon` is an Iconify name.
     * @default none
     */
    getRowActions?: (row: Row) => DetailsDrawerMenuItem[];
    /** How the panel's heading shrinks once its body scrolls; see `DetailsDrawer`. @default 'none' */
    headingCollapse?: DetailsDrawerHeadingCollapse;
    /** The round mark of the `badge` heading variant for a row, such as its number. */
    getTitleMark?: (row: Row) => React$1.ReactNode;
    /** Primary actions at the left of the panel's action bar for a row, such as an Edit button. */
    renderRowActions?: (row: Row) => React$1.ReactNode;
    /**
     * When given, the toolbar's Columns button is offered, the columns a person hides or moves are remembered in this
     * browser under this key, and a column's menu can move and hide it. Use one key per table.
     */
    columnsStorageKey?: string;
    /** Controls in the toolbar row after Filter, Sort and Columns, drawn at every width. Prefer `toolbarMenuItems` for extra actions. */
    toolbarActions?: React$1.ReactNode;
    /**
     * Controls at the start of the toolbar row, before the search (an add button, for example). With it the toolbar keeps its
     * space above and gets a small one under it.
     */
    toolbarStart?: React$1.ReactNode;
    /** The quick filters of the status line under the toolbar row, one active at a time (see `DetailsTableQuickFilter`). */
    toolbarQuickFilters?: readonly DetailsTableQuickFilter[];
    /** How many rows are shown out of how many, at the right of the status line ("178 of 622"). Left out, no count is drawn. */
    toolbarCount?: {
        shown: number;
        total: number;
    };
    /** A toggle at the right of the toolbar row (the board's Reorder button); at phone width an item of the More menu. */
    toolbarToggle?: DetailsTableToolbarToggle;
    /** The page's extra actions, in the More menu (an export, say). The More button shows only when the menu has items. */
    toolbarMenuItems?: readonly DetailsTableToolbarMenuItem[];
    labels?: DetailsTableLabels;
    /** `false` draws no toolbar (no search, Filter, Sort, Columns or hint): a table that only shows its rows. @default true */
    toolbar?: boolean;
    /**
     * Pages the rows, with a footer that sticks to the bottom of the screen while the table is on it: rows per page, the range
     * shown, previous and next. Off while `reorderable` (a drop reports one group of rows, so all of them must be on screen).
     * `true` uses the defaults.
     */
    pagination?: boolean | DetailsTablePagination;
    /**
     * Server paging: the parent owns the page. `rows` are the rows of the page shown, the table shows all of them (it does not
     * slice them by the page size) and `totalRows` is how many there are in all, so the footer can say "26–50 of 1,204" and know
     * the last page. Needs `pagination` (or is taken as `true`); the page size is `pagination.pageSize`. With `getParentId`, a page counts only its child rows: a parent row on it is a heading for them, so a page of 25 children with two headings reads "26–50", not "26–52". Off while `reorderable`.
     */
    totalRows?: number;
    /** The page shown from 0, with `totalRows`. @default 0 */
    page?: number;
    /** Called with the page a person moves to, with `totalRows`. The parent gives that page's rows. */
    onPageChange?: (page: number) => void;
    /** Called with the page size a person chooses, with `totalRows`. The parent gives the first page at that size (and `pagination.pageSize`). */
    onPageSizeChange?: (pageSize: number) => void;
    /**
     * The text in the search box, for a parent that searches (a server). Given with `onSearchChange` the table shows the search
     * box, reports what is typed and narrows nothing itself, even when the parent also filters.
     */
    search?: string;
    /** Called with the text a person types in the search box, on every change: a parent that calls a server debounces it. */
    onSearchChange?: (search: string) => void;
    /**
     * Rows are on their way (a page, a sort or a filter has been asked of the server): a thin bar on the very top edge of the page, the
     * rows kept as they are but dimmed and blocked (not clickable, not focusable), the table marked `aria-busy`, and every control of the
     * toolbar but the search field blocked too (the search field keeps its cursor and shows what is typed, and reports it once the rows
     * have come). With no rows yet the table shows the bar and not the empty text. After `slowAfterMs` without an answer the table says
     * it is taking longer than usual, with Try again (`onRetry`), and everything is usable again. @default false
     */
    loading?: boolean;
    /**
     * The rows could not be loaded: they stay as they were, at full strength and usable, with a calm message above them and Try again
     * (`onRetry`). Set it again to false when the next load starts. @default false
     */
    loadFailed?: boolean;
    /** Called by Try again, in the message of a failed or slow load. Without it the message has no button. */
    onRetry?: () => void;
    /** How long rows may be on their way before the table says it is taking longer than usual, in milliseconds. @default 15000 */
    slowAfterMs?: number;
    /**
     * Whether rows have been on their way for too long, when a parent already counts it (the board does, so a switch of view does not start
     * the count again). Left out, the table counts for itself with `slowAfterMs`.
     */
    slow?: boolean;
    /**
     * A change to the table's own rows is on its way to the server (a section dropped in a new place, say): a thin bar over the table's
     * top edge, with the rows as they are (not dimmed). Unlike `busy`, the bar is inside the table, not at the top of the page; and
     * unlike `loading` (rows asked of the server: the bar is on the very top of the page and the rows are blocked) it blocks nothing.
     * @default false
     */
    saving?: boolean;
    /**
     * Shows that a change is on its way to the server: a thin bar on the very top edge of the page, over everything. Draw the
     * controls disabled yourself.
     * @default false
     */
    busy?: boolean;
    /**
     * Adds a last column with a trash button on every row. A click on it does not open the row's panel; it calls this with the
     * row. The page decides what removing means (and whether to ask or to offer Undo).
     */
    onRemoveRow?: (row: Row) => void;
    /** The trash button's name and tooltip for a row, to tell what goes with it ("Remove Gold Club and 1 milestone"). Left out, `labels.removeRow` of the row's title. */
    getRemoveLabel?: (row: Row) => string;
    /** Whether a row has a trash button. A row it answers `false` for has none (a fixed row). Left out, every row has one. */
    isRowRemovable?: (row: Row) => boolean;
    /** Turns the trash buttons and the bar's trash off while a removal is on its way. @default false */
    removeDisabled?: boolean;
    /**
     * Adds a first column of checkboxes, with one in the header that ticks every row on the page, and a floating bar at the
     * bottom of the screen while rows are ticked. With `getParentId`, ticking a row also takes the rows under it (their boxes
     * show ticked and locked); ticking only a child takes only that child.
     * @default false
     */
    selectable?: boolean;
    /**
     * Lets a person choose rows by clicking them: Ctrl or Cmd with a click adds or removes one row, Shift with a click chooses the rows
     * from the last one clicked to this one (from this one alone when none was clicked; with Ctrl or Cmd held too, they are added to what
     * is chosen). A click with Ctrl, Cmd or Shift never opens a panel, whatever row it is on. A plain click opens the row's panel as
     * before (and clears what was chosen, unless `selectable` is on). The chosen rows are marked, and the floating bar appears at the bottom with its count, the actions from
     * `selectionActions` and a close button. With `getParentId`, only rows that have a parent (a group's rows, not its heading) are chosen.
     * @default false
     */
    selectByClick?: boolean;
    /** Rows to draw dimmed (a finished one), except the cells of a `tick` column. */
    isRowDimmed?: (row: Row) => boolean;
    /** Extra controls in the floating bar, before the trash and close buttons: given the chosen rows and a function that clears the choice. */
    selectionActions?: (rows: Row[], clear: () => void) => React$1.ReactNode;
    /** Called with the ticked rows whenever the selection changes (rows ticked on their own, not those that come with a parent). */
    onSelectionChange?: (rows: Row[]) => void;
    /**
     * Entries of a "..." menu in the floating bar, opening upward, for the ticked rows (a "Mark complete", say). Called each time the bar
     * draws; the selection is cleared after an entry runs unless it gives `keepSelection`. An empty list leaves the button out.
     */
    /** The name and tooltip of the bar's menu button (`selectionMenu`). @default 'More actions' */
    selectionMenuLabel?: string;
    selectionMenu?: (rows: Row[]) => {
        label: string;
        icon?: string;
        onClick: () => void;
        keepSelection?: boolean;
    }[];
    /** Adds a trash button to the floating bar; called with the ticked rows. The selection is cleared afterwards. */
    onRemoveSelected?: (rows: Row[]) => void;
    /** A second line in the floating bar for the ticked rows, to tell what goes with them ("1 milestone goes with them"). */
    getSelectionNote?: (rows: Row[]) => string | undefined;
    /**
     * A new row is being made and has no id yet. The panel opens at once with a spinner and the `pending` words, and cannot
     * be closed until this is false. Then give the new row's id as `openRowId`: the panel shows its details when it arrives.
     * If the call failed, set this to false with no `openRowId` and the panel closes.
     * @default false
     */
    pending?: boolean;
    /** The height the table may grow to before its rows scroll under the header. */
    maxHeight?: DataTableProps['maxHeight'];
    /**
     * With `stickyHeaderOffset`: the toolbar stays pinned under the page's bars as before, but the rows scroll inside the table, which is
     * as tall as the window below the toolbar, instead of moving with the page. The header (and, with `sections`, each section's
     * heading) then stays in place with plain CSS, so it never lags the scroll. Without `stickyHeaderOffset` it has no effect.
     * @default false
     */
    scrollInside?: boolean;
    /** The page scrolls instead of the table, and the header sticks to the window this far down (see `DataTableProps.stickyHeaderOffset`). Replaces `maxHeight`. */
    stickyHeaderOffset?: DataTableProps['stickyHeaderOffset'];
    sx?: SxProps<Theme>;
}

/**
 * DetailsTable — an internal layer of `TimelineBoard`'s list view, not a component for a screen: a screen uses the board's list view
 * or a named preset (the table standard, #1090). A table to scan, with a panel from the right that holds everything a row has. Every row is one line
 * of the same height and long text is cut with an ellipsis. A click on a header sorts, and a click on a row (or Enter
 * on it from the keyboard) opens the panel.
 *
 * It is built on `DataTable` and takes the rows of whatever the page lists: columns say how to draw each cell, and
 * `renderDetails` what the panel shows.
 * - **Sorting.** Give `sortModel` and `onSortChange` and the parent owns the sort and the rows' order (a server can
 *   sort a page of a long list). Leave them out and the table sorts the rows itself, by each column's `sortValue`.
 * - **Filtering.** Each column's menu has Sort and Filter, and the filters show as chips above the table. Give
 *   `filterModel` and `onFilterChange` and the parent owns them and the rows (a server can filter); leave them out and
 *   the table filters the rows itself, by each column's `filterValue`.
 * - **Reordering.** Give `reorderable` and `onReorder` and each row gets a drag handle (the keyboard works too). The
 *   parent owns the order, and the header sort is off.
 * - **Columns menu.** Give `columnsStorageKey` and a menu lets a person hide columns, remembered in their browser.
 * - **Toolbar.** One search-first row (search, Filter, Sort, Columns, a `toolbarToggle`, the hint behind an info button, and a
 *   More menu of `toolbarMenuItems`), a status line of `toolbarQuickFilters` and the `toolbarCount`, and the active filters as
 *   removable chips. At phone width Sort, Columns, the toggle and the hint fold into More.
 * - **Words.** `labels` gives the table's own words in the page's language.
 *
 * @example
 * <DetailsTable
 *   rows={items}
 *   getId={(item) => item.id}
 *   columns={[{ key: 'name', label: 'Name', render: (item) => item.name, sortValue: (item) => item.name }]}
 *   detailsLabel="Item"
 *   getTitle={(item) => item.name}
 *   renderDetails={(item) => <DetailsField label="Notes">{item.notes}</DetailsField>}
 * />
 */
declare function DetailsTable<Row>({ rows, getId, getParentId, sections, collapsedSections, columns, sortModel, onSortChange, reorderable, rowHandles, onReorder, onMoveRow, onMoveRows, moveGroupIds, isRowDraggable, renderGroupEnd, dropTargets, onDropOnTarget, dropTargetsLabel, totalRows, page: serverPage, onPageChange, onPageSizeChange, search: searchProp, onSearchChange, loading: loadingRequested, loadFailed, onRetry, slowAfterMs, slow: slowFromParent, defaultSortModel, filterModel, onFilterChange, defaultFilterModel, detailsLabel, getDetailsLabel, defaultOpenId, openRowId, onOpenChange, getTitle, getPanelTitle, renderDetails, onRowClick, getRowMenuItems, getRowActions, renderRowActions, headingCollapse, getTitleMark, columnsStorageKey, onOwnSortChange, toolbarActions, toolbarStart, toolbarQuickFilters, toolbarCount, toolbarToggle, toolbarMenuItems, labels, maxHeight, stickyHeaderOffset, scrollInside, pagination, toolbar, busy, saving, pending, onRemoveRow, getRemoveLabel, removeDisabled, isRowRemovable, selectable, selectByClick, selectionMenu, selectionMenuLabel, isRowDimmed, selectionActions, onSelectionChange, onRemoveSelected, getSelectionNote, sx, }: DetailsTableProps<Row>): React$1.JSX.Element;

interface DetailsFieldProps {
    /** The small heading over the value. */
    label: string;
    /**
     * The size of the label and of a plain-text value: `'small'` is a caption over body text (the default); `'medium'` is body type
     * for both (14px), the size of the labels and values of a form, for a panel that sits beside form fields; `'large'` is a
     * label in the library's one label style (14px, semi-bold, the primary text colour) over a value in the type and colour of a
     * form's values, so a panel's values look as the form's beside it. The colours are the theme's text colours, so it follows light and dark.
     * @default 'small'
     */
    size?: 'small' | 'medium' | 'large';
    children: React$1.ReactNode;
}
/** A labelled value for a `DetailsTable` panel: a small heading over the text. */
declare function DetailsField({ label, size, children }: DetailsFieldProps): React$1.JSX.Element;

/**
 * Splits rows into pages of about `pageSize` rows, breaking only between top-level rows, so a row and its children
 * (rows whose `getParentId` names a row in the list) stay on one page. A page runs past `pageSize` to keep a group
 * whole. Rows are given in the order to show: a parent, then its children.
 */
declare function paginateGroups<Row>(rows: readonly Row[], getId: (row: Row) => string | number, getParentId: ((row: Row) => string | number | undefined) | undefined, pageSize: number): Row[][];

/** What a task is: a phase groups tasks, a milestone is a point in time, a task is the default. The SDK's three kinds. */
type TaskKind = 'phase' | 'milestone' | 'task';
/** Who last edited an item, as a label (an email, say), and when (ISO 8601). */
interface ItemLastEdited {
    by: string | null;
    at: string;
}
/** One task of any kind. Matches the SDK's `TaskRecord`. A milestone's date is `end`; it has no `start`. */
interface TaskRecord {
    id: string;
    kind: TaskKind;
    title: string;
    description?: string | null;
    /** A date as the app stores it (`2026-11`, `2026-11-28`, `~1992`): the contract does not parse it. */
    start?: string | null;
    end?: string | null;
    done: boolean;
    /** `null` for a task at the top. */
    parentId: string | null;
    order: number;
    customFields: Record<string, unknown>;
    version: number;
    lastEdited?: ItemLastEdited | null;
    /** Reserved for one database that serves several sites. */
    projectId?: string | null;
}
/**
 * A read-only record that is not a task (an audit entry, a component of an inventory, an activity entry): what `toRecordView` turns
 * into a view, with no done, version or order. Its field values go to the drawer's `values`, by field name.
 */
interface ItemRecord {
    id: string;
    /** The key of the record's kind in the app's `ItemKinds`, whose fields the drawer shows. */
    kind: string;
    title: string;
    description?: string | null;
}
/** The fields a person changed, and the version they were edited from. Matches the SDK's `TaskPatch`. */
interface TaskPatch {
    version: number;
    title?: string;
    description?: string | null;
    start?: string | null;
    end?: string | null;
    done?: boolean;
    customFields?: Record<string, unknown>;
}
/**
 * What happened to one of an item's children. Matches the SDK's `ChildEvent`.
 *
 * A change to a child that already exists carries the `version` the person edited it from (the child row's own), the same
 * as a patch does, so the store can refuse it as stale when someone else saved first. `removed` carries none, and neither
 * does `added`. Each change raises the child's version by one, so when one save holds several events for the same child
 * (renamed, then moved), a later one carries the version the child will have once the earlier ones are applied.
 */
type ChildEvent = {
    type: 'added';
    title: string;
    kind?: TaskKind;
    after?: string | null;
} | {
    type: 'renamed';
    id: string;
    title: string;
    version: number;
} | {
    type: 'moved';
    id: string;
    parentId: string | null;
    after?: string | null;
    before?: string | null;
    version: number;
} | {
    type: 'removed';
    id: string;
} | {
    type: 'ticked';
    id: string;
    done: boolean;
    version: number;
};
/**
 * One kind an app uses (a phase, a milestone, a task, or a content block). `label` is required and has no library default:
 * the app names its kinds in its own words (Sklop and Korak, Phase and Component, Page). `fields` are the properties the
 * drawer shows for this kind, as DynamicForm fields.
 */
interface ItemKind {
    label: string;
    /** The heading of this kind's list of children ("Koraki", "Tasks"). */
    childLabel?: string;
    fields: readonly DynamicFieldConfig[];
}
/** Every kind an app uses, by the kind's key. A task's key is its `TaskKind`; a content type uses its own key. */
type ItemKinds = Readonly<Record<string, ItemKind>>;
/**
 * The parts of a drawer, in the one order every drawer draws them. `activity` is drawn when the app gives the drawer its `activity`
 * (see `ItemActivity`); it is not a part of the view.
 */
type ItemSection = 'header' | 'properties' | 'description' | 'children' | 'meta' | 'activity';
/** A group of properties (an accordion). Every accordion starts collapsed, with no exceptions. */
interface ItemPropertyGroup {
    name: string;
    defaultOpen: false;
}
/** One child as a compact row, like an FAQ question. */
interface ItemChildRow {
    id: string;
    kind: string;
    title: string;
    done: boolean;
    /** The version of the child as the drawer was given it: the events that change this child carry it back. */
    version: number;
}
/**
 * Tasks save as they are edited, one field at a time with a version; content is edited into a draft and then published; a form (a
 * page's details) is edited and saved whole with one Save button, with no version and no draft.
 */
type ItemSaveMode = 'live' | 'draft' | 'form';
/** What the drawer draws for one item. An adapter builds it from a task (see `toItemView`) or from a content item. */
interface ItemView {
    id: string;
    /** The key of the item's kind in the app's `ItemKinds`. */
    kind: string;
    /** The kind's label, from the app: shown above the title. */
    kindLabel: string;
    title: string;
    done: boolean;
    /** Which parts the drawer draws, always in the standard order and always starting with the header. */
    sections: readonly ItemSection[];
    saveMode: ItemSaveMode;
    /** The properties, as DynamicForm fields; their `group` names one of `groups`. */
    properties: readonly DynamicFieldConfig[];
    groups: readonly ItemPropertyGroup[];
    /** A task's dates. `point` is true for a milestone, which has an end and never a start. */
    dates?: {
        start: string | null;
        end: string | null;
        point: boolean;
    };
    description?: string | null;
    children?: {
        label: string;
        rows: readonly ItemChildRow[];
    };
    meta?: {
        version: number;
        lastEdited: ItemLastEdited | null;
    };
}
/** One entry of an item's history, already in words: who did what, and when. */
interface ItemActivityEntry {
    /** Unique among the entries. */
    id: string;
    /** Who did it, as a label (an email, say); `null` when it is not known. */
    by: string | null;
    /** What happened, in the app's words ("Ana changed the title"). */
    what: string;
    /** When, as a timestamp (ISO 8601); the app words it with `ItemActivityWords.when`. */
    at: string;
    /** The words before and after the change, when it makes sense to show them. Either may be left out (an add has no before). */
    before?: string | null;
    after?: string | null;
}
/** Every word of the activity part. All of them come from the app: the library has no English fallback. */
interface ItemActivityWords {
    /** The heading of the section. */
    title: string;
    /** Said to a screen reader while the history is being read. */
    loading: string;
    /** Said when the history could not be read, with `retry` as the button. */
    failed: string;
    retry: string;
    /** Said when the history is read and has no entry. */
    empty: string;
    /** The button that reads older entries (needs `hasMore`). */
    showMore: string;
    /** The labels of an entry's before and after. */
    before: string;
    after: string;
    /** Who did it and when, as the line under an entry. The app words the time in its own language and its visitor's time zone. */
    when: (by: string | null, at: string) => string;
}
/**
 * What an app gives a drawer as the item's history. While it is `loading` the drawer (a `DetailsDrawer` around it) shows its one thin bar
 * at the very top, and a screen reader is told in `words.loading`; outside a `DetailsDrawer` there is no bar; when
 * it could not be read (`failed`) it says so, kindly, with Try again; when `ready` the entries are drawn, newest first, in a section
 * that starts collapsed like every other.
 */
interface ItemActivity {
    status: 'loading' | 'failed' | 'ready';
    /** The entries read so far. The drawer shows the newest first, whatever order they come in (an entry whose `at` cannot be read goes last). */
    entries?: readonly ItemActivityEntry[];
    /** There are older entries than the ones given: the drawer draws `words.showMore`, which calls `onShowMore`. */
    hasMore?: boolean;
    /** Reads older entries. Without it there is no show more button. */
    onShowMore?: () => void;
    /** The older entries are being read: the show more button waits. */
    loadingMore?: boolean;
    /** Called by Try again, when the history could not be read. Without it the message has no button. */
    onRetry?: () => void;
    words: ItemActivityWords;
}
/** The words of a content item's draft and publish bar. Required by an app that edits content as a draft: no English is shown. */
interface ItemDraftWords {
    saveDraft: string;
    savingDraft: string;
    publish: string;
    publishing: string;
    /** Said while the form holds changes that are not saved as a draft. */
    unsaved: string;
    draftSaved: string;
    published: string;
    /** Said when a request failed and the app gave no message. */
    failed: string;
    /** The button that takes back the last change (needs `onUndo`). */
    undo?: string;
    /** The button on a refused, out-of-date save that loads the item again (needs `onReload`). */
    reload?: string;
}
/** A refusal an app answers with: its words, and whether the save was refused because someone saved a newer version first. */
interface ItemDraftRefusal {
    text: string;
    stale?: boolean;
}
/** What a save or publish answers: nothing when it worked, else the refusal in words. */
type ItemDraftOutcome = void | string | ItemDraftRefusal;
/** The words of a task's dates. Without them the dates are not drawn: the library has no English to label them with. */
interface ItemDateWords {
    /** The group the dates sit in. */
    group: string;
    /** The one date of a milestone (a point in time). */
    date: string;
    start: string;
    /** The label of a task's due date, which can have a start date inside it. */
    end: string;
    /** What an empty date says, muted, in place of a dash ("No due date"). */
    empty?: string;
    /**
     * How the generated due date field is set up, for an app that is not in English or offers fewer precisions: its words
     * (`timelineDateLabels`), the precisions it offers (`timelineDatePrecisions`) and how its value reads in view mode.
     */
    field?: Pick<DynamicFieldConfig, 'timelineDateLabels' | 'timelineDatePrecisions' | 'renderValue'>;
}
/** Every word the drawer shows. All of them come from the app: the library has no English fallback. */
interface ItemDetailsWords {
    /** The label of the done switch. */
    doneLabel: string;
    /** The words on the done button while the item is open: "Mark complete". @default 'Mark complete' */
    markComplete?: string;
    /** The words on the done button once the item is done: "Completed". @default 'Completed' */
    completed?: string;
    /** The label of the description field, and the name of the group it sits in. */
    descriptionLabel: string;
    /** The words of the read-only done switch and of a yes/no property. */
    yes: string;
    no: string;
    /** The Save and Cancel buttons beside a field being edited, and what is announced while and after a save. */
    save: string;
    cancel: string;
    saving: string;
    saved: string;
    /** Announced when a save is refused because a field is invalid. */
    invalid: string;
    /** The label of the title field. Without it the title is only a heading; with it, and `onPatch`, the title is edited in place. */
    titleLabel?: string;
    /** The words of the dates; without them a task's dates are not drawn. */
    dates?: ItemDateWords;
    /** The draft and publish bar's words; without them a `draft` item has no bar. */
    draft?: ItemDraftWords;
    /**
     * Every word of the children's list (adding, moving, removing, undoing). Required for an item with children, so none falls
     * back to English: without it the children are not drawn. `addFirstItem` may be left out (the empty list then says `addItem`).
     */
    checklist?: Required<Omit<ChecklistLabels, 'addFirstItem'>> & Pick<ChecklistLabels, 'addFirstItem'>;
    /** The sentences of a coded refusal returned by `onPatch`. Without them a refusal reads as `invalid`. */
    refusals?: ItemRefusalWords;
    /** The meta line: the version, and who last edited it and when. */
    version: (version: number) => string;
    /**
     * Who last edited it and when. `at` is the stored timestamp as the view holds it (an ISO string); the app formats it in its
     * own language and its visitor's time zone, as it does every other date.
     */
    lastEdited: (by: string | null, at: string) => string;
}
/**
 * A save the store refused, with a code, so the drawer can word it in the app's language. The same shape as the SDK's refusal,
 * minus `ok`: a patch from an older version is `stale` (who saved the newer one), a field the store did not accept is `invalid`
 * with an issue for each (a `path`, a `code` and the numbers the sentence needs), and the rest are one fixed sentence each.
 */
type ItemRefusal = {
    kind: 'stale';
    newerVersion: number;
    changedBy: string | null;
} | {
    kind: 'invalid';
    issues: readonly {
        path: string;
        code: string;
        params?: Record<string, unknown>;
    }[];
} | {
    kind: 'in-use';
} | {
    kind: 'not-found';
} | {
    kind: 'forbidden';
} | {
    kind: 'failed';
};
/** The sentences of a refusal, in the app's language: none has an English default. */
interface ItemRefusalWords {
    /** Another person saved a newer version first: who (`null` when unknown) and which version. */
    stale: (changedBy: string | null, newerVersion: number) => string;
    /** One refused field: its issue's code, the numbers it needs and the field's name. The sentences of every issue are joined. */
    issue: (code: string, params: Record<string, unknown>, path: string) => string;
    inUse: string;
    notFound: string;
    forbidden: string;
    failed: string;
}
/** What a save carries besides the changed fields: the version the item was edited from, `null` when the view has none. */
interface ItemPatchContext {
    version: number | null;
}
interface ItemDetailsProps extends Omit<StackProps, 'children' | 'onChange'> {
    /** What to draw, built by `toItemView` or by an adapter for a content item. */
    view: ItemView;
    /** The properties' values by field name, and `description`. */
    values?: Readonly<Record<string, unknown>>;
    words: ItemDetailsWords;
    /**
     * Draws the kind and the title at the top. Turn it off when a frame around the drawer already shows them (a drawer's own
     * heading), so the item is named once. The done switch stays. @default true
     */
    showHeading?: boolean;
    /**
     * Draws the meta line (the version and who last edited it) at the end. Turn it off when the app already shows the version (a content
     * item's status chip does). The version still reaches `onPatch` and `onSaveDraft`. @default true
     */
    showMeta?: boolean;
    /**
     * One sentence shown in place of the properties, for an item with nothing to show or edit (a page that has no details). The heading,
     * the children and the actions stay.
     */
    notice?: ReactNode$1;
    /** The properties' groups, when the app arranges them itself (a list of rows, one group per row). Every group starts collapsed unless it names one open. */
    groups?: DynamicFormProps['groups'];
    /**
     * Accordions only above this many fields (not counting the title, the description and the Steps list); at or below it every
     * section is open with a plain heading. `null`: always accordions, for a drawer type that keeps them. @default 6
     */
    accordionAbove?: number | null;
    /** Draft mode: changes when the app rebuilt the fields (rows added, removed or moved); the drawer draws them again and keeps the edits it holds. */
    rowsKey?: number;
    /** Draft mode: something is unsaved that the drawer does not hold (rows changed). It turns Save draft on and Publish saves first. */
    changed?: boolean;
    /** Draft mode: what is shown is already live and nothing differs, so Publish is off until something changes. @default false */
    nothingToPublish?: boolean;
    /**
     * A property, the description or the done state edited on its own: only the changed field, by name, and the version it was
     * edited from. Return a message (or throw) to show it as the error of that save, or the store's coded refusal (`ItemRefusal`),
     * which the drawer words with `words.refusals` ("Ana saved this first"). Without it the drawer is read-only.
     */
    onPatch?: (fields: Record<string, unknown>, context: ItemPatchContext) => void | string | ItemRefusal | Promise<void | string | ItemRefusal>;
    /**
     * What `onPatch` cannot save, so the drawer draws it read-only instead of letting a person try and fail: `fields` (the properties,
     * the description and the title) and `done` (the done switch). Left out, everything `onPatch` can be called for is editable.
     */
    locked?: {
        fields?: boolean;
        done?: boolean;
    };
    /**
     * A content item (`saveMode: 'draft'`) is edited into a draft: the form holds the edits, and Save draft hands back every value
     * with the version they were edited from. Return a message (or throw) to show it as the error. Needs `words.draft`.
     */
    onSaveDraft?: (values: Record<string, unknown>, context: ItemPatchContext) => ItemDraftOutcome | Promise<ItemDraftOutcome>;
    /** Publishes the draft, after saving any unsaved changes. Return a message (or throw) to show it as the error. */
    onPublish?: (context: ItemPatchContext) => ItemDraftOutcome | Promise<ItemDraftOutcome>;
    /**
     * Draft mode, when the app keeps the draft itself (so it can undo): each field edit is handed to it instead of held by the
     * drawer, and Save draft hands back no values of its own (the app saves its draft). Pair with `onUndo` and `undoCount`.
     */
    onHold?: (edits: Record<string, unknown>) => void;
    /** Takes back the last change; the Undo button shows while `undoCount` is above 0. Needs `words.draft.undo`. */
    onUndo?: () => void;
    undoCount?: number;
    /** Loads the item again after a stale save; the Reload button needs `words.draft.reload` and a refusal that says `stale`. */
    onReload?: () => void;
    /** What happened to a child: added, moved, removed or ticked. Without it the children cannot be changed. */
    onChildEvent?: (event: ChildEvent) => void;
    /** A click on a child opens that child's own drawer. */
    onOpenChild?: (id: string) => void;
    /**
     * A `form` item (`saveMode: 'form'`) is edited and saved whole: every field is open for editing and one Save button hands back
     * every value. Return a message (or throw) to show it as the error of the save. Without it a form item is read-only.
     */
    onSaveAll?: (values: Record<string, unknown>) => void | string | Promise<void | string>;
    /**
     * The form's own checks across fields, run after the built-in ones (required, length), for a `form` item. Their messages show on
     * the fields (a react-hook-form resolver).
     */
    resolver?: DynamicFormProps['resolver'];
    /**
     * Controls the app draws in the drawer's own action bar (through `DetailsDrawerActions`) and the dialogs they open: a page's
     * Unpublish, Rename and Delete, say (`PageItemActions`). Drawn after the form, in any save mode.
     */
    actions?: ReactNode$1;
    /**
     * Whether the children are tickable. `false` is a plain list for children that are not tasks (a career's milestones): no
     * checkbox on a row and no ticked count, while adding, renaming, moving, removing and opening a child stay. @default true
     */
    childrenCheckable?: boolean;
    /**
     * The item's history, drawn as the last part of the drawer in a section that starts collapsed. Left out, no history is drawn (the
     * drawer is as it was). The app reads it when the drawer opens and tells the drawer how that is going. See `ItemActivity`.
     */
    activity?: ItemActivity;
}
/**
 * What `ItemDetails` needs to draw a content item (a block or page of a CMS) in several languages: it loads the item per
 * language, keeps the draft with its Undo, saves and publishes through the source, and deletes. A site maps its server actions
 * to `source`. Every word is the site's own (`words`).
 */
type ItemDetailsContent = CmsItemEditorOptions;
/** `ItemDetails` in content mode: with `contentItem` it loads and edits a CMS item, and `view` and `words` are not given. */
interface ItemDetailsContentProps extends Omit<StackProps, 'children' | 'onChange'> {
    contentItem: ItemDetailsContent;
    /** Content mode draws from `contentItem`: a `view` and `words` are not given. */
    view?: never;
    words?: never;
    /** Draws the item's kind and title at the top; off by default, as a frame around the drawer shows them. @default false */
    showHeading?: boolean;
    /** See `ItemDetailsProps.accordionAbove`. */
    accordionAbove?: number | null;
}
/** What an action of a page's details answers: nothing when it worked, or a refusal to show (a thrown error shows the failed words). */
type PageActionOutcome = void | string | null | undefined;
/**
 * Every word of a page's drawer actions, and every one required, so no English default reaches a screen in another language.
 * Build them with `createPageItemActionsWords(catalog)` from `@littlebranches/giselle-mui/cms-words`.
 */
interface PageItemActionsWords {
    /** The Unpublish button. */
    unpublish: string;
    /** The Unpublish button while it works. */
    unpublishing: string;
    /** Said after the page was unpublished: visitors no longer see it. */
    unpublished: string;
    /** The Rename button (it renames the page's address). */
    rename: string;
    /** The rename dialog's heading. */
    renameTitle: string;
    /** The address field's label. */
    slugLabel: string;
    /** The label of a fixed page's address, shown read-only. */
    address: string;
    /** Under the address field: the old address redirects to the new one, from the old address. */
    redirectNote: (oldSlug: string) => string;
    /** The Rename button of the dialog. */
    renameConfirm: string;
    /** The same while it works. */
    renaming: string;
    /** An empty address. */
    slugRequired: string;
    /** An address that is not lowercase words joined by single hyphens. */
    slugFormat: string;
    /** An address over the limit, from the limit. */
    slugTooLong: (max: number) => string;
    /** The address typed is the page's own. */
    slugSame: string;
    /** The Delete button. */
    delete: string;
    /** The delete dialog's heading. */
    deleteTitle: string;
    /** What deleting does: the page is removed and its old address stops resolving, from the page's address (`null` when it has none). */
    deleteMessage: (slug: string | null) => string;
    /** The Delete button of the dialog. */
    deleteConfirm: string;
    /** The same while it works. */
    deleting: string;
    /** The Cancel button of the dialogs. */
    cancel: string;
    /** An action threw: nothing changed (a lost connection, say). */
    failed: string;
}
/** Props for `PageItemActions`. */
interface PageItemActionsProps {
    /** The page's address now, without the leading `/` (`null` for a page with no address of its own). */
    slug: string | null;
    /** Whether visitors see the page now. Unpublish is off while it is not. @default true */
    published?: boolean;
    /** Takes the page off the site. Return a string, or throw, to show it as a refusal. Left out, there is no Unpublish. */
    onUnpublish?: () => PageActionOutcome | Promise<PageActionOutcome>;
    /** Changes the page's address (the old one then redirects). Return a string (the address is taken, say), or throw, to show it. Left out, there is no Rename. */
    onRename?: (newSlug: string) => PageActionOutcome | Promise<PageActionOutcome>;
    /** Deletes the page, after a confirmation. Return a string, or throw, to show it. Left out, there is no Delete. */
    onDelete?: () => PageActionOutcome | Promise<PageActionOutcome>;
    /** The most characters of an address. @default 100 */
    maxSlugLength?: number;
    /** Every word of the actions, in the site's language. */
    words: PageItemActionsWords;
}

/** The parts of a drawer, in the one order every drawer draws them. */
declare const ITEM_SECTIONS: readonly ItemSection[];
/** The checklist gives a child added in it an id starting with this, until the app stores it. */
declare const NEW_CHILD_ID_PREFIX = "new:";

/** The kind keys of a view's children, in the order they appear. */
declare function childKindsOf(view: ItemView): string[];
/**
 * The kinds an app used but never named, each once, in the order they were used. A kind with a blank label counts as
 * missing: the library has no English word to show in its place.
 */
declare function missingKindLabels(used: readonly string[], kinds: ItemKinds): string[];
/** Throws one clear error listing every kind that has no label. */
declare function assertKindsLabelled(used: readonly string[], kinds: ItemKinds): void;
/**
 * What the drawer draws for a task and its children. The header and the meta line are always there; the properties, the
 * description and the children only when there is something to show. Throws when the task or a child has a kind the app
 * never named.
 */
declare function toItemView(task: TaskRecord, kinds: ItemKinds, children: readonly TaskRecord[]): ItemView;
/**
 * The view of a read-only record that is not a task (an audit entry, a component of an inventory): its kind's fields as properties and its
 * description, and no done switch, children or meta line. Draw it with `ItemDetails` and no `onPatch`, with the record's values in
 * `values`.
 */
declare function toRecordView(record: ItemRecord, kinds: ItemKinds): ItemView;
/**
 * The events behind an edited list of children: the list the checklist sends (`{ id, label }` in its new order, a child
 * added in it has an id starting with `new:`) compared with the rows as they were. A child that is gone was removed, a
 * `new:` one was added, a changed label was renamed, and a kept child that is no longer in its place was moved, with the
 * children either side of its new place named (`null` at an end).
 *
 * Each event that changes a child carries the version of that child's row. The events are applied in order and each change
 * raises the child's version by one, so when one save holds several events for the same child (renamed, then moved), the
 * later one carries the version the child will have once the earlier ones are applied.
 */
declare function childEventsFromItems(parentId: string, rows: readonly Pick<ItemChildRow, 'id' | 'title' | 'version'>[], items: readonly {
    id: string | number;
    label: string;
}[]): ChildEvent[];

/**
 * The one details drawer's content, for every kind of item. Given a `view` (an item the app holds, built by `toItemView` or an
 * adapter), it draws a header, the properties and the description as one form whose accordions all start collapsed, the
 * children as a checklist and a meta line, and hands back only what changed. Given `contentItem` (a CMS item and its source), it
 * does the loading, the language tabs, the draft with Undo, Save draft and Publish, Preview and Delete itself, and draws the
 * same drawer. Every input is a field of the library's form layer.
 *
 * Quality status: beta, not audited (see roadmap.md).
 */
declare const ItemDetails: React$1.ForwardRefExoticComponent<(Omit<ItemDetailsProps, "ref"> | Omit<ItemDetailsContentProps, "ref">) & React$1.RefAttributes<HTMLDivElement>>;

interface PageItemDetailsOptions {
    /** The saved details. A new value (after a save, say) is a new item: give the drawer a new `key` with it. */
    value: PageDetailsValue;
    /**
     * Saves the details after one field was saved, whole, as they should be stored: empty texts left out, an empty picture `null`, and any language
     * the form does not offer kept as it was. Return a string, or throw, to show it as an error.
     */
    onSave: (value: PageDetailsValue) => void | string | null | undefined | Promise<void | string | null | undefined>;
    /** The language codes offered, in the order shown. */
    languages: readonly string[];
    /** The language whose title is required, and whose alt text is required once a picture is chosen. @default 'en' */
    requiredLanguage?: string;
    /** The most characters of each text; any left out use the defaults. */
    limits?: PageDetailsLimits;
    /** The site's picture library and upload. */
    assets: AssetPickerSource;
    /** Every word of the form, in the site's language. */
    words: PageDetailsFormWords;
    /** What the drawer calls a page, the name of the group its fields sit in, in the site's language. */
    kindLabel: string;
    /** What tells this page from another to the drawer: the form starts again from `value` when it changes. @default 'page' */
    id?: string;
    /** The page's address now, without the leading `/`; what the rename and delete dialogs name. `null` for a page with no address. @default null */
    slug?: string | null;
    /** Whether visitors see the page now: Unpublish is off while it is not. @default true */
    published?: boolean;
    /** Takes the page off the site, from a button in the drawer's action bar. Return a string, or throw, to show a refusal. Left out, no Unpublish. */
    onUnpublish?: () => PageActionOutcome | Promise<PageActionOutcome>;
    /** Changes the page's address; the old one redirects. Return a string (the address is taken, say), or throw, to show it. Left out, no Rename. */
    onRename?: (newSlug: string) => PageActionOutcome | Promise<PageActionOutcome>;
    /** Deletes the page after a confirmation that says its address stops resolving. Return a string, or throw, to show a refusal. Left out, no Delete. */
    onDelete?: () => PageActionOutcome | Promise<PageActionOutcome>;
    /**
     * A fixed page has an address the site's code owns (a home page at `/`): its texts and share picture are edited like any page's, but
     * it offers no Rename address, Unpublish or Delete, even when their callbacks are given, in a drawer's menu or in place, and its
     * address is shown read-only (needs `actionWords`, for the label). @default false
     */
    fixed?: boolean;
    /** The words of the three actions: needed when any is given, and for a fixed page's address label. */
    actionWords?: PageItemActionsWords;
    /** The most characters of an address. @default 100 */
    maxSlugLength?: number;
}
/**
 * The drawer's props for a page's details: pass them to `ItemDetails` (with `showHeading={false}` when a frame already names the
 * page, and a `key` that changes with the saved value).
 *
 * @example
 * <ItemDetails key={page.id} showHeading={false} {...pageItemDetailsProps({ value, onSave, languages, assets, words, kindLabel })} />
 */
declare function pageItemDetailsProps({ value, onSave, languages, requiredLanguage, limits, assets, words, kindLabel, id, slug, published, onUnpublish, onRename, onDelete, actionWords, maxSlugLength, fixed, }: PageItemDetailsOptions): Pick<ItemDetailsProps, 'view' | 'words' | 'groups' | 'onPatch' | 'locked' | 'resolver' | 'actions'>;

/**
 * A page's Unpublish, Rename (its address) and Delete, as entries of the details drawer's overflow menu
 * (`useDetailsDrawerMenuItems`), each offered only when its callback is given, so the action bar keeps only the main action (the
 * drawer's standard bar). Unpublish is offered only while the page is published, and Delete is always the last entry, in the
 * error colour after a divider. Outside a drawer there is no menu, so they are drawn in place as buttons. Rename and Delete ask in a dialog first, the way the
 * content drawer's delete does: rename says the old address will redirect, delete says the page is removed and its address stops
 * resolving. A callback's refusal (a string it returns, or an error it throws) is shown, and nothing is closed on it.
 */
declare function PageItemActions({ slug, published, onUnpublish, onRename, onDelete, maxSlugLength, words, }: PageItemActionsProps): React$1.JSX.Element | null;
declare namespace PageItemActions {
    var displayName: string;
}

/** A page's address: lowercase letters and digits in words joined by single hyphens, as the Sections SDK checks it. */
declare const PAGE_SLUG_PATTERN: RegExp;

/**
 * Why `typed` cannot be the page's new address, in the words of the site, or `undefined` when it can. The server still has the
 * last say (an address another page uses is refused there, and its answer is shown).
 */
declare function slugProblem(typed: string, current: string | null, words: Pick<PageItemActionsWords, 'slugRequired' | 'slugFormat' | 'slugTooLong' | 'slugSame'>, max?: number): string | undefined;

/**
 * One line of an audit log, typed here by its shape so the library needs no CMS package: who did what, when, and to what.
 * A site maps its own records to it (the CMS change log's entries, a component audit table's rows).
 */
interface AuditLogEntry {
    /** A unique id, also the row's id. */
    id: string | number;
    /** When it happened, as an ISO date and time. */
    at: string;
    /** Who did it, as a person knows them (an email, say); `null` when nobody can be named. */
    person: string | null;
    /** The kind of change: a key from the `actions` the log is given. */
    action: string;
    /** What the change was about, in words (an item's title, a page's address). */
    subject?: string | null;
    /** More facts, in words (a version and a language, say). */
    note?: string | null;
}
/** One kind of change the log can be filtered by: its key, and the words it is shown with. */
interface AuditLogAction {
    key: string;
    label: string;
}
/** A date filter: the day (`yyyy-mm-dd`, the viewer's own calendar day) the entries were on, before or after. */
interface AuditLogDateFilter {
    type: 'equals' | 'lessThan' | 'greaterThan';
    filter: string;
}
/**
 * What is asked of the log, and the whole state of its filters and page. A change to any filter goes back to page 1.
 * Hand it to the database as it is, after `auditLogDateRange` has turned the date into a range of moments.
 */
interface AuditLogQuery {
    /** Part of the person's name or email, ignoring case. An empty text is no filter. */
    person: string;
    /** The key of the kind of change, or `null` for every kind. */
    action: string | null;
    date: AuditLogDateFilter | null;
    /** Free text from the search box (`searchable`); the parent matches it however it likes (the subject, the note, the person). Left out, or empty, is no search. */
    search?: string;
    /** Part of the subject's title, ignoring case (`filterTitle`). Left out, or empty, is no filter. */
    title?: string;
    /** The page, from 1. */
    page: number;
    pageSize: number;
}
/** The moments a date filter covers: `from` inclusive, `to` exclusive, each an ISO instant, or `null` for no bound. */
interface AuditLogDateRange {
    from: string | null;
    to: string | null;
}
/**
 * The words of the table under the log: every one required, so no English default reaches a screen in another
 * language. The words of a load that fails or runs slow are here, since a log asks a server for its rows.
 */
type AuditLogTableWords = Required<Omit<DetailsTableLabels, 'menu' | 'toolbar' | 'columns' | 'columnsHidden' | 'empty' | 'rowMenu'>> & {
    toolbar: Required<DetailsTableToolbarLabels>;
    menu: Required<Omit<DataTableMenuLabels, 'showHiddenColumns'>>;
};
/** Every word of the log, and every one required. Build them with `createAuditLogWords(catalog)` from `@littlebranches/giselle-mui/cms-words`. */
interface AuditLogWords {
    /** The when column's header. */
    when: string;
    /** The person column's header. */
    person: string;
    /** The action column's header. */
    action: string;
    /** The subject column's header. */
    subject: string;
    /** The details column's header. */
    note: string;
    /** Said where an entry has no person. */
    noPerson: string;
    /** Shown instead of the table when nothing is recorded. */
    empty: string;
    /** The words of the table under the log. */
    table: AuditLogTableWords;
}
/** One more fact of an entry's drawer, drawn after who, when and what: its label and its value, both in the site's words. */
interface AuditLogEntryFact {
    key: string;
    label: string;
    value: string;
}
/**
 * Turns on the entry's own read-only drawer: a click on a row opens an `ItemDetails` drawer with who, when, what, the note, the subject's
 * link (`getSubjectHref`, when it gives a safe one) and any `facts`, in the site's words. Without `onRowClick` and this, a row opens
 * nothing.
 */
interface AuditLogEntryDetails<Entry extends AuditLogEntry = AuditLogEntry> {
    /** Every word of the drawer. */
    words: ItemDetailsWords;
    /** The drawer's small heading, naming what an entry is ("Change"). */
    label: string;
    /** More facts an entry carries (a renamed page's old and new address, say), drawn after the subject. */
    facts?: (entry: Entry) => readonly AuditLogEntryFact[];
}
/** Props for `AuditLog`. */
interface AuditLogProps<Entry extends AuditLogEntry = AuditLogEntry> extends Pick<DetailsTableProps<Entry>, 'loading' | 'loadFailed' | 'onRetry' | 'slowAfterMs' | 'toolbarStart' | 'toolbarActions' | 'toolbarMenuItems' | 'maxHeight' | 'scrollInside' | 'stickyHeaderOffset'> {
    /** The entries of the page shown, newest first. The log shows all of them and does not slice. */
    entries: readonly Entry[];
    /** How many entries match the filters, over all pages. */
    total: number;
    /** The filters and page shown. */
    query: AuditLogQuery;
    /** Called with the next query when a person sets a filter, picks a kind of change or moves to another page. */
    onQueryChange: (query: AuditLogQuery) => void;
    /** The kinds of change, drawn as quick filters in the order given; one at a time, a click on the active one clears it. */
    actions: readonly AuditLogAction[];
    /** An entry's link to what changed (its editor), or `null`: the subject then shows as text. A `javascript:` link stays text. */
    getSubjectHref?: (entry: Entry) => string | null | undefined;
    /** Opens the entry's own read-only drawer on a row click (see `AuditLogEntryDetails`). `onRowClick` wins over it. */
    entryDetails?: AuditLogEntryDetails<Entry>;
    /** Called with the entry a click (or Enter) on its row lands on, in place of opening the details. */
    onRowClick?: (entry: Entry) => void;
    /** The page sizes a person can choose from. @default [10, 25, 50] */
    pageSizeOptions?: readonly number[];
    /** Draws no Person column, for a log whose entries have no person worth showing. A `query.person` set by the parent stays as it is. @default false */
    hidePerson?: boolean;
    /** Lets a person filter the subject (its title) from the column menu, into `query.title`. @default false */
    filterTitle?: boolean;
    /**
     * Draws a search box in the toolbar: what is typed goes to `query.search` (page 1) on every change, so a parent that asks a server
     * debounces it. @default false
     */
    searchable?: boolean;
    /** The locale the dates are written in (a BCP 47 tag). Left out, the viewer's own. */
    locale?: string;
    /** An ISO time: an entry after it gets a change dot at the front of its row, in the row's left margin (the board's `rowMarker`; the parent says when the person last looked). */
    newSince?: string | null;
    /** What the marker means, said to screen readers. @default 'Something changed' */
    newLabel?: string;
    /** Every word of the log, in the site's language. */
    words: AuditLogWords;
    /** Overrides of the table's own words, which otherwise come from `words.table` and `words.empty`. */
    labels?: DetailsTableLabels;
    /** MUI sx forwarded to the table's root. */
    sx?: SxProps<Theme>;
}

/**
 * An audit log: who did what, when, and to what, one page at a time, on the board's list view in server mode. The parent owns the
 * filters and the page (`query`) and the rows of the page shown, so a server does the filtering and the paging: every change a person
 * makes comes back through `onQueryChange`. Person and date are filtered in their column menus, the kind of change with quick
 * filters, and a subject links to where it can be edited (`getSubjectHref`). A row opens the entry's own read-only drawer when
 * `entryDetails` is given.
 */
declare function AuditLog<Entry extends AuditLogEntry>({ entries, total, query, onQueryChange, actions, getSubjectHref, entryDetails, onRowClick, pageSizeOptions, hidePerson, filterTitle, searchable, locale, newSince, newLabel, words, labels, loading, loadFailed, onRetry, slowAfterMs, toolbarStart, toolbarActions, toolbarMenuItems, maxHeight, scrollInside, stickyHeaderOffset, sx, }: AuditLogProps<Entry>): React$1.JSX.Element;
declare namespace AuditLog {
    var displayName: string;
}

/** The query of a log nobody has filtered yet: every entry, page 1. */
declare const AUDIT_LOG_INITIAL_QUERY: AuditLogQuery;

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
 * A phase or sub-item that is a form item: a record edited whole with one Save button and no version or draft (a media library's
 * image, a page's details), as `pageItemDetailsProps` builds it for the one details drawer. With a `notice` the drawer shows that
 * sentence in place of the fields (a record with nothing to edit).
 */
type TimelineBoardFormItem = Pick<ItemDetailsProps, 'view' | 'words' | 'groups' | 'onSaveAll' | 'onPatch' | 'locked' | 'resolver' | 'actions' | 'notice'> & {
    /** What tells this version of the record from another: the drawer starts again from the new values when it changes (after a save). */
    key?: string;
};
/** What a board needs to draw its panel through `ItemDetails`: the app's kinds and words. */
interface TimelineBoardItemDetails {
    /** Every kind the board's items use, named in the app's words, with the fields the drawer shows for each. */
    kinds: ItemKinds;
    /** Every word the drawer shows. Left out, only content items (`content`) are drawn. */
    words?: ItemDetailsWords;
    /**
     * A phase or sub-item that is a content item (a CMS block, in several languages): answer what the one drawer needs to load and edit it
     * (`ItemDetails`' `contentItem`) and the board draws it in content mode, in place of the view built from the kinds. Called for the
     * phase or sub-item whose panel is open; answer nothing for an item that is not a content item. The kind's label still names it in
     * the heading, from `kinds`.
     */
    content?: (target: TimelineBoardPanelTarget) => ItemDetailsContent | undefined;
    /**
     * A phase or sub-item that is a form item (its fields are open for editing and one Save button saves them all, as a page's details
     * are): answer the drawer's form props and the board draws them in the drawer's form mode, in place of the view built from the kinds.
     * Called for the phase or sub-item whose panel is open (`target.subItem` is set for a sub-item); answer nothing for one that is not.
     * The kind's label still names it in the heading, from `kinds`. The panel's menu (Remove) is the board's own, so a form item is
     * removed the way every row is.
     */
    form?: (target: TimelineBoardPanelTarget) => TimelineBoardFormItem | undefined;
    /** The kind of a phase's sub-items. @default 'task' */
    subItemKind?: Exclude<TaskKind, 'phase'>;
    /**
     * Whether a phase's sub-items are tickable in the phase's drawer. `false` is a plain list for sub-items that are not tasks (a
     * career's milestones): no checkbox on a row and no ticked count, while adding, renaming, moving and removing stay. @default true
     */
    subItemsCheckable?: boolean;
    /**
     * Whether a click on a step in the phase's drawer opens that step's own drawer: its fields, its children and the phase as a link
     * back above it, in the same frame, whichever view the board shows. Without it the steps are a checklist and open nowhere.
     * @default false
     */
    openSubItems?: boolean;
    /**
     * The children of a sub-item's drawer (a component's tasks), which the site holds apart from the board's two levels and reads when
     * the drawer opens. Called for the sub-item whose drawer is open; answers its children, or nothing when it has none. Called while the
     * board draws, so it reads what the site already holds (and the site starts the read when the drawer opens, told by `onPanelChange`).
     */
    subItemChildren?: (target: {
        phase: TimelineBoardPhase;
        subItem: TimelineBoardSubItem;
    }) => TimelineBoardSubItemChildren | undefined;
    /**
     * The history of the phase or sub-item whose drawer is open, drawn as the drawer's last part (`ItemDetails`' `activity`: entries
     * already in the app's words, a load state, show more). Called while the board draws, so it reads what the site already holds (and
     * the site starts the read when the drawer opens, told by `onPanelChange`). Answer nothing for an item without a history. Left out,
     * no drawer has one.
     */
    activity?: (target: TimelineBoardPanelTarget) => ItemActivity | undefined;
}
/**
 * What a site gives the drawer of one sub-item as its children. While they are `loading` the drawer shows its one thin bar at the very
 * top; when they could not be read (`failed`) it says so, kindly, with Try again; when `ready` they are the drawer's list of children,
 * ticked, added, renamed, moved and removed as in a phase's drawer. The library has no English: the words are the site's.
 */
interface TimelineBoardSubItemChildren {
    status: 'loading' | 'failed' | 'ready';
    /** The children, in order, each ticked when done; with the version each was last saved at (for the events that change it). */
    rows?: readonly {
        id: string;
        title: string;
        done: boolean;
        version?: number;
    }[];
    /** The kind of the children, named in `kinds`. @default 'milestone' */
    kind?: Exclude<TaskKind, 'phase'>;
    /** Told what happened to a child (added, renamed, moved, removed, ticked). Left out, the children are read-only. */
    onEvent?: (event: ChildEvent) => void;
    /** Called with the id of a child that is opened. */
    onOpen?: (id: string) => void;
    /** Called by Try again, when the children could not be read. Without it the message has no button. */
    onRetry?: () => void;
    /** The words of the loading bar and of the message when they could not be read. */
    words: {
        loading: string;
        failed: string;
        retry: string;
    };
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
 * Border style of the connector line.
 * - `'solid'` (default) — the original filled 2px bar.
 * - `'dashed'` / `'dotted'` — a thin border-based line instead, the same technique
 *   `DecorativeMark`'s `'border-line'` kind uses (`border-left` + `currentColor`).
 */
type SpineConnectorLineStyle = 'solid' | 'dashed' | 'dotted';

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

type ReactNode = React$1.ReactNode;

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
    headerLeft?: React$1.ReactNode;
    /** Custom content for the right column header slot — see `headerLeft`. */
    headerRight?: React$1.ReactNode;
    /** A small control centred on the spine in the column-labels row: `ColumnLabelsRow`'s `centerContent`. */
    headerCenter?: React$1.ReactNode;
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
    headerTop?: React$1.ReactNode;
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
    headerFooter?: React$1.ReactNode;
    /**
     * A decorative layer behind the spine, centred horizontally on it and as tall as the timeline body (below the sticky
     * header, so it does not run under it), clipped to that box. Any React node; the component supplies no data and no
     * drawing, only the layer. It paints under the phase and marker rows and under the sticky header, is `aria-hidden`
     * and `pointer-events: none`, and renders in the full-width view only (the compact view has no spine). Omitting it
     * (or passing `null` or `false`) renders nothing extra: the timeline list is not wrapped.
     *
     * Decoration only: do not put content here that someone needs to read or click.
     */
    spineBackground?: React$1.ReactNode;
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

/** The id of a phase or a sub-item: stable, the same after every save. */
type TimelineBoardId = string | number;
/** What a source stamps on a phase each time it changes, so a save made from an older copy can be refused. */
type TimelineBoardVersion = string | number;
/** A date as text of the form `YYYY`, `YYYY-MM` or `YYYY-MM-DD`; empty or absent means no date. */
type TimelineBoardDate = string | null | undefined;
/**
 * One entry under a phase: an event, a step or a milestone, whatever the site calls it. In the details panel it is an
 * accordion with its date, title and body.
 */
interface TimelineBoardSubItem {
    /**
     * Stable: the same id after every save. A site's own data (ticks, say) is keyed by it. A sub-item added in the panel
     * comes to `saveSubItems` with a temporary id that starts with `new:`; the source gives it its own.
     */
    id: TimelineBoardId;
    title: string;
    /** The date as the page shows it, text such as "5 May 2026" or "Now"; it is not parsed. */
    date?: string | null;
    /** Markdown or plain text, as the site writes it. */
    body?: string | null;
    /** Whether the person has ticked it off, for the `'steps'` view. */
    done?: boolean;
    /**
     * The site's own data about this sub-item (a milestone's icon or details, say), by name. The board keeps it as it is and never
     * reads it; a site's `itemDetails` kind names the fields that show and edit it, and a column or a card reads it.
     */
    extras?: Readonly<Record<string, unknown>>;
    /**
     * The key in `itemDetails.kinds` whose label names this sub-item's drawer (an FAQ block, say, in a list of mixed items). It wins over
     * `itemDetails.subItemKind` for the heading only; the drawer's fields still come from `subItemKind`. `flatBoardSource` sets it.
     */
    kind?: string;
}
/**
 * What a site adds to a card of the timeline view: any field of the two-column timeline's own phase (platforms, photos,
 * clients, projects, a footer, the active and new flags, milestones, a tooltip, a hidden date or decoration), except the
 * ones the board keeps: the card's `key` (its place), its `anchor` and its `done` state (the ticks), and the plain rows
 * made of the sub-items (`children`), which `milestones` replaces. The board holds these as opaque data and never reads them.
 */
type TimelineBoardCardExtras = Partial<Omit<TimelinePhase, 'key' | 'anchor' | 'done' | 'children'>>;
/** The props of the two-column timeline a site may set on the timeline view; no other prop reaches it. */
type TimelineBoardTimelineProps = Pick<TimelineTwoColumnProps, 'sortOrder' | 'headerCenter' | 'spineLineStyle' | 'spineAlpha' | 'spineCasing' | 'spineBackground' | 'spineScale' | 'dotTrail' | 'liftHeader' | 'glossary'>;
/** A column the list view can draw. Every one has the width and the cell a career table draws it with. */
type TimelineBoardListColumn = 'number' | 'type' | 'title' | 'longTitle' | 'lane' | 'date' | 'steps';
/** One kind the toolbar's plus can add: a phase, a life event. */
interface TimelineBoardAddKind {
    /** What `source.addPhase` is told when this kind is chosen. */
    kind: string;
    /** The words of the menu item. For the first kind they also name the plus button and show in its tooltip. */
    label: string;
    /** A short tag at the right edge of the menu item, for example `Default`. */
    hint?: string;
    /** The title the new phase starts with; left out, `words.editor.newPhaseTitle`. */
    newTitle?: string;
}
/** What the panel is open on: a phase, and the milestone whose row opened it, if one did. */
interface TimelineBoardPanelTarget {
    phase: TimelineBoardPhase;
    subItem?: TimelineBoardSubItem;
}
/** One row of the list view. */
interface TimelineBoardRow {
    /** The table's id for the row: the phase's own id, or `sub:<phase id>:<sub-item id>` for a sub-item row. */
    id: string | number;
    phase: TimelineBoardPhase;
    /** Set on a sub-item row: the sub-item it shows. */
    subItem?: TimelineBoardSubItem;
    /** How many sub-items the phase has. */
    steps: number;
    /** `3` for the third phase, `3.2` for its second sub-item. */
    number: string;
    /** The row's kind: `'subItem'`, or what `list.kindOf` gave the phase (`'phase'` by default). */
    kind: string;
}
/**
 * A column the site defines (`list.extraColumns`), drawn beside the library's own. It sorts, filters, hides and moves like
 * one of them: the table's column menu, the Filter and Sort panels, the Columns panel and the remembered choice all take it.
 * Name its key in `list.columns` to place it; a column not named there follows the named ones.
 */
interface TimelineBoardListExtraColumn {
    /** Unique, and none of the library's column names (`number`, `type`, `title`, `longTitle`, `lane`, `date`, `steps`, and `rowMarker`, the marker column of `list.rowMarker`). It is the `field` of the sort and filter models. */
    key: string;
    /** The head's text. */
    label: string;
    /** A CSS width, for example `'120px'`. Left out, the column shares what is left. */
    width?: string;
    /** The cell on a phase row. Left out, the column is empty on phase rows (a column for milestones only). */
    renderPhase?: (phase: TimelineBoardPhase, row: TimelineBoardRow) => ReactNode$1;
    /** The cell on a milestone row. Left out, the column is empty on milestone rows (a column for phases only). */
    renderSubItem?: (subItem: TimelineBoardSubItem, phase: TimelineBoardPhase, row: TimelineBoardRow) => ReactNode$1;
    /** Makes the head sort the rows by this value. It is read only on the rows the column is drawn on; the others sort as empty text. */
    sortValue?: (row: TimelineBoardRow) => string | number;
    /** Makes the column filterable by this value. It is read only on the rows the column is drawn on; the others filter as empty. */
    filterValue?: (row: TimelineBoardRow) => DataTableFilterValue;
    /** What the filter compares: text, a number or a date (`yyyy-mm-dd`). @default 'text' */
    filterType?: DataTableFilterType;
    /** Whether the column offers a filter. Left out, it does when `filterValue` is given, or in server mode (where the site filters every column). */
    filterable?: boolean;
    /** The head's and the cells' alignment (amounts read best on the right). @default 'left' */
    align?: 'left' | 'center' | 'right';
    /** `false` hides the column until a person shows it from the Columns panel (which needs `list.columnsStorageKey`). @default true */
    visibleByDefault?: boolean;
}
/**
 * Marks rows of the list with a change dot, said once for the whole list (`TimelineBoardListOptions.rowMarker`). The board draws the dot,
 * at the front of the row, in the row's left margin: the dot says the row changed, whatever the cell, so it takes no width and moves no
 * column, whether a row has a dot or not. Every table built on the board (the page list, the media library, the audit and change logs, a
 * site's own) marks its rows this way, so the dot looks and sits the same in all of them.
 */
interface TimelineBoardRowMarker {
    /** Whether the row gets a dot. Called for every row the list draws: a sub-item row has `row.subItem`, a phase row has none (a flat source made with `flatBoardSource` has only sub-item rows). */
    isMarked: (row: TimelineBoardRow) => boolean;
    /** What the dot means, said to screen readers (and the accessible name of the marker column, whose head shows no text). Say it in the app's language. @default 'Something changed' */
    label?: string;
}
/** What the list view draws: which columns, whether sub-items are rows, and whether the head of a column sorts. */
/**
 * Server mode of the list: the sort, the filters, the search and the page belong to the site, which asks a server and gives the
 * board the rows of one page. The board shows the rows it is given and does none of those itself: it shows the values given here,
 * calls the callbacks when a person changes one, and reads the footer from `totalRows`. The rows are paged by milestone row, not
 * by phase: give `source.phases` the phases of the page, each with only its milestones on that page, and a phase the page starts
 * inside is drawn again, with its heading, at the top of the page. Dragging and moving milestones are off, since a page holds only
 * part of a phase.
 */
interface TimelineBoardListServer {
    /** The sort to show, by the key of a column, or none. */
    sortModel?: DataTableSortModel | null;
    /** Called with the next sort when a person sorts by a head or the Sort panel. The site asks its server and gives the rows. */
    onSortChange: (model: DataTableSortModel | null) => void;
    /** The filters to show, one per column key. */
    filterModel?: DataTableFilterModel;
    /** Called with the next filters when a person sets or removes one. */
    onFilterChange: (model: DataTableFilterModel) => void;
    /** The text in the search box. */
    search?: string;
    /**
     * Called with the text on every change: a site that calls a server debounces it. Left out, the search box filters the rows of the page
     * in memory and `search` is not used.
     */
    onSearchChange?: (search: string) => void;
    /** How many rows there are in all, over every page, for the footer's range and the last page. Not used by the `'sections'` layout. */
    totalRows?: number;
    /** The page shown, from 0. Not used by the `'sections'` layout. @default 0 */
    page?: number;
    /** Called with the page a person moves to. The site gives that page's rows. Not used by the `'sections'` layout. */
    onPageChange?: (page: number) => void;
    /** Rows per page. @default 25 */
    pageSize?: number;
    /** The page sizes on offer. @default [10, 25, 50] */
    pageSizeOptions?: readonly number[];
    /** Called with the page size a person chooses. The site gives the first page at that size. */
    onPageSizeChange?: (pageSize: number) => void;
    /**
     * Rows are on their way: one thin bar on the very top edge of the page, the rows (the table's, or the board's columns) kept but
     * dimmed and blocked, every control of the toolbar but the search box blocked too (the search box keeps its cursor, and reports
     * what is typed once the rows have come). After `slowAfterMs` without an answer the board says it is taking longer than usual, with
     * Try again (`onRetry`), and everything is usable again. @default false
     */
    loading?: boolean;
    /**
     * The rows could not be loaded: they stay as they were, at full strength and usable, with a calm message above them and Try again
     * (`onRetry`). Set it back to false when the next load starts. The words are `words.list.table` (`loadFailed`, `loadSlow`, `retry`).
     * @default false
     */
    loadFailed?: boolean;
    /** Called by Try again, in the message of a failed or slow load. Without it the message has no button. */
    onRetry?: () => void;
    /** How long rows may be on their way before the board says it is taking longer than usual, in milliseconds. @default 15000 */
    slowAfterMs?: number;
    /**
     * Every phase a milestone can be moved to, for the "Move to ..." items of its panel's menu. A page holds only some of the
     * phases, so the site names them all. With this and `source.moveSubItem`, a milestone can be moved to another phase in server
     * mode. Move up, Move down and the drag stay off, since a page cannot tell where a milestone is among the whole phase; the
     * move's `index` is always 0 and the site places the milestone. A milestone moved to a phase the page does not show leaves the
     * page at once, with Undo, as in the other mode. Left out or empty, a milestone is not moved in server mode.
     */
    moveTargets?: readonly TimelineBoardMoveTargetPhase[];
}
/** A phase a milestone can be moved to in server mode (`TimelineBoardListServer.moveTargets`). */
interface TimelineBoardMoveTargetPhase {
    id: TimelineBoardId;
    /** Said in the menu item ("Move to Build") and in the notice once it has moved. */
    title: string;
    /** A heading to list the phase under in the move drawer and picker, such as its status. */
    group?: string;
    /** How many milestones the phase holds, said beside it in the move drawer and picker. */
    count?: number;
}
/**
 * A details panel of a preset's own on a sub-item row: `AuditLog`'s entry drawer and `PageList`'s Open layout button still go through it.
 * Every part is optional; a row with none opens the board's own drawer.
 *
 * @deprecated Do not use on a screen: give the board `itemDetails` (the one `ItemDetails` drawer). Kept only for the library's presets
 * until their panels move onto the board's own drawer (#1090).
 */
interface TimelineBoardListInjectedPanel {
    /** The panel's body for a sub-item row. Answer `undefined` to leave a row to the board's own drawer. */
    render?: (subItem: TimelineBoardSubItem, phase: TimelineBoardPhase) => ReactNode$1 | undefined;
    /** Buttons in the panel's header (an Open layout button, say). */
    actions?: (subItem: TimelineBoardSubItem, phase: TimelineBoardPhase) => ReactNode$1;
    /** Called by a click (or Enter) on a sub-item row, in place of opening any panel. */
    onRowClick?: (subItem: TimelineBoardSubItem, phase: TimelineBoardPhase) => void;
}
interface TimelineBoardListOptions {
    /**
     * Marks the rows that changed since the person last looked (or any other rows a site wants marked) with a change dot at the front of
     * the row. See `TimelineBoardRowMarker`. Left out, no row is marked and the list has no marker column. The `'sections'` layout draws no
     * marker.
     */
    rowMarker?: TimelineBoardRowMarker;
    /**
     * A site's own details panel on sub-item rows.
     *
     * @deprecated Use `itemDetails` on the board. See `TimelineBoardListInjectedPanel`.
     */
    injectedPanel?: TimelineBoardListInjectedPanel;
    /**
     * Hands the sort, the filters, the search and the paging to the site's server (see `TimelineBoardListServer`). Left out, the
     * board sorts, filters and pages in memory, as before.
     */
    server?: TimelineBoardListServer;
    /**
     * The columns, left to right: `'number'` (`1`, and `1.2` for a sub-item), `'type'` (the row's kind: a plain word for a
     * phase, a coloured chip for any other kind), `'title'` (a sub-item's is indented under its phase), `'longTitle'` (a phase's own; a
     * sub-item's is read from `extras.longTitle`), `'lane'`, `'date'` (a phase's start and end; a sub-item's
     * date as its field shows it) and `'steps'` (the number of sub-items). The `'steps'` view adds its own columns after them.
     * @default ['title', 'lane', 'date', 'steps']
     */
    columns?: readonly (TimelineBoardListColumn | (string & Record<never, never>))[];
    /**
     * Columns the site defines, drawn after the ones `columns` names unless `columns` names them (by their `key`) to place them.
     * Left out, nothing is added.
     */
    extraColumns?: readonly TimelineBoardListExtraColumn[];
    /**
     * Names a new row before it is added, in the flat layout, as the `'sections'` layout names a new section: the toolbar's plus opens a
     * text box under the table, and the row is added with what is typed as its `title` (and the chosen kind), with no panel opened. For a
     * list whose row cannot exist without a name (an invitation needs an email address). `label` is the box's accessible name, in the
     * site's words. Left out, the plus adds a row at once, with `newTitle`, and opens its panel.
     */
    nameNewRow?: {
        label: string;
    };
    /**
     * Draws each phase's sub-items as rows under it, numbered `1.1`, `1.2`. A click on one opens its phase's panel at that
     * sub-item. Rows cannot be dragged while sub-items are rows. @default false
     */
    subItemRows?: boolean;
    /**
     * How the phases are laid out. `'flat'` is one table of phase rows (and their sub-items with `subItemRows`). `'sections'`
     * is one collapsible section per phase under one shared header: each section holds its phase's sub-items as rows, loads
     * them through `phasePaging` (the first page, the next when the section's end scrolls into view, and a "Show more" button for
     * the keyboard) and shows the phase's real count. It draws sub-items as rows whatever `subItemRows` says, and has no page
     * footer. @default 'sections' with `subItemView="steps"` (a checklist), else 'flat'
     */
    layout?: 'flat' | 'sections';
    /**
     * The phases that start collapsed in the `'sections'` layout (a site's Done phase, say). A person's own choice, once made, is
     * remembered per board under `columnsStorageKey` and wins over this.
     */
    collapsedByDefault?: readonly TimelineBoardId[];
    /**
     * Whether a section also loads its next page by itself when its end scrolls into view, as a Board column does. Off, a section loads
     * only from its "Show more" button, so scrolling past a long section to read the next one never makes it grow under you.
     * @default false
     */
    sectionsLoadOnScroll?: boolean;
    /**
     * With `layout: 'sections'`: how far a section's foot (its "Show more") is indented from the cell's padding, so that its left edge is
     * where the rows' titles start: a spacing number or a CSS length. A site whose first cell puts something before the title (a thumbnail,
     * an icon) gives that width and gap here.
     * @default 5 (the room before a sub-item's title, 40px)
     */
    sectionsEndIndent?: number | string;
    /**
     * Where the table scrolls when the page pins the board's bars (`stickyHeaderOffset`, or the `header`). `'inside'`: the toolbar stays
     * pinned and the rows scroll inside the table, which is as tall as the window below the toolbar, so the column headings and, in the
     * `'sections'` layout, each section's heading stay in place with plain CSS and never lag. `'page'`: the table is as tall as its rows
     * and the page scrolls; the headings are moved by a script, a frame behind the scroll. @default 'inside' for `'sections'`, else 'page'
     */
    tableScroll?: 'page' | 'inside';
    /** Whether the head of a column sorts the rows; `false` when the rows are in timeline order. @default true */
    sortable?: boolean;
    /**
     * The kind of a phase, the key of one of `words.list.kinds` (a life event, say). A sub-item row is always `'subItem'`.
     * @default () => 'phase'
     */
    kindOf?: (phase: TimelineBoardPhase) => string;
    /**
     * The kinds the toolbar's plus can add. The first is the default: the plus runs it and the menu beside it lists every kind.
     * Left out, the plus adds a plain phase and there is no menu.
     */
    addKinds?: TimelineBoardAddKind[];
    /**
     * How tall the table may grow before its rows scroll inside it, under a header that stays in view: a number of px or a CSS
     * height such as `'calc(100vh - 200px)'`. A page with bars of its own above the board sets it to fill the window under them.
     * @default the table's own, `max(320px, calc(100vh - 340px))`
     */
    tableMaxHeight?: number | string;
    /**
     * Pages the table, with a footer that sticks to the bottom of the screen. Pages break between phases, so a phase and its
     * milestones stay together. `false` shows every row.
     * @default true (25 rows, with 10, 25 and 50 on offer)
     */
    pagination?: boolean | DetailsTablePagination;
    /**
     * Adds a column of checkboxes, with one in the header, and a floating bar at the bottom of the screen while rows are ticked,
     * to remove them together (the board must be able to remove). Ticking a phase takes its milestones too. `false` leaves them out.
     * @default true, and false with `subItemView="steps"`: a checklist's one checkbox is its round done tick, and rows are still chosen
     * by Ctrl/Cmd and Shift clicks.
     */
    selectable?: boolean;
    /**
     * The plain preset, for a table that only shows its rows (an amortization schedule, a short fixed list): no toolbar (no search, Filter,
     * Sort, Columns or hint), no page footer unless `pagination` is given, and a click on a row opens nothing. The rows keep their columns
     * and any alignment a column asks for. With `subItemMenuItems`, each row ends in a "..." button that offers those items (the row has
     * no drawer to hold them). Use it with a read-only source. @default false
     */
    plain?: boolean;
    /**
     * Offers the toolbar's Columns button, where a person hides, shows and moves columns, and remembers their choice in this
     * browser under this key. Use one key per table on the site. Left out, the toolbar has no Columns button and the columns
     * stay as the page set them, so a column hidden from its menu comes back only when the page is reloaded.
     */
    columnsStorageKey?: string;
    /** Controls in the table's toolbar row after Filter, Sort and Columns, at every width. Prefer `toolbarMenuItems` for extra actions. */
    toolbarActions?: ReactNode$1;
    /** Controls at the start of the table's toolbar row, before the search, after the add control. The add control comes first. */
    toolbarStart?: ReactNode$1;
    /**
     * The quick filters of the table's status line, one active at a time (the states of a page, say): a dot, the label and the
     * count; the active one is also a removable chip. See `DetailsTableQuickFilter`.
     */
    toolbarQuickFilters?: readonly DetailsTableQuickFilter[];
    /** How many rows are shown out of how many, at the right of the status line ("178 of 622"). */
    toolbarCount?: {
        shown: number;
        total: number;
    };
    /** The page's extra actions, in the toolbar's More menu (an export, say). */
    toolbarMenuItems?: readonly DetailsTableToolbarMenuItem[];
}
/** The words of one kind of row, as the list's Type column shows it. */
interface TimelineBoardListKind {
    label: string;
    /** The colour of the chip. Without one the label is plain text, as a phase's is. */
    color?: LabelColor;
}
/** One phase of the timeline. */
interface TimelineBoardPhase {
    /** Stable: the same id after every save. */
    id: TimelineBoardId;
    /** The `id` of the phase this one sits under, for a timeline with groups. No parent is a top-level phase. */
    parent?: TimelineBoardId | null;
    /**
     * The version the site has for this phase. The board hands it back with a save (see `TimelineBoardSource.savePhase`) so
     * the source can refuse a save made from an older copy.
     */
    version?: TimelineBoardVersion | null;
    title: string;
    /** The longer name: shown instead of the title when a timeline card is hovered or opened. Optional. */
    longTitle?: string | null;
    start?: TimelineBoardDate;
    /** No end with a start means an open end. */
    end?: TimelineBoardDate;
    /** Markdown. */
    description?: string | null;
    /** The `id` of one of the board's lanes. A missing or unknown lane puts the phase in the first lane. */
    lane?: string | null;
    /**
     * The column of the timeline view this phase is drawn in, for a timeline that alternates sides instead of using lanes. It
     * wins over the lane.
     */
    side?: TimelineBoardSide | null;
    /** How the phase's dot looks in the timeline view. */
    look?: TimelineBoardLook | null;
    /**
     * The site's own data about this phase, by name. The board keeps it as it is and never reads it; a site's `itemDetails` kind names
     * the fields that show and edit it, and a column or a card reads it.
     */
    extras?: Readonly<Record<string, unknown>>;
    subItems?: readonly TimelineBoardSubItem[];
    /**
     * Draws no row for this phase in the list view's `'flat'` layout: its sub-items are the rows, at the top level, numbered from 1, whatever
     * `list.subItemRows` says. For a list with no groups, one phase holds every item (see `flatBoardSource`). The `'sections'` layout
     * ignores it: there a phase is a section and always has its heading. @default false
     */
    headingHidden?: boolean;
    /** Who last edited this phase and when (a site that keeps a history per row). It wins over the source's own. */
    lastEdited?: TimelineBoardEdit | null;
}
/** The column of the timeline view a phase is drawn in. */
type TimelineBoardSide = 'left' | 'right';
/** The colours of a phase's dot. */
type TimelineBoardColor = 'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'error' | 'grey';
/** How a phase's dot looks in the timeline view. */
interface TimelineBoardLook {
    /**
     * An icon name of the form `set:name` (for example `solar:flag-bold`), drawn in the dot. A name that is not well formed, or
     * is longer than 100 characters, is not drawn: the dot shows the default icon.
     */
    icon?: string | null;
    color?: TimelineBoardColor | null;
}
/**
 * Who last edited something and when, as the site wants them shown: plain display text (a name, a date and time already
 * formatted in the site's language). The board has no user model and does not parse either one. Blank text counts as none.
 */
interface TimelineBoardEdit {
    by?: string | null;
    at?: string | null;
}
/** A named lane the phases can sit in (for example a path or a track). */
interface TimelineBoardLane {
    id: string;
    label: string;
}
/** The fields of a phase the details panel edits: the five as text, and the site's own under `extras`. */
interface TimelineBoardPhaseFields {
    title: string;
    longTitle: string;
    start: string;
    end: string;
    description: string;
    /**
     * Only the extras that were edited, by name, each with the value the form gave. The board does not read or check them; the
     * site's source does.
     */
    extras: Record<string, unknown>;
}
/**
 * What a call of the source answers: it worked (and, for a save, the phase's new version), or it did not and here is the
 * text to show, already in the site's words.
 */
type TimelineBoardResult = {
    ok: true;
    version?: TimelineBoardVersion;
    /** For `addPhase`: the id of the phase just added, so the list opens its panel and the person sees it was added. */
    id?: TimelineBoardId;
} | {
    ok: false;
    error: string;
};
/** Which group of phases a reorder is about. */
interface TimelineBoardReorderContext {
    /** The `id` of the parent whose phases were reordered, or null for the top-level phases. */
    parent: TimelineBoardId | null;
}
/** Where a milestone goes: out of `fromPhase` into `toPhase`, at `index` among that phase's milestones once it is there. */
interface TimelineBoardMoveTarget {
    /** The phase the milestone is in now. With the milestone's id it names it, so ids need not be unique across phases. */
    fromPhase: TimelineBoardId;
    /** The phase it goes to: another, or its own for a reorder. */
    toPhase: TimelineBoardId;
    /** Its place in `toPhase` after the move, from 0. In server mode a place among the page's milestones of that phase only. */
    index: number;
    /**
     * For a milestone dropped in a gap between milestones: the milestone it now follows in `toPhase`, or `null` at the top. In
     * server mode a page holds only part of a phase, so `index` is a place among the page's milestones; these two name the
     * milestones it was dropped between, which the site can place it by whatever the page. Left out for a drop on a phase.
     */
    after?: TimelineBoardId | null;
    /** The milestone it now precedes in `toPhase`, or `null` at the bottom (see `after`). */
    before?: TimelineBoardId | null;
}
/** A milestone to move, as the board and the list view say it: the milestone and where it goes. */
interface TimelineBoardMove extends TimelineBoardMoveTarget {
    subItemId: TimelineBoardId;
}
/** What the words of a move are told. */
interface TimelineBoardMovedInfo {
    /** The milestone's title. */
    title: string;
    /** The title of the phase it landed in. */
    phase: string;
    /** Its place there, from 1, and how many milestones that phase has now. */
    position: number;
    total: number;
}
/** The words of moving a milestone to another phase. Any left out are English. */
interface TimelineBoardMoveWords {
    /** The panel's "..." menu items for a milestone. */
    up: string;
    down: string;
    /** The item that moves it to the end of another phase, from that phase's title ("Move to Build"). */
    toPhase: (phase: string) => string;
    /** What is said when it has moved, with an Undo beside it: where it is now ("Moved Button to Build, 2 of 5."). */
    moved: (info: TimelineBoardMovedInfo) => string;
    /**
     * What is said when it has moved in server mode, to a phase whose other milestones the page does not know, so with no place
     * and no total ("Moved Button to Build.").
     */
    movedTo: (info: {
        title: string;
        phase: string;
    }) => string;
    /**
     * What is said when several milestones have moved together, with an Undo beside it, from how many and the phase they all went to
     * (an empty `phase` when they went to different ones): "Moved 3 components to Build." Say the site's own word for them.
     */
    movedMany: (info: {
        count: number;
        phase: string;
    }) => string;
    /** The accessible name of the drawer of phases shown while a milestone is dragged in server mode. */
    dropDrawer: string;
    /** The row menu's item that opens the phase picker in server mode ("Move to a phase..."), and the picker's title. */
    pick: string;
    /** The picker's search box's accessible name. */
    pickSearch: string;
    /** Said in the picker when the search matches no phase. */
    pickNone: string;
}
/** Which edits of a sub-item a page allows besides its fields. Each is on unless set to `false`. */
interface TimelineBoardSubItemEdits {
    /** The Add card button in every column. */
    add?: boolean;
    /** Removing a milestone row. */
    remove?: boolean;
    /** The Title field of a sub-item's drawer. */
    title?: boolean;
}
/**
 * What the site gives the board. Every call may be left out where the site does not offer it, and the board then leaves
 * out its control. A call is answered with a result; one that throws is shown as the `words.editor.failed` text.
 */
interface TimelineBoardSource {
    /** The phases, in order. */
    phases: readonly TimelineBoardPhase[];
    lanes?: readonly TimelineBoardLane[];
    /**
     * Who last edited the timeline and when (a site whose timeline is one item with a version history). Shown at the top of a
     * phase's panel unless the phase has its own. Left out, nothing is shown.
     */
    lastEdited?: TimelineBoardEdit | null;
    /** Whether the person may change anything. Without it the board is read-only: no Add, no menu, no Reorder, no editing. */
    canEdit: boolean;
    /**
     * Saves the fields that were edited, and only those: a panel that edited one field sends just that one. A field that is
     * missing is left as it is saved. `version` is the phase's version the person edited from (from `phase.version`, or the
     * one a previous save answered with); a source that sees a newer one answers with a refusal. A source that answers
     * `{ ok: true, version }` gives the board the version to send with the next save, before the phases are given again.
     */
    savePhase?: (id: TimelineBoardId, fields: Partial<TimelineBoardPhaseFields>, version?: TimelineBoardVersion | null) => Promise<TimelineBoardResult>;
    /**
     * Saves a phase's whole list of sub-items in its new state: an edited sub-item, a new one (its id starts with `new:`), a
     * removed one, or the same ones in a new order. `version` works as for `savePhase`.
     */
    saveSubItems?: (id: TimelineBoardId, subItems: TimelineBoardSubItem[], version?: TimelineBoardVersion | null) => Promise<TimelineBoardResult>;
    /**
     * What the page lets a person do to sub-items besides editing their fields, for a page that gives `saveSubItems` only so one
     * field can be saved. Each is on unless set to `false`: `add` (the Add card button, in every column), `remove` (removing a
     * milestone row), `title` (the Title field of a sub-item's drawer). A phase's checklist of sub-items has no switch per action,
     * so with any of the three off it is read-only. Left out, nothing changes.
     */
    subItemEdits?: TimelineBoardSubItemEdits;
    /** Ticks or unticks one sub-item at once (the `'steps'` view). Without it the ticks are shown and cannot be changed. */
    tickSubItem?: (phaseId: TimelineBoardId, subItemId: TimelineBoardId, done: boolean) => Promise<TimelineBoardResult>;
    /**
     * Ticks or unticks several sub-items to the same state as one action, for the rows chosen with Ctrl/Cmd and Shift clicks in a
     * checklist (a tick of one of them, or "Mark complete" / "Mark incomplete" in the bar). Give it with `tickSubItem`: a site that
     * saves a tick with a request of its own (and reloads its data after it) would otherwise do one request and one reload per row,
     * one after the other, and the rows would tick one by one. The list asks it once, for the rows that are not in that state yet, when
     * that is two or more; one row always goes through `tickSubItem`. Without it the list asks `tickSubItem` for each row in turn and
     * stops at the first refusal. All are done or the call fails whole.
     */
    tickSubItems?: (ticks: readonly {
        phaseId: TimelineBoardId;
        subItemId: TimelineBoardId;
    }[], done: boolean) => Promise<TimelineBoardResult>;
    /** Ticks or unticks every sub-item of a phase at once: the list's mark column and the panel's mark-all button. */
    tickPhase?: (phaseId: TimelineBoardId, done: boolean) => Promise<TimelineBoardResult>;
    /** Adds a phase, of the `kind` the person chose in the toolbar's menu (`list.addKinds`); no kind when the menu has none. */
    addPhase?: (input: {
        title: string;
        kind?: string;
    }) => Promise<TimelineBoardResult>;
    removePhase?: (id: TimelineBoardId) => Promise<TimelineBoardResult>;
    /**
     * Moves one milestone to another phase, or to another place in its own, as one action: it is in the new phase and in no other,
     * or the call fails whole. Its ticks (`done`) and `extras` go with it. `id` is the milestone's id and `to.fromPhase` the
     * phase it is in now; `to.index` is its place in `to.toPhase` after the move. The board shows the move at once and offers
     * Undo for a few seconds before it asks (as it does for a removal); a failure shows the row where it was and offers Retry.
     * Without it, milestones cannot be moved between phases.
     */
    moveSubItem?: (id: TimelineBoardId, to: TimelineBoardMoveTarget) => Promise<TimelineBoardResult>;
    /**
     * Moves several milestones as one action, for a drop of several ticked rows (or "Move to a phase…" for several): the moves in the
     * order the board shows them, each worked out on the phases as the moves before it leave them, as `moveSubItem` is for one. All are
     * done or the call fails whole. Give it with `moveSubItem`: a site that saves each move with a request of its own (and reloads its
     * data after each) would otherwise do one request and one reload per row, one after the other, and the rows would stay where they
     * were until the last answered. The board asks it once for a move of two rows or more, and again once for Undo (the reverse moves).
     * Without it the board asks `moveSubItem` for each row in order. A single row always goes through `moveSubItem`.
     */
    moveSubItems?: (moves: readonly TimelineBoardMove[]) => Promise<TimelineBoardResult>;
    /** Given the ids of one group of phases in their new order, after a drop, and which group it is. */
    reorderPhases?: (ids: TimelineBoardId[], context: TimelineBoardReorderContext) => Promise<TimelineBoardResult>;
}
/** The views the board can show. */
type TimelineBoardView = 'list' | 'timeline' | 'board';
/** A small coloured label on a card, or in the strip above the board. */
interface TimelineBoardBoardChip {
    label: string;
    /** @default 'grey' */
    color?: TimelineBoardColor;
}
/** What a site says about a card, beside what the sub-item already gives it (title, date, done). */
interface TimelineBoardBoardCardFields {
    /** The address of a picture drawn over the card's text. Only `https:`, `http:` and relative addresses are drawn. */
    image?: string | null;
    /** What the picture shows, for a screen reader. Left out, the picture is decorative. */
    imageAlt?: string;
    /** Small coloured labels under the title. */
    chips?: readonly TimelineBoardBoardChip[];
    /** Small plain lines under the chips (an owner, a count). */
    meta?: readonly string[];
}
/** What a render prop of the board view is told about a card. */
interface TimelineBoardBoardCardContext {
    phase: TimelineBoardPhase;
    subItem: TimelineBoardSubItem;
    /** The card's place in its column, from 0. */
    index: number;
}
/** One kind of card the progress bar of a column counts, for example Done, Not done or Not audited. */
interface TimelineBoardProgressKind {
    /** What `segmentOf` answers for a card of this kind. */
    key: string;
    /** Said in the bar's accessible name and tooltip. */
    label: string;
    color: TimelineBoardColor;
}
/** The stacked bar at the head of a column, drawn from the cards the board has: the site says which kind each card is. */
interface TimelineBoardBoardProgress {
    /** The kinds, in the order their segments are drawn. */
    kinds: readonly TimelineBoardProgressKind[];
    /** The `key` of the kind a card is, or nothing for a card the bar leaves out. */
    kindOf: (phase: TimelineBoardPhase, subItem: TimelineBoardSubItem) => string | undefined;
}
/** What the site sets on the board view alone (`TimelineBoardProps.board`). */
interface TimelineBoardBoardOptions {
    /** A stacked progress bar in each column's header. Left out, there is none. */
    progress?: TimelineBoardBoardProgress;
    /** Adds an image, chips and meta lines to a card, from the sub-item. */
    describeCard?: (phase: TimelineBoardPhase, subItem: TimelineBoardSubItem) => TimelineBoardBoardCardFields | undefined;
    /** Replaces what a card shows inside it. The card keeps its click, its drag handle and its focus ring. */
    renderCard?: (card: TimelineBoardBoardCardContext) => ReactNode$1;
    /** A strip of summary chips above the board. Left out, there is none. */
    summary?: readonly TimelineBoardBoardChip[];
    /**
     * The filters in force when the board first draws, in the library's own filter model (one condition per column key, as the
     * list's Filter panel makes them). In server mode (`list.server`) the site's `filterModel` is shown instead.
     */
    defaultFilterModel?: DataTableFilterModel;
    /** The sort in force when the board first draws (a column key and a direction). In server mode the site's `sortModel` is shown. */
    defaultSortModel?: DataTableSortModel | null;
    /**
     * Server mode: the site says that the cards it gives are in the source's own order whatever sort, filter or search is in force
     * (its sort and filter only choose which cards, not their order), so a card's place on screen is a place in the source and
     * dragging stays on. Left out, dragging is off while the site's sort, filter or search is in force, and the board says why.
     * @default false
     */
    serverOrderIsSourceOrder?: boolean;
    /** The text in the search box when the board first draws. In server mode the site's `search` is shown. */
    defaultSearch?: string;
}
/**
 * Each phase loads its own sub-items in pages (`TimelineBoardProps.phasePaging`): the site gives the board the sub-items it has loaded so
 * far in `source.phases`, says how many a phase has in all and whether there are more, and appends the next page to that phase when
 * the board asks. The board view asks when the end of a column's cards scrolls into view, and from a "show more" control (the keyboard
 * route); a column's count and progress bar use the phase's real total.
 */
interface TimelineBoardPhasePaging {
    /** How many sub-items a page holds; the site's own loader uses it. */
    pageSize: number;
    /** How many sub-items the phase has in all (with the site's filters and search), loaded or not. */
    totalOf: (phase: TimelineBoardPhase) => number;
    /** Whether the phase has sub-items the board has not been given yet. */
    hasMore: (phase: TimelineBoardPhase) => boolean;
    /**
     * Loads the phase's next page: the site appends it to that phase in `source.phases`. The board does not ask again for the same phase
     * until the returned promise settles.
     */
    loadMore: (phase: TimelineBoardPhase) => void | Promise<unknown>;
}
/** An item a site adds to a phase's menu (`TimelineBoardProps.phaseMenuItems`), after the board's own items. */
interface TimelineBoardPhaseMenuItem {
    label: string;
    onClick: () => void;
}
/** How `flatBoardSource` reads a site's own records. */
interface FlatBoardSourceOptions<Item> {
    /** A record's stable id, which becomes its sub-item's id. */
    getId: (item: Item) => TimelineBoardId;
    /** A record's title, as the list's title column and the drawer's heading show it. */
    getTitle: (item: Item) => string;
    /** The key in `itemDetails.kinds` that names every record's drawer. Left out, the board's `itemDetails.subItemKind` names it. */
    kind?: string;
    /** The id of the one phase that holds the records. @default 'all' */
    phaseId?: TimelineBoardId;
}
/** What `flatBoardSource` gives: the board's source, and the record behind any of its rows. */
interface FlatBoardSource<Item> {
    /** A read-only source: one phase with a hidden heading (`headingHidden`), with one sub-item per record, in the order given. */
    source: TimelineBoardSource;
    /**
     * The record a sub-item was made from, typed as the site's own. It reads a column's `renderSubItem`, `sortValue` or `filterValue`, or a
     * row's menu. Throws for a sub-item this source did not make, which is a bug in the site.
     */
    itemOf: (subItem: TimelineBoardSubItem | undefined) => Item;
}
/** An item a site adds to a sub-item row's menu in the list view (`TimelineBoardProps.subItemMenuItems`), after the board's own items. */
type TimelineBoardSubItemMenuItem = DetailsDrawerMenuItem;
/** The words of the board view. */
interface TimelineBoardBoardWords {
    /** The accessible name of the row of columns. */
    region: string;
    /** The toolbar's hint, behind its info button. Left out, the table's own English. */
    hint?: string;
    /** Said above the columns while cards cannot be dragged because a sort, a filter or a search is in force; the card's panel menu still moves it. (The drag has no keyboard form: the menus are the keyboard route.) */
    narrowedHint: string;
    /** The accessible name of a column's count, from how many cards ("3 milestones"). */
    count: (cards: number) => string;
    /** Said in a column with no cards. */
    empty: string;
    /** The name of a column's drag handle, the thing it is dragged by. */
    columnHandle: string;
    /** The accessible name of a column's menu button. */
    columnMenu: string;
    /** The menu item that turns a phase's title into a text box. */
    rename: string;
    /** The menu item that opens the phase's own panel (the list of its events). */
    openPhase: string;
    /** The accessible name of the text box a phase's title is typed in ("Phase name"). */
    renameLabel: string;
    addCard: string;
    addPhase: string;
    /** The placeholder of the box a new milestone is named in ("Write a milestone name"). */
    writeName: string;
    /** Said under that box ("Press Enter to create the milestone."). */
    addHint: string;
    /** The menu item that ticks every step of a phase. */
    markPhaseDone: string;
    /** The menu item that unticks every step of a phase. */
    markPhaseNotDone: string;
    /** The accessible name of the tick of a phase that is done ("Prepare is done"). */
    phaseDone: (title: string) => string;
    /** The accessible name of a phase's completion circle, from its title and whether it is done now ("Mark Prepare as done"). */
    tickPhase: (title: string, done: boolean) => string;
    /** The label of the kind of card that is done, in the default progress bar's name ("Done"). */
    doneKind: string;
    /** The label of the kind of card that is not done yet ("Not done"). */
    notDoneKind: string;
    /** The accessible name of a card's completion circle, from the title and whether it is done now ("Mark Button as not done"). */
    tickCard: (title: string, done: boolean) => string;
    /** The count of ticked steps in a column's header ("2 of 5 done"). */
    stepsCount: (done: number, total: number) => string;
    /** The label of the switch that makes the columns as tall as the board, each scrolling inside. */
    fixedColumns: string;
    /** The menu item that deletes a phase. */
    deletePhase: string;
    /** The heading of the dialog that asks before a phase is deleted. */
    deleteTitle: string;
    /** What the dialog says goes with the phase: its cards and the phases under it. */
    deleteWarning: (info: TimelineBoardRemovalInfo) => string;
    confirmDelete: string;
    cancel: string;
    /** The accessible name of a card's button, from its title ("Open Collect the forms"). */
    openCard: (title: string) => string;
    /** The "show more" control of a column with more cards than are loaded (server mode). */
    showMore: string;
    /** The accessible name of a column's progress bar, from its parts and how many cards the column has. */
    progress: (parts: readonly {
        label: string;
        count: number;
    }[], total: number) => string;
}
/** How the sub-items are shown in the details panel. */
type TimelineBoardSubItemView = 'steps' | 'accordions';
/** The words of the `'steps'` view: the list's progress and state columns and a row's mark checkbox. */
interface TimelineBoardStepsWords {
    /** The state of a phase, from how many of its steps are ticked. */
    state: {
        done: string;
        started: string;
        notStarted: string;
    };
    /** The list's added columns. */
    columns: {
        mark: string;
        progress: string;
        state: string;
    };
    /** The accessible name of a phase row's mark checkbox, from the phase's title. */
    markPhase: (title: string) => string;
    /** The accessible name of a sub-item row's mark checkbox, from its title. Left out, `markPhase` is used. */
    markStep?: (title: string) => string;
    /** The bar menu's entry that ticks every chosen step. @default 'Mark complete' */
    markChosenDone?: string;
    /** The bar menu's entry that unticks every chosen step, when all are ticked. @default 'Mark incomplete' */
    markChosenUndone?: string;
    /** The selection bar's button that sets the date of every chosen step, and its tooltip. @default 'Set due date' */
    setChosenDate?: string;
    /** The name of the date field in that button's popover. @default 'Due date' */
    chosenDateField?: string;
    /** The settings of that date field (`timelineDatePrecisions`, `timelineDateLabels`), as the site's own step panel gives them. @default a year, a month or a day, no range, English words */
    chosenDateFieldConfig?: Partial<DynamicFieldConfig>;
    /** The popover's button that applies the date. @default 'Apply' */
    chosenDateApply?: string;
    /** The popover's button that clears the date of every chosen step. @default 'Clear date' */
    chosenDateClear?: string;
}
/** What the board hands a description's renderer besides the Markdown. */
interface TimelineBoardDescriptionHelpers {
    /** Call with the id (without the `#`) of a clicked link that points to a place on the page. */
    onAnchorClick: (id: string) => void;
}
/** The words of the timeline view: the stepper beside it and the count on a card. */
interface TimelineBoardTimelineWords {
    /** The accessible name of the numbered stepper. */
    stepperLabel: string;
    /** The stepper's buttons. */
    next: string;
    back: string;
    /** The line under an open step and on a card, for example "3 / 7 steps". */
    stepsDone: (finished: number, total: number) => string;
    /** A phase's progress on its card with `timeline.show: 'phases'`. @default `${done} of ${total} done` */
    progress?: (done: number, total: number) => string;
    /** Said on a phase's card with `timeline.show: 'phases'` when it has no dates. @default 'no dates yet' */
    noDates?: string;
}
/** What the words are told about rows that are about to be, or have been, removed. */
interface TimelineBoardRemovalInfo {
    /** The title of the one row removed; empty when several rows are. */
    title: string;
    /** How many rows were asked for. */
    asked: number;
    /** How many rows go with them (the milestones of a phase and the phases under it). */
    count: number;
    /** How many of those are milestones. */
    milestones: number;
    /** The titles of the first few that go with them. */
    names: readonly string[];
    /** How many more go that the names do not list. */
    more: number;
}
/** Every word the board shows. */
interface TimelineBoardWords {
    /** The tab labels, shown when the board has more than one view. */
    views: Record<Exclude<TimelineBoardView, 'board'>, string> & {
        /** The label of the Board tab; give it with `words.board`. @default 'Board' */
        board?: string;
        /** The accessible name of the row of tabs. */
        label: string;
        /** The accessible name of the pinned copy of the row of tabs, which a `header` draws under the top bar. @default `label` */
        pinnedLabel?: string;
    };
    /** The words of the `'steps'` view; give them with `subItemView="steps"`. */
    steps?: TimelineBoardStepsWords;
    /** The words of the timeline view; give them when `views` includes `'timeline'`. */
    timeline?: TimelineBoardTimelineWords;
    /** The words of the board view; give them when `views` includes `'board'`. Without them the Board tab is not offered. */
    board?: TimelineBoardBoardWords;
    list: {
        columns: {
            title: string;
            lane: string;
            date: string;
            steps: string;
            /** The `'number'`, `'type'` and `'longTitle'` columns' heads. Left out, `#`, `Type` and `Long title`. */
            number?: string;
            type?: string;
            longTitle?: string;
        };
        /**
         * The words of each row kind in the Type column, by key: `phase`, `subItem` and any key the site's `list.kindOf` gives.
         * Left out, `phase` is a plain "Phase" and `subItem` an "Sub-item" chip.
         */
        kinds?: Readonly<Record<string, TimelineBoardListKind>>;
        /** The small heading over the details panel's title, for example "Phase". */
        detailsLabel: string;
        /** @deprecated Not used: rows are dragged by a handle that shows on hover, with no button to switch it on. */
        reorder?: string;
        /** The table's hint while rows can be dragged, behind the toolbar's info button. */
        reorderHint: string;
        /** @deprecated Not used: the handles are simply not drawn while a column is sorted, filtered or searched. */
        reorderSorted?: string;
        /** The `'sections'` layout's words: a section's chevron ("Collapse Build" / "Expand Build"), its count ("12 components") and its "Show more" button. */
        sections?: {
            /** Said in the dashed box of an open section with no rows. Left out, the board's own empty text (`board.empty`), else "Nothing in this section." */
            empty?: string;
            /** @default `${collapsed ? 'Expand' : 'Collapse'} ${title}` */
            toggle?: (title: string, collapsed: boolean) => string;
            /** @default `${count} items` */
            count?: (count: number) => string;
            /** @default 'Show more' */
            showMore?: string;
            /** A section's count when a filter or search narrows it ("3 of 180"). @default `${shown} of ${total}` */
            matching?: (shown: number, total: number) => string;
            /** The name of the button that renames a section, and of its text box, from the title. @default `Rename ${title}` */
            rename?: (title: string) => string;
            /** The button at the foot of the table that adds a section. @default `words.editor.addPhase` */
            add?: string;
            /** The accessible name of the box a new section's name is typed in. @default 'New section' */
            newName?: string;
            /** The "Show more" button's label while a page is on its way. @default 'Loading more…' */
            loading?: string;
        };
        /** The table's own words: the drag handle's name, what a screen reader is told as a row moves, the empty text. */
        table: DetailsTableLabels;
    };
    panel: {
        /** The link above an item's panel that opens its phase's panel, from the phase's title ("Phase: Discover"). @default `Phase: ${title}` */
        phaseCrumb?: (title: string) => string;
        /** The small heading over an item's panel ("Milestone", "Component", "Step"). @default 'Milestone' */
        itemLabel?: string;
        /** The panel's "..." menu. */
        menu: string;
    };
    editor: {
        addPhase: string;
        /** The title a new phase starts with. */
        newPhaseTitle: string;
        removePhase: string;
        /**
         * The tooltip and accessible name of a row's trash button, said before anything is removed: what the row is and what goes
         * with it ("Remove Gold Club and its 1 milestone"). `info.count` is 0 when nothing goes with it.
         */
        removeLabel: (info: TimelineBoardRemovalInfo) => string;
        /**
         * The notice while Undo is on offer, after one row is removed: its title and what went with it, friendly and in the page's
         * language ("Gold Club and its 3 milestones are removed: A, B, C and 1 more").
         */
        removed: (info: TimelineBoardRemovalInfo) => string;
        /** The same for several rows removed together; `info.asked` is how many rows, `info.title` is empty. */
        removedMany: (info: TimelineBoardRemovalInfo) => string;
        /** The second line of the floating bar for the ticked rows ("1 milestone goes with them"), or nothing when none goes. */
        selectionNote: (info: TimelineBoardRemovalInfo) => string | undefined;
        /** The words of moving a milestone to another phase. Any left out are English. */
        move?: Partial<TimelineBoardMoveWords>;
        /** The Undo button of that notice. */
        undo: string;
        /** The notice once the server has removed it. */
        removedDone: string;
        /** The Retry button of a failed add or remove. */
        retry: string;
        /** The text shown when a save, add or remove fails outright (offline, a server error). */
        failed: string;
        /** The text shown when a date in the form is not a valid month and year. */
        invalidDate: string;
        /** The accessible name of the button that dismisses a refusal's text. */
        dismiss: string;
    };
}
/** The page header the board draws (`TimelineBoardProps.header`). Each part is a node, or a function of whether it is the pinned copy. */
interface TimelineBoardHeader {
    /** The trail over the title. Left out, there is no such row. */
    breadcrumb?: MinimisingHeaderPart;
    /** The page's title. Left out, there is no such row. */
    title?: MinimisingHeaderPart;
    /** The paragraph under the title, for every view that has none of its own in `viewDescriptions`. Left out, there is no such row. */
    description?: MinimisingHeaderPart;
    /**
     * A paragraph for one view, which wins over `description` while that view is open (a page whose Timeline and List need different
     * words of introduction). A view left out here shows `description`; with neither, that view has no description row.
     */
    viewDescriptions?: Partial<Record<TimelineBoardView, MinimisingHeaderPart>>;
    /**
     * A small line over the title (a campaign's name, a section). It is part of the page's title row and scrolls away with it: the
     * pinned copy of the title does not show it. Left out, there is none.
     */
    overline?: ReactNode$1;
    /**
     * A short status of the open view ("12 / 40 steps done"), a node or a function of the open view. It is shown at the right edge of
     * the pinned title row, so a person who has scrolled away from the page's top still sees where things stand. Needs a `title`.
     */
    status?: ReactNode$1 | ((view: TimelineBoardView) => ReactNode$1);
    /** The height of the page's top bar, under which the rows are pinned: one height, or one from each of MUI's breakpoints up. @default 0 */
    topOffset?: MinimisingHeaderOffset;
}
/** The phases of the timeline view when they are not the list's (`TimelineBoardTimelineOptions.phases`). */
type TimelineBoardTimelinePhases = readonly TimelineBoardPhase[] | (() => Promise<readonly TimelineBoardPhase[]>);
/** What the site sets on the timeline view alone (`TimelineBoardProps.timeline`). */
interface TimelineBoardTimelineOptions {
    /**
     * The phases the timeline view draws, when they are not the list's: a page whose list shows one page of rows (server mode) but
     * whose timeline needs every dated phase. Give them, or a function that returns them: the board calls it each time the Timeline
     * tab opens, shows a thin bar while it is on its way (the phases from the last time stay in view meanwhile), and offers a retry
     * (`words.editor.retry`) when it fails, so a page need not load the timeline's data until it is asked for. Left out, the timeline
     * view draws `source.phases`, as the list does. Edits, moves and removals still go through `source`.
     */
    phases?: TimelineBoardTimelinePhases;
    /**
     * `'public'` makes the timeline view read-only to look at, as `publicMode` does for the whole board, but for this view alone: no
     * details panel and no board stepper, and a card expands in place when it is clicked. The list view, if offered, is unchanged.
     * @default 'edit'
     */
    presentation?: 'edit' | 'public';
    /**
     * What the cards show. `'items'` draws each phase with its sub-items under it. `'phases'` draws the phases alone as steps on
     * the time axis by their own dates, each with its progress (see `progressOf`) and no sub-items; a phase with no dates is
     * listed in its order with `words.timeline.noDates`.
     * @default 'items'
     */
    show?: 'items' | 'phases';
    /**
     * A phase's progress for `show: 'phases'`: how many of its sub-items are done out of how many it has in all. Left out, the
     * total is `phasePaging.totalOf` (else the sub-items given) and done counts the ticked sub-items given, which understates a
     * phase that has more to load: a site that pages gives its own done count.
     */
    progressOf?: (phase: TimelineBoardPhase) => {
        done: number;
        total: number;
    };
    /**
     * What a click on a card does. `'panel'` opens the details panel (the editor). `'expand'` opens the card in place, as a public
     * page does, but with the board's stepper kept and, when the board has ticks (`subItemView="steps"`) and the source offers
     * `tickPhase` / `tickSubItem`, a checklist: a dot ticks its whole phase and an open card ticks its steps, through the same calls
     * and refusals as the list. There is no panel on the timeline then (the list keeps it).
     *
     * @deprecated `'expand'` for an editable board (`presentation: 'edit'`): a board that edits shows a card's details in the
     * drawer (`ItemDetails`, through `itemDetails`), the library's one way to show them. Keep `'expand'` only under
     * `presentation: 'public'` (or `publicMode`). The tick-only presentation an editable board still needs belongs in the drawer.
     * @default 'panel'
     */
    cardOpen?: 'panel' | 'expand';
    /**
     * Content beside the timeline: a page's bio or summary, say. It takes the left column, sticks to the window one gap under the
     * pinned bars from `lg` up (the board's `stickyHeaderOffset`), and the board's stepper, when there is one, sits under it. Left
     * out, the stepper has the left column as before. The board knows nothing of what it holds.
     */
    aside?: ReactNode$1;
    /**
     * How wide the timeline view gets, in px: in a wider container it stops there and is centred, so its cards do not stretch across
     * the screen. `false` fills the container. The list and board views, and the view tabs, always fill the container.
     * @default theme.breakpoints.values.lg
     */
    maxWidth?: number | false;
}
/** How far from the top of the window the board's column headings stick: one height, or one from each of MUI's breakpoints up. */
type TimelineBoardStickyHeaderOffset = number | Partial<Record<'xs' | 'sm' | 'md' | 'lg' | 'xl', number>>;
/**
 * Props for `<TimelineBoard>`. `sx` is merged onto the root `Box`, which takes the ref; other `Box` props (`id`, `aria-*`,
 * `data-*`, …) reach it too.
 */
interface TimelineBoardProps extends Omit<BoxProps, 'children' | 'ref'> {
    /** The phases, the lanes, whether the person may edit, and the calls that change them. */
    source: TimelineBoardSource;
    /** Every word the board shows. */
    words: TimelineBoardWords;
    /**
     * Whether the sub-items are ticked steps. `'steps'`: a tick on each step (a completion circle on a card, a mark column in
     * the list, a tick on the timeline's dots) and a state and progress line (a plan's steps). `'accordions'`: sub-items that are
     * not ticked (events). It does not shape the panel: the details drawer (`itemDetails`) draws the sub-items, as a checklist
     * or as the read-only list the source allows.
     * @default 'accordions'
     */
    subItemView?: TimelineBoardSubItemView;
    /**
     * Told which phase or milestone the panel is open on: when it opens, when it moves to another, and with `null` when it closes. For a
     * page that must know what is open (to keep that row live, say) without drawing anything in the panel. Pass a stable function.
     */
    onPanelChange?: (target: TimelineBoardPanelTarget | null) => void;
    /**
     * The board's panel: the library's one details drawer (`ItemDetails`). A phase and a sub-item are shown as the kinds the app
     * names, with the fields it describes, in the standard order, every accordion collapsed. A field saves through `savePhase` or
     * `saveSubItems`, a tick through `tickPhase` or `tickSubItem`, and the sub-items can be added, renamed, moved and removed, as
     * far as the source offers each call; `openSubItems` opens a step's own drawer, and `content` and `form` draw a content item
     * or a whole-record form in it. This is the only way to show an item's details: there is no slot or render prop for a custom
     * panel. Left out, the board has no panel and a row opens only where the site sends it (`onRowClick`).
     */
    itemDetails?: TimelineBoardItemDetails;
    /** Which columns the list view draws, whether sub-items are rows, and whether the columns sort. Left out, the library's four columns. */
    list?: TimelineBoardListOptions;
    /**
     * The icon each item shows as a small thumbnail, in all three views: the item's icon name as an Iconify `set:name` (for example
     * `ph:table-duotone`), or nothing for an item with none. Drawn with `GiselleIcon` in theme `primary`: 32px leading the title cell in
     * the list, 28px leading the item's row in the timeline (the phase's dot is unchanged) and 40px beside the title of a board card. Phases
     * get no icon, and `board.describeCard`'s `image` is separate. The board does not load icon data: the site registers the icons it uses.
     * With it, every item keeps room for an icon (an empty slot when it has none and there is no `itemIconFallback`), so titles line up.
     * Left out, no view draws an icon or room for one.
     */
    itemIcon?: (item: TimelineBoardSubItem) => string | undefined;
    /**
     * The icon drawn, in `text.disabled` at reduced opacity (0.55), for an item that `itemIcon` gives nothing for (an Iconify `set:name`). Left out, such an item
     * shows an empty slot. Has no effect without `itemIcon`.
     */
    itemIconFallback?: string;
    /**
     * The page scrolls and the board's column headings stick to the window this far down, in both views: the height of the bars
     * the page pins above the board (the top bar and a `MinimisingHeader`'s pile, `topBar + stackHeight()`). In the list view the
     * table is as tall as its rows (it replaces `list.tableMaxHeight`); in the timeline view it is the sticky offset of the
     * column headings. With `header` the board works this out itself, and a value given here wins over it (a page with a bar of its
     * own under the header).
     */
    stickyHeaderOffset?: TimelineBoardStickyHeaderOffset;
    /**
     * The page's header, drawn above the board as the library's `MinimisingHeader`: as the page scrolls, each part that starts to
     * slide under the top bar is pinned there in a smaller version. The board's view tabs (when there is more than one view) are the
     * header's last row, so they stay pinned and usable. The board works out the sticky offset of both views from it, and keeps the
     * tabs from moving on screen when the view changes. Left out, the board draws no header and its tabs sit above the view.
     */
    header?: TimelineBoardHeader;
    /** Called with the view a person switches to (not on the first draw), so a page can keep it in its address. */
    onViewChange?: (view: TimelineBoardView) => void;
    /**
     * Adds fields to a card of the timeline view, from the phase: its platforms, photos, clients, projects, a footer, flags,
     * milestones and so on (see `TimelineBoardCardExtras`). The board builds the card as it does without it and lays the
     * result over it, keeping the card's key, anchor and ticks; the sub-items become dated milestones on the spine only when
     * the result has `milestones`, and stay plain rows otherwise. The board never reads the fields. A site that gives no
     * `cardFor` gets the cards it had.
     */
    cardFor?: (phase: TimelineBoardPhase) => TimelineBoardCardExtras | undefined;
    /**
     * Shows the board as a public page: the timeline view alone (no tabs, no list), without the details panel and without the
     * board's own stepper, and a card expands in place when it is clicked, as the two-column timeline does when it is given
     * no callback to open one. Needs `words.timeline`. @default false
     */
    publicMode?: boolean;
    /** What belongs to the timeline view alone: its own phases (or a loader of them), a public look, and an aside. */
    timeline?: TimelineBoardTimelineOptions;
    /** What belongs to the board view alone: a progress bar per column, the cards' look and a summary strip. */
    board?: TimelineBoardBoardOptions;
    /**
     * Each phase loads its own sub-items in pages, as the person scrolls: the board view's columns ask for the next page when their end
     * scrolls into view, and show the phase's real total. Left out, a phase shows the sub-items the source gives, all at once.
     */
    phasePaging?: TimelineBoardPhasePaging;
    /**
     * Phases the person cannot rename, move or delete (a site's fixed phases, such as an inbox first and a done phase last). In the board
     * view their column has no drag handle and takes no other column next to it by a drop, and their menu has no Rename and no Delete.
     * The list view's `'sections'` layout reads it too; the timeline view does not yet.
     */
    lockedPhases?: readonly TimelineBoardId[];
    /** Items a site adds to every phase's menu, after the board's own (for example "Sort by priority"), from the phase. */
    phaseMenuItems?: (phase: TimelineBoardPhase) => readonly TimelineBoardPhaseMenuItem[];
    /** Items a site adds to a sub-item row's menu in the list view, after the board's own (for example "Preview"), from the sub-item and its phase. */
    subItemMenuItems?: (subItem: TimelineBoardSubItem, phase: TimelineBoardPhase) => readonly TimelineBoardSubItemMenuItem[];
    /** Props of the two-column timeline to set on the timeline view: the sort order, the header's centre, the sticky offset and the spine's look. */
    timelineProps?: TimelineBoardTimelineProps;
    /** The handle of the two-column timeline (`reveal`), so a site can scroll to a card and open it, from a link say. */
    timelineRef?: Ref<TimelineTwoColumnHandle>;
    /**
     * What the details panel opens on when a milestone is clicked (a card, a row of the list). `'item'`: the milestone itself: its title is
     * the panel's heading, its own fields are the form, the phase is a link above them that opens the phase's panel, and `onPanelChange`
     * is told the item. `'phase'`: the phase's panel with the milestone open among its events, as before. The phase's panel stays reachable
     * from the link and from the column menu in either.
     *
     * @deprecated `'phase'` (the default `'item'` is the standard): a milestone opens its own drawer, with its phase as a link
     * above it. Opening the phase's drawer instead is the old behaviour and is kept only for the boards that still rely on it.
     * @default 'item'
     */
    panelFocus?: 'item' | 'phase';
    /** The id of the phase whose panel is open when the board first draws (a page opened from an address that names it). */
    defaultOpenId?: TimelineBoardId;
    /** The views offered, as tabs when there is more than one. @default ['list'] */
    views?: readonly TimelineBoardView[];
    /** The view shown first. @default the first of `views` */
    defaultView?: TimelineBoardView;
    /**
     * Every icon the icon pickers of the board's fields offer, by name (`solar:star-bold`). The board hands it to its own fields
     * itself, so a site does not need a `DynamicFormDefaults` above the board for it.
     */
    iconNames?: readonly string[];
    /** How a date reads in the list. @default the text as it is ("2026-11") */
    formatDate?: (value: string) => string;
    /** How a phase's description shows in the timeline view's stepper. */
    description?: {
        /**
         * How the Markdown shows as formatted text. It gets `helpers.onAnchorClick`, to give to `MarkdownContent`, so a link to a phase
         * (`#phase-…`) scrolls to that card.
         */
        render: (value: unknown, helpers?: TimelineBoardDescriptionHelpers) => ReactNode$1;
    };
    /**
     * How the panel's heading collapses as it scrolls.
     *
     * @deprecated Wrap the page or app in `DetailsDrawerDefaultsProvider` and give it `headingCollapse`, so every details drawer
     * (the board's, a content item's, a page's) shrinks its heading the same way. Nothing in the repo passes this prop.
     */
    headingCollapse?: DetailsDrawerHeadingCollapse;
}

/**
 * The moments a date filter covers, for a database: `from` inclusive and `to` exclusive, as ISO instants. A day is the viewer's
 * own calendar day. On a day: from its start to the start of the next. Before a day: up to its start. After a day: from the
 * start of the next one. No filter, or one that is not a real day, has no bounds.
 */
declare function auditLogDateRange(date: AuditLogDateFilter | null): AuditLogDateRange;

/** What the CMS change log records. The sections SDK's `CmsChangeLogAction` is the same list. */
type CmsChangeLogActionKey = 'publish_item' | 'publish_layout' | 'delete_item' | 'save_template' | 'register_asset' | 'create_page' | 'update_page' | 'unpublish_page' | 'rename_page' | 'delete_page' | 'replace_asset' | 'delete_asset' | 'set_asset_alts';
/** The facts an entry's drawer can show from the record's `detail`, each named once (`from` and `to` mean an address for a page and a file for an image). */
type CmsChangeLogFactKey = 'page' | 'address' | 'oldAddress' | 'newAddress' | 'file' | 'oldFile' | 'newFile' | 'type' | 'title' | 'template' | 'languages';
/** The words of the facts, by key. */
type CmsChangeLogFactLabels = Record<CmsChangeLogFactKey, string>;
/** One line of the CMS change log, typed by its shape: the SDK's `CmsChangeLogEntry` fits as it is. */
interface CmsChangeLogRecord {
    id: number | string;
    /** When it happened (ISO 8601). */
    at: string;
    /** Who did it; `null` when nobody can be named. */
    userEmail: string | null;
    action: CmsChangeLogActionKey;
    /** The item, layout, page or template it was about. */
    subjectId: string | null;
    language: string | null;
    version: number | null;
    /** Extra facts some actions record (a page's key and address, an asset's path). Only text values are read. */
    detail: Record<string, unknown> | null;
}
/** What `load` is asked for: the SDK's `CmsChangeLogQuery` accepts it as it is. `from` is inclusive, `to` exclusive (ISO 8601). */
interface CmsChangeLogRequest {
    person?: string;
    action?: CmsChangeLogActionKey;
    from?: string;
    to?: string;
    /** From 1. */
    page: number;
    pageSize: number;
}
/** One page of the log and the number of entries that match, over all pages: the SDK's `CmsChangeLogPage` fits as it is. */
interface CmsChangeLogResult {
    entries: readonly CmsChangeLogRecord[];
    total: number;
}
/** Every word of the view: the audit log's, a sentence per kind of change, and the note of a version. */
interface CmsChangeLogWords extends AuditLogWords {
    actions: Record<CmsChangeLogActionKey, string>;
    /** The note of an entry that names a version. */
    version: (version: number) => string;
    /** The entry drawer: its heading, the label of each fact the record's detail gives, and the drawer's own words. */
    entry: {
        heading: string;
        facts: CmsChangeLogFactLabels;
        drawer: ItemDetailsWords;
    };
}
/** Props for `CmsChangeLog`. */
interface CmsChangeLogProps {
    /**
     * Reads one page of the log, filtered and paged by the database: a server action over the SDK's `changeLog`. A rejection
     * shows the table's calm "could not be loaded" message with Try again.
     */
    load: (request: CmsChangeLogRequest) => Promise<CmsChangeLogResult>;
    /** Every word of the view, from `createCmsChangeLogWords(catalog)`. */
    words: CmsChangeLogWords;
    /** An entry's link to what it changed (an item's editor, a page's layout), or `null` for plain text. */
    getSubjectHref?: (record: CmsChangeLogRecord) => string | null | undefined;
    /** What an entry was about, in words, when the default (a page's address or key, an asset's path, else the start of the id) is not it. */
    getSubjectLabel?: (record: CmsChangeLogRecord) => string | null | undefined;
    /** Called with the record a click (or Enter) on its row lands on, in place of opening the entry's drawer (its editor, say). */
    onRowClick?: (record: CmsChangeLogRecord) => void;
    /** The locale the dates are written in. Left out, the viewer's own. */
    locale?: string;
    /** An ISO time: an entry after it gets a change dot at the front of its row (see `AuditLog`). */
    newSince?: string | null;
    /** What the marker means, said to screen readers. @default 'Something changed' */
    newLabel?: string;
    /** The page size to start with. @default 25 */
    initialPageSize?: number;
    /** The page of the log to show first, when the server has already read it: no first call to `load` is made. */
    initial?: {
        result: CmsChangeLogResult;
        query?: AuditLogQuery;
    };
    /** MUI sx forwarded to the table's root. */
    sx?: SxProps<Theme>;
}

/**
 * The CMS change log for editors: who published, saved or deleted what, and when, one page at a time. It reads through `load`
 * (a server action over the SDK's `changeLog`), so the database filters and pages; it shows the table's loading bar while a page
 * is on its way, and a calm message with Try again when a read fails. An entry links to what it changed through `getSubjectHref`.
 */
declare function CmsChangeLog({ load, words, getSubjectHref, getSubjectLabel, onRowClick, locale, newSince, newLabel, initialPageSize, initial, sx, }: CmsChangeLogProps): React$1.JSX.Element;
declare namespace CmsChangeLog {
    var displayName: string;
}

/**
 * One page of the list, typed here by its shape so the library needs no CMS package: the SDK's page fits as it is, and a
 * site may pass more fields (they reach `itemDetails`, `onRowClick` and the other callbacks untouched).
 */
interface PageListItem {
    /** The page's key: its layout's name, also the row's id. */
    pageKey: string;
    /** The page's address without the leading `/`: `''` is the home page at `/`, `null` a page with no address of its own. */
    slug: string | null;
    /** The page's title, by language code. */
    titles: Partial<Record<string, string>>;
    /** The published version, or `null` while the page has never been published. */
    publishedVersion: number | null;
    /** When the page last changed, as an ISO date and time. */
    updatedAt?: string | null;
}
/**
 * A page's details in the board's one `ItemDetails` drawer: the table standard's one details drawer. A click on a page's
 * row opens the drawer with the page's details (title, description and share picture in each language, edited in place a field at a time) from `form`; a page `form` gives
 * nothing for shows `notice` in place of the fields (the home page, whose words are in the site's code), and a page with neither opens
 * its record with only its title.
 */
interface PageListItemDetails<Page extends PageListItem = PageListItem> {
    /** Every word the drawer shows (the notice's read-only view reads them). */
    words: ItemDetailsWords;
    /**
     * The page's details: `pageItemDetailsProps(...)` for the page, with a `key` that changes with its saved value. Answer nothing
     * for a page with no details to change.
     */
    form: (page: Page) => TimelineBoardFormItem | undefined;
    /** One sentence shown in place of the fields for a page `form` gives nothing for. Answer `undefined`, `null` or `false` for a page with none. */
    notice?: (page: Page) => React$1.ReactNode;
}
/**
 * The words of the table under the list (its caption, toolbar, column menus, pager and selection), every one required so
 * no English default reaches a screen in another language. `empty` and `rowMenu` are the list's own words; the words of a failed or slow load (`loadFailed`, `loadSlow`, `retry`) are not here, since the list asks no server for rows.
 */
type PageListTableWords = Required<Omit<DetailsTableLabels, 'menu' | 'toolbar' | 'columns' | 'columnsHidden' | 'empty' | 'rowMenu' | 'loadFailed' | 'loadSlow' | 'retry'>> & {
    toolbar: Required<DetailsTableToolbarLabels>;
    menu: Required<Omit<DataTableMenuLabels, 'showHiddenColumns'>>;
};
/**
 * Every word of the list, and every one required. Build them with `createPageListWords(catalog)` from
 * `@littlebranches/giselle-mui/cms-words`.
 */
interface PageListWords {
    /** The title column's header. */
    title: string;
    /** The address column's header. */
    slug: string;
    /** The status column's header. */
    status: string;
    /** The updated column's header. */
    updated: string;
    /** A published page's status, from its version. */
    published: (version: number) => string;
    /** A page that was never published. */
    draft: string;
    /** A page with no address of its own. */
    noAddress: string;
    /** The small heading over the details panel's title. */
    details: string;
    /** Shown instead of the table when there are no pages. */
    empty: string;
    /** The accessible name of the panel's "..." menu. */
    rowMenu: string;
    /** The panel's button (and menu item) that opens the page's layout. */
    openLayout: string;
    /** The words of the table under the list. */
    table: PageListTableWords;
}
/** Props for `PageList`. The table props the board's list view takes (`toolbarStart`, `toolbarActions`, `toolbarQuickFilters`, `toolbarCount`, `toolbarMenuItems`, `pagination`, `sx`) are passed through. */
interface PageListProps<Page extends PageListItem = PageListItem> extends Pick<DetailsTableProps<Page>, 'toolbarStart' | 'toolbarActions' | 'toolbarQuickFilters' | 'toolbarCount' | 'toolbarMenuItems' | 'pagination'> {
    /** The pages, in the order to show until a header is clicked. */
    pages: readonly Page[];
    /**
     * A page's details in the board's one `ItemDetails` drawer, opened by a click on its row: a form for a page with details to change,
     * a notice for one without (see `PageListItemDetails`).
     */
    itemDetails?: PageListItemDetails<Page>;
    /**
     * Called with the page a click (or Enter) on its row lands on, in place of opening the panel: one click from a row to
     * its layout editor, say, for a list of layouts with no details panel.
     */
    onRowClick?: (page: Page) => void;
    /** Opens the page's layout editor. Given, the panel has an Open layout button and menu item. */
    onOpenLayout?: (page: Page) => void;
    /**
     * The page's public link, for a page that can be visited (a published one, say): its address then shows as a link that
     * opens in a new tab, and a click on it does not open the row. `null` or `undefined` keeps the address as text.
     */
    getPageHref?: (page: Page) => string | null | undefined;
    /** More items of the panel's "..." menu, after Open layout (a preview, say). */
    getMenuItems?: (page: Page) => DetailsDrawerMenuItem[];
    /**
     * The keys of the pages that changed since the person last looked (the parent says which: it knows when they last looked). Each gets a
     * change dot at the front of its row, drawn by the board (its `list.rowMarker`): in the row's left margin, taking no width, so the columns
     * stay in line. Given (even empty), the marker column is drawn; left out, no page is marked. Pass a stable array.
     */
    changedKeys?: readonly string[];
    /** What the change dot means, said to screen readers. Say it in the app's language. @default 'Something changed' */
    changedLabel?: string;
    /** The language whose title is shown; a page without one shows its English title, then its key. @default 'en' */
    language?: string;
    /** The locale the updated dates are written in (a BCP 47 tag). @default `language` */
    locale?: string;
    /** Every word of the list, in the site's language. */
    words: PageListWords;
    /** Overrides of the table's own words, which otherwise come from `words.table`, `words.empty` and `words.rowMenu`. */
    labels?: DetailsTableLabels;
    /** MUI sx forwarded to the table's root. */
    sx?: SxProps<Theme>;
}

/**
 * The site's pages on the board's list view: title, address, published state and when each changed, one row per page. A click on a
 * row opens its details panel (`itemDetails`), with an Open layout
 * button and the site's own menu items, or, with `onRowClick`, lands wherever the site sends it (its layout editor, say).
 */
declare function PageList<Page extends PageListItem>({ pages, itemDetails, onRowClick, onOpenLayout, getPageHref, getMenuItems, changedKeys, changedLabel, language, locale, words, labels, sx, toolbarStart, toolbarActions, toolbarQuickFilters, toolbarCount, toolbarMenuItems, pagination, }: PageListProps<Page>): React$1.JSX.Element;
declare namespace PageList {
    var displayName: string;
}

/**
 * Props for `<AmortizationTable>`: a cost spread evenly over a number of periods, as a titled card with a total, an
 * optional chart and a period-by-period table. Other `CardProps` (`sx`, `id`, `aria-*`, …) reach the root card.
 */
interface AmortizationTableProps extends Omit<CardProps, 'children' | 'title'> {
    /** The card's heading. */
    title: string;
    /** The total amount being amortized. */
    totalCost: number;
    /** The first column's header, for the period axis, e.g. 'Month' or 'Quarter'. */
    periodLabel: string;
    /** How many periods the cost is spread over: one table row each. */
    periods: number;
    /**
     * How amounts are shown: a three-letter ISO 4217 code (e.g. 'AUD') formats them as that currency; anything else is
     * put before the number as a symbol (e.g. '$'). Without it, amounts are plain numbers to two decimals.
     */
    currency?: string;
    /**
     * The locale numbers are formatted in. Fixed rather than left to the runtime, so the server and the browser agree.
     * @default 'en-AU'
     */
    locale?: string;
    /** The second column's header. @default 'Amount' */
    amountLabel?: string;
    /** The label before the total, under the title. @default 'Total' */
    totalLabel?: string;
    /** Optional slot above the table, typically a bar chart of the amortization curve. */
    chart?: ReactNode$1;
}

/**
 * AmortizationTable — a cost spread evenly over a number of periods: a card with a title, the total, an optional
 * chart, and a `DataTable` with one row per period.
 *
 * The split is straight-line, in whole cents; the last period takes whatever rounding leaves over, so the rows
 * always add up to `totalCost`. Amounts are formatted in `locale`, as `currency` when it is an ISO 4217 code or
 * with `currency` as a prefix symbol otherwise. Other `Card` props reach the root.
 *
 * @example
 * <AmortizationTable title="Laptop" totalCost={2400} periodLabel="Month" periods={12} currency="AUD" />
 *
 * **Quality status (29 Oct 2026):** DoD not audited · Best practices not re-audited
 */
declare const AmortizationTable: React__default.ForwardRefExoticComponent<Omit<AmortizationTableProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/** One event in an `ActivityFeedList`. */
interface ActivityFeedItem {
    /** Unique identifier — used as the React list key. */
    id: string;
    /** Avatar image URL. Falls back to the initials of `primary` when absent. */
    avatar?: string;
    /** The event's main label, e.g. who did it. */
    primary: string;
    /** A supporting line under `primary`. Omitted, the row has none. */
    secondary?: string;
    /** Relative or absolute timestamp string — rendered as-is. */
    timestamp: string;
    /** A `StatusLabel` badge at the end of the row. */
    status?: StatusLabelStatus;
}
/** Props for `ActivityFeedList`. Every other `ul` prop, and the ref, reach the root. */
interface ActivityFeedListProps extends Omit<HTMLAttributes<HTMLUListElement>, 'children'> {
    items: ActivityFeedItem[];
    sx?: SxProps<Theme>;
}

/**
 * ActivityFeedList — a feed of events: one `ActivityFeedListItem` per item, each with an avatar (or initials), its
 * text, its timestamp as given and an optional status badge, with a rule between rows. Each row is keyed by its `id`.
 * Every other `ul` prop, and the ref, reach the root.
 *
 * **Quality status (30 Oct 2026):** DoD not audited · Best practices not re-audited
 */
declare const ActivityFeedList: React__default.ForwardRefExoticComponent<ActivityFeedListProps & React__default.RefAttributes<HTMLUListElement>>;

/** One contact in a `ContactsList`. */
interface ContactItem {
    /** Unique identifier — used as the React list key. */
    id: string;
    /** The display name; its initials stand in for a missing photo. */
    name: string;
    /** The secondary line under the name. Omitted, the row has none. */
    email?: string;
    /** Photo URL. Falls back to the name's initials when absent. */
    avatarSrc?: string;
    /** Optional trailing action slot per row (e.g. message icon, phone icon). */
    action?: ReactNode$1;
}
/** Props for `ContactsList`. Every other `ul` prop, and the ref, reach the root. */
interface ContactsListProps extends Omit<HTMLAttributes<HTMLUListElement>, 'children'> {
    items: ContactItem[];
    sx?: SxProps<Theme>;
}

/**
 * ContactsList — a list of people: one `ContactsListItem` per contact, each with a photo (or the name's initials), the
 * name and optional email, and an optional action at the end, with a rule between rows. Each row is keyed by its `id`.
 * Every other `ul` prop, and the ref, reach the root.
 *
 * **Quality status (30 Oct 2026):** DoD not audited · Best practices not re-audited
 */
declare const ContactsList: React__default.ForwardRefExoticComponent<ContactsListProps & React__default.RefAttributes<HTMLUListElement>>;

/** A palette colour a category's accent can take. */
type ExpenseCategoryColor = 'primary' | 'secondary' | 'info' | 'success' | 'warning' | 'error';
/** Props for `ExpenseCategoryGroup`. Every other `div` prop, and the ref, reach the root. */
interface ExpenseCategoryGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /** Category heading, e.g. 'Flights' or 'CAPEX'. */
    label: string;
    /** The category's subtotal: a number is formatted, a string shown as it is. */
    total: number | string;
    /** An ISO 4217 code (`'AUD'`) formats the total as that currency; anything else (`'$'`) goes before the number. */
    currency?: string;
    /** The locale the total is formatted in. @default 'en-AU' */
    locale?: string;
    /** MUI palette key for the category accent colour. @default 'primary' */
    color?: ExpenseCategoryColor;
    /** `ExpenseLineItem` children. Omitted, the group has no items area. */
    children?: ReactNode$1;
    sx?: SxProps<Theme>;
}

/**
 * ExpenseCategoryGroup — a category of costs: a header with an accent bar and the label in the category's palette
 * colour (primary by default) and the subtotal on the right, then its line items (`ExpenseLineItem`s, typically) under
 * it. A numeric total is formatted in `locale` with `currency`; a string is shown as it is. Without children there is
 * no items area. Every other `div` prop, and the ref, reach the root.
 *
 * **Quality status (30 Oct 2026):** DoD not audited · Best practices not re-audited
 */
declare const ExpenseCategoryGroup: React__default.ForwardRefExoticComponent<ExpenseCategoryGroupProps & React__default.RefAttributes<HTMLDivElement>>;

/** Props for `ExpenseLineItem`. Every other `div` prop, and the ref, reach the root. */
interface ExpenseLineItemProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /** The line's name, on the left. */
    label: string;
    /** The cost, on the right: a number is formatted, a string shown as it is. */
    amount: number | string;
    /** A supporting line under the label. Omitted, the row has none. */
    description?: string;
    /** An ISO 4217 code (`'AUD'`) formats the amount as that currency; anything else (`'$'`) goes before the number. */
    currency?: string;
    /** The locale the amount is formatted in. @default 'en-AU' */
    locale?: string;
    /** When true renders the amount in error (red) colour — e.g. a budget overrun. */
    overrun?: boolean;
    sx?: SxProps<Theme>;
}

/**
 * ExpenseLineItem — one line of costs: the label (and an optional description under it) on the left, the amount on
 * the right, red when it is an overrun. A numeric amount is formatted in `locale` with `currency`, as the library's
 * other money components do; a string is shown as it is. Every other `div` prop, and the ref, reach the root.
 *
 * **Quality status (30 Oct 2026):** DoD not audited · Best practices not re-audited
 */
declare const ExpenseLineItem: React__default.ForwardRefExoticComponent<ExpenseLineItemProps & React__default.RefAttributes<HTMLDivElement>>;

/** One story in a `NewsFeedList`. */
interface NewsFeedItem {
    /** Unique identifier — used as the React list key. */
    id: string;
    /** The headline. */
    title: string;
    /** A short summary under the headline. Omitted, the row has none. */
    snippet?: string;
    /** Relative or absolute timestamp string — rendered as-is. */
    timestamp: string;
    /** Thumbnail image URL. Omitted, the row has no image. */
    imageSrc?: string;
}
/** Props for `NewsFeedList`. Every other `ul` prop, and the ref, reach the root. */
interface NewsFeedListProps extends Omit<HTMLAttributes<HTMLUListElement>, 'children'> {
    items: NewsFeedItem[];
    sx?: SxProps<Theme>;
}

/**
 * NewsFeedList — a list of stories: one `NewsFeedListItem` per item, each with an optional thumbnail, the headline, an
 * optional snippet and the timestamp as given, with a rule between rows. Each row is keyed by its `id`. Every other
 * `ul` prop, and the ref, reach the root.
 *
 * **Quality status (30 Oct 2026):** DoD not audited · Best practices not re-audited
 */
declare const NewsFeedList: React__default.ForwardRefExoticComponent<NewsFeedListProps & React__default.RefAttributes<HTMLUListElement>>;

/** A palette colour a progress bar can take. */
type ProgressStatsColor = 'primary' | 'secondary' | 'info' | 'success' | 'warning' | 'error';
/** One stat in a `ProgressStatsList`. */
interface ProgressStatsItem {
    label: string;
    /** Formatted display value beside the label, e.g. '$4,200' or '42%'. */
    value: string | number;
    /** Progress percentage (0–100); a value outside that is held to it. */
    percentage: number;
    /** MUI palette key for the LinearProgress colour. @default 'primary' */
    color?: ProgressStatsColor;
}
/** Props for `ProgressStatsList`. Every other `ul` prop, and the ref, reach the root. */
interface ProgressStatsListProps extends Omit<HTMLAttributes<HTMLUListElement>, 'children'> {
    items: ProgressStatsItem[];
    sx?: SxProps<Theme>;
}

/**
 * ProgressStatsList — figures with a bar each: one `ProgressStatsListItem` per stat, its label and value above a bar
 * filled to its percentage in its palette colour. Each stat draws from its own props alone. Every other `ul` prop, and
 * the ref, reach the root.
 *
 * **Quality status (30 Oct 2026):** DoD not audited · Best practices not re-audited
 */
declare const ProgressStatsList: React__default.ForwardRefExoticComponent<ProgressStatsListProps & React__default.RefAttributes<HTMLUListElement>>;

/** One figure about a related item, e.g. `{ label: 'Stage', value: 'Beta' }`. */
interface RelatedItemStat {
    label: string;
    value: string | number;
}
/** One item in a `RelatedItemsList` tab. */
interface RelatedItem {
    /** Unique identifier — used as the React list key. */
    id: string;
    name: string;
    /** A secondary line under the name. Omitted, the row has none. */
    subLabel?: string;
    /** A leading icon. Decorative: hidden from screen readers. */
    icon?: ReactNode$1;
    stats: RelatedItemStat[];
}
/**
 * Props for `RelatedItemsList`. Every other `div` prop, and the ref, reach the root.
 *
 * An intentional exception to the `items: ItemType[]` rule for list components: the items come in categories, one per
 * tab, so they are `tabs` and `itemsByTab`, matched by index, as the build spec asks. See the README.
 */
interface RelatedItemsListProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /** Tab labels — one tab per category, matched by index to itemsByTab. */
    tabs: string[];
    /** Items per tab, indexed to match the tabs array. */
    itemsByTab: RelatedItem[][];
    sx?: SxProps<Theme>;
}

/**
 * RelatedItemsList — related items by category: a tab per category and, under it, the picked tab's items, each a
 * `RelatedItemsListItem` with an optional icon, its name, an optional sub-label and its stats. The first tab is
 * picked to begin with; each tab is tied to the panel for assistive technology. Every other `div` prop, and the ref,
 * reach the root.
 *
 * **Quality status (30 Oct 2026):** DoD not audited · Best practices not re-audited
 */
declare const RelatedItemsList: React__default.ForwardRefExoticComponent<RelatedItemsListProps & React__default.RefAttributes<HTMLDivElement>>;

/** The button of a notice, such as Undo or Retry. */
interface NoticeAction {
    /** The words of the button. */
    label: string;
    /** Called when the button is pressed. The notice closes afterwards. */
    onClick: () => void;
}
/** One message in the stack of notices at the bottom of the page. */
interface Notice {
    /** What happened, in the page's language. */
    message: string;
    /** @default 'info' */
    severity?: 'success' | 'info' | 'error';
    /** A button beside the message. */
    action?: NoticeAction;
    /**
     * How long the notice stays, in milliseconds. `null` keeps it until it is closed.
     * @default 6000
     */
    autoHideMs?: number | null;
}
/** What `useNotice` gives back. */
interface UseNoticeResult {
    /**
     * Adds a notice to the stack, newest at the bottom. At most 4 are shown: past that the oldest one without a button goes
     * (a notice with Undo or Retry stays). Gives back a key that names it.
     */
    notify: (notice: Notice) => number;
    /** Closes the notice with this key, if it is still on screen; with no key, closes all of them. */
    dismiss: (key?: number) => void;
    /**
     * The notices to draw, for a component used with no `NoticeProvider` above it. Draw it once, anywhere. Under a provider
     * this is null: the provider draws the notices.
     */
    element: ReactNode$1;
}
/** A call that was refused or that threw is reported by `ok: false` and the words to show. */
type UndoableResult = {
    ok: true;
} | {
    ok: false;
    error?: string;
};
/** The words of an undoable action, in the page's language. */
interface UndoableWords {
    /** The notice while the undo window is open, such as "Phase and 3 milestones removed". */
    message: string;
    /** The Undo button. */
    undo: string;
    /** The notice once the server has confirmed. Left out, no notice follows. */
    done?: string;
    /** The notice when the call fails. */
    failed: string;
    /** The Retry button of the failed notice. */
    retry: string;
}
/** One action that can be undone until its window ends. */
interface UndoableAction {
    /** Names what the action hides, so the caller can keep it off the screen meanwhile. */
    id: string | number;
    /** The real change, run once the undo window ends. */
    commit: () => Promise<UndoableResult>;
    words: UndoableWords;
}
interface UseUndoableActionOptions {
    /** Shows the notices. Take it from `useNotice`. */
    notify: UseNoticeResult['notify'];
    /** Closes a notice by its key. Take it from `useNotice`. When the window ends the Undo notice goes, so Undo is never on screen after it stopped working. */
    dismiss: UseNoticeResult['dismiss'];
    /**
     * How long Undo is on offer, in milliseconds.
     * @default 8000
     */
    windowMs?: number;
}
interface UseUndoableActionResult {
    /**
     * Hides what the action names, offers Undo, and runs the change when the window ends. Each action has its own window and
     * its own notice: a new action leaves the open ones as they are.
     */
    start: (action: UndoableAction) => void;
    /** The ids hidden so far. They stay hidden after the change, until the caller's own list stops showing them. */
    hiddenIds: ReadonlySet<string | number>;
    /** Forgets hidden ids the caller's own list no longer has, so a row that later reuses an id is shown. */
    release: (ids: readonly (string | number)[]) => void;
    /** True while any change is on its way to the server. */
    busy: boolean;
}

/**
 * NoticeProvider — draws the page's notices (a message with an optional Undo or Retry button) in one place, stacked at the
 * bottom left with the newest at the bottom. Put it once near the root of a page; components that call `useNotice` then show
 * their notices through it instead of drawing their own.
 *
 * @example
 * <NoticeProvider>
 *   <App />
 * </NoticeProvider>
 */
declare function NoticeProvider({ children }: Readonly<{
    children: React$1.ReactNode;
}>): React$1.JSX.Element;

/**
 * Shows notices: messages stacked at the bottom left of the page, each with an optional button and its own timer. Under a
 * `NoticeProvider` the provider draws them. With none above, draw the returned `element` once (a component that must work
 * with no setup does this).
 *
 * @example
 * const { notify, element } = useNotice();
 * notify({ message: 'Saved', severity: 'success' });
 * return <>{content}{element}</>;
 */
declare function useNotice(): UseNoticeResult;

/**
 * Makes a change that can be undone for a few seconds. `start` hides what the change names and shows a notice with Undo;
 * the real change is sent only when the window ends without an Undo, so the server never sees a change that was taken back.
 * Each action has its own window and its own notice, so several can be open at once and each Undo takes back its own action
 * only. Once a change is sent, `busy` is true; when the server confirms, an optional notice follows; when it fails, the item
 * is shown again and a notice offers Retry.
 *
 * A person who closes the page inside a window keeps the item: nothing was sent.
 *
 * @example
 * const { notify, dismiss, element } = useNotice();
 * const { start, hiddenIds, busy } = useUndoableAction({ notify, dismiss });
 * start({ id: row.id, commit: () => remove(row.id), words });
 */
declare function useUndoableAction({ notify, dismiss, windowMs, }: UseUndoableActionOptions): UseUndoableActionResult;

/**
 * Props for `<SectionPendingLoader>`.
 *
 * Extends `BoxProps` (minus `children`: the loader draws its own content), so
 * `id`, `data-*`, `aria-*` and `sx` reach the root.
 */
interface SectionPendingLoaderProps extends Omit<BoxProps, 'children'> {
    /** Optional message shown below the spinner, and announced to assistive tech. */
    message?: string;
    /**
     * What assistive tech reads when there is no `message`, as visually hidden text, so the region is never empty.
     * @default 'Loading'
     */
    loadingLabel?: string;
}

/**
 * SectionPendingLoader — a centred spinner, with an optional message below it,
 * for a page section whose data is still loading.
 *
 * The root is a polite `role="status"` region, so assistive tech announces the
 * message, or, when there is none, `loadingLabel` as visually hidden text.
 * The spinner itself is decorative and hidden from assistive tech: the region
 * already says what is happening. The loader is not marked `aria-busy`: that
 * belongs on the container whose content is loading, and on a live region it
 * would hold its own announcement back.
 *
 * @example
 * <SectionPendingLoader message="Loading invoices…" />
 *
 * **Quality status (29 Oct 2026):** DoD not audited · Best practices not re-audited
 */
declare const SectionPendingLoader: React__default.ForwardRefExoticComponent<Omit<SectionPendingLoaderProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/**
 * Props for `<PreviewLine>`.
 *
 * @todo Fill in props when implementation begins.
 * See README.md for the planned API.
 */
interface PreviewLineProps extends Omit<BoxProps, 'children'> {
    /** Width of the skeleton bar — a fixed pixel number or any CSS width string. */
    width: number | string;
    /** Height of the skeleton bar in pixels. Defaults to 10. */
    height?: number;
    /** Opacity of the bar's fill color, 0–1. Defaults to 0.12. */
    opacity?: number;
    /** Whether the bar has fully-rounded (pill) corners. Defaults to true. */
    rounded?: boolean;
}

/**
 * A single skeleton-style bar — a generic loading/placeholder primitive for
 * mocked-up dashboards, previews, and wireframe surfaces.
 *
 * **Quality status (18 Sep 2026):** DoD 24/27 · Best practices not yet audited
 */
declare const PreviewLine: React$1.ForwardRefExoticComponent<Omit<PreviewLineProps, "ref"> & React$1.RefAttributes<HTMLDivElement>>;

/** Default bar height in pixels when `height` is omitted. */
declare const PREVIEW_LINE_DEFAULT_HEIGHT = 10;
/** Default fill opacity (0–1) when `opacity` is omitted. */
declare const PREVIEW_LINE_DEFAULT_OPACITY = 0.12;
/** `borderRadius` applied when `rounded` is true (or omitted) — a full pill shape. */
declare const PREVIEW_LINE_ROUNDED_RADIUS = 99;
/** `borderRadius` applied when `rounded` is explicitly false — a small square corner. */
declare const PREVIEW_LINE_SQUARE_RADIUS = 2;

/**
 * The subset of the reference app's `PreviewMetrics` this component actually
 * reads. Structurally compatible with a larger metrics object (e.g. the
 * reference's own `compact`/`relaxed` presets) — only `gap` is required.
 */
interface PreviewCardMetrics {
    /** Spacing (MUI spacing units) between the title line and each body line. */
    gap: number;
}
/**
 * The subset of an app's dashboard-preview visual config this component
 * actually reads — a local, vendor-free stand-in rather than an app-owned
 * type.
 */
interface PreviewCardVisualConfig {
    darkBorderOpacity: number;
    lightBorderOpacity: number;
    darkCardBgOpacity: number;
    lightCardBgOpacity: number;
}
/**
 * Props for `<PreviewCard>`.
 */
interface PreviewCardProps extends Omit<StackProps, 'children'> {
    /** Spacing between the title line and the body lines. */
    metrics: PreviewCardMetrics;
    /** Card padding (MUI spacing units). */
    padding: number;
    /** Minimum card height in pixels. */
    minHeight: number;
    /** Width of the title `PreviewLine` (fixed pixel number or any CSS width string). */
    titleWidth: string;
    /** Number of body `PreviewLine`s to render below the title. */
    lineCount: number;
    /** Percentage each successive body line shrinks by, relative to the previous row. */
    lineStep: number;
    /** Drives the computed background/border colors. */
    visualConfig: PreviewCardVisualConfig;
}

/**
 * A "card" skeleton — one title line followed by a shrinking stack of body
 * lines, composed from `PreviewLine`.
 *
 * **Quality status (18 Sep 2026):** DoD 20/27 · Best practices not yet audited
 */
declare const PreviewCard: React$1.ForwardRefExoticComponent<Omit<PreviewCardProps, "ref"> & React$1.RefAttributes<HTMLDivElement>>;

/** Which control last changed, for the transient highlight ring. */
type RecentlyChangedControl$2 = 'compactLayout' | 'navColor' | 'navLayout' | null;
/** The subset of the reference app's `PreviewMetrics` this sub-component reads. */
interface PreviewNavSurfaceMetrics {
    /** Height of the nav bar in pixels. */
    headerHeight: number;
}
/**
 * The subset of the reference app's `ServicesDashboardPreviewVisualConfig`
 * this sub-component reads — extends `PreviewCardVisualConfig` with the
 * nav-background fields, following the same local-type de-vendoring
 * precedent as `PreviewCard`.
 */
interface PreviewNavSurfaceVisualConfig extends PreviewCardVisualConfig {
    darkNavBgOpacity: number;
    lightNavBgOpacity: number;
    darkIntegrateNavBgOpacity: number;
    lightIntegrateNavBgOpacity: number;
}
/** Props for `<PreviewNavSurface>`. */
interface PreviewNavSurfaceProps {
    /** Narrows the trailing title-line width when true. */
    compactLayout: boolean;
    /** Which background tint the nav bar uses. */
    navColor: 'integrate' | 'apparent';
    metrics: PreviewNavSurfaceMetrics;
    /** Highlights the nav bar when this equals `'navLayout'` or `'navColor'`. */
    recentlyChanged: RecentlyChangedControl$2;
    visualConfig: PreviewNavSurfaceVisualConfig;
}

/**
 * A mocked-up horizontal nav bar — four skeleton "menu item" lines plus a
 * trailing title line, inside a themed surface that highlights when its
 * driving control was the last one changed.
 *
 * Extracted from `HorizontalPreview`'s own file as its own Scenario A
 * sub-component — the reference source defined it as an
 * inline, unexported helper in the same file, which violates this repo's
 * `no-inline-helper-components` DoD rule.
 *
 * **Quality status (18 Sep 2026):** DoD 14/19 · Best practices not yet audited
 */
declare function PreviewNavSurface({ compactLayout, navColor, metrics, recentlyChanged, visualConfig, }: PreviewNavSurfaceProps): React$1.JSX.Element;

/** Which control last changed, for the transient highlight ring. */
type RecentlyChangedControl$1 = 'compactLayout' | 'navColor' | 'navLayout' | null;
/** The subset of the reference app's `PreviewMetrics` this component reads. */
interface HorizontalPreviewMetrics {
    /** Spacing (MUI spacing units) between the nav surface and the card grid. */
    gap: number;
    /** Height of the nav bar in pixels. */
    headerHeight: number;
}
/**
 * The subset of the reference app's `ServicesDashboardPreviewVisualConfig`
 * this component (and its `PreviewNavSurface` sub-component) reads.
 */
type HorizontalPreviewVisualConfig = PreviewNavSurfaceVisualConfig;
/** Props for `<HorizontalPreview>`. */
interface HorizontalPreviewProps {
    /** Narrows the nav bar's trailing line and switches the card grid to 3 columns. */
    compactLayout: boolean;
    /** Which background tint the nav bar uses. */
    navColor: 'integrate' | 'apparent';
    metrics: HorizontalPreviewMetrics;
    /** Highlights the nav bar (navLayout/navColor) or the card grid (compactLayout). */
    recentlyChanged: RecentlyChangedControl$1;
    visualConfig: HorizontalPreviewVisualConfig;
}

/**
 * A mocked-up horizontal-nav dashboard: a nav bar (`PreviewNavSurface`)
 * above a CSS-grid of `PreviewCard`s. Grid layout and card count both vary
 * by `compactLayout`.
 *
 * **Quality status (18 Sep 2026):** DoD 19/27 · Best practices not yet audited
 */
declare function HorizontalPreview({ compactLayout, navColor, metrics, recentlyChanged, visualConfig, }: HorizontalPreviewProps): React$1.JSX.Element;

/** Which control last changed, for the transient highlight ring. */
type RecentlyChangedControl = 'compactLayout' | 'navColor' | 'navLayout' | null;
/** The subset of the reference app's `PreviewMetrics` this component reads. */
interface SideNavPreviewMetrics {
    /** Spacing (MUI spacing units) used throughout the rail and main column. */
    gap: number;
    /** Height of the header bar in pixels. */
    headerHeight: number;
    /** Number of body lines per `PreviewCard` in the grid. */
    cardRows: number;
    /** Max rail width in pixels, per `navLayout`. */
    railWidth: {
        vertical: number;
        mini: number;
    };
}
/**
 * The subset of the reference app's `ServicesDashboardPreviewVisualConfig`
 * this component reads — extends `PreviewCardVisualConfig` with the
 * nav-background fields, following the same local-type de-vendoring
 * precedent as `PreviewCard`.
 */
interface SideNavPreviewVisualConfig extends PreviewCardVisualConfig {
    darkNavBgOpacity: number;
    lightNavBgOpacity: number;
    darkIntegrateNavBgOpacity: number;
    lightIntegrateNavBgOpacity: number;
}
/** Props for `<SideNavPreview>`. */
interface SideNavPreviewProps {
    /** Denser rail/header padding and a 3-column card grid when true. */
    compactLayout: boolean;
    /** Which background tint the rail and header use. */
    navColor: 'integrate' | 'apparent';
    /** Vertical (full labels) or mini (icon-only) rail. */
    navLayout: 'vertical' | 'mini';
    metrics: SideNavPreviewMetrics;
    /** Highlights the rail (navLayout/navColor) or the card grid (compactLayout). */
    recentlyChanged: RecentlyChangedControl;
    visualConfig: SideNavPreviewVisualConfig;
}

/**
 * A mocked-up side-rail dashboard: a vertical or mini icon-only rail next
 * to a main column with a header bar and a CSS-grid of `PreviewCard`s.
 *
 * **Quality status (18 Sep 2026):** DoD 13/19 · Best practices not yet audited
 */
declare function SideNavPreview({ compactLayout, navColor, navLayout, metrics, recentlyChanged, visualConfig, }: SideNavPreviewProps): React$1.JSX.Element;

/** The nav-related settings this component reads and reports changes to. */
interface DashboardMockupPreviewNavSettings {
    compactLayout: boolean;
    navColor: 'integrate' | 'apparent';
    /** `'horizontal'` renders `HorizontalPreview`; `'vertical'`/`'mini'` render `SideNavPreview`. */
    navLayout: 'vertical' | 'horizontal' | 'mini';
}
/** All user-facing copy — fully overridable so no text is hardcoded for one call site. */
interface DashboardMockupPreviewContent {
    overline: string;
    heading: string;
    description: string;
    compactDensityLabel: string;
    comfortableDensityLabel: string;
    navLabelPrefix: string;
    colorLabelPrefix: string;
    lastChangeCompactLabel: string;
    lastChangeComfortableLabel: string;
    lastChangeNavLayoutPrefix: string;
    lastChangeNavColorPrefix: string;
    lastChangeFallbackLabel: string;
}
/**
 * Every computed-color input across this component and the sub-primitives
 * it composes (`HorizontalPreview`/`SideNavPreview`), plus the two
 * canvas-background fields only this top-level component reads.
 */
interface DashboardMockupPreviewVisualConfig extends HorizontalPreviewVisualConfig {
    darkCanvasBgOpacity: number;
    lightCanvasBgOpacity: number;
}
/** The `compact`/`relaxed` metrics presets, keyed by `compactLayout`. */
interface DashboardMockupPreviewMetricsPresets {
    compact: SideNavPreviewMetrics;
    relaxed: SideNavPreviewMetrics;
}
/** Props for `<DashboardMockupPreview>`. */
interface DashboardMockupPreviewProps extends DashboardMockupPreviewNavSettings {
    /** Overrides merged onto the default copy — only the fields you pass change. */
    content?: Partial<DashboardMockupPreviewContent>;
    /** Overrides merged onto the default visual config — only the fields you pass change. */
    visualConfig?: Partial<DashboardMockupPreviewVisualConfig>;
}

/**
 * A self-contained, interactive dashboard mockup — a themed frame around a
 * live-updating preview surface (`HorizontalPreview` or `SideNavPreview`,
 * chosen by `navLayout`) plus a row of control chips and a "what just
 * changed" caption. Composes the whole `preview` primitive family
 * (`PreviewLine`/`PreviewCard`/`HorizontalPreview`/`SideNavPreview`).
 * Nothing about it is app-bound: `content` and
 * `visualConfig` are both fully overridable, and the four sub-primitives
 * take no app data at all.
 *
 * **Quality status (18 Sep 2026):** DoD 17/27 · Best practices not yet audited
 */
declare function DashboardMockupPreview({ compactLayout, navColor, navLayout, content, visualConfig, }: DashboardMockupPreviewProps): React$1.JSX.Element;

declare const DEFAULT_DASHBOARD_MOCKUP_PREVIEW_CONTENT: DashboardMockupPreviewContent;
declare const DEFAULT_DASHBOARD_MOCKUP_PREVIEW_VISUAL_CONFIG: DashboardMockupPreviewVisualConfig;
/** `compact`/`relaxed` metrics presets, selected by `compactLayout`. */
declare const DASHBOARD_MOCKUP_PREVIEW_METRICS: DashboardMockupPreviewMetricsPresets;

declare const TimelineBoard: React$1.ForwardRefExoticComponent<TimelineBoardProps & React$1.RefAttributes<HTMLDivElement>>;

/**
 * A board source for a list with no groups (FAQ blocks, posts, a schedule's rows): every record is a sub-item of one phase whose
 * heading is hidden, so the list view's flat layout shows the records as plain rows. The source is read-only (`canEdit: false`);
 * a content item still edits in the drawer through `itemDetails.content`, which saves through the site's own source. Use it with the
 * list view's `'flat'` layout: the `'sections'` layout ignores `headingHidden` and would draw the holder as a section with no title.
 */
declare function flatBoardSource<Item>(items: readonly Item[], { getId, getTitle, kind, phaseId }: FlatBoardSourceOptions<Item>): FlatBoardSource<Item>;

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

export { TOGGLE_ICON_SIZE as ACCORDION_CHECK_ICON_SIZE, ACCORDION_DONE_MIN_TOUCH_TARGET, TOGGLE_MIN_TOUCH_TARGET as ACCORDION_ICON_BUTTON_MIN_SIZE, AUDIT_LOG_INITIAL_QUERY, Accordion, type AccordionProps, type ActivityFeedItem, ActivityFeedList, type ActivityFeedListProps, AlexRebulaBrandMark, AmortizationTable, type AmortizationTableProps, AnimatedGradientText, type AnimatedGradientTextProps, AppSidebar, type AppSidebarNavItem, type AppSidebarProps, type AssetOption, AssetPicker, type AssetPickerLabels, type AssetPickerProps, type AssetPickerSource, type AssetSourceLabels, type AssetSourceOperations, AuditLog, type AuditLogAction, type AuditLogDateFilter, type AuditLogDateRange, type AuditLogEntry, type AuditLogProps, type AuditLogQuery, type AuditLogTableWords, type AuditLogWords, type AvatarItem, AvatarRow, type AvatarRowProps, BACK_TO_TOP_BUTTON_DEFAULT_SCROLL_THRESHOLD, BACK_TO_TOP_BUTTON_SIZE, BACK_TO_TOP_BUTTON_WCAG_MIN_SIZE, BackToTopButton, type BackToTopButtonProps, type BalanceAction, type BalanceStat, BalanceSummaryCard, type BalanceSummaryCardProps, type BaseSettingsState, BrandLogo, type BrandLogoProps, type BrandLogoThemeInputs, type BreadcrumbItem, Breadcrumbs, type BreadcrumbsProps, BudgetBreakdownCard, type BudgetBreakdownCardProps, type BudgetItem, type BudgetItemColor, ChangeDot, type ChangeDotProps, type ChildEvent, ClientLogoStrip, type ClientLogoStripItem, type ClientLogoStripProps, CmsChangeLog, type CmsChangeLogActionKey, type CmsChangeLogProps, type CmsChangeLogRecord, type CmsChangeLogRequest, type CmsChangeLogResult, type CmsChangeLogWords, type CmsItemEditorState, type CmsItemEditorWords, type CmsItemIssue, type CmsItemPanelWords, type CmsItemRefusal, type CmsItemResult, type CmsItemSource, type CmsItemUsage, type CmsLayoutEditorState, type CmsLayoutIssue, type CmsLayoutIssueCode, type CmsLayoutIssueParams, CmsLayoutPanel, type CmsLayoutPanelProps, type CmsLayoutPanelWords, type CmsLayoutRefusal, type CmsLayoutResult, type CmsLayoutSource, ColorPresetOptions, type ColorPresetOptionsProps, type ContactItem, ContactsList, type ContactsListProps, type ContentEffectPreview, type ContentFieldColoredOption, type ContentFieldConfig, type ContentFieldConfigBase, type ContentFieldMessages, type ContentFieldWidget, ControlWithBlurb, type ControlWithBlurbProps, CopyableCommand, type CopyableCommandProps, type CostCategory, CostClassificationCard, type CostClassificationCardProps, type CostClassificationColor, type CostClassificationItem, CreatePageDialog, type CreatePageDialogProps, type CreatePageDialogWords, type CreatePageDraft, type CreatePageLimits, type CreatePageResult, CreditCardDisplay, type CreditCardDisplayProps, DASHBOARD_MOCKUP_PREVIEW_METRICS, DEFAULT_ASSET_PICKER_LABELS, DEFAULT_CONTENT_FIELD_MESSAGES, DEFAULT_CREATE_PAGE_LIMITS, DEFAULT_DASHBOARD_MOCKUP_PREVIEW_CONTENT, DEFAULT_DASHBOARD_MOCKUP_PREVIEW_VISUAL_CONFIG, DEFAULT_ICON_ACTIONS, DEFAULT_ITEM_REF_LABELS, DEFAULT_PAGE_DETAILS_LIMITS, DEFAULT_PAGE_LAYOUT_LABELS, DEFAULT_WHERE_USED_LABELS, DRAWER_ACCORDION_LIMIT, DRAWER_GROUPS, DashboardMockupPreview, type DashboardMockupPreviewContent, type DashboardMockupPreviewMetricsPresets, type DashboardMockupPreviewNavSettings, type DashboardMockupPreviewProps, type DashboardMockupPreviewVisualConfig, DataTable, type DataTableColumn, type DataTableFilterAccessor, type DataTableFilterCondition, type DataTableFilterModel, type DataTableFilterOperator, type DataTableFilterRefusal, type DataTableFilterType, type DataTableFilterValue, type DataTableMenuLabels, type DataTableProps, type DataTableRow, type DataTableRowAction, type DataTableSortDirection, type DataTableSortModel, type DecorationElement, type DecorationKind, DecorativeMark, type DecorativeMarkKind, type DecorativeMarkProps, DetailsDrawer, DetailsDrawerActions, type DetailsDrawerActionsProps, type DetailsDrawerDefaults, DetailsDrawerDefaultsProvider, type DetailsDrawerProps, DetailsDrawerSticky, type DetailsDrawerStickyProps, DetailsField, type DetailsFieldProps, DetailsTable, type DetailsTableColumn, type DetailsTableLabels, type DetailsTablePagination, type DetailsTableProps, type DetailsTableQuickFilter, type DetailsTableQuickFilterColor, type DetailsTableToolbarLabels, type DetailsTableToolbarMenuItem, type DetailsTableToolbarToggle, DynamicField, type DynamicFieldConfig, type DynamicFieldOption, type DynamicFieldProps, type DynamicFieldType, DynamicForm, DynamicFormDefaults, type DynamicFormDefaultsProps, type DynamicFormDefaultsValue, type DynamicFormDeleteLabels, type DynamicFormEffectPreviewLabels, type DynamicFormProps, EmptyContent, type EmptyContentProps, type ExpenseCategoryColor, ExpenseCategoryGroup, type ExpenseCategoryGroupProps, ExpenseLineItem, type ExpenseLineItemProps, FONT_FAMILY_OPTIONS_COLUMNS, FONT_FAMILY_OPTIONS_FALLBACK_STACK, FONT_FAMILY_OPTIONS_VARIABLE_SUFFIX, FONT_SIZE_SLIDER_DEFAULT_MAX, FONT_SIZE_SLIDER_DEFAULT_MIN, FeaturedItemCard, type FeaturedItemCardProps, Field, type FieldConfigAdapterOptions, type FlatBoardSource, type FlatBoardSourceOptions, type FontFamilyOptionItem, FontFamilyOptions, type FontFamilyOptionsProps, FontSizeSlider, type FontSizeSliderProps, Form, type FormProps, FullscreenButton, type FullscreenButtonProps, GISELLE_BODY_FONT_VAR, GISELLE_COLOR_PRESETS, GISELLE_DEFAULT_SETTINGS, GISELLE_FONT_OPTIONS, GISELLE_FONT_SIZE_RANGE, GISELLE_PRIMARY_DARK_MAIN, GISELLE_PRIMARY_MAIN, GISELLE_SECONDARY_MAIN, GISELLE_SETTINGS_ATTRIBUTES, GISELLE_SETTINGS_CONFIG, GISELLE_SETTINGS_STORAGE_KEY, GISELLE_STANDARD_SETTINGS_VERSION, type GalleryCredit, type GalleryImage, type GalleryLabels, type GalleryPart, type GiselleColorPreset, type GiselleFontOption, GiselleIcon, type GiselleIconData, type GiselleIconMap, type GiselleIconProps, type GiselleInteractiveStates, type GiselleInteractiveStatesOverrides, type GiselleSettingsConfig, type GiselleSettingsContextValue, GiselleSettingsCssBridge, type GiselleSettingsCssBridgeProps, GiselleSettingsProvider, type GiselleSettingsProviderProps, GiselleSettingsScript, type GiselleSettingsScriptOptions, type GiselleStandardSettings, GiselleStepper, GiselleStepperActions, type GiselleStepperActionsProps, type GiselleStepperItem, type GiselleStepperProps, GiselleThemeAndSettingsProvider, type GiselleThemeAndSettingsProviderProps, type GiselleThemeExtension, GiselleThemeProvider, type GiselleThemeProviderProps, GlossaryTermTooltip, type GlossaryTermTooltipProps, GlossaryWordMap, type GlossaryWordMapProps, type GlossaryWordMapTitleProps, HeroBannerCard, type HeroBannerCardProps, HorizontalPreview, type HorizontalPreviewMetrics, type HorizontalPreviewProps, type HorizontalPreviewVisualConfig, INTERACTIVE_STATE_DIMMED_VEIL, INTERACTIVE_STATE_DISABLED_VEIL, INTERACTIVE_STATE_SURFACE_VAR, ITEM_SECTIONS, IconActionBar, type IconActionBarProps, type IconActionItem, type IconPickerLabels, IconStrip, type IconStripItem, type IconStripProps, InlineMarkdown, type InlineMarkdownProps, type InteractiveStateOptions, type InteractiveStatesTheme, type ItemChildRow, ItemDetails, type ItemDetailsContent, type ItemDetailsContentProps, type ItemDetailsProps, type ItemDetailsWords, type ItemKind, type ItemKinds, type ItemLastEdited, type ItemPatchContext, type ItemPropertyGroup, type ItemRecord, ItemRefListPicker, type ItemRefListPickerProps, type ItemRefOption, ItemRefPicker, type ItemRefPickerBaseProps, type ItemRefPickerLabels, type ItemRefPickerProps, type ItemRefSource, type ItemRefStatus, type ItemRefusal, type ItemRefusalWords, type ItemSaveMode, type ItemSection, type ItemView, Label, type LabelColor, type LabelProps, type LabelVariant, type ListFieldLabels, MarkdownEditor, type MarkdownEditorComponentProps, type MarkdownEditorProps, type MarkdownFieldLabels, type MarkdownGlossary, type MarkdownGlossaryDraft, type MarkdownGlossaryLabels, type MarkdownGlossaryTerm, type MaterialROIItem, MetricCard, type MetricCardColor, MetricCardDecoration, type MetricCardDecorationProps, type MetricCardProps, NEW_CHILD_ID_PREFIX, type NestedChecklistState, type NewsFeedItem, NewsFeedList, type NewsFeedListProps, type NonMaterialROIItem, type Notice, type NoticeAction, NoticeProvider, OptionList, type OptionListItem, type OptionListProps, OptionWithBlurb, type OptionWithBlurbProps, PAGE_SLUG_PATTERN, PREVIEW_LINE_DEFAULT_HEIGHT, PREVIEW_LINE_DEFAULT_OPACITY, PREVIEW_LINE_ROUNDED_RADIUS, PREVIEW_LINE_SQUARE_RADIUS, type PageActionOutcome, type PageCheckIssue, type PageDetailsFormWords, type PageDetailsLimits, type PageDetailsValue, PageHeader, type PageHeaderProps, PageItemActions, type PageItemActionsProps, type PageItemActionsWords, type PageItemDetailsOptions, type PageLayoutBlockType, PageLayoutEditor, type PageLayoutEditorLabels, type PageLayoutEditorProps, type PageLayoutItem, type PageLayoutSection, type PageLayoutSlot, type PageLayoutSlotTarget, type PageLayoutTemplate, PageList, type PageListItem, type PageListProps, type PageListWords, PageSection, type PageSectionProps, PageSubsection, type PageSubsectionProps, type PaletteColorKey, type PeriodStat, type PeriodStatColor, PeriodSummaryCard, type PeriodSummaryCardProps, PlatformIconStrip, type PlatformIconStripItem, type PlatformIconStripProps, PreviewCard, type PreviewCardMetrics, type PreviewCardProps, type PreviewCardVisualConfig, PreviewLine, type PreviewLineProps, PreviewNavSurface, type PreviewNavSurfaceMetrics, type PreviewNavSurfaceProps, type PreviewNavSurfaceVisualConfig, type ProfileStat, ProfileSummaryCard, type ProfileSummaryCardProps, type ProgressStatsColor, type ProgressStatsItem, ProgressStatsList, type ProgressStatsListProps, PromoInviteCard, type PromoInviteCardProps, PublicFooter, type PublicFooterLink, type PublicFooterLinkGroup, type PublicFooterProps, type PublicFooterSocialLink, PublicNav, type PublicNavItem, type PublicNavProps, QuickTransferCard, type QuickTransferCardProps, type QuickTransferContact, QuoteCard, type QuoteCardProps, RHFAssetPicker, type RHFAssetPickerProps, RHFAutocomplete, type RHFAutocompleteOption, type RHFAutocompleteProps, RHFCheckbox, type RHFCheckboxProps, RHFChoiceGroup, type RHFChoiceGroupOption, type RHFChoiceGroupProps, RHFCode, type RHFCodeProps, RHFColorSwatches, type RHFColorSwatchesOption, type RHFColorSwatchesProps, RHFCountrySelect, type RHFCountrySelectProps, RHFDatePicker, type RHFDatePickerProps, RHFDateTimePicker, type RHFDateTimePickerProps, RHFIconPicker, type RHFIconPickerProps, RHFItemRefListPicker, type RHFItemRefListPickerProps, RHFItemRefPicker, type RHFItemRefPickerProps, RHFMultiCheckbox, type RHFMultiCheckboxOption, type RHFMultiCheckboxProps, RHFMultiSelect, type RHFMultiSelectProps, RHFMultiSwitch, type RHFMultiSwitchOption, type RHFMultiSwitchProps, RHFNumberInput, type RHFNumberInputProps, RHFPhoneInput, type RHFPhoneInputProps, RHFRadioGroup, type RHFRadioGroupOption, type RHFRadioGroupProps, RHFRating, type RHFRatingProps, RHFSelect, type RHFSelectOption, type RHFSelectProps, RHFSlider, type RHFSliderProps, RHFSwitch, type RHFSwitchProps, RHFTextField, type RHFTextFieldProps, RHFTimePicker, type RHFTimePickerProps, RHFTimelineDate, type RHFTimelineDateProps, RHFUpload, RHFUploadAvatar, type RHFUploadAvatarProps, RHFUploadBox, type RHFUploadBoxProps, type RHFUploadProps, ROIComparisonCard, type ROIComparisonCardProps, type RelatedItem, type RelatedItemStat, RelatedItemsList, type RelatedItemsListProps, RichTooltip, type RichTooltipProps, SHORT_VIEWPORT_MAX_HEIGHT, SHOWCASE_TILE_MIN_HEIGHT, SHOWCASE_TILE_MIN_WIDTH, STAT_CARD_SPARKLINE_OPTIONS, ScenarioComparison, type ScenarioComparisonProps, type ScenarioOutcome, type ScenarioOutcomeDefinition, type ScenarioOutcomeFormat, type ScenarioVariable, type ScenarioVariableOption, type ScenarioVariableType, SectionCaption, type SectionCaptionProps, SectionContainer, type SectionContainerProps, SectionPendingLoader, type SectionPendingLoaderProps, SectionTitle, type SectionTitleProps, SelectableCard, type SelectableCardProps, SelectableLabel, type SelectableLabelProps, type SetCookieOptions, SettingsButton, type SettingsButtonProps, SettingsDrawer, type SettingsDrawerProps, type ShowcaseRowOrientation, ShowcaseTile, type ShowcaseTileProps, SideNavPreview, type SideNavPreviewMetrics, type SideNavPreviewProps, type SideNavPreviewVisualConfig, SortableTableHead, type SortableTableHeadProps, SplitButtonMenu, type SplitButtonMenuItem, type SplitButtonMenuProps, StatCard, type StatCardColor, type StatCardItem, type StatCardProps, StatCardRow, type StatCardRowProps, StateGroup, type StateGroupMemberState, type StateGroupProps, StateSlot, type StateSlotProps, type StatusColorKey, StatusLabel, type StatusLabelProps, type StatusLabelStatus, type StorageAdapter, TOGGLE_ICON_SIZE, TOGGLE_MIN_TOUCH_TARGET, type TableHeadCellProps, TableNoData, type TableNoDataProps, TablePager, type TablePagerProps, TableRowFiller, type TableRowFillerProps, TableRowsSkeleton, type TableRowsSkeletonProps, TableSelectedAction, type TableSelectedActionProps, type TaskKind, type TaskPatch, type TaskRecord, type TechIconItem, TechIconStrip, type TechIconStripProps, TimelineBoard, type TimelineBoardAddKind, type TimelineBoardColor, type TimelineBoardDate, type TimelineBoardDescriptionHelpers, type TimelineBoardEdit, type TimelineBoardFormItem, type TimelineBoardId, type TimelineBoardItemDetails, type TimelineBoardLane, type TimelineBoardListExtraColumn, type TimelineBoardListServer, type TimelineBoardLook, type TimelineBoardMove, type TimelineBoardMoveTarget, type TimelineBoardMoveTargetPhase, type TimelineBoardMoveWords, type TimelineBoardMovedInfo, type TimelineBoardPanelTarget, type TimelineBoardPhase, type TimelineBoardPhaseFields, type TimelineBoardPhaseMenuItem, type TimelineBoardPhasePaging, type TimelineBoardProps, type TimelineBoardReorderContext, type TimelineBoardResult, type TimelineBoardRow, type TimelineBoardRowMarker, type TimelineBoardSide, type TimelineBoardSource, type TimelineBoardStepsWords, type TimelineBoardStickyHeaderOffset, type TimelineBoardSubItem, type TimelineBoardSubItemChildren, type TimelineBoardSubItemMenuItem, type TimelineBoardSubItemView, type TimelineBoardTimelineWords, type TimelineBoardVersion, type TimelineBoardView, type TimelineBoardWords, TimelineDateInput, type TimelineDateInputProps, type TimelineDateLabels, type TimelineDatePoint, type TimelineDatePrecision, type TimelineDateRangeEnd, type TimelineDateValue, TitledBlock, type TitledBlockProps, type TitledBlockSize, ToggleCard, type ToggleCardProps, ToggleIconButton, type ToggleIconButtonProps, TwoColumnShowcaseRow, type TwoColumnShowcaseRowProps, type TwoColumnShowcaseRowText, type UndoableAction, type UndoableResult, type UndoableWords, type UseAssetSourceOptions, type UseAssetSourceResult, type UseLocalStorageReturn, type UseNoticeResult, type UseTableStateProps, type UseTableStateReturn, type UseUndoableActionOptions, type UseUndoableActionResult, WhereUsedList, type WhereUsedListLabels, type WhereUsedListProps, type WhereUsedUsage, applyGiselleSettingsAttributes, assertKindsLabelled, auditLogDateRange, belowWidthQuery, channelAlpha, childEventsFromItems, childKindsOf, createIconRegistrar, createInteractiveStates, dimmedVeilSx, disabledVeilSx, emptyRows, fieldConfigsToDynamicFields, filterRows, flatBoardSource, formatTimelineDate, getComparator, getCookieValue, getGiselleSettingsCss, getGiselleSettingsScript, giselleTheme, giselleThemeOptions, hexToChannel, interactiveStateSx, isDeepEqual, isTimelineDate, matchesFilter, minWidthQuery, missingKindLabels, pageItemDetailsProps, paginateGroups, parseTimelineDate, pxToRem, remToPx, resolveInteractiveStates, resolveMaturityColor, resolveMaturityLabel, rowInPage, setCookieValue, shortDesktopQuery, slugProblem, solidSurfaceSx, solidTintColour, stateVeilColour, stateVeilSx, storeTimelineDate, timelineDateProblem, toContentValues, toGiselleAttributeValue, toItemView, toRecordView, useAssetSource, useDetailsDrawer, useDetailsDrawerMenuItems, useDynamicFormDefaults, useGiselleDefaultMode, useGiselleSettings, useLocalStorage, useNestedChecklist, useNotice, useStateGroupMember, useTableState, useUndoableAction, validateFilterCondition, withColumnFilter, withInteractiveStates };
