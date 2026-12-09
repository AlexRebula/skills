import * as react from 'react';
import { ReactNode } from 'react';
import { CssVarsThemeOptions, CssVarsTheme, Palette, Shadows, ThemeVars, Theme, CSSObject, SxProps } from '@mui/material/styles';
import { BoxProps } from '@mui/material/Box';
import { DrawerProps } from '@mui/material/Drawer';
import { IconButtonProps } from '@mui/material/IconButton';

interface GiselleThemeProviderProps {
    /** Child components that will receive the Giselle theme. */
    children: ReactNode;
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
declare function GiselleThemeProvider({ children, themeOverrides, theme, defaultMode, modeStorageKey, colorSchemeStorageKey, }: GiselleThemeProviderProps): react.JSX.Element;

type GiselleDefaultMode = NonNullable<GiselleThemeProviderProps['defaultMode']>;
/**
 * The light/dark mode the visitor gets until they choose one: the surrounding `GiselleThemeProvider`'s
 * `defaultMode` (`'system'` outside one). A settings drawer compares the current mode against it to tell whether the
 * mode was changed.
 */
declare function useGiselleDefaultMode(): GiselleDefaultMode;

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
    children: ReactNode;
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
declare function StateGroup({ current, active, children }: StateGroupProps): react.JSX.Element;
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
declare const StateSlot: react.ForwardRefExoticComponent<Omit<StateSlotProps, "ref"> & react.RefAttributes<HTMLDivElement>>;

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
    children?: ReactNode;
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
declare const SettingsDrawer: react.ForwardRefExoticComponent<SettingsDrawerProps & react.RefAttributes<HTMLDivElement>>;

/** Props for `SettingsButton`: an `IconButton` whose content, name and click are wired to the settings drawer. */
type SettingsButtonProps = Omit<IconButtonProps, 'children' | 'ref'>;

/**
 * The gear an app puts in its header: opens and closes the settings drawer, with a dot (and a matching name) while
 * the settings or the mode differ from their defaults. Render it inside the same `GiselleSettingsProvider` as the
 * drawer.
 */
declare const SettingsButton: react.ForwardRefExoticComponent<SettingsButtonProps & react.RefAttributes<HTMLButtonElement>>;

/** Props for `FullscreenButton`: an `IconButton` whose own content and pressed state are managed. */
type FullscreenButtonProps = Omit<IconButtonProps, 'children' | 'ref'>;

/**
 * Enters and leaves fullscreen for the page, in the settings drawer's header. A toggle: its name, tooltip and
 * `aria-pressed` say which way it goes, and it follows the browser when fullscreen is left some other way (Esc).
 * Renders nothing where the browser has no Fullscreen API.
 */
declare const FullscreenButton: react.ForwardRefExoticComponent<FullscreenButtonProps & react.RefAttributes<HTMLButtonElement>>;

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
    icon: ReactNode;
    label: string;
}
/**
 * An icon option. `label` is required — the icon is `aria-hidden`, so `label`
 * is the option's only accessible name, whether or not it's also shown as text.
 */
interface OptionListIconItem {
    id: string;
    kind: 'icon';
    icon: ReactNode;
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
declare const ColorPresetOptions: react.ForwardRefExoticComponent<ColorPresetOptionsProps & react.RefAttributes<HTMLDivElement>>;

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
declare function GiselleSettingsProvider<TState extends BaseSettingsState>({ children, defaultSettings, initialState, storageKey, storage, }: GiselleSettingsProviderProps<TState>): react.JSX.Element;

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
declare function GiselleThemeAndSettingsProvider<TState extends BaseSettingsState>({ children, defaultSettings, initialState, storageKey, storage, themeOverrides, theme, defaultMode, getMode, }: GiselleThemeAndSettingsProviderProps<TState>): react.JSX.Element;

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
declare function GiselleSettingsCssBridge({ config, }: GiselleSettingsCssBridgeProps): react.JSX.Element;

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
declare function GiselleSettingsScript(options: GiselleSettingsScriptOptions): react.JSX.Element;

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

export { type BaseSettingsState, ColorPresetOptions, type ColorPresetOptionsProps, FullscreenButton, type FullscreenButtonProps, GISELLE_BODY_FONT_VAR, GISELLE_COLOR_PRESETS, GISELLE_DEFAULT_SETTINGS, GISELLE_FONT_OPTIONS, GISELLE_FONT_SIZE_RANGE, GISELLE_SETTINGS_ATTRIBUTES, GISELLE_SETTINGS_CONFIG, GISELLE_SETTINGS_STORAGE_KEY, GISELLE_STANDARD_SETTINGS_VERSION, type GiselleColorPreset, type GiselleFontOption, type GiselleInteractiveStates, type GiselleInteractiveStatesOverrides, type GiselleSettingsConfig, type GiselleSettingsContextValue, GiselleSettingsCssBridge, type GiselleSettingsCssBridgeProps, GiselleSettingsProvider, type GiselleSettingsProviderProps, GiselleSettingsScript, type GiselleSettingsScriptOptions, type GiselleStandardSettings, GiselleThemeAndSettingsProvider, type GiselleThemeAndSettingsProviderProps, type GiselleThemeExtension, GiselleThemeProvider, type GiselleThemeProviderProps, INTERACTIVE_STATE_DIMMED_VEIL, INTERACTIVE_STATE_DISABLED_VEIL, INTERACTIVE_STATE_SURFACE_VAR, type InteractiveStateOptions, type InteractiveStatesTheme, SettingsButton, type SettingsButtonProps, SettingsDrawer, type SettingsDrawerProps, StateGroup, type StateGroupMemberState, type StateGroupProps, StateSlot, type StateSlotProps, type StorageAdapter, applyGiselleSettingsAttributes, createInteractiveStates, dimmedVeilSx, disabledVeilSx, getGiselleSettingsCss, getGiselleSettingsScript, interactiveStateSx, resolveInteractiveStates, solidSurfaceSx, solidTintColour, stateVeilColour, stateVeilSx, toGiselleAttributeValue, useGiselleDefaultMode, useGiselleSettings, useStateGroupMember, withInteractiveStates };
