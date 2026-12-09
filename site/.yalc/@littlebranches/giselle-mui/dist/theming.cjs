'use client';
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/theming-index.ts
var theming_index_exports = {};
__export(theming_index_exports, {
  ColorPresetOptions: () => ColorPresetOptions,
  FullscreenButton: () => FullscreenButton,
  GISELLE_BODY_FONT_VAR: () => GISELLE_BODY_FONT_VAR,
  GISELLE_COLOR_PRESETS: () => GISELLE_COLOR_PRESETS,
  GISELLE_DEFAULT_SETTINGS: () => GISELLE_DEFAULT_SETTINGS,
  GISELLE_FONT_OPTIONS: () => GISELLE_FONT_OPTIONS,
  GISELLE_FONT_SIZE_RANGE: () => GISELLE_FONT_SIZE_RANGE,
  GISELLE_SETTINGS_ATTRIBUTES: () => GISELLE_SETTINGS_ATTRIBUTES,
  GISELLE_SETTINGS_CONFIG: () => GISELLE_SETTINGS_CONFIG,
  GISELLE_SETTINGS_STORAGE_KEY: () => GISELLE_SETTINGS_STORAGE_KEY,
  GISELLE_STANDARD_SETTINGS_VERSION: () => GISELLE_STANDARD_SETTINGS_VERSION,
  GiselleSettingsCssBridge: () => GiselleSettingsCssBridge,
  GiselleSettingsProvider: () => GiselleSettingsProvider,
  GiselleSettingsScript: () => GiselleSettingsScript,
  GiselleThemeAndSettingsProvider: () => GiselleThemeAndSettingsProvider,
  GiselleThemeProvider: () => GiselleThemeProvider,
  INTERACTIVE_STATE_DIMMED_VEIL: () => INTERACTIVE_STATE_DIMMED_VEIL,
  INTERACTIVE_STATE_DISABLED_VEIL: () => INTERACTIVE_STATE_DISABLED_VEIL,
  INTERACTIVE_STATE_SURFACE_VAR: () => INTERACTIVE_STATE_SURFACE_VAR,
  SettingsButton: () => SettingsButton,
  SettingsDrawer: () => SettingsDrawer,
  StateGroup: () => StateGroup,
  StateSlot: () => StateSlot,
  applyGiselleSettingsAttributes: () => applyGiselleSettingsAttributes,
  createInteractiveStates: () => createInteractiveStates,
  dimmedVeilSx: () => dimmedVeilSx,
  disabledVeilSx: () => disabledVeilSx,
  getGiselleSettingsCss: () => getGiselleSettingsCss,
  getGiselleSettingsScript: () => getGiselleSettingsScript,
  interactiveStateSx: () => interactiveStateSx,
  resolveInteractiveStates: () => resolveInteractiveStates,
  solidSurfaceSx: () => solidSurfaceSx,
  solidTintColour: () => solidTintColour,
  stateVeilColour: () => stateVeilColour,
  stateVeilSx: () => stateVeilSx,
  toGiselleAttributeValue: () => toGiselleAttributeValue,
  useGiselleDefaultMode: () => useGiselleDefaultMode,
  useGiselleSettings: () => useGiselleSettings,
  useStateGroupMember: () => useStateGroupMember,
  withInteractiveStates: () => withInteractiveStates
});
module.exports = __toCommonJS(theming_index_exports);

// src/components/theming/theme-provider/giselle/giselle.tsx
var import_react4 = require("react");
var import_CssBaseline = __toESM(require("@mui/material/CssBaseline"), 1);
var import_GlobalStyles = __toESM(require("@mui/material/GlobalStyles"), 1);
var import_styles5 = require("@mui/material/styles");

// src/components/theming/theme-provider/giselle/theme-preset.ts
var import_styles4 = require("@mui/material/styles");

// src/components/theming/theme-provider/giselle/theme-preset.const.ts
var GISELLE_PRIMARY_MAIN = "#2E7D32";
var GISELLE_PRIMARY_DARK_MAIN = "#76C442";
var GISELLE_SECONDARY_MAIN = "#F5A623";

// src/components/theming/theme-provider/giselle/overrides/chip/chip.tsx
var import_Chip = require("@mui/material/Chip");

// src/components/theming/theme-provider/giselle/tokens/palette.ts
var import_styles = require("@mui/material/styles");

// src/utils/theme/theme-utils/theme-utils.ts
function channelAlpha(channel, alpha3) {
  return `rgba(${channel} / ${alpha3})`;
}
function hexToChannel(hex) {
  const clean = hex.startsWith("#") ? hex.slice(1) : hex;
  if (clean.length !== 6) {
    throw new Error(`hexToChannel: expected a 6-digit hex value, got "${hex}"`);
  }
  const r = Number.parseInt(clean.slice(0, 2), 16);
  const g = Number.parseInt(clean.slice(2, 4), 16);
  const b = Number.parseInt(clean.slice(4, 6), 16);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) {
    throw new Error(`hexToChannel: invalid hex value "${hex}"`);
  }
  return `${r} ${g} ${b}`;
}

// src/components/theming/theme-provider/giselle/tokens/palette.ts
var BLACK = "#000000";
var WHITE = "#FFFFFF";
function withChannels(colors) {
  const channels = Object.entries(colors).map(([key, hex]) => [`${key}Channel`, hexToChannel(hex)]);
  return { ...colors, ...Object.fromEntries(channels) };
}
function shadesOf(main) {
  return withChannels({
    lighter: (0, import_styles.rgbToHex)((0, import_styles.lighten)(main, 0.8)),
    light: (0, import_styles.rgbToHex)((0, import_styles.lighten)(main, 0.3)),
    main,
    dark: (0, import_styles.rgbToHex)((0, import_styles.darken)(main, 0.25)),
    darker: (0, import_styles.rgbToHex)((0, import_styles.darken)(main, 0.5)),
    contrastText: (0, import_styles.getContrastRatio)(main, WHITE) >= 3 ? WHITE : BLACK
  });
}
var primary = shadesOf(GISELLE_PRIMARY_MAIN);
var secondary = shadesOf(GISELLE_SECONDARY_MAIN);
var info = shadesOf("#04B2D6");
var success = shadesOf("#24BF5D");
var warning = shadesOf("#FCA608");
var error = shadesOf("#FA5833");
var common = withChannels({ black: BLACK, white: WHITE });
var grey = withChannels({
  50: "#FBFCFD",
  100: "#F8F9FA",
  200: "#F3F5F7",
  300: "#DDE2E7",
  400: "#C2CBD3",
  500: "#8F9CA9",
  600: "#61707E",
  700: "#434D59",
  800: "#1D262F",
  900: "#151B22"
});
var text = {
  light: withChannels({
    primary: grey[800],
    secondary: "#384049",
    value: "#5B6976",
    disabled: grey[500]
  }),
  dark: withChannels({
    primary: common.white,
    secondary: "#AEB8C2",
    value: "#9AA6B2",
    disabled: grey[500]
  })
};
var background = {
  light: withChannels({ paper: common.white, default: common.white, neutral: grey[200] }),
  dark: withChannels({ paper: grey[800], default: grey[900], neutral: "#29323C" })
};
var divider = channelAlpha(grey["500Channel"], 0.22);
var extendPalette = {
  shared: {
    inputOutlined: channelAlpha(grey["500Channel"], 0.6),
    inputUnderline: channelAlpha(grey["500Channel"], 1),
    paperOutlined: channelAlpha(grey["500Channel"], 0.24),
    buttonOutlined: channelAlpha(grey["500Channel"], 0.48)
  }
};
var colorKeys = {
  palette: ["primary", "secondary", "info", "success", "warning", "error"],
  common: ["black", "white"]
};

// src/components/theming/theme-provider/giselle/tokens/shadows.ts
var import_styles2 = require("@mui/material/styles");
var ELEVATIONS = [1, 4, 8, 12, 16, 20, 24];
function themeVariable(cssVarPrefix, name) {
  return cssVarPrefix ? `--${cssVarPrefix}-${name}` : `--${name}`;
}
function primaryShadowVariable(cssVarPrefix) {
  return themeVariable(cssVarPrefix, "customShadows-primary");
}
function elevationShadowVariable(cssVarPrefix, level) {
  return themeVariable(cssVarPrefix, `customShadows-${level}`);
}
function colourGlow(colorChannel) {
  return `0 8px 18px -2px ${channelAlpha(colorChannel, 0.26)}`;
}
function themeColourGlow(key, fallback) {
  return colourGlow(`var(--mui-palette-${key}-mainChannel, ${fallback})`);
}
function tintedMuiShadows(colorChannel) {
  return (0, import_styles2.createTheme)().shadows.map(
    (shadow) => shadow.replace(
      /rgba\(0,0,0,([\d.]+)\)/g,
      (_match, alpha3) => channelAlpha(colorChannel, Number(alpha3))
    )
  );
}
function customShadowsFor(colorChannel, strength) {
  const tint = channelAlpha(colorChannel, strength);
  const elevations = ELEVATIONS.map((level) => {
    const drawIn = Math.floor(level / 3);
    return [`z${level}`, `0 ${level}px ${level * 2}px${drawIn ? ` -${drawIn}px` : ""} ${tint}`];
  });
  return {
    ...Object.fromEntries(elevations),
    card: `0 0 2px ${channelAlpha(colorChannel, strength + 0.04)}, 0 10px 24px -4px ${tint}`,
    dropdown: `0 2px 6px ${tint}, 0 12px 28px -8px ${tint}`,
    dialog: `0 16px 48px -8px ${channelAlpha(common.blackChannel, 0.32)}`,
    primary: themeColourGlow("primary", primary.mainChannel),
    secondary: themeColourGlow("secondary", secondary.mainChannel),
    info: themeColourGlow("info", info.mainChannel),
    success: themeColourGlow("success", success.mainChannel),
    warning: themeColourGlow("warning", warning.mainChannel),
    error: themeColourGlow("error", error.mainChannel)
  };
}
var shadows = {
  light: tintedMuiShadows(grey["500Channel"]),
  dark: tintedMuiShadows(common.blackChannel)
};
var customShadows = {
  light: customShadowsFor(grey["500Channel"], 0.16),
  dark: customShadowsFor(common.blackChannel, 0.32)
};

// src/utils/theme/readable-shade/readable-shade.ts
var READABLE_SHADE_FALLBACK_PERCENT = 65;
function readableShadeColour(color, cssVarPrefix, fallbacks) {
  const shade = (name) => themeVariable(cssVarPrefix, `palette-${color}-${name}`);
  const mixed = (colour, towards) => `color-mix(in srgb, ${colour} ${READABLE_SHADE_FALLBACK_PERCENT}%, ${towards})`;
  return `light-dark(var(${shade("darker")}, ${mixed(fallbacks.dark, "black")}), var(${shade("lighter")}, ${mixed(fallbacks.light, "white")}))`;
}

// src/components/theming/theme-provider/giselle/overrides/chip/chip.tsx
var readableColour = (theme, key) => readableShadeColour(key, theme.cssVarPrefix ?? "", theme.vars.palette[key]);
var softStyle = (theme, key) => {
  const palette = colorKeys.palette.includes(key);
  const color = palette ? readableColour(theme, key) : null;
  const readable = color ? { color, ...theme.applyStyles("dark", { color }) } : {};
  return {
    ...theme.mixins.softStyles(theme, key),
    ...readable,
    [`&.${import_Chip.chipClasses.clickable}`]: {
      ...theme.mixins.softStyles(theme, key, { hover: true }),
      ...readable
    }
  };
};
var chip = {
  MuiChip: {
    styleOverrides: {
      root: ({ theme }) => ({
        variants: [
          { props: { size: "small" }, style: { borderRadius: theme.shape.borderRadius } },
          {
            props: { size: "medium" },
            style: { borderRadius: Number(theme.shape.borderRadius) * 1.25 }
          },
          {
            props: ({ variant, color }) => variant === "outlined" && (!color || color === "default"),
            style: { borderColor: channelAlpha(theme.vars.palette.grey["500Channel"], 0.3) }
          },
          ...colorKeys.palette.map((key) => ({
            props: ({ variant, color }) => variant === "outlined" && color === key,
            style: { color: readableColour(theme, key), borderColor: theme.vars.palette[key].main }
          })),
          ...["default", "black", "white", ...colorKeys.palette].map((key) => ({
            props: ({ variant, color = "default" }) => variant === "soft" && color === key,
            style: softStyle(theme, key === "default" ? "inherit" : key)
          }))
        ]
      }),
      label: ({ theme }) => ({ fontWeight: theme.typography.fontWeightMedium })
    }
  }
};

// src/components/theming/theme-provider/giselle/overrides/alert/alert.tsx
var alert = {
  MuiAlertTitle: {
    styleOverrides: {
      root: ({ theme }) => ({
        fontWeight: theme.typography.fontWeightSemiBold,
        marginBottom: theme.spacing(0.5)
      })
    }
  }
};

// src/components/theming/theme-provider/giselle/overrides/badge/badge.tsx
var isVariant = (...names) => ({ variant }) => names.includes(variant ?? "");
var badge = {
  MuiBadge: {
    styleOverrides: {
      badge: ({ theme }) => {
        const { success: success2, error: error2, warning: warning2, text: text2 } = theme.vars.palette;
        return {
          variants: [
            {
              props: isVariant("online", "busy", "away", "offline"),
              style: { minWidth: 12, width: 12, height: 12, padding: 0, borderRadius: "50%" }
            },
            { props: isVariant("online"), style: { backgroundColor: success2.main } },
            { props: isVariant("busy"), style: { backgroundColor: error2.main } },
            { props: isVariant("away"), style: { backgroundColor: warning2.main } },
            { props: isVariant("offline"), style: { backgroundColor: text2.disabled } },
            { props: isVariant("invisible"), style: { display: "none" } }
          ]
        };
      }
    }
  }
};

// src/components/theming/theme-provider/giselle/overrides/form/form.tsx
var import_InputLabel = require("@mui/material/InputLabel");

// src/components/theming/theme-provider/giselle/overrides/text-field/text-field.tsx
var import_InputBase = require("@mui/material/InputBase");
var import_FilledInput = require("@mui/material/FilledInput");
var import_OutlinedInput = require("@mui/material/OutlinedInput");
var import_InputAdornment = require("@mui/material/InputAdornment");

// src/components/theming/theme-provider/giselle/overrides/form/form-label.styles.ts
var labelTypography = (theme) => ({
  // a stock MUI theme (no Giselle provider) has no `fieldLabel`: it falls back to what the variant is
  fontSize: theme.typography.fieldLabel?.fontSize ?? theme.typography.body2.fontSize,
  fontWeight: theme.typography.fieldLabel?.fontWeight ?? theme.typography.fontWeightSemiBold
});
var shrunkInputLabelTypography = (theme) => ({
  fontSize: theme.typography.body1.fontSize,
  fontWeight: theme.typography.fontWeightSemiBold
});
var shrunkInputLabelNotch = (theme) => {
  const { fontSize, fontWeight } = shrunkInputLabelTypography(theme);
  return { fontSize, "& legend": { fontWeight } };
};

// src/components/theming/theme-provider/giselle/overrides/text-field/text-field.tsx
function getInputTypography(theme) {
  return {
    fontSize: theme.typography.body2.fontSize,
    [theme.breakpoints.down("sm")]: { fontSize: theme.typography.body1.fontSize }
  };
}
var textField = {
  MuiInputBase: {
    styleOverrides: {
      root: ({ theme }) => ({
        ...getInputTypography(theme),
        [`&.${import_InputBase.inputBaseClasses.disabled} .${import_InputAdornment.inputAdornmentClasses.root} *`]: {
          color: theme.vars.palette.action.disabled
        }
      })
    }
  },
  MuiOutlinedInput: {
    styleOverrides: {
      root: ({ theme }) => ({
        [`&.${import_OutlinedInput.outlinedInputClasses.focused}:not(.${import_OutlinedInput.outlinedInputClasses.error}) .${import_OutlinedInput.outlinedInputClasses.notchedOutline}`]: { borderColor: theme.vars.palette.text.primary },
        [`&.${import_OutlinedInput.outlinedInputClasses.disabled} .${import_OutlinedInput.outlinedInputClasses.notchedOutline}`]: {
          borderColor: theme.vars.palette.action.disabledBackground
        }
      }),
      notchedOutline: ({ theme }) => ({
        borderColor: theme.vars.palette.shared.inputOutlined,
        ...shrunkInputLabelNotch(theme)
      })
    }
  },
  MuiFilledInput: {
    defaultProps: { disableUnderline: true },
    styleOverrides: {
      root: ({ theme }) => {
        const { action, error: error2 } = theme.vars.palette;
        return {
          // Stock only rounds the top corners, which assumes the underline removed above.
          borderRadius: theme.shape.borderRadius,
          backgroundColor: action.hover,
          [`&:hover, &.${import_FilledInput.filledInputClasses.focused}`]: { backgroundColor: action.selected },
          [`&.${import_FilledInput.filledInputClasses.error}, &.${import_FilledInput.filledInputClasses.error}:hover`]: {
            backgroundColor: channelAlpha(error2.mainChannel, 0.12)
          },
          [`&.${import_FilledInput.filledInputClasses.disabled}`]: { backgroundColor: action.disabledBackground }
        };
      }
    }
  }
};

// src/components/theming/theme-provider/giselle/overrides/form/form.tsx
var form = {
  // A legend or a standalone label (not the floating label of an input, which has its own look above) is the one label style.
  // Error, focus and disabled keep their own colours.
  MuiFormLabel: {
    styleOverrides: {
      root: ({ theme }) => {
        return {
          [`&:not(.${import_InputLabel.inputLabelClasses.root})`]: labelTypography(theme),
          [`&:not(.${import_InputLabel.inputLabelClasses.root}):not(.Mui-error):not(.Mui-focused):not(.Mui-disabled)`]: {
            color: theme.vars.palette.text.primary
          }
        };
      }
    }
  },
  MuiInputLabel: {
    styleOverrides: {
      root: ({ theme }) => ({
        // Before it shrinks, the label sits over the input and reads like a placeholder.
        [`&:not(.${import_InputLabel.inputLabelClasses.shrink})`]: {
          ...getInputTypography(theme),
          color: theme.vars.palette.text.disabled
        },
        [`&.${import_InputLabel.inputLabelClasses.shrink}`]: shrunkInputLabelTypography(theme)
      })
    }
  },
  MuiFormControlLabel: {
    styleOverrides: {
      label: ({ theme }) => ({ fontSize: theme.typography.body2.fontSize })
    }
  },
  MuiFormHelperText: { defaultProps: { component: "div" } }
};

// src/components/theming/theme-provider/giselle/overrides/menu/menu.tsx
var menu = {
  MuiMenuItem: {
    styleOverrides: { root: ({ theme }) => theme.mixins.menuRow(theme) }
  }
};

// src/components/theming/theme-provider/giselle/overrides/radio/radio.tsx
var radio = {
  MuiRadio: {
    defaultProps: { size: "small" }
  }
};

// src/components/theming/theme-provider/giselle/overrides/table/table.tsx
var import_TableRow = require("@mui/material/TableRow");
var import_TableCell = require("@mui/material/TableCell");

// src/components/theming/interactive-states/interactive-states.ts
var import_styles3 = require("@mui/material/styles");

// src/components/theming/interactive-states/interactive-states.const.ts
var INTERACTIVE_STATE_DIMMED_VEIL = 0.28;
var INTERACTIVE_STATE_DISABLED_VEIL = 0.52;
var INTERACTIVE_STATE_SURFACE_VAR = "--giselle-state-surface";
var INTERACTIVE_STATE_CURRENT_LIFT_PX = 2;
var INTERACTIVE_STATE_SELECTED_TINT = 0.12;
var INTERACTIVE_STATE_FOCUS_RING_WIDTH_PX = 2;
var INTERACTIVE_STATE_FOCUS_RING_OFFSET_PX = 2;
var INTERACTIVE_STATE_TRANSITION_MS = 180;
var INTERACTIVE_STATE_TRANSITION_PROPERTIES = [
  "background-color",
  "box-shadow",
  "color",
  "transform"
];
var REDUCED_MOTION_QUERY = "@media (prefers-reduced-motion: reduce)";

// src/components/theming/interactive-states/interactive-states.ts
var TOKEN_FIELDS = {
  hover: ["backgroundColor"],
  pressed: ["backgroundColor"],
  selected: ["backgroundColor", "color"],
  current: ["boxShadow", "hoverBoxShadow", "lift", "darkBackgroundColor"],
  card: ["hoverBoxShadow"],
  dimmed: ["veil"],
  disabled: ["veil", "cursor"],
  focusRing: ["outline", "outlineOffset"]
};
var TOKEN_KEYS = Object.keys(TOKEN_FIELDS);
function selectedContentVariable(primary2, cssVarPrefix) {
  const shade = (name) => themeVariable(cssVarPrefix, `palette-primary-${name}`);
  return `light-dark(var(${shade("darker")}, ${primary2.dark}), var(${shade("lighter")}, ${primary2.light}))`;
}
function selectedContentShade({ mode, primary: primary2 }) {
  const { lighter, darker } = primary2;
  return mode === "dark" ? lighter ?? primary2.light : darker ?? primary2.dark;
}
function cssVariableColours(vars, cssVarPrefix = "") {
  const { palette } = vars;
  return {
    hover: palette.action.hover,
    pressed: `rgba(${palette.action.activeChannel} / calc(2 * ${palette.action.hoverOpacity}))`,
    selected: channelAlpha(palette.primary.mainChannel, palette.action.selectedOpacity),
    selectedContent: selectedContentVariable(palette.primary, cssVarPrefix),
    primary: palette.primary.main,
    paper: palette.background.paper,
    shadow: (level) => `var(${elevationShadowVariable(cssVarPrefix, `z${level}`)})`
  };
}
function paletteColours({ palette, shadows: shadows2 }) {
  return {
    hover: palette.action.hover,
    pressed: (0, import_styles3.alpha)(palette.action.active, 2 * palette.action.hoverOpacity),
    selected: (0, import_styles3.alpha)(palette.primary.main, palette.action.selectedOpacity),
    selectedContent: selectedContentShade(palette),
    primary: palette.primary.main,
    paper: palette.background.paper,
    shadow: (level) => shadows2?.[level] ?? "none"
  };
}
function createInteractiveStates(theme) {
  const colours = theme.vars ? cssVariableColours(theme.vars, theme.cssVarPrefix) : paletteColours(theme);
  return {
    hover: { backgroundColor: colours.hover },
    pressed: { backgroundColor: colours.pressed },
    selected: { backgroundColor: colours.selected, color: colours.selectedContent },
    current: {
      boxShadow: colours.shadow(12),
      hoverBoxShadow: colours.shadow(20),
      lift: INTERACTIVE_STATE_CURRENT_LIFT_PX,
      darkBackgroundColor: colours.paper
    },
    card: { hoverBoxShadow: colours.shadow(8) },
    dimmed: { veil: INTERACTIVE_STATE_DIMMED_VEIL },
    disabled: { veil: INTERACTIVE_STATE_DISABLED_VEIL, cursor: "not-allowed" },
    focusRing: {
      outline: `${INTERACTIVE_STATE_FOCUS_RING_WIDTH_PX}px solid ${colours.primary}`,
      outlineOffset: INTERACTIVE_STATE_FOCUS_RING_OFFSET_PX
    }
  };
}
function ownStates(theme) {
  return theme.giselle?.states;
}
function isComplete(states) {
  return !!states && TOKEN_KEYS.every((key) => {
    const token = states[key];
    return !!token && TOKEN_FIELDS[key].every((field) => token[field] !== void 0);
  });
}
var resolved = /* @__PURE__ */ new WeakMap();
function resolveInteractiveStates(theme) {
  const own = ownStates(theme);
  if (isComplete(own)) return own;
  const cached = resolved.get(theme);
  if (cached) return cached;
  const defaults = createInteractiveStates(theme);
  const overrides = own ?? {};
  const states = Object.fromEntries(
    TOKEN_KEYS.map((key) => [key, { ...defaults[key], ...overrides[key] }])
  );
  resolved.set(theme, states);
  return states;
}
function withInteractiveStates(theme) {
  const giselle = theme.giselle;
  return { ...theme, giselle: { ...giselle, states: resolveInteractiveStates(theme) } };
}

// src/components/theming/interactive-states/interactive-states.styles.ts
var solidColourLayer = (colour) => `linear-gradient(${colour}, ${colour})`;
var percent = (strength) => `${Math.round(strength * 1e3) / 10}%`;
function stateVeilColour(theme, strength) {
  const paper2 = theme.vars?.palette.background.paper ?? theme.palette.background.paper;
  return `color-mix(in srgb, var(${INTERACTIVE_STATE_SURFACE_VAR}, ${paper2}) ${percent(strength)}, transparent)`;
}
function stateVeilSx(theme, strength) {
  return {
    content: '""',
    position: "absolute",
    inset: 0,
    borderRadius: "inherit",
    pointerEvents: "none",
    backgroundColor: stateVeilColour(theme, strength),
    transition: theme.transitions.create("background-color", {
      duration: INTERACTIVE_STATE_TRANSITION_MS
    }),
    [REDUCED_MOTION_QUERY]: { transition: "none" }
  };
}
function solidTintColour(theme, tint, strength) {
  const page = theme.vars?.palette.background.default ?? theme.palette.background.default;
  return `color-mix(in srgb, ${tint} ${percent(strength)}, ${page})`;
}
function dimmedVeilSx(theme) {
  return {
    position: "relative",
    "&::after": stateVeilSx(theme, resolveInteractiveStates(theme).dimmed.veil)
  };
}
function disabledVeilSx(theme) {
  return {
    position: "relative",
    "&::after": stateVeilSx(theme, resolveInteractiveStates(theme).disabled.veil)
  };
}
function solidSurfaceSx(colour) {
  return { backgroundColor: colour, [INTERACTIVE_STATE_SURFACE_VAR]: colour };
}
var VEIL_LIFTED = { "&::after": { backgroundColor: "transparent" } };
function interactiveStateSx({
  selected = false,
  current = false,
  dimmed = false,
  disabled: disabled2 = false
} = {}) {
  return (theme) => {
    const states = resolveInteractiveStates(theme);
    const tint = selected ? [solidColourLayer(states.selected.backgroundColor)] : [];
    const backgroundLayers = (...washes) => [...washes.map(solidColourLayer), ...tint].join(", ");
    const base = {
      transition: theme.transitions.create(INTERACTIVE_STATE_TRANSITION_PROPERTIES, {
        duration: INTERACTIVE_STATE_TRANSITION_MS
      }),
      [REDUCED_MOTION_QUERY]: { transition: "none" },
      "&:focus-visible": { ...states.focusRing },
      ...selected && { color: states.selected.color, backgroundImage: backgroundLayers() }
    };
    if (disabled2) {
      return { ...base, cursor: states.disabled.cursor, ...disabledVeilSx(theme) };
    }
    const isDimmed = dimmed && !current;
    return {
      ...base,
      ...isDimmed && {
        ...dimmedVeilSx(theme),
        "&:focus-visible": { ...states.focusRing, ...VEIL_LIFTED }
      },
      ...current && {
        boxShadow: states.current.boxShadow,
        transform: `translateY(-${states.current.lift}px)`,
        ...theme.applyStyles("dark", { backgroundColor: states.current.darkBackgroundColor })
      },
      "&:hover": {
        backgroundImage: backgroundLayers(states.hover.backgroundColor),
        ...current && { boxShadow: states.current.hoverBoxShadow },
        ...isDimmed && VEIL_LIFTED
      },
      "&:active": { backgroundImage: backgroundLayers(states.pressed.backgroundColor) }
    };
  };
}

// src/components/theming/theme-provider/giselle/overrides/state-classes/state-class-sx.ts
var SELECTED = "&.Mui-selected";
var FOCUS_VISIBLE = "&.Mui-focusVisible";
var DISABLED = "&.Mui-disabled";
var layer = (colour) => `linear-gradient(${colour}, ${colour})`;
function selectedStateSx(theme, look, { pressed = true } = {}) {
  const states = resolveInteractiveStates(theme);
  return {
    [SELECTED]: {
      backgroundColor: look.backgroundColor,
      color: look.color,
      [FOCUS_VISIBLE]: { backgroundColor: look.backgroundColor },
      "&:hover": {
        backgroundColor: look.backgroundColor,
        backgroundImage: layer(states.hover.backgroundColor),
        "@media (hover: none)": { backgroundImage: "none" }
      },
      ...pressed && { "&:active": { backgroundImage: layer(states.pressed.backgroundColor) } },
      [DISABLED]: {
        backgroundColor: look.backgroundColor,
        color: look.color
      }
    }
  };
}
function indicatorSelectedSx(theme, rest, pressed) {
  const states = resolveInteractiveStates(theme);
  return {
    [SELECTED]: {
      backgroundColor: rest,
      [FOCUS_VISIBLE]: { backgroundColor: rest },
      "&:hover": {
        backgroundColor: states.hover.backgroundColor,
        "@media (hover: none)": { backgroundColor: rest }
      },
      ...pressed && { "&:active": { backgroundColor: states.pressed.backgroundColor } }
    }
  };
}
function muiStateClassSx(theme, {
  selected,
  restBackgroundColor = "transparent",
  restColor,
  hoverSelector = "&:hover",
  pressed = true
} = {}) {
  const states = resolveInteractiveStates(theme);
  const look = typeof selected === "object" ? selected : states.selected;
  const tinted = selected !== "none" && selected !== "indicator";
  let selectedRules = {};
  if (tinted) selectedRules = selectedStateSx(theme, look, { pressed });
  else if (selected === "indicator")
    selectedRules = indicatorSelectedSx(theme, restBackgroundColor, pressed);
  return {
    transition: theme.transitions.create(INTERACTIVE_STATE_TRANSITION_PROPERTIES, {
      duration: INTERACTIVE_STATE_TRANSITION_MS
    }),
    [REDUCED_MOTION_QUERY]: { transition: "none" },
    [FOCUS_VISIBLE]: { backgroundColor: restBackgroundColor },
    [hoverSelector]: {
      backgroundColor: states.hover.backgroundColor,
      "@media (hover: none)": { backgroundColor: restBackgroundColor }
    },
    ...pressed && { "&:active": { backgroundColor: states.pressed.backgroundColor } },
    ...selectedRules,
    [DISABLED]: {
      // stock MUI fades some disabled components with its own opacity (pagination items, tabs): cancelled, the veil
      // is the fade. The veil's box: every component here is a ButtonBase or a row, already positioned or fine to be.
      opacity: 1,
      position: "relative",
      cursor: states.disabled.cursor,
      "&::after": stateVeilSx(theme, states.disabled.veil),
      ...restColor && { color: restColor },
      "&:hover": { backgroundColor: restBackgroundColor },
      ...tinted && {
        [SELECTED]: {
          backgroundColor: look.backgroundColor,
          color: look.color
        }
      }
    }
  };
}
function semanticSelectedLook(theme, colorKey) {
  if (colorKey === "primary") {
    const { selected } = resolveInteractiveStates(theme);
    return { backgroundColor: selected.backgroundColor, color: selected.color };
  }
  const palette = theme.vars.palette[colorKey];
  return {
    backgroundColor: channelAlpha(palette.mainChannel, theme.vars.palette.action.selectedOpacity),
    color: palette.main
  };
}

// src/components/theming/theme-provider/giselle/overrides/table/table.tsx
var table = {
  MuiTableRow: {
    styleOverrides: {
      root: ({ theme }) => ({
        // Hover washes only a hoverable row; selected is the soft tint with the text left as it is.
        ...muiStateClassSx(theme, {
          hoverSelector: `&.${import_TableRow.tableRowClasses.hover}:hover`,
          pressed: false,
          selected: {
            backgroundColor: resolveInteractiveStates(theme).selected.backgroundColor,
            color: "inherit"
          }
        }),
        [`&:last-of-type .${import_TableCell.tableCellClasses.root}`]: { borderBottom: 0 }
      })
    }
  },
  MuiTableCell: {
    styleOverrides: {
      head: ({ theme }) => ({
        fontWeight: theme.typography.fontWeightSemiBold,
        color: theme.vars.palette.text.secondary,
        backgroundColor: theme.vars.palette.background.neutral
      }),
      // The neutral tint is translucent, and a sticky header needs to hide the rows under it.
      stickyHeader: ({ theme }) => {
        const { neutral, paper: paper2 } = theme.vars.palette.background;
        return {
          backgroundColor: paper2,
          backgroundImage: `linear-gradient(${neutral}, ${neutral})`
        };
      }
    }
  },
  MuiTableContainer: {
    styleOverrides: { root: ({ theme }) => theme.mixins.scrollbarStyles(theme) }
  },
  MuiTablePagination: {
    defaultProps: {
      slotProps: { actions: { previousButton: { size: "small" }, nextButton: { size: "small" } } }
    },
    styleOverrides: { root: { width: "100%" } }
  }
};

// src/components/theming/theme-provider/giselle/overrides/tabs/tabs.tsx
var import_Tab = require("@mui/material/Tab");
var tabs = {
  MuiTabs: {
    defaultProps: { variant: "scrollable", textColor: "inherit", allowScrollButtonsMobile: true },
    styleOverrides: {
      root: {
        variants: [
          {
            props: { textColor: "inherit" },
            style: { [`& .${import_Tab.tabClasses.root}.${import_Tab.tabClasses.selected}`]: { color: "inherit" } }
          }
        ]
      },
      list: ({ theme }) => ({
        variants: [
          {
            props: ({ variant, orientation }) => variant !== "fullWidth" && orientation !== "vertical",
            style: {
              gap: theme.spacing(4),
              [theme.breakpoints.down("sm")]: { gap: theme.spacing(2.5) }
            }
          }
        ]
      })
    }
  },
  MuiTab: {
    defaultProps: { disableRipple: true, iconPosition: "start" },
    styleOverrides: {
      root: ({ theme }) => ({
        opacity: 1,
        minWidth: 48,
        paddingInline: 0,
        color: theme.vars.palette.text.secondary,
        fontWeight: theme.typography.fontWeightMedium,
        // Selection is shown by the indicator, not a tint; hover, pressed and disabled come
        // from the interactive-state tokens and focus is the theme's one global ring.
        ...muiStateClassSx(theme, {
          selected: "indicator",
          restColor: theme.vars.palette.text.secondary
        }),
        variants: [
          {
            // A variant, so it adds to the selected styles above rather than replacing them.
            props: {},
            style: {
              [`&.${import_Tab.tabClasses.selected}`]: { fontWeight: theme.typography.fontWeightSemiBold },
              // A tab has no surface of its own: the standard disabled veil is a layer in the page colour, which shows as
              // a lighter box on any other surface (a drawer). A disabled tab only fades its text.
              [`&.${import_Tab.tabClasses.disabled}`]: {
                color: theme.vars.palette.text.disabled,
                "&::after": { backgroundColor: "transparent" }
              }
            }
          },
          { props: ({ icon, label }) => !!icon && !!label, style: { minHeight: "auto" } }
        ]
      })
    }
  }
};

// src/components/theming/theme-provider/giselle/overrides/paper/paper.tsx
var paper = {
  MuiPaper: {
    defaultProps: { elevation: 0 },
    styleOverrides: {
      root: { backgroundImage: "none" },
      outlined: ({ theme }) => ({ borderColor: theme.vars.palette.shared.paperOutlined })
    }
  }
};

// src/components/theming/theme-provider/giselle/overrides/list/list.tsx
var leadingSlot = ({ theme }) => ({
  minWidth: 0,
  marginInlineEnd: theme.spacing(1.5)
});
var list = {
  MuiListItemIcon: {
    styleOverrides: {
      root: ({ theme }) => ({ ...leadingSlot({ theme }), color: "inherit" })
    }
  },
  MuiListItemAvatar: {
    styleOverrides: { root: leadingSlot }
  },
  MuiListItemText: {
    defaultProps: {
      slotProps: {
        primary: { variant: "subtitle2" },
        // MUI types this slot's `component` as the literal 'p'; it still renders a span.
        secondary: { component: "span" }
      }
    },
    styleOverrides: {
      root: { marginBlock: 0 },
      multiline: { marginBlock: 0 }
    }
  }
};

// src/components/theming/theme-provider/giselle/overrides/link/link.tsx
var link = {
  MuiLink: { defaultProps: { underline: "hover" } }
};

// src/components/theming/theme-provider/giselle/overrides/card/card.tsx
var card = {
  MuiCard: {
    styleOverrides: {
      root: ({ theme }) => ({
        // Its own stacking context, so Safari clips children to the rounded corners.
        isolation: "isolate",
        boxShadow: theme.vars.customShadows.card,
        borderRadius: Number(theme.shape.borderRadius) * 2
      })
    }
  },
  MuiCardHeader: {
    defaultProps: {
      slotProps: { title: { variant: "h6" }, subheader: { variant: "body2" } }
    },
    styleOverrides: {
      root: ({ theme }) => ({ paddingBottom: 0, paddingInline: theme.spacing(2.5) })
    }
  }
};

// src/components/theming/theme-provider/giselle/overrides/stack/stack.tsx
var stack = {
  MuiStack: { defaultProps: { useFlexGap: true } }
};

// src/components/theming/theme-provider/giselle/overrides/rating/rating.tsx
var rating = {
  MuiRating: {
    styleOverrides: {
      root: {
        // A predicate because these sizes aren't in MUI's `size` type here.
        variants: [
          { props: ({ size }) => size === "xxSmall", style: { fontSize: 12 } },
          { props: ({ size }) => size === "xSmall", style: { fontSize: 15 } }
        ]
      }
    }
  }
};

// src/components/theming/theme-provider/giselle/overrides/select/select.tsx
var import_SvgIcon = __toESM(require("@mui/material/SvgIcon"), 1);
var import_jsx_runtime = require("react/jsx-runtime");
var ChevronDownIcon = (props) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_SvgIcon.default, { ...props, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
  "path",
  {
    d: "M6 9.5l6 6 6-6",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }
) });
ChevronDownIcon.displayName = "ChevronDownIcon";
var select = {
  MuiSelect: { defaultProps: { IconComponent: ChevronDownIcon } },
  MuiNativeSelect: { defaultProps: { IconComponent: ChevronDownIcon } }
};

// src/components/theming/theme-provider/giselle/overrides/avatar/avatar.tsx
var avatar = {
  MuiAvatar: {
    styleOverrides: {
      colorDefault: ({ theme }) => ({
        // `action.active` is the icon colour: 3.05:1 to 3.8:1 on these greys. The initial is text.
        color: theme.vars.palette.text.secondary,
        backgroundColor: theme.vars.palette.grey[300],
        // in the dark scheme even text.secondary reaches only about 4.2:1 on the darker grey fill
        ...theme.applyStyles("dark", {
          color: theme.vars.palette.text.primary,
          backgroundColor: theme.vars.palette.grey[700]
        }),
        variants: [
          { props: { color: "inherit" }, style: theme.mixins.filledStyles(theme, "inherit") },
          ...colorKeys.palette.map((key) => ({
            props: { color: key },
            style: {
              color: theme.vars.palette[key].contrastText,
              backgroundColor: theme.vars.palette[key].main
            }
          }))
        ]
      })
    }
  }
};

// src/components/theming/theme-provider/giselle/overrides/button/button.tsx
var softColors = ["inherit", ...colorKeys.palette];
var SIZES = [
  { size: "small", height: 4, inline: 1.25, font: 13 },
  { size: "medium", height: 5, inline: 1.75, font: 14 },
  { size: "large", height: 6, inline: 2.25, font: 15 },
  { size: "xLarge", height: 7, inline: 3, font: 16 }
];
var button = {
  MuiButtonBase: {
    styleOverrides: { root: ({ theme }) => ({ fontFamily: theme.typography.fontFamily }) }
  },
  MuiButton: {
    defaultProps: { color: "inherit", disableElevation: true },
    styleOverrides: {
      root: ({ theme }) => ({
        variants: [
          ...softColors.map((color) => ({
            props: { variant: "soft", color },
            style: theme.mixins.softStyles(theme, color, { hover: true })
          })),
          // A contained button in the default (inherit) colour is MUI's neutral grey, which in dark mode is the colour of a
          // panel or a bar: the button disappears. It takes a lighter grey there (not when disabled).
          {
            props: { variant: "contained", color: "inherit" },
            style: {
              "&:not(.Mui-disabled)": theme.applyStyles("dark", {
                backgroundColor: theme.vars.palette.grey[700],
                "&:hover": { backgroundColor: theme.vars.palette.grey[600] }
              })
            }
          },
          ...["black", "white"].map((color) => ({
            props: ({ variant, color: prop }) => prop === color && (variant === "outlined" || variant === "text"),
            style: { color: theme.vars.palette.common[color] }
          })),
          ...SIZES.map(({ size, height, inline, font }) => ({
            props: { size },
            style: {
              minHeight: theme.spacing(height),
              padding: theme.spacing(0, inline),
              fontSize: theme.typography.pxToRem(font)
            }
          }))
        ]
      })
    }
  }
};

// src/components/theming/theme-provider/giselle/overrides/dialog/dialog.tsx
var import_Dialog = require("@mui/material/Dialog");
var dialog = {
  MuiDialog: {
    styleOverrides: {
      paper: ({ theme }) => ({
        [`&:not(.${import_Dialog.dialogClasses.paperFullScreen})`]: {
          margin: theme.spacing(2.5),
          boxShadow: theme.vars.customShadows.dialog,
          borderRadius: Number(theme.shape.borderRadius) * 1.5
        }
      })
    }
  },
  MuiDialogActions: {
    defaultProps: { disableSpacing: true },
    styleOverrides: {
      root: ({ theme }) => ({ gap: theme.spacing(1), padding: theme.spacing(2.5, 3) })
    }
  }
};

// src/components/theming/theme-provider/giselle/overrides/drawer/drawer.tsx
var drawer = {
  MuiDrawer: {
    styleOverrides: {
      paper: {
        variants: [
          {
            props: { variant: "temporary" },
            style: ({ theme }) => theme.mixins.glassSurface(theme)
          }
        ]
      }
    }
  }
};

// src/components/theming/theme-provider/giselle/overrides/slider/slider.tsx
var import_Slider = require("@mui/material/Slider");
var thickness = [
  { props: { size: "small", orientation: "horizontal" }, style: { height: 4 } },
  { props: { size: "small", orientation: "vertical" }, style: { width: 4 } },
  { props: { size: "medium", orientation: "horizontal" }, style: { height: 8 } },
  { props: { size: "medium", orientation: "vertical" }, style: { width: 8 } }
];
var thumbSize = [
  { props: { size: "small" }, style: { width: 14, height: 14 } },
  { props: { size: "medium" }, style: { width: 18, height: 18 } }
];
var slider = {
  MuiSlider: {
    defaultProps: { size: "small" },
    styleOverrides: {
      root: ({ theme }) => ({
        // Nested so it matches the specificity of stock's own disabled colour.
        [`&.${import_Slider.sliderClasses.disabled}`]: { color: theme.vars.palette.action.disabled },
        variants: thickness
      }),
      thumb: ({ theme }) => ({
        color: theme.vars.palette.common.white,
        boxShadow: theme.shadows[1],
        border: `1px solid ${theme.vars.palette.divider}`,
        variants: thumbSize
      }),
      rail: ({ theme }) => ({ backgroundColor: theme.vars.palette.grey[500], opacity: 0.16 }),
      valueLabel: ({ theme }) => ({
        borderRadius: theme.shape.borderRadius,
        backgroundColor: theme.vars.palette.grey[900],
        ...theme.applyStyles("dark", { backgroundColor: theme.vars.palette.grey[700] })
      })
    }
  }
};

// src/components/theming/theme-provider/giselle/overrides/appbar/appbar.tsx
var appBar = {
  MuiAppBar: {
    defaultProps: { color: "transparent", elevation: 0 }
  }
};

// src/components/theming/theme-provider/giselle/overrides/popover/popover.tsx
var import_List = require("@mui/material/List");
var popover = {
  MuiPopover: {
    styleOverrides: {
      paper: ({ theme }) => ({
        ...theme.mixins.glassSurface(theme, { floating: true }),
        [`& .${import_List.listClasses.root}`]: { paddingBlock: 0 }
      })
    }
  }
};

// src/components/theming/theme-provider/giselle/overrides/skeleton/skeleton.tsx
var skeleton = {
  MuiSkeleton: {
    defaultProps: { variant: "rounded", animation: "wave" },
    styleOverrides: {
      rounded: ({ theme }) => ({ borderRadius: Number(theme.shape.borderRadius) * 1.5 })
    }
  }
};

// src/components/theming/theme-provider/giselle/overrides/stepper/stepper.tsx
var dividerBorder = ({ theme }) => ({
  borderColor: theme.vars.palette.divider
});
var stepper = {
  MuiStepConnector: {
    styleOverrides: { line: dividerBorder }
  },
  MuiStepContent: {
    styleOverrides: { root: dividerBorder }
  }
};

// src/components/theming/theme-provider/giselle/overrides/tooltip/tooltip.tsx
var tooltip = {
  MuiTooltip: {
    defaultProps: { arrow: true }
  }
};

// src/components/theming/theme-provider/giselle/overrides/backdrop/backdrop.tsx
var import_Backdrop = require("@mui/material/Backdrop");
var backdrop = {
  MuiBackdrop: {
    styleOverrides: {
      root: ({ theme }) => ({
        [`&:not(.${import_Backdrop.backdropClasses.invisible})`]: {
          backgroundColor: channelAlpha(theme.vars.palette.grey["900Channel"], 0.56)
        }
      })
    }
  }
};

// src/components/theming/theme-provider/giselle/overrides/checkbox/checkbox.tsx
var checkbox = {
  MuiCheckbox: {
    defaultProps: { size: "small" }
  }
};

// src/components/theming/theme-provider/giselle/overrides/progress/progress.tsx
var progress = {
  MuiCircularProgress: {
    defaultProps: { color: "inherit" }
  },
  MuiLinearProgress: {
    defaultProps: { color: "inherit" },
    styleOverrides: {
      root: ({ theme }) => ({ borderRadius: theme.shape.borderRadius }),
      bar: { borderRadius: "inherit" }
    }
  }
};

// src/components/theming/theme-provider/giselle/overrides/switch/switch.tsx
var import_Switch = require("@mui/material/Switch");
var { checked, disabled, thumb, track, switchBase } = import_Switch.switchClasses;
var INSET = 2;
function trackGeometry(rootHeight, padInline, trackWidth, thumbSize2) {
  const trackHeight = thumbSize2 + INSET * 2;
  const padBlock = (rootHeight - trackHeight) / 2;
  const basePadding = (rootHeight - thumbSize2) / 2;
  const baseLeft = padInline + INSET - basePadding;
  return {
    paddingBlock: padBlock,
    [`& .${switchBase}`]: { padding: basePadding, left: baseLeft },
    [`& .${switchBase}.${checked}`]: {
      transform: `translateX(${trackWidth - thumbSize2 - INSET * 2}px)`
    },
    [`& .${thumb}`]: { width: thumbSize2, height: thumbSize2 },
    [`& .${track}`]: { borderRadius: trackHeight / 2 }
  };
}
var switches = {
  MuiSwitch: {
    styleOverrides: {
      root: {
        variants: [
          { props: { size: "small" }, style: trackGeometry(24, 7, 26, 12) },
          { props: { size: "medium" }, style: trackGeometry(38, 12, 34, 16) }
        ]
      },
      switchBase: ({ theme }) => ({
        [`&.${checked} + .${track}`]: { opacity: 1 },
        [`&.${disabled} + .${track}`]: { opacity: theme.vars.opacity.switchTrackDisabled },
        variants: [
          {
            props: { color: "default" },
            style: {
              [`&.${checked} + .${track}`]: { backgroundColor: theme.vars.palette.text.primary }
            }
          }
        ]
      }),
      thumb: ({ theme }) => ({
        color: theme.vars.palette.common.white,
        boxShadow: `0 1px 2px ${channelAlpha(theme.vars.palette.grey["500Channel"], 0.36)}`
      }),
      track: ({ theme }) => ({
        opacity: 1,
        backgroundColor: channelAlpha(theme.vars.palette.grey["500Channel"], 0.44)
      })
    }
  }
};

// src/components/theming/theme-provider/giselle/overrides/accordion/accordion.tsx
var import_Accordion = require("@mui/material/Accordion");
var import_AccordionSummary = require("@mui/material/AccordionSummary");
var import_jsx_runtime2 = require("react/jsx-runtime");
var accordion = {
  MuiAccordion: {
    defaultProps: { square: true, disableGutters: true },
    styleOverrides: {
      root: ({ theme }) => {
        const states = muiStateClassSx(theme, { selected: "none", pressed: false });
        return {
          padding: theme.spacing(1, 2),
          border: "none",
          backgroundColor: "transparent",
          borderRadius: Number(theme.shape.borderRadius) * 2,
          "&::before": { display: "none" },
          ...states,
          // Disabled is the state's veil and cursor only, so stock's fill goes back to transparent.
          [`&.${import_Accordion.accordionClasses.disabled}`]: {
            ...states[`&.${import_Accordion.accordionClasses.disabled}`],
            backgroundColor: "transparent"
          },
          // An open disclosure isn't the chosen-value `selected` look, so it has its own wash.
          [`&.${import_Accordion.accordionClasses.expanded}:not(.${import_Accordion.accordionClasses.disabled})`]: {
            backgroundColor: channelAlpha(theme.vars.palette.grey["500Channel"], 0.08)
          }
        };
      }
    }
  },
  MuiAccordionSummary: {
    defaultProps: { expandIcon: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ChevronDownIcon, {}) },
    styleOverrides: {
      root: {
        // Focus is the theme's global ring, and the disabled fade is the root's.
        [`&.${import_AccordionSummary.accordionSummaryClasses.focusVisible}`]: { backgroundColor: "transparent" },
        [`&.${import_AccordionSummary.accordionSummaryClasses.disabled}`]: { opacity: 1 }
      },
      // MUI wraps this in a real heading, so any text here only needs the heading's look.
      content: ({ theme }) => theme.typography.h6,
      expandIconWrapper: ({ theme }) => ({ color: "inherit", marginInlineStart: theme.spacing(2) })
    }
  },
  MuiAccordionDetails: {
    styleOverrides: { root: { paddingTop: 0 } }
  }
};

// src/components/theming/theme-provider/giselle/overrides/svg-icon/svg-icon.tsx
var svgIcon = {
  MuiSvgIcon: {
    styleOverrides: {
      fontSizeLarge: ({ theme }) => ({ fontSize: theme.spacing(4) })
    }
  }
};

// src/components/theming/theme-provider/giselle/overrides/timeline/timeline.tsx
var timeline = {
  MuiTimelineDot: {
    styleOverrides: { root: { boxShadow: "none" } }
  },
  MuiTimelineConnector: {
    styleOverrides: {
      root: ({ theme }) => ({ backgroundColor: theme.vars.palette.divider })
    }
  }
};

// src/components/theming/theme-provider/giselle/overrides/state-classes/state-classes.tsx
var FOCUS_VISIBLE_SELECTOR = [
  ".MuiButtonBase-root:focus-visible",
  ".MuiButtonBase-root.Mui-focusVisible",
  "a:focus-visible",
  ".MuiLink-root:focus-visible",
  ".MuiCard-root:focus-visible",
  ".MuiCardActionArea-root.Mui-focusVisible"
].join(", ");
var MuiCssBaseline = {
  styleOverrides: (theme) => ({
    [FOCUS_VISIBLE_SELECTOR]: { ...resolveInteractiveStates(theme).focusRing }
  })
};
var MuiButtonBase = {
  styleOverrides: {
    root: ({ theme }) => {
      const { selected } = resolveInteractiveStates(theme);
      return {
        "&.Mui-selected": {
          backgroundColor: selected.backgroundColor,
          color: selected.color
        }
      };
    }
  }
};
var stateClasses = {
  MuiCssBaseline,
  MuiButtonBase
};

// src/components/theming/theme-provider/giselle/overrides/button-icon/button-icon.tsx
var iconButton = {
  MuiIconButton: {
    styleOverrides: {
      root: ({ theme }) => ({
        variants: [
          { props: { color: "black" }, style: { color: theme.vars.palette.common.black } },
          { props: { color: "white" }, style: { color: theme.vars.palette.common.white } }
        ]
      })
    }
  }
};

// src/components/theming/theme-provider/giselle/overrides/button-fab/button-fab.tsx
var import_Fab = require("@mui/material/Fab");
var softColors2 = ["default", "inherit", ...colorKeys.palette];
var isOutlined = ({ variant }) => variant === "outlined";
var isSoft = ({ variant }) => variant === "soft";
var buttonFab = {
  MuiFab: {
    styleOverrides: {
      root: ({ theme }) => ({
        variants: [
          {
            props: isOutlined,
            style: {
              border: "1px solid currentColor",
              boxShadow: "none",
              backgroundColor: "transparent",
              "&:hover": {
                boxShadow: "none",
                backgroundColor: theme.vars.palette.action.hover
              },
              [`&.${import_Fab.fabClasses.disabled}`]: {
                backgroundColor: "transparent",
                borderColor: theme.vars.palette.action.disabledBackground
              }
            }
          },
          ...colorKeys.palette.map((key) => ({
            props: (props) => isOutlined(props) && props.color === key,
            style: { color: theme.vars.palette[key].main }
          })),
          ...softColors2.map((key) => ({
            props: (props) => isSoft(props) && props.color === key,
            style: theme.mixins.softStyles(theme, key, { hover: true })
          }))
        ]
      })
    }
  }
};

// src/components/theming/theme-provider/giselle/overrides/pagination/pagination.tsx
var import_PaginationItem = require("@mui/material/PaginationItem");
var pagination = {
  MuiPaginationItem: {
    styleOverrides: {
      root: ({ theme }) => ({
        ...muiStateClassSx(theme),
        variants: [
          {
            // A variant, so it adds to the selected styles above rather than replacing them.
            props: {},
            style: {
              [`&.${import_PaginationItem.paginationItemClasses.selected}`]: {
                fontWeight: theme.typography.fontWeightSemiBold
              }
            }
          },
          {
            // An outlined item keeps its rest border in every state.
            props: { variant: "outlined" },
            style: {
              [`&, &.${import_PaginationItem.paginationItemClasses.selected}`]: {
                borderColor: theme.vars.palette.divider
              }
            }
          },
          // The state rules above use the primary tint, so only the other colours need their own.
          ...colorKeys.palette.filter((key) => key !== "primary").map((key) => ({
            props: { color: key },
            style: selectedStateSx(theme, semanticSelectedLook(theme, key))
          }))
        ]
      })
    }
  }
};

// src/components/theming/theme-provider/giselle/overrides/breadcrumbs/breadcrumbs.tsx
var breadcrumbs = {
  MuiBreadcrumbs: {
    styleOverrides: {
      ol: ({ theme }) => ({ gap: theme.spacing(0.75, 1.5) }),
      li: ({ theme }) => ({ "& > *": { fontSize: theme.typography.body2.fontSize } }),
      separator: { marginInline: 0 }
    }
  }
};

// src/components/theming/theme-provider/giselle/overrides/button-group/button-group.tsx
var containedDivider = {
  variants: [
    {
      props: { variant: "contained" },
      style: ({ theme }) => ({ borderColor: theme.vars.palette.divider })
    }
  ]
};
var buttonGroup = {
  MuiButtonGroup: {
    defaultProps: { color: "inherit", disableElevation: true },
    styleOverrides: {
      firstButton: containedDivider,
      middleButton: containedDivider
    }
  }
};

// src/components/theming/theme-provider/giselle/overrides/autocomplete/autocomplete.tsx
var import_SvgIcon2 = require("@mui/material/SvgIcon");
var import_Autocomplete = require("@mui/material/Autocomplete");
var import_jsx_runtime3 = require("react/jsx-runtime");
var autocomplete = {
  MuiAutocomplete: {
    defaultProps: { popupIcon: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ChevronDownIcon, {}) },
    styleOverrides: {
      paper: ({ theme }) => theme.mixins.glassSurface(theme, { floating: true }),
      listbox: ({ theme }) => ({
        paddingBlock: 0,
        [`& .${import_Autocomplete.autocompleteClasses.option}`]: theme.mixins.menuRow(theme)
      }),
      endAdornment: { [`& .${import_SvgIcon2.svgIconClasses.root}`]: { fontSize: 20 } }
    }
  }
};

// src/components/theming/theme-provider/giselle/overrides/button-toggle/button-toggle.tsx
var SIZES2 = { small: 36, medium: 44, large: 52 };
var toggleButton = {
  MuiToggleButton: {
    styleOverrides: {
      root: ({ theme }) => {
        const states = muiStateClassSx(theme, { restColor: theme.vars.palette.action.active });
        return {
          gap: theme.spacing(1),
          fontWeight: theme.typography.fontWeightSemiBold,
          ...states,
          // Keep the rest border when disabled, so the state's veil is the only fade.
          "&.Mui-disabled": {
            ...states["&.Mui-disabled"],
            borderColor: theme.vars.palette.divider
          },
          variants: [
            ...["small", "medium", "large"].map((size) => ({
              props: { size },
              style: { minWidth: SIZES2[size], minHeight: SIZES2[size] }
            })),
            // `standard` and `primary` use the selected token itself, in the state rules above.
            ...colorKeys.palette.filter((key) => key !== "primary").map((key) => ({
              props: { color: key },
              style: selectedStateSx(theme, semanticSelectedLook(theme, key))
            }))
          ]
        };
      }
    }
  },
  MuiToggleButtonGroup: {
    styleOverrides: {
      root: ({ theme }) => ({
        gap: theme.spacing(0.5),
        padding: theme.spacing(0.5),
        border: `1px solid ${theme.vars.palette.shared.paperOutlined}`
      }),
      grouped: { border: "none", borderRadius: "inherit" }
    }
  }
};

// src/components/material/data-display/icon/giselle/giselle-icon.tsx
var import_react = require("react");
var import_react2 = require("@iconify/react");
var import_Box = __toESM(require("@mui/material/Box"), 1);

// src/components/material/data-display/icon/giselle/giselle-icon.styles.ts
var giselleIconRootSx = (width, height) => ({
  lineHeight: 0,
  display: "inline-flex",
  flexShrink: 0,
  width,
  height
});

// src/components/material/data-display/icon/giselle/giselle-icon.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
function GiselleIconBase({
  icon,
  width = 20,
  height,
  sx,
  className,
  style,
  flip,
  rotate,
  ...other
}) {
  const h = height ?? width;
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
    import_Box.default,
    {
      component: "span",
      sx: [giselleIconRootSx(width, h), ...Array.isArray(sx) ? sx : [sx]],
      ...other,
      children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        import_react2.Icon,
        {
          icon,
          width: "100%",
          height: "100%",
          flip,
          rotate,
          className,
          style
        }
      )
    }
  );
}
var GiselleIcon = (0, import_react.memo)(GiselleIconBase);
GiselleIcon.displayName = "GiselleIcon";

// src/components/theming/theme-provider/giselle/overrides/mui-x-date-picker/mui-x-date-picker.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
var FIELDS = ["MuiDateField", "MuiTimeField", "MuiDateTimeField"];
var KINDS = ["Date", "Time", "DateTime"];
var PICKERS = KINDS.flatMap(
  (kind) => ["", "Desktop", "Mobile"].map((mode) => ({ key: `Mui${mode}${kind}Picker`, kind }))
);
var CalendarIcon = () => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(GiselleIcon, { icon: "solar:calendar-linear", width: 22, "aria-hidden": true });
var ClockIcon = () => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(GiselleIcon, { icon: "solar:clock-circle-linear", width: 22, "aria-hidden": true });
var muiXDatePicker = {
  ...Object.fromEntries([
    ...FIELDS.map((key) => [key, { defaultProps: { fullWidth: true } }]),
    ...PICKERS.map(({ key, kind }) => [
      key,
      {
        defaultProps: {
          slots: { openPickerIcon: kind === "Time" ? ClockIcon : CalendarIcon },
          slotProps: { textField: { fullWidth: true } }
        }
      }
    ])
  ]),
  MuiPickerPopper: {
    styleOverrides: {
      paper: ({ theme }) => ({
        boxShadow: theme.vars.customShadows.dropdown,
        borderRadius: Number(theme.shape.borderRadius) * 1.25
      })
    }
  },
  MuiClock: {
    styleOverrides: {
      clock: ({ theme }) => ({ backgroundColor: theme.vars.palette.background.neutral })
    }
  },
  // The selected day keeps its light-on-dark number while hovered or focused (the focus background is the dark
  // primary, which is also the selected number's own colour, so the number vanished).
  MuiPickerDay: {
    styleOverrides: {
      root: ({ theme }) => ({
        "&.Mui-selected:hover, &.Mui-selected:focus": {
          color: theme.vars.palette.primary.contrastText
        }
      })
    }
  },
  MuiPickersLayout: {
    styleOverrides: {
      actionBar: ({ theme }) => ({ gap: theme.spacing(1), padding: theme.spacing(1.5) })
    }
  }
};

// src/components/theming/theme-provider/giselle/tokens/mixins.ts
var isPaletteColor = (colorKey) => colorKey !== "default" && colorKeys.palette.includes(colorKey);
function withHover(rest, hoverFill, hover) {
  if (!hover) return rest;
  return { ...rest, "&:hover": { ...hoverFill, ...hover === true ? {} : hover } };
}
function filledStyles(theme, colorKey, { hover } = {}) {
  const { palette, opacity: opacity2 } = theme.vars;
  if (isPaletteColor(colorKey)) {
    const color = palette[colorKey];
    return withHover(
      { color: color.contrastText, backgroundColor: color.main },
      { backgroundColor: color.dark },
      hover
    );
  }
  if (colorKey === "default") {
    return withHover(
      {
        color: palette.text.primary,
        backgroundColor: palette.grey[300],
        ...theme.applyStyles("dark", { backgroundColor: palette.grey[700] })
      },
      {
        backgroundColor: palette.grey[400],
        ...theme.applyStyles("dark", { backgroundColor: palette.grey[600] })
      },
      hover
    );
  }
  if (colorKey === "inherit") {
    return withHover(
      { color: palette.background.paper, backgroundColor: palette.text.primary },
      { backgroundColor: channelAlpha(palette.text.primaryChannel, opacity2.filled.commonHoverBg) },
      hover
    );
  }
  const isWhite = colorKey === "white";
  return withHover(
    {
      color: isWhite ? palette.common.black : palette.common.white,
      backgroundColor: palette.common[colorKey]
    },
    {
      backgroundColor: channelAlpha(
        isWhite ? palette.common.whiteChannel : palette.common.blackChannel,
        opacity2.filled.commonHoverBg
      )
    },
    hover
  );
}
function softStyles(theme, colorKey, { hover } = {}) {
  const { palette, opacity: opacity2 } = theme.vars;
  const washOf = (channel, strength) => ({
    backgroundColor: channelAlpha(channel, strength)
  });
  if (isPaletteColor(colorKey)) {
    const color = palette[colorKey];
    return withHover(
      {
        boxShadow: "none",
        color: color.dark,
        ...washOf(color.mainChannel, opacity2.soft.bg),
        ...theme.applyStyles("dark", { color: color.light })
      },
      washOf(color.mainChannel, opacity2.soft.hoverBg),
      hover
    );
  }
  if (colorKey === "white" || colorKey === "black") {
    const channel = colorKey === "white" ? palette.common.whiteChannel : palette.common.blackChannel;
    return withHover(
      { boxShadow: "none", color: palette.common[colorKey], ...washOf(channel, opacity2.soft.bg) },
      washOf(channel, opacity2.soft.hoverBg),
      hover
    );
  }
  const grey2 = palette.grey["500Channel"];
  const [rest, onHover] = colorKey === "default" ? [opacity2.soft.bg, opacity2.soft.hoverBg] : [opacity2.soft.commonBg, opacity2.soft.commonHoverBg];
  return withHover(
    { boxShadow: "none", color: palette.text.primary, ...washOf(grey2, rest) },
    washOf(grey2, onHover),
    hover
  );
}
function glassSurface(theme, { floating, blur = 20, color } = {}) {
  const { palette, customShadows: customShadows2 } = theme.vars;
  return {
    backdropFilter: `blur(${blur}px)`,
    WebkitBackdropFilter: `blur(${blur}px)`,
    backgroundColor: color ?? channelAlpha(palette.background.paperChannel, 0.92),
    ...floating && {
      padding: theme.spacing(0.5),
      boxShadow: customShadows2.dropdown,
      borderRadius: `${Number(theme.shape.borderRadius) * 1.25}px`
    }
  };
}
function menuRow(theme) {
  const { selected } = resolveInteractiveStates(theme);
  const selectedRow = selectedStateSx(theme, selected)["&.Mui-selected"];
  return {
    ...theme.typography.body2,
    padding: theme.spacing(0.75, 1),
    borderRadius: `${Number(theme.shape.borderRadius) * 0.75}px`,
    "&:not(:last-of-type)": { marginBottom: 4 },
    "&.Mui-selected": { ...selectedRow, fontWeight: theme.typography.fontWeightSemiBold },
    '&.MuiAutocomplete-option[aria-selected="true"]': selectedRow
  };
}
var mixins = {
  hideScrollY: {
    overflowY: "auto",
    scrollbarWidth: "none",
    msOverflowStyle: "none",
    "&::-webkit-scrollbar": { display: "none" }
  },
  scrollbarStyles: (theme) => {
    const grey2 = theme.vars.palette.grey["500Channel"];
    return {
      scrollbarWidth: "thin",
      scrollbarColor: `${channelAlpha(grey2, 0.4)} ${channelAlpha(grey2, 0.08)}`
    };
  },
  filledStyles,
  softStyles,
  glassSurface,
  menuRow
};

// src/components/theming/theme-provider/giselle/tokens/typography.ts
var WEIGHT = { light: 300, regular: 400, medium: 500, semiBold: 600, bold: 700, extraBold: 800 };
var fontStack = (name) => `"${name}", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
var fluidSize = (minRem, maxRem) => `clamp(${minRem}rem, ${minRem}rem + ${(maxRem - minRem) * 100 / 75}vw, ${maxRem}rem)`;
var BODY_FONT_VARIABLE = "--giselle-font-body";
var primaryFontStack = fontStack("Public Sans Variable");
var headingFontStack = '"Source Serif 4", Georgia, "Times New Roman", serif';
var typography = {
  fontFamily: `var(${BODY_FONT_VARIABLE}, ${primaryFontStack})`,
  fontSecondaryFamily: headingFontStack,
  fontWeightLight: WEIGHT.light,
  fontWeightRegular: WEIGHT.regular,
  fontWeightMedium: WEIGHT.medium,
  fontWeightSemiBold: WEIGHT.semiBold,
  fontWeightBold: WEIGHT.bold,
  fontWeightExtraBold: WEIGHT.extraBold,
  h1: {
    fontFamily: headingFontStack,
    fontWeight: WEIGHT.bold,
    fontSize: fluidSize(2.5, 4),
    lineHeight: 1.167
  },
  h2: {
    fontFamily: headingFontStack,
    fontWeight: WEIGHT.bold,
    fontSize: fluidSize(2, 3),
    lineHeight: 1.2
  },
  h3: {
    fontFamily: headingFontStack,
    fontWeight: WEIGHT.bold,
    fontSize: fluidSize(1.75, 2.25),
    lineHeight: 1.167
  },
  h4: {
    fontFamily: headingFontStack,
    fontWeight: WEIGHT.bold,
    fontSize: fluidSize(1.5, 1.75),
    lineHeight: 1.235
  },
  h5: {
    fontFamily: headingFontStack,
    fontWeight: WEIGHT.semiBold,
    fontSize: "1.25rem",
    lineHeight: 1.334
  },
  h6: {
    fontFamily: headingFontStack,
    fontWeight: WEIGHT.semiBold,
    fontSize: "1.125rem",
    lineHeight: 1.6
  },
  subtitle1: { fontWeight: WEIGHT.medium, fontSize: "1rem", lineHeight: 1.75 },
  subtitle2: { fontWeight: WEIGHT.medium, fontSize: "0.875rem", lineHeight: 1.57 },
  body1: { fontSize: "1rem", lineHeight: 1.5 },
  body2: { fontSize: "0.875rem", lineHeight: 1.43 },
  caption: { fontSize: "0.75rem", lineHeight: 1.66 },
  overline: {
    fontWeight: WEIGHT.semiBold,
    fontSize: "0.75rem",
    lineHeight: 2.66,
    textTransform: "uppercase"
  },
  fieldLabel: { fontWeight: WEIGHT.semiBold, fontSize: "0.875rem", lineHeight: 1.57 },
  fieldValue: { fontWeight: WEIGHT.regular, fontSize: "0.875rem", lineHeight: 1.57 },
  button: {
    fontWeight: WEIGHT.semiBold,
    fontSize: "0.875rem",
    lineHeight: 1.75,
    textTransform: "none"
  }
};

// src/components/theming/theme-provider/giselle/tokens/opacity.ts
var opacity = {
  switchTrack: 0.38,
  switchTrackDisabled: 0.12,
  inputPlaceholder: 0.42,
  inputUnderline: 0.42,
  filled: { commonHoverBg: 0.72 },
  outlined: { border: 0.5 },
  soft: { bg: 0.12, hoverBg: 0.2, commonBg: 0.08, commonHoverBg: 0.16, border: 0.24 }
};

// src/components/theming/theme-provider/giselle/theme-preset.ts
var giselleThemeOptions = {
  // `extendTheme()` defaults an unset `colorSchemeSelector` to `'media'`, under
  // which MUI's `useColorScheme().setMode` — what `GiselleThemeProvider`'s
  // `defaultMode` prop drives — has no effect (MUI logs this explicitly: "The
  // `setMode` function has no effect if `colorSchemeSelector` is `media`").
  // A data attribute lets an explicit `defaultMode` override the OS
  // preference; see docs/theming/nextjs.md's troubleshooting section, which
  // already documents this exact attribute name (see issue #190).
  colorSchemeSelector: "data-mui-color-scheme",
  colorSchemes: {
    light: {
      palette: {
        primary: { main: GISELLE_PRIMARY_MAIN },
        secondary: { main: GISELLE_SECONDARY_MAIN },
        info: { main: "#0288D1" },
        success: { main: "#388E3C" },
        warning: { main: "#ED6C02" },
        error: { main: "#D32F2F" },
        // `palette.common` with its `blackChannel`/`whiteChannel` siblings (`withChannels`, shared between
        // light and dark like `grey`). MUI's own `common` has no channels, so `var(--mui-palette-common-blackChannel)`
        // was empty and every shadow tinted from it (the rich tooltip, the floating icon cloud, the highlight
        // carousel) was invalid and dropped by the browser.
        common,
        // The reference app's own grey scale — shared between
        // light and dark schemes, same as the reference app's own theme.
        // Accordion's hover/expanded tints (and every other grey-based tint
        // in this library) are computed from `grey['500Channel']`; MUI's
        // stock grey (previously used here by default) is a visibly
        // different, warmer tone (`#9e9e9e`) than this cooler, bluer one
        // (`#919EAB`) — confirmed via a live computed-style comparison
        // against the reference app's own rendered divider colour. Already
        // carries every `*Channel` sibling (`50Channel`..`900Channel`), so
        // no separate cast or partial-object hack is needed here anymore.
        grey,
        // `palette.shared.*` — same grey-channel tint source as
        // `grey` above, shared between light and dark schemes for the same
        // reason. Required at runtime by several newly-wired overrides
        // (`paper`'s `outlined` slot reads `shared.paperOutlined`,
        // `text-field`'s reads `shared.inputOutlined`/`shared.inputUnderline`)
        // — MUI runs these style callbacks unconditionally to build each
        // styled component's css, so leaving this unset throws
        // (`Cannot read properties of undefined`) on every `<Paper>` render,
        // not only ones actually using the `outlined` variant.
        shared: extendPalette.shared,
        // `palette.divider` / `palette.TableCell.border` — `grey['500Channel']`
        // at the alpha set in `tokens/palette.ts`, identical in both schemes. Left unset, both fell back to MUI's stock
        // `rgba(0, 0, 0, 0.12)` / `rgba(224, 224, 224, 1)`, so every
        // `Divider`, table cell border, and override reading
        // `palette.divider` (stepper, timeline connectors) rendered a
        // different, warmer black-based line than the rest of this theme's
        // grey-channel tints — confirmed live in Storybook.
        divider,
        TableCell: { border: divider },
        // `palette.background.*` — required at runtime by several overrides
        // that read `theme.vars.palette.background.neutral` directly
        // (`table`'s header-row/selected-row tint, `tabs`'s track
        // background, `mui-x-date-picker`'s clock face) — left unspread,
        // that token resolved to `undefined` and silently no-op'd every one
        // of those background tints.
        background: background.light,
        // `palette.text.*` — left unset, every `text.*` read in
        // the library (table cells, `TableNoData`, `Typography`'s
        // `color="text.secondary"`, …) fell back to MUI's stock black-alpha
        // defaults (`rgba(0, 0, 0, 0.87)` / `0.6` / `0.38`), a flat,
        // not on the `grey` scale every other tint in this theme (divider,
        // shadows, action states) is built from. The steps come from
        // `tokens/palette.ts`'s `text` export: `grey[900]` for primary,
        // a darker grey for secondary so dimmed text keeps 4.5:1, and
        // `grey[500]` for disabled. `withChannels` adds a `*Channel`
        // sibling per role, including the `disabledChannel` that
        // `TextChannels` declares and MUI itself never generates.
        text: text.light,
        // `palette.action` — only the two tokens the theme owns; every other `action.*` token stays at MUI's defaults.
        // `active` is the colour of icon buttons, expand arrows and the pressed wash; left unset it was MUI's
        // black-alpha `rgba(0, 0, 0, 0.54)`, off the cool grey scale the text and dividers use. `grey[600]` is the same
        // step as `text.secondary`. `selectedOpacity` is how strong every selected item reads.
        action: { active: grey[600], selectedOpacity: INTERACTIVE_STATE_SELECTED_TINT }
      },
      // Grey-tinted shadow palettes — same reference-app tint
      // pattern as `tokens/{shadows,custom-shadows}.ts`
      // themselves: MUI's stock 25-level `theme.shadows` and this library's
      // `theme.customShadows` (already backing `accordion`,
      // `floating-side-nav`, `spine-connector`, `phase-warning-popover`,
      // `public-nav`, `quote-card`, `metric-card` directly) both retint from
      // `grey['500Channel']` in light mode.
      shadows: shadows.light,
      customShadows: customShadows.light,
      // `opacity` — required at runtime by several newly-wired
      // overrides that read `theme.vars.opacity.*` directly (e.g.
      // `button-fab`'s `soft`/`outlined` variants read
      // `opacity.soft.bg`/`soft.hoverBg`/`outlined.border`). Unlike
      // `shadows`/`customShadows` above, `tokens/opacity.ts`
      // exports a single shared object rather than separate light/dark
      // variants, so the same object is spread into both colour schemes
      // here — same shared-token pattern as `grey`/`shared` in `palette`
      // above. Left unset, MUI's own `extendTheme()` still supplies its
      // stock opacity defaults, but every extra token this library defines
      // (`filled`, `outlined`, `soft`) resolves to `undefined` at runtime,
      // throwing wherever an override reads a sub-key of it directly (e.g.
      // `theme.vars.opacity.soft.bg`).
      opacity
    },
    dark: {
      palette: {
        primary: { main: GISELLE_PRIMARY_DARK_MAIN },
        secondary: { main: GISELLE_SECONDARY_MAIN },
        info: { main: "#29B6F6" },
        success: { main: "#66BB6A" },
        warning: { main: "#FFA726" },
        error: { main: "#F44336" },
        // See the light scheme's own note above — same `common` with its channels.
        common,
        grey,
        // See the light scheme's own note above — same shared-token source,
        // unchanged between light and dark.
        shared: extendPalette.shared,
        // See the light scheme's own note above — same divider source; the
        // reference uses the same value in dark mode too (stock MUI would
        // otherwise use `rgba(255, 255, 255, 0.12)` / `rgba(81, 81, 81, 1)`).
        divider,
        TableCell: { border: divider },
        // See the light scheme's own note above — same missing-token fix,
        // dark-mode value.
        background: background.dark,
        // See the light scheme's own note above — same `text` export, dark
        // variant: `common.white` for primary, `grey[400]` for secondary and
        // `grey[500]` for disabled, the closest greys to MUI's white-alpha
        // defaults.
        text: text.dark,
        // See the light scheme's note on `action`; `grey[500]` mirrors `text.secondary` in dark mode.
        action: { active: grey[500], selectedOpacity: INTERACTIVE_STATE_SELECTED_TINT }
      },
      // Black-tinted in dark mode — same tint source as `common.blackChannel`
      // used by both `tokens/shadows.ts` and
      // `tokens/shadows.ts`.
      shadows: shadows.dark,
      customShadows: customShadows.dark,
      // See the light scheme's own note above — same shared-token source,
      // unchanged between light and dark.
      opacity
    }
  },
  // All 40 Giselle component overrides are now wired here: `accordion`
  // (`./overrides/accordion`) and `chip` (`./overrides/chip`), plus the 38
  // other overrides —
  // appbar, avatar, button, button-icon, card, checkbox, dialog, drawer,
  // link, list, paper, progress, slider, stack, svg-icon, switch, tooltip,
  // alert, autocomplete, backdrop, badge, breadcrumbs, button-fab,
  // button-group, button-toggle, form, menu, pagination, popover, radio,
  // rating, select, skeleton, stepper, table, tabs, text-field, and
  // mui-x-date-picker. Nothing from the original "not yet ported" list
  // remains unwired. `timeline` was first left out because it
  // targets `@mui/lab`, banned from the main bundle's runtime imports by
  // this repo's dependency-isolation gate, and nothing rendered a real lab
  // `Timeline` yet. It is wired now that a consumer does: its only
  // `@mui/lab` import is type-only (skipped by the gate, erased from
  // `dist/`), so apps without `@mui/lab` are unaffected. See
  // `./overrides/timeline`'s own header.
  //
  // `paper`'s own `MuiPaper.defaultProps.elevation: 0` (spread below)
  // supersedes the standalone `elevation: 0` override this file used to set
  // directly for `MuiAccordion`'s sake — `Accordion` is built on `Paper`
  // internally and inherits its stock elevation-1 shadow unless the theme
  // says otherwise, confirmed via a live computed-style comparison
  // (Storybook showed a real box-shadow, the reference app's own rendered
  // accordion showed `none`). `./overrides/paper`'s own file generalizes
  // that same, already-verified default to `Paper` at large, so the one-off
  // here is no longer needed once `paper` is spread into `components`.
  //
  // Note: `paper.tsx`'s `outlined` slot and `text-field.tsx`'s
  // `MuiOutlinedInput` both read `theme.vars.palette.shared.*` tokens
  // declared by `SharedPaletteTokens` (`tokens/palette.ts`).
  // That runtime value (`extendPalette.shared`) is spread into both
  // `colorSchemes.*.palette` above — required, not optional: leaving it unset
  // throws when a matching component renders.
  components: {
    ...accordion,
    ...chip,
    ...alert,
    ...appBar,
    ...autocomplete,
    ...avatar,
    ...backdrop,
    ...badge,
    ...breadcrumbs,
    ...button,
    ...buttonFab,
    ...buttonGroup,
    ...iconButton,
    ...toggleButton,
    ...card,
    ...checkbox,
    ...dialog,
    ...drawer,
    ...form,
    ...link,
    ...list,
    ...menu,
    ...muiXDatePicker,
    ...pagination,
    ...paper,
    ...popover,
    ...progress,
    ...radio,
    ...rating,
    ...select,
    ...skeleton,
    ...slider,
    ...stack,
    ...stepper,
    ...svgIcon,
    ...switches,
    ...table,
    ...tabs,
    ...textField,
    ...timeline,
    ...tooltip,
    // The interactive-state standard's global focus ring and `Mui-selected` rule (`./overrides/state-classes`),
    // drawn from `theme.giselle.states`.
    ...stateClasses
  },
  // The reference app's own theme sets this (see its create-theme.ts) — never
  // ported here, so every relative `borderRadius: N` sx value in this library
  // (accordion's own included) has been rendering at half the intended
  // roundedness this whole time: MUI's `sx` multiplies a bare `borderRadius`
  // number by `theme.shape.borderRadius`, and with this left unset it silently
  // fell back to MUI's own default of 4. Confirmed directly against a live
  // render of the reference app's FAQ accordion: 16px there,
  // 8px here, same `borderRadius: 2` sx in both. This affects every component
  // using relative border-radius, not just the accordion — a real, if
  // broader, correctness fix rather than scope creep for this ticket.
  shape: { borderRadius: 8 },
  // `mixins` — required at runtime by several newly-wired
  // overrides that call `theme.mixins.*` directly (e.g. `autocomplete`'s
  // `theme.mixins.glassSurface`/`theme.mixins.menuRow`); left unset,
  // those calls throw `theme.mixins.<name> is not a function`. Not scoped
  // per colour scheme — same as `shape` above, `mixins` lives at the root
  // of `ThemeOptions`, not under `colorSchemes.*`.
  mixins,
  // `typography` — this was never wired in at all until now, unlike
  // `mixins`/`customShadows` above. Not a narrow gap: `theme.typography` had
  // been resolving to MUI's plain stock defaults everywhere, silently, for
  // every component in this library — confirmed live in Storybook before
  // this fix (`h2` rendered as `Roboto, Helvetica, Arial, sans-serif` at
  // `fontWeight: 300`, not the brand's own `Public Sans Variable`/`Barlow`
  // at `fontWeightBold`/700 that `tokens/typography.ts`
  // defines). This also explains a real, separate bug found while working on
  // `TestimonialsWallSection`: `theme.typography.fontWeightSemiBold`,
  // referenced directly by several existing overrides (`tabs`, `pagination`,
  // `alert`, `form`), always resolved to `undefined` at runtime. Not scoped
  // per colour scheme — same as `shape`/`mixins` above, `typography` lives
  // at the root of `ThemeOptions`.
  typography
};
var giselleTheme = withInteractiveStates((0, import_styles4.extendTheme)(giselleThemeOptions));

// src/utils/theme/layout-vars/layout-vars.ts
var LAYOUT_HEADER_MOBILE_HEIGHT_VAR = "--layout-header-mobile-height";
var LAYOUT_HEADER_DESKTOP_HEIGHT_VAR = "--layout-header-desktop-height";
var layoutHeaderHeightDefaults = {
  [LAYOUT_HEADER_MOBILE_HEIGHT_VAR]: "64px",
  [LAYOUT_HEADER_DESKTOP_HEIGHT_VAR]: "72px"
};

// src/components/theming/theme-provider/giselle/default-mode-context.ts
var import_react3 = require("react");
var GiselleDefaultModeContext = (0, import_react3.createContext)("system");
function useGiselleDefaultMode() {
  return (0, import_react3.useContext)(GiselleDefaultModeContext);
}

// src/components/theming/theme-provider/giselle/mode-storage-manager.ts
var import_react_dom = require("react-dom");
var modeStorageManager = ({ key, storageWindow }) => {
  const target = storageWindow ?? (typeof window === "undefined" ? void 0 : window);
  const read = () => {
    try {
      return target?.localStorage.getItem(key) ?? null;
    } catch {
      return null;
    }
  };
  return {
    get(defaultValue) {
      if (typeof window === "undefined") return void 0;
      return read() || defaultValue;
    },
    set(value) {
      try {
        target?.localStorage.setItem(key, value);
      } catch {
      }
    },
    subscribe(handler) {
      if (!target) return () => {
      };
      const listener = (event) => {
        if (event.key === key) (0, import_react_dom.flushSync)(() => handler(read()));
      };
      target.addEventListener("storage", listener);
      return () => target.removeEventListener("storage", listener);
    }
  };
};

// src/components/theming/theme-provider/giselle/giselle.tsx
var import_jsx_runtime6 = require("react/jsx-runtime");
function GiselleThemeProvider({
  children,
  themeOverrides,
  theme,
  defaultMode = "system",
  modeStorageKey,
  colorSchemeStorageKey
}) {
  const resolvedTheme = (0, import_react4.useMemo)(() => {
    if (theme) return withInteractiveStates(theme);
    return themeOverrides ? withInteractiveStates((0, import_styles5.extendTheme)(giselleThemeOptions, themeOverrides)) : giselleTheme;
  }, [theme, themeOverrides]);
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
    import_styles5.ThemeProvider,
    {
      theme: resolvedTheme,
      defaultMode,
      modeStorageKey,
      colorSchemeStorageKey,
      storageManager: modeStorageManager,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_CssBaseline.default, {}),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_GlobalStyles.default, { styles: { ":root": layoutHeaderHeightDefaults } }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(GiselleDefaultModeContext.Provider, { value: defaultMode, children })
      ]
    }
  );
}

// src/components/theming/settings-drawer/settings-drawer.tsx
var import_react18 = require("react");
var import_Badge = __toESM(require("@mui/material/Badge"), 1);
var import_Box6 = __toESM(require("@mui/material/Box"), 1);
var import_Chip2 = __toESM(require("@mui/material/Chip"), 1);
var import_Drawer = __toESM(require("@mui/material/Drawer"), 1);
var import_IconButton3 = __toESM(require("@mui/material/IconButton"), 1);
var import_Tooltip3 = __toESM(require("@mui/material/Tooltip"), 1);
var import_Typography4 = __toESM(require("@mui/material/Typography"), 1);
var import_styles8 = require("@mui/material/styles");

// src/components/material/input/toggle-card/toggle-card.tsx
var import_react9 = __toESM(require("react"), 1);
var import_Box3 = __toESM(require("@mui/material/Box"), 1);
var import_Switch2 = __toESM(require("@mui/material/Switch"), 1);
var import_SvgIcon3 = __toESM(require("@mui/material/SvgIcon"), 1);
var import_Tooltip = __toESM(require("@mui/material/Tooltip"), 1);
var import_Typography = __toESM(require("@mui/material/Typography"), 1);

// src/components/material/surfaces/card/selectable/selectable-card.tsx
var import_ButtonBase = __toESM(require("@mui/material/ButtonBase"), 1);

// src/components/theming/interactive-states/state-group/state-group.tsx
var import_react6 = require("react");

// src/components/theming/interactive-states/state-group/state-group-context.ts
var import_react5 = require("react");
var StateGroupContext = (0, import_react5.createContext)(null);

// src/components/theming/interactive-states/state-group/state-group.tsx
var import_jsx_runtime7 = require("react/jsx-runtime");
function StateGroup({ current = null, active = true, children }) {
  const value = (0, import_react6.useMemo)(() => ({ current, active }), [current, active]);
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(StateGroupContext.Provider, { value, children });
}
StateGroup.displayName = "StateGroup";

// src/components/theming/interactive-states/state-group/use-state-group-member.ts
var import_react7 = require("react");
function useStateGroupMember(id) {
  const group = (0, import_react7.useContext)(StateGroupContext);
  if (!group || group.current == null) return { current: false, dimmed: false };
  const current = group.current === id;
  return { current, dimmed: group.active && !current };
}

// src/components/theming/interactive-states/state-slot/state-slot.tsx
var import_react8 = require("react");
var import_Box2 = __toESM(require("@mui/material/Box"), 1);

// src/utils/theme/to-sx-array/to-sx-array.ts
function toSxArray(sx) {
  if (Array.isArray(sx)) return sx;
  return sx ? [sx] : [];
}

// src/components/theming/interactive-states/state-slot/state-slot.styles.ts
function stateSlotSx({ current, dimmed }) {
  return (theme) => {
    const state = { ...interactiveStateSx({ current, dimmed })(theme) };
    const hover = { ...state["&:hover"] };
    delete state["&:focus-visible"];
    delete state["&:active"];
    delete hover.backgroundImage;
    return {
      display: "grid",
      position: "relative",
      width: 1,
      minWidth: 0,
      borderRadius: 2,
      ...state,
      "&:hover": hover,
      ...dimmed && !current && {
        "&:has(:focus-visible)": { "&::after": { backgroundColor: "transparent" } }
      }
    };
  };
}

// src/components/theming/interactive-states/state-slot/state-slot.tsx
var import_jsx_runtime8 = require("react/jsx-runtime");
var StateSlot = (0, import_react8.forwardRef)(function StateSlot2({ memberId, sx, children, ...other }, ref) {
  const slotSx = stateSlotSx(useStateGroupMember(memberId));
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_Box2.default, { ref, sx: [slotSx, ...toSxArray(sx)], ...other, children });
});
StateSlot.displayName = "StateSlot";

// src/components/material/surfaces/card/selectable/selectable-card.styles.ts
var selectableCardSx = (options) => (theme) => ({
  // --- Layout reset (ButtonBase is inline-flex by default) ---
  display: "block",
  width: "100%",
  textAlign: "left",
  // --- Paper-like surface ---
  padding: theme.spacing(2.5),
  borderRadius: theme.spacing(1.5),
  position: "relative",
  overflow: "hidden",
  // Contains the MUI ripple within the border-radius
  border: `1px solid ${theme.vars.palette.divider}`,
  backgroundColor: theme.vars.palette.background.paper,
  // Set explicitly so the content colour never depends on where the card is mounted; selected recolours it.
  color: theme.vars.palette.text.primary,
  cursor: "pointer",
  // --- Every interactive state, from the tokens ---
  ...interactiveStateSx(options)(theme)
});

// src/components/material/surfaces/card/selectable/selectable-card.tsx
var import_jsx_runtime9 = require("react/jsx-runtime");
var NOT_IN_GROUP = { current: false, dimmed: false };
function SelectableCard({
  selected = false,
  disabled: disabled2 = false,
  stateGroupId,
  children,
  sx,
  ...other
}) {
  const member = useStateGroupMember(stateGroupId ?? "");
  const { current, dimmed } = stateGroupId == null ? NOT_IN_GROUP : member;
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
    import_ButtonBase.default,
    {
      disabled: disabled2,
      "aria-pressed": selected,
      sx: [
        selectableCardSx({ selected, current, dimmed, disabled: disabled2 }),
        ...Array.isArray(sx) ? sx : [sx]
      ],
      ...other,
      children
    }
  );
}

// src/components/material/input/toggle-card/toggle-card.styles.ts
var toggleCardColumnSx = {
  display: "flex",
  flexDirection: "column",
  gap: 3,
  width: "100%"
};
var toggleCardTopRowSx = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  width: "100%"
};
var toggleCardIconSx = () => () => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
  color: "inherit"
});
var toggleCardLabelRowSx = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 0.5,
  width: "100%",
  minWidth: 0
};
var toggleCardLabelTextSx = {
  flexGrow: 1,
  minWidth: 0,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap"
};
var toggleCardInfoIconSx = () => (theme) => ({
  flexShrink: 0,
  fontSize: "1rem",
  color: theme.vars.palette.text.disabled,
  cursor: "help"
});
var toggleCardActionSx = {
  display: "flex",
  alignItems: "center",
  flexShrink: 0
};
var toggleCardDefaultSwitchSx = {
  pointerEvents: "none"
};

// src/components/material/input/toggle-card/toggle-card.tsx
var import_jsx_runtime10 = require("react/jsx-runtime");
function InfoAffordanceIcon() {
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
    import_SvgIcon3.default,
    {
      sx: toggleCardInfoIconSx(),
      viewBox: "0 0 24 24",
      "aria-hidden": "true",
      "data-testid": "toggle-card-info-icon",
      children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("path", { d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" })
    }
  );
}
var ToggleCard = import_react9.default.forwardRef(function ToggleCard2({
  icon,
  label,
  selected = false,
  disabled: disabled2,
  tooltip: tooltip2,
  action,
  onClick,
  sx,
  ...other
}, ref) {
  const handleClick = (0, import_react9.useCallback)(
    (event) => {
      if (disabled2) return;
      onClick?.(event);
    },
    [disabled2, onClick]
  );
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
    SelectableCard,
    {
      ref,
      selected,
      disabled: disabled2,
      onClick: handleClick,
      sx,
      ...other,
      children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_Box3.default, { sx: toggleCardColumnSx, children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_Box3.default, { sx: toggleCardTopRowSx, children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_Box3.default, { sx: toggleCardIconSx(), "aria-hidden": "true", children: icon }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_Box3.default, { sx: toggleCardActionSx, children: action ?? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
            import_Switch2.default,
            {
              checked: selected,
              disabled: disabled2,
              size: "small",
              tabIndex: -1,
              slotProps: {
                input: { "aria-hidden": true }
              },
              sx: toggleCardDefaultSwitchSx
            }
          ) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_Box3.default, { sx: toggleCardLabelRowSx, children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_Typography.default, { variant: "subtitle2", sx: toggleCardLabelTextSx, children: label }),
          tooltip2 ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_Tooltip.default, { title: tooltip2, arrow: true, children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { tabIndex: 0, "aria-label": tooltip2, children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(InfoAffordanceIcon, {}) }) }) : null
        ] })
      ] })
    }
  );
});
ToggleCard.displayName = "ToggleCard";

// src/components/material/layout/titled-block/titled-block.tsx
var import_react10 = __toESM(require("react"), 1);
var import_Box4 = __toESM(require("@mui/material/Box"), 1);
var import_IconButton = __toESM(require("@mui/material/IconButton"), 1);
var import_Typography2 = __toESM(require("@mui/material/Typography"), 1);

// src/components/material/layout/titled-block/titled-block.const.ts
var TITLED_BLOCK_SPACING = {
  small: { blockGap: 1, headerGap: 1, padding: 1.5, titleVariant: "subtitle2" },
  large: { blockGap: 1.5, headerGap: 1.5, padding: 2.5, titleVariant: "subtitle1" }
};
var RESET_ICON_SIZE = 16;

// src/components/material/layout/titled-block/titled-block.defaults.tsx
var import_jsx_runtime11 = require("react/jsx-runtime");
var DEFAULT_RESET_ICON = /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(GiselleIcon, { icon: "solar:restart-bold", width: RESET_ICON_SIZE, "aria-hidden": "true" });

// src/components/material/layout/titled-block/titled-block.styles.ts
var rootSx = (size) => (theme) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(TITLED_BLOCK_SPACING[size].blockGap),
  padding: theme.spacing(TITLED_BLOCK_SPACING[size].padding),
  borderRadius: 1,
  border: "1px solid",
  borderColor: "divider"
});
var headerSx = (size) => (theme) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.spacing(TITLED_BLOCK_SPACING[size].headerGap)
});
var resetButtonSx = (theme) => {
  const states = resolveInteractiveStates(theme);
  return {
    color: "text.secondary",
    "&:hover": { backgroundColor: states.hover.backgroundColor },
    "&:focus-visible, &.Mui-focusVisible": { ...states.focusRing }
  };
};

// src/utils/is-deep-equal/is-deep-equal.ts
function isDeepEqual(a, b) {
  if (a === b) return true;
  if (a === null || b === null) return false;
  if (typeof a !== typeof b) return false;
  if (Array.isArray(a)) {
    if (!Array.isArray(b)) return false;
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if (!isDeepEqual(a[i], b[i])) return false;
    }
    return true;
  }
  if (typeof a === "object") {
    if (Array.isArray(b)) return false;
    const objA = a;
    const objB = b;
    const keysA = Object.keys(objA);
    const keysB = Object.keys(objB);
    if (keysA.length !== keysB.length) return false;
    for (const key of keysA) {
      if (!Object.prototype.hasOwnProperty.call(objB, key)) return false;
      if (!isDeepEqual(objA[key], objB[key])) return false;
    }
    return true;
  }
  return false;
}

// src/components/material/layout/titled-block/titled-block.utils.ts
function computeCanReset(value, defaultValue, onReset) {
  return Boolean(onReset) && !isDeepEqual(value, defaultValue);
}

// src/components/material/layout/titled-block/titled-block.tsx
var import_jsx_runtime12 = require("react/jsx-runtime");
var TitledBlock = import_react10.default.forwardRef(function TitledBlock2({
  title,
  children,
  size = "small",
  value,
  defaultValue,
  onReset,
  resetIcon = DEFAULT_RESET_ICON,
  resetLabel = "Reset",
  sx,
  ...other
}, ref) {
  const canReset = computeCanReset(value, defaultValue, onReset);
  const { titleVariant } = TITLED_BLOCK_SPACING[size];
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_Box4.default, { ref, sx: [rootSx(size), ...Array.isArray(sx) ? sx : [sx]], ...other, children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_Box4.default, { sx: headerSx(size), children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_Typography2.default, { variant: titleVariant, component: "h3", children: title }),
      canReset && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_IconButton.default, { size: "small", onClick: onReset, "aria-label": resetLabel, sx: resetButtonSx, children: resetIcon })
    ] }),
    children
  ] });
});
TitledBlock.displayName = "TitledBlock";

// src/components/material/input/option-list/option-list.tsx
var import_react11 = __toESM(require("react"), 1);
var import_Box5 = __toESM(require("@mui/material/Box"), 1);
var import_Typography3 = __toESM(require("@mui/material/Typography"), 1);

// src/components/material/input/option-list/option-list.utils.ts
function isValidHexColor(value) {
  return /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(value);
}

// src/components/material/input/option-list/option-list.styles.ts
var optionListRootSx = (columns) => () => ({
  display: "grid",
  gap: 1.5,
  gridTemplateColumns: `repeat(${columns}, 1fr)`
});
var optionListIconCardSx = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 1
};
var optionListSwatchIconSx = (color) => (theme) => ({
  color: isValidHexColor(color) ? color : theme.vars.palette.grey[500]
});

// src/components/material/input/option-list/option-list.tsx
var import_jsx_runtime13 = require("react/jsx-runtime");
var OptionList = import_react11.default.forwardRef(function OptionList2({ options, value, onChange, columns = 3, sx, ...other }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_Box5.default, { ref, sx: [optionListRootSx(columns), ...Array.isArray(sx) ? sx : [sx]], ...other, children: options.map((option) => {
    const selected = option.id === value;
    if (option.kind === "swatch") {
      return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
        SelectableCard,
        {
          stateGroupId: option.id,
          selected,
          "aria-label": option.label,
          onClick: () => onChange(option.id),
          children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_Box5.default, { component: "span", "aria-hidden": "true", sx: optionListSwatchIconSx(option.color), children: option.icon })
        },
        option.id
      );
    }
    if (option.kind === "icon") {
      return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
        SelectableCard,
        {
          stateGroupId: option.id,
          selected,
          "aria-label": option.label,
          onClick: () => onChange(option.id),
          sx: [optionListIconCardSx, ...toSxArray(option.sx)],
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { "aria-hidden": "true", children: option.icon }),
            !option.hideCaption && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_Typography3.default, { variant: "caption", children: option.label })
          ]
        },
        option.id
      );
    }
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
      SelectableCard,
      {
        stateGroupId: option.id,
        selected,
        onClick: () => onChange(option.id),
        children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_Typography3.default, { variant: "body2", children: option.label })
      },
      option.id
    );
  }) });
});
OptionList.displayName = "OptionList";

// src/components/material/input/font-family-options/font-family-options.tsx
var import_react12 = require("react");

// src/components/material/input/font-family-options/font-family-options.const.ts
var FONT_FAMILY_OPTIONS_VARIABLE_SUFFIX = " Variable";
var FONT_FAMILY_OPTIONS_FALLBACK_STACK = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
var FONT_FAMILY_OPTIONS_COLUMNS = 2;

// src/components/material/input/font-family-options/font-family-options.utils.ts
function stripVariableSuffix(fontFamily) {
  return fontFamily.endsWith(FONT_FAMILY_OPTIONS_VARIABLE_SUFFIX) ? fontFamily.slice(0, -FONT_FAMILY_OPTIONS_VARIABLE_SUFFIX.length) : fontFamily;
}
function escapeFontName(fontFamily) {
  return fontFamily.replace(/[;{}\r\n\f]/g, "").replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}
function buildFontFamilyValue(fontFamily) {
  const name = escapeFontName(fontFamily);
  return name ? `"${name}", ${FONT_FAMILY_OPTIONS_FALLBACK_STACK}` : FONT_FAMILY_OPTIONS_FALLBACK_STACK;
}

// src/components/material/input/font-family-options/font-family-options.styles.ts
var optionCssFontFamilySx = (fontFamily) => (theme) => ({
  fontFamily,
  fontSize: theme.typography.pxToRem(12),
  flexDirection: "column",
  gap: 0.75,
  paddingBlock: 2
});
var optionFontFamilySx = (name) => optionCssFontFamilySx(buildFontFamilyValue(name));

// src/components/material/input/font-family-options/font-family-options.tsx
var import_jsx_runtime14 = require("react/jsx-runtime");
var FontFamilyOptions = (0, import_react12.forwardRef)(function FontFamilyOptions2({ options, icon, value, onChangeOption, sx, ...other }, ref) {
  const items = options.map(
    (option) => typeof option === "string" ? {
      id: option,
      kind: "icon",
      icon,
      label: stripVariableSuffix(option),
      sx: optionFontFamilySx(option)
    } : {
      id: option.value,
      kind: "icon",
      icon,
      label: option.label,
      sx: optionCssFontFamilySx(option.fontFamily)
    }
  );
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
    OptionList,
    {
      ref,
      options: items,
      value,
      onChange: onChangeOption,
      columns: FONT_FAMILY_OPTIONS_COLUMNS,
      sx,
      ...other
    }
  );
});
FontFamilyOptions.displayName = "FontFamilyOptions";

// src/components/material/input/font-size-slider/font-size-slider.tsx
var import_react13 = require("react");
var import_Slider2 = __toESM(require("@mui/material/Slider"), 1);

// src/components/material/input/font-size-slider/font-size-slider.styles.ts
var rootSx2 = (theme) => {
  const { hover, pressed, focusRing } = resolveInteractiveStates(theme);
  const restShadow = theme.shadows[1];
  const wash = (colour) => `linear-gradient(${colour}, ${colour})`;
  return {
    "& .MuiSlider-rail": {
      opacity: 1,
      backgroundColor: theme.vars.palette.action.disabledBackground
    },
    "& .MuiSlider-track": {
      border: "none",
      backgroundImage: `linear-gradient(90deg, ${theme.vars.palette.primary.light}, ${theme.vars.palette.primary.main})`
    },
    "& .MuiSlider-thumb": {
      backgroundColor: theme.vars.palette.primary.main,
      "&:hover": {
        boxShadow: restShadow,
        backgroundImage: wash(hover.backgroundColor),
        "@media (hover: none)": { backgroundImage: "none" }
      },
      "&.Mui-focusVisible": { boxShadow: restShadow, ...focusRing },
      "&.Mui-active": { boxShadow: restShadow, backgroundImage: wash(pressed.backgroundColor) }
    },
    "& .MuiSlider-valueLabel": {
      backgroundColor: theme.vars.palette.primary.main
    }
  };
};

// src/components/material/input/font-size-slider/font-size-slider.const.ts
var FONT_SIZE_SLIDER_DEFAULT_MIN = 12;
var FONT_SIZE_SLIDER_DEFAULT_MAX = 24;

// src/components/material/input/font-size-slider/font-size-slider.utils.ts
function formatValueLabel(value) {
  return `${value}px`;
}

// src/components/material/input/font-size-slider/font-size-slider.tsx
var import_jsx_runtime15 = require("react/jsx-runtime");
var FontSizeSlider = (0, import_react13.forwardRef)(function FontSizeSlider2({
  value,
  onChange,
  min = FONT_SIZE_SLIDER_DEFAULT_MIN,
  max = FONT_SIZE_SLIDER_DEFAULT_MAX,
  sx,
  ...other
}, ref) {
  const handleChange = (0, import_react13.useCallback)(
    (_event, newValue) => {
      onChange(Array.isArray(newValue) ? newValue[0] : newValue);
    },
    [onChange]
  );
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
    import_Slider2.default,
    {
      ref,
      value,
      onChange: handleChange,
      min,
      max,
      valueLabelDisplay: "on",
      valueLabelFormat: formatValueLabel,
      sx: [rootSx2, ...Array.isArray(sx) ? sx : [sx]],
      ...other
    }
  );
});
FontSizeSlider.displayName = "FontSizeSlider";

// src/components/theming/settings-provider/settings-context.ts
var import_react14 = require("react");
var GiselleSettingsContext = (0, import_react14.createContext)(null);
function useGiselleSettings() {
  const ctx = (0, import_react14.useContext)(GiselleSettingsContext);
  if (ctx === null) {
    throw new Error("useGiselleSettings must be called within a <GiselleSettingsProvider>.");
  }
  return ctx;
}

// src/components/theming/settings-provider/standard-settings/standard-settings.const.ts
var serifStack = (family) => `"${family}", Georgia, "Times New Roman", serif`;
var fontStack2 = (family) => `"${family}", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"`;
var GISELLE_STANDARD_SETTINGS_VERSION = "1";
var GISELLE_SETTINGS_STORAGE_KEY = "giselle-settings";
var GISELLE_FONT_SIZE_RANGE = { min: 12, max: 20, step: 1 };
var GISELLE_COLOR_PRESETS = {
  preset1: { label: "Cyan", ...shadesOf("#0A8BE8") },
  preset2: { label: "Purple", ...shadesOf("#7438D6") },
  preset3: { label: "Blue", ...shadesOf("#0F66E2") },
  preset4: { label: "Orange", ...shadesOf("#F9A630") },
  preset5: { label: "Red", ...shadesOf("#F7333A") }
};
var GISELLE_FONT_OPTIONS = [
  {
    id: "public-sans",
    label: "Public Sans",
    fontFamily: primaryFontStack
  },
  { id: "inter", label: "Inter", fontFamily: fontStack2("Inter") },
  { id: "dm-sans", label: "DM Sans", fontFamily: fontStack2("DM Sans") },
  { id: "source-serif", label: "Source Serif", fontFamily: serifStack("Source Serif 4") }
];
var GISELLE_DEFAULT_SETTINGS = {
  version: GISELLE_STANDARD_SETTINGS_VERSION,
  contrast: "default",
  direction: "ltr",
  compactLayout: true,
  navLayout: "vertical",
  navColor: "integrate",
  primaryColor: "default",
  fontFamily: "public-sans",
  fontSize: 16
};
var GISELLE_SETTINGS_CONFIG = {
  presets: GISELLE_COLOR_PRESETS,
  fonts: GISELLE_FONT_OPTIONS,
  defaultFontSize: GISELLE_DEFAULT_SETTINGS.fontSize,
  highContrastBackground: grey["200"]
};
var GISELLE_BODY_FONT_VAR = BODY_FONT_VARIABLE;

// src/components/theming/settings-drawer/color-preset-options/color-preset-options.tsx
var import_react15 = require("react");

// src/components/theming/settings-drawer/icons/icons.tsx
var import_SvgIcon4 = __toESM(require("@mui/material/SvgIcon"), 1);
var import_jsx_runtime16 = require("react/jsx-runtime");
function MoonIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_SvgIcon4.default, { viewBox: "0 0 24 24", ...props, children: /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("g", { fill: "currentColor", children: [
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
      "path",
      {
        fillRule: "evenodd",
        d: "M22 12.0004C22 17.5232 17.5228 22.0004 12 22.0004C10.8358 22.0004 9.71801 21.8014 8.67887 21.4357C8.24138 20.3772 8 19.217 8 18.0004C8 15.7792 8.80467 13.7459 10.1384 12.1762C11.31 13.8818 13.2744 15.0004 15.5 15.0004C17.8615 15.0004 19.9289 13.741 21.0672 11.8572C21.3065 11.4612 22 11.5377 22 12.0004Z",
        clipRule: "evenodd",
        opacity: ".5"
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("path", { d: "M2 12C2 16.3586 4.78852 20.0659 8.67887 21.4353C8.24138 20.3768 8 19.2166 8 18C8 15.7788 8.80467 13.7455 10.1384 12.1758C9.42027 11.1303 9 9.86422 9 8.5C9 6.13845 10.2594 4.07105 12.1432 2.93276C12.5392 2.69347 12.4627 2 12 2C6.47715 2 2 6.47715 2 12Z" })
  ] }) });
}
MoonIcon.displayName = "MoonIcon";
function ContrastIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_SvgIcon4.default, { viewBox: "0 0 24 24", ...props, children: /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("g", { fill: "currentColor", children: [
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
      "path",
      {
        fillRule: "evenodd",
        d: "M7.25 22C7.25 21.5858 7.58579 21.25 8 21.25H16C16.4142 21.25 16.75 21.5858 16.75 22C16.75 22.4142 16.4142 22.75 16 22.75H8C7.58579 22.75 7.25 22.4142 7.25 22Z",
        clipRule: "evenodd"
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
      "path",
      {
        fillRule: "evenodd",
        d: "M12 1.25C12.4142 1.25 12.75 1.58579 12.75 2V3C12.75 3.41421 12.4142 3.75 12 3.75C11.5858 3.75 11.25 3.41421 11.25 3V2C11.25 1.58579 11.5858 1.25 12 1.25ZM1.25 12C1.25 11.5858 1.58579 11.25 2 11.25H3C3.41421 11.25 3.75 11.5858 3.75 12C3.75 12.4142 3.41421 12.75 3 12.75H2C1.58579 12.75 1.25 12.4142 1.25 12ZM20.25 12C20.25 11.5858 20.5858 11.25 21 11.25H22C22.4142 11.25 22.75 11.5858 22.75 12C22.75 12.4142 22.4142 12.75 22 12.75H21C20.5858 12.75 20.25 12.4142 20.25 12Z",
        clipRule: "evenodd"
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
      "path",
      {
        fillRule: "evenodd",
        d: "M6.08267 15.25H2C1.58579 15.25 1.25 15.5858 1.25 16C1.25 16.4142 1.58579 16.75 2 16.75H22C22.4142 16.75 22.75 16.4142 22.75 16C22.75 15.5858 22.4142 15.25 22 15.25H17.9173H6.08267Z",
        clipRule: "evenodd"
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
      "path",
      {
        d: "M4.25 19C4.25 18.5858 4.58579 18.25 5 18.25H19C19.4142 18.25 19.75 18.5858 19.75 19C19.75 19.4142 19.4142 19.75 19 19.75H5C4.58579 19.75 4.25 19.4142 4.25 19Z",
        opacity: ".5"
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("g", { opacity: ".5", children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("path", { d: "M4.39838 4.39838C4.69127 4.10549 5.16615 4.10549 5.45904 4.39838L5.85188 4.79122C6.14477 5.08411 6.14477 5.55898 5.85188 5.85188C5.55898 6.14477 5.08411 6.14477 4.79122 5.85188L4.39838 5.45904C4.10549 5.16615 4.10549 4.69127 4.39838 4.39838Z" }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("path", { d: "M19.6009 4.39864C19.8938 4.69153 19.8938 5.16641 19.6009 5.4593L19.2081 5.85214C18.9152 6.14503 18.4403 6.14503 18.1474 5.85214C17.8545 5.55924 17.8545 5.08437 18.1474 4.79148L18.5402 4.39864C18.8331 4.10575 19.308 4.10575 19.6009 4.39864Z" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
      "path",
      {
        d: "M5.25 12C5.25 13.1778 5.5521 14.2858 6.08267 15.25H17.9173C18.4479 14.2858 18.75 13.1778 18.75 12C18.75 8.27208 15.7279 5.25 12 5.25C8.27208 5.25 5.25 8.27208 5.25 12Z",
        opacity: ".5"
      }
    )
  ] }) });
}
ContrastIcon.displayName = "ContrastIcon";
function AlignRightIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_SvgIcon4.default, { viewBox: "0 0 24 24", ...props, children: /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("g", { fill: "currentColor", children: [
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("path", { d: "M16.625 7.875C16.625 6.94039 16.625 6.47308 16.424 6.125C16.2924 5.89697 16.103 5.70762 15.875 5.57596C15.5269 5.375 15.0596 5.375 14.125 5.375L5.125 5.375C4.19038 5.375 3.72308 5.375 3.375 5.57596C3.14697 5.70761 2.95761 5.89697 2.82596 6.125C2.625 6.47308 2.625 6.94038 2.625 7.875C2.625 8.80962 2.625 9.27692 2.82596 9.625C2.95761 9.85303 3.14697 10.0424 3.375 10.174C3.72308 10.375 4.19038 10.375 5.125 10.375L14.125 10.375C15.0596 10.375 15.5269 10.375 15.875 10.174C16.103 10.0424 16.2924 9.85303 16.424 9.625C16.625 9.27692 16.625 8.80962 16.625 7.875Z" }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("path", { d: "M16.625 16.875C16.625 15.9404 16.625 15.4731 16.424 15.125C16.2924 14.897 16.103 14.7076 15.875 14.576C15.5269 14.375 15.0596 14.375 14.125 14.375H8.125C7.19038 14.375 6.72308 14.375 6.375 14.576C6.14697 14.7076 5.95761 14.897 5.82596 15.125C5.625 15.4731 5.625 15.9404 5.625 16.875C5.625 17.8096 5.625 18.2769 5.82596 18.625C5.95761 18.853 6.14697 19.0424 6.375 19.174C6.72308 19.375 7.19038 19.375 8.125 19.375H14.125C15.0596 19.375 15.5269 19.375 15.875 19.174C16.103 19.0424 16.2924 18.853 16.424 18.625C16.625 18.2769 16.625 17.8096 16.625 16.875Z" }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
      "path",
      {
        fillRule: "evenodd",
        d: "M20.625 23.125C20.2108 23.125 19.875 22.7892 19.875 22.375L19.875 2.375C19.875 1.96079 20.2108 1.625 20.625 1.625C21.0392 1.625 21.375 1.96079 21.375 2.375L21.375 22.375C21.375 22.7892 21.0392 23.125 20.625 23.125Z",
        clipRule: "evenodd",
        opacity: ".5"
      }
    )
  ] }) });
}
AlignRightIcon.displayName = "AlignRightIcon";
function CompactIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_SvgIcon4.default, { viewBox: "0 0 24 24", ...props, children: /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("g", { fill: "currentColor", children: [
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
      "path",
      {
        d: "M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z",
        opacity: ".5"
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("path", { d: "M13.7545 11.4451C13.448 11.1664 12.9737 11.189 12.695 11.4955C12.4164 11.802 12.439 12.2763 12.7455 12.555L14.06 13.75H8C7.58579 13.75 7.25 14.0858 7.25 14.5C7.25 14.9142 7.58579 15.25 8 15.25H14.06L12.7455 16.4451C12.439 16.7237 12.4164 17.198 12.695 17.5045C12.9737 17.811 13.448 17.8336 13.7545 17.555L16.5045 15.055C16.6609 14.9128 16.75 14.7113 16.75 14.5C16.75 14.2887 16.6609 14.0872 16.5045 13.9451L13.7545 11.4451Z" }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("path", { d: "M11.2545 7.55496C11.561 7.27633 11.5836 6.80199 11.305 6.4955C11.0263 6.18901 10.552 6.16642 10.2455 6.44505L7.4955 8.94505C7.33914 9.08719 7.25 9.2887 7.25 9.50001C7.25 9.71131 7.33914 9.91282 7.4955 10.055L10.2455 12.555C10.552 12.8336 11.0263 12.811 11.305 12.5045C11.5836 12.198 11.561 11.7237 11.2545 11.4451L9.93996 10.25H16C16.4142 10.25 16.75 9.91422 16.75 9.50001C16.75 9.08579 16.4142 8.75001 16 8.75001H9.93996L11.2545 7.55496Z" })
  ] }) });
}
CompactIcon.displayName = "CompactIcon";
function PresetSwatchIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_SvgIcon4.default, { viewBox: "0 0 24 24", ...props, children: [
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
      "path",
      {
        fill: "currentColor",
        fillRule: "evenodd",
        d: "M3.172 4.172C2 5.343 2 7.229 2 11v2c0 3.771 0 5.657 1.172 6.828S6.229 21 10 21h5V3h-5C6.229 3 4.343 3 3.172 4.172",
        clipRule: "evenodd",
        opacity: ".5"
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
      "path",
      {
        fill: "currentColor",
        d: "M5.5 9.25a.75.75 0 0 0 0 1.5h6a.75.75 0 0 0 0-1.5zm1 4a.75.75 0 0 0 0 1.5h4a.75.75 0 0 0 0-1.5zM22 13v-2c0-3.771 0-5.657-1.172-6.828c-.974-.975-3.192-1.139-5.828-1.166v17.988c2.636-.027 4.854-.191 5.828-1.166C22 18.657 22 16.771 22 13"
      }
    )
  ] });
}
PresetSwatchIcon.displayName = "PresetSwatchIcon";
function FontIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_SvgIcon4.default, { viewBox: "0 0 24 24", ...props, children: [
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
      "path",
      {
        fill: "currentColor",
        fillRule: "evenodd",
        d: "M8 2h-.066c-.886 0-1.65 0-2.262.082c-.655.088-1.284.287-1.793.797c-.51.51-.709 1.138-.797 1.793C3 5.284 3 6.048 3 6.934V7.95a1 1 0 1 0 2 0V7c0-.971.002-1.599.064-2.061c.059-.434.153-.57.229-.646s.212-.17.646-.229C6.4 4.002 7.029 4 8 4h8c.971 0 1.599.002 2.061.064c.434.059.57.153.646.229s.17.212.229.646C18.998 5.4 19 6.029 19 7v.95a1 1 0 1 0 2 0V6.934c0-.886 0-1.65-.082-2.262c-.088-.655-.287-1.284-.797-1.793c-.51-.51-1.138-.709-1.793-.797C17.716 2 16.952 2 16.066 2z",
        clipRule: "evenodd"
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("path", { fill: "currentColor", d: "M13 4h-2v16h2z", opacity: ".5" }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
      "path",
      {
        fill: "currentColor",
        fillRule: "evenodd",
        d: "M6 21a1 1 0 0 1 1-1h10a1 1 0 1 1 0 2H7a1 1 0 0 1-1-1",
        clipRule: "evenodd"
      }
    )
  ] });
}
FontIcon.displayName = "FontIcon";
function FullscreenIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_SvgIcon4.default, { viewBox: "0 0 24 24", ...props, children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
    "path",
    {
      fill: "currentColor",
      fillRule: "evenodd",
      d: "M11.9426 1.25H12.0574C14.3658 1.24999 16.1748 1.24998 17.5863 1.43975C19.031 1.63399 20.1711 2.03933 21.0659 2.93414C21.9607 3.82895 22.366 4.96897 22.5603 6.41371C22.75 7.82519 22.75 9.63423 22.75 11.9426V12.0574C22.75 14.3658 22.75 16.1748 22.5603 17.5863C22.366 19.031 21.9607 20.1711 21.0659 21.0659C20.1711 21.9607 19.031 22.366 17.5863 22.5603C16.1748 22.75 14.3658 22.75 12.0574 22.75H11.9426C9.63423 22.75 7.82519 22.75 6.41371 22.5603C4.96897 22.366 3.82895 21.9607 2.93414 21.0659C2.03933 20.1711 1.63399 19.031 1.43975 17.5863C1.24998 16.1748 1.24999 14.3658 1.25 12.0574V11.9426C1.24999 9.63423 1.24998 7.82519 1.43975 6.41371C1.63399 4.96897 2.03933 3.82895 2.93414 2.93414C3.82895 2.03933 4.96897 1.63399 6.41371 1.43975C7.82519 1.24998 9.63423 1.24999 11.9426 1.25ZM6.61358 2.92637C5.33517 3.09825 4.56445 3.42514 3.9948 3.9948C3.42514 4.56445 3.09825 5.33517 2.92637 6.61358C2.75159 7.91356 2.75 9.62177 2.75 12C2.75 14.3782 2.75159 16.0864 2.92637 17.3864C3.09825 18.6648 3.42514 19.4355 3.9948 20.0052C4.56445 20.5749 5.33517 20.9018 6.61358 21.0736C7.91356 21.2484 9.62177 21.25 12 21.25C14.3782 21.25 16.0864 21.2484 17.3864 21.0736C18.6648 20.9018 19.4355 20.5749 20.0052 20.0052C20.5749 19.4355 20.9018 18.6648 21.0736 17.3864C21.2484 16.0864 21.25 14.3782 21.25 12C21.25 9.62177 21.2484 7.91356 21.0736 6.61358C20.9018 5.33517 20.5749 4.56445 20.0052 3.9948C19.4355 3.42514 18.6648 3.09825 17.3864 2.92637C16.0864 2.75159 14.3782 2.75 12 2.75C9.62177 2.75 7.91356 2.75159 6.61358 2.92637ZM10.7474 5.99364C10.7509 6.40784 10.4179 6.74646 10.0038 6.74997C9.14788 6.75723 8.55011 6.7855 8.10037 6.8736C7.67158 6.95759 7.43423 7.08568 7.25996 7.25996C7.08568 7.43423 6.95759 7.67158 6.8736 8.10037C6.7855 8.55011 6.75723 9.14788 6.74997 10.0038C6.74646 10.4179 6.40784 10.7509 5.99364 10.7474C5.57944 10.7439 5.24652 10.4052 5.25003 9.99103C5.25724 9.14035 5.28357 8.41444 5.40157 7.81203C5.52367 7.18869 5.75316 6.64543 6.1993 6.1993C6.64543 5.75316 7.18869 5.52367 7.81203 5.40157C8.41444 5.28357 9.14035 5.25724 9.99103 5.25003C10.4052 5.24652 10.7439 5.57944 10.7474 5.99364ZM13.2502 5.99364C13.2537 5.57944 13.5923 5.24652 14.0065 5.25003C14.8572 5.25724 15.5831 5.28357 16.1855 5.40157C16.8089 5.52367 17.3521 5.75316 17.7983 6.1993C18.2444 6.64543 18.4739 7.18869 18.596 7.81203C18.714 8.41444 18.7403 9.14035 18.7475 9.99103C18.751 10.4052 18.4181 10.7439 18.0039 10.7474C17.5897 10.7509 17.2511 10.4179 17.2476 10.0038C17.2403 9.14788 17.2121 8.55011 17.124 8.10037C17.04 7.67158 16.9119 7.43423 16.7376 7.25996C16.5633 7.08568 16.326 6.95759 15.8972 6.8736C15.4475 6.7855 14.8497 6.75723 13.9938 6.74997C13.5796 6.74646 13.2467 6.40784 13.2502 5.99364ZM5.99364 13.2502C6.40784 13.2467 6.74646 13.5796 6.74997 13.9938C6.75723 14.8497 6.7855 15.4475 6.8736 15.8972C6.95759 16.326 7.08568 16.5633 7.25996 16.7376C7.43423 16.9119 7.67158 17.04 8.10037 17.124C8.55011 17.2121 9.14788 17.2403 10.0038 17.2476C10.4179 17.2511 10.7509 17.5897 10.7474 18.0039C10.7439 18.4181 10.4052 18.751 9.99103 18.7475C9.14035 18.7403 8.41444 18.714 7.81203 18.596C7.18869 18.4739 6.64543 18.2444 6.1993 17.7983C5.75316 17.3521 5.52367 16.8089 5.40157 16.1855C5.28357 15.5831 5.25724 14.8572 5.25003 14.0065C5.24652 13.5923 5.57944 13.2537 5.99364 13.2502ZM18.0039 13.2502C18.4181 13.2537 18.751 13.5923 18.7475 14.0065C18.7403 14.8572 18.714 15.5831 18.596 16.1855C18.4739 16.8089 18.2444 17.3521 17.7983 17.7983C17.3521 18.2444 16.8089 18.4739 16.1855 18.596C15.5831 18.714 14.8572 18.7403 14.0065 18.7475C13.5923 18.751 13.2537 18.4181 13.2502 18.0039C13.2467 17.5897 13.5796 17.2511 13.9938 17.2476C14.8497 17.2403 15.4475 17.2121 15.8972 17.124C16.326 17.04 16.5633 16.9119 16.7376 16.7376C16.9119 16.5633 17.04 16.326 17.124 15.8972C17.2121 15.4475 17.2403 14.8497 17.2476 13.9938C17.2511 13.5796 17.5897 13.2467 18.0039 13.2502Z",
      clipRule: "evenodd"
    }
  ) });
}
FullscreenIcon.displayName = "FullscreenIcon";
function ExitFullscreenIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_SvgIcon4.default, { viewBox: "0 0 24 24", ...props, children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
    "path",
    {
      fill: "currentColor",
      fillRule: "evenodd",
      d: "M11.9426 1.25H12.0574C14.3658 1.24999 16.1748 1.24998 17.5863 1.43975C19.031 1.63399 20.1711 2.03933 21.0659 2.93414C21.9607 3.82895 22.366 4.96897 22.5603 6.41371C22.75 7.82519 22.75 9.63423 22.75 11.9426V12.0574C22.75 14.3658 22.75 16.1748 22.5603 17.5863C22.366 19.031 21.9607 20.1711 21.0659 21.0659C20.1711 21.9607 19.031 22.366 17.5863 22.5603C16.1748 22.75 14.3658 22.75 12.0574 22.75H11.9426C9.63423 22.75 7.82519 22.75 6.41371 22.5603C4.96897 22.366 3.82895 21.9607 2.93414 21.0659C2.03933 20.1711 1.63399 19.031 1.43975 17.5863C1.24998 16.1748 1.24999 14.3658 1.25 12.0574V11.9426C1.24999 9.63423 1.24998 7.82519 1.43975 6.41371C1.63399 4.96897 2.03933 3.82895 2.93414 2.93414C3.82895 2.03933 4.96897 1.63399 6.41371 1.43975C7.82519 1.24998 9.63423 1.24999 11.9426 1.25ZM6.61358 2.92637C5.33517 3.09825 4.56445 3.42514 3.9948 3.9948C3.42514 4.56445 3.09825 5.33517 2.92637 6.61358C2.75159 7.91356 2.75 9.62177 2.75 12C2.75 14.3782 2.75159 16.0864 2.92637 17.3864C3.09825 18.6648 3.42514 19.4355 3.9948 20.0052C4.56445 20.5749 5.33517 20.9018 6.61358 21.0736C7.91356 21.2484 9.62177 21.25 12 21.25C14.3782 21.25 16.0864 21.2484 17.3864 21.0736C18.6648 20.9018 19.4355 20.5749 20.0052 20.0052C20.5749 19.4355 20.9018 18.6648 21.0736 17.3864C21.2484 16.0864 21.25 14.3782 21.25 12C21.25 9.62177 21.2484 7.91356 21.0736 6.61358C20.9018 5.33517 20.5749 4.56445 20.0052 3.9948C19.4355 3.42514 18.6648 3.09825 17.3864 2.92637C16.0864 2.75159 14.3782 2.75 12 2.75C9.62177 2.75 7.91356 2.75159 6.61358 2.92637ZM10.0039 5.25019C10.4181 5.25371 10.751 5.59233 10.7475 6.00653C10.7403 6.85721 10.714 7.58312 10.596 8.18553C10.4739 8.80887 10.2444 9.35213 9.79826 9.79826C9.35213 10.2444 8.80887 10.4739 8.18553 10.596C7.58312 10.714 6.85721 10.7403 6.00653 10.7475C5.59233 10.751 5.25371 10.4181 5.25019 10.0039C5.24668 9.58972 5.57961 9.2511 5.99381 9.24759C6.84968 9.24033 7.44745 9.21206 7.89719 9.12396C8.32598 9.03997 8.56333 8.91188 8.7376 8.7376C8.91188 8.56333 9.03997 8.32598 9.12396 7.89719C9.21206 7.44745 9.24033 6.84968 9.24759 5.99381C9.2511 5.57961 9.58972 5.24668 10.0039 5.25019ZM13.9936 5.25019C14.4078 5.24668 14.7465 5.57961 14.75 5.99381C14.7572 6.84968 14.7855 7.44745 14.8736 7.89719C14.9576 8.32598 15.0857 8.56333 15.26 8.7376C15.4342 8.91188 15.6716 9.03997 16.1004 9.12396C16.5501 9.21206 17.1479 9.24033 18.0038 9.24759C18.4179 9.2511 18.7509 9.58972 18.7474 10.0039C18.7439 10.4181 18.4052 10.751 17.991 10.7475C17.1403 10.7403 16.4144 10.714 15.812 10.596C15.1887 10.4739 14.6454 10.2444 14.1993 9.79826C13.7532 9.35213 13.5237 8.80887 13.4016 8.18553C13.2836 7.58312 13.2572 6.85721 13.25 6.00653C13.2465 5.59233 13.5794 5.25371 13.9936 5.25019ZM5.25019 13.9936C5.25371 13.5794 5.59233 13.2465 6.00653 13.25C6.85721 13.2572 7.58312 13.2836 8.18553 13.4016C8.80887 13.5237 9.35213 13.7532 9.79826 14.1993C10.2444 14.6454 10.4739 15.1887 10.596 15.812C10.714 16.4144 10.7403 17.1403 10.7475 17.991C10.751 18.4052 10.4181 18.7439 10.0039 18.7474C9.58972 18.7509 9.2511 18.4179 9.24759 18.0038C9.24033 17.1479 9.21206 16.5501 9.12396 16.1004C9.03997 15.6716 8.91188 15.4342 8.7376 15.26C8.56333 15.0857 8.32598 14.9576 7.89719 14.8736C7.44745 14.7855 6.84968 14.7572 5.99381 14.75C5.57961 14.7465 5.24668 14.4078 5.25019 13.9936ZM18.7474 13.9936C18.7509 14.4078 18.4179 14.7465 18.0038 14.75C17.1479 14.7572 16.5501 14.7855 16.1004 14.8736C15.6716 14.9576 15.4342 15.0857 15.26 15.26C15.0857 15.4342 14.9576 15.6716 14.8736 16.1004C14.7855 16.5501 14.7572 17.1479 14.75 18.0038C14.7465 18.4179 14.4078 18.7509 13.9936 18.7474C13.5794 18.7439 13.2465 18.4052 13.25 17.991C13.2572 17.1403 13.2836 16.4144 13.4016 15.812C13.5237 15.1887 13.7532 14.6454 14.1993 14.1993C14.6454 13.7532 15.1887 13.5237 15.812 13.4016C16.4144 13.2836 17.1403 13.2572 17.991 13.25C18.4052 13.2465 18.7439 13.5794 18.7474 13.9936Z",
      clipRule: "evenodd"
    }
  ) });
}
ExitFullscreenIcon.displayName = "ExitFullscreenIcon";
function RestartIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_SvgIcon4.default, { viewBox: "0 0 24 24", ...props, children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
    "path",
    {
      fill: "currentColor",
      d: "M18.2577 3.50828C18.538 3.62437 18.7207 3.89785 18.7207 4.20119V8.44383C18.7207 8.85805 18.3849 9.19383 17.9707 9.19383H13.728C13.4247 9.19383 13.1512 9.0111 13.0351 8.73085C12.9191 8.45059 12.9832 8.128 13.1977 7.9135L14.8007 6.3105C12.1674 5.20912 9.01606 5.7309 6.87348 7.87348C4.04217 10.7048 4.04217 15.2952 6.87348 18.1265C9.70478 20.9578 14.2952 20.9578 17.1265 18.1265C18.7727 16.4803 19.4622 14.2401 19.1935 12.0937C19.142 11.6827 19.4335 11.3078 19.8445 11.2563C20.2555 11.2049 20.6304 11.4963 20.6819 11.9073C21.0057 14.4934 20.1746 17.1997 18.1872 19.1872C14.7701 22.6043 9.2299 22.6043 5.81282 19.1872C2.39573 15.7701 2.39573 10.2299 5.81282 6.81282C8.55119 4.07444 12.6515 3.5312 15.9309 5.18028L17.4404 3.67086C17.6549 3.45637 17.9774 3.3922 18.2577 3.50828Z"
    }
  ) });
}
RestartIcon.displayName = "RestartIcon";
function CloseIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_SvgIcon4.default, { viewBox: "0 0 24 24", ...props, children: /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("g", { fill: "none", stroke: "currentColor", strokeWidth: "1.5", children: [
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("path", { strokeLinecap: "round", d: "M14.5 9.50002L9.5 14.5M9.49998 9.5L14.5 14.5" })
  ] }) });
}
CloseIcon.displayName = "CloseIcon";
function NavVerticalIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_SvgIcon4.default, { viewBox: "0 0 24 24", ...props, children: /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("g", { fill: "currentColor", children: [
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
      "path",
      {
        fillRule: "evenodd",
        d: "M3.17157 4.1716C2 5.34318 2 7.2288 2 11V13C2 16.7713 2 18.6569 3.17157 19.8285C4.34315 21 6.22876 21 10 21H14C14.0843 21 14.9176 21.0001 15 21.0001L15 3.00006C14.9176 3.00005 14.0843 3.00003 14 3.00003H10C6.22876 3.00003 4.34315 3.00003 3.17157 4.1716Z",
        clipRule: "evenodd",
        opacity: ".5"
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("path", { d: "M22 13V11C22 7.22876 22 5.34315 20.8284 4.17157C19.8541 3.19724 17.6359 3.03321 15 3.00559V20.9944C17.6359 20.9668 19.8541 20.8028 20.8284 19.8284C22 18.6569 22 16.7712 22 13Z" })
  ] }) });
}
NavVerticalIcon.displayName = "NavVerticalIcon";
function NavHorizontalIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_SvgIcon4.default, { viewBox: "0 0 24 24", ...props, children: /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("g", { fill: "currentColor", children: [
    /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("g", { opacity: ".5", children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("path", { d: "M5.5 16L5.5 8C5.5 6.34315 4.15685 5 2.5 5C2.22386 5 2 5.22386 2 5.5L2 18.5C2 18.7761 2.22386 19 2.5 19C4.15685 19 5.5 17.6569 5.5 16Z" }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("path", { d: "M18.5 8V16C18.5 17.6569 19.8431 19 21.5 19C21.7761 19 22 18.7761 22 18.5L22 5.5C22 5.22386 21.7761 5 21.5 5C19.8431 5 18.5 6.34315 18.5 8Z" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("path", { d: "M11.5 19C9.61438 19 8.67157 19 8.08579 18.4142C7.5 17.8284 7.5 16.8856 7.5 15L7.5 9C7.5 7.11438 7.5 6.17157 8.08579 5.58579C8.67157 5 9.61438 5 11.5 5L12.5 5C14.3856 5 15.3284 5 15.9142 5.58579C16.5 6.17157 16.5 7.11438 16.5 9V15C16.5 16.8856 16.5 17.8284 15.9142 18.4142C15.3284 19 14.3856 19 12.5 19H11.5Z" })
  ] }) });
}
NavHorizontalIcon.displayName = "NavHorizontalIcon";
function NavMiniIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_SvgIcon4.default, { viewBox: "0 0 24 24", ...props, children: /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("g", { fill: "currentColor", children: [
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
      "path",
      {
        fillRule: "evenodd",
        d: "M3.17157 4.1716C2 5.34318 2 7.2288 2 11V13C2 16.7713 2 18.6569 3.17157 19.8285C4.34315 21 6.22876 21 10 21H14C14.0843 21 14.9176 21.0001 15 21.0001L15 3.00006C14.9176 3.00005 14.0843 3.00003 14 3.00003H10C6.22876 3.00003 4.34315 3.00003 3.17157 4.1716Z",
        clipRule: "evenodd",
        opacity: ".5"
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("path", { d: "M22 13V11C22 7.22876 22 5.34315 20.8284 4.17157C19.8541 3.19724 17.6359 3.03321 15 3.00559V20.9944C17.6359 20.9668 19.8541 20.8028 20.8284 19.8284C22 18.6569 22 16.7712 22 13Z" }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("path", { d: "M9.26334 13.2977C9.65118 13.4432 9.84769 13.8755 9.70225 14.2633L8.20225 18.2633C8.05681 18.6511 7.6245 18.8476 7.23666 18.7022C6.84882 18.5568 6.65231 18.1245 6.79775 17.7366L8.29775 13.7366C8.44319 13.3488 8.8755 13.1523 9.26334 13.2977Z" }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("path", { d: "M6.53033 13.4696C6.82322 13.7625 6.82322 14.2374 6.53033 14.5303L6.06066 15L6.53033 15.4696C6.82322 15.7625 6.82322 16.2374 6.53033 16.5303C6.23744 16.8232 5.76256 16.8232 5.46967 16.5303L4.46967 15.5303C4.17678 15.2374 4.17678 14.7625 4.46967 14.4696L5.46967 13.4696C5.76256 13.1767 6.23744 13.1767 6.53033 13.4696Z" }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("path", { d: "M9.96967 15.4696C10.2626 15.1767 10.7374 15.1767 11.0303 15.4696L12.0303 16.4696C12.3232 16.7625 12.3232 17.2374 12.0303 17.5303L11.0303 18.5303C10.7374 18.8232 10.2626 18.8232 9.96967 18.5303C9.67678 18.2374 9.67678 17.7625 9.96967 17.4696L10.4393 17L9.96967 16.5303C9.67678 16.2374 9.67678 15.7625 9.96967 15.4696Z" })
  ] }) });
}
NavMiniIcon.displayName = "NavMiniIcon";
function NavIntegrateIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_SvgIcon4.default, { viewBox: "0 0 24 24", ...props, children: /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("g", { fill: "none", stroke: "currentColor", strokeWidth: "1.5", children: [
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("path", { d: "M2 11C2 7.22876 2 5.34315 3.17157 4.17157C4.34315 3 6.22876 3 10 3H14C17.7712 3 19.6569 3 20.8284 4.17157C22 5.34315 22 7.22876 22 11V13C22 16.7712 22 18.6569 20.8284 19.8284C19.6569 21 17.7712 21 14 21H10C6.22876 21 4.34315 21 3.17157 19.8284C2 18.6569 2 16.7712 2 13V11Z" }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("path", { strokeLinecap: "round", d: "M5.5 10H11.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("path", { strokeLinecap: "round", d: "M6.5 14H10.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("path", { strokeLinecap: "round", d: "M15 21L15 3" })
  ] }) });
}
NavIntegrateIcon.displayName = "NavIntegrateIcon";
function NavApparentIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_SvgIcon4.default, { viewBox: "0 0 24 24", ...props, children: /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("g", { fill: "currentColor", children: [
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("path", { d: "M22 11V13C22 16.7712 22 18.6569 20.8284 19.8284C19.8541 20.8028 18.3859 20.9668 15.75 20.9944V3.00559C18.3859 3.03321 19.8541 3.19724 20.8284 4.17157C22 5.34315 22 7.22876 22 11Z" }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
      "path",
      {
        fillRule: "evenodd",
        d: "M10 3H14H14.25L14.25 21H14H10C6.22876 21 4.34315 21 3.17157 19.8284C2 18.6569 2 16.7712 2 13V11C2 7.22876 2 5.34315 3.17157 4.17157C4.34315 3 6.22876 3 10 3ZM4.75 10C4.75 9.58579 5.08579 9.25 5.5 9.25H11.5C11.9142 9.25 12.25 9.58579 12.25 10C12.25 10.4142 11.9142 10.75 11.5 10.75H5.5C5.08579 10.75 4.75 10.4142 4.75 10ZM5.75 14C5.75 13.5858 6.08579 13.25 6.5 13.25H10.5C10.9142 13.25 11.25 13.5858 11.25 14C11.25 14.4142 10.9142 14.75 10.5 14.75H6.5C6.08579 14.75 5.75 14.4142 5.75 14Z",
        clipRule: "evenodd"
      }
    )
  ] }) });
}
NavApparentIcon.displayName = "NavApparentIcon";
var SETTINGS_COG_RING_CLASS = "settings-cog-ring";
function SettingsCogIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_SvgIcon4.default, { viewBox: "0 0 24 24", ...props, children: /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("g", { fill: "currentColor", children: [
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
      "path",
      {
        className: SETTINGS_COG_RING_CLASS,
        fillRule: "evenodd",
        d: "M14.2788 2.15224C13.9085 2 13.439 2 12.5 2C11.561 2 11.0915 2 10.7212 2.15224C10.2274 2.35523 9.83509 2.74458 9.63056 3.23463C9.53719 3.45834 9.50065 3.7185 9.48635 4.09799C9.46534 4.65568 9.17716 5.17189 8.69017 5.45093C8.20318 5.72996 7.60864 5.71954 7.11149 5.45876C6.77318 5.2813 6.52789 5.18262 6.28599 5.15102C5.75609 5.08178 5.22018 5.22429 4.79616 5.5472C4.47814 5.78938 4.24339 6.1929 3.7739 6.99993C3.30441 7.80697 3.06967 8.21048 3.01735 8.60491C2.94758 9.1308 3.09118 9.66266 3.41655 10.0835C3.56506 10.2756 3.77377 10.437 4.0977 10.639C4.57391 10.936 4.88032 11.4419 4.88029 12C4.88026 12.5581 4.57386 13.0639 4.0977 13.3608C3.77372 13.5629 3.56497 13.7244 3.41645 13.9165C3.09108 14.3373 2.94749 14.8691 3.01725 15.395C3.06957 15.7894 3.30432 16.193 3.7738 17C4.24329 17.807 4.47804 18.2106 4.79606 18.4527C5.22008 18.7756 5.75599 18.9181 6.28589 18.8489C6.52778 18.8173 6.77305 18.7186 7.11133 18.5412C7.60852 18.2804 8.2031 18.27 8.69012 18.549C9.17714 18.8281 9.46533 19.3443 9.48635 19.9021C9.50065 20.2815 9.53719 20.5417 9.63056 20.7654C9.83509 21.2554 10.2274 21.6448 10.7212 21.8478C11.0915 22 11.561 22 12.5 22C13.439 22 13.9085 22 14.2788 21.8478C14.7726 21.6448 15.1649 21.2554 15.3694 20.7654C15.4628 20.5417 15.4994 20.2815 15.5137 19.902C15.5347 19.3443 15.8228 18.8281 16.3098 18.549C16.7968 18.2699 17.3914 18.2804 17.8886 18.5412C18.2269 18.7186 18.4721 18.8172 18.714 18.8488C19.2439 18.9181 19.7798 18.7756 20.2038 18.4527C20.5219 18.2105 20.7566 17.807 21.2261 16.9999C21.6956 16.1929 21.9303 15.7894 21.9827 15.395C22.0524 14.8691 21.9088 14.3372 21.5835 13.9164C21.4349 13.7243 21.2262 13.5628 20.9022 13.3608C20.4261 13.0639 20.1197 12.558 20.1197 11.9999C20.1197 11.4418 20.4261 10.9361 20.9022 10.6392C21.2263 10.4371 21.435 10.2757 21.5836 10.0835C21.9089 9.66273 22.0525 9.13087 21.9828 8.60497C21.9304 8.21055 21.6957 7.80703 21.2262 7C20.7567 6.19297 20.522 5.78945 20.2039 5.54727C19.7799 5.22436 19.244 5.08185 18.7141 5.15109C18.4722 5.18269 18.2269 5.28136 17.8887 5.4588C17.3915 5.71959 16.7969 5.73002 16.3099 5.45096C15.8229 5.17191 15.5347 4.65566 15.5136 4.09794C15.4993 3.71848 15.4628 3.45833 15.3694 3.23463C15.1649 2.74458 14.7726 2.35523 14.2788 2.15224Z",
        clipRule: "evenodd",
        opacity: ".5"
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("path", { d: "M15.5227 12C15.5227 13.6569 14.1694 15 12.4999 15C10.8304 15 9.47705 13.6569 9.47705 12C9.47705 10.3431 10.8304 9 12.4999 9C14.1694 9 15.5227 10.3431 15.5227 12Z" })
  ] }) });
}
SettingsCogIcon.displayName = "SettingsCogIcon";

// src/components/theming/settings-drawer/color-preset-options/color-preset-options.const.ts
var COLOR_PRESET_OPTIONS_COLUMNS = 3;
var COLOR_PRESET_OPTIONS_ICON_SIZE = 28;

// src/components/theming/settings-drawer/color-preset-options/color-preset-options.styles.ts
var presetSwatchIconSx = { fontSize: COLOR_PRESET_OPTIONS_ICON_SIZE };

// src/components/theming/settings-drawer/color-preset-options/color-preset-options.utils.ts
function colorPresetLabel(name, label) {
  if (name === "default") return label ?? "Default";
  return label ?? name;
}

// src/components/theming/settings-drawer/color-preset-options/color-preset-options.tsx
var import_jsx_runtime17 = require("react/jsx-runtime");
var ColorPresetOptions = (0, import_react15.forwardRef)(
  function ColorPresetOptions2({ presets, defaultColor, value, onChangeOption, ...other }, ref) {
    const icon = /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(PresetSwatchIcon, { sx: presetSwatchIconSx });
    const items = [
      {
        id: "default",
        kind: "swatch",
        color: defaultColor,
        icon,
        label: colorPresetLabel("default", presets["default"]?.label)
      },
      ...Object.entries(presets).filter(([name]) => name !== "default").map(([name, preset]) => ({
        id: name,
        kind: "swatch",
        color: preset.main,
        icon,
        label: colorPresetLabel(name, preset.label)
      }))
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
      OptionList,
      {
        ref,
        options: items,
        value,
        onChange: onChangeOption,
        columns: COLOR_PRESET_OPTIONS_COLUMNS,
        ...other
      }
    );
  }
);
ColorPresetOptions.displayName = "ColorPresetOptions";

// src/components/theming/settings-drawer/fullscreen-button/fullscreen-button.tsx
var import_react17 = require("react");
var import_IconButton2 = __toESM(require("@mui/material/IconButton"), 1);
var import_Tooltip2 = __toESM(require("@mui/material/Tooltip"), 1);

// src/components/theming/settings-drawer/fullscreen-button/fullscreen-button.const.ts
var FULLSCREEN_BUTTON_ENTER_LABEL = "Fullscreen";
var FULLSCREEN_BUTTON_EXIT_LABEL = "Exit fullscreen";

// src/components/theming/settings-drawer/fullscreen-button/use-fullscreen.ts
var import_react16 = require("react");
var subscribeToFullscreen = (onChange) => {
  document.addEventListener("fullscreenchange", onChange);
  return () => document.removeEventListener("fullscreenchange", onChange);
};
var subscribeToNothing = () => () => void 0;
var notOnTheServer = () => false;
function useFullscreen() {
  const supported = (0, import_react16.useSyncExternalStore)(
    subscribeToNothing,
    () => Boolean(document.fullscreenEnabled),
    notOnTheServer
  );
  const fullscreen = (0, import_react16.useSyncExternalStore)(
    subscribeToFullscreen,
    () => Boolean(document.fullscreenElement),
    notOnTheServer
  );
  const toggleFullscreen = (0, import_react16.useCallback)(() => {
    const ignoreRefusal = () => void 0;
    if (document.fullscreenElement) {
      document.exitFullscreen?.()?.catch(ignoreRefusal);
    } else {
      document.documentElement.requestFullscreen?.()?.catch(ignoreRefusal);
    }
  }, []);
  return { supported, fullscreen, toggleFullscreen };
}

// src/components/theming/settings-drawer/fullscreen-button/fullscreen-button.tsx
var import_jsx_runtime18 = require("react/jsx-runtime");
var FullscreenButton = (0, import_react17.forwardRef)(
  function FullscreenButton2({ onClick, ...other }, ref) {
    const { supported, fullscreen, toggleFullscreen } = useFullscreen();
    const label = fullscreen ? FULLSCREEN_BUTTON_EXIT_LABEL : FULLSCREEN_BUTTON_ENTER_LABEL;
    if (!supported) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_Tooltip2.default, { title: label, children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
      import_IconButton2.default,
      {
        ref,
        "aria-label": label,
        "aria-pressed": fullscreen,
        color: fullscreen ? "primary" : "default",
        onClick: (event) => {
          toggleFullscreen();
          onClick?.(event);
        },
        ...other,
        children: fullscreen ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(ExitFullscreenIcon, { "aria-hidden": true }) : /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(FullscreenIcon, { "aria-hidden": true })
      }
    ) });
  }
);
FullscreenButton.displayName = "FullscreenButton";

// src/components/theming/settings-drawer/settings-drawer.const.ts
var SETTINGS_DRAWER_TITLE = "Settings";
var SETTINGS_DRAWER_WIDTH = 360;
var SETTINGS_DRAWER_LABELS = {
  resetAll: "Reset all",
  resetAllChanged: "Reset all, settings changed",
  close: "Close settings",
  mode: "Mode",
  modeSystem: "System",
  contrast: "Contrast",
  direction: "Right to left",
  compact: "Compact",
  compactTooltip: "Dashboard only, on very wide screens (1600px and up)",
  nav: "Nav",
  navTooltip: "Dashboard only",
  navLayout: "Layout",
  navColor: "Color",
  presets: "Presets",
  font: "Font",
  fontFamily: "Family",
  fontSize: "Size",
  fontSizeSlider: "Font size",
  resetNavLayout: "Reset nav layout",
  resetNavColor: "Reset nav color",
  resetPresets: "Reset presets",
  resetFontFamily: "Reset font family",
  resetFontSize: "Reset font size"
};

// src/components/theming/settings-drawer/settings-drawer.defaults.tsx
var import_jsx_runtime19 = require("react/jsx-runtime");
var NAV_LAYOUT_OPTIONS = [
  { id: "vertical", kind: "icon", icon: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(NavVerticalIcon, {}), label: "Vertical" },
  { id: "horizontal", kind: "icon", icon: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(NavHorizontalIcon, {}), label: "Horizontal" },
  { id: "mini", kind: "icon", icon: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(NavMiniIcon, {}), label: "Mini" }
];
var NAV_COLOR_OPTIONS = [
  { id: "integrate", kind: "icon", icon: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(NavIntegrateIcon, {}), label: "Integrate" },
  { id: "apparent", kind: "icon", icon: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(NavApparentIcon, {}), label: "Apparent" }
];

// src/components/theming/settings-drawer/settings-drawer.styles.ts
var import_styles6 = require("@mui/material/styles");
var settingsDrawerPanelSx = (theme) => ({
  width: SETTINGS_DRAWER_WIDTH,
  maxWidth: "100vw",
  display: "flex",
  flexDirection: "column",
  // a CSS-variables theme follows the active scheme; a plain theme falls back to its own background colour
  backgroundColor: theme.vars ? `rgba(${theme.vars.palette.background.defaultChannel} / 0.9)` : (0, import_styles6.alpha)(theme.palette.background.default, 0.9),
  backdropFilter: "blur(20px)",
  backgroundImage: "none"
});
var settingsDrawerHeaderSx = {
  py: 2,
  pr: 1,
  pl: 2.5,
  display: "flex",
  alignItems: "center"
};
var settingsDrawerTitleSx = { flexGrow: 1 };
var settingsDrawerContentSx = {
  px: 2.5,
  pb: 5,
  gap: 6,
  display: "flex",
  flexDirection: "column",
  overflowY: "auto"
};
var settingsDrawerTogglesSx = {
  gap: 2,
  display: "grid",
  gridTemplateColumns: "repeat(2, 1fr)"
};
var settingsDrawerGroupSx = { gap: 2.5 };
var settingsDrawerSystemChipSx = {
  height: 20,
  fontWeight: "fontWeightSemiBold"
};

// src/components/theming/settings-drawer/use-settings-changed.ts
var import_styles7 = require("@mui/material/styles");
function useSettingsChanged() {
  const { canReset } = useGiselleSettings();
  const { mode } = (0, import_styles7.useColorScheme)();
  const defaultMode = useGiselleDefaultMode();
  return canReset || mode !== void 0 && mode !== defaultMode;
}

// src/components/theming/settings-drawer/settings-drawer.tsx
var import_jsx_runtime20 = require("react/jsx-runtime");
var SettingsDrawer = (0, import_react18.forwardRef)(
  function SettingsDrawer2({ config = GISELLE_SETTINGS_CONFIG, sx, slotProps, disableScrollLock = true, ...other }, ref) {
    const theme = (0, import_styles8.useTheme)();
    const titleId = (0, import_react18.useId)();
    const { state, defaultSettings, setField, onReset, openDrawer, onCloseDrawer } = useGiselleSettings();
    const { mode, setMode, colorScheme } = (0, import_styles8.useColorScheme)();
    const changed = useSettingsChanged();
    const shows = (key) => key in defaultSettings;
    const isDark = colorScheme === "dark";
    const defaultColor = config.presets["default"]?.main ?? (colorScheme && theme.colorSchemes?.[colorScheme]?.palette?.primary?.main) ?? theme.palette.primary.main;
    const resetAll = () => {
      onReset();
      setMode(null);
    };
    const paperSlot = slotProps?.paper ?? {};
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(
      import_Drawer.default,
      {
        ref,
        anchor: "right",
        open: openDrawer,
        onClose: onCloseDrawer,
        disableScrollLock,
        slotProps: {
          ...slotProps,
          backdrop: { invisible: true, ...slotProps?.backdrop },
          paper: {
            ...paperSlot,
            role: "dialog",
            "aria-modal": true,
            "aria-labelledby": titleId,
            sx: [settingsDrawerPanelSx, ...Array.isArray(sx) ? sx : [sx]]
          }
        },
        ...other,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_Box6.default, { sx: settingsDrawerHeaderSx, children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_Typography4.default, { id: titleId, variant: "h6", component: "h2", sx: settingsDrawerTitleSx, children: SETTINGS_DRAWER_TITLE }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(FullscreenButton, {}),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_Tooltip3.default, { title: SETTINGS_DRAWER_LABELS.resetAll, children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
              import_IconButton3.default,
              {
                "aria-label": changed ? SETTINGS_DRAWER_LABELS.resetAllChanged : SETTINGS_DRAWER_LABELS.resetAll,
                onClick: resetAll,
                children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_Badge.default, { color: "error", variant: "dot", invisible: !changed, children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(RestartIcon, { "aria-hidden": true }) })
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_Tooltip3.default, { title: SETTINGS_DRAWER_LABELS.close, children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_IconButton3.default, { "aria-label": SETTINGS_DRAWER_LABELS.close, onClick: onCloseDrawer, children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(CloseIcon, { "aria-hidden": true }) }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_Box6.default, { sx: settingsDrawerContentSx, children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_Box6.default, { sx: settingsDrawerTogglesSx, children: [
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
                ToggleCard,
                {
                  label: SETTINGS_DRAWER_LABELS.mode,
                  icon: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(MoonIcon, {}),
                  selected: isDark,
                  action: mode === "system" ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_Chip2.default, { size: "small", label: SETTINGS_DRAWER_LABELS.modeSystem, sx: settingsDrawerSystemChipSx }) : void 0,
                  onClick: () => setMode(isDark ? "light" : "dark")
                }
              ),
              shows("contrast") && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
                ToggleCard,
                {
                  label: SETTINGS_DRAWER_LABELS.contrast,
                  icon: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(ContrastIcon, {}),
                  selected: state.contrast === "high",
                  onClick: () => setField("contrast", state.contrast === "high" ? "default" : "high")
                }
              ),
              shows("direction") && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
                ToggleCard,
                {
                  label: SETTINGS_DRAWER_LABELS.direction,
                  icon: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(AlignRightIcon, {}),
                  selected: state.direction === "rtl",
                  onClick: () => setField("direction", state.direction === "rtl" ? "ltr" : "rtl")
                }
              ),
              shows("compactLayout") && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
                ToggleCard,
                {
                  label: SETTINGS_DRAWER_LABELS.compact,
                  tooltip: SETTINGS_DRAWER_LABELS.compactTooltip,
                  icon: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(CompactIcon, {}),
                  selected: Boolean(state.compactLayout),
                  onClick: () => setField("compactLayout", !state.compactLayout)
                }
              )
            ] }),
            (shows("navLayout") || shows("navColor")) && /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(
              TitledBlock,
              {
                title: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_Tooltip3.default, { title: SETTINGS_DRAWER_LABELS.navTooltip, children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
                  "span",
                  {
                    tabIndex: 0,
                    "aria-label": `${SETTINGS_DRAWER_LABELS.nav}, ${SETTINGS_DRAWER_LABELS.navTooltip.toLowerCase()}`,
                    children: SETTINGS_DRAWER_LABELS.nav
                  }
                ) }),
                size: "large",
                sx: settingsDrawerGroupSx,
                children: [
                  shows("navLayout") && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
                    TitledBlock,
                    {
                      title: SETTINGS_DRAWER_LABELS.navLayout,
                      size: "small",
                      value: state.navLayout,
                      defaultValue: defaultSettings.navLayout,
                      onReset: () => setField("navLayout", defaultSettings.navLayout),
                      resetLabel: SETTINGS_DRAWER_LABELS.resetNavLayout,
                      children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
                        OptionList,
                        {
                          options: NAV_LAYOUT_OPTIONS,
                          value: state.navLayout ?? "",
                          onChange: (id) => setField(
                            "navLayout",
                            NAV_LAYOUT_OPTIONS.find((option) => option.id === id)?.id
                          )
                        }
                      )
                    }
                  ),
                  shows("navColor") && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
                    TitledBlock,
                    {
                      title: SETTINGS_DRAWER_LABELS.navColor,
                      size: "small",
                      value: state.navColor,
                      defaultValue: defaultSettings.navColor,
                      onReset: () => setField("navColor", defaultSettings.navColor),
                      resetLabel: SETTINGS_DRAWER_LABELS.resetNavColor,
                      children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
                        OptionList,
                        {
                          options: NAV_COLOR_OPTIONS,
                          value: state.navColor ?? "",
                          onChange: (id) => setField("navColor", NAV_COLOR_OPTIONS.find((option) => option.id === id)?.id),
                          columns: 2
                        }
                      )
                    }
                  )
                ]
              }
            ),
            shows("primaryColor") && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
              TitledBlock,
              {
                title: SETTINGS_DRAWER_LABELS.presets,
                size: "large",
                value: state.primaryColor,
                defaultValue: defaultSettings.primaryColor,
                onReset: () => setField("primaryColor", defaultSettings.primaryColor),
                resetLabel: SETTINGS_DRAWER_LABELS.resetPresets,
                children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
                  ColorPresetOptions,
                  {
                    presets: config.presets,
                    defaultColor,
                    value: state.primaryColor ?? "default",
                    onChangeOption: (name) => setField("primaryColor", name)
                  }
                )
              }
            ),
            (shows("fontFamily") || shows("fontSize")) && /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(TitledBlock, { title: SETTINGS_DRAWER_LABELS.font, size: "large", sx: settingsDrawerGroupSx, children: [
              shows("fontFamily") && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
                TitledBlock,
                {
                  title: SETTINGS_DRAWER_LABELS.fontFamily,
                  size: "small",
                  value: state.fontFamily,
                  defaultValue: defaultSettings.fontFamily,
                  onReset: () => setField("fontFamily", defaultSettings.fontFamily),
                  resetLabel: SETTINGS_DRAWER_LABELS.resetFontFamily,
                  children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
                    FontFamilyOptions,
                    {
                      icon: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(FontIcon, {}),
                      options: config.fonts.map((font) => ({
                        value: font.id,
                        label: font.label,
                        fontFamily: font.fontFamily
                      })),
                      value: state.fontFamily ?? "",
                      onChangeOption: (id) => setField("fontFamily", id)
                    }
                  )
                }
              ),
              shows("fontSize") && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
                TitledBlock,
                {
                  title: SETTINGS_DRAWER_LABELS.fontSize,
                  size: "small",
                  value: state.fontSize,
                  defaultValue: defaultSettings.fontSize,
                  onReset: () => setField("fontSize", defaultSettings.fontSize),
                  resetLabel: SETTINGS_DRAWER_LABELS.resetFontSize,
                  children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
                    FontSizeSlider,
                    {
                      "aria-label": SETTINGS_DRAWER_LABELS.fontSizeSlider,
                      value: state.fontSize ?? config.defaultFontSize,
                      min: GISELLE_FONT_SIZE_RANGE.min,
                      max: GISELLE_FONT_SIZE_RANGE.max,
                      step: GISELLE_FONT_SIZE_RANGE.step,
                      onChange: (size) => setField("fontSize", size)
                    }
                  )
                }
              )
            ] })
          ] })
        ]
      }
    );
  }
);
SettingsDrawer.displayName = "SettingsDrawer";

// src/components/theming/settings-drawer/button/settings-button.tsx
var import_react19 = require("react");
var import_Badge2 = __toESM(require("@mui/material/Badge"), 1);
var import_IconButton4 = __toESM(require("@mui/material/IconButton"), 1);

// src/components/theming/settings-drawer/button/settings-button.const.ts
var SETTINGS_BUTTON_LABEL = "Settings";
var SETTINGS_BUTTON_CHANGED_LABEL = "Settings, changed from defaults";
var SETTINGS_BUTTON_SPIN_DURATION = "4s";

// src/components/theming/settings-drawer/button/settings-button.styles.ts
var import_styles9 = require("@mui/material/styles");
var cogSpin = import_styles9.keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;
var ring = `& .${SETTINGS_COG_RING_CLASS}`;
var settingsButtonSx = {
  p: 0,
  width: 40,
  height: 40,
  transition: "transform 150ms ease-out",
  "&:hover": { transform: "scale(1.04)" },
  "&:active": { transform: "scale(0.96)" },
  [ring]: {
    transformBox: "fill-box",
    transformOrigin: "center",
    animation: `${cogSpin} ${SETTINGS_BUTTON_SPIN_DURATION} linear 1`
  },
  [`&:hover ${ring.slice(2)}, &:focus-visible ${ring.slice(2)}`]: {
    animation: `${cogSpin} ${SETTINGS_BUTTON_SPIN_DURATION} linear infinite`
  },
  "@media (prefers-reduced-motion: reduce)": {
    transition: "none",
    "&:hover, &:active": { transform: "none" },
    [ring]: { animation: "none" },
    [`&:hover ${ring.slice(2)}, &:focus-visible ${ring.slice(2)}`]: { animation: "none" }
  }
};

// src/components/theming/settings-drawer/button/settings-button.tsx
var import_jsx_runtime21 = require("react/jsx-runtime");
var SettingsButton = (0, import_react19.forwardRef)(
  function SettingsButton2({ onClick, sx, ...other }, ref) {
    const { openDrawer, onToggleDrawer } = useGiselleSettings();
    const changed = useSettingsChanged();
    const handleClick = (event) => {
      onToggleDrawer();
      onClick?.(event);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
      import_IconButton4.default,
      {
        ref,
        "aria-label": changed ? SETTINGS_BUTTON_CHANGED_LABEL : SETTINGS_BUTTON_LABEL,
        "aria-haspopup": "dialog",
        "aria-expanded": openDrawer,
        onClick: handleClick,
        sx: [settingsButtonSx, ...toSxArray(sx)],
        ...other,
        children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(import_Badge2.default, { color: "error", variant: "dot", invisible: !changed, children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(SettingsCogIcon, { "aria-hidden": true }) })
      }
    );
  }
);
SettingsButton.displayName = "SettingsButton";

// src/components/theming/settings-provider/settings-provider.tsx
var import_react20 = require("react");

// src/utils/cookie/cookie.ts
function getCookieValue(name) {
  if (typeof document === "undefined") return null;
  const match = document.cookie.split("; ").find((row) => row.startsWith(`${encodeURIComponent(name)}=`));
  if (!match) return null;
  const raw = match.split("=").slice(1).join("=");
  try {
    return decodeURIComponent(raw);
  } catch {
    return null;
  }
}
function setCookieValue(name, value, options = {}) {
  if (typeof document === "undefined") return;
  const { maxAge, path = "/", sameSite = "Lax" } = options;
  const parts = [
    `${encodeURIComponent(name)}=${encodeURIComponent(value)}`,
    `path=${path}`,
    `SameSite=${sameSite}`
  ];
  if (maxAge !== void 0) parts.push(`max-age=${maxAge}`);
  if (sameSite === "None") parts.push("Secure");
  document.cookie = parts.join("; ");
}

// src/components/theming/settings-provider/settings-provider.tsx
var import_jsx_runtime22 = require("react/jsx-runtime");
var DEFAULT_STORAGE_KEY = "giselle-settings";
var SETTINGS_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 365;
var useIsomorphicLayoutEffect = typeof window === "undefined" ? import_react20.useEffect : import_react20.useLayoutEffect;
function buildLocalStorageAdapter(storageKey) {
  return {
    get: () => {
      if (typeof window === "undefined") return null;
      try {
        const raw = window.localStorage.getItem(storageKey);
        return raw !== null ? JSON.parse(raw) : null;
      } catch {
        return null;
      }
    },
    set: (value) => {
      if (typeof window === "undefined") return;
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(value));
      } catch {
      }
    },
    clear: () => {
      if (typeof window === "undefined") return;
      try {
        window.localStorage.removeItem(storageKey);
      } catch {
      }
    }
  };
}
function buildCookieAdapter(storageKey) {
  return {
    get: () => {
      const raw = getCookieValue(storageKey);
      if (!raw) return null;
      try {
        return JSON.parse(raw);
      } catch {
        return null;
      }
    },
    set: (value) => {
      setCookieValue(storageKey, JSON.stringify(value), {
        maxAge: SETTINGS_COOKIE_MAX_AGE_SECONDS,
        path: "/",
        sameSite: "Lax"
      });
    },
    clear: () => {
      setCookieValue(storageKey, "", { maxAge: 0, path: "/" });
    }
  };
}
function resolveAdapter(storage, storageKey) {
  if (storage === "localStorage") return buildLocalStorageAdapter(storageKey);
  if (storage === "cookie") return buildCookieAdapter(storageKey);
  return storage;
}
function GiselleSettingsProvider({
  children,
  defaultSettings,
  initialState,
  storageKey = DEFAULT_STORAGE_KEY,
  storage = "localStorage"
}) {
  const adapterRef = (0, import_react20.useRef)(resolveAdapter(storage, storageKey));
  adapterRef.current = resolveAdapter(storage, storageKey);
  const [state, setStateRaw] = (0, import_react20.useState)(initialState ?? defaultSettings);
  useIsomorphicLayoutEffect(() => {
    if (initialState !== void 0) return;
    const stored = adapterRef.current.get();
    if (stored === null) return;
    if (stored.version !== defaultSettings.version) {
      adapterRef.current.clear();
      return;
    }
    setStateRaw(stored);
  }, []);
  const [openDrawer, setOpenDrawer] = (0, import_react20.useState)(false);
  const setState = (0, import_react20.useCallback)((partial) => {
    setStateRaw((prev) => {
      const next = { ...prev, ...partial };
      adapterRef.current.set(next);
      return next;
    });
  }, []);
  const setField = (0, import_react20.useCallback)((key, value2) => {
    setStateRaw((prev) => {
      const next = { ...prev, [key]: value2 };
      adapterRef.current.set(next);
      return next;
    });
  }, []);
  const onReset = (0, import_react20.useCallback)(() => {
    adapterRef.current.clear();
    setStateRaw(defaultSettings);
  }, [defaultSettings]);
  const onCloseDrawer = (0, import_react20.useCallback)(() => setOpenDrawer(false), []);
  const onToggleDrawer = (0, import_react20.useCallback)(() => setOpenDrawer((prev) => !prev), []);
  const canReset = (0, import_react20.useMemo)(() => !isDeepEqual(state, defaultSettings), [state, defaultSettings]);
  const value = (0, import_react20.useMemo)(
    () => ({
      state,
      defaultSettings,
      setState,
      setField,
      canReset,
      onReset,
      openDrawer,
      onCloseDrawer,
      onToggleDrawer
    }),
    [
      state,
      defaultSettings,
      setState,
      setField,
      canReset,
      onReset,
      openDrawer,
      onCloseDrawer,
      onToggleDrawer
    ]
  );
  return /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
    GiselleSettingsContext.Provider,
    {
      value,
      children
    }
  );
}

// src/components/theming/settings-provider/theme-and-settings-provider/theme-and-settings-provider.tsx
var import_react22 = require("react");

// src/components/theming/settings-provider/theme-and-settings-provider/settings-theme-bridge/settings-theme-bridge.tsx
var import_react21 = require("react");
var import_styles10 = require("@mui/material/styles");
function SettingsThemeBridge({
  getMode
}) {
  const { state } = useGiselleSettings();
  const { setMode } = (0, import_styles10.useColorScheme)();
  const mode = getMode?.(state);
  (0, import_react21.useEffect)(() => {
    if (mode !== void 0) {
      setMode(mode);
    }
  }, [mode, setMode]);
  return null;
}

// src/components/theming/settings-provider/theme-and-settings-provider/theme-and-settings-provider.tsx
var import_jsx_runtime23 = require("react/jsx-runtime");
function GiselleThemeAndSettingsProvider({
  children,
  defaultSettings,
  initialState,
  storageKey,
  storage,
  themeOverrides,
  theme,
  defaultMode,
  getMode
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(GiselleThemeProvider, { themeOverrides, theme, defaultMode, children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
    GiselleSettingsProvider,
    {
      defaultSettings,
      initialState,
      storageKey,
      storage,
      children: /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_react22.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(SettingsThemeBridge, { getMode }),
        children
      ] })
    }
  ) });
}

// src/components/theming/settings-provider/standard-settings/settings-css-bridge.tsx
var import_react23 = require("react");
var import_GlobalStyles2 = __toESM(require("@mui/material/GlobalStyles"), 1);

// src/components/theming/settings-provider/standard-settings/settings-attributes.ts
var GISELLE_SETTINGS_ATTRIBUTES = {
  contrast: "data-giselle-contrast",
  primaryColor: "data-giselle-preset",
  fontFamily: "data-giselle-font",
  fontSize: "data-giselle-font-size",
  compactLayout: "data-giselle-compact",
  navLayout: "data-giselle-nav-layout",
  navColor: "data-giselle-nav-color",
  direction: "dir"
};
var GISELLE_SETTINGS_VALUE_PATTERN = /^[a-z0-9-]+$/i;
function toGiselleAttributeValue(value) {
  if (typeof value !== "string" && typeof value !== "number" && typeof value !== "boolean")
    return null;
  const text2 = String(value);
  return GISELLE_SETTINGS_VALUE_PATTERN.test(text2) ? text2 : null;
}
function applyGiselleSettingsAttributes(element, settings) {
  const written = [];
  for (const [key, attribute] of Object.entries(GISELLE_SETTINGS_ATTRIBUTES)) {
    if (!(key in settings)) continue;
    const value = toGiselleAttributeValue(settings[key]);
    if (value === null) {
      element.removeAttribute(attribute);
    } else {
      element.setAttribute(attribute, value);
      written.push(attribute);
    }
  }
  return written;
}

// src/components/theming/settings-provider/standard-settings/settings-css.ts
var PRESET_SHADES = ["lighter", "light", "main", "dark", "darker", "contrastText"];
var htmlWith = (attribute, value) => `html[${attribute}="${value}"]`;
function presetVariables(preset, prefix) {
  const variables = {};
  for (const shade of PRESET_SHADES) {
    variables[themeVariable(prefix, `palette-primary-${shade}`)] = preset[shade];
    variables[themeVariable(prefix, `palette-primary-${shade}Channel`)] = hexToChannel(
      preset[shade]
    );
  }
  variables[primaryShadowVariable(prefix)] = colourGlow(hexToChannel(preset.main));
  return variables;
}
function getGiselleSettingsCss(config) {
  const prefix = config.cssVarPrefix ?? "mui";
  const rules = {};
  for (const [name, preset] of Object.entries(config.presets)) {
    if (name === "default" || !GISELLE_SETTINGS_VALUE_PATTERN.test(name)) continue;
    rules[htmlWith(GISELLE_SETTINGS_ATTRIBUTES.primaryColor, name)] = presetVariables(
      preset,
      prefix
    );
  }
  const darkScheme = config.darkSchemeSelector ?? '[data-mui-color-scheme="dark"]';
  rules[`${htmlWith(GISELLE_SETTINGS_ATTRIBUTES.contrast, "high")}:not(${darkScheme})`] = {
    [themeVariable(prefix, "palette-background-default")]: config.highContrastBackground,
    [themeVariable(prefix, "palette-background-defaultChannel")]: hexToChannel(
      config.highContrastBackground
    )
  };
  for (const font of config.fonts) {
    if (!GISELLE_SETTINGS_VALUE_PATTERN.test(font.id)) continue;
    rules[htmlWith(GISELLE_SETTINGS_ATTRIBUTES.fontFamily, font.id)] = {
      [GISELLE_BODY_FONT_VAR]: font.fontFamily
    };
  }
  for (let size = GISELLE_FONT_SIZE_RANGE.min; size <= GISELLE_FONT_SIZE_RANGE.max; size += 1) {
    if (size === config.defaultFontSize) continue;
    rules[htmlWith(GISELLE_SETTINGS_ATTRIBUTES.fontSize, String(size))] = { fontSize: `${size}px` };
  }
  return rules;
}

// src/components/theming/settings-provider/standard-settings/settings-css-bridge.tsx
var import_jsx_runtime24 = require("react/jsx-runtime");
var useIsomorphicLayoutEffect2 = typeof window === "undefined" ? import_react23.useEffect : import_react23.useLayoutEffect;
function GiselleSettingsCssBridge({
  config = GISELLE_SETTINGS_CONFIG
}) {
  const { state } = useGiselleSettings();
  const styles = (0, import_react23.useMemo)(() => getGiselleSettingsCss(config), [config]);
  const writtenRef = (0, import_react23.useRef)(/* @__PURE__ */ new Set());
  useIsomorphicLayoutEffect2(() => {
    for (const attribute of applyGiselleSettingsAttributes(document.documentElement, state)) {
      writtenRef.current.add(attribute);
    }
  }, [state]);
  (0, import_react23.useEffect)(() => {
    const written = writtenRef.current;
    return () => {
      for (const attribute of written) document.documentElement.removeAttribute(attribute);
      written.clear();
    };
  }, []);
  return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_GlobalStyles2.default, { styles });
}

// src/components/theming/settings-provider/standard-settings/settings-script.tsx
var import_jsx_runtime25 = require("react/jsx-runtime");
var toScriptJson = (value) => JSON.stringify(value).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
function getGiselleSettingsScript({
  storage = "cookie",
  storageKey = GISELLE_SETTINGS_STORAGE_KEY,
  version = GISELLE_STANDARD_SETTINGS_VERSION
} = {}) {
  return `(function(){try{var key=${toScriptJson(storageKey)},raw=null;if(${toScriptJson(storage)}==="cookie"){var name=encodeURIComponent(key)+"=",parts=document.cookie.split("; ");for(var i=0;i<parts.length;i++){if(parts[i].indexOf(name)===0){raw=decodeURIComponent(parts[i].slice(name.length));break;}}}else{raw=window.localStorage.getItem(key);}if(!raw)return;var s=JSON.parse(raw);if(!s||s.version!==${toScriptJson(version)})return;var attrs=${toScriptJson(GISELLE_SETTINGS_ATTRIBUTES)},ok=${GISELLE_SETTINGS_VALUE_PATTERN.toString()},el=document.documentElement;for(var k in attrs){var v=s[k];if(typeof v==="string"||typeof v==="number"||typeof v==="boolean"){v=String(v);if(ok.test(v))el.setAttribute(attrs[k],v);}}}catch(e){}})();`;
}
function GiselleSettingsScript(options) {
  return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("script", { dangerouslySetInnerHTML: { __html: getGiselleSettingsScript(options) } });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ColorPresetOptions,
  FullscreenButton,
  GISELLE_BODY_FONT_VAR,
  GISELLE_COLOR_PRESETS,
  GISELLE_DEFAULT_SETTINGS,
  GISELLE_FONT_OPTIONS,
  GISELLE_FONT_SIZE_RANGE,
  GISELLE_SETTINGS_ATTRIBUTES,
  GISELLE_SETTINGS_CONFIG,
  GISELLE_SETTINGS_STORAGE_KEY,
  GISELLE_STANDARD_SETTINGS_VERSION,
  GiselleSettingsCssBridge,
  GiselleSettingsProvider,
  GiselleSettingsScript,
  GiselleThemeAndSettingsProvider,
  GiselleThemeProvider,
  INTERACTIVE_STATE_DIMMED_VEIL,
  INTERACTIVE_STATE_DISABLED_VEIL,
  INTERACTIVE_STATE_SURFACE_VAR,
  SettingsButton,
  SettingsDrawer,
  StateGroup,
  StateSlot,
  applyGiselleSettingsAttributes,
  createInteractiveStates,
  dimmedVeilSx,
  disabledVeilSx,
  getGiselleSettingsCss,
  getGiselleSettingsScript,
  interactiveStateSx,
  resolveInteractiveStates,
  solidSurfaceSx,
  solidTintColour,
  stateVeilColour,
  stateVeilSx,
  toGiselleAttributeValue,
  useGiselleDefaultMode,
  useGiselleSettings,
  useStateGroupMember,
  withInteractiveStates
});
//# sourceMappingURL=theming.cjs.map