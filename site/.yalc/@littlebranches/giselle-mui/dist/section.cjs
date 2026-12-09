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

// src/section-index.ts
var section_index_exports = {};
__export(section_index_exports, {
  AboutHeroSection: () => AboutHeroSection,
  AnimatedHeroHeading: () => AnimatedHeroHeading,
  DIFF_MODAL_DEFAULT_COPY: () => DIFF_MODAL_DEFAULT_COPY,
  DiffModal: () => DiffModal,
  FEATURE_FLOW_STAGE_PANEL_COLLAPSED_HINT: () => FEATURE_FLOW_STAGE_PANEL_COLLAPSED_HINT,
  FEATURE_FLOW_STAGE_PANEL_EXPANDED_HINT: () => FEATURE_FLOW_STAGE_PANEL_EXPANDED_HINT,
  FaqAccordion: () => FaqSection,
  FaqSection: () => FaqSection,
  FeatureFlow: () => FeatureFlow,
  FeatureFlowConstellationPanel: () => FeatureFlowConstellationPanel,
  FeatureFlowEngineRoomPanel: () => FeatureFlowEngineRoomPanel,
  FeatureFlowPuppetTheatrePanel: () => FeatureFlowPuppetTheatrePanel,
  FeatureFlowSection: () => FeatureFlowSection,
  FeatureFlowStagePanel: () => FeatureFlowStagePanel,
  IntegrationsShowcaseSection: () => IntegrationsShowcaseSection,
  PROVENANCE_ICON_COLOR_VAR: () => PROVENANCE_ICON_COLOR_VAR,
  PROVENANCE_ICON_DEFAULT_CHANGES_LABEL: () => PROVENANCE_ICON_DEFAULT_CHANGES_LABEL,
  PROVENANCE_ICON_DEFAULT_COPY: () => PROVENANCE_ICON_DEFAULT_COPY,
  PROVENANCE_ICON_FOCUS_COLOR_VAR: () => PROVENANCE_ICON_FOCUS_COLOR_VAR,
  PROVENANCE_ICON_HOVER_BG_VAR: () => PROVENANCE_ICON_HOVER_BG_VAR,
  ProvenanceIcon: () => ProvenanceIcon,
  ScrollParallaxHero: () => ScrollParallaxHeroSection,
  ScrollParallaxHeroSection: () => ScrollParallaxHeroSection,
  ServicesShell: () => ServicesShell,
  TestimonialsWallSection: () => TestimonialsWallSection,
  renderDefaultFeatureFlowCardAdornment: () => renderDefaultFeatureFlowCardAdornment,
  useScrollPercent: () => useScrollPercent,
  useTransformY: () => useTransformY
});
module.exports = __toCommonJS(section_index_exports);

// src/components/section/hero/about/about-hero-section.tsx
var import_react9 = __toESM(require("react"), 1);
var import_framer_motion2 = require("framer-motion");
var import_Box9 = __toESM(require("@mui/material/Box"), 1);
var import_Stack = __toESM(require("@mui/material/Stack"), 1);
var import_Button = __toESM(require("@mui/material/Button"), 1);

// src/components/material/data-display/icon/client-logo-strip/client-logo-strip.tsx
var import_Box2 = __toESM(require("@mui/material/Box"), 1);

// src/components/material/data-display/icon/icon-strip/icon-strip.tsx
var import_react = __toESM(require("react"), 1);
var import_Box = __toESM(require("@mui/material/Box"), 1);
var import_Tooltip = __toESM(require("@mui/material/Tooltip"), 1);
var import_Typography = __toESM(require("@mui/material/Typography"), 1);

// src/components/material/data-display/icon/icon-strip/icon-strip.const.ts
var ICON_STRIP_DEFAULT_GAP = 3;
var ICON_STRIP_LABEL_FONT_SIZE = "0.75rem";
var ICON_STRIP_HEADING_OPACITY = 0.65;

// src/components/material/data-display/icon/icon-strip/icon-strip.styles.ts
var iconStripRootSx = {
  display: "flex",
  flexDirection: "column"
};
var iconStripHeadingSx = (centeredWrap) => ({
  display: "block",
  mb: 2,
  opacity: ICON_STRIP_HEADING_OPACITY,
  textTransform: "uppercase",
  textAlign: centeredWrap ? "center" : "start"
});
var iconStripListSx = (centeredWrap, gap) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap,
  justifyContent: centeredWrap ? "center" : "flex-start"
});
var iconStripLabeledItemSx = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 0.5,
  minWidth: 56
};
var iconStripIconSlotSx = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center"
};
var iconStripItemLabelSx = {
  fontSize: ICON_STRIP_LABEL_FONT_SIZE
};
var iconStripTooltipWrapperSx = {
  display: "inline-flex"
};

// src/components/material/data-display/icon/icon-strip/icon-strip.tsx
var import_jsx_runtime = require("react/jsx-runtime");
function IconStrip({
  items,
  heading,
  centeredWrap = false,
  gap = ICON_STRIP_DEFAULT_GAP,
  sx,
  listSx,
  headingSx,
  ...other
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_Box.default, { sx: [iconStripRootSx, ...Array.isArray(sx) ? sx : [sx]], ...other, children: [
    heading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      import_Typography.default,
      {
        component: "span",
        variant: "overline",
        sx: [
          iconStripHeadingSx(centeredWrap),
          ...Array.isArray(headingSx) ? headingSx : [headingSx]
        ],
        children: heading
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      import_Box.default,
      {
        sx: [iconStripListSx(centeredWrap, gap), ...Array.isArray(listSx) ? listSx : [listSx]],
        children: items.map((item) => {
          const content = item.label ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_Box.default, { sx: iconStripLabeledItemSx, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_Box.default, { "aria-hidden": true, sx: iconStripIconSlotSx, children: item.icon }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_Typography.default, { sx: iconStripItemLabelSx, variant: "caption", children: item.label })
          ] }) : item.icon;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.default.Fragment, { children: item.tooltip ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_Tooltip.default, { title: item.tooltip, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_Box.default, { component: "span", sx: iconStripTooltipWrapperSx, children: content }) }) : content }, item.key);
        })
      }
    )
  ] });
}

// src/components/material/data-display/icon/client-logo-strip/client-logo-strip.const.ts
var CLIENT_LOGO_STRIP_HEIGHT = 20;
var CLIENT_LOGO_STRIP_GAP = 1.5;

// src/components/material/data-display/icon/client-logo-strip/client-logo-strip.styles.ts
var clientLogoStripImageSx = {
  height: CLIENT_LOGO_STRIP_HEIGHT,
  width: "auto",
  objectFit: "contain",
  filter: "brightness(0) invert(1)"
};

// src/components/material/data-display/icon/client-logo-strip/client-logo-strip.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
function ClientLogoStrip({ logos, sx, listSx, ...other }) {
  const items = logos.map((logo) => ({
    key: logo.src,
    icon: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_Box2.default, { component: "img", src: logo.src, alt: logo.alt, sx: clientLogoStripImageSx })
  }));
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(IconStrip, { items, gap: CLIENT_LOGO_STRIP_GAP, sx, listSx, ...other });
}

// src/components/material/data-display/icon/giselle/giselle-icon.tsx
var import_react2 = require("react");
var import_react3 = require("@iconify/react");
var import_Box3 = __toESM(require("@mui/material/Box"), 1);

// src/components/material/data-display/icon/giselle/giselle-icon.styles.ts
var giselleIconRootSx = (width, height) => ({
  lineHeight: 0,
  display: "inline-flex",
  flexShrink: 0,
  width,
  height
});

// src/components/material/data-display/icon/giselle/giselle-icon.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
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
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
    import_Box3.default,
    {
      component: "span",
      sx: [giselleIconRootSx(width, h), ...Array.isArray(sx) ? sx : [sx]],
      ...other,
      children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        import_react3.Icon,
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
var GiselleIcon = (0, import_react2.memo)(GiselleIconBase);
GiselleIcon.displayName = "GiselleIcon";

// src/components/material/layout/page-section/page-section.tsx
var import_react8 = __toESM(require("react"), 1);
var import_Box7 = __toESM(require("@mui/material/Box"), 1);

// src/components/material/layout/section-container/section-container.tsx
var import_Container = __toESM(require("@mui/material/Container"), 1);

// src/components/material/layout/section-container/section-container.styles.ts
var sectionContainerSx = (py) => ({
  py
});

// src/components/material/layout/section-container/section-container.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
var DEFAULT_PADDING = { xs: 8, md: 12 };
function SectionContainer({
  maxWidth = "lg",
  py = DEFAULT_PADDING,
  sx,
  ...containerProps
}) {
  const rootSx2 = [sectionContainerSx(py), ...Array.isArray(sx) ? sx : [sx]];
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_Container.default, { maxWidth, sx: rootSx2, ...containerProps });
}

// src/components/material/layout/section-title/section-title.tsx
var import_Box5 = __toESM(require("@mui/material/Box"), 1);
var import_Typography2 = __toESM(require("@mui/material/Typography"), 1);

// src/utils/theme/theme-utils/theme-utils.ts
function channelAlpha(channel, alpha8) {
  return `rgba(${channel} / ${alpha8})`;
}
function hexToChannel(hex) {
  const clean2 = hex.startsWith("#") ? hex.slice(1) : hex;
  if (clean2.length !== 6) {
    throw new Error(`hexToChannel: expected a 6-digit hex value, got "${hex}"`);
  }
  const r2 = Number.parseInt(clean2.slice(0, 2), 16);
  const g = Number.parseInt(clean2.slice(2, 4), 16);
  const b = Number.parseInt(clean2.slice(4, 6), 16);
  if (Number.isNaN(r2) || Number.isNaN(g) || Number.isNaN(b)) {
    throw new Error(`hexToChannel: invalid hex value "${hex}"`);
  }
  return `${r2} ${g} ${b}`;
}

// src/components/material/layout/section-title/section-title.styles.ts
var txtGradientSpanSx = ({ vars }) => {
  const { primary: primary2, primaryChannel } = vars.palette.text;
  return {
    display: "inline-block",
    color: "transparent",
    opacity: 0.4,
    background: `linear-gradient(to right, ${primary2}, ${channelAlpha(primaryChannel, 0.2)})`,
    backgroundClip: "text",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent"
  };
};
var sectionTitleRootSx = {
  display: "flex",
  flexDirection: "column",
  gap: 3
};
var sectionTitleDescriptionSx = {
  typography: "body1",
  color: "text.secondary"
};

// src/components/material/layout/section-title/section-caption/section-caption.tsx
var import_react4 = require("react");
var import_Box4 = __toESM(require("@mui/material/Box"), 1);

// src/utils/theme/to-sx-array/to-sx-array.ts
function toSxArray(sx) {
  if (Array.isArray(sx)) return sx;
  return sx ? [sx] : [];
}

// src/components/material/layout/section-title/section-caption/section-caption.styles.ts
var sectionCaptionSx = {
  typography: "overline",
  color: "text.secondary"
};

// src/components/material/layout/section-title/section-caption/section-caption.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
var SectionCaption = (0, import_react4.forwardRef)(
  function SectionCaption2({ title, sx, ...other }, ref) {
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_Box4.default, { component: "span", ref, sx: [sectionCaptionSx, ...toSxArray(sx)], ...other, children: title });
  }
);
SectionCaption.displayName = "SectionCaption";

// src/components/material/layout/section-title/section-title.tsx
var import_jsx_runtime6 = require("react/jsx-runtime");
var toArray = (value) => Array.isArray(value) ? value : [value];
function SectionTitle({
  title,
  txtGradient,
  caption,
  description,
  titleComponent = "h2",
  titleVariant = "h2",
  slotProps,
  sx,
  ...other
}) {
  const accent = txtGradient ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_Box5.default, { component: "span", sx: [txtGradientSpanSx, ...toArray(slotProps?.txtGradient?.sx)], children: txtGradient }) : null;
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_Box5.default, { sx: [sectionTitleRootSx, ...toArray(sx)], ...other, children: [
    caption ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(SectionCaption, { title: caption, sx: slotProps?.caption?.sx }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_Typography2.default, { component: titleComponent, variant: titleVariant, sx: slotProps?.title?.sx, children: [
      title,
      " ",
      accent
    ] }),
    description ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_Box5.default, { sx: [sectionTitleDescriptionSx, ...toArray(slotProps?.description?.sx)], children: description }) : null
  ] });
}

// src/components/material/data-display/decorative-mark/decorative-mark.tsx
var import_react5 = __toESM(require("react"), 1);
var import_Box6 = __toESM(require("@mui/material/Box"), 1);

// src/components/material/data-display/decorative-mark/decorative-mark.const.ts
var DECORATION_MIN_WIDTH = 1440;
var DECORATION_CONTAINER_NAME = "page-section";
var DECORATIVE_MARK_PLUS_PATH_DATA = "M8 0V16M0 8H16";
var DECORATIVE_MARK_SVG_SHAPES = {
  "corner-plus": { viewBox: "0 0 16 16", d: DECORATIVE_MARK_PLUS_PATH_DATA, paint: "stroke" },
  "corner-x": { viewBox: "0 0 16 16", d: "M2 2L14 14M14 2L2 14", paint: "stroke" },
  "triangle-left": { viewBox: "0 0 10 20", d: "M0 0L10 10L0 20Z", paint: "fill" },
  "triangle-down": { viewBox: "0 0 20 10", d: "M0 0H20L10 10Z", paint: "fill" }
};

// src/components/material/data-display/decorative-mark/decorative-mark.styles.ts
var decorationBaseSx = (theme) => ({
  position: "absolute",
  display: "none",
  color: "grey.500",
  pointerEvents: "none",
  [theme.containerQueries(DECORATION_CONTAINER_NAME).up(DECORATION_MIN_WIDTH)]: {
    display: "block"
  }
});
var sizedMark = (width, height, extra) => (theme) => ({ ...decorationBaseSx(theme), width, height, ...extra });
var cornerPlusSx = sizedMark(16, 16);
var cornerXSx = sizedMark(16, 16);
var triangleLeftSx = sizedMark(10, 20);
var triangleDownSx = sizedMark(20, 10);
var dotSx = sizedMark(12, 12, { borderRadius: "50%", bgcolor: "currentColor" });
var borderLineSx = (vertical = false) => sizedMark(vertical ? 0 : 1, vertical ? 1 : 0, {
  opacity: 0.24,
  borderColor: "currentColor",
  [vertical ? "borderLeft" : "borderTop"]: "1px dashed"
});

// src/components/material/data-display/decorative-mark/decorative-mark.tsx
var import_jsx_runtime7 = require("react/jsx-runtime");
var SVG_MARK_SX = {
  "corner-plus": cornerPlusSx,
  "corner-x": cornerXSx,
  "triangle-left": triangleLeftSx,
  "triangle-down": triangleDownSx
};
var DecorativeMark = import_react5.default.forwardRef(
  function DecorativeMark2({ kind, vertical, sx, ...other }, ref) {
    if (kind === "border-line" || kind === "dot") {
      const markSx = kind === "dot" ? dotSx : borderLineSx(vertical);
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
        import_Box6.default,
        {
          ref,
          "aria-hidden": "true",
          sx: [markSx, ...toSxArray(sx)],
          ...other
        }
      );
    }
    const { viewBox, d, paint } = DECORATIVE_MARK_SVG_SHAPES[kind];
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
      import_Box6.default,
      {
        component: "svg",
        ref,
        "aria-hidden": "true",
        sx: [SVG_MARK_SX[kind], ...toSxArray(sx)],
        viewBox,
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ...other,
        children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d, ...{ [paint]: "currentColor" } })
      }
    );
  }
);
DecorativeMark.displayName = "DecorativeMark";

// src/components/material/layout/page-subsection/page-subsection.utils.ts
var import_react6 = require("react");

// src/components/material/layout/page-subsection/page-subsection.const.ts
var PAGE_SUBSECTION_MARKER = /* @__PURE__ */ Symbol.for("@littlebranches/giselle-mui/PageSubsection");

// src/components/material/layout/page-subsection/page-subsection.utils.ts
function isPageSubsectionElement(node) {
  if (!(0, import_react6.isValidElement)(node)) return false;
  const { type } = node;
  return (typeof type === "object" || typeof type === "function") && type !== null && type[PAGE_SUBSECTION_MARKER] === true;
}

// src/components/material/layout/page-section/page-section.styles.ts
var CORNER_MARK_INSET = 72;
var HORIZONTAL_LINE_INSET = 80;
var VERTICAL_LINE_INSET = 80;
var CANONICAL_FRAME = [
  { kind: "corner-plus", sx: { top: CORNER_MARK_INSET, left: CORNER_MARK_INSET } },
  { kind: "corner-plus", sx: { bottom: CORNER_MARK_INSET, left: CORNER_MARK_INSET } },
  { kind: "border-line", sx: { top: HORIZONTAL_LINE_INSET, left: 0 } },
  { kind: "border-line", sx: { bottom: HORIZONTAL_LINE_INSET, left: 0 } },
  { kind: "border-line", vertical: true, sx: { top: 0, left: VERTICAL_LINE_INSET } }
];
var pageSectionRootSx = {
  position: "relative",
  overflowX: "clip",
  containerType: "inline-size",
  containerName: DECORATION_CONTAINER_NAME
};
var collapsedBottomContainerSx = (py) => ({
  pb: py === void 0 || typeof py === "object" ? { xs: 0, sm: 0, md: 0, lg: 0, xl: 0 } : 0
});

// src/components/material/layout/page-section/page-section.utils.ts
var import_react7 = require("react");
function resolveDecoration(decoration) {
  if (decoration === true) return CANONICAL_FRAME;
  if (decoration === false) return [];
  return decoration;
}
function hasTitle(title) {
  return title != null && typeof title !== "boolean" && title !== "";
}
function flattenChildren(children, keyPrefix = "") {
  return import_react7.Children.toArray(children).flatMap((child) => {
    if (!(0, import_react7.isValidElement)(child)) return [child];
    if (child.type === import_react7.Fragment) {
      return flattenChildren(child.props.children, `${keyPrefix}${String(child.key)}/`);
    }
    return keyPrefix ? [(0, import_react7.cloneElement)(child, { key: `${keyPrefix}${String(child.key)}` })] : [child];
  });
}
function groupSectionChildren(nodes) {
  const groups = [];
  nodes.forEach((node, index) => {
    if (isPageSubsectionElement(node)) {
      groups.push({ kind: "subsection", element: node });
      return;
    }
    const last = groups.at(-1);
    if (last?.kind === "contained") {
      last.nodes.push(node);
      return;
    }
    const key = (0, import_react7.isValidElement)(node) && node.key !== null ? node.key : String(index);
    groups.push({ kind: "contained", key: `contained:${key}`, nodes: [node] });
  });
  return groups;
}

// src/components/material/layout/page-section/page-section.tsx
var import_jsx_runtime8 = require("react/jsx-runtime");
var PageSection = import_react8.default.forwardRef(function PageSection2({
  children,
  title,
  decoration = true,
  containerMaxWidth,
  containerPy,
  containerSx,
  containerComponent,
  unconstrainedChildren,
  sx,
  ...other
}, ref) {
  const elements = resolveDecoration(decoration);
  const containerProps = {
    maxWidth: containerMaxWidth,
    py: containerPy,
    sx: containerSx,
    component: containerComponent
  };
  const collapsedContainerProps = {
    ...containerProps,
    sx: [
      collapsedBottomContainerSx(containerPy),
      ...Array.isArray(containerSx) ? containerSx : [containerSx]
    ]
  };
  const flatChildren = flattenChildren(children);
  const content = flatChildren.some(isPageSubsectionElement) ? groupSectionChildren(flatChildren).map(
    (group, index, groups) => group.kind === "subsection" ? group.element : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      SectionContainer,
      {
        ...groups[index + 1]?.kind === "subsection" ? collapsedContainerProps : containerProps,
        children: group.nodes
      },
      group.key
    )
  ) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(SectionContainer, { ...containerProps, children });
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
    import_Box7.default,
    {
      ref,
      component: "section",
      sx: [pageSectionRootSx, ...Array.isArray(sx) ? sx : [sx]],
      ...other,
      children: [
        elements.map((element, index) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(DecorativeMark, { ...element }, index)),
        hasTitle(title) && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(SectionContainer, { ...collapsedContainerProps, children: typeof title === "string" ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(SectionTitle, { title }) : title }),
        content,
        unconstrainedChildren
      ]
    }
  );
});
PageSection.displayName = "PageSection";

// src/components/motion/variants/direction/direction.ts
var SIGNS = {
  inUp: 1,
  inDown: -1,
  inLeft: -1,
  inRight: 1,
  outUp: -1,
  outDown: 1,
  outLeft: -1,
  outRight: 1
};
var isEntering = (direction) => direction.startsWith("in");
function travelOf(direction, distance2) {
  return direction === "in" || direction === "out" ? 0 : SIGNS[direction] * distance2;
}
function positionOf(direction, keys) {
  if (direction === "in" || direction === "out") return () => ({});
  const key = /Up|Down/.test(direction) ? keys.y : keys.x;
  return (value) => ({ [key]: value });
}

// src/components/motion/variants/transition/transition.const.ts
var TRANSITION_ENTER_DURATION = 0.64;
var TRANSITION_EXIT_DURATION = 0.48;
var TRANSITION_EASE = [0.43, 0.13, 0.23, 0.96];

// src/components/motion/variants/transition/transition.ts
var transitionEnter = (opts) => ({
  duration: TRANSITION_ENTER_DURATION,
  ease: TRANSITION_EASE,
  ...opts
});
var transitionExit = (opts) => ({
  duration: TRANSITION_EXIT_DURATION,
  ease: TRANSITION_EASE,
  ...opts
});

// src/components/motion/variants/fade/fade.const.ts
var FADE_DEFAULT_DISTANCE = 120;

// src/components/motion/variants/fade/fade.ts
var fade = (direction, options = {}) => {
  const away = travelOf(direction, options.distance ?? FADE_DEFAULT_DISTANCE);
  const at3 = positionOf(direction, { x: "x", y: "y" });
  const hidden = { ...at3(away), opacity: 0 };
  const shown = { ...at3(0), opacity: 1 };
  const [start, end] = isEntering(direction) ? [hidden, shown] : [shown, hidden];
  return {
    initial: start,
    animate: { ...end, transition: transitionEnter(options.transitionIn) },
    exit: { ...start, transition: transitionExit(options.transitionOut) }
  };
};

// src/components/motion/container/motion-container.tsx
var import_framer_motion = require("framer-motion");
var import_Box8 = __toESM(require("@mui/material/Box"), 1);

// src/components/motion/variants/container/container.const.ts
var CONTAINER_STAGGER_CHILDREN = 0.05;
var CONTAINER_DELAY_CHILDREN = 0.05;
var CONTAINER_EXIT_STAGGER_DIRECTION = -1;

// src/components/motion/variants/container/container.ts
var container = (options = {}) => {
  const stagger = { staggerChildren: CONTAINER_STAGGER_CHILDREN };
  return {
    animate: {
      transition: { ...stagger, delayChildren: CONTAINER_DELAY_CHILDREN, ...options.transitionIn }
    },
    exit: {
      transition: {
        ...stagger,
        staggerDirection: CONTAINER_EXIT_STAGGER_DIRECTION,
        ...options.transitionOut
      }
    }
  };
};

// src/components/motion/container/motion-container.tsx
var import_jsx_runtime9 = require("react/jsx-runtime");
function MotionContainer({ action = false, animate: animate2, ...boxProps }) {
  const states = action ? { initial: false, animate: animate2 ? "animate" : "exit" } : { initial: "initial", animate: "animate", exit: "exit" };
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_Box8.default, { component: import_framer_motion.motion.div, variants: container(), ...states, ...boxProps });
}

// src/components/section/hero/about/about-hero-section.const.ts
var ABOUT_HERO_HEIGHT = 660;
var ABOUT_HERO_MAX_HEIGHT = 1440;
var ABOUT_HERO_CONTENT_BOTTOM_OFFSET = 80;
var ABOUT_HERO_MOTION_DISTANCE = 24;
var ABOUT_HERO_LOGO_STRIP_MT = 2;
var ABOUT_HERO_CTA_SHADOW_ALPHA = 0.24;

// src/components/section/hero/about/about-hero-section.styles.ts
var import_styles = require("@mui/material/styles");
var DEFAULT_OVERLAY = { startAlpha: 0.9, endAlpha: 0.35 };
var aboutHeroSectionRootSx = (backgroundImageUrl, overlay = DEFAULT_OVERLAY) => {
  return (theme) => {
    const grey900 = theme.palette.grey[900];
    const gradient = `linear-gradient(0deg, ${(0, import_styles.alpha)(grey900, overlay.startAlpha)}, ${(0, import_styles.alpha)(grey900, overlay.endAlpha)})`;
    return {
      position: "relative",
      overflow: "hidden",
      py: { xs: 10, md: 0 },
      height: { md: ABOUT_HERO_HEIGHT },
      maxHeight: { md: ABOUT_HERO_MAX_HEIGHT },
      backgroundImage: `${gradient}, url(${backgroundImageUrl})`,
      backgroundSize: "cover",
      backgroundPosition: {
        xs: "center, center",
        md: "center, center top",
        xl: "center, center 10%"
      }
    };
  };
};
var aboutHeroContainerSx = {
  position: "relative",
  height: { md: 1 }
};
var aboutHeroContentSx = {
  color: "common.white",
  textAlign: { xs: "center", md: "left" },
  width: { xs: "100%", md: "50%", lg: "45%", xl: "35%" },
  mx: { xs: "auto", md: 0 },
  display: "flex",
  flexDirection: "column",
  gap: 3,
  position: { md: "absolute" },
  bottom: { md: ABOUT_HERO_CONTENT_BOTTOM_OFFSET }
};
var aboutHeroLogoStripSx = {
  justifyContent: { xs: "center", md: "flex-start" },
  mt: ABOUT_HERO_LOGO_STRIP_MT
};
var aboutHeroCtaSx = (theme) => {
  const shadow = `0 8px 16px 0 ${(0, import_styles.alpha)(theme.palette.primary.main, ABOUT_HERO_CTA_SHADOW_ALPHA)}`;
  return {
    boxShadow: shadow,
    "&:hover": { boxShadow: shadow }
  };
};
var aboutHeroCtaIconSx = { mr: 1 };

// src/components/section/hero/about/about-hero-section.tsx
var import_jsx_runtime10 = require("react/jsx-runtime");
var fadeUp = fade("inUp", { distance: ABOUT_HERO_MOTION_DISTANCE });
var fadeRight = fade("inRight", { distance: ABOUT_HERO_MOTION_DISTANCE });
var AboutHeroSection = import_react9.default.forwardRef(
  function AboutHeroSection2({
    caption,
    title,
    intro,
    statement,
    experience,
    logos,
    cta,
    backgroundImageUrl,
    backgroundOverlay,
    sx,
    ...other
  }, ref) {
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      PageSection,
      {
        ref,
        decoration: false,
        containerComponent: MotionContainer,
        containerPy: 0,
        containerSx: aboutHeroContainerSx,
        sx: [
          aboutHeroSectionRootSx(backgroundImageUrl, backgroundOverlay),
          ...Array.isArray(sx) ? sx : [sx]
        ],
        ...other,
        children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_Box9.default, { sx: aboutHeroContentSx, children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_framer_motion2.motion.div, { variants: fadeRight, children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
            SectionTitle,
            {
              caption,
              title,
              titleComponent: "h1",
              slotProps: { caption: { sx: { color: "inherit" } } }
            }
          ) }),
          intro && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_framer_motion2.motion.div, { variants: fadeUp, children: intro }),
          statement && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_framer_motion2.motion.div, { variants: fadeUp, children: statement }),
          (experience || logos && logos.length > 0) && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_framer_motion2.motion.div, { variants: fadeUp, children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_Stack.default, { spacing: 2.5, children: [
            experience,
            logos && logos.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ClientLogoStrip, { logos, listSx: aboutHeroLogoStripSx })
          ] }) }),
          cta && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_framer_motion2.motion.div, { variants: fadeUp, children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
            import_Button.default,
            {
              ...cta.href ? { href: cta.href, target: cta.target, rel: cta.rel } : {},
              variant: cta.variant ?? "contained",
              color: "primary",
              size: "medium",
              onClick: cta.onClick,
              sx: aboutHeroCtaSx,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(GiselleIcon, { icon: "solar:letter-outline", sx: aboutHeroCtaIconSx }),
                cta.label
              ]
            }
          ) })
        ] })
      }
    );
  }
);
AboutHeroSection.displayName = "AboutHeroSection";

// src/components/section/hero/scroll-parallax/scroll-parallax-hero-section.tsx
var import_react11 = require("react");
var import_framer_motion5 = require("framer-motion");
var import_Box10 = __toESM(require("@mui/material/Box"), 1);
var import_Container2 = __toESM(require("@mui/material/Container"), 1);
var import_Stack2 = __toESM(require("@mui/material/Stack"), 1);
var import_useMediaQuery = __toESM(require("@mui/material/useMediaQuery"), 1);

// src/components/section/hero/scroll-parallax/scroll-parallax-hero-section.styles.ts
var heroRootSx = (theme) => ({
  position: "relative",
  overflow: "hidden",
  [theme.breakpoints.up("md")]: {
    display: "block",
    height: "100vh",
    minHeight: 760,
    maxHeight: 1440,
    willChange: "opacity"
  }
});
var heroInnerWrapSx = (theme) => ({
  display: "flex",
  flexDirection: "column",
  position: "relative",
  width: 1,
  [theme.breakpoints.up("md")]: {
    position: "fixed",
    height: 1,
    minHeight: "300px",
    maxHeight: "inherit"
  }
});
var heroContainerSx = (theme) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 2,
  zIndex: 9,
  minHeight: { xs: "300px" },
  pb: 0,
  [theme.breakpoints.up("md")]: {
    flex: "1 1 auto",
    justifyContent: "center"
  }
});
var heroLogoBoxSx = { display: "inline-flex", position: "relative" };
var heroStackSx = { textAlign: "center" };
var parallaxYStyle = (y) => ({ y });
var parallaxOpacityStyle = (opacity) => ({ opacity });

// src/components/section/hero/scroll-parallax/scroll-parallax-hero-section.const.ts
var DEFAULT_PARALLAX_MULTIPLIERS = {
  logo: -7,
  heading: -6,
  text: -5,
  actions: -4,
  icons: -4
};

// src/components/section/hero/scroll-parallax/use-scroll-percent.ts
var import_react10 = require("react");
var import_framer_motion3 = require("framer-motion");
function useScrollPercent() {
  const elementRef = (0, import_react10.useRef)(null);
  const [percent2, setPercent] = (0, import_react10.useState)(0);
  const { scrollY } = (0, import_framer_motion3.useScroll)();
  (0, import_framer_motion3.useMotionValueEvent)(scrollY, "change", (scrolled) => {
    const height = elementRef.current?.offsetHeight;
    if (height) setPercent(Math.min(100, Math.floor(100 * scrolled / height)));
  });
  return { elementRef, percent: percent2, scrollY };
}

// src/components/section/hero/scroll-parallax/use-transform-y.ts
var import_framer_motion4 = require("framer-motion");
var PARALLAX_SPRING = { stiffness: 260, damping: 24, mass: 0.15, restDelta: 0.01 };
function useTransformY(scrollY, heroRef, distance2) {
  const offset = (0, import_framer_motion4.useTransform)(scrollY, (scrolled) => {
    const height = heroRef.current?.offsetHeight;
    return height ? distance2 * (100 * scrolled) / height : 0;
  });
  return (0, import_framer_motion4.useSpring)(offset, PARALLAX_SPRING);
}

// src/components/section/hero/scroll-parallax/scroll-parallax-hero-section.tsx
var import_jsx_runtime11 = require("react/jsx-runtime");
function ScrollParallaxHeroSection({
  logo,
  heading,
  text: text2,
  actions,
  icons,
  background: background2,
  parallax,
  sx,
  ...other
}) {
  const scrollProgress = useScrollPercent();
  const mdUp = (0, import_useMediaQuery.default)((theme) => theme.breakpoints.up("md"));
  const [mounted, setMounted] = (0, import_react11.useState)(false);
  (0, import_react11.useEffect)(() => {
    setMounted(true);
  }, []);
  const pm = { ...DEFAULT_PARALLAX_MULTIPLIERS, ...parallax };
  const multiplier = mounted && mdUp ? 1 : 0;
  const y1 = useTransformY(scrollProgress.scrollY, scrollProgress.elementRef, multiplier * pm.logo);
  const y2 = useTransformY(
    // eslint-disable-next-line react-hooks/refs
    scrollProgress.scrollY,
    // eslint-disable-next-line react-hooks/refs
    scrollProgress.elementRef,
    multiplier * pm.heading
  );
  const y3 = useTransformY(scrollProgress.scrollY, scrollProgress.elementRef, multiplier * pm.text);
  const y4 = useTransformY(
    // eslint-disable-next-line react-hooks/refs
    scrollProgress.scrollY,
    // eslint-disable-next-line react-hooks/refs
    scrollProgress.elementRef,
    multiplier * pm.actions
  );
  const y5 = useTransformY(
    // eslint-disable-next-line react-hooks/refs
    scrollProgress.scrollY,
    // eslint-disable-next-line react-hooks/refs
    scrollProgress.elementRef,
    multiplier * pm.icons
  );
  const opacity = (0, import_framer_motion5.useTransform)(scrollProgress.scrollY, (scrollY) => {
    if (!mdUp) return 1;
    const heroHeight = scrollProgress.elementRef.current?.offsetHeight;
    if (!heroHeight) return 1;
    return Math.max(0, 1 - scrollY / heroHeight);
  });
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
    import_Box10.default,
    {
      ref: scrollProgress.elementRef,
      component: "section",
      sx: [heroRootSx, ...Array.isArray(sx) ? sx : [sx]],
      ...other,
      children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_Box10.default, { component: import_framer_motion5.motion.div, style: parallaxOpacityStyle(opacity), sx: heroInnerWrapSx, children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_Container2.default, { component: import_framer_motion5.motion.div, initial: "initial", animate: "animate", sx: heroContainerSx, children: [
          logo && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_framer_motion5.motion.div, { style: parallaxYStyle(y1), children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_Box10.default, { sx: heroLogoBoxSx, children: logo }) }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_Stack2.default, { spacing: 1, sx: heroStackSx, children: [
            heading && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_framer_motion5.motion.div, { style: parallaxYStyle(y2), children: heading }),
            text2 && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_framer_motion5.motion.div, { style: parallaxYStyle(y3), children: text2 })
          ] }),
          actions && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_framer_motion5.motion.div, { style: parallaxYStyle(y4), children: actions }),
          icons && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_framer_motion5.motion.div, { style: parallaxYStyle(y5), children: icons })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_react11.Fragment, { children: background2 }, "scroll-parallax-hero-section-background")
      ] })
    }
  );
}

// src/components/section/hero/scroll-parallax/animated-hero-heading/animated-hero-heading.tsx
var import_react12 = __toESM(require("react"), 1);
var import_framer_motion6 = require("framer-motion");
var import_Box11 = __toESM(require("@mui/material/Box"), 1);

// src/components/section/hero/scroll-parallax/animated-hero-heading/animated-hero-heading.animations.ts
var headingMotionProps = {
  variants: fade("inUp", { distance: 24 })
};
var gradientHighlightAnimate = { backgroundPosition: "200% center" };
var gradientHighlightTransition = {
  duration: 20,
  ease: "linear",
  repeat: Infinity,
  repeatType: "reverse"
};

// src/utils/theme/gradient/gradient.ts
var GRADIENT_DEFAULT_SHADES = ["main", "dark"];
function shadeGradient(theme, color, {
  angle = 180,
  shades = GRADIENT_DEFAULT_SHADES
} = {}) {
  const palette = theme.vars?.palette ?? theme.palette;
  const last = Math.max(1, shades.length - 1);
  const stops = shades.map((shade, index) => {
    const value = palette[color]?.[shade];
    if (value === void 0) throw new Error(`The theme has no ${color}.${shade} for a gradient`);
    return `${value} ${Math.round(index / last * 100)}%`;
  });
  return `linear-gradient(${angle}deg, ${stops.join(", ")})`;
}

// src/components/section/hero/scroll-parallax/animated-hero-heading/animated-hero-heading.styles.ts
var headingH1Sx = (theme) => ({
  typography: "h2",
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  maxWidth: 720,
  marginBlock: 0,
  marginInline: "auto",
  [theme.breakpoints.up("lg")]: { fontSize: theme.typography.pxToRem(68), lineHeight: 1.25 }
});
var headingHighlightSx = (theme) => ({
  marginLeft: { xs: 0.75, md: 1, xl: 1.5 },
  backgroundImage: shadeGradient(theme, "primary", {
    angle: 300,
    shades: ["main", "light", "main", "light", "main"]
  }),
  backgroundSize: "400%",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  WebkitTextFillColor: "transparent"
});

// src/components/section/hero/scroll-parallax/animated-hero-heading/animated-hero-heading.tsx
var import_jsx_runtime12 = require("react/jsx-runtime");
var AnimatedHeroHeading = import_react12.default.forwardRef(
  function AnimatedHeroHeading2({ subheading, highlight, motionProps, sx, ...other }, ref) {
    const resolvedMotionProps = motionProps ?? headingMotionProps;
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_framer_motion6.motion.div, { ...resolvedMotionProps, children: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
      import_Box11.default,
      {
        ref,
        component: "h1",
        sx: [headingH1Sx, ...Array.isArray(sx) ? sx : [sx]],
        ...other,
        children: [
          subheading,
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
            import_Box11.default,
            {
              component: import_framer_motion6.motion.span,
              animate: gradientHighlightAnimate,
              transition: gradientHighlightTransition,
              sx: headingHighlightSx,
              children: highlight
            }
          )
        ]
      }
    ) });
  }
);
AnimatedHeroHeading.displayName = "AnimatedHeroHeading";

// src/components/section/faq/faq-section.tsx
var import_react16 = require("react");
var import_framer_motion9 = require("framer-motion");
var import_Box14 = __toESM(require("@mui/material/Box"), 1);
var import_Stack4 = __toESM(require("@mui/material/Stack"), 1);
var import_Button2 = __toESM(require("@mui/material/Button"), 1);
var import_Typography3 = __toESM(require("@mui/material/Typography"), 1);

// src/components/material/surfaces/card/accordion/accordion.tsx
var import_react14 = require("react");
var import_Box12 = __toESM(require("@mui/material/Box"), 1);
var import_Checkbox = __toESM(require("@mui/material/Checkbox"), 1);
var import_Accordion2 = __toESM(require("@mui/material/Accordion"), 1);
var import_AccordionDetails = __toESM(require("@mui/material/AccordionDetails"), 1);
var import_AccordionSummary2 = __toESM(require("@mui/material/AccordionSummary"), 1);

// src/components/material/input/toggle-icon-button/icon.tsx
var import_react13 = require("react");
var import_IconButton = __toESM(require("@mui/material/IconButton"), 1);

// src/components/material/input/toggle-icon-button/icon.defaults.tsx
var import_SvgIcon = __toESM(require("@mui/material/SvgIcon"), 1);

// src/components/material/input/toggle-icon-button/icon.const.ts
var TOGGLE_ICON_SIZE = 20;
var TOGGLE_MIN_TOUCH_TARGET = 28;

// src/components/material/input/toggle-icon-button/icon.styles.ts
var rootSx = {
  padding: 0,
  flexShrink: 0,
  alignSelf: "center",
  minWidth: TOGGLE_MIN_TOUCH_TARGET,
  minHeight: TOGGLE_MIN_TOUCH_TARGET,
  // idle (not pressed)
  "& .ti-idle": { display: "flex", alignItems: "center" },
  "& .ti-pressed": { display: "none" },
  "& .ti-hover": { display: "none" },
  // pressed
  '&[aria-pressed="true"] .ti-idle': { display: "none" },
  '&[aria-pressed="true"] .ti-pressed': { display: "flex", alignItems: "center" },
  // hover (any pressed state)
  "&:hover .ti-idle": { display: "none" },
  "&:hover .ti-pressed": { display: "none" },
  "&:hover .ti-hover": { display: "flex", alignItems: "center" },
  // keyboard focus-visible
  "&:focus-visible .ti-idle": { display: "none" },
  "&:focus-visible .ti-pressed": { display: "none" },
  "&:focus-visible .ti-hover": { display: "flex", alignItems: "center" }
};
var defaultIconSvgSx = {
  color: "success.main",
  fontSize: TOGGLE_ICON_SIZE
};

// src/components/material/input/toggle-icon-button/icon.defaults.tsx
var import_jsx_runtime13 = require("react/jsx-runtime");
var DEFAULT_PRESSED_ICON = /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_SvgIcon.default, { sx: defaultIconSvgSx, viewBox: "0 0 24 24", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("path", { d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" }) });
var DEFAULT_HOVER_ICON = /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_SvgIcon.default, { sx: defaultIconSvgSx, viewBox: "0 0 24 24", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("path", { d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm4.59-12.42L10 14.17l-2.59-2.58L6 13l4 4 8-8-1.41-1.42z" }) });

// src/components/material/input/toggle-icon-button/icon.tsx
var import_jsx_runtime14 = require("react/jsx-runtime");
function ToggleIconButton({
  pressed,
  idleIcon,
  pressedIcon = DEFAULT_PRESSED_ICON,
  hoverIcon = DEFAULT_HOVER_ICON,
  onPressedChange,
  sx,
  ...other
}) {
  const handleClick = (0, import_react13.useCallback)(
    (e) => {
      e.stopPropagation();
      onPressedChange?.(!pressed);
    },
    [pressed, onPressedChange]
  );
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
    import_IconButton.default,
    {
      onClick: handleClick,
      "aria-pressed": pressed,
      size: "small",
      sx: [rootSx, ...Array.isArray(sx) ? sx : [sx]],
      ...other,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "ti-idle", children: idleIcon }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "ti-pressed", children: pressedIcon }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "ti-hover", children: hoverIcon })
      ]
    }
  );
}

// src/components/material/surfaces/card/accordion/accordion.styles.ts
var import_Accordion = require("@mui/material/Accordion");
var import_AccordionSummary = require("@mui/material/AccordionSummary");
var ACCORDION_GAP_ABOVE_VAR = "--Accordion-gapAbove";
var accordionRootSx = (theme) => ({
  [ACCORDION_GAP_ABOVE_VAR]: "0px",
  marginTop: `var(${ACCORDION_GAP_ABOVE_VAR})`,
  [`.${import_Accordion.accordionClasses.root} + &`]: { [ACCORDION_GAP_ABOVE_VAR]: theme.spacing(1) }
});
var summaryRowSx = {
  display: "flex",
  alignItems: "center",
  gap: 1.5
};
var checkboxSx = {
  flexShrink: 0,
  alignSelf: "center"
};
var leadingIconSx = {
  display: "flex",
  alignItems: "center",
  flexShrink: 0,
  px: 1
};
var summarySx = {
  flex: 1,
  minWidth: 0
};
var ACCORDION_FLUSH_BLEED_PX = 8;
var accordionFlushRootSx = {
  marginLeft: `-${ACCORDION_FLUSH_BLEED_PX}px`,
  marginRight: `-${ACCORDION_FLUSH_BLEED_PX}px`,
  paddingLeft: `${ACCORDION_FLUSH_BLEED_PX}px`,
  paddingRight: `${ACCORDION_FLUSH_BLEED_PX}px`,
  paddingTop: 0,
  paddingBottom: 0,
  // one unit of the theme's corner radius (sx multiplies a number by it), where the card has two
  borderRadius: 1
};
var accordionFlushInnerSx = { paddingLeft: 0, paddingRight: 0 };
var accordionFlushTitleSx = (theme) => ({
  minHeight: 0,
  [`& .${import_AccordionSummary.accordionSummaryClasses.content}`]: {
    ...theme.typography.body2,
    margin: theme.spacing(1, 0)
  }
});
function accordionSx(callerSx, flush = false) {
  return [accordionRootSx, ...flush ? [accordionFlushRootSx] : [], ...toSxArray(callerSx)];
}
function accordionSummarySx(hasLeadingElement, callerSx, flush = false) {
  const ownSx = hasLeadingElement ? summarySx : void 0;
  if (!flush) {
    if (callerSx === void 0) return ownSx;
    return [...toSxArray(ownSx), ...toSxArray(callerSx)];
  }
  return [
    ...toSxArray(ownSx),
    ...toSxArray(accordionFlushInnerSx),
    ...toSxArray(accordionFlushTitleSx),
    ...toSxArray(callerSx)
  ];
}

// src/components/material/surfaces/card/accordion/accordion.tsx
var import_jsx_runtime15 = require("react/jsx-runtime");
function Accordion({
  title,
  children,
  flush = false,
  checklist = false,
  done = false,
  indeterminate = false,
  onDoneButtonClick,
  leadingIcon,
  leadingAction,
  trailingAction,
  trailingContent,
  expandIcon,
  checkIcon,
  checkDoneIcon,
  checkHoverIcon,
  summaryProps,
  detailsProps,
  sx,
  ...other
}) {
  const id = (0, import_react14.useId)();
  const { sx: summaryPropsSx, ...summaryOther } = summaryProps ?? {};
  const summaryId = summaryOther.id ?? `accordion-summary-${id}`;
  const detailsId = summaryOther["aria-controls"] ?? `accordion-details-${id}`;
  const handleCheckboxChange = (_e, checked) => {
    onDoneButtonClick?.(checked);
  };
  const handleCheckboxClick = (e) => {
    e.stopPropagation();
  };
  const hasLeadingElement = checklist || leadingIcon !== void 0 || leadingAction !== void 0;
  const hasRow = hasLeadingElement || trailingAction !== void 0;
  const detailsElementId = hasRow ? detailsId : void 0;
  let leadingElement;
  if (checklist) {
    leadingElement = checkIcon === void 0 ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
      import_Checkbox.default,
      {
        checked: done,
        indeterminate,
        onChange: handleCheckboxChange,
        onClick: handleCheckboxClick,
        slotProps: {
          input: {
            "aria-label": done ? "Mark as not done" : "Mark as done"
          }
        },
        size: "small",
        sx: checkboxSx
      }
    ) : /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
      ToggleIconButton,
      {
        pressed: done,
        idleIcon: checkIcon,
        pressedIcon: checkDoneIcon,
        hoverIcon: checkHoverIcon,
        onPressedChange: onDoneButtonClick,
        "aria-label": done ? "Mark as not done" : "Mark as done"
      }
    );
  } else if (leadingAction === void 0) {
    leadingElement = /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_Box12.default, { "aria-hidden": "true", sx: leadingIconSx, children: leadingIcon });
  } else {
    leadingElement = leadingAction;
  }
  const accordionSummary = /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
    import_AccordionSummary2.default,
    {
      expandIcon,
      ...summaryOther,
      id: summaryId,
      "aria-controls": detailsId,
      sx: accordionSummarySx(hasRow, summaryPropsSx, flush),
      children: [
        title,
        trailingContent
      ]
    }
  );
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_Accordion2.default, { sx: accordionSx(sx, flush), ...other, children: [
    hasRow ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_Box12.default, { sx: summaryRowSx, children: [
      hasLeadingElement && leadingElement,
      accordionSummary,
      trailingAction
    ] }) : accordionSummary,
    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
      import_AccordionDetails.default,
      {
        id: detailsElementId,
        ...detailsProps,
        sx: flush ? [...toSxArray(accordionFlushInnerSx), ...toSxArray(detailsProps?.sx)] : detailsProps?.sx,
        children
      }
    )
  ] });
}

// src/components/motion/viewport/motion-viewport.tsx
var import_framer_motion7 = require("framer-motion");
var import_Box13 = __toESM(require("@mui/material/Box"), 1);
var import_useMediaQuery2 = __toESM(require("@mui/material/useMediaQuery"), 1);
var import_jsx_runtime16 = require("react/jsx-runtime");
function MotionViewport({
  disableAnimateOnMobile = true,
  viewport,
  ...boxProps
}) {
  const smallScreen = (0, import_useMediaQuery2.default)((theme) => theme.breakpoints.down("sm"));
  if (disableAnimateOnMobile && smallScreen) return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_Box13.default, { ...boxProps });
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
    import_Box13.default,
    {
      component: import_framer_motion7.m.div,
      variants: container(),
      initial: "initial",
      whileInView: "animate",
      viewport: { once: true, amount: 0.3, ...viewport },
      ...boxProps
    }
  );
}

// src/components/section/faq/faq-section.const.ts
var FAQ_CONTENT_MAX_WIDTH = 720;

// src/components/section/faq/faq-section.styles.ts
var greyWash = channelAlpha("var(--mui-palette-grey-500Channel)", 0.08);
var motionViewportSx = { position: "relative", pt: 10 };
var sectionTitleSx = { textAlign: "center" };
var contentBoxSx = {
  display: "flex",
  flexDirection: "column",
  // no `gap`: the accordions space themselves (8px between adjacent accordions, from the card accordion)
  maxWidth: FAQ_CONTENT_MAX_WIDTH,
  mx: "auto",
  mt: 8,
  mb: { xs: 5, md: 8 }
};
var footerWrapperSx = { position: "relative" };
var contactSectionSx = {
  background: `linear-gradient(to left, ${greyWash}, transparent)`,
  textAlign: "center",
  py: 8,
  px: 3
};
var contactDescriptionSx = {
  color: "text.secondary",
  mb: 3,
  mt: 2
};

// src/components/section/faq/top-lines/faq-top-lines.tsx
var import_Stack3 = __toESM(require("@mui/material/Stack"), 1);

// src/components/section/faq/accordion-svg/faq-accordion-svg.tsx
var import_react15 = __toESM(require("react"), 1);
var import_framer_motion8 = require("framer-motion");
var import_styles2 = require("@mui/material/styles");

// src/components/section/faq/accordion-svg/faq-accordion-svg.styles.ts
var floatDecorationBase = (theme) => ({
  position: "absolute",
  zIndex: 2,
  color: "grey.500",
  display: "none",
  [theme.breakpoints.up(1440)]: { display: "block" },
  "& path": { fill: "currentColor", stroke: "none" },
  "& line": { stroke: "currentColor", strokeDasharray: 4 }
});
var floatLineSx = { zIndex: 1, opacity: 0.2 };

// src/components/section/faq/accordion-svg/faq-accordion-svg.utils.ts
var svgLineTransition = { duration: 0.6, ease: "easeInOut" };

// src/components/section/faq/accordion-svg/faq-accordion-svg.tsx
var import_jsx_runtime17 = require("react/jsx-runtime");
var MotionSvg = (0, import_styles2.styled)(import_framer_motion8.motion.svg)``;
var growFrom = (property, from, to) => ({
  initial: { [property]: from },
  animate: { [property]: to, transition: svgLineTransition }
});
var sized = (width, height) => (theme) => ({
  ...floatDecorationBase(theme),
  width,
  height
});
var toArray2 = (value) => Array.isArray(value) ? value : [value];
var FaqFloatLine = import_react15.default.forwardRef(
  function FaqFloatLine2({ vertical, sx, ...other }, ref) {
    const line = vertical ? { x1: "0.5", x2: "0.5", y1: "0", y2: "100%", variants: growFrom("y2", "0%", "100%") } : { x1: "0", x2: "100%", y1: "0.5", y2: "0.5", variants: growFrom("x2", "0%", "100%") };
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
      MotionSvg,
      {
        ref,
        sx: [sized(vertical ? "1px" : 1, vertical ? 1 : "1px"), floatLineSx, ...toArray2(sx)],
        ...other,
        children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_framer_motion8.motion.line, { ...line })
      }
    );
  }
);
FaqFloatLine.displayName = "FaqFloatLine";
var FaqFloatPlusIcon = import_react15.default.forwardRef(function FaqFloatPlusIcon2({ sx, ...other }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
    MotionSvg,
    {
      ref,
      width: "16",
      height: "16",
      viewBox: "0 0 16 16",
      fill: "none",
      variants: growFrom("scale", 0, 1),
      sx: [sized(16, 16), ...toArray2(sx)],
      ...other,
      children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("path", { d: DECORATIVE_MARK_PLUS_PATH_DATA })
    }
  );
});
FaqFloatPlusIcon.displayName = "FaqFloatPlusIcon";
var FaqFloatTriangleDownIcon = import_react15.default.forwardRef(
  function FaqFloatTriangleDownIcon2({ sx, ...other }, ref) {
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
      MotionSvg,
      {
        ref,
        width: "20",
        height: "10",
        viewBox: "0 0 20 10",
        fill: "none",
        variants: growFrom("scaleX", 0, 1),
        sx: [sized(20, 10), ...toArray2(sx)],
        ...other,
        children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("path", { d: "M0 0h20L10 10z" })
      }
    );
  }
);
FaqFloatTriangleDownIcon.displayName = "FaqFloatTriangleDownIcon";

// src/components/section/faq/top-lines/faq-top-lines.const.ts
var FAQ_FLOAT_LINE_LEFT = 80;

// src/components/section/faq/top-lines/faq-top-lines.styles.ts
var topTriangleStackSx = {
  position: "absolute",
  left: FAQ_FLOAT_LINE_LEFT,
  top: 64,
  transform: "translateX(-50%)",
  alignItems: "center"
};
var primaryTriangleSx = { opacity: 0.12, position: "static" };
var smallTriangleSx = {
  position: "static",
  height: 15,
  width: 30,
  opacity: 0.24
};
var verticalFloatLineSx = { left: FAQ_FLOAT_LINE_LEFT, top: 0 };

// src/components/section/faq/top-lines/faq-top-lines.tsx
var import_jsx_runtime18 = require("react/jsx-runtime");
function FaqTopLines() {
  return /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(import_jsx_runtime18.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(import_Stack3.default, { spacing: 8, sx: topTriangleStackSx, children: [
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(FaqFloatTriangleDownIcon, { sx: primaryTriangleSx }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(FaqFloatTriangleDownIcon, { sx: smallTriangleSx })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(FaqFloatLine, { vertical: true, sx: verticalFloatLineSx })
  ] });
}
FaqTopLines.displayName = "FaqTopLines";

// src/components/section/faq/bottom-lines/faq-bottom-lines.const.ts
var FAQ_PLUS_ICON_LEFT = 72;

// src/components/section/faq/bottom-lines/faq-bottom-lines.styles.ts
var floatLineEdgeSx = (edge) => ({
  ...edge === "top" ? { top: 0 } : { bottom: 0 },
  left: 0
});
var floatPlusIconEdgeSx = (edge) => ({
  ...edge === "top" ? { top: -8 } : { bottom: -8 },
  left: FAQ_PLUS_ICON_LEFT
});

// src/components/section/faq/bottom-lines/faq-bottom-lines.tsx
var import_jsx_runtime19 = require("react/jsx-runtime");
function FaqBottomLines() {
  return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(import_jsx_runtime19.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(FaqFloatLine, { sx: floatLineEdgeSx("top") }),
    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(FaqFloatLine, { sx: floatLineEdgeSx("bottom") }),
    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(FaqFloatPlusIcon, { sx: floatPlusIconEdgeSx("top") }),
    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(FaqFloatPlusIcon, { sx: floatPlusIconEdgeSx("bottom") })
  ] });
}
FaqBottomLines.displayName = "FaqBottomLines";

// src/components/section/faq/faq-section.tsx
var import_jsx_runtime20 = require("react/jsx-runtime");
var MotionAccordion = import_framer_motion9.m.create(Accordion);
function FaqSection({
  caption = "FAQs",
  title = "Frequently Asked",
  txtGradient = "Questions",
  faqs,
  contactTitle = "Still have questions?",
  contactDescription = "Reach out directly \u2014 we respond within one business day.",
  contactHref,
  contactLabel = "Contact us",
  contactIcon,
  sx,
  ...other
}) {
  const [expanded, setExpanded] = (0, import_react16.useState)(faqs[0]?.question ?? false);
  const fadeIn = fade("in");
  const startIcon = typeof contactIcon === "string" ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(GiselleIcon, { icon: contactIcon }) : contactIcon;
  const edges = /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(FaqTopLines, {}),
    /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_Stack4.default, { sx: footerWrapperSx, children: [
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(FaqBottomLines, {}),
      contactHref ? /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_Box14.default, { sx: contactSectionSx, children: [
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_framer_motion9.m.div, { variants: fadeIn, children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_Typography3.default, { variant: "h4", children: contactTitle }) }),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_framer_motion9.m.div, { variants: fadeIn, children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_Typography3.default, { sx: contactDescriptionSx, children: contactDescription }) }),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_framer_motion9.m.div, { variants: fadeIn, children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_Button2.default, { href: contactHref, startIcon, variant: "contained", color: "inherit", children: contactLabel }) })
      ] }) : null
    ] })
  ] });
  return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(MotionViewport, { sx: motionViewportSx, children: /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(
    PageSection,
    {
      containerPy: 0,
      decoration: false,
      unconstrainedChildren: edges,
      sx: toSxArray(sx),
      ...other,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
          SectionTitle,
          {
            sx: sectionTitleSx,
            caption,
            title,
            txtGradient
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_Box14.default, { sx: contentBoxSx, children: faqs.map(({ question, answer }, index) => /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
          MotionAccordion,
          {
            variants: fade("inUp", { distance: 24 }),
            expanded: expanded === question,
            onChange: (_event, isOpen) => setExpanded(isOpen && question),
            title: question,
            summaryProps: {
              id: `faq-panel${index}-header`,
              "aria-controls": `faq-panel${index}-content`
            },
            children: answer
          },
          question
        )) })
      ]
    }
  ) });
}

// src/components/section/feature-flow/feature-flow-section.tsx
var import_react40 = __toESM(require("react"), 1);

// src/components/section/feature-flow/feature-flow-section.styles.ts
var featureFlowRootSx = (isExpanded) => ({
  pt: { xs: 10, md: 20 },
  pb: isExpanded ? 10 : { xs: 10, md: 20 }
});
var featureFlowGridContainerSx = (isExpanded) => (theme) => ({
  position: "relative",
  pb: isExpanded ? { xs: 5, md: 8 } : 0,
  transition: theme.transitions.create("padding-bottom", {
    duration: theme.transitions.duration.short
  })
});
var featureFlowDescriptionGridSx = (isLeft) => ({
  order: { xs: 1, md: isLeft ? 1 : 2 },
  pl: { md: isLeft ? 0 : 4 }
});
var featureFlowImageGridSx = (isLeft) => ({
  order: { xs: 2, md: isLeft ? 2 : 1 }
});

// src/components/section/feature-flow/flow/use-feature-flow.tsx
var import_react39 = require("react");
var import_Grid2 = __toESM(require("@mui/material/Grid"), 1);
var import_LinearProgress = __toESM(require("@mui/material/LinearProgress"), 1);

// src/components/material/navigation/floating-sub-nav/floating-sub-nav.tsx
var import_react22 = require("react");
var import_framer_motion11 = require("framer-motion");
var import_Box16 = __toESM(require("@mui/material/Box"), 1);

// src/components/material/navigation/floating-sub-nav/floating-sub-nav.styles.ts
var stickyWrapperSx = (theme) => ({
  position: "sticky",
  bottom: { xs: 32, sm: 32, md: 40 },
  height: 0,
  overflow: "visible",
  display: "flex",
  justifyContent: "center",
  zIndex: theme.zIndex.speedDial,
  pointerEvents: "none"
});
var stickyInnerSx = {
  transform: "translateY(-100%)",
  pointerEvents: "auto",
  pb: { xs: "23px", md: "31px" }
};
var fixedWrapperSx = (theme) => ({
  position: "fixed",
  bottom: { xs: 16, md: 24 },
  left: "50%",
  transform: "translateX(-50%)",
  zIndex: theme.zIndex.speedDial
});

// src/components/material/navigation/floating-sub-nav/nav-pill/nav-pill.tsx
var import_react21 = __toESM(require("react"), 1);
var import_framer_motion10 = require("framer-motion");
var import_Box15 = __toESM(require("@mui/material/Box"), 1);
var import_Stack5 = __toESM(require("@mui/material/Stack"), 1);

// src/components/material/navigation/floating-sub-nav/nav-pill/nav-pill.animations.ts
var PILL_EASING = [0.4, 0, 0.2, 1];
var PILL_TRANSITION_DURATION = 0.28;
var pillTransition = {
  duration: PILL_TRANSITION_DURATION,
  ease: PILL_EASING
};
var pillVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 10 }
};

// src/components/material/navigation/floating-sub-nav/nav-pill/nav-pill.const.ts
var PILL_BUTTON_ROW_SPACING = 0.5;

// src/components/material/navigation/floating-sub-nav/nav-pill/nav-pill.styles.ts
var grey500Ch = (theme) => theme.vars.palette.grey["500Channel"];
var pillSx = (theme) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  p: 0.5,
  borderRadius: 2,
  bgcolor: "background.paper",
  border: `1px solid ${channelAlpha(grey500Ch(theme), 0.14)}`,
  boxShadow: [theme.vars.customShadows.z4, theme.vars.customShadows.z16].join(", "),
  ...theme.applyStyles("dark", {
    border: `1px solid ${channelAlpha(grey500Ch(theme), 0.08)}`,
    boxShadow: theme.vars.customShadows.z1
  })
});

// src/components/material/navigation/floating-sub-nav/sub-nav-button/sub-nav-button.tsx
var import_react20 = __toESM(require("react"), 1);
var import_Tooltip2 = __toESM(require("@mui/material/Tooltip"), 1);
var import_ButtonBase = __toESM(require("@mui/material/ButtonBase"), 1);

// src/components/theming/interactive-states/interactive-states.ts
var import_styles5 = require("@mui/material/styles");

// src/components/theming/theme-provider/giselle/tokens/shadows.ts
var import_styles4 = require("@mui/material/styles");

// src/components/theming/theme-provider/giselle/tokens/palette.ts
var import_styles3 = require("@mui/material/styles");

// src/components/theming/theme-provider/giselle/theme-preset.const.ts
var GISELLE_PRIMARY_MAIN = "#2E7D32";
var GISELLE_SECONDARY_MAIN = "#F5A623";

// src/components/theming/theme-provider/giselle/tokens/palette.ts
var BLACK = "#000000";
var WHITE = "#FFFFFF";
function withChannels(colors) {
  const channels = Object.entries(colors).map(([key, hex]) => [`${key}Channel`, hexToChannel(hex)]);
  return { ...colors, ...Object.fromEntries(channels) };
}
function shadesOf(main) {
  return withChannels({
    lighter: (0, import_styles3.rgbToHex)((0, import_styles3.lighten)(main, 0.8)),
    light: (0, import_styles3.rgbToHex)((0, import_styles3.lighten)(main, 0.3)),
    main,
    dark: (0, import_styles3.rgbToHex)((0, import_styles3.darken)(main, 0.25)),
    darker: (0, import_styles3.rgbToHex)((0, import_styles3.darken)(main, 0.5)),
    contrastText: (0, import_styles3.getContrastRatio)(main, WHITE) >= 3 ? WHITE : BLACK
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

// src/components/theming/theme-provider/giselle/tokens/shadows.ts
var ELEVATIONS = [1, 4, 8, 12, 16, 20, 24];
function themeVariable(cssVarPrefix, name) {
  return cssVarPrefix ? `--${cssVarPrefix}-${name}` : `--${name}`;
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
  return (0, import_styles4.createTheme)().shadows.map(
    (shadow) => shadow.replace(
      /rgba\(0,0,0,([\d.]+)\)/g,
      (_match, alpha8) => channelAlpha(colorChannel, Number(alpha8))
    )
  );
}
function customShadowsFor(colorChannel, strength) {
  const tint2 = channelAlpha(colorChannel, strength);
  const elevations = ELEVATIONS.map((level) => {
    const drawIn = Math.floor(level / 3);
    return [`z${level}`, `0 ${level}px ${level * 2}px${drawIn ? ` -${drawIn}px` : ""} ${tint2}`];
  });
  return {
    ...Object.fromEntries(elevations),
    card: `0 0 2px ${channelAlpha(colorChannel, strength + 0.04)}, 0 10px 24px -4px ${tint2}`,
    dropdown: `0 2px 6px ${tint2}, 0 12px 28px -8px ${tint2}`,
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

// src/components/theming/interactive-states/interactive-states.const.ts
var INTERACTIVE_STATE_DIMMED_VEIL = 0.28;
var INTERACTIVE_STATE_DISABLED_VEIL = 0.52;
var INTERACTIVE_STATE_SURFACE_VAR = "--giselle-state-surface";
var INTERACTIVE_STATE_CURRENT_LIFT_PX = 2;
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
    pressed: (0, import_styles5.alpha)(palette.action.active, 2 * palette.action.hoverOpacity),
    selected: (0, import_styles5.alpha)(palette.primary.main, palette.action.selectedOpacity),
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

// src/components/theming/interactive-states/interactive-states.styles.ts
var solidColourLayer = (colour) => `linear-gradient(${colour}, ${colour})`;
var percent = (strength) => `${Math.round(strength * 1e3) / 10}%`;
function stateVeilColour(theme, strength) {
  const paper = theme.vars?.palette.background.paper ?? theme.palette.background.paper;
  return `color-mix(in srgb, var(${INTERACTIVE_STATE_SURFACE_VAR}, ${paper}) ${percent(strength)}, transparent)`;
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
var VEIL_LIFTED = { "&::after": { backgroundColor: "transparent" } };
function interactiveStateSx({
  selected = false,
  current = false,
  dimmed = false,
  disabled = false
} = {}) {
  return (theme) => {
    const states = resolveInteractiveStates(theme);
    const tint2 = selected ? [solidColourLayer(states.selected.backgroundColor)] : [];
    const backgroundLayers = (...washes) => [...washes.map(solidColourLayer), ...tint2].join(", ");
    const base = {
      transition: theme.transitions.create(INTERACTIVE_STATE_TRANSITION_PROPERTIES, {
        duration: INTERACTIVE_STATE_TRANSITION_MS
      }),
      [REDUCED_MOTION_QUERY]: { transition: "none" },
      "&:focus-visible": { ...states.focusRing },
      ...selected && { color: states.selected.color, backgroundImage: backgroundLayers() }
    };
    if (disabled) {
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

// src/components/theming/interactive-states/state-group/state-group.tsx
var import_react18 = require("react");

// src/components/theming/interactive-states/state-group/state-group-context.ts
var import_react17 = require("react");
var StateGroupContext = (0, import_react17.createContext)(null);

// src/components/theming/interactive-states/state-group/state-group.tsx
var import_jsx_runtime21 = require("react/jsx-runtime");
function StateGroup({ current = null, active = true, children }) {
  const value = (0, import_react18.useMemo)(() => ({ current, active }), [current, active]);
  return /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(StateGroupContext.Provider, { value, children });
}
StateGroup.displayName = "StateGroup";

// src/components/theming/interactive-states/state-group/use-state-group-member.ts
var import_react19 = require("react");
function useStateGroupMember(id) {
  const group = (0, import_react19.useContext)(StateGroupContext);
  if (!group || group.current == null) return { current: false, dimmed: false };
  const current = group.current === id;
  return { current, dimmed: group.active && !current };
}

// src/components/material/navigation/floating-sub-nav/sub-nav-button/sub-nav-button.const.ts
var SUB_NAV_BUTTON_SIZE = {
  xs: 36,
  sm: 38,
  md: 42,
  lg: 44
};

// src/components/material/navigation/floating-sub-nav/sub-nav-button/sub-nav-button.styles.ts
var subNavButtonSx = (isActive) => (theme) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
  width: SUB_NAV_BUTTON_SIZE,
  height: SUB_NAV_BUTTON_SIZE,
  p: 0,
  borderRadius: 1.5,
  color: isActive ? "primary.main" : "text.disabled",
  ...interactiveStateSx({ current: isActive })(theme)
});

// src/components/material/navigation/floating-sub-nav/sub-nav-button/sub-nav-button.tsx
var import_jsx_runtime22 = require("react/jsx-runtime");
var SubNavButton = import_react20.default.forwardRef(
  function SubNavButton2({ item, isActive, onPress }, ref) {
    const handleClick = (0, import_react20.useCallback)(() => onPress(item.id), [onPress, item.id]);
    return /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(import_Tooltip2.default, { title: item.label, placement: "top", arrow: true, children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
      import_ButtonBase.default,
      {
        ref,
        disableRipple: true,
        component: "button",
        type: "button",
        "aria-label": item.label,
        "aria-pressed": isActive,
        onClick: handleClick,
        sx: subNavButtonSx(isActive),
        children: item.icon
      }
    ) });
  }
);
SubNavButton.displayName = "SubNavButton";

// src/components/material/navigation/floating-sub-nav/nav-pill/nav-pill.tsx
var import_jsx_runtime23 = require("react/jsx-runtime");
var NavPill = import_react21.default.forwardRef(function NavPill2({ items, activeId, onPress }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
    import_framer_motion10.m.div,
    {
      ref,
      variants: pillVariants,
      initial: "initial",
      animate: "animate",
      exit: "exit",
      transition: pillTransition,
      children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(import_Box15.default, { component: "nav", "aria-label": "Section navigation", sx: pillSx, children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(import_Stack5.default, { direction: "row", spacing: PILL_BUTTON_ROW_SPACING, children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
        SubNavButton,
        {
          item,
          isActive: activeId === item.id,
          onPress
        },
        item.id
      )) }) })
    }
  );
});
NavPill.displayName = "NavPill";

// src/components/material/navigation/floating-sub-nav/floating-sub-nav.tsx
var import_jsx_runtime24 = require("react/jsx-runtime");
function FloatingSubNav({ items, activeId, onSelect, sticky = false }) {
  const handlePress = (0, import_react22.useCallback)((id) => onSelect(id), [onSelect]);
  if (sticky) {
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_Box16.default, { sx: stickyWrapperSx, children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_Box16.default, { sx: stickyInnerSx, children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_framer_motion11.AnimatePresence, { children: activeId !== null && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(NavPill, { items, activeId, onPress: handlePress }) }) }) });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_framer_motion11.AnimatePresence, { children: activeId !== null && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_Box16.default, { sx: fixedWrapperSx, children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(NavPill, { items, activeId, onPress: handlePress }) }) });
}

// src/components/motion/detail-panel/detail-panel.tsx
var import_react32 = __toESM(require("react"), 1);
var import_framer_motion13 = require("framer-motion");
var import_Box25 = __toESM(require("@mui/material/Box"), 1);
var import_Grid = __toESM(require("@mui/material/Grid"), 1);
var import_Stack6 = __toESM(require("@mui/material/Stack"), 1);
var import_Container3 = __toESM(require("@mui/material/Container"), 1);
var import_Typography8 = __toESM(require("@mui/material/Typography"), 1);
var import_useMediaQuery4 = __toESM(require("@mui/material/useMediaQuery"), 1);
var import_styles7 = require("@mui/material/styles");

// src/components/material/data-display/inline-markdown/inline-markdown.tsx
var import_react23 = __toESM(require("react"), 1);
var import_Box18 = __toESM(require("@mui/material/Box"), 1);
var import_Link2 = __toESM(require("@mui/material/Link"), 1);

// src/utils/safe-href/safe-href.ts
var SAFE_HREF_FALLBACK = "#";
var SAFE_HREF_CHECK_BASE = "http://localhost";
function resolveSafeHref(href) {
  try {
    const { protocol } = new URL(href, SAFE_HREF_CHECK_BASE);
    return protocol === "javascript:" ? SAFE_HREF_FALLBACK : href;
  } catch {
    return SAFE_HREF_FALLBACK;
  }
}
var SAFE_LINK_SCHEMES = ["http:", "https:", "mailto:", "tel:"];
function isSafeLinkHref(href) {
  try {
    const { protocol } = new URL(href, SAFE_HREF_CHECK_BASE);
    return SAFE_LINK_SCHEMES.includes(protocol);
  } catch {
    return false;
  }
}

// src/components/material/data-display/glossary-term-tooltip/glossary-term-tooltip.tsx
var import_Link = __toESM(require("@mui/material/Link"), 1);

// src/components/material/data-display/rich-tooltip/rich-tooltip.tsx
var import_Box17 = __toESM(require("@mui/material/Box"), 1);
var import_Fade = __toESM(require("@mui/material/Fade"), 1);
var import_Tooltip3 = __toESM(require("@mui/material/Tooltip"), 1);
var import_Typography4 = __toESM(require("@mui/material/Typography"), 1);

// src/components/material/data-display/rich-tooltip/rich-tooltip.const.ts
var RICH_TOOLTIP_MAX_WIDTH = 280;
var RICH_TOOLTIP_BORDER_WIDTH = 2;
var RICH_TOOLTIP_FADE_MS = 160;

// src/components/material/data-display/rich-tooltip/rich-tooltip.styles.ts
var COMMON_BLACK_CHANNEL = "var(--mui-palette-common-blackChannel)";
var OUTLINE = `${RICH_TOOLTIP_BORDER_WIDTH}px solid ${channelAlpha(
  "var(--mui-palette-primary-mainChannel)",
  0.64
)}`;
var richTooltipCardSx = {
  bgcolor: "background.paper",
  color: "text.primary",
  maxWidth: RICH_TOOLTIP_MAX_WIDTH,
  p: 1.5,
  border: OUTLINE,
  boxShadow: "none",
  filter: `drop-shadow(0 4px 14px ${channelAlpha(COMMON_BLACK_CHANNEL, 0.2)})`
};
var richTooltipArrowSx = {
  color: "background.paper",
  "&::before": { border: OUTLINE }
};
var richTooltipHeadingRowSx = {
  display: "flex",
  alignItems: "center",
  gap: 1
};
var richTooltipHeadingSx = {
  color: "text.primary",
  fontWeight: 600
};
var richTooltipBodySx = {
  color: "text.secondary",
  mt: 0.5
};

// src/components/material/data-display/rich-tooltip/rich-tooltip.tsx
var import_jsx_runtime25 = require("react/jsx-runtime");
function RichTooltip({
  children,
  title,
  description,
  icon,
  interactive = false,
  sx,
  ...other
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
    import_Tooltip3.default,
    {
      arrow: true,
      describeChild: true,
      placement: "top",
      disableInteractive: !interactive,
      slots: { transition: import_Fade.default },
      slotProps: {
        transition: { timeout: RICH_TOOLTIP_FADE_MS },
        tooltip: { sx: [richTooltipCardSx, ...Array.isArray(sx) ? sx : [sx]] },
        arrow: { sx: richTooltipArrowSx }
      },
      title: /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_Box17.default, { sx: richTooltipHeadingRowSx, children: [
          icon,
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_Typography4.default, { variant: "subtitle2", component: "span", sx: richTooltipHeadingSx, children: title })
        ] }),
        description && /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_Typography4.default, { variant: "body2", sx: richTooltipBodySx, children: description })
      ] }),
      ...other,
      children
    }
  );
}
RichTooltip.displayName = "RichTooltip";

// src/components/material/data-display/glossary-term-tooltip/glossary-term-tooltip.const.ts
var DEFAULT_READ_DEFINITION_LABEL = "Read definition";

// src/components/material/data-display/glossary-term-tooltip/glossary-term-tooltip.styles.ts
var glossaryReadLinkSx = {
  display: "block",
  width: "fit-content",
  mt: 1,
  fontWeight: 600
};

// src/components/material/data-display/glossary-term-tooltip/glossary-term-tooltip.tsx
var import_jsx_runtime26 = require("react/jsx-runtime");
function GlossaryTermTooltip({
  term,
  href,
  readLabel = DEFAULT_READ_DEFINITION_LABEL,
  onReadClick,
  children
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
    RichTooltip,
    {
      interactive: true,
      disableTouchListener: true,
      title: term.title,
      description: /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
        term.description,
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_Link.default, { href, onClick: onReadClick, underline: "hover", sx: glossaryReadLinkSx, children: readLabel })
      ] }),
      children
    }
  );
}
GlossaryTermTooltip.displayName = "GlossaryTermTooltip";

// src/components/material/data-display/glossary-term-tooltip/glossary-term-tooltip.utils.ts
function keyOf(href) {
  try {
    return decodeURI(href);
  } catch {
    return href;
  }
}
function createGlossaryLookup(terms = []) {
  const byAddress = /* @__PURE__ */ new Map();
  terms.forEach((term) => {
    const key = keyOf(term.href);
    if (key && !byAddress.has(key)) byAddress.set(key, term);
  });
  return (href) => href ? byAddress.get(keyOf(href)) : void 0;
}

// src/components/material/data-display/inline-markdown/inline-markdown.styles.ts
var inlineMarkdownCodeSx = {
  fontFamily: "monospace",
  fontSize: "0.875em",
  px: 0.5,
  borderRadius: 0.5,
  bgcolor: "action.hover"
};

// src/components/material/data-display/inline-markdown/inline-markdown.utils.ts
var INLINE_MARKDOWN_PATTERN = /`([^`]+)`|(\*\*)?\[([^\]]+)\]\(((?:[^()\s]|\([^()\s]*\))+)\)\2|\*\*([^*\s](?:[^*]*[^*\s])?)\*\*/g;
var SAFE_LINK_HREF_PATTERN = /^https:\/\/[^/]/i;
function parseInlineMarkdown(text2, allowHref) {
  const tokens = [];
  let lastIndex = 0;
  for (const match of text2.matchAll(INLINE_MARKDOWN_PATTERN)) {
    const [full, code, boldMarker, linkText, linkHref, bold] = match;
    if (match.index > lastIndex) {
      tokens.push({ type: "text", text: text2.slice(lastIndex, match.index) });
    }
    if (code !== void 0) {
      tokens.push({ type: "code", text: code });
    } else if (linkText !== void 0 && linkHref !== void 0) {
      const link = {
        type: "link",
        href: SAFE_LINK_HREF_PATTERN.test(linkHref) || allowHref?.(linkHref) ? linkHref : null,
        children: parseInlineMarkdown(linkText, allowHref)
      };
      tokens.push(boldMarker ? { type: "bold", children: [link] } : link);
    } else if (bold !== void 0) {
      tokens.push({ type: "bold", children: parseInlineMarkdown(bold, allowHref) });
    }
    lastIndex = match.index + full.length;
  }
  if (lastIndex < text2.length) tokens.push({ type: "text", text: text2.slice(lastIndex) });
  return tokens;
}
function stripInlineMarkdown(text2) {
  return toPlainText(parseInlineMarkdown(text2));
}
function toPlainText(tokens) {
  return tokens.map(
    (token) => token.type === "text" || token.type === "code" ? token.text : toPlainText(token.children)
  ).join("");
}

// src/components/material/data-display/inline-markdown/inline-markdown.tsx
var import_jsx_runtime27 = require("react/jsx-runtime");
function renderTokens(tokens, findTerm, readLabel) {
  const inner = (children) => renderTokens(children, findTerm, readLabel);
  return tokens.map((token, index) => {
    switch (token.type) {
      case "text":
        return /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(import_react23.Fragment, { children: token.text }, index);
      case "code":
        return /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(import_Box18.default, { component: "code", sx: inlineMarkdownCodeSx, children: token.text }, index);
      case "bold":
        return /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("strong", { children: inner(token.children) }, index);
      case "link": {
        if (token.href === null) return /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(import_react23.Fragment, { children: inner(token.children) }, index);
        const link = /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(import_Link2.default, { href: token.href, underline: "hover", children: inner(token.children) }, index);
        const term = findTerm(token.href);
        return term ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(GlossaryTermTooltip, { term, href: token.href, readLabel, children: link }, index) : link;
      }
    }
  });
}
var InlineMarkdown = import_react23.default.forwardRef(
  function InlineMarkdown2({ children, glossary, sx, ...other }, ref) {
    const findTerm = createGlossaryLookup(glossary?.terms);
    const tokens = parseInlineMarkdown(
      children,
      (href) => Boolean(findTerm(href)) && isSafeLinkHref(href)
    );
    return /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(import_Box18.default, { ref, component: "span", sx: [...Array.isArray(sx) ? sx : [sx]], ...other, children: renderTokens(tokens, findTerm, glossary?.labels?.readDefinition) });
  }
);
InlineMarkdown.displayName = "InlineMarkdown";

// src/components/material/surfaces/card/metric/metric-card.tsx
var import_Box20 = __toESM(require("@mui/material/Box"), 1);
var import_Paper = __toESM(require("@mui/material/Paper"), 1);
var import_Typography5 = __toESM(require("@mui/material/Typography"), 1);

// src/components/material/surfaces/card/metric/metric-card.const.ts
var METRIC_CARD_ICON_BOX_SIZE = 36;

// src/components/material/surfaces/card/metric/metric-card.styles.ts
var metricCardPaperSx = {
  py: 3,
  pl: 3,
  pr: 2.5,
  position: "relative",
  overflow: "hidden"
};
var metricCardShadowSx = (theme) => ({
  boxShadow: theme.vars?.customShadows.z4 ?? theme.shadows[4]
});
var decorationOverlaySx = {
  position: "absolute",
  inset: 0,
  zIndex: 0,
  pointerEvents: "none"
};
var metricCardContentSx = {
  position: "relative",
  zIndex: 1,
  flexGrow: 1
};
var metricCardValueSx = {
  typography: "h3"
};
var metricCardLabelSx = {
  color: "text.secondary"
};
var metricCardSublabelSx = {
  color: "text.disabled",
  mt: 0.25
};
var metricCardIconBoxSx = (color) => (theme) => ({
  top: 24,
  right: 20,
  width: METRIC_CARD_ICON_BOX_SIZE,
  height: METRIC_CARD_ICON_BOX_SIZE,
  position: "absolute",
  zIndex: 1,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: theme.vars.palette[color]?.main
});

// src/components/material/surfaces/card/metric/metric-card-decoration/metric-card-decoration.tsx
var import_react24 = __toESM(require("react"), 1);
var import_Box19 = __toESM(require("@mui/material/Box"), 1);

// src/components/material/surfaces/card/metric/metric-card-decoration/metric-card-decoration.const.ts
var METRIC_CARD_DECORATION_SIZE = 140;

// src/components/material/surfaces/card/metric/metric-card-decoration/metric-card-decoration.styles.ts
var metricCardDecorationSx = (color) => (theme) => ({
  top: -40,
  right: -56,
  width: METRIC_CARD_DECORATION_SIZE,
  height: METRIC_CARD_DECORATION_SIZE,
  opacity: 0.1,
  borderRadius: 4,
  position: "absolute",
  transform: "rotate(40deg)",
  background: `linear-gradient(to right, ${theme.vars.palette[color]?.main}, transparent)`
});

// src/components/material/surfaces/card/metric/metric-card-decoration/metric-card-decoration.tsx
var import_jsx_runtime28 = require("react/jsx-runtime");
var MetricCardDecoration = import_react24.default.forwardRef(
  function MetricCardDecoration2({ color = "primary", sx, ...other }, ref) {
    const rootSx2 = [metricCardDecorationSx(color), ...Array.isArray(sx) ? sx : [sx]];
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(import_Box19.default, { ref, sx: rootSx2, ...other });
  }
);
MetricCardDecoration.displayName = "MetricCardDecoration";

// src/components/material/surfaces/card/metric/metric-card.tsx
var import_jsx_runtime29 = require("react/jsx-runtime");
function MetricCard({
  value,
  label,
  sublabel,
  icon,
  color = "primary",
  decoration,
  elevation = 0,
  sx,
  ...other
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(
    import_Paper.default,
    {
      elevation,
      sx: [
        metricCardPaperSx,
        // The z4 token shadow is the default look; an explicit elevation keeps MUI's own shadow.
        elevation === 0 && metricCardShadowSx,
        ...Array.isArray(sx) ? sx : [sx]
      ],
      ...other,
      children: [
        decoration && /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(import_Box20.default, { "aria-hidden": "true", sx: decorationOverlaySx, children: decoration }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(import_Box20.default, { sx: metricCardContentSx, children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(import_Box20.default, { sx: metricCardValueSx, children: value }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(import_Typography5.default, { noWrap: true, variant: "subtitle2", component: "div", sx: metricCardLabelSx, children: label }),
          sublabel && /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(import_Typography5.default, { noWrap: true, variant: "caption", component: "div", sx: metricCardSublabelSx, children: sublabel })
        ] }),
        icon && /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(import_Box20.default, { "aria-hidden": "true", sx: metricCardIconBoxSx(color), children: icon })
      ]
    }
  );
}

// src/components/material/data-display/icon/tech-strip/tech-icon-strip.tsx
var import_jsx_runtime30 = require("react/jsx-runtime");
function TechIconStrip({
  items,
  heading,
  centeredWrap = false,
  sx,
  ...other
}) {
  const iconStripItems = items.map((item) => ({
    key: item.label,
    icon: item.icon,
    label: item.label
  }));
  return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
    IconStrip,
    {
      items: iconStripItems,
      heading,
      centeredWrap,
      sx,
      ...other
    }
  );
}

// src/components/material/navigation/giselle-stepper/giselle-stepper.tsx
var import_react26 = __toESM(require("react"), 1);
var import_Box22 = __toESM(require("@mui/material/Box"), 1);
var import_IconButton2 = __toESM(require("@mui/material/IconButton"), 1);
var import_Step = __toESM(require("@mui/material/Step"), 1);
var import_StepButton = __toESM(require("@mui/material/StepButton"), 1);
var import_StepContent = __toESM(require("@mui/material/StepContent"), 1);
var import_StepLabel = __toESM(require("@mui/material/StepLabel"), 1);
var import_Stepper = __toESM(require("@mui/material/Stepper"), 1);
var import_useMediaQuery3 = __toESM(require("@mui/material/useMediaQuery"), 1);

// src/components/material/navigation/giselle-stepper/actions/giselle-stepper-actions.tsx
var import_react25 = __toESM(require("react"), 1);
var import_Box21 = __toESM(require("@mui/material/Box"), 1);
var import_Button3 = __toESM(require("@mui/material/Button"), 1);

// src/components/material/navigation/giselle-stepper/actions/giselle-stepper-actions.const.ts
var GISELLE_STEPPER_ACTIONS_DEFAULT_BACK_LABEL = "Back";
var GISELLE_STEPPER_ACTIONS_DEFAULT_NEXT_LABEL = "Next";
var GISELLE_STEPPER_ACTIONS_SIZE = "small";
var GISELLE_STEPPER_ACTIONS_NEXT_VARIANT = "outlined";

// src/components/material/navigation/giselle-stepper/actions/giselle-stepper-actions.styles.ts
var giselleStepperActionsRowSx = { display: "flex", gap: 1 };

// src/components/material/navigation/giselle-stepper/giselle-stepper.const.ts
var GISELLE_STEPPER_REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
var GISELLE_STEPPER_DEFAULT_ORIENTATION = "vertical";
var GISELLE_STEPPER_DEFAULT_NON_LINEAR = true;
var GISELLE_STEPPER_CIRCLE_COMPONENT = "span";
var GISELLE_STEPPER_INSTANT_TRANSITION = 0;
var GISELLE_STEPPER_ANIMATED_TRANSITION = "auto";
var GISELLE_STEPPER_SMALL_CIRCLE_SIZE = 24;
var GISELLE_STEPPER_LARGE_CIRCLE_SIZE = 40;
var GISELLE_STEPPER_LINE_WIDTH = 2;
var GISELLE_STEPPER_CIRCLE_GAP = 8;

// src/components/material/navigation/giselle-stepper/giselle-stepper.utils.ts
function resolveGiselleStepperCircle(items) {
  return items.length > 0 && items.every((item) => item.icon != null) ? "large" : "small";
}
function clampGiselleStepperIndex(index, lastIndex) {
  return Math.min(Math.max(Math.trunc(index), 0), lastIndex);
}
function isGiselleStepperInteractive(orientation, hasPickListener) {
  return orientation === "vertical" || hasPickListener;
}
function stepHasContent(vertical, item) {
  return vertical && item.content != null;
}
function isCircleReached(isOpen, item) {
  return isOpen || Boolean(item.completed);
}
function circleContent(circle2, item, index) {
  return circle2 === "large" ? item.icon : index + 1;
}
function resolveStepTransition(reducedMotion, anchorClickedStep) {
  return reducedMotion || anchorClickedStep ? GISELLE_STEPPER_INSTANT_TRANSITION : GISELLE_STEPPER_ANIMATED_TRANSITION;
}
function resolveStepButtonAria(inputs) {
  const { vertical, hasContent, isOpen, contentId } = inputs;
  return {
    "aria-expanded": hasContent ? isOpen : void 0,
    "aria-controls": hasContent && isOpen ? contentId : void 0,
    "aria-current": !vertical && isOpen ? "step" : void 0
  };
}
function resolveStepAnchor(inputs) {
  const { anchorClickedStep, clicked, index, openIndex } = inputs;
  return anchorClickedStep && clicked && index !== openIndex ? { element: clicked, top: clicked.getBoundingClientRect().top } : null;
}
function resolveFocusTarget(moveFocus, index, openIndex) {
  return moveFocus && index !== openIndex ? index : null;
}

// src/components/material/navigation/giselle-stepper/actions/giselle-stepper-actions.tsx
var import_jsx_runtime31 = require("react/jsx-runtime");
var GiselleStepperActions = import_react25.default.forwardRef(
  function GiselleStepperActions2({ activeIndex, stepCount, onActiveIndexChange, backLabel, nextLabel, sx, ...other }, ref) {
    const lastIndex = stepCount - 1;
    const openIndex = clampGiselleStepperIndex(activeIndex, lastIndex);
    const backButtonClick = () => onActiveIndexChange(openIndex - 1);
    const nextButtonClick = () => onActiveIndexChange(openIndex + 1);
    return /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)(
      import_Box21.default,
      {
        ref,
        sx: [giselleStepperActionsRowSx, ...Array.isArray(sx) ? sx : [sx]],
        ...other,
        children: [
          openIndex > 0 && /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(import_Button3.default, { size: GISELLE_STEPPER_ACTIONS_SIZE, onClick: backButtonClick, children: backLabel ?? GISELLE_STEPPER_ACTIONS_DEFAULT_BACK_LABEL }),
          openIndex < lastIndex && /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
            import_Button3.default,
            {
              size: GISELLE_STEPPER_ACTIONS_SIZE,
              variant: GISELLE_STEPPER_ACTIONS_NEXT_VARIANT,
              onClick: nextButtonClick,
              children: nextLabel ?? GISELLE_STEPPER_ACTIONS_DEFAULT_NEXT_LABEL
            }
          )
        ]
      }
    );
  }
);
GiselleStepperActions.displayName = "GiselleStepperActions";

// src/components/material/navigation/giselle-stepper/giselle-stepper.styles.ts
var import_styles6 = require("@mui/material/styles");
var circleSizePx = (circle2) => circle2 === "large" ? GISELLE_STEPPER_LARGE_CIRCLE_SIZE : GISELLE_STEPPER_SMALL_CIRCLE_SIZE;
function giselleStepperRootSx(circle2, inverted, horizontal) {
  const size = circleSizePx(circle2);
  const lineOffset = `${size / 2 - GISELLE_STEPPER_LINE_WIDTH / 2}px`;
  return (theme) => {
    const white = theme.palette.common.white;
    return {
      // A step's caption (`optional`) reads above its title. Only the order on screen: a screen reader still gets the
      // title first.
      "& .MuiStepLabel-labelContainer": { display: "flex", flexDirection: "column-reverse" },
      "& .MuiStepConnector-line": {
        minHeight: 8,
        borderLeftWidth: GISELLE_STEPPER_LINE_WIDTH,
        borderTopWidth: GISELLE_STEPPER_LINE_WIDTH,
        ...inverted && { borderColor: (0, import_styles6.alpha)(white, 0.35) }
      },
      // The rail runs under the centre of the circles, and the open step's content lines up with it.
      "& .MuiStepConnector-vertical, & .MuiStepContent-root": { ml: lineOffset },
      "& .MuiStepConnector-alternativeLabel": {
        top: lineOffset,
        left: `calc(-50% + ${size / 2 + GISELLE_STEPPER_CIRCLE_GAP}px)`,
        right: `calc(50% + ${size / 2 + GISELLE_STEPPER_CIRCLE_GAP}px)`
      },
      "& .MuiStepContent-root": {
        borderLeftWidth: GISELLE_STEPPER_LINE_WIDTH,
        typography: "body1",
        color: inverted ? (0, import_styles6.alpha)(white, 0.88) : "text.secondary",
        ...inverted && { borderColor: (0, import_styles6.alpha)(white, 0.35) }
      },
      // A title is larger than the text under it: `h6` over body text. Labels under the circles are one step smaller.
      "& .MuiStepLabel-label": {
        typography: horizontal ? "subtitle1" : "h6",
        ...inverted && {
          color: (0, import_styles6.alpha)(white, 0.78),
          "&.Mui-active, &.Mui-completed": { color: theme.vars.palette.common.white }
        }
      }
    };
  };
}
var giselleStepperButtonSx = { textAlign: "left", py: 1, px: 0, mx: 0 };
var giselleStepperActionsPlacementSx = { mt: 2 };
function giselleStepperCircleSx(circle2, reached, inverted, checked = false) {
  const size = circleSizePx(circle2);
  return (theme) => {
    const { selected } = resolveInteractiveStates(theme);
    const palette = theme.vars.palette;
    const looks = {
      light: {
        reached: { backgroundColor: selected.backgroundColor, color: selected.color },
        rest: { backgroundColor: palette.action.hover, color: palette.text.secondary }
      },
      inverted: {
        reached: { backgroundColor: palette.primary.light, color: palette.common.black },
        rest: {
          backgroundColor: (0, import_styles6.alpha)(theme.palette.common.white, 0.16),
          color: palette.common.white
        }
      }
    };
    const colours = checked ? { backgroundColor: palette.success.main, color: palette.common.white } : looks[inverted ? "inverted" : "light"][reached ? "reached" : "rest"];
    return {
      width: size,
      height: size,
      borderRadius: "50%",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      typography: circle2 === "large" ? "subtitle1" : "caption",
      fontWeight: 600,
      ...colours
    };
  };
}
var giselleStepperDoneLabelSx = {
  "& .MuiStepLabel-labelContainer": { opacity: 0.55 }
};
var giselleStepperToggleRowSx = { position: "relative" };
var giselleStepperToggleSx = {
  position: "absolute",
  left: 0,
  top: "50%",
  transform: "translateY(-50%)",
  width: GISELLE_STEPPER_SMALL_CIRCLE_SIZE,
  height: GISELLE_STEPPER_SMALL_CIRCLE_SIZE,
  p: 0,
  borderRadius: "50%",
  "&:hover, &.Mui-focusVisible": (theme) => ({
    backgroundColor: "transparent",
    boxShadow: `0 0 0 2px ${theme.vars.palette.success.main}`
  })
};

// src/components/material/navigation/giselle-stepper/giselle-stepper.tsx
var import_jsx_runtime32 = require("react/jsx-runtime");
var GiselleStepper = import_react26.default.forwardRef(
  function GiselleStepper2({
    items,
    activeIndex,
    onActiveIndexChange,
    showActions = false,
    anchorClickedStep = false,
    completedCheck = false,
    backLabel,
    nextLabel,
    inverted = false,
    orientation = GISELLE_STEPPER_DEFAULT_ORIENTATION,
    nonLinear = GISELLE_STEPPER_DEFAULT_NON_LINEAR,
    sx,
    ...other
  }, ref) {
    const [internalIndex, setInternalIndex] = (0, import_react26.useState)(0);
    const reducedMotion = (0, import_useMediaQuery3.default)(GISELLE_STEPPER_REDUCED_MOTION_QUERY);
    const idPrefix = (0, import_react26.useId)();
    const buttonRefs = (0, import_react26.useRef)([]);
    const focusAfterRender = (0, import_react26.useRef)(null);
    const lastIndex = items.length - 1;
    const isControlled = activeIndex !== void 0;
    const openIndex = clampGiselleStepperIndex(
      isControlled ? activeIndex : internalIndex,
      lastIndex
    );
    (0, import_react26.useEffect)(() => {
      if (focusAfterRender.current === openIndex) {
        buttonRefs.current[openIndex]?.focus();
        focusAfterRender.current = null;
      }
    }, [openIndex]);
    const anchor = (0, import_react26.useRef)(null);
    (0, import_react26.useLayoutEffect)(() => {
      const held = anchor.current;
      if (!held) return void 0;
      anchor.current = null;
      let cancelled = false;
      queueMicrotask(() => {
        if (cancelled) return;
        const delta = held.element.getBoundingClientRect().top - held.top;
        if (Math.abs(delta) > 0.5) window.scrollBy(0, delta);
      });
      return () => {
        cancelled = true;
      };
    }, [openIndex]);
    if (lastIndex < 0) return null;
    const vertical = orientation === "vertical";
    const interactive = isGiselleStepperInteractive(orientation, onActiveIndexChange !== void 0);
    const circle2 = resolveGiselleStepperCircle(items);
    const pickStep = (index, moveFocus, clicked) => {
      anchor.current = resolveStepAnchor({ anchorClickedStep, clicked, index, openIndex });
      focusAfterRender.current = resolveFocusTarget(moveFocus, index, openIndex);
      if (!isControlled) setInternalIndex(index);
      onActiveIndexChange?.(index);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
      import_Stepper.default,
      {
        ref,
        nonLinear,
        orientation,
        activeStep: openIndex,
        "data-circle": circle2,
        "data-inverted": inverted ? "" : void 0,
        sx: [giselleStepperRootSx(circle2, inverted, !vertical), ...Array.isArray(sx) ? sx : [sx]],
        ...other,
        children: items.map((item, index) => {
          const isOpen = index === openIndex;
          const hasContent = stepHasContent(vertical, item);
          const contentId = `${idPrefix}-step-${index}`;
          const stepButtonRef = (element) => {
            buttonRefs.current[index] = element;
          };
          const stepButtonClick = (event) => pickStep(index, false, event.currentTarget);
          const stepActionsActiveIndexChange = (picked) => pickStep(picked, true);
          const showsCheck = completedCheck && circle2 === "small" && Boolean(item.completed);
          const ticking = interactive && vertical && item.onToggleCompleted !== void 0;
          const circleNode = /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
            import_Box22.default,
            {
              component: GISELLE_STEPPER_CIRCLE_COMPONENT,
              "aria-hidden": circle2 === "large" ? true : void 0,
              sx: giselleStepperCircleSx(
                circle2,
                isCircleReached(isOpen, item),
                inverted,
                showsCheck
              ),
              children: showsCheck ? /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(GiselleIcon, { icon: "solar:check-bold", width: 14, "aria-hidden": true }) : circleContent(circle2, item, index)
            }
          );
          return /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(
            import_Step.default,
            {
              completed: item.completed ?? false,
              sx: showsCheck ? giselleStepperDoneLabelSx : void 0,
              disabled: item.disabled,
              ...item.stepProps,
              children: [
                interactive ? /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(import_Box22.default, { sx: ticking ? giselleStepperToggleRowSx : void 0, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
                    import_StepButton.default,
                    {
                      ref: stepButtonRef,
                      onClick: stepButtonClick,
                      ...resolveStepButtonAria({ vertical, hasContent, isOpen, contentId }),
                      icon: circleNode,
                      optional: item.optional,
                      sx: vertical ? giselleStepperButtonSx : void 0,
                      ...item.buttonProps,
                      children: item.title
                    }
                  ),
                  ticking && /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
                    import_IconButton2.default,
                    {
                      role: "checkbox",
                      "aria-checked": Boolean(item.completed),
                      "aria-label": item.toggleLabel,
                      onClick: () => item.onToggleCompleted?.(!item.completed),
                      sx: giselleStepperToggleSx,
                      "data-stepper-tick": ""
                    }
                  )
                ] }) : /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(import_StepLabel.default, { icon: circleNode, optional: item.optional, children: item.title }),
                hasContent && /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(
                  import_StepContent.default,
                  {
                    id: contentId,
                    transitionDuration: resolveStepTransition(reducedMotion, anchorClickedStep),
                    children: [
                      item.content,
                      showActions && /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
                        GiselleStepperActions,
                        {
                          activeIndex: index,
                          stepCount: items.length,
                          onActiveIndexChange: stepActionsActiveIndexChange,
                          backLabel,
                          nextLabel,
                          sx: giselleStepperActionsPlacementSx
                        }
                      )
                    ]
                  }
                )
              ]
            },
            item.id
          );
        })
      }
    );
  }
);
GiselleStepper.displayName = "GiselleStepper";

// src/components/motion/highlight-carousel/highlight-carousel.tsx
var import_react28 = __toESM(require("react"), 1);
var import_framer_motion12 = require("framer-motion");
var import_Box24 = __toESM(require("@mui/material/Box"), 1);
var import_Link3 = __toESM(require("@mui/material/Link"), 1);
var import_IconButton3 = __toESM(require("@mui/material/IconButton"), 1);
var import_Typography7 = __toESM(require("@mui/material/Typography"), 1);

// src/components/motion/highlight-carousel/highlight-carousel.styles.ts
var COMMON_BLACK_CHANNEL2 = "var(--mui-palette-common-blackChannel)";
var COMMON_WHITE_CHANNEL = "var(--mui-palette-common-whiteChannel)";
var crossfadeOpacitySx = (isActive, durationSeconds) => ({
  opacity: isActive ? 1 : 0,
  transition: `opacity ${durationSeconds}s ease`
});
var HIGHLIGHT_CAROUSEL_HEIGHT = 570;
var highlightCarouselRootSx = {
  position: "relative",
  height: HIGHLIGHT_CAROUSEL_HEIGHT,
  borderRadius: 2,
  overflow: "hidden"
};
var highlightCarouselRatioSx = (ratio) => ({
  height: "auto",
  aspectRatio: ratio
});
var highlightSlideImageSx = (isActive) => ({
  position: "absolute",
  inset: 0,
  width: 1,
  height: 1,
  objectFit: "cover",
  objectPosition: "center top",
  ...crossfadeOpacitySx(isActive, 0.5)
});
var highlightScrimSx = {
  position: "absolute",
  inset: 0,
  pointerEvents: "none",
  background: `linear-gradient(to top, ${channelAlpha(COMMON_BLACK_CHANNEL2, 1)} 0%, ${channelAlpha(COMMON_BLACK_CHANNEL2, 0.5)} 40%, transparent 69%)`
};
var highlightTextSlotSx = {
  position: "relative",
  height: 1,
  display: "flex",
  flexDirection: "column",
  justifyContent: "flex-end",
  px: { xs: 3, md: 4 },
  pb: { xs: 3, md: 4 },
  color: "common.white"
};
var highlightTitleSx = {
  mb: 1
};
var highlightLearnMoreLinkSx = {
  mt: 1,
  display: "inline-block",
  color: "inherit"
};
var highlightControlsRowSx = {
  position: "absolute",
  top: 16,
  right: 16,
  display: "flex",
  alignItems: "center",
  gap: 1
};
var highlightDetailTextSx = {
  color: channelAlpha(COMMON_WHITE_CHANNEL, 0.9),
  lineHeight: 1.7
};
var highlightIndexLabelSx = {
  color: "common.white",
  minWidth: 32,
  textAlign: "center"
};
var highlightDotsWrapperSx = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 2
};
var highlightDotsCardSx = {
  width: 1
};
var highlightArrowButtonSx = {
  color: "common.white",
  bgcolor: channelAlpha(COMMON_WHITE_CHANNEL, 0.12)
};

// src/components/motion/highlight-carousel/highlight-carousel.animations.ts
var HIGHLIGHT_TEXT_SLIDE_DISTANCE = 24;
var highlightTextVariants = (distance2) => ({
  enter: (step) => ({
    opacity: 0,
    x: step >= 0 ? distance2 : -distance2
  }),
  center: { opacity: 1, x: 0 },
  exit: (step) => ({
    opacity: 0,
    x: step >= 0 ? -distance2 : distance2
  })
});

// src/components/motion/highlight-carousel/highlight-dots/highlight-dots.tsx
var import_react27 = __toESM(require("react"), 1);
var import_Box23 = __toESM(require("@mui/material/Box"), 1);
var import_ButtonBase2 = __toESM(require("@mui/material/ButtonBase"), 1);
var import_Typography6 = __toESM(require("@mui/material/Typography"), 1);

// src/components/motion/highlight-carousel/highlight-dots/highlight-dots.const.ts
var HIGHLIGHT_DOT_SIZE = 12;
var HIGHLIGHT_DOT_ACTIVE_WIDTH = 24;
var HIGHLIGHT_DOT_HIT_PADDING = 6;
var HIGHLIGHT_DOT_INACTIVE_ALPHA = 0.24;
var HIGHLIGHT_DOTS_GROUP_LABEL = "Highlight navigation";
var highlightDotLabel = (index, count) => `Go to highlight ${index + 1} of ${count}`;
var highlightDotsAnnouncement = (selectedIndex, count) => `Highlight ${selectedIndex + 1} of ${count}`;

// src/components/motion/highlight-carousel/highlight-dots/highlight-dots.styles.ts
var highlightDotsRowSx = {
  display: "flex",
  alignItems: "center",
  gap: 0.5
};
var highlightDotSx = (isActive) => (theme) => ({
  boxSizing: "content-box",
  width: isActive ? HIGHLIGHT_DOT_ACTIVE_WIDTH : HIGHLIGHT_DOT_SIZE,
  height: HIGHLIGHT_DOT_SIZE,
  p: `${HIGHLIGHT_DOT_HIT_PADDING}px`,
  borderRadius: `${HIGHLIGHT_DOT_SIZE}px`,
  backgroundClip: "content-box",
  bgcolor: isActive ? "info.main" : channelAlpha("var(--mui-palette-info-mainChannel)", HIGHLIGHT_DOT_INACTIVE_ALPHA),
  transition: theme.transitions.create(["width", "background-color"], {
    duration: theme.transitions.duration.short
  }),
  "&:focus-visible, &.Mui-focusVisible": { ...resolveInteractiveStates(theme).focusRing }
});
var highlightDotsLiveRegionSx = {
  position: "absolute",
  width: "1px",
  height: "1px",
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
  m: "-1px",
  p: 0,
  border: 0
};

// src/components/motion/highlight-carousel/highlight-dots/highlight-dots.tsx
var import_jsx_runtime33 = require("react/jsx-runtime");
var HighlightDots = import_react27.default.forwardRef(
  function HighlightDots2({ count, selectedIndex, onSelect, sx, ...other }, ref) {
    return /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)(
      import_Box23.default,
      {
        ref,
        role: "group",
        "aria-label": HIGHLIGHT_DOTS_GROUP_LABEL,
        sx: [highlightDotsRowSx, ...Array.isArray(sx) ? sx : [sx]],
        ...other,
        children: [
          Array.from({ length: count }, (_, index) => {
            const isActive = index === selectedIndex;
            return /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(
              import_ButtonBase2.default,
              {
                "aria-label": highlightDotLabel(index, count),
                "aria-current": isActive ? "true" : void 0,
                onClick: () => {
                  if (!isActive) onSelect(index);
                },
                sx: highlightDotSx(isActive)
              },
              index
            );
          }),
          /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(import_Typography6.default, { component: "span", "aria-live": "polite", sx: highlightDotsLiveRegionSx, children: highlightDotsAnnouncement(selectedIndex, count) })
        ]
      }
    );
  }
);
HighlightDots.displayName = "HighlightDots";

// src/components/motion/highlight-carousel/highlight-carousel.tsx
var import_jsx_runtime34 = require("react/jsx-runtime");
function wrapIndex(index, count) {
  return (Math.trunc(index) % count + count) % count;
}
var HighlightCarousel = import_react28.default.forwardRef(
  function HighlightCarousel2({ cards, navigation = "overlay", activeIndex, onActiveIndexChange, ratio, sx, ...other }, ref) {
    const [internalIndex, setInternalIndex] = (0, import_react28.useState)(0);
    const reducedMotion = (0, import_framer_motion12.useReducedMotion)();
    const count = cards.length;
    const isControlled = activeIndex !== void 0;
    const selectedIndex = count ? wrapIndex(isControlled ? activeIndex : internalIndex, count) : 0;
    const [nav, setNav] = (0, import_react28.useState)({ index: selectedIndex, step: 1 });
    if (nav.index !== selectedIndex) {
      setNav({ index: selectedIndex, step: selectedIndex > nav.index ? 1 : -1 });
    }
    const step = nav.step;
    if (!count) return null;
    const goTo = (index, direction) => {
      const next = wrapIndex(index, count);
      setNav({ index: next, step: direction });
      if (!isControlled) setInternalIndex(next);
      onActiveIndexChange?.(next);
    };
    const selectedCard = cards[selectedIndex];
    const textVariants = highlightTextVariants(reducedMotion ? 0 : HIGHLIGHT_TEXT_SLIDE_DISTANCE);
    const hasNavigation = cards.length > 1;
    const isDotsBelow = navigation === "dots-below";
    const rootSx2 = Array.isArray(sx) ? sx : [sx];
    const ratioSx = ratio ? [highlightCarouselRatioSx(ratio)] : [];
    const card = /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)(
      import_Box24.default,
      {
        ref: isDotsBelow ? void 0 : ref,
        sx: isDotsBelow ? [highlightCarouselRootSx, ...ratioSx, highlightDotsCardSx] : [highlightCarouselRootSx, ...ratioSx, ...rootSx2],
        ...isDotsBelow ? {} : other,
        children: [
          cards.map((card2, index) => /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(
            import_Box24.default,
            {
              component: "img",
              alt: "",
              "aria-hidden": "true",
              src: card2.media ?? "",
              loading: index === selectedIndex ? "eager" : "lazy",
              sx: highlightSlideImageSx(index === selectedIndex)
            },
            card2.id ?? `${index}:${card2.title}`
          )),
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(import_Box24.default, { "aria-hidden": true, sx: highlightScrimSx }),
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(import_Box24.default, { sx: highlightTextSlotSx, children: /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(import_framer_motion12.AnimatePresence, { mode: "wait", custom: step, children: /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)(
            import_framer_motion12.m.div,
            {
              custom: step,
              variants: textVariants,
              initial: "enter",
              animate: "center",
              exit: "exit",
              transition: { duration: 0.28, ease: "easeOut" },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(import_Typography7.default, { variant: "h4", sx: highlightTitleSx, children: selectedCard?.title }),
                /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(import_Typography7.default, { variant: "body1", sx: highlightDetailTextSx, children: selectedCard?.description }),
                selectedCard?.href && /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(
                  import_Link3.default,
                  {
                    href: selectedCard.href,
                    variant: "body2",
                    sx: highlightLearnMoreLinkSx,
                    ...selectedCard.linkNewTab && {
                      target: "_blank",
                      rel: "noopener noreferrer"
                    },
                    children: selectedCard.linkLabel ?? "Learn more"
                  }
                ),
                !selectedCard?.href && selectedCard?.linkLabel && /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(import_Typography7.default, { variant: "body2", sx: highlightLearnMoreLinkSx, children: selectedCard.linkLabel })
              ]
            },
            selectedIndex
          ) }) }),
          hasNavigation && !isDotsBelow && /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)(import_Box24.default, { sx: highlightControlsRowSx, children: [
            /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)(import_Typography7.default, { variant: "caption", "aria-live": "polite", sx: highlightIndexLabelSx, children: [
              selectedIndex + 1,
              "/",
              cards.length
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(
              import_IconButton3.default,
              {
                "aria-label": "Previous highlight",
                size: "small",
                onClick: () => goTo(selectedIndex - 1, -1),
                sx: highlightArrowButtonSx,
                children: /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(GiselleIcon, { icon: "solar:alt-arrow-left-bold", width: 18, "aria-hidden": "true" })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(
              import_IconButton3.default,
              {
                "aria-label": "Next highlight",
                size: "small",
                onClick: () => goTo(selectedIndex + 1, 1),
                sx: highlightArrowButtonSx,
                children: /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(GiselleIcon, { icon: "solar:alt-arrow-right-bold", width: 18, "aria-hidden": "true" })
              }
            )
          ] })
        ]
      }
    );
    if (!isDotsBelow) return card;
    return /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)(import_Box24.default, { ref, sx: [highlightDotsWrapperSx, ...rootSx2], ...other, children: [
      card,
      hasNavigation && /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(
        HighlightDots,
        {
          count: cards.length,
          selectedIndex,
          onSelect: (index) => goTo(index, index < selectedIndex ? -1 : 1)
        }
      )
    ] });
  }
);
HighlightCarousel.displayName = "HighlightCarousel";

// src/components/motion/detail-panel/card-link/card-link.tsx
var import_react30 = __toESM(require("react"), 1);
var import_Link4 = __toESM(require("@mui/material/Link"), 1);

// src/components/motion/detail-panel/card-link/card-link.context.ts
var import_react29 = require("react");
var DetailPanelCardLinkContext = (0, import_react29.createContext)(
  null
);

// src/components/motion/detail-panel/card-link/card-link.styles.ts
var detailPanelCardLinkSx = (theme) => ({
  color: "inherit",
  textDecorationLine: "underline",
  textDecorationStyle: "dotted",
  textUnderlineOffset: "0.2em",
  borderRadius: 0.5,
  "&:hover": { textDecorationStyle: "solid" },
  "&:focus-visible": { ...resolveInteractiveStates(theme).focusRing }
});

// src/components/motion/detail-panel/card-link/card-link.tsx
var import_jsx_runtime35 = require("react/jsx-runtime");
var DetailPanelCardLink = import_react30.default.forwardRef(
  function DetailPanelCardLink2({ card, children, sx, ...other }, ref) {
    const context = (0, import_react30.useContext)(DetailPanelCardLinkContext);
    const index = Math.trunc(card) - 1;
    if (!context || !Number.isFinite(index) || index < 0 || index >= context.cardCount) {
      return /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(import_jsx_runtime35.Fragment, { children });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(
      import_Link4.default,
      {
        ref,
        href: `#card-${index + 1}`,
        underline: "none",
        sx: [detailPanelCardLinkSx, ...Array.isArray(sx) ? sx : [sx]],
        ...other,
        onClick: (event) => {
          const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
          if (modified || event.button !== 0) return;
          event.preventDefault();
          context.showCard(index);
        },
        children
      }
    );
  }
);
DetailPanelCardLink.displayName = "DetailPanelCardLink";

// src/components/motion/detail-panel/detail-panel.const.ts
var DETAIL_PANEL_LAYOUT_TRANSITION = {
  layout: { duration: 0.3, ease: [0.4, 0, 0.2, 1] }
};

// src/components/motion/detail-panel/detail-panel.styles.ts
var GREY_500_CHANNEL = "var(--mui-palette-grey-500Channel)";
var detailPanelChannel = (color) => color === "grey" ? GREY_500_CHANNEL : `var(--mui-palette-${color}-mainChannel)`;
var detailPanelSx = (color = "primary") => {
  const channel = detailPanelChannel(color);
  return {
    py: { xs: 6, md: 10 },
    overflow: "hidden",
    position: "relative",
    bgcolor: channelAlpha(channel, 0.04),
    borderTop: `1px solid ${channelAlpha(channel, 0.12)}`
  };
};
var itemDetailHeaderSlotSx = {
  alignItems: "center"
};
var itemDetailHeaderIconSx = {
  color: "primary.main"
};
var itemDetailMetricsGridSx = (metricsCount) => ({
  display: "grid",
  gap: 2,
  gridTemplateColumns: {
    xs: "repeat(1, 1fr)",
    sm: `repeat(${Math.min(metricsCount, 3)}, 1fr)`
  }
});
var itemDetailLongDescriptionSx = {
  color: "text.secondary",
  lineHeight: 1.8
};
var itemDetailPhoneOnlySx = {
  display: { xs: "block", md: "none" },
  mt: 2
};
var itemDetailDesktopOnlySx = {
  display: { xs: "none", md: "block" }
};
var itemDetailStepperReserveSx = { display: "grid" };
var itemDetailStepperSlotSx = { gridArea: "1 / 1", minWidth: 0 };
var itemDetailStepperSizerSx = {
  gridArea: "1 / 1",
  minWidth: 0,
  visibility: "hidden",
  pointerEvents: "none",
  display: { xs: "none", md: "block" }
};

// src/components/motion/detail-panel/detail-panel.utils.ts
var import_react31 = require("react");
function isRichLongDescription(item) {
  return typeof item.longDescription !== "string" && item.longDescription != null && !isDetailPanelSteps(item.longDescription);
}
function isDetailPanelSteps(value) {
  return Array.isArray(value) && value.length > 0 && value.every(
    (step) => typeof step === "object" && step !== null && !(0, import_react31.isValidElement)(step) && typeof step.title === "string" && "content" in step
  );
}
function stepForCard(steps, card) {
  const exact = steps.findIndex((step) => step.card === card);
  if (exact >= 0) return exact;
  let best = -1;
  let bestCard = -1;
  steps.forEach((step, index) => {
    if (step.card !== void 0 && step.card < card && step.card > bestCard) {
      best = index;
      bestCard = step.card;
    }
  });
  return best >= 0 ? best : 0;
}
var CARD_LINK_PATTERN = /\[([^\]]+)\]\(#card-(\d+)\)/g;
function parseCardLinks(text2, cardCount) {
  const segments = [];
  const pushText = (value) => {
    if (!value) return;
    const last = segments.at(-1);
    if (last?.kind === "text") last.text += value;
    else segments.push({ kind: "text", text: value });
  };
  let cursor = 0;
  for (const match of text2.matchAll(CARD_LINK_PATTERN)) {
    const card = Number(match[2]);
    pushText(text2.slice(cursor, match.index));
    if (card >= 1 && card <= cardCount) segments.push({ kind: "card", text: match[1], card });
    else pushText(match[1]);
    cursor = match.index + match[0].length;
  }
  pushText(text2.slice(cursor));
  return segments;
}

// src/components/motion/detail-panel/detail-panel.tsx
var import_jsx_runtime36 = require("react/jsx-runtime");
var subscribeNever = () => () => {
};
function DetailPanelBody({
  item,
  renderHighlightPanel,
  highlightNavigation,
  highlightStepper
}) {
  const cards = item.highlightCards ?? [];
  const steps = isDetailPanelSteps(item.longDescription) ? item.longDescription : null;
  const hasStepper = Boolean(highlightStepper) && !renderHighlightPanel && steps !== null;
  const [shown, setShown] = (0, import_react32.useState)({ step: 0, card: 0 });
  const reserveHeight = (0, import_react32.useSyncExternalStore)(
    subscribeNever,
    () => true,
    () => false
  );
  const theme = (0, import_styles7.useTheme)();
  const isPhone = (0, import_useMediaQuery4.default)(theme.breakpoints.down("md"));
  const cardCount = cards.length;
  const showStep = (stepIndex) => setShown((current) => {
    const named = steps?.[stepIndex]?.card;
    const card = named !== void 0 && named >= 0 && named < cardCount ? named : current.card;
    return { step: stepIndex, card };
  });
  const showCard = (card) => setShown({ step: steps ? stepForCard(steps, card) : 0, card });
  const showCardFromLink = (card) => setShown((current) => ({ ...current, card }));
  const header = /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(import_Stack6.default, { direction: "row", spacing: 2, sx: itemDetailHeaderSlotSx, children: [
    /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(GiselleIcon, { icon: item.icon, width: 44, sx: itemDetailHeaderIconSx, "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_Typography8.default, { variant: "h3", children: item.title })
  ] });
  const metrics = item.metrics?.length ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_Box25.default, { sx: itemDetailMetricsGridSx(item.metrics.length), children: item.metrics.map(({ value, label, sublabel, icon }) => /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
    MetricCard,
    {
      value,
      label,
      sublabel,
      icon: icon ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(GiselleIcon, { icon, width: 36, "aria-hidden": "true" }) : void 0,
      color: "primary",
      decoration: /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(MetricCardDecoration, { color: "primary" })
    },
    label
  )) }) : null;
  const stepContent = (content) => {
    if (typeof content !== "string") return content;
    const segments = parseCardLinks(content, hasStepper ? cardCount : 0);
    return /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_Typography8.default, { variant: "body1", sx: itemDetailLongDescriptionSx, children: segments.map(
      (segment, index) => segment.kind === "card" ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(DetailPanelCardLink, { card: segment.card, children: segment.text }, index) : /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(InlineMarkdown, { children: segment.text }, index)
    ) });
  };
  const longDescriptionContent = () => {
    if (steps) {
      return /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_Stack6.default, { spacing: 2, children: steps.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_Box25.default, { children: stepContent(step.content) }, `${index}-${step.title}`)) });
    }
    if (isRichLongDescription(item)) return item.longDescription;
    return /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_Typography8.default, { variant: "body1", sx: itemDetailLongDescriptionSx, children: typeof item.longDescription === "string" ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(InlineMarkdown, { children: item.longDescription }) : item.description });
  };
  const longDescription = longDescriptionContent();
  const technologies = item.technologies?.length ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
    TechIconStrip,
    {
      heading: "Technologies",
      centeredWrap: false,
      items: item.technologies.map((tech) => ({
        label: tech.name,
        icon: /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(GiselleIcon, { icon: tech.icon, width: 32, "aria-hidden": "true" })
      }))
    }
  ) : null;
  const shownCard = cards[shown.card];
  const stepItems = (showCardInStep) => (steps ?? []).map((step, index) => ({
    id: `${index}-${step.title}`,
    title: step.title,
    content: /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(import_jsx_runtime36.Fragment, { children: [
      stepContent(step.content),
      showCardInStep && index === shown.step && shownCard && /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_Box25.default, { sx: itemDetailPhoneOnlySx, children: /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(HighlightCarousel, { cards: [shownCard], navigation: highlightNavigation }) })
    ] })
  }));
  const stepper = hasStepper && steps ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(DetailPanelCardLinkContext.Provider, { value: { cardCount, showCard: showCardFromLink }, children: /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(import_Box25.default, { sx: itemDetailStepperReserveSx, children: [
    /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_Box25.default, { sx: itemDetailStepperSlotSx, children: /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
      GiselleStepper,
      {
        "aria-label": `${item.title} details`,
        activeIndex: shown.step,
        onActiveIndexChange: showStep,
        showActions: true,
        anchorClickedStep: isPhone,
        items: stepItems(true)
      }
    ) }),
    reserveHeight && steps.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
      import_Box25.default,
      {
        "aria-hidden": "true",
        "data-step-sizer": "",
        sx: itemDetailStepperSizerSx,
        children: /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(GiselleStepper, { activeIndex: index, showActions: true, items: stepItems(false) })
      },
      `${index}-${step.title}`
    ))
  ] }) }) : null;
  return /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_Container3.default, { children: /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(import_Grid.default, { container: true, spacing: { xs: 4, md: 8 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_Grid.default, { size: { xs: 12, md: 6 }, children: /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(import_Stack6.default, { spacing: 4, children: [
      header,
      hasStepper ? /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(import_jsx_runtime36.Fragment, { children: [
        metrics,
        stepper,
        technologies
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(import_jsx_runtime36.Fragment, { children: [
        metrics,
        longDescription,
        technologies
      ] })
    ] }) }),
    renderHighlightPanel ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_Grid.default, { size: { xs: 12, md: 6 }, children: renderHighlightPanel(item) }) : cards.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_Grid.default, { size: { xs: 12, md: 6 }, sx: hasStepper ? itemDetailDesktopOnlySx : void 0, children: /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
      HighlightCarousel,
      {
        cards,
        navigation: highlightNavigation,
        ...hasStepper ? { activeIndex: shown.card, onActiveIndexChange: showCard } : {}
      }
    ) })
  ] }) });
}
var DetailPanel = import_react32.default.forwardRef(function DetailPanel2({
  item,
  onNodeRef,
  renderHighlightPanel,
  highlightNavigation,
  highlightStepper,
  detailPanelColor = "primary",
  sx,
  ...other
}, ref) {
  const reducedMotion = (0, import_framer_motion13.useReducedMotion)();
  const slideDistance = reducedMotion ? 0 : 8;
  return /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_framer_motion13.m.div, { ref, layout: true, transition: DETAIL_PANEL_LAYOUT_TRANSITION, children: /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_framer_motion13.AnimatePresence, { mode: "wait", children: item && /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
    import_framer_motion13.m.div,
    {
      initial: { opacity: 0, y: slideDistance },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -slideDistance },
      transition: { duration: 0.22, ease: "easeOut" },
      children: /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
        import_Box25.default,
        {
          ref: (node) => onNodeRef?.(item.id, node),
          sx: [detailPanelSx(detailPanelColor), ...Array.isArray(sx) ? sx : [sx]],
          ...other,
          children: /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
            DetailPanelBody,
            {
              item,
              renderHighlightPanel,
              highlightNavigation,
              highlightStepper
            }
          )
        }
      )
    },
    item.id
  ) }) });
});
DetailPanel.displayName = "DetailPanel";

// src/components/motion/expandable-row-list/expandable-row-list.tsx
var import_react34 = require("react");
var import_Box27 = __toESM(require("@mui/material/Box"), 1);
var import_Stack8 = __toESM(require("@mui/material/Stack"), 1);
var import_Typography10 = __toESM(require("@mui/material/Typography"), 1);

// src/components/motion/expandable-row/expandable-row.tsx
var import_react33 = __toESM(require("react"), 1);
var import_framer_motion14 = require("framer-motion");
var import_Box26 = __toESM(require("@mui/material/Box"), 1);
var import_Stack7 = __toESM(require("@mui/material/Stack"), 1);
var import_Typography9 = __toESM(require("@mui/material/Typography"), 1);
var import_ButtonBase3 = __toESM(require("@mui/material/ButtonBase"), 1);

// src/components/motion/expandable-row/expandable-row.const.ts
var EXPANDABLE_ROW_TILE_ICON_SIZE = 24;
var EXPANDABLE_ROW_TILE_ICON_BOX_SIZE = 44;
var EXPANDABLE_ROW_TILE_DEFAULT_TINT = "primary";
var EXPANDABLE_ROW_RADIUS = 1.5;

// src/components/motion/expandable-row/expandable-row.styles.ts
var expandableRowSx = ({ expandable, states }) => (theme) => ({
  gap: 2,
  display: "flex",
  alignItems: "flex-start",
  textAlign: "left",
  width: "100%",
  cursor: expandable ? "pointer" : "default",
  borderRadius: EXPANDABLE_ROW_RADIUS,
  py: 3,
  px: 2.5,
  color: "text.primary",
  ...expandable && interactiveStateSx(states)(theme)
});
var itemRowTextSlotSx = {
  flex: 1,
  minWidth: 0
};
function tintVars(tint2) {
  return {
    main: `var(--mui-palette-${tint2}-main)`,
    channel: `var(--mui-palette-${tint2}-mainChannel)`
  };
}
var expandableTileSx = ({ expandable, states }) => (theme) => ({
  gap: 2,
  display: "flex",
  alignItems: "center",
  textAlign: "left",
  width: "100%",
  height: "100%",
  cursor: expandable ? "pointer" : "default",
  borderRadius: EXPANDABLE_ROW_RADIUS,
  py: 2,
  px: 2,
  bgcolor: "background.paper",
  color: "text.primary",
  ...expandable && interactiveStateSx(states)(theme)
});
var expandableTileIconBoxSx = (tint2) => {
  const { main, channel } = tintVars(tint2);
  return {
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: EXPANDABLE_ROW_TILE_ICON_BOX_SIZE,
    height: EXPANDABLE_ROW_TILE_ICON_BOX_SIZE,
    borderRadius: 1.25,
    color: main,
    bgcolor: channelAlpha(channel, 0.12)
  };
};
var expandableTileTitleSx = {
  flex: 1,
  minWidth: 0,
  fontWeight: 600
};

// src/components/motion/expandable-row/expandable-row.utils.ts
function expandableRowStatesOf({
  isSelected,
  isExpanded,
  expandable,
  variant,
  dimmed,
  disabled
}) {
  if (!expandable) return { selected: false, current: false, dimmed: false, disabled: false };
  const current = isSelected || isExpanded;
  return {
    selected: isSelected,
    current,
    dimmed: dimmed && !current && variant !== "tile",
    disabled
  };
}

// src/components/motion/expandable-row/expandable-row.tsx
var import_jsx_runtime37 = require("react/jsx-runtime");
var ExpandableRow = import_react33.default.forwardRef(
  function ExpandableRow2({
    icon,
    title,
    description,
    expandable,
    isSelected,
    isExpanded,
    onHover,
    onFocus,
    onSelect,
    variant = "row",
    selectionRole = "toggle",
    tint: tint2 = EXPANDABLE_ROW_TILE_DEFAULT_TINT,
    stateGroupId,
    sx,
    ...other
  }, ref) {
    const reducedMotion = (0, import_framer_motion14.useReducedMotion)();
    const groupMember = useStateGroupMember(stateGroupId ?? "");
    const styleState = {
      expandable,
      states: expandableRowStatesOf({
        isSelected,
        isExpanded,
        expandable,
        variant,
        dimmed: stateGroupId !== void 0 && groupMember.dimmed,
        disabled: Boolean(other.disabled)
      })
    };
    const isTile = variant === "tile";
    return /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(import_framer_motion14.m.div, { variants: fade("inUp", { distance: reducedMotion ? 0 : 24 }), children: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
      import_ButtonBase3.default,
      {
        ...other,
        ref,
        disableRipple: true,
        type: "button",
        role: selectionRole === "tab" ? "tab" : void 0,
        "aria-selected": selectionRole === "tab" ? isSelected : void 0,
        "aria-pressed": selectionRole === "toggle" && expandable ? isSelected : void 0,
        onMouseEnter: onHover,
        onFocus,
        onClick: expandable ? onSelect : void 0,
        sx: [
          isTile ? expandableTileSx(styleState) : expandableRowSx(styleState),
          ...Array.isArray(sx) ? sx : [sx]
        ],
        children: isTile ? /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)(import_jsx_runtime37.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(import_Box26.default, { sx: expandableTileIconBoxSx(tint2), children: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(GiselleIcon, { icon, width: EXPANDABLE_ROW_TILE_ICON_SIZE, "aria-hidden": "true" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(import_Typography9.default, { variant: "subtitle1", component: "h6", sx: expandableTileTitleSx, children: title })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)(import_jsx_runtime37.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(GiselleIcon, { icon, width: 48, "aria-hidden": "true" }),
          /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)(import_Stack7.default, { spacing: 1, sx: itemRowTextSlotSx, children: [
            /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(import_Typography9.default, { variant: "h4", component: "h6", color: "inherit", children: title }),
            /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(import_Typography9.default, { color: "inherit", children: description })
          ] })
        ] })
      }
    ) });
  }
);
ExpandableRow.displayName = "ExpandableRow";

// src/components/motion/expandable-row-list/expandable-row-list.const.ts
var EXPANDABLE_ROW_LIST_TILE_TINTS = [
  "primary",
  "secondary",
  "info",
  "success",
  "warning",
  "error"
];
var EXPANDABLE_ROW_LIST_TABS_HINT = "Arrow keys to move between them, Enter or Space to select";

// src/components/motion/expandable-row-list/expandable-row-list.styles.ts
var expandableRowListTitleSx = {
  textAlign: { xs: "center", md: "left" },
  mb: { xs: 5, md: 8 }
};
var expandableRowListRowStackSx = {
  mx: { xs: "auto", md: "unset" },
  maxWidth: { sm: 560, md: 400 }
};
var expandableRowListTileGridSx = {
  display: "grid",
  gap: 2,
  gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "repeat(2, minmax(0, 1fr))" }
};
var expandableRowListTabsHintSx = {
  color: "text.secondary",
  display: "none",
  mt: 1.5
};
var expandableRowListTabsHintRevealSx = {
  '&:has([role="tab"]:focus-visible) + [data-tabs-hint]': { display: "block" }
};

// src/components/motion/expandable-row-list/expandable-row-list.utils.ts
function hasExpansionData(item) {
  return !!(item.longDescription || item.technologies?.length || item.metrics?.length || item.highlightCards?.length);
}
function currentItemId(items, {
  selectedItemIndex,
  expandedItemId,
  selectionOnly
}) {
  const isInteractive = (item) => !!item && (selectionOnly || hasExpansionData(item));
  const expanded = items.find((item) => item.id === expandedItemId);
  if (isInteractive(expanded)) return expanded.id;
  const selected = items[selectedItemIndex];
  return isInteractive(selected) ? selected.id : null;
}
function tileTintAt(index) {
  return EXPANDABLE_ROW_LIST_TILE_TINTS[index % EXPANDABLE_ROW_LIST_TILE_TINTS.length] ?? "primary";
}
function tabIndexAfterKey(key, current, count, columns = 1) {
  if (count === 0) return null;
  const across = Math.max(1, Math.min(columns, count));
  const bottomOfColumn = current % across + Math.floor((count - 1 - current % across) / across) * across;
  switch (key) {
    case "ArrowRight":
      return (current + 1) % count;
    case "ArrowLeft":
      return (current - 1 + count) % count;
    case "ArrowDown":
      return current + across < count ? current + across : current % across;
    case "ArrowUp":
      return current - across >= 0 ? current - across : bottomOfColumn;
    case "Home":
      return 0;
    case "End":
      return count - 1;
    default:
      return null;
  }
}
function columnsOf(boxes) {
  const first = boxes[0];
  if (!first || !(first.height > 0)) return 1;
  return Math.max(
    1,
    boxes.filter((box) => Math.abs(box.top - first.top) < first.height / 2).length
  );
}
var selectionTabId = (prefix, index) => `${prefix}-tab-${index}`;
var selectionPanelId = (prefix) => `${prefix}-panel`;

// src/components/motion/expandable-row-list/expandable-row-list.tsx
var import_jsx_runtime38 = require("react/jsx-runtime");
function ExpandableRowList({
  caption,
  title,
  txtGradient,
  description,
  items,
  selectedItemIndex,
  expandedItemId,
  onItemHover,
  onItemSelect,
  onLeave,
  variant = "row",
  dimOthers = true,
  selectionOnly = false,
  tabIdPrefix,
  tabsLabel
}) {
  const ownPrefix = (0, import_react34.useId)();
  const prefix = tabIdPrefix ?? ownPrefix;
  const rowRefs = (0, import_react34.useRef)([]);
  const tabListKeyDown = (event) => {
    const current = rowRefs.current.findIndex((row) => row === event.target);
    if (current === -1) return;
    const columns = variant === "tile" ? columnsOf(
      rowRefs.current.map((row) => row?.getBoundingClientRect() ?? { top: 0, height: 0 })
    ) : 1;
    const next = tabIndexAfterKey(event.key, current, items.length, columns);
    if (next === null) return;
    event.preventDefault();
    rowRefs.current[next]?.focus();
  };
  const tabListProps = selectionOnly ? {
    role: "tablist",
    "aria-label": tabsLabel ?? title,
    "aria-orientation": variant === "tile" ? void 0 : "vertical",
    onKeyDown: tabListKeyDown
  } : {};
  const groupHandlers = {
    onMouseLeave: onLeave,
    onBlur: (event) => {
      if (event.relatedTarget instanceof Node && event.currentTarget.contains(event.relatedTarget)) {
        return;
      }
      onLeave();
    }
  };
  const rows = items.map((item, index) => {
    const expandable = selectionOnly || hasExpansionData(item);
    const isSelected = index === selectedItemIndex;
    const isExpanded = item.id === expandedItemId;
    return /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(
      ExpandableRow,
      {
        icon: item.icon,
        title: item.title,
        description: item.description,
        expandable,
        isSelected,
        isExpanded,
        variant,
        tint: variant === "tile" ? tileTintAt(index) : void 0,
        stateGroupId: item.id,
        ...selectionOnly && {
          ref: (row) => {
            rowRefs.current[index] = row;
          },
          selectionRole: "tab",
          id: selectionTabId(prefix, index),
          "aria-controls": selectionPanelId(prefix),
          tabIndex: isSelected ? 0 : -1
        },
        onHover: () => onItemHover(index),
        onFocus: () => onItemHover(index),
        onSelect: () => onItemSelect(item, index)
      },
      item.id
    );
  });
  const groupCurrent = currentItemId(items, {
    selectedItemIndex,
    expandedItemId,
    selectionOnly
  });
  return /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)(StateGroup, { current: groupCurrent, active: variant === "row" && dimOthers, children: [
    title && /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(
      SectionTitle,
      {
        caption,
        title,
        txtGradient,
        description,
        sx: expandableRowListTitleSx
      }
    ),
    variant === "tile" ? /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(
      import_Box27.default,
      {
        sx: [expandableRowListTileGridSx, selectionOnly && expandableRowListTabsHintRevealSx],
        ...tabListProps,
        ...groupHandlers,
        children: rows
      }
    ) : /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(
      import_Stack8.default,
      {
        spacing: 1.5,
        sx: [expandableRowListRowStackSx, selectionOnly && expandableRowListTabsHintRevealSx],
        ...tabListProps,
        ...groupHandlers,
        children: rows
      }
    ),
    selectionOnly && /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(
      import_Typography10.default,
      {
        variant: "caption",
        component: "p",
        "aria-hidden": true,
        "data-tabs-hint": true,
        sx: expandableRowListTabsHintSx,
        children: EXPANDABLE_ROW_LIST_TABS_HINT
      }
    )
  ] });
}

// src/components/section/feature-flow/feature-flow-section.const.ts
var HOVER_STEP_DELAY_MS = 180;
var SCROLL_IDLE_TIMEOUT_MS = 1e3;
var IMAGE_REVEAL_SCROLL_OFFSET = ["start 90%", "start 40%"];
var IMAGE_REVEAL_OPACITY_FROM = 0;
var IMAGE_REVEAL_Y_FROM_PX = 32;
var IMAGE_REVEAL_SCALE_FROM = 0.94;
var IMAGE_REVEAL_BLUR_FROM_PX = 12;

// src/components/section/feature-flow/feature-flow-expandable-context.ts
var import_react35 = require("react");
var FeatureFlowExpandableContext = (0, import_react35.createContext)(true);

// src/components/section/feature-flow/reveal-image-column/feature-flow-reveal-image-column.tsx
var import_react38 = __toESM(require("react"), 1);
var import_utils = require("@mui/material/utils");

// src/components/motion/sticky-image-column/sticky-image-column.tsx
var import_react36 = __toESM(require("react"), 1);
var import_framer_motion15 = require("framer-motion");
var import_Box28 = __toESM(require("@mui/material/Box"), 1);
var import_Stack9 = __toESM(require("@mui/material/Stack"), 1);

// src/components/motion/sticky-image-column/sticky-image-column.styles.ts
var crossfadeOpacitySx2 = (isActive, durationSeconds) => ({
  opacity: isActive ? 1 : 0,
  transition: `opacity ${durationSeconds}s ease`
});
var stickyImageColumnCardSx = (theme) => ({
  top: 0,
  left: "50%",
  width: 720,
  maxWidth: "100%",
  borderRadius: 2,
  overflow: "hidden",
  position: "absolute",
  transform: "translateX(-50%)",
  bgcolor: "background.default",
  boxShadow: theme.vars?.customShadows.dialog ?? theme.shadows[24]
});
var STICKY_IMAGE_COLUMN_DEFAULT_TOP = 80;
var stickyImageColumnStickyStackSx = {
  position: { xs: "relative", md: "sticky" },
  top: { md: STICKY_IMAGE_COLUMN_DEFAULT_TOP },
  width: 1,
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1
};
var stickyImageColumnStickyTopSx = (stickyTop) => ({
  top: typeof stickyTop === "object" ? stickyTop : { md: stickyTop }
});
var stickyImageColumnOuterGhostSx = {
  width: 720,
  maxWidth: "100%",
  display: "block",
  visibility: "hidden",
  pointerEvents: "none",
  userSelect: "none"
};
var stickyImageColumnInnerGhostSx = {
  width: "100%",
  display: "block",
  visibility: "hidden",
  pointerEvents: "none",
  userSelect: "none"
};
var stickyImageColumnFrameSx = (isActive) => ({
  width: "100%",
  display: "block",
  pointerEvents: "none",
  userSelect: "none",
  position: "absolute",
  top: 0,
  left: 0,
  ...crossfadeOpacitySx2(isActive, 0.4)
});
var stickyImageColumnRevealWrapperSx = {
  width: 1,
  position: "relative"
};

// src/components/motion/sticky-image-column/sticky-image-column.tsx
var import_jsx_runtime39 = require("react/jsx-runtime");
var RESTING_REVEAL_STYLE = {
  opacity: 1,
  y: 0,
  scale: 1,
  filter: "none"
};
var StickyImageColumn = import_react36.default.forwardRef(
  function StickyImageColumn2({
    activeSrc,
    ghostSrc,
    allSrcs,
    alt,
    revealStyle = RESTING_REVEAL_STYLE,
    stickyTop,
    sx,
    ...other
  }, ref) {
    return /* @__PURE__ */ (0, import_jsx_runtime39.jsxs)(
      import_Stack9.default,
      {
        ref,
        sx: [
          stickyImageColumnStickyStackSx,
          ...stickyTop === void 0 ? [] : [stickyImageColumnStickyTopSx(stickyTop)]
        ],
        ...other,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(import_Box28.default, { component: "img", alt: "", "aria-hidden": true, src: ghostSrc, sx: stickyImageColumnOuterGhostSx }),
          /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(import_Box28.default, { sx: [stickyImageColumnCardSx, ...Array.isArray(sx) ? sx : [sx]], children: /* @__PURE__ */ (0, import_jsx_runtime39.jsxs)(import_Box28.default, { component: import_framer_motion15.m.div, style: revealStyle, sx: stickyImageColumnRevealWrapperSx, children: [
            /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(
              import_Box28.default,
              {
                component: "img",
                alt: "",
                "aria-hidden": true,
                src: ghostSrc,
                sx: stickyImageColumnInnerGhostSx
              }
            ),
            allSrcs.map((src) => /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(
              import_Box28.default,
              {
                component: "img",
                alt: src === activeSrc ? alt : "",
                "aria-hidden": src === activeSrc ? void 0 : true,
                src,
                fetchPriority: src === ghostSrc ? "high" : "auto",
                sx: stickyImageColumnFrameSx(src === activeSrc)
              },
              src
            ))
          ] }) })
        ]
      }
    );
  }
);
StickyImageColumn.displayName = "StickyImageColumn";

// src/components/section/feature-flow/feature-flow-section.utils.ts
var import_react37 = require("react");
var import_react_dom = require("react-dom");
var import_framer_motion16 = require("framer-motion");
function hasExpansionData2(item) {
  return !!(item.longDescription || item.technologies?.length || item.metrics?.length || item.highlightCards?.length);
}
function useImagePreloader(srcs, highPrioritySrc) {
  srcs.forEach((src) => {
    if (src) {
      (0, import_react_dom.preload)(src, {
        as: "image",
        fetchPriority: src === highPrioritySrc ? "high" : "auto"
      });
    }
  });
}
var scheduleIdle = typeof requestIdleCallback !== "undefined" ? (cb) => requestIdleCallback(cb) : (cb) => globalThis.setTimeout(cb, 0);
var cancelIdle = typeof cancelIdleCallback !== "undefined" ? (id) => cancelIdleCallback(id) : (id) => globalThis.clearTimeout(id);
function useClientImagePrewarm(srcs) {
  (0, import_react37.useEffect)(() => {
    if (!srcs.length) return void 0;
    let cancelled = false;
    const handle = scheduleIdle(() => {
      if (cancelled) return;
      srcs.forEach((src) => {
        if (!src) return;
        const img = new Image();
        img.src = src;
      });
    });
    return () => {
      cancelled = true;
      cancelIdle(handle);
    };
  }, [srcs]);
}
function useScrollDirection() {
  const [state, setState] = (0, import_react37.useState)({
    direction: "down",
    isScrolling: false
  });
  const prevYRef = (0, import_react37.useRef)(0);
  const idleTimerRef = (0, import_react37.useRef)(null);
  (0, import_react37.useEffect)(() => {
    prevYRef.current = globalThis.scrollY ?? 0;
    const trackScrollDirectionOnScroll = () => {
      const latest = globalThis.scrollY ?? 0;
      const direction = latest > prevYRef.current ? "down" : "up";
      prevYRef.current = latest;
      setState({ direction, isScrolling: true });
      if (idleTimerRef.current) globalThis.clearTimeout(idleTimerRef.current);
      idleTimerRef.current = globalThis.setTimeout(() => {
        setState((prev) => ({ ...prev, isScrolling: false }));
        idleTimerRef.current = null;
      }, SCROLL_IDLE_TIMEOUT_MS);
    };
    globalThis.addEventListener("scroll", trackScrollDirectionOnScroll, { passive: true });
    return () => {
      globalThis.removeEventListener("scroll", trackScrollDirectionOnScroll);
      if (idleTimerRef.current) globalThis.clearTimeout(idleTimerRef.current);
    };
  }, []);
  return state;
}
function useImageRevealTransform() {
  const ref = (0, import_react37.useRef)(null);
  const reducedMotion = (0, import_framer_motion16.useReducedMotion)();
  const { scrollYProgress } = (0, import_framer_motion16.useScroll)({
    target: ref,
    offset: IMAGE_REVEAL_SCROLL_OFFSET
  });
  const opacity = (0, import_framer_motion16.useTransform)(
    scrollYProgress,
    [0, 1],
    reducedMotion ? [1, 1] : [IMAGE_REVEAL_OPACITY_FROM, 1]
  );
  const y = (0, import_framer_motion16.useTransform)(
    scrollYProgress,
    [0, 1],
    reducedMotion ? [0, 0] : [IMAGE_REVEAL_Y_FROM_PX, 0]
  );
  const scale2 = (0, import_framer_motion16.useTransform)(
    scrollYProgress,
    [0, 1],
    reducedMotion ? [1, 1] : [IMAGE_REVEAL_SCALE_FROM, 1]
  );
  const blurPx = (0, import_framer_motion16.useTransform)(
    scrollYProgress,
    [0, 1],
    reducedMotion ? [0, 0] : [IMAGE_REVEAL_BLUR_FROM_PX, 0]
  );
  const filter = import_framer_motion16.useMotionTemplate`blur(${blurPx}px)`;
  return { ref, style: { opacity, y, scale: scale2, filter } };
}

// src/components/section/feature-flow/reveal-image-column/feature-flow-reveal-image-column.tsx
var import_jsx_runtime40 = require("react/jsx-runtime");
var FeatureFlowRevealImageColumn = import_react38.default.forwardRef(function FeatureFlowRevealImageColumn2(props, ref) {
  const { ref: revealRef, style: revealStyle } = useImageRevealTransform();
  const handleRef = (0, import_utils.useForkRef)(revealRef, ref);
  return /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(StickyImageColumn, { ...props, ref: handleRef, revealStyle });
});
FeatureFlowRevealImageColumn.displayName = "FeatureFlowRevealImageColumn";

// src/components/section/feature-flow/flow/use-feature-flow.tsx
var import_jsx_runtime41 = require("react/jsx-runtime");
function useFeatureFlow({
  caption,
  title,
  txtGradient,
  description,
  items,
  image,
  layoutDirection = "left",
  columnSpacing = { xs: 0, md: 8 },
  descriptionGridSize,
  imageGridSize,
  renderRightPanel,
  renderHighlightPanel,
  highlightNavigation,
  highlightStepper,
  rowVariant,
  expandable = true,
  tabsLabel,
  detailPanelColor,
  itemDetailSx
}) {
  const isLeft = layoutDirection === "left";
  const resolvedDescriptionGridSize = descriptionGridSize ?? {
    xs: 12,
    md: 6,
    lg: isLeft ? 7 : 5
  };
  const resolvedImageGridSize = imageGridSize ?? { xs: 12, md: 6, lg: isLeft ? 5 : 7 };
  const imageSrc = image?.src;
  const scrollImages = image?.scrollImages;
  const stackSources = image?.stackSources;
  const [activeItemId, setActiveItemId] = (0, import_react39.useState)(null);
  const [selectedItemId, setSelectedItemId] = (0, import_react39.useState)(null);
  const [storedExpandedItemId, setExpandedItemId] = (0, import_react39.useState)(null);
  const expandedItemId = expandable ? storedExpandedItemId : null;
  const [hoverImageIndex, setHoverImageIndex] = (0, import_react39.useState)(0);
  const [pendingScrollItemId, setPendingScrollItemId] = (0, import_react39.useState)(null);
  const hoverImageIndexRef = (0, import_react39.useRef)(0);
  const detailPanelNodesRef = (0, import_react39.useRef)(/* @__PURE__ */ new Map());
  const { direction: scrollDirection, isScrolling } = useScrollDirection();
  const isGone = (id) => id !== null && !items.some((item) => item.id === id);
  if (isGone(activeItemId)) setActiveItemId(null);
  if (isGone(selectedItemId)) setSelectedItemId(null);
  if (isGone(storedExpandedItemId)) setExpandedItemId(null);
  const userHasSelected = selectedItemId !== null;
  const selectedItemIndex = Math.max(
    0,
    items.findIndex((item) => item.id === selectedItemId)
  );
  const previewedItemIndex = items.findIndex((item) => item.id === activeItemId);
  const activeItemIndex = previewedItemIndex === -1 ? selectedItemIndex : previewedItemIndex;
  const activeItem = items[activeItemIndex] ?? items[0];
  const shownItem = expandable ? activeItem : items[selectedItemIndex] ?? items[0];
  const tabIdPrefix = (0, import_react39.useId)();
  const setHoverPhase = (0, import_react39.useCallback)((phase) => {
    hoverImageIndexRef.current = phase;
    setHoverImageIndex(phase);
  }, []);
  const scrollAwareSrc = (0, import_react39.useMemo)(() => {
    if (scrollImages?.length === 2) {
      return scrollImages[scrollDirection === "down" ? 0 : 1];
    }
    return imageSrc;
  }, [scrollImages, imageSrc, scrollDirection]);
  const hoverSequenceSources = (0, import_react39.useMemo)(() => {
    if (scrollImages?.length === 2 && isScrolling && !userHasSelected && scrollAwareSrc) {
      return [scrollAwareSrc];
    }
    if (shownItem?.imgUrl?.length) return [...shownItem.imgUrl];
    if (stackSources?.length) return [...stackSources];
    return imageSrc ? [imageSrc] : [];
  }, [
    shownItem,
    scrollImages,
    imageSrc,
    stackSources,
    isScrolling,
    scrollAwareSrc,
    userHasSelected
  ]);
  (0, import_react39.useEffect)(() => {
    setHoverPhase(0);
    if (hoverSequenceSources.length <= 1) return void 0;
    const interval = globalThis.setInterval(() => {
      const next = hoverImageIndexRef.current + 1;
      if (next >= hoverSequenceSources.length) {
        globalThis.clearInterval(interval);
        return;
      }
      setHoverPhase(next);
    }, HOVER_STEP_DELAY_MS);
    return () => globalThis.clearInterval(interval);
  }, [activeItemIndex, hoverSequenceSources, setHoverPhase]);
  (0, import_react39.useEffect)(() => {
    if (!isScrolling) {
      setActiveItemId(selectedItemId);
      setHoverPhase(0);
    }
  }, [isScrolling, selectedItemId, setHoverPhase]);
  const activeSrc = hoverSequenceSources[hoverImageIndex] ?? hoverSequenceSources[0] ?? "";
  const initiallyVisibleSrc = items[0]?.imgUrl?.[0] ?? scrollImages?.[0] ?? stackSources?.[0] ?? imageSrc;
  const allItemImageSrcs = (0, import_react39.useMemo)(
    () => Array.from(
      new Set(
        [
          imageSrc,
          ...scrollImages ?? [],
          ...stackSources ?? [],
          ...items.flatMap((item) => item.imgUrl ?? [])
        ].filter((src) => !!src)
      )
    ),
    [imageSrc, scrollImages, stackSources, items]
  );
  useImagePreloader(allItemImageSrcs, initiallyVisibleSrc);
  useClientImagePrewarm(allItemImageSrcs);
  const expandableRowListItemHover = (index) => {
    setActiveItemId(items[index]?.id ?? null);
    setHoverPhase(0);
  };
  const expandableRowListLeave = () => {
    setActiveItemId(selectedItemId);
    setHoverPhase(0);
  };
  const expandableRowListItemSelect = (item) => {
    if (expandable && !hasExpansionData2(item)) return;
    setActiveItemId(item.id);
    setSelectedItemId(item.id);
    if (expandable) setExpandedItemId((current) => current === item.id ? null : item.id);
  };
  const subNavItems = (0, import_react39.useMemo)(
    () => items.filter(hasExpansionData2).map((item) => ({
      id: item.id,
      label: item.title,
      icon: /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(GiselleIcon, { icon: item.icon, width: 22, "aria-hidden": "true" })
    })),
    [items]
  );
  const floatingSubNavSelect = (0, import_react39.useCallback)((id) => {
    setActiveItemId(id);
    setSelectedItemId(id);
    setExpandedItemId(id);
  }, []);
  const expandedItem = items.find((item) => item.id === expandedItemId) ?? null;
  (0, import_react39.useEffect)(() => {
    if (!expandedItemId) {
      setPendingScrollItemId(null);
      return void 0;
    }
    let rafId;
    let cancelled = false;
    const attemptScroll = () => {
      if (cancelled) return;
      const node = detailPanelNodesRef.current.get(expandedItemId);
      if (node) {
        node.scrollIntoView?.({ behavior: "smooth", block: "start" });
        setPendingScrollItemId((current) => current === expandedItemId ? null : current);
        return;
      }
      rafId = globalThis.requestAnimationFrame(attemptScroll);
    };
    setPendingScrollItemId(expandedItemId);
    attemptScroll();
    return () => {
      cancelled = true;
      if (rafId !== void 0) globalThis.cancelAnimationFrame(rafId);
    };
  }, [expandedItemId]);
  let rightPanel;
  if (renderRightPanel) {
    rightPanel = shownItem ? renderRightPanel(shownItem, shownItem.id === expandedItemId) : null;
  } else {
    rightPanel = /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(
      FeatureFlowRevealImageColumn,
      {
        activeSrc,
        ghostSrc: initiallyVisibleSrc ?? imageSrc ?? "",
        allSrcs: allItemImageSrcs,
        alt: image?.alt ?? "",
        sx: image?.sx,
        stickyTop: image?.stickyTop
      }
    );
  }
  const isExpanded = Boolean(expandedItemId);
  const content = /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(MotionViewport, { children: /* @__PURE__ */ (0, import_jsx_runtime41.jsxs)(
    import_Grid2.default,
    {
      container: true,
      columnSpacing,
      rowSpacing: { xs: 5, md: 0 },
      sx: featureFlowGridContainerSx(isExpanded),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(import_Grid2.default, { size: resolvedDescriptionGridSize, sx: featureFlowDescriptionGridSx(isLeft), children: /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(
          ExpandableRowList,
          {
            dimOthers: false,
            caption,
            title,
            txtGradient,
            description,
            items,
            selectedItemIndex,
            expandedItemId,
            onItemHover: expandableRowListItemHover,
            onItemSelect: expandableRowListItemSelect,
            onLeave: expandableRowListLeave,
            variant: rowVariant,
            selectionOnly: !expandable,
            tabIdPrefix,
            tabsLabel
          }
        ) }),
        /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(
          import_Grid2.default,
          {
            size: resolvedImageGridSize,
            sx: featureFlowImageGridSx(isLeft),
            ...!expandable && {
              role: "tabpanel",
              id: selectionPanelId(tabIdPrefix),
              "aria-labelledby": selectionTabId(tabIdPrefix, selectedItemIndex)
            },
            children: /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(FeatureFlowExpandableContext.Provider, { value: expandable, children: rightPanel })
          }
        )
      ]
    }
  ) });
  const fullWidthContent = expandable ? /* @__PURE__ */ (0, import_jsx_runtime41.jsxs)(import_jsx_runtime41.Fragment, { children: [
    pendingScrollItemId && /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(
      import_LinearProgress.default,
      {
        "aria-label": "Loading item detail panel",
        "aria-live": "polite",
        "aria-busy": "true"
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(
      DetailPanel,
      {
        item: expandedItem,
        onNodeRef: (itemId, node) => {
          if (node) {
            detailPanelNodesRef.current.set(itemId, node);
          } else {
            detailPanelNodesRef.current.delete(itemId);
          }
        },
        renderHighlightPanel,
        highlightNavigation,
        highlightStepper,
        detailPanelColor,
        sx: itemDetailSx
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(
      FloatingSubNav,
      {
        sticky: true,
        items: subNavItems,
        activeId: expandedItemId,
        onSelect: floatingSubNavSelect
      }
    )
  ] }) : null;
  return { isExpanded, content, fullWidthContent };
}

// src/components/section/feature-flow/feature-flow-section.tsx
var import_jsx_runtime42 = require("react/jsx-runtime");
var FeatureFlowSection = import_react40.default.forwardRef(
  function FeatureFlowSection2({
    caption,
    title,
    txtGradient,
    description,
    items,
    image,
    layoutDirection,
    columnSpacing,
    descriptionGridSize,
    imageGridSize,
    decoration = true,
    renderRightPanel,
    renderHighlightPanel,
    highlightNavigation,
    highlightStepper,
    rowVariant,
    expandable,
    tabsLabel,
    detailPanelColor,
    itemDetailSx,
    sx,
    ...other
  }, ref) {
    const { isExpanded, content, fullWidthContent } = useFeatureFlow({
      caption,
      title,
      txtGradient,
      description,
      items,
      image,
      layoutDirection,
      columnSpacing,
      descriptionGridSize,
      imageGridSize,
      renderRightPanel,
      renderHighlightPanel,
      highlightNavigation,
      highlightStepper,
      rowVariant,
      expandable,
      tabsLabel,
      detailPanelColor,
      itemDetailSx
    });
    return /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(
      PageSection,
      {
        ref,
        decoration,
        containerSx: { position: "relative" },
        containerPy: 0,
        unconstrainedChildren: fullWidthContent,
        sx: [featureFlowRootSx(isExpanded), ...Array.isArray(sx) ? sx : [sx]],
        ...other,
        children: content
      }
    );
  }
);
FeatureFlowSection.displayName = "FeatureFlowSection";

// src/components/section/feature-flow/flow/feature-flow.tsx
var import_react41 = __toESM(require("react"), 1);
var import_Box29 = __toESM(require("@mui/material/Box"), 1);

// src/components/section/feature-flow/flow/feature-flow.styles.ts
var featureFlowRootSx2 = {
  position: "relative",
  overflowX: "clip"
};
var featureFlowContainerSx = {
  position: "relative"
};

// src/components/section/feature-flow/flow/feature-flow.tsx
var import_jsx_runtime43 = require("react/jsx-runtime");
var FeatureFlow = import_react41.default.forwardRef(function FeatureFlow2({
  caption,
  title,
  txtGradient,
  description,
  items,
  image,
  layoutDirection,
  columnSpacing,
  descriptionGridSize,
  imageGridSize,
  renderRightPanel,
  renderHighlightPanel,
  highlightNavigation,
  highlightStepper,
  rowVariant,
  expandable,
  tabsLabel,
  detailPanelColor,
  itemDetailSx,
  sx,
  ...other
}, ref) {
  const { content, fullWidthContent } = useFeatureFlow({
    caption,
    title,
    txtGradient,
    description,
    items,
    image,
    layoutDirection,
    columnSpacing,
    descriptionGridSize,
    imageGridSize,
    renderRightPanel,
    renderHighlightPanel,
    highlightNavigation,
    highlightStepper,
    rowVariant,
    expandable,
    tabsLabel,
    detailPanelColor,
    itemDetailSx
  });
  return /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)(import_Box29.default, { ref, sx: [featureFlowRootSx2, ...Array.isArray(sx) ? sx : [sx]], ...other, children: [
    /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(SectionContainer, { py: 0, sx: featureFlowContainerSx, children: content }),
    fullWidthContent
  ] });
});
FeatureFlow.displayName = "FeatureFlow";

// src/components/section/feature-flow/stage-panel/feature-flow-stage-panel.tsx
var import_react46 = __toESM(require("react"), 1);
var import_Box32 = __toESM(require("@mui/material/Box"), 1);
var import_Typography13 = __toESM(require("@mui/material/Typography"), 1);

// src/components/section/feature-flow/stage-panel/feature-flow-stage-panel.const.ts
var FEATURE_FLOW_STAGE_PANEL_COLLAPSED_HINT = "Select this stage to browse each skill in more depth.";
var FEATURE_FLOW_STAGE_PANEL_EXPANDED_HINT = "Browse each skill in more depth below.";
var FEATURE_FLOW_STAGE_PANEL_TITLE_COMPONENT = "h3";
var FEATURE_FLOW_STAGE_PANEL_TITLE_VARIANT = "h3";
var FEATURE_FLOW_STAGE_PANEL_STICKY_TOP = 80;

// src/components/section/feature-flow/stage-panel/feature-flow-stage-panel.styles.ts
var featureFlowStagePanelRootSx = {
  p: 4,
  position: { md: "sticky" },
  top: { md: FEATURE_FLOW_STAGE_PANEL_STICKY_TOP }
};
var featureFlowStagePanelTitleSx = { mb: 1.5 };
var featureFlowStagePanelDescriptionSx = { color: "text.secondary" };
var featureFlowStagePanelListSx = {
  listStyle: "none",
  m: 0,
  mt: 2.5,
  p: 0
};
var featureFlowStagePanelListItemSx = {
  py: 1.5,
  borderTop: 1,
  borderColor: "divider",
  "&:first-of-type": { borderTop: 0, pt: 0 }
};
var featureFlowStagePanelNameRowSx = {
  display: "flex",
  alignItems: "center",
  gap: 1
};
var featureFlowStagePanelCardNameSx = { fontWeight: "fontWeightBold" };
var featureFlowStagePanelCardDescriptionSx = {
  mt: 0.5,
  color: "text.secondary"
};
var featureFlowStagePanelHintSx = {
  display: "block",
  mt: 3,
  color: "text.disabled"
};

// src/components/motion/provenance-icon/provenance-icon.tsx
var import_react44 = __toESM(require("react"), 1);
var import_Box31 = __toESM(require("@mui/material/Box"), 1);
var import_Button4 = __toESM(require("@mui/material/Button"), 1);
var import_IconButton5 = __toESM(require("@mui/material/IconButton"), 1);
var import_Paper2 = __toESM(require("@mui/material/Paper"), 1);
var import_Popper = __toESM(require("@mui/material/Popper"), 1);
var import_Typography12 = __toESM(require("@mui/material/Typography"), 1);
var import_utils2 = require("@mui/material/utils");

// src/components/motion/diff-modal/diff-modal.tsx
var import_react42 = require("react");
var import_Box30 = __toESM(require("@mui/material/Box"), 1);
var import_CircularProgress = __toESM(require("@mui/material/CircularProgress"), 1);
var import_Dialog = __toESM(require("@mui/material/Dialog"), 1);
var import_DialogContent = __toESM(require("@mui/material/DialogContent"), 1);
var import_DialogTitle = __toESM(require("@mui/material/DialogTitle"), 1);
var import_IconButton4 = __toESM(require("@mui/material/IconButton"), 1);
var import_Link5 = __toESM(require("@mui/material/Link"), 1);
var import_Tab = __toESM(require("@mui/material/Tab"), 1);
var import_Tabs = __toESM(require("@mui/material/Tabs"), 1);
var import_Typography11 = __toESM(require("@mui/material/Typography"), 1);
var import_useMediaQuery5 = __toESM(require("@mui/material/useMediaQuery"), 1);

// src/components/motion/diff-modal/diff-modal.const.ts
var DIFF_MODAL_DEFAULT_COPY = {
  titlePrefix: "What\u2019s different in",
  title: "What\u2019s different",
  closeLabel: "Close",
  upstreamLabel: "upstream",
  updatedLabel: "updated",
  filesLabel: "Changed files",
  addedLabel: "Added",
  removedLabel: "Removed",
  scrollHint: "Scroll to see more \u2192",
  loadingLabel: "Loading the changes\u2026",
  failedMessage: "The changes couldn\u2019t be loaded.",
  failedLinkLabel: "See the changes"
};
var DIFF_MODAL_PREFERRED_FILE = "SKILL.md";
var DIFF_MODAL_SHORT_SHA_LENGTH = 7;
var DIFF_MODAL_WIDE_SCREEN_WIDTH = "66.67vw";
var DIFF_MODAL_SCREEN_MARGIN = 32;
var DIFF_MODAL_LINE_NUMBER_PADDING = 16;
var DIFF_MODAL_FULL_SCREEN_QUERY = "(max-width:599.95px)";
var DIFF_MODAL_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec"
];
var DIFF_MODAL_LOADING_SIZE = 24;
var DIFF_MODAL_ADDED_SIGN = "+";
var DIFF_MODAL_REMOVED_SIGN = "\u2212";

// src/components/motion/diff-modal/diff-modal.styles.ts
var import_styles8 = require("@mui/material/styles");
var DIFF_MODAL_TINT = 0.14;
var tint = (theme, color) => theme.vars ? channelAlpha(theme.vars.palette[color].mainChannel, DIFF_MODAL_TINT) : (0, import_styles8.alpha)(theme.palette[color].main, DIFF_MODAL_TINT);
var diffModalDialogSx = {
  "& .MuiDialog-paper:not(.MuiDialog-paperFullScreen)": {
    height: `calc(100% - ${2 * DIFF_MODAL_SCREEN_MARGIN}px)`,
    width: {
      xs: `calc(100% - ${2 * DIFF_MODAL_SCREEN_MARGIN}px)`,
      lg: DIFF_MODAL_WIDE_SCREEN_WIDTH
    },
    maxWidth: "none"
  }
};
var diffModalTitleSx = {
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "space-between",
  gap: 2
};
var diffModalMetaSx = {
  display: "block",
  mt: 0.5,
  color: "text.secondary"
};
var diffModalShaSx = {
  fontFamily: "monospace"
};
var diffModalCloseButtonSx = {
  mt: -0.5,
  mr: -1
};
var diffModalTabsSx = {
  px: 3,
  borderBottom: 1,
  borderColor: "divider"
};
var diffModalContentSx = {
  p: 0,
  overflow: "auto"
};
var diffModalTableSx = {
  width: "100%",
  // fixed: the columns take their widths from the colgroup, not from the longest line, so the
  // old and new sides are always the same width
  tableLayout: "fixed",
  borderCollapse: "collapse",
  fontFamily: "monospace",
  fontSize: 13,
  lineHeight: 1.6,
  "& td": {
    px: 1,
    py: 0.25,
    verticalAlign: "top",
    whiteSpace: "pre-wrap",
    overflowWrap: "anywhere"
  }
};
var diffModalMessageSx = {
  height: "100%",
  minHeight: 160,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: 1.5,
  p: 3,
  color: "text.secondary",
  textAlign: "center"
};
var diffModalLineNumberSx = {
  whiteSpace: "nowrap !important",
  textAlign: "right",
  color: "text.disabled",
  userSelect: "none",
  position: "sticky",
  left: 0,
  bgcolor: "background.paper"
};
var diffModalRemovedSx = (theme) => ({ bgcolor: tint(theme, "error") });
var diffModalAddedSx = (theme) => ({ bgcolor: tint(theme, "success") });
var diffModalRemovedSignSx = {
  mr: 1,
  fontWeight: 700,
  color: "error.main",
  userSelect: "none"
};
var diffModalAddedSignSx = {
  mr: 1,
  fontWeight: 700,
  color: "success.main",
  userSelect: "none"
};
var diffModalVisuallyHiddenSx = {
  position: "absolute",
  width: "1px",
  height: "1px",
  p: 0,
  m: "-1px",
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
  border: 0
};
var diffModalScrollHintSx = {
  position: "absolute",
  right: 16,
  bottom: 16,
  px: 1.5,
  py: 0.5,
  borderRadius: 999,
  bgcolor: "background.paper",
  border: 1,
  borderColor: "divider",
  boxShadow: 4,
  color: "text.secondary",
  pointerEvents: "none"
};

// src/components/motion/diff-modal/diff-modal.utils.ts
function diffFileCounts(file) {
  let added = 0;
  let removed = 0;
  for (const row of file.rows) {
    if (row.type === "add" || row.type === "change") added += 1;
    if (row.type === "remove" || row.type === "change") removed += 1;
  }
  return { added, removed };
}
function diffLineNumberDigits(file) {
  let largest = 0;
  for (const row of file.rows) {
    largest = Math.max(largest, row.oldLineNumber ?? 0, row.newLineNumber ?? 0);
  }
  return Math.max(1, String(largest).length);
}
function defaultDiffFileIndex(files) {
  const preferred = files.findIndex((file) => file.file === DIFF_MODAL_PREFERRED_FILE);
  return preferred === -1 ? 0 : preferred;
}
function shortSha(sha) {
  return sha.slice(0, DIFF_MODAL_SHORT_SHA_LENGTH);
}
function formatDiffModalDate(iso) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return `${date.getUTCDate()} ${DIFF_MODAL_MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}
function resolveDiffModalCopy(copy) {
  return { ...DIFF_MODAL_DEFAULT_COPY, ...copy };
}
function isScrollableSideways(scrollWidth, clientWidth) {
  return scrollWidth > clientWidth;
}

// src/components/motion/diff-modal/diff-modal.tsx
var import_jsx_runtime44 = require("react/jsx-runtime");
function ChangedText({
  side,
  content,
  text: text2
}) {
  const removed = side === "old";
  return /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)(import_jsx_runtime44.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(
      import_Box30.default,
      {
        component: "span",
        "aria-hidden": "true",
        sx: removed ? diffModalRemovedSignSx : diffModalAddedSignSx,
        children: removed ? DIFF_MODAL_REMOVED_SIGN : DIFF_MODAL_ADDED_SIGN
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_Box30.default, { component: "span", sx: diffModalVisuallyHiddenSx, children: `${removed ? text2.removedLabel : text2.addedLabel}: ` }),
    content
  ] });
}
function DiffLine({ row, text: text2 }) {
  if (row.type === "context") {
    return /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)("tr", { "data-diff-row": "context", children: [
      /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_Box30.default, { component: "td", sx: diffModalLineNumberSx, children: row.oldLineNumber }),
      /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("td", { colSpan: 3, children: row.newContent ?? row.oldContent })
    ] });
  }
  const hasOld = row.type === "remove" || row.type === "change";
  const hasNew = row.type === "add" || row.type === "change";
  return /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)("tr", { "data-diff-row": row.type, children: [
    /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_Box30.default, { component: "td", sx: diffModalLineNumberSx, children: row.oldLineNumber }),
    /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_Box30.default, { component: "td", "data-diff-side": "old", sx: hasOld ? diffModalRemovedSx : void 0, children: hasOld && /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(ChangedText, { side: "old", content: row.oldContent, text: text2 }) }),
    /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_Box30.default, { component: "td", sx: diffModalLineNumberSx, children: row.newLineNumber }),
    /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_Box30.default, { component: "td", "data-diff-side": "new", sx: hasNew ? diffModalAddedSx : void 0, children: hasNew && /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(ChangedText, { side: "new", content: row.newContent, text: text2 }) })
  ] });
}
function DiffModal({
  open,
  onClose,
  name,
  files = [],
  state = "ready",
  changesHref,
  upstreamSha,
  upstreamUrl,
  lastUpdated,
  copy,
  sx,
  ...other
}) {
  const text2 = resolveDiffModalCopy(copy);
  const fullScreen = (0, import_useMediaQuery5.default)(DIFF_MODAL_FULL_SCREEN_QUERY);
  const id = (0, import_react42.useId)();
  const [selected, setSelected] = (0, import_react42.useState)(null);
  const active = selected !== null && selected < files.length ? selected : defaultDiffFileIndex(files);
  const file = files[active];
  const contentRef = (0, import_react42.useRef)(null);
  const [scrollable, setScrollable] = (0, import_react42.useState)(false);
  (0, import_react42.useEffect)(() => {
    const content = contentRef.current;
    if (!open || !content || typeof ResizeObserver === "undefined") return void 0;
    const check = () => setScrollable(isScrollableSideways(content.scrollWidth, content.clientWidth));
    check();
    const observer = new ResizeObserver(check);
    observer.observe(content);
    return () => observer.disconnect();
  }, [open, active, state]);
  const titleId = `${id}-title`;
  const tabId = (index) => `${id}-tab-${index}`;
  const panelId = (index) => `${id}-panel-${index}`;
  const updated = lastUpdated ? formatDiffModalDate(lastUpdated) : null;
  const lineNumberWidth = file ? `calc(${diffLineNumberDigits(file)}ch + ${DIFF_MODAL_LINE_NUMBER_PADDING}px)` : void 0;
  return /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)(
    import_Dialog.default,
    {
      open,
      onClose,
      maxWidth: false,
      fullScreen,
      scroll: "paper",
      "aria-labelledby": titleId,
      ...other,
      sx: [diffModalDialogSx, ...Array.isArray(sx) ? sx : [sx]],
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)(import_DialogTitle.default, { id: `${id}-heading`, sx: diffModalTitleSx, children: [
          /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)("span", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("span", { id: titleId, children: name ? `${text2.titlePrefix} ${name}` : text2.title }),
            (upstreamSha || updated) && /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)(import_Typography11.default, { variant: "caption", component: "span", sx: diffModalMetaSx, children: [
              upstreamSha && /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)(import_jsx_runtime44.Fragment, { children: [
                `${text2.upstreamLabel} @ `,
                upstreamUrl ? /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_Link5.default, { href: resolveSafeHref(upstreamUrl), sx: diffModalShaSx, children: shortSha(upstreamSha) }) : /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_Box30.default, { component: "span", sx: diffModalShaSx, children: shortSha(upstreamSha) })
              ] }),
              upstreamSha && updated && " \xB7 ",
              updated && `${text2.updatedLabel} ${updated}`
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_IconButton4.default, { "aria-label": text2.closeLabel, onClick: onClose, sx: diffModalCloseButtonSx, children: /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("path", { d: "M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" }) }) })
        ] }),
        state === "ready" ? /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)(import_jsx_runtime44.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(
            import_Tabs.default,
            {
              value: active,
              onChange: (_, next) => setSelected(next),
              variant: "scrollable",
              scrollButtons: "auto",
              "aria-label": text2.filesLabel,
              sx: diffModalTabsSx,
              children: files.map((diff, index) => {
                const { added, removed } = diffFileCounts(diff);
                return /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(
                  import_Tab.default,
                  {
                    id: tabId(index),
                    "aria-controls": panelId(index),
                    label: `${diff.file} (+${added}/${DIFF_MODAL_REMOVED_SIGN}${removed})`
                  },
                  diff.file
                );
              })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(
            import_DialogContent.default,
            {
              ref: contentRef,
              role: "tabpanel",
              id: panelId(active),
              "aria-labelledby": tabId(active),
              sx: diffModalContentSx,
              children: file && /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)(import_Box30.default, { component: "table", sx: diffModalTableSx, children: [
                /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)("colgroup", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("col", { style: { width: lineNumberWidth } }),
                  /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("col", {}),
                  /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("col", { style: { width: lineNumberWidth } }),
                  /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("col", {})
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("tbody", { children: file.rows.map((row, index) => (
                  // a row's place in the file is its identity: two rows may read the same
                  /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(DiffLine, { row, text: text2 }, `${index}:${row.type}`)
                )) })
              ] })
            }
          ),
          scrollable && /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_Typography11.default, { variant: "caption", "aria-hidden": "true", sx: diffModalScrollHintSx, children: text2.scrollHint })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_DialogContent.default, { sx: diffModalContentSx, children: /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_Box30.default, { role: "status", sx: diffModalMessageSx, children: state === "loading" ? /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)(import_jsx_runtime44.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_CircularProgress.default, { size: DIFF_MODAL_LOADING_SIZE, "aria-hidden": "true" }),
          /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_Typography11.default, { variant: "body2", children: text2.loadingLabel })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)(import_jsx_runtime44.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_Typography11.default, { variant: "body2", children: text2.failedMessage }),
          changesHref && /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_Link5.default, { href: resolveSafeHref(changesHref), variant: "body2", children: text2.failedLinkLabel })
        ] }) }) })
      ]
    }
  );
}

// src/components/motion/provenance-icon/glyph/provenance-glyph.tsx
var import_react43 = __toESM(require("react"), 1);
var import_SvgIcon2 = __toESM(require("@mui/material/SvgIcon"), 1);

// src/components/motion/provenance-icon/glyph/provenance-glyph.const.ts
var PROVENANCE_GLYPH_VIEW_BOX = "0 0 16 16";
var PROVENANCE_GLYPH_STROKE_WIDTH = 1.5;
var FORK = [
  "M2.6 3a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0",
  "M10.6 3a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0",
  "M6.6 13a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0",
  "M4 4.4V6a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V4.4",
  "M8 8v3.2"
];
var SPARKLE = ["M8 1.5 9.1 6 13.5 8 9.1 10 8 14.5 6.9 10 2.5 8 6.9 6Z"];
var HISTORY = ["M2 8a6 6 0 1 0 12 0a6 6 0 1 0 -12 0", "M8 4.5V8l2.5 1.5"];
var PROVENANCE_GLYPH_PATHS = {
  original: SPARKLE,
  upstream: FORK,
  modified: FORK,
  inherited: HISTORY
};

// src/components/motion/provenance-icon/glyph/provenance-glyph.styles.ts
var provenanceGlyphSx = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: PROVENANCE_GLYPH_STROKE_WIDTH,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};

// src/components/motion/provenance-icon/glyph/provenance-glyph.tsx
var import_jsx_runtime45 = require("react/jsx-runtime");
var ProvenanceGlyph = import_react43.default.forwardRef(
  function ProvenanceGlyph2({ status, sx, ...other }, ref) {
    return /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(
      import_SvgIcon2.default,
      {
        ref,
        viewBox: PROVENANCE_GLYPH_VIEW_BOX,
        "data-provenance-glyph": status,
        sx: [provenanceGlyphSx, ...Array.isArray(sx) ? sx : [sx]],
        ...other,
        children: PROVENANCE_GLYPH_PATHS[status].map((d) => /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("path", { d }, d))
      }
    );
  }
);
ProvenanceGlyph.displayName = "ProvenanceGlyph";

// src/components/motion/provenance-icon/provenance-icon.const.ts
var PROVENANCE_ICON_DEFAULT_COPY = {
  original: {
    label: "Original",
    description: "Written here, not taken from another collection."
  },
  upstream: {
    label: "From upstream",
    description: "Taken unchanged from its upstream source."
  },
  modified: {
    label: "Modified from upstream",
    description: "Started from an upstream source, and changed here since."
  },
  inherited: {
    label: "Inherited from upstream",
    description: "Came from an upstream source that has since removed it."
  }
};
var PROVENANCE_ICON_DEFAULT_CHANGES_LABEL = "See what changed";
var PROVENANCE_ICON_CLOSE_DELAY = 150;
var PROVENANCE_ICON_TRIGGER_SIZE = 24;
var PROVENANCE_ICON_GLYPH_SIZE = 15;
var PROVENANCE_ICON_POPOVER_WIDTH = 240;
var PROVENANCE_ICON_POPOVER_GAP = 6;
var PROVENANCE_ICON_STATUS_COLOR = {
  original: "primary",
  upstream: "info",
  modified: "secondary",
  inherited: "warning"
};
var PROVENANCE_ICON_COLOR_VAR = "--provenance-icon-color";
var PROVENANCE_ICON_FOCUS_COLOR_VAR = "--provenance-icon-focus-color";
var PROVENANCE_ICON_HOVER_BG_VAR = "--provenance-icon-hover-bg";
var PROVENANCE_ICON_ROOT_COMPONENT = "span";
var PROVENANCE_ICON_TRIGGER_DISABLE_RIPPLE = true;
var PROVENANCE_ICON_POPPER_PLACEMENT = "bottom-start";
var PROVENANCE_ICON_POPPER_DISABLE_PORTAL = true;
var PROVENANCE_ICON_POPPER_ROLE = void 0;
var PROVENANCE_ICON_POPPER_COMPONENT = "span";
var PROVENANCE_ICON_PAPER_COMPONENT = "span";
var PROVENANCE_ICON_POPOVER_TEXT_COMPONENT = "span";
var PROVENANCE_ICON_HEADING_VARIANT = "subtitle2";
var PROVENANCE_ICON_DESCRIPTION_VARIANT = "caption";
var PROVENANCE_ICON_CHANGES_LINK_VARIANT = "outlined";
var PROVENANCE_ICON_CHANGES_LINK_COLOR = PROVENANCE_ICON_STATUS_COLOR.modified;
var PROVENANCE_ICON_CHANGES_LINK_SIZE = "small";
var PROVENANCE_ICON_CHANGES_LINK_FULL_WIDTH = true;

// src/components/motion/provenance-icon/provenance-icon.styles.ts
var provenanceIconRootSx = {
  display: "inline-flex",
  verticalAlign: "middle",
  flexShrink: 0
};
var provenanceIconTriggerSx = (status) => (theme) => {
  const color = theme.palette[PROVENANCE_ICON_STATUS_COLOR[status]].main;
  const { hover, focusRing } = resolveInteractiveStates(theme);
  const ringColour = focusRing.outline.replace(/^\d+px solid /, "");
  return {
    width: PROVENANCE_ICON_TRIGGER_SIZE,
    height: PROVENANCE_ICON_TRIGGER_SIZE,
    p: 0,
    borderRadius: 0.75,
    color: `var(${PROVENANCE_ICON_COLOR_VAR}, ${color})`,
    '&:hover, &[aria-expanded="true"]': {
      bgcolor: `var(${PROVENANCE_ICON_HOVER_BG_VAR}, ${hover.backgroundColor})`
    },
    "&:focus-visible, &.Mui-focusVisible": {
      outline: focusRing.outline.replace(
        ringColour,
        `var(${PROVENANCE_ICON_FOCUS_COLOR_VAR}, ${ringColour})`
      ),
      outlineOffset: focusRing.outlineOffset
    }
  };
};
var provenanceIconGlyphSx = {
  fontSize: PROVENANCE_ICON_GLYPH_SIZE
};
var provenanceIconPopperSx = {
  zIndex: "tooltip",
  py: `${PROVENANCE_ICON_POPOVER_GAP}px`
};
var provenanceIconPaperSx = {
  display: "block",
  width: PROVENANCE_ICON_POPOVER_WIDTH,
  maxWidth: "calc(100vw - 32px)",
  p: 1.5,
  border: 1,
  borderColor: "divider",
  boxShadow: 8
};
var provenanceIconHeadingSx = {
  display: "block",
  mb: 0.5,
  fontWeight: 700
};
var provenanceIconDescriptionSx = {
  display: "block",
  color: "text.secondary"
};
var provenanceIconChangesLinkSx = {
  mt: 1
};

// src/components/motion/provenance-icon/provenance-icon.utils.ts
function resolveProvenanceIconCopy(status, copy) {
  return { ...PROVENANCE_ICON_DEFAULT_COPY[status], ...copy?.[status] };
}
function showsProvenanceChangesLink(provenance, changesHref) {
  return provenance.status === "modified" && Boolean(changesHref);
}
function provenanceDiffs(provenance) {
  return provenance.status === "modified" && provenance.diffs?.length ? provenance.diffs : void 0;
}
function provenanceDiffsUrl(provenance) {
  return provenance.status === "modified" && !provenance.diffs?.length && provenance.diffsUrl ? provenance.diffsUrl : void 0;
}
function isDiffFileList(value) {
  return Array.isArray(value) && value.length > 0 && value.every(
    (file) => typeof file === "object" && file !== null && typeof file.file === "string" && Array.isArray(file.rows)
  );
}
var diffsRequests = /* @__PURE__ */ new Map();
function loadProvenanceDiffs(url) {
  const pending = diffsRequests.get(url);
  if (pending) return pending;
  const request = fetch(url).then(async (response) => {
    if (!response.ok) throw new Error(`Diffs request to ${url} failed: ${response.status}`);
    const body = await response.json();
    if (!isDiffFileList(body)) throw new Error(`${url} did not answer with a list of diff files`);
    return body;
  });
  diffsRequests.set(url, request);
  request.catch(() => diffsRequests.delete(url));
  return request;
}
function containsActiveElement(elements, active) {
  return active !== null && elements.some((element) => element?.contains(active) ?? false);
}

// src/components/motion/provenance-icon/provenance-icon.tsx
var import_jsx_runtime46 = require("react/jsx-runtime");
var ProvenanceIcon = import_react44.default.forwardRef(
  function ProvenanceIcon2({
    provenance,
    copy,
    changesHref,
    changesLabel = PROVENANCE_ICON_DEFAULT_CHANGES_LABEL,
    name,
    diffCopy,
    onMouseEnter,
    onMouseLeave,
    onFocus,
    onBlur,
    sx,
    ...other
  }, ref) {
    const [open, setOpen] = (0, import_react44.useState)(false);
    const [trigger, setTrigger] = (0, import_react44.useState)(null);
    const rootRef = (0, import_react44.useRef)(null);
    const closeTimerRef = (0, import_react44.useRef)(null);
    const rootForkRef = (0, import_utils2.useForkRef)(rootRef, ref);
    const popoverId = (0, import_react44.useId)();
    const { status } = provenance;
    const { label, description } = resolveProvenanceIconCopy(status, copy);
    const diffs = provenanceDiffs(provenance);
    const diffsUrl = provenanceDiffsUrl(provenance);
    const opensDiff = Boolean(diffs || diffsUrl);
    const showsChangesLink = !opensDiff && showsProvenanceChangesLink(provenance, changesHref);
    const [diffOpen, setDiffOpen] = (0, import_react44.useState)(false);
    const [fetched, setFetched] = (0, import_react44.useState)(null);
    const current = fetched?.url === diffsUrl ? fetched : null;
    const diffFiles = diffs ?? (current && "files" in current ? current.files : void 0);
    let diffState = "loading";
    if (diffFiles) diffState = "ready";
    else if (current) diffState = "failed";
    (0, import_react44.useEffect)(() => {
      if (!diffOpen || !diffsUrl) return void 0;
      let cancelled = false;
      loadProvenanceDiffs(diffsUrl).then(
        (files) => {
          if (!cancelled) setFetched({ url: diffsUrl, files });
        },
        () => {
          if (!cancelled) setFetched({ url: diffsUrl, failed: true });
        }
      );
      return () => {
        cancelled = true;
      };
    }, [diffOpen, diffsUrl]);
    const cancelClose = (0, import_react44.useCallback)(() => {
      if (closeTimerRef.current === null) return;
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }, []);
    (0, import_react44.useEffect)(() => cancelClose, [cancelClose]);
    const openPopover = () => {
      cancelClose();
      setOpen(true);
    };
    const scheduleClose = () => {
      cancelClose();
      closeTimerRef.current = setTimeout(() => {
        closeTimerRef.current = null;
        if (!containsActiveElement([rootRef.current], document.activeElement)) setOpen(false);
      }, PROVENANCE_ICON_CLOSE_DELAY);
    };
    (0, import_react44.useEffect)(() => {
      if (!open) return void 0;
      const dismissPopoverOnEscape = (event) => {
        if (event.key !== "Escape") return;
        cancelClose();
        setOpen(false);
      };
      document.addEventListener("keydown", dismissPopoverOnEscape);
      return () => document.removeEventListener("keydown", dismissPopoverOnEscape);
    }, [open, cancelClose]);
    const closeOnEscape = (event) => {
      if (event.key !== "Escape" || !open) return;
      event.stopPropagation();
      cancelClose();
      trigger?.focus();
      setOpen(false);
    };
    const openDiff = () => {
      cancelClose();
      setOpen(false);
      if (current && "failed" in current) setFetched(null);
      setDiffOpen(true);
    };
    const closeDiff = () => setDiffOpen(false);
    const diffClosed = () => {
      cancelClose();
      trigger?.focus();
      setOpen(false);
    };
    const rootMouseEnter = (event) => {
      openPopover();
      onMouseEnter?.(event);
    };
    const rootMouseLeave = (event) => {
      scheduleClose();
      onMouseLeave?.(event);
    };
    const rootFocus = (event) => {
      openPopover();
      onFocus?.(event);
    };
    const rootBlur = (event) => {
      scheduleClose();
      onBlur?.(event);
    };
    const triggerClick = (event) => {
      if (event.detail !== 0) {
        openPopover();
        return;
      }
      cancelClose();
      setOpen((current2) => !current2);
    };
    const triggerKeyDown = (event) => closeOnEscape(event);
    const changesLinkKeyDown = (event) => closeOnEscape(event);
    return /* @__PURE__ */ (0, import_jsx_runtime46.jsxs)(import_jsx_runtime46.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime46.jsxs)(
        import_Box31.default,
        {
          component: PROVENANCE_ICON_ROOT_COMPONENT,
          ref: rootForkRef,
          sx: [provenanceIconRootSx, ...Array.isArray(sx) ? sx : [sx]],
          ...other,
          onMouseEnter: rootMouseEnter,
          onMouseLeave: rootMouseLeave,
          onFocus: rootFocus,
          onBlur: rootBlur,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(
              import_IconButton5.default,
              {
                ref: setTrigger,
                disableRipple: PROVENANCE_ICON_TRIGGER_DISABLE_RIPPLE,
                "aria-label": label,
                "aria-expanded": open,
                "aria-controls": open ? popoverId : void 0,
                "data-provenance-status": status,
                sx: provenanceIconTriggerSx(status),
                onClick: triggerClick,
                onKeyDown: triggerKeyDown,
                children: /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(ProvenanceGlyph, { status, sx: provenanceIconGlyphSx })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(
              import_Popper.default,
              {
                id: popoverId,
                open: open && trigger !== null,
                anchorEl: trigger,
                placement: PROVENANCE_ICON_POPPER_PLACEMENT,
                slots: { root: PROVENANCE_ICON_POPPER_COMPONENT },
                disablePortal: PROVENANCE_ICON_POPPER_DISABLE_PORTAL,
                role: PROVENANCE_ICON_POPPER_ROLE,
                sx: provenanceIconPopperSx,
                children: /* @__PURE__ */ (0, import_jsx_runtime46.jsxs)(import_Paper2.default, { component: PROVENANCE_ICON_PAPER_COMPONENT, sx: provenanceIconPaperSx, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(
                    import_Typography12.default,
                    {
                      variant: PROVENANCE_ICON_HEADING_VARIANT,
                      component: PROVENANCE_ICON_POPOVER_TEXT_COMPONENT,
                      sx: provenanceIconHeadingSx,
                      children: label
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(
                    import_Typography12.default,
                    {
                      variant: PROVENANCE_ICON_DESCRIPTION_VARIANT,
                      component: PROVENANCE_ICON_POPOVER_TEXT_COMPONENT,
                      sx: provenanceIconDescriptionSx,
                      children: description
                    }
                  ),
                  showsChangesLink && /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(
                    import_Button4.default,
                    {
                      href: resolveSafeHref(changesHref),
                      variant: PROVENANCE_ICON_CHANGES_LINK_VARIANT,
                      color: PROVENANCE_ICON_CHANGES_LINK_COLOR,
                      size: PROVENANCE_ICON_CHANGES_LINK_SIZE,
                      fullWidth: PROVENANCE_ICON_CHANGES_LINK_FULL_WIDTH,
                      sx: provenanceIconChangesLinkSx,
                      onKeyDown: changesLinkKeyDown,
                      children: changesLabel
                    }
                  ),
                  opensDiff && /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(
                    import_Button4.default,
                    {
                      variant: PROVENANCE_ICON_CHANGES_LINK_VARIANT,
                      color: PROVENANCE_ICON_CHANGES_LINK_COLOR,
                      size: PROVENANCE_ICON_CHANGES_LINK_SIZE,
                      fullWidth: PROVENANCE_ICON_CHANGES_LINK_FULL_WIDTH,
                      sx: provenanceIconChangesLinkSx,
                      onClick: openDiff,
                      onKeyDown: triggerKeyDown,
                      children: changesLabel
                    }
                  )
                ] })
              }
            )
          ]
        }
      ),
      opensDiff && /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(
        DiffModal,
        {
          open: diffOpen,
          onClose: closeDiff,
          name,
          files: diffFiles,
          state: diffState,
          changesHref,
          upstreamSha: provenance.upstreamSha,
          upstreamUrl: provenance.upstreamUrl,
          lastUpdated: provenance.lastUpdated,
          copy: diffCopy,
          disableRestoreFocus: true,
          slotProps: { transition: { onExited: diffClosed } }
        }
      )
    ] });
  }
);
ProvenanceIcon.displayName = "ProvenanceIcon";

// src/components/motion/feature-flow-card-adornment/feature-flow-card-adornment.tsx
var import_jsx_runtime47 = require("react/jsx-runtime");
function renderDefaultFeatureFlowCardAdornment(card) {
  return card.provenance ? /* @__PURE__ */ (0, import_jsx_runtime47.jsx)(ProvenanceIcon, { provenance: card.provenance, changesHref: card.href, name: card.title }) : null;
}

// src/components/section/feature-flow/stage-panel/feature-flow-stage-panel.utils.ts
function resolveFeatureFlowStagePanelCards(cards) {
  return cards ?? [];
}

// src/components/section/feature-flow/use-feature-flow-panel-hint.ts
var import_react45 = require("react");
function useFeatureFlowPanelHint(isExpanded, collapsedHint, expandedHint) {
  const expandable = (0, import_react45.useContext)(FeatureFlowExpandableContext);
  if (isExpanded) {
    return expandedHint === void 0 ? FEATURE_FLOW_STAGE_PANEL_EXPANDED_HINT : expandedHint;
  }
  if (collapsedHint !== void 0) return collapsedHint;
  return expandable ? FEATURE_FLOW_STAGE_PANEL_COLLAPSED_HINT : null;
}

// src/components/section/feature-flow/stage-panel/feature-flow-stage-panel.defaults.tsx
var import_Link6 = __toESM(require("@mui/material/Link"), 1);
var import_jsx_runtime48 = require("react/jsx-runtime");
var renderDefaultFeatureFlowCardLink = ({
  href,
  children
}) => /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(import_Link6.default, { href, underline: "hover", children });

// src/components/section/feature-flow/stage-panel/feature-flow-stage-panel.tsx
var import_jsx_runtime49 = require("react/jsx-runtime");
var FeatureFlowStagePanel = import_react46.default.forwardRef(
  function FeatureFlowStagePanel2({
    item,
    isExpanded,
    renderLink = renderDefaultFeatureFlowCardLink,
    renderAdornment = renderDefaultFeatureFlowCardAdornment,
    collapsedHint,
    expandedHint,
    titleComponent = FEATURE_FLOW_STAGE_PANEL_TITLE_COMPONENT,
    sx,
    ...other
  }, ref) {
    const cards = resolveFeatureFlowStagePanelCards(item.highlightCards);
    const hint = useFeatureFlowPanelHint(isExpanded, collapsedHint, expandedHint);
    return /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)(
      import_Box32.default,
      {
        ref,
        sx: [featureFlowStagePanelRootSx, ...Array.isArray(sx) ? sx : [sx]],
        ...other,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(
            import_Typography13.default,
            {
              variant: FEATURE_FLOW_STAGE_PANEL_TITLE_VARIANT,
              component: titleComponent,
              sx: featureFlowStagePanelTitleSx,
              children: item.title
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(import_Typography13.default, { variant: "body1", sx: featureFlowStagePanelDescriptionSx, children: item.description }),
          cards.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(import_Box32.default, { component: "ul", sx: featureFlowStagePanelListSx, children: cards.map((card) => /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)(import_Box32.default, { component: "li", sx: featureFlowStagePanelListItemSx, children: [
            /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)(import_Box32.default, { sx: featureFlowStagePanelNameRowSx, children: [
              renderAdornment(card),
              /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(
                import_Typography13.default,
                {
                  variant: "h6",
                  component: "span",
                  sx: featureFlowStagePanelCardNameSx,
                  ...!card.href && { tabIndex: 0 },
                  children: card.href ? renderLink({
                    href: resolveSafeHref(card.href),
                    card,
                    children: card.title
                  }) : card.title
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(import_Typography13.default, { variant: "body2", sx: featureFlowStagePanelCardDescriptionSx, children: card.description })
          ] }, card.title)) }),
          hint !== null && /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(import_Typography13.default, { variant: "overline", sx: featureFlowStagePanelHintSx, children: hint })
        ]
      }
    );
  }
);
FeatureFlowStagePanel.displayName = "FeatureFlowStagePanel";

// src/components/section/feature-flow/panels/constellation/feature-flow-constellation-panel.tsx
var import_react54 = __toESM(require("react"), 1);
var import_framer_motion21 = require("framer-motion");
var import_Box40 = __toESM(require("@mui/material/Box"), 1);
var import_Typography16 = __toESM(require("@mui/material/Typography"), 1);
var import_utils5 = require("@mui/material/utils");

// src/components/section/feature-flow/panels/_shared/parallax-scene/parallax-scene.tsx
var import_react49 = __toESM(require("react"), 1);
var import_framer_motion19 = require("framer-motion");
var import_Box34 = __toESM(require("@mui/material/Box"), 1);
var import_utils3 = require("@mui/material/utils");

// src/components/motion/use-scroll-parallax/use-scroll-parallax.ts
var import_react47 = require("react");
var import_framer_motion17 = require("framer-motion");

// src/components/motion/use-scroll-parallax/use-scroll-parallax.const.ts
var LAYER_MULTIPLIERS = [40, 80, 120, 160, 200];
var USE_SCROLL_PARALLAX_SPRING_MASS = 0.1;
var USE_SCROLL_PARALLAX_SPRING_DAMPING = 20;
var USE_SCROLL_PARALLAX_SPRING_STIFFNESS = 300;

// src/components/motion/use-scroll-parallax/use-scroll-parallax.ts
function useScrollParallax() {
  const ref = (0, import_react47.useRef)(null);
  const { scrollYProgress } = (0, import_framer_motion17.useScroll)({
    target: ref,
    offset: ["start end", "end start"]
  });
  const springConfig = {
    mass: USE_SCROLL_PARALLAX_SPRING_MASS,
    damping: USE_SCROLL_PARALLAX_SPRING_DAMPING,
    stiffness: USE_SCROLL_PARALLAX_SPRING_STIFFNESS
  };
  const t0 = (0, import_framer_motion17.useTransform)(scrollYProgress, [0, 1], [-LAYER_MULTIPLIERS[0], LAYER_MULTIPLIERS[0]]);
  const t1 = (0, import_framer_motion17.useTransform)(scrollYProgress, [0, 1], [-LAYER_MULTIPLIERS[1], LAYER_MULTIPLIERS[1]]);
  const t2 = (0, import_framer_motion17.useTransform)(scrollYProgress, [0, 1], [-LAYER_MULTIPLIERS[2], LAYER_MULTIPLIERS[2]]);
  const t3 = (0, import_framer_motion17.useTransform)(scrollYProgress, [0, 1], [-LAYER_MULTIPLIERS[3], LAYER_MULTIPLIERS[3]]);
  const t4 = (0, import_framer_motion17.useTransform)(scrollYProgress, [0, 1], [-LAYER_MULTIPLIERS[4], LAYER_MULTIPLIERS[4]]);
  const l0 = (0, import_framer_motion17.useSpring)(t0, springConfig);
  const l1 = (0, import_framer_motion17.useSpring)(t1, springConfig);
  const l2 = (0, import_framer_motion17.useSpring)(t2, springConfig);
  const l3 = (0, import_framer_motion17.useSpring)(t3, springConfig);
  const l4 = (0, import_framer_motion17.useSpring)(t4, springConfig);
  return { ref, layers: [l0, l1, l2, l3, l4] };
}

// src/components/section/feature-flow/panels/_shared/parallax-scene/depth-layer/parallax-scene-depth-layer.tsx
var import_react48 = __toESM(require("react"), 1);
var import_framer_motion18 = require("framer-motion");
var import_Box33 = __toESM(require("@mui/material/Box"), 1);

// src/components/section/feature-flow/panels/_shared/parallax-scene/parallax-scene.const.ts
var PARALLAX_SCENE_POINTER_SHIFT = 40;
var PARALLAX_SCENE_POINTER_SPRING = { stiffness: 60, damping: 18, mass: 0.6 };
var PARALLAX_SCENE_SCROLL_SCALE = 0.45;
var PARALLAX_SCENE_DRIFT_AMPLITUDE = 9;
var PARALLAX_SCENE_DRIFT_PERIOD = 24;
var PARALLAX_SCENE_BLEED = Math.ceil(
  PARALLAX_SCENE_POINTER_SHIFT / 2 + Math.max(...LAYER_MULTIPLIERS) * PARALLAX_SCENE_SCROLL_SCALE + PARALLAX_SCENE_DRIFT_AMPLITUDE
);

// src/components/section/feature-flow/panels/_shared/parallax-scene/parallax-scene.utils.ts
function depthWeight(index, layerCount) {
  return (index + 1) / (layerCount + 1);
}
function scrollLayerBlend(weight) {
  const last = LAYER_MULTIPLIERS.length - 1;
  const position = Math.min(last, Math.max(0, weight * LAYER_MULTIPLIERS.length - 1));
  const lower = Math.floor(position);
  return { lower, upper: Math.min(last, lower + 1), mix: position - lower };
}
function toPointerPosition(clientX, clientY, box) {
  if (!box.width || !box.height) return null;
  return { x: (clientX - box.left) / box.width - 0.5, y: (clientY - box.top) / box.height - 0.5 };
}
function parallaxLayerOffset(weight, { pointerX, pointerY, scrollY, driftPhase }) {
  const pointerShift = PARALLAX_SCENE_POINTER_SHIFT * weight;
  const drift = PARALLAX_SCENE_DRIFT_AMPLITUDE * weight;
  return {
    x: -pointerX * pointerShift + Math.sin(driftPhase) * drift + 0,
    y: -pointerY * pointerShift + scrollY * PARALLAX_SCENE_SCROLL_SCALE + Math.sin(driftPhase * 2) / 2 * drift + 0
  };
}
function parallaxLayerOffsetFromValues(weight, blend, [pointerX = 0, pointerY = 0, scrollLower = 0, scrollUpper = 0, driftPhase = 0]) {
  return parallaxLayerOffset(weight, {
    pointerX,
    pointerY,
    scrollY: scrollLower + (scrollUpper - scrollLower) * blend.mix,
    driftPhase
  });
}

// src/components/section/feature-flow/panels/_shared/parallax-scene/depth-layer/parallax-scene-depth-layer.styles.ts
var parallaxSceneDepthLayerSx = {
  position: "absolute",
  inset: -PARALLAX_SCENE_BLEED,
  pointerEvents: "none"
};
var parallaxSceneDepthLayerMotionStyle = (x, y, still) => still ? void 0 : { x, y };
var parallaxSceneDepthLayerImageSx = {
  display: "block",
  width: "100%",
  height: "100%",
  objectFit: "cover"
};

// src/components/section/feature-flow/panels/_shared/parallax-scene/depth-layer/parallax-scene-depth-layer.tsx
var import_jsx_runtime50 = require("react/jsx-runtime");
var ParallaxSceneDepthLayer = import_react48.default.forwardRef(function ParallaxSceneDepthLayer2({ layer, weight, inputs, still }, ref) {
  const blend = scrollLayerBlend(weight);
  const scrollLayer = (index) => inputs.scrollLayers[index] ?? inputs.scrollLayers[0];
  const values = [
    inputs.pointerX,
    inputs.pointerY,
    scrollLayer(blend.lower),
    scrollLayer(blend.upper),
    inputs.driftPhase
  ];
  const x = (0, import_framer_motion18.useTransform)(
    values,
    (latest) => parallaxLayerOffsetFromValues(weight, blend, latest).x
  );
  const y = (0, import_framer_motion18.useTransform)(
    values,
    (latest) => parallaxLayerOffsetFromValues(weight, blend, latest).y
  );
  return /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(
    import_Box33.default,
    {
      ref,
      component: import_framer_motion18.m.div,
      "aria-hidden": "true",
      sx: parallaxSceneDepthLayerSx,
      style: parallaxSceneDepthLayerMotionStyle(x, y, still),
      children: layer.image ? /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(import_Box33.default, { component: "img", src: layer.image, alt: "", sx: parallaxSceneDepthLayerImageSx }) : layer.content
    }
  );
});
ParallaxSceneDepthLayer.displayName = "ParallaxSceneDepthLayer";

// src/components/section/feature-flow/panels/_shared/parallax-scene/parallax-scene.animations.ts
var PARALLAX_SCENE_DRIFT_TRANSITION = {
  duration: PARALLAX_SCENE_DRIFT_PERIOD,
  ease: "linear",
  repeat: Infinity
};

// src/components/section/feature-flow/panels/_shared/parallax-scene/parallax-scene.styles.ts
var parallaxSceneRootSx = {
  position: "relative",
  overflow: "hidden",
  isolation: "isolate"
};
var parallaxSceneContentSx = {
  position: "relative",
  height: "100%"
};

// src/components/section/feature-flow/panels/_shared/parallax-scene/parallax-scene.tsx
var import_jsx_runtime51 = require("react/jsx-runtime");
var ParallaxScene = import_react49.default.forwardRef(
  function ParallaxScene2({
    layers,
    foreground,
    children,
    pointer = true,
    scroll = true,
    drift = true,
    sx,
    onPointerMove,
    onPointerLeave,
    ...other
  }, ref) {
    const still = (0, import_framer_motion19.useReducedMotionConfig)() ?? false;
    const { ref: scrollRef, layers: scrollLayers } = useScrollParallax();
    const rootRef = (0, import_utils3.useForkRef)(ref, scrollRef);
    const idle = (0, import_framer_motion19.useMotionValue)(0);
    const idleScrollLayers = [idle, idle, idle, idle, idle];
    const pointerX = (0, import_framer_motion19.useMotionValue)(0);
    const pointerY = (0, import_framer_motion19.useMotionValue)(0);
    const smoothX = (0, import_framer_motion19.useSpring)(pointerX, PARALLAX_SCENE_POINTER_SPRING);
    const smoothY = (0, import_framer_motion19.useSpring)(pointerY, PARALLAX_SCENE_POINTER_SPRING);
    const driftPhase = (0, import_framer_motion19.useMotionValue)(0);
    const drifting = drift && !still;
    (0, import_react49.useEffect)(() => {
      if (!drifting) return void 0;
      const controls = (0, import_framer_motion19.animate)(driftPhase, [0, Math.PI * 2], PARALLAX_SCENE_DRIFT_TRANSITION);
      return () => {
        controls.stop();
        driftPhase.set(0);
      };
    }, [drifting, driftPhase]);
    const inputs = {
      pointerX: pointer ? smoothX : idle,
      pointerY: pointer ? smoothY : idle,
      scrollLayers: scroll ? scrollLayers : idleScrollLayers,
      driftPhase: drift ? driftPhase : idle
    };
    const scenePointerMove = (event) => {
      onPointerMove?.(event);
      if (!pointer || still || event.pointerType !== "mouse") return;
      const position = toPointerPosition(
        event.clientX,
        event.clientY,
        event.currentTarget.getBoundingClientRect()
      );
      if (!position) return;
      pointerX.set(position.x);
      pointerY.set(position.y);
    };
    const scenePointerLeave = (event) => {
      onPointerLeave?.(event);
      pointerX.set(0);
      pointerY.set(0);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime51.jsxs)(
      import_Box34.default,
      {
        ref: rootRef,
        sx: [parallaxSceneRootSx, ...Array.isArray(sx) ? sx : [sx]],
        onPointerMove: scenePointerMove,
        onPointerLeave: scenePointerLeave,
        ...other,
        children: [
          layers.map((layer, index) => /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(
            ParallaxSceneDepthLayer,
            {
              layer,
              weight: depthWeight(index, layers.length),
              inputs,
              still
            },
            index
          )),
          /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(import_Box34.default, { sx: parallaxSceneContentSx, children }),
          foreground && /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(
            ParallaxSceneDepthLayer,
            {
              layer: foreground,
              weight: depthWeight(layers.length, layers.length),
              inputs,
              still
            }
          )
        ]
      }
    );
  }
);
ParallaxScene.displayName = "ParallaxScene";

// src/components/section/feature-flow/panels/_shared/sequence-markers/sequence-markers.tsx
var import_react50 = __toESM(require("react"), 1);
var import_Box35 = __toESM(require("@mui/material/Box"), 1);
var import_Typography14 = __toESM(require("@mui/material/Typography"), 1);

// src/components/section/feature-flow/panels/_shared/sequence-markers/sequence-markers.const.ts
var SEQUENCE_MARKERS_CLEARANCE = 16;
var SEQUENCE_MARKERS_ARROW_HEAD = 6;
var SEQUENCE_MARKERS_STROKE_WIDTH = 1;
var SEQUENCE_MARKERS_NUMBER_SIZE = 18;
var SEQUENCE_MARKERS_NUMBER_OFFSET = { x: 8, y: -26 };

// src/components/section/feature-flow/panels/_shared/sequence-markers/sequence-markers.styles.ts
var sequenceMarkersRootSx = {
  position: "absolute",
  inset: 0,
  pointerEvents: "none",
  color: "inherit"
};
var sequenceMarkersSvgSx = {
  position: "absolute",
  inset: 0,
  display: "block",
  overflow: "visible"
};
var sequenceMarkersNumberSx = (position) => ({
  position: "absolute",
  ...position,
  ml: `${SEQUENCE_MARKERS_NUMBER_OFFSET.x}px`,
  mt: `${SEQUENCE_MARKERS_NUMBER_OFFSET.y}px`,
  width: SEQUENCE_MARKERS_NUMBER_SIZE,
  height: SEQUENCE_MARKERS_NUMBER_SIZE,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "50%",
  border: "1px solid currentColor",
  color: "inherit",
  fontWeight: 700,
  lineHeight: 1
});

// src/components/section/feature-flow/panels/_shared/sequence-markers/sequence-markers.utils.ts
function sequenceArrows(points, clearance = SEQUENCE_MARKERS_CLEARANCE) {
  return points.slice(1).flatMap((to, index) => {
    const from = points[index];
    const length = Math.hypot(to.x - from.x, to.y - from.y);
    if (length <= clearance * 2) return [];
    const unitX = (to.x - from.x) / length;
    const unitY = (to.y - from.y) / length;
    return [
      {
        from: { x: from.x + unitX * clearance, y: from.y + unitY * clearance },
        to: { x: to.x - unitX * clearance, y: to.y - unitY * clearance }
      }
    ];
  });
}
function toArrowPath({ from, to }) {
  return `M${from.x.toFixed(1)} ${from.y.toFixed(1)} L${to.x.toFixed(1)} ${to.y.toFixed(1)}`;
}
function toSequencePercent(point, width, height) {
  return {
    left: `${(point.x / width * 100).toFixed(3)}%`,
    top: `${(point.y / height * 100).toFixed(3)}%`
  };
}

// src/components/section/feature-flow/panels/_shared/sequence-markers/sequence-markers.tsx
var import_jsx_runtime52 = require("react/jsx-runtime");
var SequenceMarkers = import_react50.default.forwardRef(
  function SequenceMarkers2({ points, width, height, ordered = false, sx, ...other }, ref) {
    const headId = `sequence-markers-head-${(0, import_react50.useId)().replace(/:/g, "")}`;
    if (!ordered || points.length === 0) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime52.jsxs)(
      import_Box35.default,
      {
        ref,
        "aria-hidden": "true",
        sx: [sequenceMarkersRootSx, ...Array.isArray(sx) ? sx : [sx]],
        ...other,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime52.jsxs)(
            import_Box35.default,
            {
              component: "svg",
              viewBox: `0 0 ${width} ${height}`,
              preserveAspectRatio: "none",
              width: "100%",
              height: "100%",
              focusable: "false",
              sx: sequenceMarkersSvgSx,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime52.jsx)(
                  "marker",
                  {
                    id: headId,
                    viewBox: "0 0 10 10",
                    refX: 9,
                    refY: 5,
                    markerUnits: "userSpaceOnUse",
                    markerWidth: SEQUENCE_MARKERS_ARROW_HEAD,
                    markerHeight: SEQUENCE_MARKERS_ARROW_HEAD,
                    orient: "auto",
                    children: /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("path", { d: "M0 0 L10 5 L0 10 Z", fill: "currentColor" })
                  }
                ) }),
                sequenceArrows(points).map((arrow, index) => /* @__PURE__ */ (0, import_jsx_runtime52.jsx)(
                  "path",
                  {
                    d: toArrowPath(arrow),
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: SEQUENCE_MARKERS_STROKE_WIDTH,
                    strokeLinecap: "round",
                    markerEnd: `url(#${headId})`
                  },
                  index
                ))
              ]
            }
          ),
          points.map((point, index) => /* @__PURE__ */ (0, import_jsx_runtime52.jsx)(
            import_Typography14.default,
            {
              variant: "caption",
              component: "span",
              sx: sequenceMarkersNumberSx(toSequencePercent(point, width, height)),
              children: index + 1
            },
            index
          ))
        ]
      }
    );
  }
);
SequenceMarkers.displayName = "SequenceMarkers";

// src/components/section/feature-flow/panels/_shared/skill-label/skill-label.tsx
var import_react51 = __toESM(require("react"), 1);
var import_framer_motion20 = require("framer-motion");
var import_Box37 = __toESM(require("@mui/material/Box"), 1);
var import_Typography15 = __toESM(require("@mui/material/Typography"), 1);
var import_utils4 = require("@mui/material/utils");

// src/components/section/feature-flow/panels/_shared/skill-label/accessible-text/skill-label-accessible-text.tsx
var import_Box36 = __toESM(require("@mui/material/Box"), 1);

// src/components/section/feature-flow/panels/_shared/skill-label/skill-label.const.ts
var SKILL_LABEL_PROMPT = ">";
var SKILL_LABEL_GAP = 4;
var SKILL_LABEL_MAX_WIDTH = 240;
var SKILL_LABEL_DEFAULT_PLACEMENT = {
  side: "right",
  vertical: "center"
};
var SKILL_LABEL_FADE_DURATION = 0.18;

// src/components/section/feature-flow/panels/_shared/skill-label/skill-label.styles.ts
var skillLabelRootSx = {
  position: "absolute",
  inset: 0,
  display: "block",
  pointerEvents: "none"
};
var skillLabelSlotSx = ({ side, vertical }) => ({
  position: "absolute",
  ...vertical === "down" && { top: 0 },
  ...vertical === "center" && { top: "50%", transform: "translateY(-50%)" },
  ...vertical === "up" && { bottom: 0 },
  [side === "right" ? "left" : "right"]: `calc(100% + ${SKILL_LABEL_GAP}px)`,
  display: "block",
  width: "max-content",
  maxWidth: SKILL_LABEL_MAX_WIDTH,
  zIndex: 2,
  // A transparent strip over the gap to the anchor, so the pointer can cross onto the
  // open card without leaving the anchor's element (WCAG 2.2 SC 1.4.13, hoverable).
  "& > *::before": {
    content: '""',
    position: "absolute",
    top: 0,
    bottom: 0,
    width: SKILL_LABEL_GAP,
    [side === "right" ? "right" : "left"]: "100%"
  }
});
var skillLabelCardSx = {
  position: "relative",
  pointerEvents: "auto",
  display: "block",
  px: 1.25,
  py: 0.75,
  borderRadius: 1,
  color: "text.primary",
  bgcolor: "background.paper",
  border: 1,
  borderColor: "divider",
  boxShadow: 3,
  textAlign: "left",
  whiteSpace: "normal"
};
var skillLabelNameSx = {
  display: "flex",
  alignItems: "center",
  gap: 0.75,
  fontWeight: 600
};
var skillLabelPurposeSx = {
  display: "block",
  mt: 0.25,
  color: "text.secondary"
};
var skillLabelInvocationSx = {
  display: "block",
  mt: 0.75,
  px: 0.75,
  py: 0.25,
  borderRadius: 0.5,
  fontFamily: "monospace",
  color: "text.primary",
  bgcolor: "action.hover"
};
var skillLabelPromptSx = {
  color: "text.disabled",
  mr: 0.75
};
var skillLabelVisuallyHiddenSx = {
  position: "absolute",
  width: "1px",
  height: "1px",
  p: 0,
  m: "-1px",
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
  border: 0
};

// src/components/section/feature-flow/panels/_shared/skill-label/skill-label.utils.ts
function toSlashCommand(name) {
  return name.startsWith("/") ? name : `/${name}`;
}
function skillPurpose(card) {
  return stripInlineMarkdown(card.whenToUse || card.description);
}
function skillLabelText(card) {
  const purpose = skillPurpose(card);
  const name = toSlashCommand(card.title);
  return purpose ? `${name}: ${purpose}` : name;
}
function labelSide(anchor, frame, width, gap) {
  const roomRight = frame.right - anchor.right - gap;
  const roomLeft = anchor.left - frame.left - gap;
  if (width <= roomRight) return "right";
  if (width <= roomLeft) return "left";
  return roomRight >= roomLeft ? "right" : "left";
}
function labelVertical(anchor, frame, height) {
  const middle = (anchor.top + anchor.bottom) / 2;
  if (middle - height / 2 >= frame.top && middle + height / 2 <= frame.bottom) return "center";
  const roomDown = frame.bottom - anchor.top;
  const roomUp = anchor.bottom - frame.top;
  if (height <= roomDown) return "down";
  if (height <= roomUp) return "up";
  return roomDown >= roomUp ? "down" : "up";
}
function placeSkillLabel(anchor, frame, size, gap = SKILL_LABEL_GAP) {
  return {
    side: labelSide(anchor, frame, size.width, gap),
    vertical: labelVertical(anchor, frame, size.height)
  };
}

// src/components/section/feature-flow/panels/_shared/skill-label/accessible-text/skill-label-accessible-text.tsx
var import_jsx_runtime53 = require("react/jsx-runtime");
function SkillLabelAccessibleText({
  card,
  component = "span"
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime53.jsx)(import_Box36.default, { component, sx: skillLabelVisuallyHiddenSx, children: skillLabelText(card) });
}

// src/components/section/feature-flow/panels/_shared/skill-label/skill-label.animations.ts
var SKILL_LABEL_FADE = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: SKILL_LABEL_FADE_DURATION }
};

// src/components/section/feature-flow/panels/_shared/skill-label/skill-label.tsx
var import_jsx_runtime54 = require("react/jsx-runtime");
var SkillLabel = import_react51.default.forwardRef(function SkillLabel2({ card, open, frameRef, adornment, accessibleText = true, sx, ...other }, ref) {
  const rootRef = (0, import_react51.useRef)(null);
  const labelRef = (0, import_react51.useRef)(null);
  const handleRef = (0, import_utils4.useForkRef)(ref, rootRef);
  const [placement, setPlacement] = (0, import_react51.useState)(SKILL_LABEL_DEFAULT_PLACEMENT);
  const name = toSlashCommand(card.title);
  const purpose = skillPurpose(card);
  (0, import_react51.useLayoutEffect)(() => {
    const anchor = rootRef.current;
    const frame = frameRef.current;
    const label = labelRef.current;
    if (!open || !anchor || !frame || !label) return;
    const { width, height } = label.getBoundingClientRect();
    const next = placeSkillLabel(anchor.getBoundingClientRect(), frame.getBoundingClientRect(), {
      width,
      height
    });
    setPlacement(
      (current) => current.side === next.side && current.vertical === next.vertical ? current : next
    );
  }, [open, frameRef, name, purpose]);
  return /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)(
    import_Box37.default,
    {
      ref: handleRef,
      component: "span",
      sx: [skillLabelRootSx, ...Array.isArray(sx) ? sx : [sx]],
      ...other,
      children: [
        accessibleText && /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(SkillLabelAccessibleText, { card }),
        /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(import_Box37.default, { component: "span", sx: skillLabelSlotSx(placement), children: /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(import_framer_motion20.AnimatePresence, { children: open && /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)(import_Box37.default, { ref: labelRef, component: import_framer_motion20.m.span, sx: skillLabelCardSx, ...SKILL_LABEL_FADE, children: [
          /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)(import_Typography15.default, { variant: "subtitle2", component: "span", sx: skillLabelNameSx, children: [
            adornment,
            /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("span", { "aria-hidden": "true", children: name })
          ] }),
          purpose && /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(
            import_Typography15.default,
            {
              variant: "caption",
              component: "span",
              "aria-hidden": "true",
              sx: skillLabelPurposeSx,
              children: purpose
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)(
            import_Typography15.default,
            {
              variant: "caption",
              component: "span",
              "aria-hidden": "true",
              sx: skillLabelInvocationSx,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(import_Box37.default, { component: "span", sx: skillLabelPromptSx, children: SKILL_LABEL_PROMPT }),
                name
              ]
            }
          )
        ] }) }) })
      ]
    }
  );
});
SkillLabel.displayName = "SkillLabel";

// src/components/section/feature-flow/panels/constellation/astronaut/constellation-astronaut.tsx
var import_react52 = __toESM(require("react"), 1);
var import_Box38 = __toESM(require("@mui/material/Box"), 1);

// src/components/section/feature-flow/panels/constellation/feature-flow-constellation-panel.const.ts
var CONSTELLATION_SKY_WIDTH = 400;
var CONSTELLATION_SKY_HEIGHT = 300;
var CONSTELLATION_SKY_VIEW_BOX = `0 0 ${CONSTELLATION_SKY_WIDTH} ${CONSTELLATION_SKY_HEIGHT}`;
var CONSTELLATION_STAR_MARGIN = 28;
var CONSTELLATION_STAR_MIN_DISTANCE = 44;
var CONSTELLATION_STAR_ATTEMPTS = 40;
var CONSTELLATION_ASTRONAUT_BOX = {
  x: 322,
  y: 158,
  width: 72,
  height: 90
};
var CONSTELLATION_ASTRONAUT_HAND = { x: 6, y: 29 };
var CONSTELLATION_ASTRONAUT_GLOVE_RADIUS = 4.5;
var CONSTELLATION_KEEP_CLEAR_AREAS = [
  { x: 0, y: 0, width: 250, height: 104 },
  { x: 0, y: 254, width: 340, height: 46 },
  { x: 308, y: 146, width: 92, height: 154 }
];
var CONSTELLATION_FAR_STAR_COUNT = 46;
var CONSTELLATION_TETHER_CLEARANCE = 10;
var CONSTELLATION_TETHER_SAG = 0.18;
var CONSTELLATION_STAR_HIT_SIZE = 24;
var CONSTELLATION_STAR_SIZE = 14;
var CONSTELLATION_LINE_STROKE_WIDTH = 0.9;
var CONSTELLATION_TETHER_STROKE_WIDTH = 1.2;
var CONSTELLATION_TITLE_VARIANT = "h4";
var CONSTELLATION_STAR_STAGGER = 0.06;
var CONSTELLATION_STAR_FADE = 0.45;
var CONSTELLATION_STAR_ENTER_SCALE = 0.4;
var CONSTELLATION_LINE_DRAW = 0.9;
var CONSTELLATION_EXIT = 0.22;
var CONSTELLATION_TETHER_DRAW = 0.35;
var CONSTELLATION_ASTRONAUT_FLOAT_PERIOD = 7;
var CONSTELLATION_ASTRONAUT_FLOAT = 3;
var CONSTELLATION_STAR_TEXT_COMPONENT = "span";
var CONSTELLATION_LABEL_ACCESSIBLE_TEXT = false;

// src/components/section/feature-flow/panels/constellation/feature-flow-constellation-panel.utils.ts
function hashSeed(text2) {
  let hash = 2166136261;
  for (let index = 0; index < text2.length; index += 1) {
    hash ^= text2.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}
function seededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = state + 1831565813 >>> 0;
    let value = Math.imul(state ^ state >>> 15, 1 | state);
    value = value + Math.imul(value ^ value >>> 7, 61 | value) ^ value;
    return ((value ^ value >>> 14) >>> 0) / 4294967296;
  };
}
function isInKeepClearArea(point) {
  return CONSTELLATION_KEEP_CLEAR_AREAS.some(
    (area) => point.x >= area.x && point.x <= area.x + area.width && point.y >= area.y && point.y <= area.y + area.height
  );
}
function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}
var toFixed = (value) => value.toFixed(1);
var toPair = (point) => `${toFixed(point.x)} ${toFixed(point.y)}`;
function orderAsPath(points) {
  if (points.length === 0) return [];
  const remaining = [...points];
  remaining.sort((a, b) => a.x - b.x || a.y - b.y);
  const path = [remaining.shift()];
  while (remaining.length > 0) {
    const last = path[path.length - 1];
    let nearest = 0;
    for (let index = 1; index < remaining.length; index += 1) {
      if (distance(last, remaining[index]) < distance(last, remaining[nearest])) nearest = index;
    }
    path.push(remaining.splice(nearest, 1)[0]);
  }
  return path;
}
function layoutConstellation(seedText, count) {
  const random2 = seededRandom(hashSeed(seedText));
  const points = [];
  let minDistance = CONSTELLATION_STAR_MIN_DISTANCE;
  const span = (size) => size - CONSTELLATION_STAR_MARGIN * 2;
  while (points.length < count) {
    let placed = false;
    for (let attempt = 0; attempt < CONSTELLATION_STAR_ATTEMPTS; attempt += 1) {
      const candidate = {
        x: CONSTELLATION_STAR_MARGIN + random2() * span(CONSTELLATION_SKY_WIDTH),
        y: CONSTELLATION_STAR_MARGIN + random2() * span(CONSTELLATION_SKY_HEIGHT)
      };
      if (isInKeepClearArea(candidate)) continue;
      if (points.every((point) => distance(point, candidate) >= minDistance)) {
        points.push(candidate);
        placed = true;
        break;
      }
    }
    if (!placed) minDistance *= 0.85;
  }
  return orderAsPath(points);
}
function constellationTree(points) {
  if (points.length < 2) return [];
  const edges = [];
  const joined = [0];
  while (joined.length < points.length) {
    let best = [0, 0];
    let bestLength = Infinity;
    for (const from of joined) {
      for (let to = 0; to < points.length; to += 1) {
        if (joined.includes(to)) continue;
        const length = distance(points[from], points[to]);
        if (length < bestLength) {
          bestLength = length;
          best = [from, to];
        }
      }
    }
    edges.push(best);
    joined.push(best[1]);
  }
  return edges;
}
function toLinePath(points) {
  if (points.length < 2) return "";
  return points.map((point, index) => `${index === 0 ? "M" : "L"}${toPair(point)}`).join(" ");
}
function toEdgesPath(points, edges) {
  return edges.flatMap(([from, to]) => {
    const a = points[from];
    const b = points[to];
    return a && b ? [`M${toPair(a)} L${toPair(b)}`] : [];
  }).join(" ");
}
function tetherPath(from, to) {
  const length = distance(from, to);
  if (length <= CONSTELLATION_TETHER_CLEARANCE) return "";
  const share = (length - CONSTELLATION_TETHER_CLEARANCE) / length;
  const end = { x: from.x + (to.x - from.x) * share, y: from.y + (to.y - from.y) * share };
  const control = {
    x: (from.x + end.x) / 2,
    y: (from.y + end.y) / 2 + distance(from, end) * CONSTELLATION_TETHER_SAG
  };
  return `M${toPair(from)} Q${toPair(control)} ${toPair(end)}`;
}
function astronautHandPoint() {
  return {
    x: CONSTELLATION_ASTRONAUT_BOX.x + CONSTELLATION_ASTRONAUT_HAND.x,
    y: CONSTELLATION_ASTRONAUT_BOX.y + CONSTELLATION_ASTRONAUT_HAND.y
  };
}
function toPercent(point) {
  return {
    left: `${(point.x / CONSTELLATION_SKY_WIDTH * 100).toFixed(3)}%`,
    top: `${(point.y / CONSTELLATION_SKY_HEIGHT * 100).toFixed(3)}%`
  };
}
var constellationColorProperty = (role) => `--constellation-${role}`;
var constellationColor = (role) => `var(${constellationColorProperty(role)})`;
function layoutFarStars(count) {
  const random2 = seededRandom(hashSeed("constellation-far-stars"));
  return Array.from({ length: count }, () => ({
    x: random2() * CONSTELLATION_SKY_WIDTH,
    y: random2() * CONSTELLATION_SKY_HEIGHT,
    radius: 0.4 + random2() * 1.1,
    opacity: 0.3 + random2() * 0.5
  }));
}
function cutoutBlob(blob, seedText) {
  const random2 = seededRandom(hashSeed(seedText));
  const corners = Array.from({ length: blob.points }, (_, index) => {
    const angle = index / blob.points * Math.PI * 2;
    const radius = blob.r * (1 + blob.jitter * (random2() * 2 - 1));
    return { x: blob.cx + Math.cos(angle) * radius, y: blob.cy + Math.sin(angle) * radius };
  });
  return `${corners.map((corner, index) => `${index === 0 ? "M" : "L"}${toPair(corner)}`).join(" ")} Z`;
}
var BAND_OVERHANG = 20;
function cutoutBand(band, seedText) {
  const random2 = seededRandom(hashSeed(seedText));
  const nudge = () => band.jitter * (random2() * 2 - 1);
  const width = CONSTELLATION_SKY_WIDTH + BAND_OVERHANG * 2;
  const top = Array.from({ length: band.segments + 1 }, (_, index) => ({
    x: -BAND_OVERHANG + width * index / band.segments,
    y: band.from + (band.to - band.from) * index / band.segments + nudge()
  }));
  const bottom = [...top].reverse().map((corner) => ({
    x: corner.x,
    y: corner.y + band.thickness + nudge()
  }));
  return `${[...top, ...bottom].map((corner, index) => `${index === 0 ? "M" : "L"}${toPair(corner)}`).join(" ")} Z`;
}
function sparklePath({ x, y, size }) {
  const waist = size / 4;
  const corners = [
    { x, y: y - size },
    { x: x + waist, y: y - waist },
    { x: x + size, y },
    { x: x + waist, y: y + waist },
    { x, y: y + size },
    { x: x - waist, y: y + waist },
    { x: x - size, y },
    { x: x - waist, y: y - waist }
  ];
  return `${corners.map((corner, index) => `${index === 0 ? "M" : "L"}${toPair(corner)}`).join(" ")} Z`;
}
var STAR_FOCUSABLE = 'a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])';
function starFocusTarget(star) {
  return star.tabIndex >= 0 ? star : star.querySelector(STAR_FOCUSABLE);
}
function isFocusInStarLabel(star, focused) {
  return star !== null && focused !== null && star.contains(focused) && focused !== starFocusTarget(star);
}
function focusStaysWithin(element, next) {
  return next instanceof Node && element.contains(next);
}

// src/components/section/feature-flow/panels/constellation/feature-flow-constellation-panel.styles.ts
function constellationLightColors(theme) {
  const { common: common2, grey: grey2, primary: primary2, secondary: secondary2, info: info2 } = theme.vars.palette;
  return {
    sky: info2.dark,
    "far-star": common2.white,
    "nebula-a": channelAlpha(primary2.mainChannel, 0.32),
    "nebula-b": channelAlpha(secondary2.mainChannel, 0.26),
    "nebula-c": channelAlpha(info2.mainChannel, 0.4),
    planet: secondary2.main,
    "planet-shade": secondary2.dark,
    "planet-ring": secondary2.light,
    moon: primary2.light,
    "moon-shade": primary2.dark,
    rock: grey2[500],
    "rock-shade": grey2[700],
    surface: grey2[800],
    crater: grey2[700],
    star: secondary2.light,
    "star-shade": secondary2.dark,
    line: channelAlpha(secondary2.lightChannel, 0.55),
    suit: common2.white,
    "suit-shade": grey2[300],
    visor: grey2[800],
    "visor-glint": info2.light,
    accent: primary2.main,
    prompt: secondary2.main,
    text: common2.white,
    // grey[200], not a darker grey, so the description stays readable even where the lightest
    // nebula band lies behind it. No test measures the contrast.
    "text-muted": grey2[200],
    "paper-shadow": channelAlpha(grey2["900Channel"], 0.55)
  };
}
function constellationDarkColors(theme) {
  const { common: common2, grey: grey2 } = theme.vars.palette;
  return {
    sky: grey2[900],
    "paper-shadow": channelAlpha(common2.backgroundChannel, 0.6)
  };
}
var toCustomProperties = (roles) => Object.fromEntries(
  Object.entries(roles).map(([role, color]) => [
    constellationColorProperty(role),
    color
  ])
);
var paletteStyles = (theme) => ({
  ...toCustomProperties(constellationLightColors(theme)),
  ...theme.applyStyles("dark", toCustomProperties(constellationDarkColors(theme)))
});
var featureFlowConstellationPaperSx = {
  filter: `drop-shadow(0 1.5px 0 ${constellationColor("paper-shadow")}) drop-shadow(0 3px 4px ${constellationColor("paper-shadow")})`
};
var featureFlowConstellationPanelRootSx = (theme) => ({
  ...paletteStyles(theme),
  position: { md: "sticky" },
  top: { md: FEATURE_FLOW_STAGE_PANEL_STICKY_TOP },
  width: "100%",
  aspectRatio: "4 / 3",
  maxWidth: "100%",
  borderRadius: 2,
  color: constellationColor("text"),
  backgroundColor: constellationColor("sky")
});
var featureFlowConstellationStageSx = {
  position: "absolute",
  inset: 0
};
var featureFlowConstellationOverlaySx = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  pointerEvents: "none",
  overflow: "visible"
};
var featureFlowConstellationTextSx = {
  position: "absolute",
  top: { xs: 16, sm: 24 },
  left: { xs: 16, sm: 24 },
  maxWidth: "58%",
  display: "flex",
  flexDirection: "column",
  gap: 0.75
};
var featureFlowConstellationTitleSx = {
  color: constellationColor("text")
};
var featureFlowConstellationDescriptionSx = {
  color: constellationColor("text-muted")
};
var featureFlowConstellationHintSx = {
  position: "absolute",
  left: { xs: 16, sm: 24 },
  bottom: { xs: 12, sm: 16 },
  maxWidth: "76%",
  color: constellationColor("text-muted"),
  letterSpacing: "0.04em"
};
var featureFlowConstellationAgentSx = {
  position: "absolute",
  inset: 0,
  pointerEvents: "none"
};
var featureFlowConstellationAstronautSlotSx = {
  position: "absolute",
  left: `${CONSTELLATION_ASTRONAUT_BOX.x / CONSTELLATION_SKY_WIDTH * 100}%`,
  top: `${CONSTELLATION_ASTRONAUT_BOX.y / CONSTELLATION_SKY_HEIGHT * 100}%`,
  width: `${CONSTELLATION_ASTRONAUT_BOX.width / CONSTELLATION_SKY_WIDTH * 100}%`,
  height: `${CONSTELLATION_ASTRONAUT_BOX.height / CONSTELLATION_SKY_HEIGHT * 100}%`
};
var featureFlowConstellationSequenceSx = {
  position: "absolute",
  inset: 0,
  pointerEvents: "none",
  color: constellationColor("star")
};
var featureFlowConstellationStarListSx = {
  position: "absolute",
  inset: 0,
  m: 0,
  p: 0,
  listStyle: "none"
};
var featureFlowConstellationStarSlotSx = {
  position: "absolute",
  ml: `${-CONSTELLATION_STAR_HIT_SIZE / 2}px`,
  mt: `${-CONSTELLATION_STAR_HIT_SIZE / 2}px`,
  zIndex: 1
};
var featureFlowConstellationStarSlotStyle = (point, isActive) => ({
  ...toPercent(point),
  zIndex: isActive ? 3 : void 0
});
var STAR_SHAPE = "polygon(50% 0%, 62% 36%, 100% 38%, 70% 60%, 81% 97%, 50% 75%, 19% 97%, 30% 60%, 0% 38%, 38% 36%)";
var STAR_INSET = (CONSTELLATION_STAR_HIT_SIZE - CONSTELLATION_STAR_SIZE) / 2;
var featureFlowConstellationStarSx = (theme) => ({
  position: "relative",
  display: "block",
  width: CONSTELLATION_STAR_HIT_SIZE,
  height: CONSTELLATION_STAR_HIT_SIZE,
  borderRadius: "50%",
  color: "inherit",
  outline: "none",
  cursor: "pointer",
  "&::before, &::after": {
    content: '""',
    position: "absolute",
    top: STAR_INSET,
    left: STAR_INSET,
    width: CONSTELLATION_STAR_SIZE,
    height: CONSTELLATION_STAR_SIZE,
    clipPath: STAR_SHAPE,
    pointerEvents: "none",
    transition: theme.transitions.create("transform", {
      duration: theme.transitions.duration.shorter
    })
  },
  "&::before": {
    backgroundColor: constellationColor("star-shade"),
    marginTop: "1.5px",
    marginLeft: "1px"
  },
  "&::after": {
    backgroundColor: constellationColor("star")
  },
  "&:hover::before, &:hover::after, &:focus-within::before, &:focus-within::after": {
    transform: "scale(1.35)"
  },
  "@media (prefers-reduced-motion: reduce)": {
    "&::before, &::after": { transition: "none" }
  },
  // A linked star's link (the consumer's element) fills the hit area, so the
  // whole star is the link. Keyboard focus rings the star either way.
  "& > a, & > *:not(span)": {
    position: "absolute",
    inset: 0,
    borderRadius: "50%",
    outline: "none"
  },
  "&:has(:focus-visible), &:focus-visible": { ...resolveInteractiveStates(theme).focusRing }
});

// src/components/section/feature-flow/panels/constellation/astronaut/constellation-astronaut.styles.ts
var constellationAstronautSx = (theme) => ({
  display: "block",
  overflow: "visible",
  "& [data-constellation-reflection]": {
    transition: theme.transitions.create("opacity", {
      duration: theme.transitions.duration.shorter
    })
  }
});

// src/components/section/feature-flow/panels/constellation/astronaut/constellation-astronaut.tsx
var import_jsx_runtime55 = require("react/jsx-runtime");
var suit = constellationColor("suit");
var suitShade = constellationColor("suit-shade");
var prompt = constellationColor("prompt");
var ConstellationAstronaut = import_react52.default.forwardRef(
  function ConstellationAstronaut2({ active, sx, ...other }, ref) {
    return /* @__PURE__ */ (0, import_jsx_runtime55.jsxs)(
      import_Box38.default,
      {
        ref,
        component: "svg",
        viewBox: `0 0 ${CONSTELLATION_ASTRONAUT_BOX.width} ${CONSTELLATION_ASTRONAUT_BOX.height}`,
        width: "100%",
        height: "100%",
        "aria-hidden": "true",
        focusable: "false",
        sx: [
          constellationAstronautSx,
          featureFlowConstellationPaperSx,
          ...Array.isArray(sx) ? sx : [sx]
        ],
        ...other,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime55.jsx)("path", { d: "M44 7 L48.5 1.5", fill: "none", stroke: suitShade, strokeWidth: 1.5 }),
          /* @__PURE__ */ (0, import_jsx_runtime55.jsx)("circle", { cx: 48.5, cy: 1.5, r: 1.8, fill: prompt }),
          /* @__PURE__ */ (0, import_jsx_runtime55.jsx)("rect", { x: 38, y: 30, width: 20, height: 30, rx: 5, fill: suitShade }),
          /* @__PURE__ */ (0, import_jsx_runtime55.jsxs)("g", { transform: "rotate(12 43 58)", children: [
            /* @__PURE__ */ (0, import_jsx_runtime55.jsx)("rect", { x: 38, y: 58, width: 10, height: 22, rx: 4, fill: suit }),
            /* @__PURE__ */ (0, import_jsx_runtime55.jsx)("rect", { x: 37, y: 76, width: 12, height: 7, rx: 3, fill: suitShade })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime55.jsxs)("g", { transform: "rotate(-6 32 58)", children: [
            /* @__PURE__ */ (0, import_jsx_runtime55.jsx)("rect", { x: 27, y: 58, width: 10, height: 24, rx: 4, fill: suit }),
            /* @__PURE__ */ (0, import_jsx_runtime55.jsx)("rect", { x: 26, y: 78, width: 12, height: 7, rx: 3, fill: suitShade })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime55.jsx)("rect", { x: 24, y: 34, width: 28, height: 30, rx: 10, fill: suit }),
          /* @__PURE__ */ (0, import_jsx_runtime55.jsx)("rect", { x: 28, y: 44, width: 12, height: 8, rx: 2, fill: constellationColor("accent") }),
          /* @__PURE__ */ (0, import_jsx_runtime55.jsx)("circle", { cx: 31, cy: 48, r: 1.2, fill: prompt }),
          /* @__PURE__ */ (0, import_jsx_runtime55.jsx)("circle", { cx: 35, cy: 48, r: 1.2, fill: suit }),
          /* @__PURE__ */ (0, import_jsx_runtime55.jsx)(
            "path",
            {
              d: "M30 40 Q18 38 9 30",
              fill: "none",
              stroke: suit,
              strokeWidth: 8,
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime55.jsx)(
            "circle",
            {
              "data-constellation-hand": "",
              cx: CONSTELLATION_ASTRONAUT_HAND.x,
              cy: CONSTELLATION_ASTRONAUT_HAND.y,
              r: CONSTELLATION_ASTRONAUT_GLOVE_RADIUS,
              fill: suitShade
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime55.jsx)(
            "path",
            {
              d: "M46 42 Q52 50 50 56",
              fill: "none",
              stroke: suit,
              strokeWidth: 7,
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime55.jsxs)("g", { "data-constellation-prompt": "", transform: "rotate(-8 50 59)", children: [
            /* @__PURE__ */ (0, import_jsx_runtime55.jsx)("rect", { x: 42, y: 53, width: 17, height: 12, rx: 2, fill: constellationColor("visor") }),
            /* @__PURE__ */ (0, import_jsx_runtime55.jsx)(
              "path",
              {
                d: "M45.5 56.5 L48.5 59 L45.5 61.5 M50 61.5 H54",
                fill: "none",
                stroke: prompt,
                strokeWidth: 1.4,
                strokeLinecap: "round",
                strokeLinejoin: "round"
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime55.jsx)("circle", { cx: 36, cy: 21, r: 16, fill: suit }),
          /* @__PURE__ */ (0, import_jsx_runtime55.jsx)("ellipse", { cx: 31, cy: 21, rx: 10.5, ry: 8.5, fill: constellationColor("visor") }),
          /* @__PURE__ */ (0, import_jsx_runtime55.jsx)(
            "path",
            {
              d: "M25 17 Q28 14 32 14",
              fill: "none",
              stroke: constellationColor("visor-glint"),
              strokeWidth: 1.8,
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime55.jsx)(
            "circle",
            {
              "data-constellation-reflection": "",
              cx: 27,
              cy: 23.5,
              r: 2.2,
              opacity: active ? 1 : 0,
              fill: constellationColor("star")
            }
          )
        ]
      }
    );
  }
);
ConstellationAstronaut.displayName = "ConstellationAstronaut";

// src/components/section/feature-flow/panels/constellation/feature-flow-constellation-panel.animations.ts
var CONSTELLATION_STAGE_ENTER = {
  opacity: 1,
  transition: { duration: CONSTELLATION_STAR_FADE }
};
var CONSTELLATION_STAGE_EXIT = {
  opacity: 0,
  transition: { duration: CONSTELLATION_EXIT }
};
var constellationFadeTransition = (delay) => ({
  delay,
  duration: CONSTELLATION_STAR_FADE
});
var constellationStarMotion = (delay, reducedMotion) => ({
  initial: { opacity: 0, scale: reducedMotion ? 1 : CONSTELLATION_STAR_ENTER_SCALE },
  animate: { opacity: 1, scale: 1 },
  transition: constellationFadeTransition(delay)
});
var constellationLineTransition = (delay, reducedMotion) => ({
  delay: reducedMotion ? 0 : delay,
  duration: reducedMotion ? 0 : CONSTELLATION_LINE_DRAW,
  ease: "easeInOut"
});
var constellationTetherMotion = (reducedMotion) => ({
  initial: { opacity: reducedMotion ? 0 : 1, pathLength: reducedMotion ? 1 : 0 },
  animate: { opacity: 1, pathLength: 1 },
  exit: { opacity: 0, transition: { duration: CONSTELLATION_EXIT } },
  transition: {
    duration: reducedMotion ? CONSTELLATION_EXIT : CONSTELLATION_TETHER_DRAW,
    ease: "easeOut"
  }
});
var CONSTELLATION_ASTRONAUT_FLOAT_ANIMATION = {
  y: [
    "0%",
    `${-(CONSTELLATION_ASTRONAUT_FLOAT / CONSTELLATION_ASTRONAUT_BOX.height) * 100}%`,
    "0%"
  ],
  transition: {
    duration: CONSTELLATION_ASTRONAUT_FLOAT_PERIOD,
    repeat: Infinity,
    ease: "easeInOut"
  }
};

// src/components/section/feature-flow/panels/constellation/sky/constellation-sky.tsx
var import_react53 = __toESM(require("react"), 1);
var import_Box39 = __toESM(require("@mui/material/Box"), 1);

// src/components/section/feature-flow/panels/constellation/sky/constellation-sky.const.ts
var CONSTELLATION_SKY_DEPTH_LAYERS = [
  "far-stars",
  "nebula",
  "planets",
  "debris",
  "surface"
];
var CONSTELLATION_SKY_FOREGROUND_LAYER = "foreground";
var CONSTELLATION_SKY_SPARKLES = [
  { x: 128, y: 36, size: 3.2 },
  { x: 214, y: 150, size: 2.6 },
  { x: 368, y: 118, size: 3 },
  { x: 86, y: 232, size: 2.4 },
  { x: 292, y: 206, size: 2.6 }
];
var CONSTELLATION_SKY_NEBULA = [
  { band: { from: 58, to: 150, thickness: 36, segments: 7, jitter: 5 }, role: "nebula-c" },
  { band: { from: 176, to: 84, thickness: 26, segments: 8, jitter: 4 }, role: "nebula-a" },
  { band: { from: 214, to: 186, thickness: 18, segments: 6, jitter: 3 }, role: "nebula-b" }
];
var CONSTELLATION_SKY_PLANET = {
  cx: 336,
  cy: 60,
  r: 30,
  ringRx: 52,
  ringRy: 10,
  ringWidth: 5,
  tilt: -16
};
var CONSTELLATION_SKY_MOON = { cx: 64, cy: 150, r: 11 };
var CONSTELLATION_SKY_CRESCENT_SHIFT = 0.28;
var CONSTELLATION_SKY_DEBRIS = [
  { cx: 150, cy: 122, r: 5, points: 7, jitter: 0.25, face: "rock", shade: "rock-shade" },
  { cx: 272, cy: 98, r: 3.5, points: 6, jitter: 0.25, face: "rock", shade: "rock-shade" },
  { cx: 232, cy: 236, r: 6.5, points: 8, jitter: 0.22, face: "rock", shade: "rock-shade" },
  { cx: 110, cy: 214, r: 4, points: 6, jitter: 0.25, face: "rock", shade: "rock-shade" },
  { cx: 296, cy: 140, r: 2.8, points: 6, jitter: 0.25, face: "rock", shade: "rock-shade" },
  { cx: 190, cy: 58, r: 3, points: 6, jitter: 0.25, face: "rock", shade: "rock-shade" },
  { cx: 30, cy: 118, r: 3.6, points: 6, jitter: 0.25, face: "rock", shade: "rock-shade" }
];
var CONSTELLATION_SKY_ROCK_SHADE_OFFSET = { x: 1.2, y: 1.4 };
var CONSTELLATION_SKY_SURFACE = { cx: 150, cy: 790, r: 540 };
var CONSTELLATION_SKY_CRATERS = [
  { cx: 56, cy: 283, rx: 13, ry: 3.5 },
  { cx: 142, cy: 262, rx: 8, ry: 2.2 },
  { cx: 226, cy: 274, rx: 11, ry: 3 }
];
var CONSTELLATION_SKY_FOREGROUND_ROCKS = [
  { cx: 404, cy: 304, r: 34, points: 9, jitter: 0.18, face: "surface", shade: "rock-shade" },
  { cx: -4, cy: 196, r: 13, points: 7, jitter: 0.22, face: "surface", shade: "rock-shade" },
  { cx: 398, cy: -6, r: 18, points: 8, jitter: 0.2, face: "surface", shade: "rock-shade" }
];

// src/components/section/feature-flow/panels/constellation/sky/constellation-sky.styles.ts
var constellationSkySx = {
  display: "block",
  overflow: "visible"
};

// src/components/section/feature-flow/panels/constellation/sky/constellation-sky.tsx
var import_jsx_runtime56 = require("react/jsx-runtime");
var FAR_STARS = layoutFarStars(CONSTELLATION_FAR_STAR_COUNT);
var cutRocks = (rocks, seedPrefix) => rocks.map((rock, index) => {
  const outline = cutoutBlob(rock, `${seedPrefix}-${index}`);
  const shade = cutoutBlob(
    {
      ...rock,
      cx: rock.cx + CONSTELLATION_SKY_ROCK_SHADE_OFFSET.x,
      cy: rock.cy + CONSTELLATION_SKY_ROCK_SHADE_OFFSET.y
    },
    `${seedPrefix}-${index}`
  );
  return { rock, outline, shade };
});
var DEBRIS = cutRocks(CONSTELLATION_SKY_DEBRIS, "debris");
var FOREGROUND_ROCKS = cutRocks(CONSTELLATION_SKY_FOREGROUND_ROCKS, "foreground");
var NEBULA = CONSTELLATION_SKY_NEBULA.map(({ band, role }, index) => ({
  d: cutoutBand(band, `nebula-${index}`),
  role
}));
var { cx, cy, r, ringRx, ringRy, ringWidth, tilt } = CONSTELLATION_SKY_PLANET;
var ringTransform = `rotate(${tilt} ${cx} ${cy})`;
var RING_FRONT = `M${cx - ringRx} ${cy} A${ringRx} ${ringRy} 0 0 0 ${cx + ringRx} ${cy}`;
var moon = CONSTELLATION_SKY_MOON;
var crescentShift = (radius) => radius * CONSTELLATION_SKY_CRESCENT_SHIFT;
var ConstellationSky = import_react53.default.forwardRef(
  function ConstellationSky2({ layer, sx, ...other }, ref) {
    const id = `constellation-${(0, import_react53.useId)().replace(/:/g, "")}`;
    return /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)(
      import_Box39.default,
      {
        ref,
        component: "svg",
        "data-constellation-layer": layer,
        viewBox: CONSTELLATION_SKY_VIEW_BOX,
        preserveAspectRatio: "xMidYMid slice",
        width: "100%",
        height: "100%",
        "aria-hidden": "true",
        focusable: "false",
        sx: [
          constellationSkySx,
          // The far stars are specks of light, not card: they cast no shadow.
          layer !== "far-stars" && featureFlowConstellationPaperSx,
          ...Array.isArray(sx) ? sx : [sx]
        ],
        ...other,
        children: [
          layer === "far-stars" && /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)(import_jsx_runtime56.Fragment, { children: [
            FAR_STARS.map((star, index) => /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(
              "circle",
              {
                cx: star.x,
                cy: star.y,
                r: star.radius,
                opacity: star.opacity,
                fill: constellationColor("far-star")
              },
              index
            )),
            CONSTELLATION_SKY_SPARKLES.map((sparkle, index) => /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("path", { d: sparklePath(sparkle), fill: constellationColor("far-star") }, index))
          ] }),
          layer === "nebula" && NEBULA.map((band, index) => /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("path", { d: band.d, fill: constellationColor(band.role) }, index)),
          layer === "planets" && /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)(import_jsx_runtime56.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("defs", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("clipPath", { id: `${id}-planet`, children: /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("circle", { cx, cy, r }) }),
              /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("clipPath", { id: `${id}-moon`, children: /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("circle", { cx: moon.cx, cy: moon.cy, r: moon.r }) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(
              "ellipse",
              {
                cx,
                cy,
                rx: ringRx,
                ry: ringRy,
                transform: ringTransform,
                fill: "none",
                stroke: constellationColor("planet-ring"),
                strokeWidth: ringWidth
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("circle", { cx, cy, r, fill: constellationColor("planet-shade") }),
            /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(
              "circle",
              {
                cx: cx - crescentShift(r),
                cy: cy - crescentShift(r),
                r,
                clipPath: `url(#${id}-planet)`,
                fill: constellationColor("planet")
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(
              "path",
              {
                d: RING_FRONT,
                transform: ringTransform,
                fill: "none",
                stroke: constellationColor("planet-ring"),
                strokeWidth: ringWidth,
                strokeLinecap: "round"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("circle", { cx: moon.cx, cy: moon.cy, r: moon.r, fill: constellationColor("moon-shade") }),
            /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(
              "circle",
              {
                cx: moon.cx - crescentShift(moon.r),
                cy: moon.cy - crescentShift(moon.r),
                r: moon.r,
                clipPath: `url(#${id}-moon)`,
                fill: constellationColor("moon")
              }
            )
          ] }),
          (layer === "debris" || layer === "foreground") && (layer === "debris" ? DEBRIS : FOREGROUND_ROCKS).map(
            ({ rock, outline, shade }, index) => /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("g", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("path", { d: shade, fill: constellationColor(rock.shade) }),
              /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("path", { d: outline, fill: constellationColor(rock.face) })
            ] }, index)
          ),
          layer === "surface" && /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)(import_jsx_runtime56.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(
              "circle",
              {
                cx: CONSTELLATION_SKY_SURFACE.cx,
                cy: CONSTELLATION_SKY_SURFACE.cy,
                r: CONSTELLATION_SKY_SURFACE.r,
                fill: constellationColor("surface")
              }
            ),
            CONSTELLATION_SKY_CRATERS.map((crater, index) => /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("ellipse", { ...crater, fill: constellationColor("crater") }, index))
          ] })
        ]
      }
    );
  }
);
ConstellationSky.displayName = "ConstellationSky";

// src/components/section/feature-flow/panels/constellation/feature-flow-constellation-panel.defaults.tsx
var import_jsx_runtime57 = require("react/jsx-runtime");
var CONSTELLATION_SCENE_LAYERS = CONSTELLATION_SKY_DEPTH_LAYERS.map((layer) => ({ content: /* @__PURE__ */ (0, import_jsx_runtime57.jsx)(ConstellationSky, { layer }) }));
var CONSTELLATION_SCENE_FOREGROUND = {
  content: /* @__PURE__ */ (0, import_jsx_runtime57.jsx)(ConstellationSky, { layer: CONSTELLATION_SKY_FOREGROUND_LAYER })
};

// src/components/section/feature-flow/panels/constellation/feature-flow-constellation-panel.tsx
var import_jsx_runtime58 = require("react/jsx-runtime");
var FeatureFlowConstellationPanel = import_react54.default.forwardRef(function FeatureFlowConstellationPanel2({
  item,
  isExpanded,
  renderLink = renderDefaultFeatureFlowCardLink,
  renderAdornment = renderDefaultFeatureFlowCardAdornment,
  collapsedHint,
  expandedHint,
  titleComponent = FEATURE_FLOW_STAGE_PANEL_TITLE_COMPONENT,
  sx,
  ...other
}, ref) {
  const reducedMotion = (0, import_framer_motion21.useReducedMotionConfig)() ?? false;
  const skyRef = (0, import_react54.useRef)(null);
  const rootRef = (0, import_utils5.useForkRef)(ref, skyRef);
  const activeStarRef = (0, import_react54.useRef)(null);
  const [active, setActive] = (0, import_react54.useState)(null);
  const activeStar = active?.stage === item.title ? active.index : null;
  const labelOpen = activeStar !== null && !active?.dismissed;
  const activate = (index) => setActive(
    (current) => current?.stage === item.title && current.index === index ? current : { stage: item.title, index, dismissed: false }
  );
  const deactivate = (index) => setActive((current) => current?.index === index ? null : current);
  const labelHoldsFocus = () => isFocusInStarLabel(activeStarRef.current, document.activeElement);
  (0, import_react54.useEffect)(() => {
    if (!labelOpen) return void 0;
    const dismissLabelOnEscape = (event) => {
      if (event.key !== "Escape") return;
      const star = activeStarRef.current;
      if (isFocusInStarLabel(star, document.activeElement)) starFocusTarget(star)?.focus();
      setActive((current) => current ? { ...current, dismissed: true } : current);
    };
    document.addEventListener("keydown", dismissLabelOnEscape);
    return () => document.removeEventListener("keydown", dismissLabelOnEscape);
  }, [labelOpen]);
  const cards = (0, import_react54.useMemo)(() => item.highlightCards ?? [], [item.highlightCards]);
  const points = (0, import_react54.useMemo)(
    () => layoutConstellation(item.title, cards.length),
    [item.title, cards.length]
  );
  const ordered = item.ordered === true;
  const linePath = (0, import_react54.useMemo)(
    () => ordered ? toLinePath(points) : toEdgesPath(points, constellationTree(points)),
    [ordered, points]
  );
  const activePoint = labelOpen ? points[activeStar] : void 0;
  const tether = activePoint ? tetherPath(astronautHandPoint(), activePoint) : "";
  const tetherMotion = constellationTetherMotion(reducedMotion);
  const hint = useFeatureFlowPanelHint(isExpanded, collapsedHint, expandedHint);
  const starDelay = (index) => reducedMotion ? 0 : index * CONSTELLATION_STAR_STAGGER;
  const linesDelay = starDelay(cards.length);
  return /* @__PURE__ */ (0, import_jsx_runtime58.jsxs)(
    ParallaxScene,
    {
      ref: rootRef,
      layers: CONSTELLATION_SCENE_LAYERS,
      foreground: CONSTELLATION_SCENE_FOREGROUND,
      sx: [featureFlowConstellationPanelRootSx, ...Array.isArray(sx) ? sx : [sx]],
      ...other,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime58.jsxs)(import_Box40.default, { sx: featureFlowConstellationAgentSx, children: [
          /* @__PURE__ */ (0, import_jsx_runtime58.jsx)(
            import_Box40.default,
            {
              component: "svg",
              viewBox: CONSTELLATION_SKY_VIEW_BOX,
              preserveAspectRatio: "none",
              "aria-hidden": "true",
              focusable: "false",
              sx: featureFlowConstellationOverlaySx,
              children: /* @__PURE__ */ (0, import_jsx_runtime58.jsx)(import_framer_motion21.AnimatePresence, { children: tether && /* @__PURE__ */ (0, import_jsx_runtime58.jsx)(
                import_framer_motion21.m.path,
                {
                  "data-constellation-tether": "",
                  d: tether,
                  fill: "none",
                  stroke: constellationColor("suit-shade"),
                  strokeWidth: CONSTELLATION_TETHER_STROKE_WIDTH,
                  strokeLinecap: "round",
                  ...tetherMotion
                },
                `${item.title}-${activeStar}`
              ) })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime58.jsx)(
            import_Box40.default,
            {
              component: import_framer_motion21.m.div,
              sx: featureFlowConstellationAstronautSlotSx,
              animate: reducedMotion ? void 0 : CONSTELLATION_ASTRONAUT_FLOAT_ANIMATION,
              children: /* @__PURE__ */ (0, import_jsx_runtime58.jsx)(ConstellationAstronaut, { active: tether !== "" })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime58.jsx)(import_framer_motion21.AnimatePresence, { mode: "wait", initial: false, children: /* @__PURE__ */ (0, import_jsx_runtime58.jsxs)(
          import_Box40.default,
          {
            component: import_framer_motion21.m.div,
            sx: featureFlowConstellationStageSx,
            initial: { opacity: 0 },
            animate: CONSTELLATION_STAGE_ENTER,
            exit: CONSTELLATION_STAGE_EXIT,
            children: [
              linePath && /* @__PURE__ */ (0, import_jsx_runtime58.jsx)(
                import_Box40.default,
                {
                  component: "svg",
                  viewBox: CONSTELLATION_SKY_VIEW_BOX,
                  preserveAspectRatio: "none",
                  "aria-hidden": "true",
                  focusable: "false",
                  sx: featureFlowConstellationOverlaySx,
                  children: ordered ? /* @__PURE__ */ (0, import_jsx_runtime58.jsx)(
                    import_framer_motion21.m.path,
                    {
                      "data-constellation-lines": "",
                      d: linePath,
                      fill: "none",
                      stroke: constellationColor("line"),
                      strokeWidth: CONSTELLATION_LINE_STROKE_WIDTH,
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                      initial: { pathLength: reducedMotion ? 1 : 0 },
                      animate: { pathLength: 1 },
                      transition: constellationLineTransition(linesDelay, reducedMotion)
                    }
                  ) : /* @__PURE__ */ (0, import_jsx_runtime58.jsx)(
                    import_framer_motion21.m.path,
                    {
                      "data-constellation-lines": "",
                      d: linePath,
                      fill: "none",
                      stroke: constellationColor("line"),
                      strokeWidth: CONSTELLATION_LINE_STROKE_WIDTH,
                      strokeLinecap: "round",
                      initial: { opacity: 0 },
                      animate: { opacity: 1 },
                      transition: constellationFadeTransition(linesDelay)
                    }
                  )
                }
              ),
              ordered && /* @__PURE__ */ (0, import_jsx_runtime58.jsx)(
                import_Box40.default,
                {
                  component: import_framer_motion21.m.div,
                  sx: featureFlowConstellationSequenceSx,
                  initial: { opacity: 0 },
                  animate: { opacity: 1 },
                  transition: constellationFadeTransition(
                    reducedMotion ? 0 : linesDelay + CONSTELLATION_LINE_DRAW
                  ),
                  children: /* @__PURE__ */ (0, import_jsx_runtime58.jsx)(
                    SequenceMarkers,
                    {
                      points,
                      width: CONSTELLATION_SKY_WIDTH,
                      height: CONSTELLATION_SKY_HEIGHT,
                      ordered: true
                    }
                  )
                }
              ),
              cards.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime58.jsx)(import_Box40.default, { component: ordered ? "ol" : "ul", sx: featureFlowConstellationStarListSx, children: cards.map((card, index) => {
                const point = points[index];
                if (!point) return null;
                const isActive = activeStar === index;
                const starAccessibleText = /* @__PURE__ */ (0, import_jsx_runtime58.jsx)(
                  SkillLabelAccessibleText,
                  {
                    card,
                    component: CONSTELLATION_STAR_TEXT_COMPONENT
                  }
                );
                return /* @__PURE__ */ (0, import_jsx_runtime58.jsx)(
                  import_Box40.default,
                  {
                    component: import_framer_motion21.m.li,
                    sx: featureFlowConstellationStarSlotSx,
                    style: featureFlowConstellationStarSlotStyle(point, isActive),
                    ...constellationStarMotion(starDelay(index), reducedMotion),
                    onMouseEnter: () => {
                      if (!labelHoldsFocus()) activate(index);
                    },
                    onMouseLeave: () => {
                      if (!labelHoldsFocus()) deactivate(index);
                    },
                    onFocus: () => activate(index),
                    onBlur: (event) => {
                      if (!focusStaysWithin(event.currentTarget, event.relatedTarget)) {
                        deactivate(index);
                      }
                    },
                    children: /* @__PURE__ */ (0, import_jsx_runtime58.jsxs)(
                      import_Box40.default,
                      {
                        ref: isActive ? activeStarRef : void 0,
                        sx: featureFlowConstellationStarSx,
                        ...!card.href && { tabIndex: 0 },
                        children: [
                          card.href ? renderLink({
                            href: resolveSafeHref(card.href),
                            card,
                            children: starAccessibleText
                          }) : starAccessibleText,
                          /* @__PURE__ */ (0, import_jsx_runtime58.jsx)(
                            SkillLabel,
                            {
                              card,
                              open: isActive && labelOpen,
                              frameRef: skyRef,
                              adornment: renderAdornment(card),
                              accessibleText: CONSTELLATION_LABEL_ACCESSIBLE_TEXT
                            }
                          )
                        ]
                      }
                    )
                  },
                  card.title
                );
              }) }),
              /* @__PURE__ */ (0, import_jsx_runtime58.jsxs)(import_Box40.default, { sx: featureFlowConstellationTextSx, children: [
                /* @__PURE__ */ (0, import_jsx_runtime58.jsx)(
                  import_Typography16.default,
                  {
                    variant: CONSTELLATION_TITLE_VARIANT,
                    component: titleComponent,
                    sx: featureFlowConstellationTitleSx,
                    children: item.title
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime58.jsx)(import_Typography16.default, { variant: "body2", sx: featureFlowConstellationDescriptionSx, children: item.description })
              ] })
            ]
          },
          item.title
        ) }),
        hint !== null && /* @__PURE__ */ (0, import_jsx_runtime58.jsx)(import_Typography16.default, { variant: "caption", component: "p", sx: featureFlowConstellationHintSx, children: hint })
      ]
    }
  );
});
FeatureFlowConstellationPanel.displayName = "FeatureFlowConstellationPanel";

// src/components/section/feature-flow/panels/engine-room/feature-flow-engine-room-panel.tsx
var import_react67 = __toESM(require("react"), 1);
var import_Box43 = __toESM(require("@mui/material/Box"), 1);
var import_Typography17 = __toESM(require("@mui/material/Typography"), 1);
var import_styles15 = require("@mui/material/styles");
var import_utils6 = require("@mui/material/utils");
var import_framer_motion24 = require("framer-motion");

// src/components/motion/gear-geometry/gear-geometry.const.ts
var GEAR_TAU = Math.PI * 2;
var GEAR_DEGREES_PER_RADIAN = 180 / Math.PI;
var GEAR_DEFAULT_MODULE = 8;
var GEAR_PRESSURE_ANGLE = 20 * Math.PI / 180;
var GEAR_ADDENDUM = 1;
var GEAR_DEDENDUM = 1.25;
var GEAR_BACKLASH_RATIO = 0.16;
var GEAR_MIN_TEETH = 6;
var GEAR_TOOTH_THICKNESS_MIN = -0.15;
var GEAR_TOOTH_THICKNESS_MAX = 1;
var GEAR_MESH_FIT_MARGIN = 0.02;
var GEAR_MESH_PHASES = 24;

// src/components/motion/gear-geometry/gear-geometry.utils.ts
var involute = (angle) => Math.tan(angle) - angle;
var fraction = (x) => x - Math.floor(x);
var polar = (rho, angle) => [
  rho * Math.sin(angle),
  -rho * Math.cos(angle)
];
var toothCount = (teeth) => Math.max(GEAR_MIN_TEETH, Math.round(teeth));
function toothBacklash(module2, thickness = 0) {
  const clamped = Number.isFinite(thickness) ? Math.min(GEAR_TOOTH_THICKNESS_MAX, Math.max(GEAR_TOOTH_THICKNESS_MIN, thickness)) : 0;
  return (GEAR_BACKLASH_RATIO - clamped) * module2;
}
var pitchRadius = (teeth, module2) => toothCount(teeth) * module2 / 2;
var teethForRadius = (radius, module2) => toothCount(2 * radius / module2);
var outerRadius = (teeth, module2) => pitchRadius(teeth, module2) + GEAR_ADDENDUM * module2;
var rootRadius = (teeth, module2) => pitchRadius(teeth, module2) - GEAR_DEDENDUM * module2;
var toothPitch = (module2) => Math.PI * module2;
function toothHalfAngle(teeth, module2, rho, backlash) {
  const rp = pitchRadius(teeth, module2);
  const rb = rp * Math.cos(GEAR_PRESSURE_ANGLE);
  const atPitch = Math.PI / (2 * teeth) - backlash / (2 * rp);
  return atPitch + involute(GEAR_PRESSURE_ANGLE) - involute(Math.acos(Math.min(1, rb / rho)));
}
function gearPoints(teeth, module2, rotation = 0, backlash = GEAR_BACKLASH_RATIO * module2) {
  const n = toothCount(teeth);
  const rb = pitchRadius(n, module2) * Math.cos(GEAR_PRESSURE_ANGLE);
  const tip = outerRadius(n, module2);
  const root = rootRadius(n, module2);
  const rootHalf = toothHalfAngle(n, module2, Math.max(rb, root), backlash);
  const tipHalf = toothHalfAngle(n, module2, tip, backlash);
  const points = [];
  for (let i = 0; i < n; i++) {
    const centre = rotation + i * GEAR_TAU / n;
    points.push(
      polar(root, centre - rootHalf),
      polar(tip, centre - tipHalf),
      polar(tip, centre + tipHalf),
      polar(root, centre + rootHalf)
    );
  }
  return points;
}
function rackToothPoints(x, yPitch, module2, backlash = GEAR_BACKLASH_RATIO * module2) {
  const half = Math.PI * module2 / 4 - backlash / 2;
  const slope = Math.tan(GEAR_PRESSURE_ANGLE);
  return [
    [x - (half + GEAR_DEDENDUM * module2 * slope), yPitch - GEAR_DEDENDUM * module2],
    [x - (half - GEAR_ADDENDUM * module2 * slope), yPitch + GEAR_ADDENDUM * module2],
    [x + (half - GEAR_ADDENDUM * module2 * slope), yPitch + GEAR_ADDENDUM * module2],
    [x + (half + GEAR_DEDENDUM * module2 * slope), yPitch - GEAR_DEDENDUM * module2]
  ];
}
function meshAngle(contact, flowRotation, flowTeeth, teeth) {
  const flow = toothCount(flowTeeth);
  const own = toothCount(teeth);
  const flowStep = GEAR_TAU / flow;
  const ownStep = GEAR_TAU / own;
  const flowPhase = fraction((contact - flowRotation) / flowStep);
  const ownPhase = fraction(0.5 - flowPhase);
  return contact + Math.PI - ownPhase * ownStep;
}
var outlinePath = (points) => `M${points.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join("L")}Z`;
var EDGE_TOLERANCE = 1e-9;
function distanceToSegment(point, a, b) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const length = dx * dx + dy * dy;
  const t = length === 0 ? 0 : Math.max(0, Math.min(1, ((point[0] - a[0]) * dx + (point[1] - a[1]) * dy) / length));
  return Math.hypot(point[0] - (a[0] + t * dx), point[1] - (a[1] + t * dy));
}
function pointInPolygon(point, polygon) {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];
    if (yi > point[1] !== yj > point[1] && point[0] < (xj - xi) * (point[1] - yi) / (yj - yi) + xi) {
      inside = !inside;
    }
  }
  return inside && !polygon.some(
    (corner, i) => distanceToSegment(point, corner, polygon[(i + 1) % polygon.length]) < EDGE_TOLERANCE
  );
}
function segmentsCross(a, b, c, d) {
  const side = (p, q, r2) => (q[0] - p[0]) * (r2[1] - p[1]) - (q[1] - p[1]) * (r2[0] - p[0]);
  return side(a, b, c) * side(a, b, d) < 0 && side(c, d, a) * side(c, d, b) < 0;
}
function outlinesOverlap(first, second, near, radius = 70) {
  const nearIndices = (outline) => outline.flatMap((p, i) => Math.hypot(p[0] - near[0], p[1] - near[1]) < radius ? [i] : []);
  const firstNear = nearIndices(first);
  const secondNear = nearIndices(second);
  const at3 = (outline, i) => outline[i % outline.length];
  if (firstNear.some((i) => pointInPolygon(at3(first, i), second))) return true;
  if (secondNear.some((i) => pointInPolygon(at3(second, i), first))) return true;
  return firstNear.some(
    (i) => secondNear.some(
      (j) => segmentsCross(at3(first, i), at3(first, i + 1), at3(second, j), at3(second, j + 1))
    )
  );
}
var clampThickness = (thickness) => Number.isFinite(thickness) ? Math.min(GEAR_TOOTH_THICKNESS_MAX, Math.max(GEAR_TOOTH_THICKNESS_MIN, thickness)) : 0;
function meshMoments(childTeeth, parentTeeth, module2) {
  return Array.from({ length: GEAR_MESH_PHASES }, (_, k) => {
    const fraction2 = k / GEAR_MESH_PHASES;
    if (parentTeeth === void 0) {
      const rotation2 = fraction2 * (GEAR_TAU / childTeeth);
      const pitch = toothPitch(module2);
      const shift = (pitchRadius(childTeeth, module2) * rotation2 % pitch + pitch) % pitch;
      return { childRotation: rotation2, parentRotation: 0, shift };
    }
    const rotation = fraction2 * (GEAR_TAU / parentTeeth);
    return {
      childRotation: meshAngle(Math.PI, rotation, parentTeeth, childTeeth),
      parentRotation: rotation,
      shift: 0
    };
  });
}
function childOutlineAt(moment, childTeeth, thickness, parentTeeth, module2) {
  const outline = gearPoints(
    childTeeth,
    module2,
    moment.childRotation,
    toothBacklash(module2, thickness)
  );
  if (parentTeeth === void 0) return outline;
  const distance2 = pitchRadius(parentTeeth, module2) + pitchRadius(childTeeth, module2);
  return outline.map(([x, y]) => [x, y + distance2]);
}
function parentOutlinesAt(moment, parentTeeth, thickness, childTeeth, module2) {
  const backlash = toothBacklash(module2, thickness);
  if (parentTeeth === void 0) {
    const pitch = toothPitch(module2);
    return Array.from(
      { length: 9 },
      (_, j) => rackToothPoints(
        pitch / 2 + (j - 4) * pitch + moment.shift,
        -pitchRadius(childTeeth, module2),
        module2,
        backlash
      )
    );
  }
  return [gearPoints(parentTeeth, module2, moment.parentRotation, backlash)];
}
var meetingPoint = (childTeeth, parentTeeth, module2) => parentTeeth === void 0 ? [0, -pitchRadius(childTeeth, module2)] : [0, pitchRadius(parentTeeth, module2)];
var touchesAny = (child, parents, near, module2) => parents.some((parent) => outlinesOverlap(child, parent, near, 7 * module2));
function thickestClear(touches) {
  let low = GEAR_TOOTH_THICKNESS_MIN;
  let high = GEAR_TOOTH_THICKNESS_MAX;
  if (touches(low)) return { value: low, possible: false };
  if (!touches(high)) return { value: high, possible: true };
  for (let i = 0; i < 10; i++) {
    const middle = (low + high) / 2;
    if (touches(middle)) high = middle;
    else low = middle;
  }
  return { value: low, possible: true };
}
var limits = /* @__PURE__ */ new Map();
function remembered(key, find) {
  const known = limits.get(key);
  if (known) return known;
  const found = find();
  limits.set(key, found);
  return found;
}
var sideOf = (parent) => ({
  teeth: parent.teeth === void 0 ? void 0 : toothCount(parent.teeth),
  thickness: clampThickness(parent.toothThickness ?? 0)
});
function maxMeshToothThickness(teeth, module2, parent) {
  return meshLimit(teeth, module2, parent).value;
}
function meshLimit(teeth, module2, parent) {
  const n = toothCount(teeth);
  const side = sideOf(parent);
  return remembered(`child|${n}|${module2}|${side.teeth ?? "belt"}|${side.thickness}`, () => {
    const moments = meshMoments(n, side.teeth, module2);
    const fixed = moments.map(
      (moment) => parentOutlinesAt(moment, side.teeth, side.thickness, n, module2)
    );
    const near = meetingPoint(n, side.teeth, module2);
    return thickestClear(
      (thickness) => moments.some(
        (moment, i) => touchesAny(
          childOutlineAt(moment, n, thickness, side.teeth, module2),
          fixed[i],
          near,
          module2
        )
      )
    );
  });
}
function maxParentToothThickness(parentTeeth, module2, childTeeth) {
  const child = toothCount(childTeeth);
  const parent = parentTeeth === void 0 ? void 0 : toothCount(parentTeeth);
  return remembered(`parent|${child}|${module2}|${parent ?? "belt"}`, () => {
    const moments = meshMoments(child, parent, module2);
    const fixed = moments.map(
      (moment) => childOutlineAt(moment, child, GEAR_TOOTH_THICKNESS_MIN, parent, module2)
    );
    const near = meetingPoint(child, parent, module2);
    return thickestClear(
      (thickness) => moments.some(
        (moment, i) => touchesAny(
          fixed[i],
          parentOutlinesAt(moment, parent, thickness, child, module2),
          near,
          module2
        )
      )
    );
  }).value;
}
function meshedToothThickness(teeth, module2, parent) {
  if (parent.teeth !== void 0 && toothCount(teeth) >= toothCount(parent.teeth)) return 0;
  return clampThickness(maxMeshToothThickness(teeth, module2, parent) - GEAR_MESH_FIT_MARGIN);
}
function resolveToothFit(teeth, module2, requested, neighbours = {}) {
  const { parent, child } = neighbours;
  const n = teeth === void 0 ? void 0 : toothCount(teeth);
  let max = GEAR_TOOTH_THICKNESS_MAX;
  let possible = true;
  if (n !== void 0 && parent) {
    const limit = meshLimit(n, module2, parent);
    max = Math.min(max, limit.value - GEAR_MESH_FIT_MARGIN);
    possible = limit.possible;
  }
  if (child) {
    const room = maxParentToothThickness(n, module2, child.teeth) - GEAR_MESH_FIT_MARGIN;
    max = Math.min(max, room);
    if (room <= GEAR_TOOTH_THICKNESS_MIN) possible = false;
  }
  let asked = 0;
  if (requested !== void 0) asked = clampThickness(requested);
  else if (n !== void 0 && parent)
    asked = Math.min(meshedToothThickness(n, module2, parent), max);
  const overBy = Math.max(0, asked - max);
  return {
    requested: asked,
    thickness: Math.max(GEAR_TOOTH_THICKNESS_MIN, Math.min(asked, max)),
    max,
    fits: possible && overBy === 0,
    overBy,
    possible
  };
}
function toothFitState(fit) {
  if (!fit.possible) return "no-room";
  return fit.fits ? "ok" : "too-thick";
}
var clamp01 = (value) => Math.min(1, Math.max(0, value));

// src/components/motion/cog/cog-shape/cog-shape.tsx
var import_react56 = __toESM(require("react"), 1);
var import_framer_motion22 = require("framer-motion");

// src/components/motion/use-palette-color/use-palette-color.ts
var import_react55 = require("react");
var import_styles9 = require("@mui/material/styles");

// src/components/motion/use-palette-color/use-palette-color.const.ts
var PALETTE_COLOR_FALLBACK = "currentColor";
var CSS_VARIABLE_PREFIX = "var(";

// src/components/motion/use-palette-color/use-palette-color.utils.ts
function resolvePaletteToken(palette, token) {
  const value = token.split(".").reduce(
    (node, key) => node !== null && typeof node === "object" ? node[key] : void 0,
    palette
  );
  return typeof value === "string" ? value : void 0;
}
var paletteColor = (palette, token) => token.startsWith(CSS_VARIABLE_PREFIX) ? token : resolvePaletteToken(palette, token) ?? PALETTE_COLOR_FALLBACK;

// src/components/motion/use-palette-color/use-palette-color.ts
function usePaletteColor() {
  const theme = (0, import_styles9.useTheme)();
  const palette = theme.vars?.palette ?? theme.palette;
  return (0, import_react55.useCallback)((token) => paletteColor(palette, token), [palette]);
}

// src/components/motion/cog/cog-shape/cog-shape.const.ts
var COG_DEFAULT_HOLE = 0.58;
var COG_DEFAULT_TEETH = 12;
var COG_DEFAULT_COLOR = "common.white";
var COG_MITER_LIMIT = 4;
var COG_OUTER_BORDER_FILL = "none";
var COG_STROKE_LINEJOIN = "miter";
var COG_FILL_RULE = "evenodd";
var COG_NON_SCALING_STROKE = "non-scaling-stroke";

// src/components/motion/cog/cog-shape/cog-shape.utils.ts
var clamp = (value, min, max) => Math.min(max, Math.max(min, value));
var resolveCogTeeth = (teeth, radius, module2) => toothCount(radius === void 0 ? teeth ?? COG_DEFAULT_TEETH : teethForRadius(radius, module2));
var circlePath = (radius) => `M${-radius} 0a${radius} ${radius} 0 1 0 ${2 * radius} 0a${radius} ${radius} 0 1 0 ${-2 * radius} 0Z`;
function drawCog(teeth, module2, hole, toothThickness = 0) {
  const n = toothCount(teeth);
  const pitch = pitchRadius(n, module2);
  const outline = outlinePath(gearPoints(n, module2, 0, toothBacklash(module2, toothThickness)));
  const holeRadius = clamp(hole, 0, 0.95) * pitch;
  return {
    path: holeRadius > 0 ? `${outline}${circlePath(holeRadius)}` : outline,
    teeth: n,
    pitch,
    outer: outerRadius(n, module2)
  };
}
function spinAnimation(spin) {
  if (!spin || !Number.isFinite(spin.speed) || spin.speed === 0) return null;
  const sign = (spin.direction ?? "clockwise") === "clockwise" ? 1 : -1;
  return { to: sign * 360 * Math.sign(spin.speed), duration: 360 / Math.abs(spin.speed) };
}
var hasBorder = (color, width) => Boolean(color) && width > 0;

// src/components/motion/cog/cog-shape/cog-shape.tsx
var import_jsx_runtime59 = require("react/jsx-runtime");
var CogShape = import_react56.default.forwardRef(function CogShape2({
  teeth: teethProp,
  radius,
  module: module2 = GEAR_DEFAULT_MODULE,
  rotation = 0,
  spin,
  color = COG_DEFAULT_COLOR,
  gradientTo,
  borderColor,
  borderWidth = 0,
  outerBorderColor,
  outerBorderWidth = 0,
  outerBorderNonScaling = false,
  outerBorderHalo,
  opacity = 1,
  bodyOpacity,
  hole = COG_DEFAULT_HOLE,
  toothThickness,
  mesh,
  cx: cx2 = 0,
  cy: cy2 = 0,
  scale: scale2 = 1,
  children,
  ...other
}, ref) {
  const colorOf = usePaletteColor();
  const still = (0, import_framer_motion22.useReducedMotionConfig)() ?? false;
  const gradientId = (0, import_react56.useId)();
  const teeth = resolveCogTeeth(teethProp, radius, module2);
  const fit = resolveToothFit(teeth, module2, toothThickness, mesh);
  const drawing = (0, import_react56.useMemo)(
    () => drawCog(teeth, module2, hole, fit.thickness),
    [teeth, module2, hole, fit.thickness]
  );
  const animation = still ? null : spinAnimation(spin);
  const bodyFill = colorOf(color);
  const outlined = hasBorder(borderColor, borderWidth);
  const outerBordered = hasBorder(outerBorderColor, outerBorderWidth);
  return /* @__PURE__ */ (0, import_jsx_runtime59.jsxs)(
    "g",
    {
      ref,
      ...other,
      transform: `translate(${cx2} ${cy2})${scale2 === 1 ? "" : ` scale(${scale2})`}`,
      opacity,
      "data-tooth-thickness": fit.thickness.toFixed(3),
      "data-tooth-fit": mesh ? toothFitState(fit) : void 0,
      children: [
        gradientTo && /* @__PURE__ */ (0, import_jsx_runtime59.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime59.jsxs)(
          "linearGradient",
          {
            id: gradientId,
            gradientUnits: "userSpaceOnUse",
            x1: "0",
            y1: -drawing.outer,
            x2: "0",
            y2: drawing.outer,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime59.jsx)("stop", { offset: "0", stopColor: bodyFill }),
              /* @__PURE__ */ (0, import_jsx_runtime59.jsx)("stop", { offset: "1", stopColor: colorOf(gradientTo) })
            ]
          }
        ) }),
        /* @__PURE__ */ (0, import_jsx_runtime59.jsx)("g", { transform: `rotate(${rotation})`, "data-cog-rotor": true, children: /* @__PURE__ */ (0, import_jsx_runtime59.jsxs)("g", { children: [
          animation && /* @__PURE__ */ (0, import_jsx_runtime59.jsx)(
            "animateTransform",
            {
              attributeName: "transform",
              type: "rotate",
              from: "0 0 0",
              to: `${animation.to} 0 0`,
              dur: `${animation.duration}s`,
              repeatCount: "indefinite"
            }
          ),
          outerBordered && outerBorderColor && outerBorderHalo && /* @__PURE__ */ (0, import_jsx_runtime59.jsx)(
            "path",
            {
              d: drawing.path,
              fill: COG_OUTER_BORDER_FILL,
              stroke: colorOf(outerBorderHalo.color),
              strokeWidth: 2 * (outerBorderWidth + outerBorderHalo.width),
              strokeLinejoin: COG_STROKE_LINEJOIN,
              strokeMiterlimit: COG_MITER_LIMIT,
              "data-cog-outer-halo": true
            }
          ),
          outerBordered && outerBorderColor && /* @__PURE__ */ (0, import_jsx_runtime59.jsx)(
            "path",
            {
              d: drawing.path,
              fill: COG_OUTER_BORDER_FILL,
              stroke: colorOf(outerBorderColor),
              strokeWidth: 2 * outerBorderWidth,
              strokeLinejoin: COG_STROKE_LINEJOIN,
              strokeMiterlimit: COG_MITER_LIMIT,
              vectorEffect: outerBorderNonScaling ? COG_NON_SCALING_STROKE : void 0,
              "data-cog-outer-border": true
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime59.jsx)(
            "path",
            {
              d: drawing.path,
              fillRule: COG_FILL_RULE,
              fill: gradientTo ? `url(#${gradientId})` : bodyFill,
              fillOpacity: bodyOpacity,
              stroke: outlined && borderColor ? colorOf(borderColor) : "none",
              strokeWidth: outlined ? borderWidth : void 0,
              strokeLinejoin: COG_STROKE_LINEJOIN,
              strokeMiterlimit: COG_MITER_LIMIT
            }
          )
        ] }) }),
        children
      ]
    }
  );
});

// src/components/motion/cog-ring/cog-ring.tsx
var import_react58 = __toESM(require("react"), 1);
var import_Box41 = __toESM(require("@mui/material/Box"), 1);
var import_styles12 = require("@mui/material/styles");

// src/components/motion/conveyor-belt/conveyor-belt-shape/conveyor-belt-shape.tsx
var import_react57 = __toESM(require("react"), 1);
var import_framer_motion23 = require("framer-motion");
var import_styles11 = require("@mui/material/styles");

// src/components/motion/conveyor-belt/conveyor-belt-shape/conveyor-belt-shape.const.ts
var CONVEYOR_BELT_DEFAULT_WIDTH = 1e3;
var CONVEYOR_BELT_DEFAULT_BODY_HEIGHT = 36;
var CONVEYOR_BELT_DEFAULT_EDGE_WIDTH = 4;
var CONVEYOR_BELT_DEFAULT_COLOR = "grey.800";
var CONVEYOR_BELT_DEFAULT_EDGE_COLOR = "grey.300";
var CONVEYOR_BELT_TEETH_MARGIN = 3;
var CONVEYOR_BELT_BODY_MARGIN = 3;
var CONVEYOR_BELT_STROKE_LINEJOIN = "miter";
var CONVEYOR_BELT_MIN_CONTRAST = 3;
var CONVEYOR_BELT_BODY_CANDIDATES = ["grey.800", "grey.200"];
var CONVEYOR_BELT_EDGE_CANDIDATES = [
  "grey.300",
  "grey.800",
  "common.white",
  "common.black"
];
var CONVEYOR_BELT_EDGE_OPACITY = 0.9;
var CONVEYOR_BELT_BODY_VAR = "--conveyor-belt-body";
var CONVEYOR_BELT_EDGE_VAR = "--conveyor-belt-edge";

// src/utils/theme/contrast/contrast.ts
var import_styles10 = require("@mui/material/styles");
function toCommaColor(value) {
  const match = /^(rgba?|hsla?)\(\s*([^,)]+?)\s*\)$/.exec(value.trim());
  if (!match) return value;
  const [, fn, body] = match;
  const [channels, alpha8] = (body ?? "").split("/").map((part) => part.trim());
  const parts = (channels ?? "").split(/\s+/);
  if (alpha8 === void 0) return `${fn}(${parts.join(", ")})`;
  const fraction2 = alpha8.endsWith("%") ? String(Number(alpha8.slice(0, -1)) / 100) : alpha8;
  return `${fn?.replace(/a?$/, "a")}(${[...parts, fraction2].join(", ")})`;
}
function linearChannel(channel) {
  const c = channel / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}
function relativeLuminance(value) {
  const color = toCommaColor(value);
  const rgb = (0, import_styles10.decomposeColor)(color.startsWith("hsl") ? (0, import_styles10.hslToRgb)(color) : color);
  const [r2 = 0, g = 0, b = 0] = rgb.values;
  return 0.2126 * linearChannel(r2) + 0.7152 * linearChannel(g) + 0.0722 * linearChannel(b);
}
function contrastRatio(a, b) {
  const lumA = relativeLuminance(a);
  const lumB = relativeLuminance(b);
  return (Math.max(lumA, lumB) + 0.05) / (Math.min(lumA, lumB) + 0.05);
}
function colorChannels(value) {
  const color = toCommaColor(value);
  const { values } = (0, import_styles10.decomposeColor)(color.startsWith("hsl") ? (0, import_styles10.hslToRgb)(color) : color);
  return { rgb: [values[0] ?? 0, values[1] ?? 0, values[2] ?? 0], alpha: values[3] ?? 1 };
}
function compositeOver(top, under, opacity = 1) {
  const { rgb, alpha: alpha8 } = colorChannels(top);
  const a = alpha8 * opacity;
  return [0, 1, 2].map((i) => (rgb[i] ?? 0) * a + under[i] * (1 - a));
}
var rgbString = (rgb) => `rgb(${rgb.join(", ")})`;
function worstContrast(color, backdrop, opacity = 1) {
  return Math.min(
    ...backdrop.map(
      (under) => contrastRatio(rgbString(compositeOver(color, under, opacity)), rgbString(under))
    )
  );
}
function pickContrasting(candidates, resolve, backdrop, { minimum, opacity = 1 }) {
  let best;
  for (const candidate of candidates) {
    const color = resolve(candidate);
    if (color === void 0) continue;
    const ratio = worstContrast(color, backdrop, opacity);
    if (ratio >= minimum) return candidate;
    if (!best || ratio > best.ratio) best = { candidate, ratio };
  }
  return best?.candidate;
}

// src/components/motion/conveyor-belt/conveyor-belt-shape/conveyor-belt-shape.utils.ts
function conveyorBeltGeometry(bodyHeight, module2) {
  const pitchLineY = bodyHeight + GEAR_DEDENDUM * module2;
  return {
    pitch: toothPitch(module2),
    rootY: bodyHeight,
    pitchLineY,
    tipY: pitchLineY + GEAR_ADDENDUM * module2
  };
}
function beltToothCentres(width, gapAt, module2) {
  const pitch = toothPitch(module2);
  const first = gapAt + pitch / 2;
  const from = Math.ceil((-CONVEYOR_BELT_TEETH_MARGIN * pitch - first) / pitch);
  const to = Math.floor((width + CONVEYOR_BELT_TEETH_MARGIN * pitch - first) / pitch);
  return Array.from({ length: to - from + 1 }, (_, i) => first + (from + i) * pitch);
}
var wrappedShift = (offset, pitch) => (offset % pitch + pitch) % pitch;
function beltTeethPath(width, bodyHeight, module2, gapAt, toothThickness = 0) {
  const { pitchLineY } = conveyorBeltGeometry(bodyHeight, module2);
  return beltToothCentres(width, gapAt, module2).map(
    (x) => outlinePath(rackToothPoints(x, pitchLineY, module2, toothBacklash(module2, toothThickness)))
  ).join("");
}
function beltAnimation(speed, pitch) {
  if (speed === void 0 || !Number.isFinite(speed) || speed === 0) return null;
  return { to: Math.sign(speed) * pitch, duration: pitch / Math.abs(speed) };
}
var beltBodyMargin = (module2) => CONVEYOR_BELT_BODY_MARGIN * toothPitch(module2);
function pickBeltColors(palette, backdrop, minimum = CONVEYOR_BELT_MIN_CONTRAST) {
  const resolve = (token) => resolvePaletteToken(palette, token);
  const color = pickContrasting(CONVEYOR_BELT_BODY_CANDIDATES, resolve, backdrop, { minimum }) ?? CONVEYOR_BELT_BODY_CANDIDATES[0];
  const bodyValue = resolve(color);
  const body = bodyValue === void 0 ? [] : [colorChannels(bodyValue).rgb];
  const edgeColor = pickContrasting(CONVEYOR_BELT_EDGE_CANDIDATES, resolve, body, {
    minimum,
    opacity: CONVEYOR_BELT_EDGE_OPACITY
  }) ?? CONVEYOR_BELT_EDGE_CANDIDATES[0];
  return { color, edgeColor };
}
var paperBackdrop = (palette) => {
  const value = resolvePaletteToken(palette, "background.paper");
  return value === void 0 ? [] : [colorChannels(value).rgb];
};
function beltSchemePicks(theme, backdrop = paperBackdrop) {
  const pick2 = (scheme) => {
    const palette = theme.colorSchemes?.[scheme]?.palette ?? theme.palette;
    return pickBeltColors(palette, backdrop(palette, scheme));
  };
  return theme.colorSchemes ? { light: pick2("light"), dark: pick2("dark") } : { light: pick2("light") };
}

// src/components/motion/conveyor-belt/conveyor-belt-shape/conveyor-belt-shape.tsx
var import_jsx_runtime60 = require("react/jsx-runtime");
var BeltRoot = (0, import_styles11.styled)("g", { shouldForwardProp: (prop) => prop !== "picks" })(({ theme, picks }) => {
  if (!picks) return {};
  const palette = theme.vars?.palette ?? theme.palette;
  const vars = (scheme) => ({
    [CONVEYOR_BELT_BODY_VAR]: paletteColor(palette, scheme.color),
    [CONVEYOR_BELT_EDGE_VAR]: paletteColor(palette, scheme.edgeColor)
  });
  return {
    ...vars(picks.light),
    ...picks.dark ? theme.applyStyles("dark", vars(picks.dark)) : {}
  };
});
var ConveyorBeltShape = import_react57.default.forwardRef(
  function ConveyorBeltShape2({
    width = CONVEYOR_BELT_DEFAULT_WIDTH,
    bodyHeight = CONVEYOR_BELT_DEFAULT_BODY_HEIGHT,
    module: module2 = GEAR_DEFAULT_MODULE,
    gapAt = width / 2,
    offset = 0,
    speed,
    color,
    edgeColor,
    backdrop,
    edgeWidth = CONVEYOR_BELT_DEFAULT_EDGE_WIDTH,
    opacity = 1,
    toothThickness,
    mesh,
    x = 0,
    y = 0,
    children,
    ...other
  }, ref) {
    const colorOf = usePaletteColor();
    const theme = (0, import_styles11.useTheme)();
    const picking = color === void 0 && edgeColor === void 0;
    const picks = (0, import_react57.useMemo)(
      () => picking ? beltSchemePicks(theme, backdrop) : void 0,
      [picking, theme, backdrop]
    );
    const still = (0, import_framer_motion23.useReducedMotionConfig)() ?? false;
    const geometry = conveyorBeltGeometry(bodyHeight, module2);
    const animation = still ? null : beltAnimation(speed, geometry.pitch);
    const margin = beltBodyMargin(module2);
    const fill = picks ? `var(${CONVEYOR_BELT_BODY_VAR})` : colorOf(color ?? CONVEYOR_BELT_DEFAULT_COLOR);
    const edgeFill = picks ? `var(${CONVEYOR_BELT_EDGE_VAR})` : colorOf(edgeColor ?? CONVEYOR_BELT_DEFAULT_EDGE_COLOR);
    const fit = resolveToothFit(void 0, module2, toothThickness, mesh);
    const teethPath = (0, import_react57.useMemo)(
      () => beltTeethPath(width, bodyHeight, module2, gapAt, fit.thickness),
      [width, bodyHeight, module2, gapAt, fit.thickness]
    );
    return /* @__PURE__ */ (0, import_jsx_runtime60.jsxs)(
      BeltRoot,
      {
        ref,
        picks,
        ...other,
        transform: `translate(${x} ${y})`,
        opacity,
        "data-tooth-thickness": fit.thickness.toFixed(3),
        "data-tooth-fit": mesh ? toothFitState(fit) : void 0,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime60.jsx)(
            "rect",
            {
              "data-belt-body": true,
              x: -margin,
              y: 0,
              width: width + 2 * margin,
              height: geometry.rootY + 1,
              fill
            }
          ),
          edgeWidth > 0 && /* @__PURE__ */ (0, import_jsx_runtime60.jsx)(
            "rect",
            {
              "data-belt-edge": true,
              x: -margin,
              y: 0,
              width: width + 2 * margin,
              height: edgeWidth,
              fill: edgeFill,
              opacity: CONVEYOR_BELT_EDGE_OPACITY
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime60.jsx)("g", { "data-belt-teeth": true, transform: `translate(${wrappedShift(offset, geometry.pitch)} 0)`, children: /* @__PURE__ */ (0, import_jsx_runtime60.jsxs)("g", { children: [
            animation && /* @__PURE__ */ (0, import_jsx_runtime60.jsx)(
              "animateTransform",
              {
                attributeName: "transform",
                type: "translate",
                from: "0 0",
                to: `${animation.to} 0`,
                dur: `${animation.duration}s`,
                repeatCount: "indefinite"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime60.jsx)(
              "path",
              {
                d: teethPath,
                fill,
                stroke: fill,
                strokeWidth: 0.6,
                strokeLinejoin: CONVEYOR_BELT_STROKE_LINEJOIN
              }
            )
          ] }) }),
          children
        ]
      }
    );
  }
);

// src/components/motion/cog-ring/cog-ring.const.ts
var COG_RING_FLOW_HOLE = 0.74;
var COG_RING_FLOW_TEETH = 40;
var COG_RING_MAX_TEETH = 9;
var COG_RING_MIN_TEETH = GEAR_MIN_TEETH;
var COG_RING_HOME_GAP = 5;
var COG_RING_MAX_HOME_GAP = 8;
var COG_RING_HOME_GAP_STEP = 0.25;
var COG_RING_COG_CLEARANCE = 0.25;
var COG_RING_BELT_CLEARANCE = 1.75;
var COG_RING_COUNT_LIMIT = 60;
var COG_RING_BELT_SPEED = 70;
var COG_RING_PADDING = 3;
var COG_RING_NUMBER_SIZE = 0.58;
var COG_RING_NUMBER_CENTRE = 0.33;
var COG_RING_MIN_NUMBER_SIZE = 13;
var COG_RING_FLOW_COLOR = "common.white";
var COG_RING_SKILL_COLOR = "common.white";
var COG_RING_ACTIVE_COLOR = "warning.light";
var COG_RING_NUMBER_COLOR = "common.white";
var COG_RING_ROOT_COMPONENT = "svg";
var COG_RING_TEXT_ANCHOR = "middle";
var COG_RING_FLOW_LABEL_BASELINE = "central";

// src/components/motion/cog-ring/cog-ring.styles.ts
var cogRingRootSx = {
  display: "block",
  maxWidth: "100%",
  height: "auto",
  pointerEvents: "none"
};

// src/components/motion/cog-ring/cog-ring.utils.ts
var clamp2 = (value, min, max) => Math.min(max, Math.max(min, value));
var at = (angle, distance2) => ({
  x: distance2 * Math.sin(angle),
  y: -distance2 * Math.cos(angle)
});
function distanceToSegment2(point, a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const length = dx * dx + dy * dy;
  const t = length === 0 ? 0 : clamp2(((point.x - a.x) * dx + (point.y - a.y) * dy) / length, 0, 1);
  return Math.hypot(point.x - (a.x + t * dx), point.y - (a.y + t * dy));
}
function resolveSizing(sizing = {}) {
  const minTeeth = toothCount(sizing.minTeeth ?? COG_RING_MIN_TEETH);
  const maxTeeth = Math.max(minTeeth, toothCount(sizing.maxTeeth ?? COG_RING_MAX_TEETH));
  const homeGap = Math.max(0, sizing.homeGap ?? COG_RING_HOME_GAP);
  return {
    minTeeth,
    maxTeeth,
    homeGap,
    maxHomeGap: Math.max(homeGap, sizing.maxHomeGap ?? COG_RING_MAX_HOME_GAP),
    cogClearance: Math.max(0, sizing.cogClearance ?? COG_RING_COG_CLEARANCE),
    beltClearance: Math.max(0, sizing.beltClearance ?? COG_RING_BELT_CLEARANCE)
  };
}
var wholeCount = (count) => Number.isFinite(count) ? Math.max(0, Math.floor(count)) : 0;
function placeCogs(count, teeth, gap, flowRadius, module2, sizing) {
  const r2 = pitchRadius(teeth, module2);
  const ring = flowRadius + r2 + gap;
  const beltFree = (flowRadius - r2 - 2 * module2 - sizing.beltClearance * module2) / ring;
  const edge = Math.acos(clamp2(beltFree, -1, 1));
  if (count === 1) return { arcStart: Math.PI, step: 0, fits: beltFree > -1 };
  const step = (GEAR_TAU - 2 * edge) / (count - 1);
  const path = [at(0, ring), at(0, flowRadius + r2)];
  const neighbour = at(step, ring);
  const clear = distanceToSegment2(neighbour, path[0], path[1]);
  const need = 2 * (r2 + GEAR_ADDENDUM * module2) + sizing.cogClearance * module2;
  return { arcStart: GEAR_TAU - edge, step, fits: step > 0 && clear >= need - 1e-9 };
}
function layoutWith(count, teeth, gap, flowTeeth, module2, sizing) {
  const flowRadius = pitchRadius(flowTeeth, module2);
  const skillRadius = pitchRadius(teeth, module2);
  const placement = placeCogs(count, teeth, gap, flowRadius, module2, sizing);
  const ring = flowRadius + skillRadius + gap;
  const cogs = Array.from({ length: count }, (_, index) => {
    const angle = count === 1 ? Math.PI : placement.arcStart - index * placement.step;
    return { index, angle, home: at(angle, ring), mesh: at(angle, flowRadius + skillRadius) };
  });
  const flowReach = flowRadius + GEAR_ADDENDUM * module2;
  const cogReach = skillRadius + GEAR_ADDENDUM * module2;
  const bounds = {
    minX: Math.min(-flowReach, ...cogs.map((c) => c.home.x - cogReach)),
    maxX: Math.max(flowReach, ...cogs.map((c) => c.home.x + cogReach)),
    minY: -flowReach,
    maxY: Math.max(flowReach, ...cogs.map((c) => c.home.y + cogReach))
  };
  return {
    count,
    flowTeeth,
    module: module2,
    teeth,
    flowRadius,
    skillRadius,
    homeGap: gap,
    fits: placement.fits,
    cogs,
    bounds
  };
}
function layoutCogRing(options) {
  const count = wholeCount(options.count);
  const flowTeeth = toothCount(options.flowTeeth ?? COG_RING_FLOW_TEETH);
  const module2 = options.module ?? GEAR_DEFAULT_MODULE;
  const sizing = resolveSizing(options);
  const home = sizing.homeGap * module2;
  if (count <= 1) return layoutWith(count, sizing.maxTeeth, home, flowTeeth, module2, sizing);
  const flowRadius = pitchRadius(flowTeeth, module2);
  for (let teeth = sizing.maxTeeth; teeth >= sizing.minTeeth; teeth--) {
    if (placeCogs(count, teeth, home, flowRadius, module2, sizing).fits) {
      return layoutWith(count, teeth, home, flowTeeth, module2, sizing);
    }
  }
  const step = COG_RING_HOME_GAP_STEP * module2;
  for (let gap = home + step; gap <= sizing.maxHomeGap * module2 + 1e-9; gap += step) {
    if (placeCogs(count, sizing.minTeeth, gap, flowRadius, module2, sizing).fits) {
      return layoutWith(count, sizing.minTeeth, gap, flowTeeth, module2, sizing);
    }
  }
  return layoutWith(count, sizing.minTeeth, sizing.maxHomeGap * module2, flowTeeth, module2, sizing);
}
function maxSkillCogs(options = {}) {
  let largest = 0;
  for (let count = 1; count <= COG_RING_COUNT_LIMIT; count++) {
    if (!layoutCogRing({ ...options, count }).fits) break;
    largest = count;
  }
  return largest;
}
function resolveCogRingFit(options) {
  const layout = layoutCogRing(options);
  const { module: module2, flowTeeth, teeth, count } = layout;
  const showBelt = options.showBelt ?? true;
  const belt = showBelt ? resolveToothFit(void 0, module2, options.beltToothThickness, {
    child: { teeth: flowTeeth }
  }) : null;
  const flow = resolveToothFit(flowTeeth, module2, options.flowToothThickness, {
    parent: belt ? { toothThickness: belt.thickness } : void 0,
    child: count > 0 ? { teeth } : void 0
  });
  const skill = resolveToothFit(teeth, module2, options.skillToothThickness, {
    parent: { teeth: flowTeeth, toothThickness: flow.thickness }
  });
  return { belt, flow, skill, fits: (belt?.fits ?? true) && flow.fits && skill.fits };
}
function cogPlace(cog, progress) {
  if (!(progress > 0)) return cog.home;
  if (progress >= 1) return cog.mesh;
  return {
    x: cog.home.x + (cog.mesh.x - cog.home.x) * progress,
    y: cog.home.y + (cog.mesh.y - cog.home.y) * progress
  };
}
function cogRingViewBox(layout, options = {}) {
  const {
    module: module2 = GEAR_DEFAULT_MODULE,
    showBelt = true,
    headroom = 0,
    minWidth,
    minHeight
  } = options;
  const { bounds, flowRadius } = layout;
  const belt = conveyorBeltGeometry(CONVEYOR_BELT_DEFAULT_BODY_HEIGHT, module2);
  const pad = COG_RING_PADDING * module2;
  const left = Math.min(bounds.minX - pad, -(minWidth ?? 0) / 2);
  const right = Math.max(bounds.maxX + pad, (minWidth ?? 0) / 2);
  const beltTop = showBelt ? -flowRadius - belt.pitchLineY : bounds.minY - pad;
  const top = beltTop - headroom;
  const bottom = Math.max(bounds.maxY + pad, top + (minHeight ?? 0));
  return { left, top, width: right - left, height: bottom - top, beltTop };
}
function fitFlowTeeth(teeth, options) {
  const { frameHeight, frameWidth, headroom = 0, ...layoutOptions } = options;
  const module2 = layoutOptions.module ?? GEAR_DEFAULT_MODULE;
  let flowTeeth = toothCount(teeth);
  while (flowTeeth > GEAR_MIN_TEETH) {
    const layout = layoutCogRing({ ...layoutOptions, flowTeeth });
    const box = cogRingViewBox(layout, { module: module2, headroom, minWidth: frameWidth });
    const fitsWidth = frameWidth === void 0 || box.width <= frameWidth + 1e-9;
    if (fitsWidth && box.height <= frameHeight + 1e-9) break;
    flowTeeth -= 1;
  }
  return flowTeeth;
}
var cogRingNumberSize = (skillRadius) => Math.max(COG_RING_MIN_NUMBER_SIZE, Math.round(skillRadius * COG_RING_NUMBER_SIZE));
function cogRingFocusRing({ outline }) {
  const [width = "", , ...color] = outline.trim().split(/\s+/);
  return { color: color.join(" "), width: Number.parseFloat(width) };
}

// src/components/motion/cog-ring/cog-ring.tsx
var import_jsx_runtime61 = require("react/jsx-runtime");
function fitState(fit) {
  const states = [fit.belt, fit.flow, fit.skill].flatMap(
    (level) => level ? [toothFitState(level)] : []
  );
  if (states.includes("no-room")) return "no-room";
  return states.includes("too-thick") ? "too-thick" : "ok";
}
var CogRing = import_react58.default.forwardRef(function CogRing2({
  skillCount,
  flowTeeth: flowTeethProp = COG_RING_FLOW_TEETH,
  flowRadius: flowRadiusProp,
  module: module2 = GEAR_DEFAULT_MODULE,
  maxTeeth,
  minTeeth,
  homeGap,
  maxHomeGap,
  cogClearance,
  beltClearance,
  beltToothThickness,
  flowToothThickness,
  skillToothThickness,
  activeIndex = null,
  spinning = false,
  beltSpeed = COG_RING_BELT_SPEED,
  beltBackdrop,
  frame,
  flowChildren,
  beltChildren,
  headroom = 0,
  minWidth,
  minHeight,
  focusedIndex = null,
  focusColor: focusColorProp,
  focusWidth: focusWidthProp,
  children,
  flowHole = COG_RING_FLOW_HOLE,
  flowLabel,
  showBelt = true,
  flowColor = COG_RING_FLOW_COLOR,
  skillColor = COG_RING_SKILL_COLOR,
  activeColor = COG_RING_ACTIVE_COLOR,
  restOpacity,
  restScale = 1,
  numberColor = COG_RING_NUMBER_COLOR,
  activeNumberColor,
  showNumbers = true,
  numberSize: numberSizeProp,
  title,
  sx,
  ...other
}, ref) {
  const colorOf = usePaletteColor();
  const theme = (0, import_styles12.useTheme)();
  const themeRing = theme.vars ? cogRingFocusRing(resolveInteractiveStates(theme).focusRing) : { color: theme.palette.primary.main, width: 2 };
  const focusColor = focusColorProp ?? themeRing.color;
  const focusWidth = focusWidthProp ?? themeRing.width;
  const flowTeeth = flowRadiusProp === void 0 ? flowTeethProp : teethForRadius(flowRadiusProp, module2);
  const layout = layoutCogRing({
    count: skillCount,
    flowTeeth,
    module: module2,
    maxTeeth,
    minTeeth,
    homeGap,
    maxHomeGap,
    cogClearance,
    beltClearance
  });
  const { flowRadius, skillRadius, teeth } = layout;
  const fit = resolveCogRingFit({
    count: skillCount,
    flowTeeth,
    module: module2,
    maxTeeth,
    minTeeth,
    homeGap,
    maxHomeGap,
    cogClearance,
    beltClearance,
    showBelt,
    beltToothThickness,
    flowToothThickness,
    skillToothThickness
  });
  const { left, top, width, height, beltTop } = cogRingViewBox(layout, {
    module: module2,
    showBelt,
    headroom,
    minWidth,
    minHeight
  });
  const active = activeIndex !== null && layout.cogs[activeIndex] ? layout.cogs[activeIndex] : null;
  const driven = frame !== void 0;
  const turning = !driven && active !== null && spinning;
  const flowSpeed = beltSpeed / flowRadius * GEAR_DEGREES_PER_RADIAN;
  const skillSpeed = flowSpeed * (flowTeeth / teeth);
  const numberSize = numberSizeProp ?? cogRingNumberSize(skillRadius);
  return /* @__PURE__ */ (0, import_jsx_runtime61.jsxs)(
    import_Box41.default,
    {
      ref,
      component: COG_RING_ROOT_COMPONENT,
      viewBox: `${left} ${top} ${width} ${height}`,
      width,
      height,
      "data-skill-count": layout.count,
      "data-skill-teeth": teeth,
      "data-fits": layout.fits,
      "data-tooth-fit": fitState(fit),
      "data-belt-tooth-thickness": fit.belt?.thickness.toFixed(3),
      "data-flow-tooth-thickness": fit.flow.thickness.toFixed(3),
      "data-skill-tooth-thickness": fit.skill.thickness.toFixed(3),
      role: title ? "img" : void 0,
      "aria-label": title,
      "aria-hidden": title ? void 0 : true,
      focusable: "false",
      ...other,
      sx: [cogRingRootSx, ...Array.isArray(sx) ? sx : [sx]],
      children: [
        showBelt && /* @__PURE__ */ (0, import_jsx_runtime61.jsx)(
          ConveyorBeltShape,
          {
            x: left,
            y: beltTop,
            width,
            module: module2,
            gapAt: -left,
            offset: frame?.beltOffset,
            speed: turning ? beltSpeed : void 0,
            backdrop: beltBackdrop,
            toothThickness: beltToothThickness,
            mesh: { child: { teeth: flowTeeth } },
            children: beltChildren
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime61.jsxs)(
          CogShape,
          {
            "data-flow-cog": true,
            teeth: flowTeeth,
            module: module2,
            color: flowColor,
            hole: flowHole,
            toothThickness: flowToothThickness,
            mesh: {
              parent: fit.belt ? { toothThickness: fit.belt.thickness } : void 0,
              child: layout.count > 0 ? { teeth } : void 0
            },
            rotation: frame?.flowRotation,
            spin: turning ? { speed: flowSpeed, direction: "clockwise" } : void 0,
            children: [
              flowChildren,
              flowLabel && /* @__PURE__ */ (0, import_jsx_runtime61.jsx)(
                "text",
                {
                  textAnchor: COG_RING_TEXT_ANCHOR,
                  dominantBaseline: COG_RING_FLOW_LABEL_BASELINE,
                  fontSize: 34,
                  fill: colorOf(numberColor),
                  "aria-hidden": true,
                  children: flowLabel
                }
              )
            ]
          }
        ),
        layout.cogs.map((cog) => {
          const isActive = cog === active;
          const isFocused = cog.index === focusedIndex;
          const isHighlighted = isActive || isFocused;
          const state = frame?.cogs?.[cog.index];
          const restingProgress = isActive ? 1 : 0;
          const progress = driven ? state?.progress ?? 0 : restingProgress;
          const place = cogPlace(cog, progress);
          const scale2 = restScale + (1 - restScale) * progress;
          let rotation = 0;
          if (driven) rotation = state?.rotation ?? 0;
          else if (isActive)
            rotation = meshAngle(cog.angle, 0, flowTeeth, teeth) * GEAR_DEGREES_PER_RADIAN;
          return /* @__PURE__ */ (0, import_jsx_runtime61.jsx)(
            CogShape,
            {
              "data-skill-cog": cog.index,
              "data-active": isActive || void 0,
              "data-focused": isFocused || void 0,
              teeth,
              module: module2,
              toothThickness: skillToothThickness,
              mesh: { parent: { teeth: flowTeeth, toothThickness: fit.flow.thickness } },
              cx: place.x,
              cy: place.y,
              rotation,
              spin: isActive && turning ? { speed: skillSpeed, direction: "counterclockwise" } : void 0,
              color: isActive ? activeColor : skillColor,
              bodyOpacity: isHighlighted ? void 0 : restOpacity,
              scale: scale2,
              outerBorderColor: isFocused ? focusColor : void 0,
              outerBorderWidth: isFocused ? focusWidth : void 0,
              outerBorderNonScaling: true,
              children: showNumbers && /* @__PURE__ */ (0, import_jsx_runtime61.jsx)(
                "text",
                {
                  y: numberSize * COG_RING_NUMBER_CENTRE,
                  textAnchor: COG_RING_TEXT_ANCHOR,
                  fontSize: numberSize,
                  fontWeight: 800,
                  fill: colorOf(isHighlighted && activeNumberColor ? activeNumberColor : numberColor),
                  "aria-hidden": true,
                  children: cog.index + 1
                }
              )
            },
            cog.index
          );
        }),
        children
      ]
    }
  );
});

// src/components/motion/outcome-package/outcome-package.tsx
var import_react59 = __toESM(require("react"), 1);
var import_react60 = require("@iconify/react");
var import_styles13 = require("@mui/material/styles");

// src/components/motion/outcome-package/outcome-package.const.ts
var OUTCOME_PACKAGE_SIZE = 46;
var OUTCOME_PACKAGE_ICON_SIZE = 24;
var OUTCOME_PACKAGE_WIDTH = 46;
var OUTCOME_PACKAGE_HEIGHT = 38;
var OUTCOME_PACKAGE_CORNER_RADIUS = 6;
var OUTCOME_PACKAGE_NOTCH_RADIUS = 5;
var OUTCOME_PACKAGE_MARK_WIDTH = 2.6;
var OUTCOME_PACKAGE_DIFF_REMOVED = "error.dark";
var OUTCOME_PACKAGE_KIND_ORDER = [
  "question",
  "doc",
  "ticket",
  "code",
  "diff",
  "pr"
];
var OUTCOME_PACKAGE_ROOT_COMPONENT = "svg";
var OUTCOME_PACKAGE_STROKE_LINEJOIN = "round";
var OUTCOME_PACKAGE_MARK_STROKE_LINECAP = "round";

// src/components/motion/outcome-package/outcome-package.marks.ts
var circle = (cx2, cy2, r2) => `M${cx2 - r2} ${cy2}a${r2} ${r2} 0 1 0 ${2 * r2} 0a${r2} ${r2} 0 1 0 ${-2 * r2} 0Z`;
var questionMarks = (mark) => [
  { d: "M17.4 14A5.6 5.6 0 1 1 25.8 18.85Q23 20.4 23 23.8", stroke: mark, strokeWidth: 3 },
  { d: circle(23, 29.6, 1.7), fill: mark }
];
var docMarks = (mark) => [
  { d: "M9 12H37", stroke: mark },
  { d: "M9 19H37", stroke: mark },
  { d: "M9 26H25", stroke: mark }
];
var ticketMarks = (mark) => [
  { d: "M12 14H34", stroke: mark },
  { d: "M12 24H26", stroke: mark }
];
var codeMarks = (mark) => [
  { d: "M17 12L9 19L17 26", stroke: mark },
  { d: "M29 12L37 19L29 26", stroke: mark },
  { d: "M25.5 10L20.5 28", stroke: mark }
];
var diffMarks = (mark) => [
  { d: "M9 13H26", stroke: mark },
  { d: "M35 9.5V16.5M31.5 13H38.5", stroke: mark, strokeWidth: 2 },
  { d: "M9 25H26", stroke: OUTCOME_PACKAGE_DIFF_REMOVED },
  { d: "M31.5 25H38.5", stroke: OUTCOME_PACKAGE_DIFF_REMOVED, strokeWidth: 2 }
];
var prMarks = (mark) => [
  { d: circle(15, 11.5, 3.6), stroke: mark, strokeWidth: 2.4 },
  { d: circle(15, 26.5, 3.6), stroke: mark, strokeWidth: 2.4 },
  { d: "M15 15.1V22.9", stroke: mark, strokeWidth: 2.4 },
  { d: "M15 22C23 22 31 20 31 14.6", stroke: mark, strokeWidth: 2.4 },
  { d: circle(31, 11, 3.6), fill: mark }
];

// src/components/motion/outcome-package/outcome-package.kinds.ts
var OUTCOME_PACKAGE_KINDS = {
  question: { outline: "card", body: "warning.light", mark: "warning.dark", marks: questionMarks },
  doc: { outline: "card", body: "common.white", mark: "primary.dark", marks: docMarks },
  ticket: {
    outline: "ticket",
    body: "secondary.light",
    mark: "secondary.dark",
    marks: ticketMarks
  },
  code: { outline: "card", body: "grey.900", mark: "success.light", marks: codeMarks },
  diff: { outline: "card", body: "common.white", mark: "success.dark", marks: diffMarks },
  pr: { outline: "card", body: "common.white", mark: "primary.dark", marks: prMarks }
};

// src/components/motion/outcome-package/outcome-package.styles.ts
var outcomePackageRootSx = {
  display: "block",
  flexShrink: 0,
  overflow: "visible",
  pointerEvents: "none"
};

// src/components/motion/outcome-package/outcome-package.utils.ts
var clamp3 = (value, min, max) => Math.min(max, Math.max(min, value));
function roundedRectPath(width, height, radius) {
  const r2 = clamp3(radius, 0, Math.min(width, height) / 2);
  if (r2 === 0) return `M0 0H${width}V${height}H0Z`;
  return [
    `M${r2} 0H${width - r2}`,
    `A${r2} ${r2} 0 0 1 ${width} ${r2}V${height - r2}`,
    `A${r2} ${r2} 0 0 1 ${width - r2} ${height}H${r2}`,
    `A${r2} ${r2} 0 0 1 0 ${height - r2}V${r2}`,
    `A${r2} ${r2} 0 0 1 ${r2} 0Z`
  ].join("");
}
function ticketPath(width, height, radius, notch) {
  const n = clamp3(notch, 0, height / 2);
  const r2 = clamp3(radius, 0, Math.min(width / 2, height / 2 - n));
  const mid = height / 2;
  return [
    `M${r2} 0H${width - r2}`,
    `A${r2} ${r2} 0 0 1 ${width} ${r2}V${mid - n}`,
    `A${n} ${n} 0 0 0 ${width} ${mid + n}V${height - r2}`,
    `A${r2} ${r2} 0 0 1 ${width - r2} ${height}H${r2}`,
    `A${r2} ${r2} 0 0 1 0 ${height - r2}V${mid + n}`,
    `A${n} ${n} 0 0 0 0 ${mid - n}V${r2}`,
    `A${r2} ${r2} 0 0 1 ${r2} 0Z`
  ].join("");
}
var outcomePackageHeight = (width) => Math.round(width * OUTCOME_PACKAGE_HEIGHT / OUTCOME_PACKAGE_WIDTH * 100) / 100;
function drawOutcomePackage(kind, options = {}) {
  const spec = OUTCOME_PACKAGE_KINDS[kind];
  const radius = options.cornerRadius ?? OUTCOME_PACKAGE_CORNER_RADIUS;
  return {
    body: spec.outline === "ticket" ? ticketPath(
      OUTCOME_PACKAGE_WIDTH,
      OUTCOME_PACKAGE_HEIGHT,
      radius,
      OUTCOME_PACKAGE_NOTCH_RADIUS
    ) : roundedRectPath(OUTCOME_PACKAGE_WIDTH, OUTCOME_PACKAGE_HEIGHT, radius),
    marks: spec.marks(options.markColor ?? spec.mark)
  };
}

// src/components/motion/outcome-package/outcome-package.tsx
var import_jsx_runtime62 = require("react/jsx-runtime");
var OutcomePackageRoot = (0, import_styles13.styled)(OUTCOME_PACKAGE_ROOT_COMPONENT)({});
var OutcomePackage = import_react59.default.forwardRef(
  function OutcomePackage2({
    kind,
    size = OUTCOME_PACKAGE_SIZE,
    color,
    gradientTo,
    markColor,
    borderColor,
    borderWidth = 0,
    cornerRadius,
    opacity = 1,
    title,
    icon,
    sx,
    ...other
  }, ref) {
    const gradientId = (0, import_react59.useId)();
    const colorOf = usePaletteColor();
    const spec = OUTCOME_PACKAGE_KINDS[kind];
    const { body, marks } = drawOutcomePackage(kind, { cornerRadius, markColor });
    const bodyFill = colorOf(color ?? spec.body);
    return /* @__PURE__ */ (0, import_jsx_runtime62.jsxs)(
      OutcomePackageRoot,
      {
        ref,
        viewBox: `0 0 ${OUTCOME_PACKAGE_WIDTH} ${OUTCOME_PACKAGE_HEIGHT}`,
        width: size,
        height: outcomePackageHeight(size),
        opacity,
        "data-kind": kind,
        role: title ? "img" : void 0,
        "aria-label": title,
        "aria-hidden": title ? void 0 : true,
        focusable: "false",
        ...other,
        sx: [outcomePackageRootSx, ...Array.isArray(sx) ? sx : [sx]],
        children: [
          gradientTo && /* @__PURE__ */ (0, import_jsx_runtime62.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime62.jsxs)("linearGradient", { id: gradientId, x1: "0", y1: "0", x2: "0", y2: "1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime62.jsx)("stop", { offset: "0", stopColor: bodyFill }),
            /* @__PURE__ */ (0, import_jsx_runtime62.jsx)("stop", { offset: "1", stopColor: colorOf(gradientTo) })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime62.jsx)(
            "path",
            {
              d: body,
              fill: gradientTo ? `url(#${gradientId})` : bodyFill,
              stroke: borderWidth > 0 && borderColor ? colorOf(borderColor) : "none",
              strokeWidth: borderWidth > 0 && borderColor ? borderWidth : void 0,
              strokeLinejoin: OUTCOME_PACKAGE_STROKE_LINEJOIN
            }
          ),
          icon ? (
            // the skill's own icon, centred on the body, in the mark colour, in place of the kind's marks
            /* @__PURE__ */ (0, import_jsx_runtime62.jsx)(
              import_react60.Icon,
              {
                icon,
                x: (OUTCOME_PACKAGE_WIDTH - OUTCOME_PACKAGE_ICON_SIZE) / 2,
                y: (OUTCOME_PACKAGE_HEIGHT - OUTCOME_PACKAGE_ICON_SIZE) / 2,
                width: OUTCOME_PACKAGE_ICON_SIZE,
                height: OUTCOME_PACKAGE_ICON_SIZE,
                color: colorOf(markColor ?? spec.mark),
                "aria-hidden": true,
                "data-outcome-package-icon": true
              }
            )
          ) : marks.map((shape) => /* @__PURE__ */ (0, import_jsx_runtime62.jsx)(
            "path",
            {
              d: shape.d,
              fill: shape.fill ? colorOf(shape.fill) : "none",
              stroke: shape.stroke ? colorOf(shape.stroke) : "none",
              strokeWidth: shape.stroke ? shape.strokeWidth ?? OUTCOME_PACKAGE_MARK_WIDTH : void 0,
              strokeLinecap: OUTCOME_PACKAGE_MARK_STROKE_LINECAP,
              strokeLinejoin: OUTCOME_PACKAGE_STROKE_LINEJOIN
            },
            shape.d
          ))
        ]
      }
    );
  }
);

// src/components/section/feature-flow/panels/engine-room/decoration/engine-room-decoration.tsx
var import_react61 = __toESM(require("react"), 1);
var import_Box42 = __toESM(require("@mui/material/Box"), 1);

// src/components/section/feature-flow/panels/engine-room/decoration/engine-room-decoration.styles.ts
var featureFlowEngineRoomDecorationSx = {
  position: "absolute",
  zIndex: 0,
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  overflow: "hidden",
  pointerEvents: "none",
  "& > *": {
    position: "absolute",
    inset: 0,
    "& > svg, & > img": { display: "block", width: "100%", height: "100%" },
    // a picture is anchored to the bottom of the card and cropped at the top, never squeezed
    "& > img": { objectFit: "cover", objectPosition: "center bottom" }
  }
};
var featureFlowEngineRoomDecorationBaseSx = {
  filter: "blur(calc(var(--er-blur) * 1cqw))",
  opacity: "var(--er-rest)"
};
var spotlightMask = "radial-gradient(circle var(--er-r) at var(--er-x) var(--er-y), currentColor 0%, color-mix(in srgb, currentColor 60%, transparent) 45%, transparent 100%)";
var featureFlowEngineRoomDecorationSpotSx = {
  opacity: "var(--er-spot)",
  maskImage: spotlightMask,
  WebkitMaskImage: spotlightMask
};

// src/components/section/feature-flow/panels/engine-room/feature-flow-engine-room-panel.const.ts
var ENGINE_ROOM_DEFAULT_TUNING = Object.freeze({
  runSpeed: 70,
  glideTau: 0.13,
  spinUpTau: 0.3,
  spinDownTau: 0.55,
  coastTau: 0.5,
  engageAt: 0.98,
  alignBy: 0.5,
  graceMs: 140,
  stageFadeMs: 320
});
var ENGINE_ROOM_DEFAULT_TRIGGERS = ["click"];
var ENGINE_ROOM_MAX_FRAME_SECONDS = 0.05;
var ENGINE_ROOM_REST_OMEGA = 1e-4;
var ENGINE_ROOM_GLIDE_LANDING = 2e-3;
var ENGINE_ROOM_PACKAGE_SPACING = 4.2;
var ENGINE_ROOM_PACKAGE_ENTRY_GAP = 12;
var ENGINE_ROOM_PACKAGE_SPACING_WIDTHS = 2.5;
var ENGINE_ROOM_PACKAGE_EXIT_GAP = 24;
var ENGINE_ROOM_PACKAGE_LIFT = 2;
var ENGINE_ROOM_LANE_MARGIN = 12;
var ENGINE_ROOM_LANE_SHARE = 0.47;
var ENGINE_ROOM_INSIDE_HOLE = 0.8;
var ENGINE_ROOM_INSIDE_MIN_CHARS = 6;
var ENGINE_ROOM_INSIDE_INSET = 8;
var ENGINE_ROOM_SANS_EM = 0.52;
var ENGINE_ROOM_MONO_EM = 0.62;
var ENGINE_ROOM_INSIDE_BLURB = { size: 16, lead: 21, y: -2, maxLines: 6 };
var ENGINE_ROOM_INSIDE_TITLE = {
  titleSize: 20,
  titleLead: 24,
  titleY: -82,
  flowSize: 11,
  flowGap: 26,
  nameSize: 17,
  nameLead: 20,
  nameGap: 30,
  blurbGap: 24
};
var ENGINE_ROOM_IDLE_LABEL = {
  titleSize: 34,
  titleLead: 38,
  flowSize: 13,
  flowGap: 30
};
var ENGINE_ROOM_CAP_HEIGHT = 0.72;
var ENGINE_ROOM_READABLE_TEXT = {
  // the flow's title and the active skill's slash name in the flow cog
  title: "subtitle1",
  name: "subtitle1",
  // the blurb in the flow cog; where it would be smaller, the tagline is written below the scene
  blurb: "body2",
  // the word FLOW, the cogs' numbers and the name under a cog
  word: "caption",
  number: "caption",
  label: "caption"
};
var ENGINE_ROOM_READABLE_OUTCOME = "caption";
var ENGINE_ROOM_NUMBER_HOLE_FILL = 0.75;
var ENGINE_ROOM_OUTCOME_FIT = { charWidth: 0.5, lineHeight: 1.5, padY: 8 };
var ENGINE_ROOM_LABEL_MAX_LINES = 2;
var ENGINE_ROOM_FLOW_WORD = "FLOW";
var ENGINE_ROOM_NAME_MARK = "\u203A";
var ENGINE_ROOM_DEFAULT_COLOR = "primary";
var ENGINE_ROOM_BACKDROP_GRADIENT = {
  fadeAngle: 180,
  customAngle: 135
};
var ENGINE_ROOM_NO_COLOR = "transparent";
var ENGINE_ROOM_DEFAULT_DECORATION_FADE = {
  blur: 14,
  rest: 0.1,
  spot: 0.5,
  radius: 120
};
var ENGINE_ROOM_BACKDROP_SHADES = { from: "main", to: "dark" };
var ENGINE_ROOM_BACKDROP_TINT = { from: 0.08, to: 0.28 };
var ENGINE_ROOM_BACKDROP_FALLBACK_SHADES = [
  "light",
  "main",
  "dark"
];
var ENGINE_ROOM_COG_CANDIDATES = ["common.white", "common.black"];
var ENGINE_ROOM_ACTIVE_COG_CANDIDATES = [
  "warning.light",
  "common.white",
  "common.black"
];
var ENGINE_ROOM_REST_COG_OPACITY = 1 - INTERACTIVE_STATE_DIMMED_VEIL;
var ENGINE_ROOM_REST_COG_SCALE = 0.9;
var ENGINE_ROOM_COG_MIN_CONTRAST = 3;
var ENGINE_ROOM_COG_VAR = "--engine-room-cog";
var ENGINE_ROOM_ACTIVE_COG_VAR = "--engine-room-active-cog";
var ENGINE_ROOM_TEXT_CANDIDATES = [
  "common.white",
  "common.black"
];
var ENGINE_ROOM_TEXT_MIN_CONTRAST = 4.5;
var ENGINE_ROOM_SCRIM = { step: 0.05, max: 0.6 };
var ENGINE_ROOM_SCRIM_GRADIENT = { angle: 180, base: 0.1, rise: 0.2 };
var ENGINE_ROOM_SCRIM_CANDIDATES = [
  "common.black",
  "common.white"
];
var ENGINE_ROOM_DIM_TEXT_OPACITY = 1;
var ENGINE_ROOM_DARK_ACCENT_SHADE = "light";
var ENGINE_ROOM_FOCUS_COLOR = "primary.main";
var ENGINE_ROOM_VEIL_CANDIDATES = [
  "common.black",
  "common.white"
];
var ENGINE_ROOM_TEXT_VAR = "--engine-room-text";
var ENGINE_ROOM_ACCENT_VAR = "--engine-room-accent";
var ENGINE_ROOM_BORDER_VAR = "--engine-room-border";
var ENGINE_ROOM_FOCUS_VAR = "--engine-room-focus";
var ENGINE_ROOM_VEIL_VAR = "--engine-room-veil";
var ENGINE_ROOM_SCRIM_VAR = "--engine-room-scrim";
var ENGINE_ROOM_COG_LABEL = {
  size: 24,
  gap: 10,
  padX: 12,
  padY: 7,
  charWidth: 0.6,
  veilOpacity: 0.85,
  // its ends are rounded: the corner radius as a share of its height
  cornerShare: 0.5
};
var ENGINE_ROOM_COG_LABEL_TEXT_PROPS = {
  textAnchor: "middle",
  dominantBaseline: "central"
};
var ENGINE_ROOM_PILL_OPACITY = 0.16;
var ENGINE_ROOM_ADORNMENT_HOVER_TINT = 0.16;
var ENGINE_ROOM_IDLE_CAPTION = "Click or tap a skill cog, or Tab to the skills";
var ENGINE_ROOM_SKILLS_LABEL_PREFIX = "Skills in";
var ENGINE_ROOM_SKILLS_LABEL_ORDERED_SUFFIX = ", in suggested order";
var ENGINE_ROOM_SKILLS_HINT = "Press Enter or Space to select a skill. Its details follow the list.";
var ENGINE_ROOM_SELECTED_SUFFIX = "selected.";
var ENGINE_ROOM_PRODUCES_PREFIX = "Produces:";
var ENGINE_ROOM_OPEN_LINK_PREFIX = "Open";
var ENGINE_ROOM_MONO_FONT = "ui-monospace, Menlo, monospace";
var ENGINE_ROOM_FLOW_LETTER_SPACING = ".16em";
var ENGINE_ROOM_SCENE_HEADROOM = 216;
var ENGINE_ROOM_SCENE_WIDTH = 1e3;
var ENGINE_ROOM_SCENE_HEIGHT = 1e3;
var ENGINE_ROOM_DEFAULT_FLOW_RADIUS = 296;
var ENGINE_ROOM_REFERENCE_FLOW_RADIUS = 182;
var ENGINE_ROOM_MAX_COGS = maxSkillCogs();
var ENGINE_ROOM_OUTCOME_TOP = 0.06;
var ENGINE_ROOM_OUTCOME_PLACEMENT = "center";
var ENGINE_ROOM_OUTCOME_CENTER_GAP = 4;
var ENGINE_ROOM_OUTCOME_MAX_WIDTH = 0.8;
var ENGINE_ROOM_OUTCOME_MIN_HEIGHT = 40;
var ENGINE_ROOM_CAPTION_MIN_HEIGHT = 84;
var ENGINE_ROOM_CAPTION_LINES = 2;
var ENGINE_ROOM_DEFAULT_GEOMETRY = Object.freeze({
  sceneWidth: ENGINE_ROOM_SCENE_WIDTH,
  headroom: ENGINE_ROOM_SCENE_HEADROOM,
  flowHole: ENGINE_ROOM_INSIDE_HOLE,
  holeInset: ENGINE_ROOM_INSIDE_INSET,
  packageSpacing: ENGINE_ROOM_PACKAGE_SPACING,
  packageSpacingWidths: ENGINE_ROOM_PACKAGE_SPACING_WIDTHS,
  packageEntryGap: ENGINE_ROOM_PACKAGE_ENTRY_GAP,
  packageExitGap: ENGINE_ROOM_PACKAGE_EXIT_GAP,
  packageLift: ENGINE_ROOM_PACKAGE_LIFT,
  laneMargin: ENGINE_ROOM_LANE_MARGIN,
  laneShare: ENGINE_ROOM_LANE_SHARE,
  veilOpacity: ENGINE_ROOM_PILL_OPACITY,
  labelVeilOpacity: ENGINE_ROOM_COG_LABEL.veilOpacity,
  labelGap: ENGINE_ROOM_COG_LABEL.gap,
  labelPadX: ENGINE_ROOM_COG_LABEL.padX,
  labelPadY: ENGINE_ROOM_COG_LABEL.padY,
  numberHoleFill: ENGINE_ROOM_NUMBER_HOLE_FILL,
  outcomeTop: ENGINE_ROOM_OUTCOME_TOP,
  outcomeMaxWidth: ENGINE_ROOM_OUTCOME_MAX_WIDTH,
  outcomeMinHeight: ENGINE_ROOM_OUTCOME_MIN_HEIGHT,
  captionMinHeight: ENGINE_ROOM_CAPTION_MIN_HEIGHT
});
var ENGINE_ROOM_DEFAULT_HOLE = Object.freeze({
  share: ENGINE_ROOM_INSIDE_HOLE,
  inset: ENGINE_ROOM_INSIDE_INSET
});
var ENGINE_ROOM_DEFAULT_TEXT = Object.freeze({
  title: ENGINE_ROOM_IDLE_LABEL.titleSize,
  runningTitle: ENGINE_ROOM_INSIDE_TITLE.titleSize,
  word: ENGINE_ROOM_IDLE_LABEL.flowSize,
  runningWord: ENGINE_ROOM_INSIDE_TITLE.flowSize,
  name: ENGINE_ROOM_INSIDE_TITLE.nameSize,
  blurb: ENGINE_ROOM_INSIDE_BLURB.size,
  cogLabel: ENGINE_ROOM_COG_LABEL.size,
  numberScale: 1,
  outcomeScale: 1
});
var ENGINE_ROOM_GEOMETRY_RANGE = Object.freeze({
  flowHole: [0.1, 0.9],
  holeInset: [0, ENGINE_ROOM_REFERENCE_FLOW_RADIUS * ENGINE_ROOM_INSIDE_HOLE / 2],
  packageSpacing: [1, Infinity],
  packageSpacingWidths: [1, Infinity],
  packageEntryGap: [0, Infinity],
  packageExitGap: [0, Infinity],
  packageLift: [0, Infinity],
  laneMargin: [0, Infinity],
  laneShare: [0, 0.5],
  veilOpacity: [0, 1],
  labelVeilOpacity: [0, 1],
  labelGap: [0, Infinity],
  labelPadX: [0, Infinity],
  labelPadY: [0, Infinity],
  numberHoleFill: [0.1, 1],
  outcomeTop: [0, 0.5],
  outcomeMaxWidth: [0.1, 1],
  outcomeMinHeight: [0, Infinity],
  captionMinHeight: [0, Infinity]
});
var ENGINE_ROOM_TEXT_MIN = { size: 1, scale: 0.1 };
var ENGINE_ROOM_INLINE_TEXT_COMPONENT = "span";
var ENGINE_ROOM_PARAGRAPH_COMPONENT = "p";
var ENGINE_ROOM_OUTCOME_VARIANT = "body1";
var ENGINE_ROOM_CAPTION_NAME_VARIANT = "subtitle1";
var ENGINE_ROOM_CAPTION_BLURB_VARIANT = "body2";
var ENGINE_ROOM_IDLE_CAPTION_VARIANT = "caption";
var ENGINE_ROOM_TITLE_VARIANT = "h4";
var ENGINE_ROOM_DESCRIPTION_VARIANT = "body2";
var ENGINE_ROOM_HINT_VARIANT = "caption";
var ENGINE_ROOM_ORDERED_LIST_COMPONENT = "ol";
var ENGINE_ROOM_UNORDERED_LIST_COMPONENT = "ul";
var ENGINE_ROOM_SKILL_ITEM_COMPONENT = "li";
var ENGINE_ROOM_SKILL_BUTTON_COMPONENT = "button";
var ENGINE_ROOM_SKILL_BUTTON_TYPE = "button";
var ENGINE_ROOM_LANE_PROPS = {
  stroke: "currentColor",
  strokeOpacity: 0,
  strokeLinecap: "round",
  pointerEvents: "stroke",
  cursor: "pointer"
};
var ENGINE_ROOM_FLOW_TEXT_ANCHOR = "middle";

// src/components/section/feature-flow/panels/engine-room/feature-flow-engine-room-panel.text.ts
function wrapText(text2, maxFor, lines) {
  const out = [];
  let current = "";
  text2.split(" ").forEach((word) => {
    const joined = `${current} ${word}`.trim();
    if (joined.length > maxFor(out.length)) {
      out.push(current);
      current = word;
    } else {
      current = joined;
    }
  });
  out.push(current);
  if (out.length > lines) {
    out.length = lines;
    out[lines - 1] = `${out[lines - 1].replace(/\s*\S*$/, "")}\u2026`;
  }
  return out;
}
function insideText(blurb, flowRadius, firstY = ENGINE_ROOM_INSIDE_BLURB.y, minSize = 0, {
  size: blurbSize = ENGINE_ROOM_INSIDE_BLURB.size,
  hole = ENGINE_ROOM_DEFAULT_HOLE
} = {}) {
  const scale2 = flowRadius / ENGINE_ROOM_REFERENCE_FLOW_RADIUS;
  const designSize = blurbSize * scale2;
  const size = Math.max(designSize, minSize);
  const lead = ENGINE_ROOM_INSIDE_BLURB.lead * scale2 * (size / (ENGINE_ROOM_INSIDE_BLURB.size * scale2));
  const y = firstY * scale2;
  const cap = Math.max(1, Math.round(ENGINE_ROOM_INSIDE_BLURB.maxLines * scale2));
  const holeRadius = flowRadius * hole.share;
  const inner = holeRadius - hole.inset * scale2;
  const room = (line) => {
    const dy = Math.max(Math.abs(y + line * lead - size), Math.abs(y + line * lead + 4 * scale2));
    return 2 * Math.sqrt(Math.max(0, inner * inner - dy * dy));
  };
  let maxLines = 0;
  while (maxLines < cap && room(maxLines) >= size * ENGINE_ROOM_SANS_EM * ENGINE_ROOM_INSIDE_MIN_CHARS) {
    maxLines += 1;
  }
  maxLines = Math.max(1, maxLines);
  return {
    size,
    lead,
    y,
    holeRadius,
    room,
    lines: wrapText(
      blurb,
      (line) => Math.floor(room(line) / (size * ENGINE_ROOM_SANS_EM)),
      maxLines
    )
  };
}
function holeRoom(y, size, flowRadius, hole = ENGINE_ROOM_DEFAULT_HOLE) {
  const scale2 = flowRadius / ENGINE_ROOM_REFERENCE_FLOW_RADIUS;
  const inner = flowRadius * hole.share - hole.inset * scale2;
  const dy = Math.max(Math.abs(y - size), Math.abs(y));
  return 2 * Math.sqrt(Math.max(0, inner * inner - dy * dy));
}
function wrapAtHyphens(text2, maxFor, lines) {
  const parts = text2.match(/[^-]+-?|-/g) ?? [text2];
  const out = [];
  let current = "";
  parts.forEach((part) => {
    if (current !== "" && (current + part).length > maxFor(out.length)) {
      out.push(current);
      current = part;
    } else {
      current += part;
    }
  });
  out.push(current);
  if (out.length > lines) {
    const kept = out.slice(0, lines);
    kept[lines - 1] = `${kept[lines - 1].replace(/-?$/, "")}\u2026`;
    return kept;
  }
  return out;
}
var charsAt = (y, size, em, hole) => Math.floor(holeRoom(y, size, ENGINE_ROOM_REFERENCE_FLOW_RADIUS, hole) / (size * em));
function labelLayout({
  title,
  name,
  flowWord = false,
  minSize = {},
  sizes = {},
  hole = ENGINE_ROOM_DEFAULT_HOLE
}) {
  const grow = (design, asked = design, min = 0) => Math.max(asked, min) / design;
  const chars = (y, size, em) => charsAt(y, size, em, hole);
  if (name === void 0) {
    const idle = ENGINE_ROOM_IDLE_LABEL;
    const t2 = grow(idle.titleSize, sizes.title, minSize.title);
    const w2 = grow(idle.flowSize, sizes.word, minSize.word);
    const titleSize2 = idle.titleSize * t2;
    const titleLead2 = idle.titleLead * t2;
    const flowSize2 = idle.flowSize * w2;
    const flowGap2 = idle.flowGap * Math.max(t2, w2);
    const wordGap = flowWord ? flowGap2 : 0;
    const firstY = (count) => (ENGINE_ROOM_CAP_HEIGHT * titleSize2 - (count - 1) * titleLead2 - wordGap) / 2;
    const one = firstY(1);
    const lines = title.length <= chars(one, titleSize2, ENGINE_ROOM_SANS_EM) ? [title] : wrapText(
      title,
      (line) => chars(firstY(2) + line * titleLead2, titleSize2, ENGINE_ROOM_SANS_EM),
      ENGINE_ROOM_LABEL_MAX_LINES
    );
    const y = firstY(lines.length);
    const last2 = y + (lines.length - 1) * titleLead2;
    return {
      title: { lines, y, size: titleSize2, lead: titleLead2 },
      word: flowWord ? { y: last2 + flowGap2, size: flowSize2 } : void 0
    };
  }
  const inside = ENGINE_ROOM_INSIDE_TITLE;
  const t = grow(inside.titleSize, sizes.runningTitle, minSize.title);
  const w = grow(inside.flowSize, sizes.runningWord, minSize.word);
  const n = grow(inside.nameSize, sizes.name, minSize.name);
  const titleSize = inside.titleSize * t;
  const titleLead = inside.titleLead * t;
  const titleY = inside.titleY + (titleSize - inside.titleSize) * ENGINE_ROOM_CAP_HEIGHT;
  const flowSize = inside.flowSize * w;
  const flowGap = inside.flowGap * Math.max(t, w);
  const nameSize = inside.nameSize * n;
  const nameLead = inside.nameLead * n;
  const nameGap = inside.nameGap * n;
  const blurbGap = inside.blurbGap * n;
  const titleLines = wrapText(
    title,
    (line) => chars(titleY + line * titleLead, titleSize, ENGINE_ROOM_SANS_EM),
    ENGINE_ROOM_LABEL_MAX_LINES
  );
  let last = titleY + (titleLines.length - 1) * titleLead;
  const word = flowWord ? { y: last + flowGap, size: flowSize } : void 0;
  if (word) last = word.y;
  const nameY = last + nameGap;
  const nameLines = name.length <= chars(nameY, nameSize, ENGINE_ROOM_MONO_EM) ? [name] : wrapAtHyphens(
    name,
    (line) => chars(nameY + line * nameLead, nameSize, ENGINE_ROOM_MONO_EM),
    ENGINE_ROOM_LABEL_MAX_LINES
  );
  return {
    title: { lines: titleLines, y: titleY, size: titleSize, lead: titleLead },
    word,
    name: { lines: nameLines, y: nameY, size: nameSize, lead: nameLead },
    blurbY: nameY + (nameLines.length - 1) * nameLead + blurbGap
  };
}

// src/components/section/feature-flow/panels/engine-room/feature-flow-engine-room-panel.utils.ts
function resolveNumbers(defaults, overrides = {}) {
  const resolved2 = { ...defaults };
  Object.keys(resolved2).forEach((key) => {
    const value = overrides[key];
    if (typeof value === "number" && Number.isFinite(value)) resolved2[key] = value;
  });
  return resolved2;
}
var resolveTuning = (tuning = {}) => resolveNumbers(ENGINE_ROOM_DEFAULT_TUNING, tuning);
function resolveGeometry(geometry = {}) {
  const resolved2 = resolveNumbers(ENGINE_ROOM_DEFAULT_GEOMETRY, geometry);
  Object.keys(ENGINE_ROOM_GEOMETRY_RANGE).forEach((key) => {
    const [least, most] = ENGINE_ROOM_GEOMETRY_RANGE[key] ?? [-Infinity, Infinity];
    resolved2[key] = Math.min(most, Math.max(least, resolved2[key]));
  });
  resolved2.holeInset = Math.min(
    resolved2.holeInset,
    ENGINE_ROOM_REFERENCE_FLOW_RADIUS * resolved2.flowHole / 2
  );
  return resolved2;
}
var holeOf = (geometry) => ({
  share: geometry.flowHole,
  inset: geometry.holeInset
});
function largestInsideSize(hole, em) {
  const inner = ENGINE_ROOM_REFERENCE_FLOW_RADIUS * hole.share - hole.inset;
  return Math.max(ENGINE_ROOM_TEXT_MIN.size, 2 * inner / (em * ENGINE_ROOM_INSIDE_MIN_CHARS));
}
function resolveTextSizes(text2 = {}, hole = ENGINE_ROOM_DEFAULT_HOLE) {
  const resolved2 = resolveNumbers(ENGINE_ROOM_DEFAULT_TEXT, text2);
  const sans = largestInsideSize(hole, ENGINE_ROOM_SANS_EM);
  const mono = largestInsideSize(hole, ENGINE_ROOM_MONO_EM);
  const size = (value, most = Infinity) => Math.min(most, Math.max(ENGINE_ROOM_TEXT_MIN.size, value));
  return {
    title: size(resolved2.title, sans),
    runningTitle: size(resolved2.runningTitle, sans),
    word: size(resolved2.word, mono),
    runningWord: size(resolved2.runningWord, mono),
    name: size(resolved2.name, mono),
    blurb: size(resolved2.blurb, sans),
    cogLabel: size(resolved2.cogLabel),
    numberScale: Math.max(ENGINE_ROOM_TEXT_MIN.scale, resolved2.numberScale),
    outcomeScale: Math.max(ENGINE_ROOM_TEXT_MIN.scale, resolved2.outcomeScale)
  };
}
function clampSceneRoom({
  sceneWidth,
  headroom,
  packageLift
}, { count, sceneHeight }) {
  const ring = cogRingViewBox(layoutCogRing({ count, flowTeeth: GEAR_MIN_TEETH }));
  const ringBelowBelt = ring.height - (ring.beltTop - ring.top);
  const least = outcomePackageHeight(OUTCOME_PACKAGE_SIZE) + packageLift;
  const most = sceneHeight - ringBelowBelt;
  return {
    sceneWidth: Math.max(sceneWidth, ring.width),
    headroom: Math.max(least, Math.min(headroom, most))
  };
}
var packageKindAt = (index) => OUTCOME_PACKAGE_KIND_ORDER[index % OUTCOME_PACKAGE_KIND_ORDER.length];
function selectionAnnouncement(skill) {
  const selected = `${skill.slash} ${ENGINE_ROOM_SELECTED_SUFFIX}`;
  const outcome = skill.outcome?.trim();
  if (!outcome) return selected;
  return `${selected} ${ENGINE_ROOM_PRODUCES_PREFIX} ${outcome}${/[.!?]$/.test(outcome) ? "" : "."}`;
}
function toEngineRoomSkills(cards = [], outcomes = {}) {
  return cards.map((card, index) => {
    const outcome = Object.hasOwn(outcomes, card.title) ? outcomes[card.title] : void 0;
    return {
      card,
      slash: toSlashCommand(card.title),
      blurb: stripInlineMarkdown(card.description),
      tagline: card.tagline,
      icon: card.icon,
      kind: outcome?.kind ?? packageKindAt(index),
      outcome: outcome?.text
    };
  });
}
function toEngineRoomScene(layout, options) {
  const geometry = options.geometry ?? ENGINE_ROOM_DEFAULT_GEOMETRY;
  return {
    flowTeeth: layout.flowTeeth,
    flowRadius: layout.flowRadius,
    skillTeeth: layout.teeth,
    pitch: options.pitch,
    angles: layout.cogs.map((cog) => cog.angle),
    beltWidth: options.beltWidth,
    packageWidth: options.packageWidth,
    // never closer than the belt's own spacing, nor than a few package widths, so bigger packages come fewer
    packageSpacing: Math.max(
      geometry.packageSpacing * options.pitch,
      options.packageWidth * geometry.packageSpacingWidths
    ),
    packageEntryGap: geometry.packageEntryGap,
    packageExitGap: geometry.packageExitGap,
    kindOf: options.kindOf
  };
}
var packageWidthFor = (pxPerUnit) => pxPerUnit ? OUTCOME_PACKAGE_SIZE / pxPerUnit : OUTCOME_PACKAGE_SIZE;
function laneRadius(layout, {
  laneMargin,
  laneShare
} = ENGINE_ROOM_DEFAULT_GEOMETRY) {
  const { cogs, flowRadius, skillRadius } = layout;
  const wide = skillRadius + laneMargin;
  const first = cogs[0];
  const second = cogs[1];
  if (!first || !second) return wide;
  const step = Math.abs(first.angle - second.angle) % GEAR_TAU;
  const chord = 2 * (flowRadius + skillRadius) * Math.sin(step / 2);
  return Math.min(wide, chord * laneShare);
}
function isKeyboardFocus(target) {
  try {
    return target.matches(":focus-visible");
  } catch {
    return true;
  }
}
var colorCandidates = (color) => typeof color === "string" ? [color] : color;
function engineRoomBackdropStops(palette, scheme, color, gradient) {
  const backgroundValue = resolvePaletteToken(palette, "background.default");
  if (backgroundValue === void 0) return [];
  const background2 = colorChannels(backgroundValue).rgb;
  const layer = (token, strength = 1) => {
    const value = resolvePaletteToken(palette, token);
    return value === void 0 ? [] : [compositeOver(value, background2, strength)];
  };
  if (gradient) return gradient.flatMap((shade) => layer(`${color}.${shade}`));
  if (scheme === "light") {
    return [ENGINE_ROOM_BACKDROP_SHADES.from, ENGINE_ROOM_BACKDROP_SHADES.to].flatMap(
      (shade) => layer(`${color}.${shade}`)
    );
  }
  return [ENGINE_ROOM_BACKDROP_TINT.from, ENGINE_ROOM_BACKDROP_TINT.to].flatMap(
    (strength) => layer(`${color}.main`, strength)
  );
}
function pickOnBackdrop(palette, candidates, backdrop, minimum, opacity = 1) {
  return pickContrasting(candidates, (token) => resolvePaletteToken(palette, token), backdrop, {
    minimum,
    opacity
  }) ?? candidates[0];
}
var pickCogColor = (palette, candidates, backdrop, opacity = 1) => pickOnBackdrop(palette, candidates, backdrop, ENGINE_ROOM_COG_MIN_CONTRAST, opacity);
function reaches(palette, token, backdrop, minimum, opacity = 1) {
  const value = token === void 0 ? void 0 : resolvePaletteToken(palette, token);
  return value !== void 0 && worstContrast(value, backdrop, opacity) >= minimum;
}
function scrimBackdrop(palette, backdrop, scrim, strength) {
  const value = resolvePaletteToken(palette, scrim);
  return strength > 0 && value !== void 0 ? backdrop.map((under) => compositeOver(value, under, strength)) : [...backdrop];
}
function scrimFor(palette, text2) {
  const value = resolvePaletteToken(palette, text2);
  const contrastWith = (candidate) => {
    const other = resolvePaletteToken(palette, candidate);
    return value === void 0 || other === void 0 ? 0 : worstContrast(other, [colorChannels(value).rgb]);
  };
  return [...ENGINE_ROOM_SCRIM_CANDIDATES].sort((a, b) => contrastWith(b) - contrastWith(a))[0] ?? ENGINE_ROOM_SCRIM_CANDIDATES[0] ?? ENGINE_ROOM_NO_COLOR;
}
function underScrim(palette, base, text2, decorationAlpha) {
  const value = resolvePaletteToken(palette, text2);
  if (!(decorationAlpha > 0) || value === void 0) return [...base];
  return [...base, ...base.map((under) => compositeOver(value, under, decorationAlpha))];
}
function engineRoomSchemeColors(palette, scheme, color, gradient, choices, decorationAlpha = 0, veilOpacity = ENGINE_ROOM_DEFAULT_GEOMETRY.veilOpacity) {
  const base = engineRoomBackdropStops(palette, scheme, color, gradient);
  const steps = Math.round(ENGINE_ROOM_SCRIM.max / ENGINE_ROOM_SCRIM.step);
  let found;
  for (const candidate of choices.text) {
    const scrimColor2 = scrimFor(palette, candidate);
    const under = underScrim(palette, base, candidate, decorationAlpha);
    for (let step = 0; step <= steps && !found; step += 1) {
      const strength = Math.round(step * ENGINE_ROOM_SCRIM.step * 100) / 100;
      const backdrop2 = scrimBackdrop(palette, under, scrimColor2, strength);
      if (reaches(palette, candidate, backdrop2, ENGINE_ROOM_TEXT_MIN_CONTRAST)) {
        found = { text: candidate, scrim: strength, scrimColor: scrimColor2, backdrop: backdrop2 };
      }
    }
    if (found) break;
  }
  const fallbackText = choices.text[0] ?? ENGINE_ROOM_TEXT_CANDIDATES[0] ?? ENGINE_ROOM_NO_COLOR;
  const fallbackScrim = scrimFor(palette, fallbackText);
  const { text: text2, scrim, scrimColor, backdrop } = found ?? {
    text: fallbackText,
    scrim: ENGINE_ROOM_SCRIM.max,
    scrimColor: fallbackScrim,
    backdrop: scrimBackdrop(
      palette,
      underScrim(palette, base, fallbackText, decorationAlpha),
      fallbackScrim,
      ENGINE_ROOM_SCRIM.max
    )
  };
  const accentCandidates = scheme === "dark" ? [`${color}.${ENGINE_ROOM_DARK_ACCENT_SHADE}`, ...choices.text] : choices.text;
  const textValue = text2 === void 0 ? void 0 : resolvePaletteToken(palette, text2);
  const veil2 = ENGINE_ROOM_VEIL_CANDIDATES.find((candidate) => {
    const value = resolvePaletteToken(palette, candidate);
    if (value === void 0 || textValue === void 0) return false;
    const veiled = backdrop.map((under) => compositeOver(value, under, veilOpacity));
    return worstContrast(textValue, veiled) >= ENGINE_ROOM_TEXT_MIN_CONTRAST;
  }) ?? ENGINE_ROOM_VEIL_CANDIDATES[0];
  return {
    scrim,
    scrimColor,
    text: text2,
    accent: pickOnBackdrop(palette, accentCandidates, backdrop, ENGINE_ROOM_TEXT_MIN_CONTRAST),
    border: pickCogColor(palette, choices.text, backdrop),
    // the theme's ring colour where it reaches 3:1 on the backdrop, else white or black, whichever does
    focus: reaches(palette, choices.focus, backdrop, ENGINE_ROOM_COG_MIN_CONTRAST) ? choices.focus : pickCogColor(palette, choices.text, backdrop) ?? choices.focus,
    veil: veil2,
    cog: pickCogColor(palette, choices.cog, backdrop, choices.restOpacity),
    activeCog: pickCogColor(palette, choices.activeCog, backdrop),
    backdrop
  };
}
function cogLabelPlacement(center, radius, text2, box, size = ENGINE_ROOM_COG_LABEL.size, {
  labelGap,
  labelPadX,
  labelPadY
} = ENGINE_ROOM_DEFAULT_GEOMETRY, designSize = ENGINE_ROOM_COG_LABEL.size) {
  const grown = size / designSize;
  const { charWidth } = ENGINE_ROOM_COG_LABEL;
  const gap = labelGap * grown;
  const padX = labelPadX * grown;
  const padY = labelPadY * grown;
  const width = text2.length * size * charWidth + 2 * padX;
  const height = size + 2 * padY;
  const below = center.y + radius + gap;
  const top = below + height > box.top + box.height ? center.y - radius - gap - height : below;
  const left = Math.min(Math.max(center.x - width / 2, box.left), box.left + box.width - width);
  return { x: left + width / 2, y: top + height / 2, rect: { x: left, y: top, width, height } };
}
function typographyPx(typography, variant) {
  const root = typography.htmlFontSize ?? 16;
  const size = typography[variant]?.fontSize;
  if (typeof size === "number") return size;
  if (typeof size !== "string") return 0;
  const value = Number.parseFloat(size);
  if (Number.isNaN(value)) return 0;
  return size.trim().endsWith("rem") ? value * root : value;
}
function readableMinimums(px, { pxPerUnit, textScale }) {
  if (!pxPerUnit || !(textScale > 0)) {
    return { title: 0, name: 0, blurb: 0, word: 0, number: 0, label: 0 };
  }
  const drawn = (value) => value / pxPerUnit;
  const reference = (value) => value / pxPerUnit / textScale;
  return {
    title: reference(px.title),
    name: reference(px.name),
    word: reference(px.word),
    blurb: drawn(px.blurb),
    number: drawn(px.number),
    label: drawn(px.label)
  };
}
function flowBlurb({
  blurb,
  flowRadius,
  y,
  minSize,
  size = ENGINE_ROOM_DEFAULT_TEXT.blurb,
  hole = ENGINE_ROOM_DEFAULT_HOLE
}) {
  const designSize = size * (flowRadius / ENGINE_ROOM_REFERENCE_FLOW_RADIUS);
  return minSize <= designSize ? insideText(blurb, flowRadius, y, 0, { size, hole }) : void 0;
}
function flowTagline({
  tagline,
  flowRadius,
  y,
  minSize,
  size = ENGINE_ROOM_DEFAULT_TEXT.blurb,
  hole = ENGINE_ROOM_DEFAULT_HOLE
}) {
  const words = tagline?.trim().split(/\s+/).join(" ");
  if (!words) return void 0;
  const text2 = insideText(words, flowRadius, y, minSize, { size, hole });
  const whole = text2.lines.join(" ") === words;
  const inHole = text2.lines.every(
    (line, n) => line.length > 0 && line.length * text2.size * ENGINE_ROOM_SANS_EM <= text2.room(n)
  );
  return whole && inHole ? text2 : void 0;
}
function numberSizeFor({
  design,
  min,
  holeRadius,
  digits,
  scale: scale2 = ENGINE_ROOM_DEFAULT_TEXT.numberScale,
  holeFill = ENGINE_ROOM_DEFAULT_GEOMETRY.numberHoleFill
}) {
  const room = 2 * holeRadius * holeFill;
  const fits = room / Math.max(ENGINE_ROOM_CAP_HEIGHT, Math.max(1, digits) * ENGINE_ROOM_MONO_EM);
  const asked = Math.min(design * scale2, Math.max(design, fits));
  return Math.min(Math.max(asked, min), Math.max(asked, fits));
}
function outcomeFitsScene({
  text: text2,
  fontSize,
  maxWidth,
  room
}) {
  const { charWidth, lineHeight, padY } = ENGINE_ROOM_OUTCOME_FIT;
  const lines = Math.max(
    1,
    Math.ceil(text2.length * fontSize * charWidth / Math.max(1, maxWidth))
  );
  return lines * fontSize * lineHeight + 2 * padY <= room;
}
function outcomeRoomPx({
  placement,
  headroom,
  belowHeight,
  pxPerUnit,
  stageHeight,
  outcomeTop
}) {
  const free = (headroom - belowHeight) * pxPerUnit;
  return placement === "center" ? free - 2 * ENGINE_ROOM_OUTCOME_CENTER_GAP : free - stageHeight * outcomeTop;
}
var outcomeCenterPx = ({
  headroom,
  belowHeight,
  pxPerUnit
}) => (headroom - belowHeight) / 2 * pxPerUnit;
function summaryNeedsPackageRoom(skills) {
  return skills.some((skill) => !skill.outcome);
}
function scrimGradientStrengths(needed) {
  const round = (value) => Math.round(value * 100) / 100;
  const top = round(Math.max(needed, ENGINE_ROOM_SCRIM_GRADIENT.base));
  return { top, bottom: round(Math.min(1, top + ENGINE_ROOM_SCRIM_GRADIENT.rise)) };
}

// src/components/section/feature-flow/panels/engine-room/decoration/engine-room-decoration.utils.ts
var resolveDecorationFade = (fade2 = {}) => resolveNumbers(ENGINE_ROOM_DEFAULT_DECORATION_FADE, fade2);
function spotlightOf(cogs, frame) {
  let weight = 0;
  let x = 0;
  let y = 0;
  cogs.forEach((cog, index) => {
    const progress = clamp01(frame?.cogs?.[index]?.progress ?? 0);
    if (progress === 0) return;
    const place = cogPlace(cog, progress);
    weight += progress;
    x += place.x * progress;
    y += place.y * progress;
  });
  if (weight === 0) return { x: 0, y: 0, strength: 0 };
  return { x: x / weight, y: y / weight, strength: clamp01(weight) };
}
function decorationVars({
  box,
  spotlight,
  fade: fade2,
  ringTop = 0
}) {
  const cqw = (units) => `${units / box.width * 100}cqw`;
  const y = cqw(spotlight.y - box.top);
  return {
    "--er-blur": String(fade2.blur / box.width * 100),
    "--er-rest": String(clamp01(fade2.rest)),
    "--er-spot": String(clamp01(fade2.spot) * spotlight.strength),
    "--er-x": cqw(spotlight.x - box.left),
    "--er-y": ringTop > 0 ? `calc(${y} + ${ringTop}px)` : y,
    "--er-r": cqw(fade2.radius)
  };
}

// src/components/section/feature-flow/panels/engine-room/decoration/engine-room-decoration.tsx
var import_jsx_runtime63 = require("react/jsx-runtime");
var EngineRoomDecoration = import_react61.default.forwardRef(
  function EngineRoomDecoration2({ art, ...rest }, ref) {
    return /* @__PURE__ */ (0, import_jsx_runtime63.jsxs)(
      import_Box42.default,
      {
        ref,
        "aria-hidden": true,
        "data-engine-room-decoration": true,
        sx: featureFlowEngineRoomDecorationSx,
        style: decorationVars(rest),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime63.jsx)(import_Box42.default, { sx: featureFlowEngineRoomDecorationBaseSx, children: art }),
          /* @__PURE__ */ (0, import_jsx_runtime63.jsx)(import_Box42.default, { sx: featureFlowEngineRoomDecorationSpotSx, children: art })
        ]
      }
    );
  }
);
EngineRoomDecoration.displayName = "EngineRoomDecoration";

// src/components/section/feature-flow/panels/engine-room/flow-text/engine-room-flow-text.tsx
var import_react62 = __toESM(require("react"), 1);

// src/components/section/feature-flow/panels/engine-room/flow-text/engine-room-flow-text.utils.ts
var flowSkillName = (slash) => `${ENGINE_ROOM_NAME_MARK} ${slash}`;

// src/components/section/feature-flow/panels/engine-room/flow-text/engine-room-flow-text.tsx
var import_jsx_runtime64 = (
  // a line's place in the title is its identity
  require("react/jsx-runtime")
);
var EngineRoomFlowText = import_react62.default.forwardRef(
  function EngineRoomFlowText2({ title, skill, colors, scale: scale2 = 1, flowWord = false, minSize, sizes, hole }, ref) {
    const running = skill !== void 0;
    const layout = labelLayout({
      title,
      name: skill ? flowSkillName(skill.slash) : void 0,
      flowWord,
      minSize,
      sizes,
      hole
    });
    const { name } = layout;
    return /* @__PURE__ */ (0, import_jsx_runtime64.jsxs)(
      "g",
      {
        ref,
        "aria-hidden": "true",
        textAnchor: ENGINE_ROOM_FLOW_TEXT_ANCHOR,
        fill: colors.text,
        "data-flow-text": true,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime64.jsx)(
            "text",
            {
              y: layout.title.y * scale2,
              fontSize: layout.title.size * scale2,
              fontWeight: running ? 600 : void 0,
              "data-flow-title": true,
              children: layout.title.lines.map((line, n) => /* @__PURE__ */ (0, import_jsx_runtime64.jsx)("tspan", { x: 0, dy: n === 0 ? 0 : layout.title.lead * scale2, children: line }, `${n}:${line}`))
            }
          ),
          layout.word && // the word FLOW, a little fainter than the title
          /* @__PURE__ */ (0, import_jsx_runtime64.jsx)(
            "text",
            {
              y: layout.word.y * scale2,
              fontSize: layout.word.size * scale2,
              letterSpacing: ENGINE_ROOM_FLOW_LETTER_SPACING,
              fontFamily: ENGINE_ROOM_MONO_FONT,
              fill: colors.dim,
              opacity: ENGINE_ROOM_DIM_TEXT_OPACITY,
              "data-flow-word": true,
              children: ENGINE_ROOM_FLOW_WORD
            }
          ),
          skill && name && /* @__PURE__ */ (0, import_jsx_runtime64.jsxs)(import_jsx_runtime64.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime64.jsx)(
              "text",
              {
                y: name.y * scale2,
                fontSize: name.size * scale2,
                fontWeight: 700,
                fontFamily: ENGINE_ROOM_MONO_FONT,
                fill: colors.accent,
                "data-flow-skill-name": true,
                children: name.lines.map((line, n) => /* @__PURE__ */ (0, import_jsx_runtime64.jsx)("tspan", { x: 0, dy: n === 0 ? 0 : name.lead * scale2, children: line }, `${n}:${line}`))
              }
            ),
            [
              ["blurb", skill.blurb],
              ["tagline", skill.tagline]
            ].map(
              ([kind, under]) => under ? /* @__PURE__ */ (0, import_jsx_runtime64.jsx)(
                "text",
                {
                  y: under.y,
                  fontSize: under.size,
                  ...{ [`data-flow-${kind}`]: true },
                  children: under.lines.map((line, n) => (
                    // a line's place is its identity: two lines may read the same
                    /* @__PURE__ */ (0, import_jsx_runtime64.jsx)("tspan", { x: 0, dy: n === 0 ? 0 : under.lead, children: line }, `${n}:${line}`)
                  ))
                },
                kind
              ) : null
            )
          ] })
        ]
      }
    );
  }
);
EngineRoomFlowText.displayName = "EngineRoomFlowText";

// src/components/section/feature-flow/panels/engine-room/gear-cluster/engine-room-gear-cluster.const.ts
var ENGINE_ROOM_GEAR_CLUSTER_WIDTH = 1e3;
var ENGINE_ROOM_GEAR_CLUSTER_HEIGHT = 640;
var ENGINE_ROOM_GEAR_CLUSTER_ASPECT = "xMidYMax slice";
var ENGINE_ROOM_GEAR_CLUSTER_COLOR = "common.white";
var ENGINE_ROOM_GEAR_CLUSTER_BLEED = 60;
var ENGINE_ROOM_GEAR_CLUSTER_SPIN_SPEED = 40;
var ENGINE_ROOM_GEAR_CLUSTER_TINY_MODULE = 4;
var ENGINE_ROOM_GEAR_CLUSTER_TINY_TEETH = [10, 9, 8, 7, 6];
var ENGINE_ROOM_GEAR_CLUSTER_BIG_TEETH = 30;
var ENGINE_ROOM_GEAR_CLUSTER_BIG_HOLE = 0.7;
var ENGINE_ROOM_GEAR_CLUSTER_MASS_SIZES = [
  44,
  36,
  30,
  26,
  22,
  20,
  18,
  16,
  14,
  14,
  12,
  12,
  10,
  10,
  10,
  9,
  9,
  8,
  8,
  8
];
var ENGINE_ROOM_GEAR_CLUSTER_MASS_ATTEMPTS = 24e3;
var ENGINE_ROOM_GEAR_CLUSTER_TINY_ATTEMPTS = 12e3;
var ENGINE_ROOM_GEAR_CLUSTER_MASS_SEED = 3;
var ENGINE_ROOM_GEAR_CLUSTER_TINY_SEED = 43;
var ENGINE_ROOM_GEAR_CLUSTER_ROOTS = [
  { cx: 470, cy: 560, teeth: 56, rotation: 0, hole: 0.7 },
  { cx: 930, cy: 500, teeth: 40, rotation: 0, hole: 0.7, direction: -1 },
  { cx: 40, cy: 470, teeth: 34, rotation: 0, hole: 0.7 }
];

// src/components/section/feature-flow/panels/engine-room/gear-cluster/engine-room-gear-cluster.utils.ts
var M = GEAR_DEFAULT_MODULE;
function random(seed) {
  let state = seed;
  return () => {
    state = state + 1831565813 | 0;
    let t = Math.imul(state ^ state >>> 15, 1 | state);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
var pick = (items, next) => items[Math.floor(next() * items.length)];
var holeFor = (teeth) => teeth >= ENGINE_ROOM_GEAR_CLUSTER_BIG_TEETH ? ENGINE_ROOM_GEAR_CLUSTER_BIG_HOLE : void 0;
var isClear = (gears, cx2, cy2, outer, gap, except) => gears.every(
  (gear) => gear === except || Math.hypot(gear.cx - cx2, gear.cy - cy2) >= outerRadius(gear.teeth, gear.module ?? M) + outer + gap
);
var meshedWith = (parent, teeth, angle) => {
  const distance2 = pitchRadius(parent.teeth, M) + pitchRadius(teeth, M);
  return {
    cx: parent.cx + distance2 * Math.cos(angle),
    cy: parent.cy + distance2 * Math.sin(angle),
    teeth,
    rotation: meshAngle(angle, parent.rotation / GEAR_DEGREES_PER_RADIAN, parent.teeth, teeth) * GEAR_DEGREES_PER_RADIAN,
    hole: holeFor(teeth),
    direction: parent.direction === -1 ? 1 : -1
  };
};
function mass(seed, roots) {
  const next = random(seed);
  const gears = [...roots];
  for (let attempt = 0; attempt < ENGINE_ROOM_GEAR_CLUSTER_MASS_ATTEMPTS; attempt += 1) {
    const parent = pick(gears, next);
    const child = meshedWith(
      parent,
      pick(ENGINE_ROOM_GEAR_CLUSTER_MASS_SIZES, next),
      next() * GEAR_TAU
    );
    const inside = child.cx > -ENGINE_ROOM_GEAR_CLUSTER_BLEED && child.cx < ENGINE_ROOM_GEAR_CLUSTER_WIDTH + ENGINE_ROOM_GEAR_CLUSTER_BLEED && child.cy > -ENGINE_ROOM_GEAR_CLUSTER_BLEED && child.cy < ENGINE_ROOM_GEAR_CLUSTER_HEIGHT + ENGINE_ROOM_GEAR_CLUSTER_BLEED;
    if (inside && isClear(gears, child.cx, child.cy, outerRadius(child.teeth, M), 2, parent)) {
      gears.push(child);
    }
  }
  return gears;
}
function withTiny(gears, seed) {
  const next = random(seed);
  const all = [...gears];
  for (let attempt = 0; attempt < ENGINE_ROOM_GEAR_CLUSTER_TINY_ATTEMPTS; attempt += 1) {
    const teeth = pick(ENGINE_ROOM_GEAR_CLUSTER_TINY_TEETH, next);
    const cx2 = -ENGINE_ROOM_GEAR_CLUSTER_BLEED + next() * (ENGINE_ROOM_GEAR_CLUSTER_WIDTH + 2 * ENGINE_ROOM_GEAR_CLUSTER_BLEED);
    const cy2 = -ENGINE_ROOM_GEAR_CLUSTER_BLEED + next() * (ENGINE_ROOM_GEAR_CLUSTER_HEIGHT + 2 * ENGINE_ROOM_GEAR_CLUSTER_BLEED);
    const rotation = next() * 360;
    const direction = next() < 0.5 ? 1 : -1;
    if (isClear(all, cx2, cy2, outerRadius(teeth, ENGINE_ROOM_GEAR_CLUSTER_TINY_MODULE), 3)) {
      all.push({
        cx: cx2,
        cy: cy2,
        teeth,
        rotation,
        module: ENGINE_ROOM_GEAR_CLUSTER_TINY_MODULE,
        direction
      });
    }
  }
  return all;
}
var buildEngineRoomGearCluster = () => withTiny(
  mass(ENGINE_ROOM_GEAR_CLUSTER_MASS_SEED, ENGINE_ROOM_GEAR_CLUSTER_ROOTS),
  ENGINE_ROOM_GEAR_CLUSTER_TINY_SEED
);
var cluster;
var engineRoomGearCluster = () => {
  cluster ?? (cluster = buildEngineRoomGearCluster());
  return cluster;
};
var gearSpeed = (gear, spin) => spin * ENGINE_ROOM_GEAR_CLUSTER_SPIN_SPEED / (gear.teeth * (gear.module ?? M) / M);

// src/components/section/feature-flow/panels/engine-room/gear-cluster/engine-room-gear-cluster.tsx
var import_jsx_runtime65 = require("react/jsx-runtime");
function EngineRoomGearCluster({
  spin = 1,
  color = ENGINE_ROOM_GEAR_CLUSTER_COLOR
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime65.jsx)(
    "svg",
    {
      "data-engine-room-gear-cluster": true,
      viewBox: `0 0 ${ENGINE_ROOM_GEAR_CLUSTER_WIDTH} ${ENGINE_ROOM_GEAR_CLUSTER_HEIGHT}`,
      preserveAspectRatio: ENGINE_ROOM_GEAR_CLUSTER_ASPECT,
      children: engineRoomGearCluster().map((gear) => /* @__PURE__ */ (0, import_jsx_runtime65.jsx)(
        CogShape,
        {
          cx: gear.cx,
          cy: gear.cy,
          teeth: gear.teeth,
          module: gear.module,
          rotation: gear.rotation,
          color,
          hole: gear.hole,
          spin: spin > 0 ? {
            speed: gearSpeed(gear, spin),
            direction: gear.direction === -1 ? "counterclockwise" : "clockwise"
          } : void 0
        },
        `${gear.cx}-${gear.cy}`
      ))
    }
  );
}
EngineRoomGearCluster.displayName = "EngineRoomGearCluster";

// src/components/section/feature-flow/panels/engine-room/feature-flow-engine-room-panel.styles.ts
var import_styles14 = require("@mui/material/styles");

// src/components/section/feature-flow/panels/engine-room/feature-flow-engine-room-panel.animations.ts
var import_react63 = require("@emotion/react");
var engineRoomStageFadeOut = import_react63.keyframes`
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
`;

// src/components/section/feature-flow/panels/engine-room/feature-flow-engine-room-panel.styles.ts
var featureFlowEngineRoomPanelRootSx = {
  position: { md: "sticky" },
  top: { md: FEATURE_FLOW_STAGE_PANEL_STICKY_TOP },
  width: "100%",
  display: "flex",
  flexDirection: "column",
  gap: 1.5
};
var featureFlowEngineRoomStageSx = ({
  color,
  gradient,
  choices,
  decorationAlpha,
  veilOpacity
}) => (theme) => {
  const palette = theme.vars?.palette ?? theme.palette;
  const token = (name) => name === void 0 ? void 0 : paletteColor(palette, name);
  const tint2 = (strength) => theme.vars ? channelAlpha(theme.vars.palette[color].mainChannel, strength) : (0, import_styles14.alpha)(theme.palette[color].main, strength);
  const fade2 = (from, to) => `linear-gradient(${ENGINE_ROOM_BACKDROP_GRADIENT.fadeAngle}deg, ${from} 0%, ${to} 100%)`;
  const scrimOf = (name, strength) => {
    if (strength <= 0) return ENGINE_ROOM_NO_COLOR;
    const value = token(name);
    return theme.vars ? `color-mix(in srgb, ${value} ${Math.round(strength * 100)}%, ${ENGINE_ROOM_NO_COLOR})` : (0, import_styles14.alpha)(value ?? "", strength);
  };
  const scrimGradient = (name, needed) => {
    const { top, bottom } = scrimGradientStrengths(needed);
    return `linear-gradient(${ENGINE_ROOM_SCRIM_GRADIENT.angle}deg, ${scrimOf(name, top)} 0%, ${scrimOf(name, bottom)} 100%)`;
  };
  const schemeVars = (scheme) => {
    const picked = engineRoomSchemeColors(
      theme.colorSchemes?.[scheme]?.palette ?? theme.palette,
      scheme,
      color,
      gradient,
      choices,
      decorationAlpha,
      veilOpacity
    );
    return {
      [ENGINE_ROOM_SCRIM_VAR]: scrimGradient(picked.scrimColor, picked.scrim),
      [ENGINE_ROOM_TEXT_VAR]: token(picked.text),
      [ENGINE_ROOM_ACCENT_VAR]: token(picked.accent),
      [ENGINE_ROOM_BORDER_VAR]: token(picked.border),
      [ENGINE_ROOM_FOCUS_VAR]: token(picked.focus),
      [ENGINE_ROOM_VEIL_VAR]: token(picked.veil),
      [ENGINE_ROOM_COG_VAR]: token(picked.cog),
      [ENGINE_ROOM_ACTIVE_COG_VAR]: token(picked.activeCog)
    };
  };
  const custom = gradient && shadeGradient(theme, color, {
    angle: ENGINE_ROOM_BACKDROP_GRADIENT.customAngle,
    shades: gradient
  });
  return {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    // a size container: the decoration's sizes are in `cqw`, a share of the card's width
    containerType: "inline-size",
    borderRadius: 3,
    color: `var(${ENGINE_ROOM_TEXT_VAR})`,
    ...schemeVars("light"),
    backgroundColor: palette.background.default,
    backgroundImage: custom ?? fade2(
      palette[color][ENGINE_ROOM_BACKDROP_SHADES.from],
      palette[color][ENGINE_ROOM_BACKDROP_SHADES.to]
    ),
    ...theme.applyStyles("dark", {
      ...schemeVars("dark"),
      ...custom ? {} : {
        backgroundImage: fade2(
          tint2(ENGINE_ROOM_BACKDROP_TINT.from),
          tint2(ENGINE_ROOM_BACKDROP_TINT.to)
        )
      }
    })
  };
};
var featureFlowEngineRoomScrimSx = {
  position: "absolute",
  inset: 0,
  pointerEvents: "none",
  backgroundImage: `var(${ENGINE_ROOM_SCRIM_VAR})`
};
var featureFlowEngineRoomStageFadeSx = (durationMs) => ({
  position: "absolute",
  inset: 0,
  pointerEvents: "none",
  background: "inherit",
  opacity: 0,
  animation: `${engineRoomStageFadeOut} ${durationMs}ms ease-out`
});
var featureFlowEngineRoomRingSx = {
  position: "relative",
  display: "block",
  width: "100%",
  height: "auto"
};
var veil = (opacity) => `color-mix(in srgb, var(${ENGINE_ROOM_VEIL_VAR}) ${opacity * 100}%, ${ENGINE_ROOM_NO_COLOR})`;
var featureFlowEngineRoomOutcomeSx = ({
  outcomeTop,
  outcomeMaxWidth,
  outcomeMinHeight
} = ENGINE_ROOM_DEFAULT_GEOMETRY, centerTop) => ({
  position: "absolute",
  // centred on `centerTop` px when it is given, else its share of the height down from the top
  ...centerTop === void 0 ? { top: `${outcomeTop * 100}%` } : { top: `${centerTop}px`, transform: "translateY(-50%)" },
  left: 0,
  right: 0,
  mx: "auto",
  width: "fit-content",
  maxWidth: `${outcomeMaxWidth * 100}%`,
  minHeight: outcomeMinHeight,
  display: "grid",
  placeItems: "center"
});
var outcomeCellSx = {
  gridArea: "1 / 1",
  px: 2.5,
  py: 1,
  textAlign: "center",
  borderRadius: 999
};
var featureFlowEngineRoomOutcomePillSx = (veilOpacity = ENGINE_ROOM_DEFAULT_GEOMETRY.veilOpacity, fontSize) => ({
  ...outcomeCellSx,
  ...fontSize ? { fontSize } : {},
  backgroundColor: veil(veilOpacity)
});
var featureFlowEngineRoomOutcomeReserveSx = (fontSize) => ({
  ...outcomeCellSx,
  ...fontSize ? { fontSize } : {},
  visibility: "hidden",
  "&::before": { content: "attr(data-engine-room-outcome-reserve)" }
});
var featureFlowEngineRoomOutcomeInFlowSx = (geometry) => [
  featureFlowEngineRoomOutcomeSx(geometry),
  { position: "relative", top: "auto", mt: 2, mb: 1, flexShrink: 0 }
];
var featureFlowEngineRoomCaptionSx = (minHeight = ENGINE_ROOM_DEFAULT_GEOMETRY.captionMinHeight) => ({
  position: "relative",
  // the skill's page link is the scene's text colour: a palette-coloured link falls short of AA on the backdrop
  "& a": { color: "inherit" },
  [PROVENANCE_ICON_COLOR_VAR]: `var(${ENGINE_ROOM_TEXT_VAR})`,
  [PROVENANCE_ICON_FOCUS_COLOR_VAR]: `var(${ENGINE_ROOM_BORDER_VAR})`,
  [PROVENANCE_ICON_HOVER_BG_VAR]: `color-mix(in srgb, var(${ENGINE_ROOM_TEXT_VAR}) ${Math.round(ENGINE_ROOM_ADORNMENT_HOVER_TINT * 100)}%, ${ENGINE_ROOM_NO_COLOR})`,
  px: 3,
  pb: 2.5,
  minHeight,
  display: "flex",
  flexDirection: "column",
  gap: 0.5,
  justifyContent: "flex-end"
});
var featureFlowEngineRoomCaptionNameSx = (accent, mono) => ({
  display: "flex",
  alignItems: "center",
  gap: 0.75,
  color: accent,
  fontFamily: mono,
  fontWeight: 700
});
var featureFlowEngineRoomCaptionBlurbSx = {
  display: "-webkit-box",
  WebkitLineClamp: ENGINE_ROOM_CAPTION_LINES,
  WebkitBoxOrient: "vertical",
  overflow: "hidden"
};
var featureFlowEngineRoomIdleCaptionSx = (color) => ({ color });
var featureFlowEngineRoomHintSx = {
  color: "text.secondary",
  m: 0
};
var featureFlowEngineRoomHiddenSx = skillLabelVisuallyHiddenSx;
var featureFlowEngineRoomListSx = {
  ...skillLabelVisuallyHiddenSx,
  listStyle: "none"
};
var featureFlowEngineRoomSkillButtonSx = {
  font: "inherit",
  color: "inherit",
  background: "none",
  border: 0,
  p: 0,
  textAlign: "start"
};

// src/components/section/feature-flow/panels/engine-room/use-engine-room.ts
var import_react64 = require("react");

// src/components/section/feature-flow/panels/engine-room/feature-flow-engine-room-panel.engine.ts
var smoothstep = (from, to, x) => {
  const t = clamp01((x - from) / (to - from));
  return t * t * (3 - 2 * t);
};
var wrapToStep = (x, step) => ((x + step / 2) % step + step) % step - step / 2;
var RESTING_COG = { progress: 0, angle: 0, omega: 0, base: 0 };
function createEngineRoomState(count) {
  return {
    active: null,
    flowAngle: 0,
    flowOmega: 0,
    beltOffset: 0,
    sinceSpawn: 0,
    nextId: 1,
    cogs: Array.from({ length: Math.max(0, count) }, () => RESTING_COG),
    packages: []
  };
}
function isEngaged(state, tuning) {
  const cog = state.active === null ? void 0 : state.cogs[state.active];
  return cog !== void 0 && cog.progress >= tuning.engageAt;
}
function setActiveCog(state, index) {
  const next = index !== null && state.cogs[index] ? index : null;
  if (next === state.active) return state;
  const cogs = state.cogs.map((cog, i) => i === next ? { ...cog, base: cog.angle } : cog);
  return { ...state, active: next, cogs };
}
function stepEngineRoom(state, dt, scene, tuning) {
  const engaged = isEngaged(state, tuning);
  const target = engaged ? tuning.runSpeed / scene.flowRadius : 0;
  const tau = target > state.flowOmega ? tuning.spinUpTau : tuning.spinDownTau;
  let flowOmega = state.flowOmega + (target - state.flowOmega) * (1 - Math.exp(-dt / tau));
  if (Math.abs(flowOmega) < ENGINE_ROOM_REST_OMEGA && target === 0) flowOmega = 0;
  const turn = flowOmega * dt;
  const travel = scene.flowRadius * turn;
  const flowAngle = state.flowAngle + turn;
  let packages = state.packages.map((pack) => ({
    ...pack,
    x: pack.x + travel
  }));
  const exitAt = scene.beltWidth + scene.packageWidth + scene.packageExitGap;
  while (packages.length > 0 && packages[packages.length - 1].x > exitAt) {
    packages = packages.slice(0, -1);
  }
  let { sinceSpawn, nextId } = state;
  if (engaged && state.active !== null) {
    sinceSpawn += travel;
    if (sinceSpawn >= scene.packageSpacing) {
      sinceSpawn = 0;
      packages = [
        {
          id: nextId,
          x: -(scene.packageWidth + scene.packageEntryGap),
          kind: scene.kindOf(state.active),
          skill: state.active
        },
        ...packages
      ];
      nextId += 1;
    }
  }
  const step = GEAR_TAU / scene.skillTeeth;
  const cogs = state.cogs.map((cog, index) => {
    const isActive = index === state.active;
    const goalProgress = isActive ? 1 : 0;
    let progress = cog.progress + (goalProgress - cog.progress) * (1 - Math.exp(-dt / tuning.glideTau));
    if (Math.abs(progress - goalProgress) < ENGINE_ROOM_GLIDE_LANDING) progress = goalProgress;
    const contact = scene.angles[index] ?? 0;
    const goal = meshAngle(contact, flowAngle, scene.flowTeeth, scene.skillTeeth);
    if (isActive && progress >= tuning.alignBy) {
      return {
        ...cog,
        progress,
        angle: goal,
        omega: -(scene.flowTeeth / scene.skillTeeth) * flowOmega
      };
    }
    if (isActive) {
      const angle = cog.base + wrapToStep(goal - cog.base, step) * smoothstep(0, tuning.alignBy, progress);
      return { ...cog, progress, angle, omega: 0 };
    }
    let omega = cog.omega * Math.exp(-dt / tuning.coastTau);
    if (Math.abs(omega) < ENGINE_ROOM_REST_OMEGA) omega = 0;
    return { ...cog, progress, angle: cog.angle + cog.omega * dt, omega };
  });
  return {
    ...state,
    flowAngle,
    flowOmega,
    beltOffset: state.beltOffset + travel,
    sinceSpawn,
    nextId,
    cogs,
    packages
  };
}
function snapEngineRoom(state, index, scene) {
  const active = index !== null && state.cogs[index] ? index : null;
  const cogs = state.cogs.map(
    (cog, i) => i === active ? {
      progress: 1,
      angle: meshAngle(
        scene.angles[i] ?? 0,
        state.flowAngle,
        scene.flowTeeth,
        scene.skillTeeth
      ),
      omega: 0,
      base: cog.base
    } : { progress: 0, angle: 0, omega: 0, base: cog.base }
  );
  return { ...state, active, cogs, flowOmega: 0 };
}
function isAtRest(state) {
  return state.active === null && state.flowOmega === 0 && state.cogs.every((cog) => cog.progress === 0 && cog.omega === 0);
}
function toRingFrame(state) {
  return {
    flowRotation: state.flowAngle * GEAR_DEGREES_PER_RADIAN,
    beltOffset: state.beltOffset,
    cogs: state.cogs.map((cog) => ({
      progress: cog.progress,
      rotation: cog.angle * GEAR_DEGREES_PER_RADIAN
    }))
  };
}

// src/components/section/feature-flow/panels/engine-room/feature-flow-engine-room-panel.interaction.ts
function createEngineRoomInteraction({
  graceMs,
  setTimer,
  clearTimer,
  onActive
}) {
  let active = null;
  let latched = false;
  let leaving = null;
  const set = (index) => {
    if (index === active) return;
    active = index;
    onActive(index);
  };
  const cancelRelease = () => {
    if (leaving !== null) clearTimer(leaving);
    leaving = null;
  };
  return {
    enter(index) {
      cancelRelease();
      if (!latched) set(index);
    },
    leave() {
      cancelRelease();
      leaving = setTimer(() => {
        leaving = null;
        if (!latched) set(null);
      }, graceMs());
    },
    click(index) {
      cancelRelease();
      latched = true;
      set(index);
    },
    reset() {
      cancelRelease();
      latched = false;
      set(null);
    },
    get active() {
      return active;
    },
    get latched() {
      return latched;
    }
  };
}

// src/components/section/feature-flow/panels/engine-room/feature-flow-engine-room-panel.controller.ts
function browserEnvironment() {
  return {
    requestFrame: (callback) => window.requestAnimationFrame(callback),
    cancelFrame: (handle) => window.cancelAnimationFrame(handle),
    setTimer: (callback, ms) => window.setTimeout(callback, ms),
    clearTimer: (handle) => window.clearTimeout(handle)
  };
}
var isFresh = (state, count) => isAtRest(state) && state.cogs.length === count && state.packages.length === 0 && state.flowAngle === 0 && state.beltOffset === 0;
function createEngineRoomController({
  scene,
  tuning,
  reducedMotion,
  count,
  environment
}) {
  const env = environment ?? browserEnvironment();
  let config = { scene, tuning, reducedMotion };
  let state = createEngineRoomState(count);
  const listeners = /* @__PURE__ */ new Set();
  let frame = null;
  let lastFrameTime = null;
  const emit = () => listeners.forEach((listener) => listener());
  const commit = (next) => {
    state = next;
    emit();
  };
  const stopFrames = () => {
    if (frame !== null) env.cancelFrame(frame);
    frame = null;
    lastFrameTime = null;
  };
  const onFrame = (now) => {
    const dt = lastFrameTime === null ? 0 : Math.min(ENGINE_ROOM_MAX_FRAME_SECONDS, (now - lastFrameTime) / 1e3);
    lastFrameTime = now;
    const next = stepEngineRoom(state, dt, config.scene, config.tuning);
    if (isAtRest(next)) {
      frame = null;
      lastFrameTime = null;
    } else {
      frame = env.requestFrame(onFrame);
    }
    commit(next);
  };
  const startFrames = () => {
    if (frame !== null) return;
    lastFrameTime = null;
    frame = env.requestFrame(onFrame);
  };
  const interaction = createEngineRoomInteraction({
    graceMs: () => config.tuning.graceMs,
    setTimer: env.setTimer,
    clearTimer: env.clearTimer,
    onActive: (index) => {
      if (config.reducedMotion) {
        commit(snapEngineRoom(state, index, config.scene));
        return;
      }
      commit(setActiveCog(state, index));
      startFrames();
    }
  });
  return {
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    getSnapshot: () => state,
    configure(next) {
      const wasReduced = config.reducedMotion;
      config = next;
      if (next.reducedMotion && !wasReduced) {
        stopFrames();
        commit(snapEngineRoom(state, state.active, next.scene));
      } else if (!next.reducedMotion && wasReduced && !isAtRest(state)) {
        startFrames();
      }
    },
    reset(nextCount) {
      if (isFresh(state, nextCount) && interaction.active === null && !interaction.latched) return;
      interaction.reset();
      stopFrames();
      commit(createEngineRoomState(nextCount));
    },
    enter: (index) => interaction.enter(index),
    leave: () => interaction.leave(),
    click: (index) => interaction.click(index),
    dispose() {
      interaction.reset();
      stopFrames();
    }
  };
}

// src/components/section/feature-flow/panels/engine-room/use-engine-room.ts
function useEngineRoom({
  scene,
  tuning,
  reducedMotion,
  count,
  resetKey
}) {
  const [controller] = (0, import_react64.useState)(
    () => createEngineRoomController({ scene, tuning, reducedMotion, count })
  );
  (0, import_react64.useEffect)(() => {
    controller.configure({ scene, tuning, reducedMotion });
  }, [controller, scene, tuning, reducedMotion]);
  (0, import_react64.useEffect)(() => {
    controller.reset(count);
  }, [controller, resetKey, count]);
  (0, import_react64.useEffect)(() => () => controller.dispose(), [controller]);
  const state = (0, import_react64.useSyncExternalStore)(
    controller.subscribe,
    controller.getSnapshot,
    controller.getSnapshot
  );
  const frame = (0, import_react64.useMemo)(() => toRingFrame(state), [state]);
  return {
    active: state.active,
    frame,
    packages: state.packages,
    enter: controller.enter,
    leave: controller.leave,
    click: controller.click
  };
}

// src/components/section/feature-flow/panels/engine-room/use-engine-room-geometry.ts
var import_react65 = require("react");
function useEngineRoomGeometry({
  skills,
  flowRadius,
  sceneHeight,
  renderedWidth,
  geometry = ENGINE_ROOM_DEFAULT_GEOMETRY
}) {
  const cogCount = Math.min(skills.length, ENGINE_ROOM_MAX_COGS);
  const { sceneWidth, headroom } = (0, import_react65.useMemo)(
    () => clampSceneRoom(geometry, { count: cogCount, sceneHeight }),
    [geometry, cogCount, sceneHeight]
  );
  const requestedTeeth = teethForRadius(
    flowRadius ?? ENGINE_ROOM_DEFAULT_FLOW_RADIUS,
    GEAR_DEFAULT_MODULE
  );
  const flowTeeth = (0, import_react65.useMemo)(
    () => fitFlowTeeth(requestedTeeth, {
      count: cogCount,
      frameHeight: sceneHeight,
      frameWidth: sceneWidth,
      headroom
    }),
    [requestedTeeth, cogCount, sceneHeight, sceneWidth, headroom]
  );
  const layout = (0, import_react65.useMemo)(
    () => layoutCogRing({ count: cogCount, flowTeeth }),
    [cogCount, flowTeeth]
  );
  const textScale = layout.flowRadius / ENGINE_ROOM_REFERENCE_FLOW_RADIUS;
  const box = (0, import_react65.useMemo)(
    () => cogRingViewBox(layout, {
      headroom,
      minWidth: sceneWidth,
      minHeight: sceneHeight
    }),
    [layout, sceneHeight, headroom, sceneWidth]
  );
  const scene = (0, import_react65.useMemo)(
    () => toEngineRoomScene(layout, {
      pitch: toothPitch(GEAR_DEFAULT_MODULE),
      beltWidth: box.width,
      // one size on screen at every panel width, once the scene is measured
      packageWidth: packageWidthFor(renderedWidth ? renderedWidth / box.width : void 0),
      kindOf: (index) => skills[index]?.kind ?? packageKindAt(index),
      geometry
    }),
    [layout, box.width, skills, renderedWidth, geometry]
  );
  return {
    cogCount,
    requestedTeeth,
    flowTeeth,
    layout,
    textScale,
    box,
    scene,
    sceneWidth,
    headroom
  };
}

// src/components/section/feature-flow/panels/engine-room/use-rendered-size.ts
var import_react66 = require("react");
function useRenderedSize(ref) {
  const [size, setSize] = (0, import_react66.useState)();
  (0, import_react66.useEffect)(() => {
    const element = ref.current;
    if (!element || typeof ResizeObserver === "undefined") return void 0;
    const measure = () => {
      const { width, height } = element.getBoundingClientRect();
      setSize((current) => {
        if (!(width > 0)) return void 0;
        return current && current.width === width && current.height === height ? current : { width, height };
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);
  return size;
}
function useRenderedOffset(child, parent) {
  const [offset, setOffset] = (0, import_react66.useState)(0);
  (0, import_react66.useEffect)(() => {
    const inner = child.current;
    const outer = parent.current;
    if (!inner || !outer || typeof ResizeObserver === "undefined") return void 0;
    const measure = () => {
      const top = inner.getBoundingClientRect().top - outer.getBoundingClientRect().top;
      setOffset(Number.isFinite(top) ? Math.max(0, top) : 0);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(inner);
    observer.observe(outer);
    return () => observer.disconnect();
  }, [child, parent]);
  return offset;
}

// src/components/section/feature-flow/panels/engine-room/feature-flow-engine-room-panel.tsx
var import_jsx_runtime66 = require("react/jsx-runtime");
var FeatureFlowEngineRoomPanel = import_react67.default.forwardRef(function FeatureFlowEngineRoomPanel2({
  item,
  isExpanded,
  renderLink = renderDefaultFeatureFlowCardLink,
  renderAdornment = renderDefaultFeatureFlowCardAdornment,
  collapsedHint,
  expandedHint,
  titleComponent = FEATURE_FLOW_STAGE_PANEL_TITLE_COMPONENT,
  interaction,
  skillsLabel,
  skillsHint = ENGINE_ROOM_SKILLS_HINT,
  openLinkPrefix = ENGINE_ROOM_OPEN_LINK_PREFIX,
  tuning,
  captionPlacement = "inside",
  outcomePlacement = ENGINE_ROOM_OUTCOME_PLACEMENT,
  numbers = "always",
  flowRadius,
  sceneHeight = ENGINE_ROOM_SCENE_HEIGHT,
  outcomes,
  selectedSkill: selectedSkillTitle,
  onSelectedSkillChange,
  sceneColor = ENGINE_ROOM_DEFAULT_COLOR,
  backdrop,
  textColor: textChoice = ENGINE_ROOM_TEXT_CANDIDATES,
  focusColor: focusChoice = ENGINE_ROOM_FOCUS_COLOR,
  cogColor = ENGINE_ROOM_COG_CANDIDATES,
  activeCogColor = ENGINE_ROOM_ACTIVE_COG_CANDIDATES,
  restCogOpacity: restCogOpacityProp,
  restCogScale = ENGINE_ROOM_REST_COG_SCALE,
  flowLabel,
  flowWord = false,
  decoration,
  decorationFade,
  geometry: geometryOption,
  text: textOption,
  sx,
  ...other
}, ref) {
  const reducedMotion = (0, import_framer_motion24.useReducedMotionConfig)() ?? false;
  const frameRef = (0, import_react67.useRef)(null);
  const rootRef = (0, import_utils6.useForkRef)(ref, frameRef);
  const cards = (0, import_react67.useMemo)(() => item.highlightCards ?? [], [item.highlightCards]);
  const geometry = (0, import_react67.useMemo)(() => resolveGeometry(geometryOption), [geometryOption]);
  const hole = (0, import_react67.useMemo)(() => holeOf(geometry), [geometry]);
  const textSizes = (0, import_react67.useMemo)(() => resolveTextSizes(textOption, hole), [textOption, hole]);
  const skills = (0, import_react67.useMemo)(() => toEngineRoomSkills(cards, outcomes), [cards, outcomes]);
  const stageRef = (0, import_react67.useRef)(null);
  const rendered = useRenderedSize(stageRef);
  const ringRef = (0, import_react67.useRef)(null);
  const ringTop = useRenderedOffset(ringRef, stageRef);
  const {
    cogCount,
    requestedTeeth,
    flowTeeth,
    layout,
    textScale,
    box,
    scene,
    sceneWidth,
    headroom
  } = useEngineRoomGeometry({
    skills,
    flowRadius,
    sceneHeight,
    renderedWidth: rendered?.width,
    geometry
  });
  const pxPerUnit = rendered ? rendered.width / box.width : void 0;
  const theme = (0, import_styles15.useTheme)();
  const { typography } = theme;
  const restCogOpacity = restCogOpacityProp ?? (theme.vars ? 1 - resolveInteractiveStates(theme).dimmed.veil : ENGINE_ROOM_REST_COG_OPACITY);
  const readablePx = (0, import_react67.useMemo)(
    () => Object.fromEntries(
      Object.entries(ENGINE_ROOM_READABLE_TEXT).map(([text2, variant]) => [
        text2,
        typographyPx(typography, variant)
      ])
    ),
    [typography]
  );
  const readable = readableMinimums(readablePx, { pxPerUnit, textScale });
  const resolvedTuning = (0, import_react67.useMemo)(() => resolveTuning(tuning), [tuning]);
  const fade2 = (0, import_react67.useMemo)(() => resolveDecorationFade(decorationFade), [decorationFade]);
  const restCogColor = `var(${ENGINE_ROOM_COG_VAR})`;
  const meshedCogColor = `var(${ENGINE_ROOM_ACTIVE_COG_VAR})`;
  const decorationArt = decoration === void 0 ? /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(EngineRoomGearCluster, { color: `var(${ENGINE_ROOM_TEXT_VAR})` }) : decoration;
  const decorationAlpha = decorationArt ? 1 - (1 - fade2.rest) * (1 - fade2.spot) : 0;
  const stageColors = (0, import_react67.useMemo)(
    () => ({
      color: sceneColor,
      // a consumer's gradient: shades of the scene colour only
      gradient: backdrop && (backdrop.shades ?? ENGINE_ROOM_BACKDROP_FALLBACK_SHADES),
      // the decoration at its brightest, where the spotlight shows over the rest: the scrim is sized for it
      decorationAlpha,
      veilOpacity: geometry.veilOpacity,
      choices: {
        text: colorCandidates(textChoice),
        focus: focusChoice,
        cog: colorCandidates(cogColor),
        activeCog: colorCandidates(activeCogColor),
        restOpacity: restCogOpacity
      }
    }),
    [
      sceneColor,
      backdrop,
      decorationAlpha,
      geometry.veilOpacity,
      textChoice,
      focusChoice,
      cogColor,
      activeCogColor,
      restCogOpacity
    ]
  );
  const beltBackdrop = (0, import_react67.useCallback)(
    (palette, scheme) => engineRoomSchemeColors(
      palette,
      scheme,
      stageColors.color,
      stageColors.gradient,
      stageColors.choices,
      stageColors.decorationAlpha,
      stageColors.veilOpacity
    ).backdrop,
    [stageColors]
  );
  const runtime = useEngineRoom({
    scene,
    tuning: resolvedTuning,
    reducedMotion,
    count: cogCount,
    resetKey: item.title
  });
  const [stageSwitch, setStageSwitch] = (0, import_react67.useState)({ title: item.title, count: 0 });
  if (stageSwitch.title !== item.title) {
    setStageSwitch({ title: item.title, count: stageSwitch.count + 1 });
  }
  const triggers = interaction?.triggers ?? ENGINE_ROOM_DEFAULT_TRIGGERS;
  const hoverRuns = triggers.includes("hover");
  const focusRuns = triggers.includes("focus");
  const clickRuns = triggers.includes("click");
  const [focused, setFocused] = (0, import_react67.useState)(null);
  const [hovered, setHovered] = (0, import_react67.useState)(null);
  const highlighted = focused ?? hovered;
  const [selection, setSelection] = (0, import_react67.useState)(null);
  const controlled = selectedSkillTitle !== void 0;
  const controlledIndex = controlled && selectedSkillTitle !== null ? skills.findIndex((skill) => skill.card.title === selectedSkillTitle) : -1;
  const ownIndex = selection?.stage === item.title ? selection.index : null;
  const consumerIndex = controlledIndex === -1 ? null : controlledIndex;
  const selected = controlled ? consumerIndex : ownIndex;
  const lastRun = (0, import_react67.useRef)(null);
  const skillButtonsRef = (0, import_react67.useRef)([]);
  const focusFromClick = (0, import_react67.useRef)(false);
  const select = (index) => {
    if (!controlled) setSelection({ stage: item.title, index });
    lastRun.current = { stage: item.title, index };
    runtime.click(index);
    const title = skills[index]?.card.title;
    if (title !== void 0) onSelectedSkillChange?.(title);
  };
  const runClick = runtime.click;
  (0, import_react67.useEffect)(() => {
    if (!controlled || selected === null) return;
    const last = lastRun.current;
    if (last && last.stage === item.title && last.index === selected) return;
    lastRun.current = { stage: item.title, index: selected };
    runClick(selected);
  }, [controlled, selected, item.title, runClick]);
  const activeSkill = runtime.active === null ? void 0 : skills[runtime.active];
  const selectedSkill = selected === null ? void 0 : skills[selected];
  const announcement = selectedSkill ? selectionAnnouncement(selectedSkill) : "";
  const skillsHintId = `engine-room-skills-hint-${(0, import_react67.useId)().replace(/:/g, "")}`;
  const focusedSkill = focused === null || focused < cogCount ? void 0 : skills[focused];
  const inside = captionPlacement === "inside";
  const textColor = `var(${ENGINE_ROOM_TEXT_VAR})`;
  const dimColor = textColor;
  const focusOutlineColor = `var(${ENGINE_ROOM_FOCUS_VAR})`;
  const accentColor = `var(${ENGINE_ROOM_ACCENT_VAR})`;
  const hint = useFeatureFlowPanelHint(isExpanded, collapsedHint, expandedHint);
  const hasOutcomeLines = skills.some((skill) => skill.outcome);
  const summary = item.summary?.trim() || void 0;
  const longestOutcome = skills.map((skill) => skill.outcome ?? "").reduce((longest, text2) => text2.length > longest.length ? text2 : longest, "");
  const activeOutcome = activeSkill?.outcome || void 0;
  const outcomeVariantPx = typographyPx(typography, String(ENGINE_ROOM_OUTCOME_VARIANT));
  const outcomePx = Math.max(
    outcomeVariantPx * textSizes.outcomeScale,
    Math.min(outcomeVariantPx, typographyPx(typography, ENGINE_ROOM_READABLE_OUTCOME))
  );
  const outcomeFontSize = outcomePx === outcomeVariantPx ? void 0 : `${outcomePx}px`;
  const outcomeCentered = outcomePlacement === "center";
  const packagesBelowUnits = outcomePackageHeight(scene.packageWidth) + geometry.packageLift;
  const fitsAboveBelt = (text2, packages2 = true) => !rendered || !pxPerUnit || outcomeFitsScene({
    text: text2,
    fontSize: outcomePx,
    maxWidth: rendered.width * geometry.outcomeMaxWidth,
    room: outcomeRoomPx({
      placement: outcomePlacement,
      headroom,
      // a centred line sits in the room above the packages whether or not they are there
      belowHeight: packages2 || outcomeCentered ? packagesBelowUnits : 0,
      pxPerUnit,
      stageHeight: rendered.height,
      outcomeTop: geometry.outcomeTop
    })
  });
  const outcomeCenterTop = outcomeCentered && pxPerUnit ? ringTop + outcomeCenterPx({ headroom, belowHeight: packagesBelowUnits, pxPerUnit }) : void 0;
  const slotText = summary !== void 0 && summary.length > longestOutcome.length ? summary : longestOutcome;
  const hasSlot = hasOutcomeLines || summary !== void 0;
  const outcomeInScene = fitsAboveBelt(longestOutcome) && (summary === void 0 || fitsAboveBelt(summary, summaryNeedsPackageRoom(skills)));
  const summaryShown = summary !== void 0 && !activeOutcome;
  const numberSize = numberSizeFor({
    design: cogRingNumberSize(layout.skillRadius),
    min: readable.number / restCogScale,
    holeRadius: layout.skillRadius * COG_DEFAULT_HOLE,
    digits: String(cogCount).length,
    scale: textSizes.numberScale,
    holeFill: geometry.numberHoleFill
  });
  const lane = laneRadius(layout, geometry);
  const captionSkill = activeSkill ?? focusedSkill ?? selectedSkill;
  const captionBelow = captionSkill !== void 0 && !(inside && captionSkill === activeSkill);
  const captionAdornment = captionSkill ? renderAdornment(captionSkill.card) : void 0;
  const captionHref = captionSkill?.card.href;
  const captionLink = captionSkill && captionHref ? renderLink({
    href: resolveSafeHref(captionHref),
    card: captionSkill.card,
    children: `${openLinkPrefix} ${captionSkill.slash}`
  }) : void 0;
  const captionNamed = captionSkill !== void 0;
  const flowTitle = flowLabel ?? item.title;
  const flowSkill = (0, import_react67.useMemo)(() => {
    if (!activeSkill || !inside) return void 0;
    const { blurbY } = labelLayout({
      title: flowTitle,
      name: flowSkillName(activeSkill.slash),
      flowWord,
      minSize: { title: readable.title, name: readable.name, word: readable.word },
      sizes: textSizes,
      hole
    });
    const fit = {
      flowRadius: layout.flowRadius,
      y: blurbY ?? 0,
      minSize: readable.blurb,
      size: textSizes.blurb,
      hole
    };
    const blurb = flowBlurb({ blurb: activeSkill.blurb, ...fit });
    return {
      slash: activeSkill.slash,
      blurb,
      tagline: blurb ? void 0 : flowTagline({ tagline: activeSkill.tagline, ...fit })
    };
  }, [
    activeSkill,
    inside,
    layout.flowRadius,
    flowTitle,
    flowWord,
    readable.title,
    readable.name,
    readable.word,
    readable.blurb,
    textSizes,
    hole
  ]);
  const captionTagline = flowSkill && !flowSkill.tagline && captionSkill === activeSkill ? activeSkill?.tagline : void 0;
  const packageHeight = outcomePackageHeight(scene.packageWidth);
  const packages = runtime.packages.map((pack) => /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(
    OutcomePackage,
    {
      kind: pack.kind,
      icon: skills[pack.skill]?.icon,
      x: pack.x,
      y: -(packageHeight + geometry.packageLift),
      size: scene.packageWidth,
      "data-package-id": pack.id
    },
    pack.id
  ));
  const labelledIndex = highlighted !== null && highlighted < cogCount ? highlighted : null;
  const labelledCog = labelledIndex === null ? void 0 : layout.cogs[labelledIndex];
  let cogLabel = null;
  const labelSize = Math.max(textSizes.cogLabel, readable.label);
  if (labelledCog && labelledIndex !== null) {
    const progress = runtime.frame?.cogs?.[labelledIndex]?.progress ?? ((runtime.active ?? selected) === labelledIndex ? 1 : 0);
    const scale2 = restCogScale + (1 - restCogScale) * progress;
    const name = skills[labelledIndex]?.slash ?? "";
    const at3 = cogLabelPlacement(
      cogPlace(labelledCog, progress),
      outerRadius(layout.teeth, layout.module) * scale2,
      name,
      box,
      labelSize,
      geometry,
      textSizes.cogLabel
    );
    cogLabel = /* @__PURE__ */ (0, import_jsx_runtime66.jsxs)("g", { "data-engine-room-cog-label": true, "aria-hidden": "true", pointerEvents: "none", children: [
      /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(
        "rect",
        {
          ...at3.rect,
          rx: at3.rect.height * ENGINE_ROOM_COG_LABEL.cornerShare,
          fill: `color-mix(in srgb, var(${ENGINE_ROOM_VEIL_VAR}) ${geometry.labelVeilOpacity * 100}%, ${ENGINE_ROOM_NO_COLOR})`
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(
        "text",
        {
          x: at3.x,
          y: at3.y,
          ...ENGINE_ROOM_COG_LABEL_TEXT_PROPS,
          fontSize: labelSize,
          fontFamily: ENGINE_ROOM_MONO_FONT,
          fill: textColor,
          children: name
        }
      )
    ] });
  }
  const overlay = /* @__PURE__ */ (0, import_jsx_runtime66.jsxs)(import_jsx_runtime66.Fragment, { children: [
    (hoverRuns || clickRuns) && layout.cogs.map((cog) => {
      const lanePointerEnter = () => {
        setHovered(cog.index);
        if (hoverRuns) runtime.enter(cog.index);
      };
      const lanePointerLeave = () => {
        setHovered(null);
        if (hoverRuns) runtime.leave();
      };
      const laneClick = () => {
        select(cog.index);
        focusFromClick.current = true;
        skillButtonsRef.current[cog.index]?.focus({ preventScroll: true });
        focusFromClick.current = false;
      };
      return /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(
        "line",
        {
          "data-engine-room-lane": cog.index,
          x1: cog.home.x,
          y1: cog.home.y,
          x2: cog.mesh.x,
          y2: cog.mesh.y,
          strokeWidth: 2 * lane,
          ...ENGINE_ROOM_LANE_PROPS,
          onPointerEnter: lanePointerEnter,
          onPointerLeave: lanePointerLeave,
          onClick: clickRuns ? laneClick : void 0
        },
        cog.index
      );
    }),
    cogLabel
  ] });
  return /* @__PURE__ */ (0, import_jsx_runtime66.jsxs)(
    import_Box43.default,
    {
      ref: rootRef,
      sx: [featureFlowEngineRoomPanelRootSx, ...Array.isArray(sx) ? sx : [sx]],
      ...other,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(
          import_Typography17.default,
          {
            variant: ENGINE_ROOM_TITLE_VARIANT,
            component: titleComponent,
            sx: featureFlowEngineRoomHiddenSx,
            children: item.title
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(
          import_Typography17.default,
          {
            variant: ENGINE_ROOM_DESCRIPTION_VARIANT,
            component: ENGINE_ROOM_PARAGRAPH_COMPONENT,
            sx: featureFlowEngineRoomHiddenSx,
            children: item.description
          }
        ),
        summary && /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(
          import_Typography17.default,
          {
            variant: ENGINE_ROOM_DESCRIPTION_VARIANT,
            component: ENGINE_ROOM_PARAGRAPH_COMPONENT,
            sx: featureFlowEngineRoomHiddenSx,
            children: summary
          }
        ),
        skills.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(
          import_Box43.default,
          {
            role: "group",
            "aria-label": skillsLabel ?? `${ENGINE_ROOM_SKILLS_LABEL_PREFIX} ${item.title}${item.ordered ? ENGINE_ROOM_SKILLS_LABEL_ORDERED_SUFFIX : ""}`,
            "aria-describedby": skillsHintId,
            sx: featureFlowEngineRoomHiddenSx,
            children: /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(
              import_Box43.default,
              {
                component: item.ordered ? ENGINE_ROOM_ORDERED_LIST_COMPONENT : ENGINE_ROOM_UNORDERED_LIST_COMPONENT,
                sx: featureFlowEngineRoomListSx,
                children: skills.map((skill, index) => {
                  const { card } = skill;
                  const label = /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(SkillLabel, { card, open: false, frameRef });
                  const skillButtonFocus = (event) => {
                    if (focusRuns) runtime.enter(index);
                    setFocused(!focusFromClick.current && isKeyboardFocus(event.target) ? index : null);
                  };
                  const skillButtonBlur = () => {
                    if (focusRuns) runtime.leave();
                    setFocused(null);
                  };
                  const skillButtonClick = () => select(index);
                  const skillButtonKeyDown = (event) => {
                    const next = tabIndexAfterKey(event.key, index, skills.length);
                    if (next === null) return;
                    event.preventDefault();
                    skillButtonsRef.current[next]?.focus();
                  };
                  return /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(
                    import_Box43.default,
                    {
                      component: ENGINE_ROOM_SKILL_ITEM_COMPONENT,
                      children: /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(
                        import_Box43.default,
                        {
                          component: ENGINE_ROOM_SKILL_BUTTON_COMPONENT,
                          ref: (button) => {
                            skillButtonsRef.current[index] = button;
                          },
                          type: ENGINE_ROOM_SKILL_BUTTON_TYPE,
                          "aria-pressed": index === selected,
                          sx: featureFlowEngineRoomSkillButtonSx,
                          onClick: skillButtonClick,
                          onKeyDown: skillButtonKeyDown,
                          onFocus: skillButtonFocus,
                          onBlur: skillButtonBlur,
                          children: label
                        }
                      )
                    },
                    `${card.title}:${index}`
                  );
                })
              }
            )
          }
        ),
        skills.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(
          import_Box43.default,
          {
            component: ENGINE_ROOM_PARAGRAPH_COMPONENT,
            id: skillsHintId,
            sx: featureFlowEngineRoomHiddenSx,
            children: skillsHint
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime66.jsxs)(
          import_Box43.default,
          {
            sx: featureFlowEngineRoomStageSx(stageColors),
            ref: stageRef,
            "data-engine-room-stage": true,
            "data-flow-teeth": flowTeeth,
            "data-flow-teeth-requested": requestedTeeth,
            children: [
              decorationArt && /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(
                EngineRoomDecoration,
                {
                  art: decorationArt,
                  box,
                  spotlight: spotlightOf(layout.cogs, runtime.frame),
                  fade: fade2,
                  ringTop
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(import_Box43.default, { "aria-hidden": true, sx: featureFlowEngineRoomScrimSx, "data-engine-room-scrim": true }),
              hasSlot && /* @__PURE__ */ (0, import_jsx_runtime66.jsxs)(
                import_Box43.default,
                {
                  sx: outcomeInScene ? featureFlowEngineRoomOutcomeSx(geometry, outcomeCenterTop) : featureFlowEngineRoomOutcomeInFlowSx(geometry),
                  "data-engine-room-outcome": true,
                  "data-in-scene": outcomeInScene || void 0,
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(
                      import_Typography17.default,
                      {
                        variant: ENGINE_ROOM_OUTCOME_VARIANT,
                        component: ENGINE_ROOM_INLINE_TEXT_COMPONENT,
                        "aria-hidden": true,
                        sx: featureFlowEngineRoomOutcomeReserveSx(outcomeFontSize),
                        "data-engine-room-outcome-reserve": slotText
                      }
                    ),
                    summaryShown && /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(
                      import_Typography17.default,
                      {
                        variant: ENGINE_ROOM_OUTCOME_VARIANT,
                        component: ENGINE_ROOM_INLINE_TEXT_COMPONENT,
                        "aria-hidden": true,
                        sx: featureFlowEngineRoomOutcomePillSx(geometry.veilOpacity, outcomeFontSize),
                        "data-engine-room-summary": true,
                        children: summary
                      }
                    ),
                    activeOutcome && /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(
                      import_Typography17.default,
                      {
                        variant: ENGINE_ROOM_OUTCOME_VARIANT,
                        component: ENGINE_ROOM_INLINE_TEXT_COMPONENT,
                        sx: featureFlowEngineRoomOutcomePillSx(geometry.veilOpacity, outcomeFontSize),
                        "data-engine-room-outcome-line": true,
                        children: activeOutcome
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(
                CogRing,
                {
                  ref: ringRef,
                  skillCount: cogCount,
                  activeIndex: runtime.active ?? selected,
                  flowColor: restCogColor,
                  skillColor: restCogColor,
                  activeColor: meshedCogColor,
                  beltBackdrop,
                  restOpacity: restCogOpacity,
                  restScale: restCogScale,
                  numberColor: textColor,
                  focusColor: focusOutlineColor,
                  activeNumberColor: textColor,
                  frame: runtime.frame,
                  headroom,
                  minWidth: sceneWidth,
                  minHeight: sceneHeight,
                  flowTeeth,
                  focusedIndex: focused !== null && focused < cogCount ? focused : null,
                  flowHole: inside ? geometry.flowHole : void 0,
                  showNumbers: numbers === "always" || numbers === "ordered" && item.ordered === true,
                  numberSize,
                  flowChildren: /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(
                    EngineRoomFlowText,
                    {
                      title: flowTitle,
                      skill: flowSkill,
                      flowWord,
                      colors: { text: textColor, dim: dimColor, accent: accentColor },
                      scale: textScale,
                      minSize: { title: readable.title, name: readable.name, word: readable.word },
                      sizes: textSizes,
                      hole
                    }
                  ),
                  beltChildren: packages,
                  sx: featureFlowEngineRoomRingSx,
                  children: overlay
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime66.jsxs)(
                import_Box43.default,
                {
                  sx: featureFlowEngineRoomCaptionSx(geometry.captionMinHeight),
                  "data-engine-room-caption": true,
                  children: [
                    captionNamed && /* @__PURE__ */ (0, import_jsx_runtime66.jsxs)(import_jsx_runtime66.Fragment, { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime66.jsxs)(
                        import_Typography17.default,
                        {
                          variant: ENGINE_ROOM_CAPTION_NAME_VARIANT,
                          component: ENGINE_ROOM_INLINE_TEXT_COMPONENT,
                          sx: featureFlowEngineRoomCaptionNameSx(accentColor, ENGINE_ROOM_MONO_FONT),
                          children: [
                            captionAdornment,
                            flowSkillName(captionSkill.slash)
                          ]
                        }
                      ),
                      captionTagline && /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(
                        import_Typography17.default,
                        {
                          variant: ENGINE_ROOM_CAPTION_BLURB_VARIANT,
                          component: ENGINE_ROOM_INLINE_TEXT_COMPONENT,
                          sx: featureFlowEngineRoomCaptionBlurbSx,
                          "data-engine-room-caption-tagline": true,
                          children: captionTagline
                        }
                      ),
                      captionLink,
                      captionBelow && /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(
                        import_Typography17.default,
                        {
                          variant: ENGINE_ROOM_CAPTION_BLURB_VARIANT,
                          component: ENGINE_ROOM_INLINE_TEXT_COMPONENT,
                          sx: featureFlowEngineRoomCaptionBlurbSx,
                          children: captionSkill.blurb
                        }
                      )
                    ] }),
                    !captionSkill && /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(
                      import_Typography17.default,
                      {
                        variant: ENGINE_ROOM_IDLE_CAPTION_VARIANT,
                        component: ENGINE_ROOM_INLINE_TEXT_COMPONENT,
                        sx: featureFlowEngineRoomIdleCaptionSx(dimColor),
                        children: ENGINE_ROOM_IDLE_CAPTION
                      }
                    )
                  ]
                }
              ),
              stageSwitch.count > 0 && resolvedTuning.stageFadeMs > 0 && /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(
                import_Box43.default,
                {
                  "aria-hidden": true,
                  sx: featureFlowEngineRoomStageFadeSx(resolvedTuning.stageFadeMs),
                  "data-engine-room-stage-fade": true
                },
                stageSwitch.count
              )
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(
          import_Box43.default,
          {
            role: "status",
            "aria-live": "polite",
            "aria-atomic": "true",
            sx: featureFlowEngineRoomHiddenSx,
            "data-engine-room-announcement": true,
            children: announcement
          }
        ),
        hint !== null && /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(
          import_Typography17.default,
          {
            variant: ENGINE_ROOM_HINT_VARIANT,
            component: ENGINE_ROOM_PARAGRAPH_COMPONENT,
            sx: featureFlowEngineRoomHintSx,
            children: hint
          }
        )
      ]
    }
  );
});
FeatureFlowEngineRoomPanel.displayName = "FeatureFlowEngineRoomPanel";

// src/components/section/feature-flow/panels/puppet-theatre/feature-flow-puppet-theatre-panel.tsx
var import_react69 = __toESM(require("react"), 1);
var import_Box45 = __toESM(require("@mui/material/Box"), 1);
var import_styles17 = require("@mui/material/styles");
var import_Typography18 = __toESM(require("@mui/material/Typography"), 1);
var import_utils7 = require("@mui/material/utils");

// src/components/section/feature-flow/panels/_shared/marionette-rig/marionette-rig.tsx
var import_react68 = __toESM(require("react"), 1);
var import_framer_motion25 = require("framer-motion");
var import_Box44 = __toESM(require("@mui/material/Box"), 1);
var import_styles16 = require("@mui/material/styles");

// src/components/section/feature-flow/panels/_shared/marionette-rig/marionette-rig.const.ts
var MARIONETTE_RIG_SPRING = { stiffness: 90, damping: 10 };
var MARIONETTE_RIG_ROOT_SPRING = { stiffness: 50, damping: 10 };
var MARIONETTE_RIG_LIFT_SPRING = { stiffness: 140, damping: 16 };
var MARIONETTE_RIG_RANGE = 40;
var MARIONETTE_RIG_IDLE = { bob: 1, shift: 1.5, tilt: 1.2, period: 3.2 };
var MARIONETTE_RIG_REST_BAR = { x: 0, y: 0, tilt: 0 };
var MARIONETTE_RIG_STEP = 1 / 120;
var MARIONETTE_RIG_MAX_FRAME = 1 / 15;
var MARIONETTE_RIG_STRING_TOLERANCE = 1e-6;
var MARIONETTE_RIG_PRECISION = 4;
var MARIONETTE_RIG_STRING_COLOR = "text.secondary";
var MARIONETTE_RIG_STRING_WIDTH = 1;
var MARIONETTE_RIG_FALLBACK_COLOR = "currentColor";

// src/components/section/feature-flow/panels/_shared/marionette-rig/marionette-rig.styles.ts
var marionetteRigRootSx = {
  display: "block",
  overflow: "visible",
  pointerEvents: "none"
};

// src/components/section/feature-flow/panels/_shared/marionette-rig/marionette-rig.utils.ts
var DEGREE = Math.PI / 180;
var IDENTITY = { rotate: 0, x: 0, y: 0 };
var add = (a, b) => ({
  x: a.x + b.x,
  y: a.y + b.y
});
var subtract = (a, b) => ({
  x: a.x - b.x,
  y: a.y - b.y
});
var lengthOf = (point) => Math.hypot(point.x, point.y);
var angleOf = (point) => Math.atan2(point.y, point.x) / DEGREE;
var clamp4 = (value, min, max) => Math.min(max, Math.max(min, value));
var wrapAngle = (degrees) => ((degrees + 180) % 360 + 360) % 360 - 180;
function rotatePoint(point, degrees) {
  const cos = Math.cos(degrees * DEGREE);
  const sin = Math.sin(degrees * DEGREE);
  return { x: point.x * cos - point.y * sin, y: point.x * sin + point.y * cos };
}
var applyTransform = (transform, point) => add(rotatePoint(point, transform.rotate), transform);
function placing(from, rotate, to) {
  const turned = rotatePoint(from, rotate);
  return { rotate, x: to.x - turned.x, y: to.y - turned.y };
}
function compose(outer, inner) {
  const shift = applyTransform(outer, inner);
  return { rotate: outer.rotate + inner.rotate, x: shift.x, y: shift.y };
}
var turnAbout = (pivot, rotate) => placing(pivot, rotate, pivot);
var legOf = (puppet, id) => puppet.legs?.find((leg) => leg.upper === id || leg.lower === id);
var stringsOn = (puppet, id) => puppet.attachments.filter((attachment) => attachment.part === id);
var turningParts = (puppet) => puppet.parts.filter(
  (part) => part.parent && !part.wheel && !legOf(puppet, part.id) && stringsOn(puppet, part.id).length > 0
);
var REST_SPRING = { value: 0, velocity: 0 };
function restMarionetteRigState(puppet) {
  return {
    root: { x: REST_SPRING, y: REST_SPRING, rotate: REST_SPRING },
    turns: Object.fromEntries(turningParts(puppet).map((part) => [part.id, REST_SPRING])),
    lifts: Object.fromEntries((puppet.legs ?? []).map((leg) => [leg.upper, REST_SPRING]))
  };
}
var barTransform = (puppet, bar) => placing(puppet.bar.grip, bar.tilt, add(puppet.bar.grip, bar));
function solveLeg(puppet, leg, hipParent, lift) {
  const upper = puppet.parts.find((part) => part.id === leg.upper);
  const lower = puppet.parts.find((part) => part.id === leg.lower);
  if (!upper || !lower) throw new Error(`A marionette leg names a missing part: ${leg.upper}.`);
  const restHip = upper.joint;
  const restKnee = lower.joint;
  const restFoot = leg.foot;
  const thigh = lengthOf(subtract(restKnee, restHip));
  const shin = lengthOf(subtract(restFoot, restKnee));
  const hip = applyTransform(hipParent, restHip);
  const foot = { x: restFoot.x, y: restFoot.y - Math.max(0, lift) };
  const toFoot = subtract(foot, hip);
  const reach = clamp4(lengthOf(toFoot), Math.abs(thigh - shin) + 1e-9, thigh + shin);
  const restToFoot = subtract(restFoot, restHip);
  const restToKnee = subtract(restKnee, restHip);
  const bend = Math.sign(restToFoot.x * restToKnee.y - restToFoot.y * restToKnee.x) || 1;
  const hipAngle = Math.acos(clamp4((thigh * thigh + reach * reach - shin * shin) / (2 * thigh * reach), -1, 1)) / DEGREE;
  const kneeDirection = angleOf(toFoot) + bend * hipAngle;
  const knee = add(hip, rotatePoint({ x: thigh, y: 0 }, kneeDirection));
  return {
    upper: placing(restHip, kneeDirection - angleOf(restToKnee), hip),
    lower: placing(
      restKnee,
      angleOf(subtract(foot, knee)) - angleOf(subtract(restFoot, restKnee)),
      knee
    )
  };
}
function solveParts(puppet, state) {
  const moves = {};
  const moveOf = (id) => {
    const known = moves[id];
    if (known) return known;
    const part = puppet.parts.find((candidate) => candidate.id === id);
    if (!part) return IDENTITY;
    if (!part.parent) {
      moves[id] = placing(part.joint, state.root.rotate.value, {
        x: part.joint.x + state.root.x.value,
        y: part.joint.y + state.root.y.value
      });
      return moves[id];
    }
    const leg = legOf(puppet, id);
    if (leg) {
      const upper = puppet.parts.find((candidate) => candidate.id === leg.upper);
      const solved = solveLeg(
        puppet,
        leg,
        moveOf(upper?.parent ?? ""),
        state.lifts[leg.upper]?.value ?? 0
      );
      moves[leg.upper] = solved.upper;
      moves[leg.lower] = solved.lower;
      return moves[id] ?? IDENTITY;
    }
    const turn = part.wheel ? state.root.x.value / part.wheel.radius / DEGREE : state.turns[id]?.value ?? 0;
    moves[id] = compose(moveOf(part.parent), turnAbout(part.joint, turn));
    return moves[id];
  };
  puppet.parts.forEach((part) => moveOf(part.id));
  return moves;
}
function poseMarionetteRig(puppet, state, bar) {
  const barMove = barTransform(puppet, bar);
  const parts = solveParts(puppet, state);
  const moveOf = (id) => parts[id] ?? IDENTITY;
  return {
    bar: barMove,
    parts,
    strings: puppet.attachments.map((attachment) => ({
      id: attachment.id,
      from: applyTransform(barMove, attachment.bar),
      to: applyTransform(moveOf(attachment.part), attachment.point)
    })),
    contacts: [
      ...(puppet.legs ?? []).map((leg) => applyTransform(moveOf(leg.lower), leg.foot)),
      ...puppet.parts.filter((part) => part.wheel).map(
        (part) => add(applyTransform(moveOf(part.id), part.joint), { x: 0, y: part.wheel?.radius ?? 0 })
      )
    ]
  };
}
function stringTurn(part, attachment, parent, barMove) {
  const joint = applyTransform(parent, part.joint);
  const end = applyTransform(parent, attachment.point);
  const onBar = applyTransform(barMove, attachment.bar);
  const length = lengthOf(subtract(attachment.bar, attachment.point));
  if (lengthOf(subtract(end, onBar)) <= length + MARIONETTE_RIG_STRING_TOLERANCE) return 0;
  const arm = lengthOf(subtract(end, joint));
  const toBar = subtract(onBar, joint);
  const distance2 = lengthOf(toBar);
  const from = angleOf(subtract(end, joint));
  if (distance2 >= arm + length || distance2 <= Math.abs(arm - length)) {
    return wrapAngle(angleOf(toBar) - from);
  }
  const spread = Math.acos((arm * arm + distance2 * distance2 - length * length) / (2 * arm * distance2)) / DEGREE;
  const [one, other] = [
    wrapAngle(angleOf(toBar) + spread - from),
    wrapAngle(angleOf(toBar) - spread - from)
  ];
  return Math.abs(one) <= Math.abs(other) ? one : other;
}
function turnTarget(puppet, part, parent, barMove) {
  const strings = stringsOn(puppet, part.id);
  const pulls = strings.map((attachment) => stringTurn(part, attachment, parent, barMove));
  const range = part.range ?? MARIONETTE_RIG_RANGE;
  return clamp4(pulls.reduce((sum, pull) => sum + pull, 0) / (pulls.length || 1), -range, range);
}
function liftTarget(puppet, leg, barMove, rootY) {
  const attachment = puppet.attachments.find((candidate) => candidate.id === leg.lift.string);
  if (!attachment) return 0;
  const rise = attachment.bar.y - applyTransform(barMove, attachment.bar).y + rootY;
  return Math.max(0, rise - leg.lift.slack) * (leg.lift.gain ?? 1);
}
function stepSpring(current, target, { stiffness, damping }, step) {
  const velocity = current.velocity + (stiffness * (target - current.value) - damping * current.velocity) * step;
  return { value: current.value + velocity * step, velocity };
}
function substep(puppet, state, bar, step) {
  const barMove = barTransform(puppet, bar);
  const parts = solveParts(puppet, state);
  const { follow } = puppet;
  const turns = Object.fromEntries(
    turningParts(puppet).map((part) => {
      const target = turnTarget(puppet, part, parts[part.parent ?? ""] ?? IDENTITY, barMove);
      const current = state.turns[part.id] ?? REST_SPRING;
      return [part.id, stepSpring(current, target, part.spring ?? MARIONETTE_RIG_SPRING, step)];
    })
  );
  const lifts = Object.fromEntries(
    (puppet.legs ?? []).map((leg) => {
      const target = liftTarget(puppet, leg, barMove, state.root.y.value);
      const current = state.lifts[leg.upper] ?? REST_SPRING;
      return [leg.upper, stepSpring(current, target, MARIONETTE_RIG_LIFT_SPRING, step)];
    })
  );
  return {
    root: {
      x: stepSpring(state.root.x, follow.x * bar.x, MARIONETTE_RIG_ROOT_SPRING, step),
      y: stepSpring(state.root.y, follow.y * bar.y, MARIONETTE_RIG_ROOT_SPRING, step),
      rotate: stepSpring(
        state.root.rotate,
        follow.lean * bar.tilt,
        MARIONETTE_RIG_ROOT_SPRING,
        step
      )
    },
    turns,
    lifts
  };
}
function stepMarionetteRig(puppet, state, bar, seconds) {
  const frame = clamp4(seconds, 0, MARIONETTE_RIG_MAX_FRAME);
  if (frame === 0) return state;
  const steps = Math.ceil(frame / MARIONETTE_RIG_STEP - 1e-9);
  let next = state;
  for (let index = 0; index < steps; index += 1) {
    next = substep(puppet, next, bar, frame / steps);
  }
  return next;
}
var smoothstep2 = (share) => share * share * (3 - 2 * share);
function idleBarPose(time, phase) {
  const { bob, shift, tilt: tilt2, period } = MARIONETTE_RIG_IDLE;
  const ease = smoothstep2(clamp4(time / period, 0, 1));
  const loop = 2 * Math.PI * (time / period + phase);
  return {
    x: ease * shift * Math.sin(loop / 2),
    y: ease * bob * Math.sin(loop),
    tilt: ease * tilt2 * Math.cos(loop / 2)
  };
}
function gestureBarPose(gesture, progress) {
  if (!(progress > 0 && progress < 1)) return MARIONETTE_RIG_REST_BAR;
  const index = gesture.keys.findIndex((key) => key.at >= progress);
  const to = gesture.keys[index];
  const from = gesture.keys[index - 1];
  if (!to || !from) return MARIONETTE_RIG_REST_BAR;
  const ease = smoothstep2((progress - from.at) / (to.at - from.at || 1));
  return {
    x: from.x + (to.x - from.x) * ease,
    y: from.y + (to.y - from.y) * ease,
    tilt: from.tilt + (to.tilt - from.tilt) * ease
  };
}
function rigBarPose(puppet, clock) {
  const idle = clock.idle ? idleBarPose(clock.time, clock.idlePhase) : MARIONETTE_RIG_REST_BAR;
  const beat = clock.beatStart === null ? MARIONETTE_RIG_REST_BAR : gestureBarPose(puppet.perform, (clock.time - clock.beatStart) / puppet.perform.duration);
  return {
    x: idle.x + beat.x,
    y: idle.y + beat.y,
    tilt: idle.tilt + beat.tilt + clock.tilt
  };
}
var isBeatOver = (puppet, beatStart, time) => time - beatStart >= puppet.perform.duration;
var roundForSvg = (value) => Number(value.toFixed(MARIONETTE_RIG_PRECISION)) + 0;
function toSvgTransform(transform) {
  const [rotate, x, y] = [transform.rotate, transform.x, transform.y].map(roundForSvg);
  if (rotate === 0 && x === 0 && y === 0) return void 0;
  return `translate(${x} ${y}) rotate(${rotate})`;
}
var at2 = (point) => `${roundForSvg(point.x)} ${roundForSvg(point.y)}`;
var circlePath2 = (center, radius) => {
  const left = at2({ x: center.x - radius, y: center.y });
  const right = at2({ x: center.x + radius, y: center.y });
  return `M ${left} A ${radius} ${radius} 0 1 0 ${right} A ${radius} ${radius} 0 1 0 ${left} Z`;
};
function limbPath(from, to, halfWidth) {
  const along = subtract(to, from);
  const length = lengthOf(along) || 1;
  const side = { x: -along.y / length * halfWidth, y: along.x / length * halfWidth };
  const r2 = `${halfWidth} ${halfWidth} 0 0 0`;
  return `M ${at2(add(from, side))} L ${at2(add(to, side))} A ${r2} ${at2(subtract(to, side))} L ${at2(
    subtract(from, side)
  )} A ${r2} ${at2(add(from, side))} Z`;
}
function roundedRectPath2(left, top, width, height, radius) {
  const r2 = Math.min(radius, width / 2, height / 2);
  const arc = `A ${r2} ${r2} 0 0 1`;
  const right = left + width;
  const bottom = top + height;
  return [
    `M ${at2({ x: left + r2, y: top })}`,
    `L ${at2({ x: right - r2, y: top })} ${arc} ${at2({ x: right, y: top + r2 })}`,
    `L ${at2({ x: right, y: bottom - r2 })} ${arc} ${at2({ x: right - r2, y: bottom })}`,
    `L ${at2({ x: left + r2, y: bottom })} ${arc} ${at2({ x: left, y: bottom - r2 })}`,
    `L ${at2({ x: left, y: top + r2 })} ${arc} ${at2({ x: left + r2, y: top })} Z`
  ].join(" ");
}
var polygonPath = (points) => `M ${points.map(at2).join(" L ")} Z`;
function resolvePaletteToken2(palette, token) {
  const value = token.split(".").reduce(
    (node, key) => node !== null && typeof node === "object" ? node[key] : void 0,
    palette
  );
  return typeof value === "string" ? value : void 0;
}
function raiseBar(puppet, rise) {
  if (rise === 0) return puppet;
  const up = (point) => ({ x: point.x, y: point.y - rise });
  return {
    ...puppet,
    attachments: puppet.attachments.map((attachment) => ({
      ...attachment,
      bar: up(attachment.bar)
    })),
    bar: {
      ...puppet.bar,
      grip: up(puppet.bar.grip),
      shapes: puppet.bar.shapes.map((shape) => ({ ...shape, d: shiftPath(shape.d, -rise) }))
    }
  };
}
function shiftPath(d, dy) {
  const tokens = d.split(/\s+/);
  const out = [];
  let command = "";
  let index = 0;
  tokens.forEach((token) => {
    if (/^[MLAZ]$/.test(token)) {
      command = token;
      index = 0;
      out.push(token);
      return;
    }
    const slot = command === "A" ? index % 7 : index % 2;
    const isY = command === "A" ? slot === 6 : slot === 1;
    out.push(isY ? String(roundForSvg(Number(token) + dy)) : token);
    index += 1;
  });
  return out.join(" ");
}
var puppetViewBox = (puppet) => `${-puppet.width / 2} ${-puppet.height} ${puppet.width} ${puppet.height}`;

// src/components/section/feature-flow/panels/_shared/marionette-rig/marionette-rig.tsx
var import_jsx_runtime67 = require("react/jsx-runtime");
var MarionetteRig = import_react68.default.forwardRef(
  function MarionetteRig2({
    puppet,
    perform = false,
    idle = true,
    idlePhase = 0,
    barTilt = 0,
    barPlacement = "offscreen",
    stringColor = MARIONETTE_RIG_STRING_COLOR,
    stringWidth = MARIONETTE_RIG_STRING_WIDTH,
    sx,
    ...other
  }, ref) {
    const still = (0, import_framer_motion25.useReducedMotionConfig)() ?? false;
    const theme = (0, import_styles16.useTheme)();
    const palette = theme.vars?.palette ?? theme.palette;
    const colorOf = (token) => resolvePaletteToken2(palette, token) ?? MARIONETTE_RIG_FALLBACK_COLOR;
    const restPose = (0, import_react68.useMemo)(
      () => poseMarionetteRig(puppet, restMarionetteRigState(puppet), MARIONETTE_RIG_REST_BAR),
      [puppet]
    );
    const partRefs = (0, import_react68.useRef)({});
    const stringRefs = (0, import_react68.useRef)({});
    const barGroupRef = (0, import_react68.useRef)(null);
    const live = (0, import_react68.useRef)({ idle, idlePhase, barTilt });
    live.current = { idle, idlePhase, barTilt };
    const beatRequested = (0, import_react68.useRef)(false);
    (0, import_react68.useEffect)(() => {
      if (perform && !still) beatRequested.current = true;
    }, [perform, still]);
    (0, import_react68.useEffect)(() => {
      if (still) return void 0;
      let state = restMarionetteRigState(puppet);
      let beatStart = null;
      let last = null;
      let origin = null;
      let frameId = 0;
      const paint = (time, seconds) => {
        if (beatStart !== null && isBeatOver(puppet, beatStart, time)) beatStart = null;
        if (beatRequested.current && beatStart === null) beatStart = time;
        beatRequested.current = false;
        const clock = {
          time,
          idle: live.current.idle,
          idlePhase: live.current.idlePhase,
          beatStart,
          tilt: live.current.barTilt
        };
        const bar = rigBarPose(puppet, clock);
        state = stepMarionetteRig(puppet, state, bar, seconds);
        const pose = poseMarionetteRig(puppet, state, bar);
        puppet.parts.forEach((part) => {
          const element = partRefs.current[part.id];
          const move = pose.parts[part.id];
          const transform = move ? toSvgTransform(move) : void 0;
          if (!element) return;
          if (transform) element.setAttribute("transform", transform);
          else element.removeAttribute("transform");
        });
        pose.strings.forEach((string) => {
          const line = stringRefs.current[string.id];
          if (!line) return;
          line.setAttribute("x1", String(roundForSvg(string.from.x)));
          line.setAttribute("y1", String(roundForSvg(string.from.y)));
          line.setAttribute("x2", String(roundForSvg(string.to.x)));
          line.setAttribute("y2", String(roundForSvg(string.to.y)));
        });
        const barGroup = barGroupRef.current;
        const barTransform2 = toSvgTransform(pose.bar);
        if (barGroup) {
          if (barTransform2) barGroup.setAttribute("transform", barTransform2);
          else barGroup.removeAttribute("transform");
        }
      };
      const frame = (now) => {
        origin ?? (origin = now);
        const time = (now - origin) / 1e3;
        const seconds = last === null ? 0 : (now - last) / 1e3;
        last = now;
        paint(time, seconds);
        frameId = requestAnimationFrame(frame);
      };
      frameId = requestAnimationFrame(frame);
      return () => cancelAnimationFrame(frameId);
    }, [puppet, still]);
    const shapes = (list) => list.map((shape, index) => /* @__PURE__ */ (0, import_jsx_runtime67.jsx)("path", { d: shape.d, fill: colorOf(shape.color) }, index));
    return /* @__PURE__ */ (0, import_jsx_runtime67.jsxs)(
      import_Box44.default,
      {
        component: "svg",
        ref,
        viewBox: puppetViewBox(puppet),
        "aria-hidden": "true",
        focusable: "false",
        sx: [marionetteRigRootSx, ...Array.isArray(sx) ? sx : [sx]],
        ...other,
        children: [
          barPlacement === "visible" && /* @__PURE__ */ (0, import_jsx_runtime67.jsx)("g", { ref: barGroupRef, "data-marionette-bar": true, children: shapes(puppet.bar.shapes) }),
          puppet.parts.map((part) => /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(
            "g",
            {
              ref: (element) => {
                partRefs.current[part.id] = element;
              },
              "data-marionette-part": part.id,
              children: shapes(part.shapes)
            },
            part.id
          )),
          restPose.strings.map((string) => /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(
            "line",
            {
              ref: (element) => {
                stringRefs.current[string.id] = element;
              },
              "data-marionette-string": string.id,
              x1: roundForSvg(string.from.x),
              y1: roundForSvg(string.from.y),
              x2: roundForSvg(string.to.x),
              y2: roundForSvg(string.to.y),
              stroke: colorOf(stringColor),
              strokeWidth: stringWidth,
              strokeLinecap: "round",
              vectorEffect: "non-scaling-stroke"
            },
            string.id
          ))
        ]
      }
    );
  }
);
MarionetteRig.displayName = "MarionetteRig";

// src/components/section/feature-flow/panels/_shared/marionette-rig/puppets.ts
function airplaneBar(rail, span, drop) {
  return {
    grip: { x: 0, y: rail },
    shapes: [
      { d: limbPath({ x: -span, y: rail }, { x: span, y: rail }, 1.2), color: "grey.700" },
      {
        d: limbPath({ x: -span, y: rail }, { x: -span - 2, y: rail + drop }, 1.2),
        color: "grey.700"
      },
      {
        d: limbPath({ x: span, y: rail }, { x: span + 2, y: rail + drop }, 1.2),
        color: "grey.700"
      }
    ]
  };
}
var MARIONETTE_RIG_FIGURE = {
  width: 44,
  height: 100,
  parts: [
    {
      id: "torso",
      joint: { x: 0, y: -44 },
      shapes: [
        { d: roundedRectPath2(-12, -78, 24, 34, 6), color: "primary.main" },
        { d: roundedRectPath2(-12, -50, 24, 4, 1), color: "primary.dark" },
        {
          d: polygonPath([
            { x: -3, y: -78 },
            { x: 0, y: -70 },
            { x: 3, y: -78 }
          ]),
          color: "common.white"
        }
      ]
    },
    {
      id: "leftUpper",
      parent: "torso",
      joint: { x: -5, y: -44 },
      shapes: [{ d: limbPath({ x: -5, y: -44 }, { x: -14, y: -22 }, 3.2), color: "grey.800" }]
    },
    {
      id: "leftLower",
      parent: "leftUpper",
      joint: { x: -14, y: -22 },
      shapes: [
        { d: limbPath({ x: -14, y: -22 }, { x: -7, y: -3 }, 2.8), color: "grey.800" },
        { d: roundedRectPath2(-12, -4, 11, 4, 2), color: "grey.900" }
      ]
    },
    {
      id: "rightUpper",
      parent: "torso",
      joint: { x: 5, y: -44 },
      shapes: [{ d: limbPath({ x: 5, y: -44 }, { x: 14, y: -22 }, 3.2), color: "grey.800" }]
    },
    {
      id: "rightLower",
      parent: "rightUpper",
      joint: { x: 14, y: -22 },
      shapes: [
        { d: limbPath({ x: 14, y: -22 }, { x: 7, y: -3 }, 2.8), color: "grey.800" },
        { d: roundedRectPath2(1, -4, 11, 4, 2), color: "grey.900" }
      ]
    },
    {
      id: "leftArm",
      parent: "torso",
      joint: { x: -13, y: -76 },
      shapes: [
        { d: limbPath({ x: -13, y: -76 }, { x: -18, y: -53 }, 3), color: "primary.dark" },
        { d: circlePath2({ x: -18, y: -50 }, 3.2), color: "warning.light" }
      ]
    },
    {
      id: "rightArm",
      parent: "torso",
      joint: { x: 13, y: -76 },
      shapes: [
        { d: limbPath({ x: 13, y: -76 }, { x: 18, y: -53 }, 3), color: "primary.dark" },
        { d: circlePath2({ x: 18, y: -50 }, 3.2), color: "warning.light" }
      ]
    },
    {
      id: "head",
      parent: "torso",
      joint: { x: 0, y: -80 },
      shapes: [
        { d: roundedRectPath2(-3, -84, 6, 6, 2), color: "warning.main" },
        { d: circlePath2({ x: 0, y: -91 }, 9), color: "warning.light" },
        { d: roundedRectPath2(-10, -101, 20, 6, 3), color: "error.main" }
      ]
    }
  ],
  legs: [
    {
      upper: "leftUpper",
      lower: "leftLower",
      foot: { x: -7, y: 0 },
      lift: { string: "leftKnee", slack: 2.5 }
    },
    {
      upper: "rightUpper",
      lower: "rightLower",
      foot: { x: 7, y: 0 },
      lift: { string: "rightKnee", slack: 2.5 }
    }
  ],
  attachments: [
    { id: "head", part: "head", point: { x: 0, y: -100 }, bar: { x: 0, y: -128 } },
    { id: "leftHand", part: "leftArm", point: { x: -18, y: -50 }, bar: { x: -18, y: -128 } },
    { id: "rightHand", part: "rightArm", point: { x: 18, y: -50 }, bar: { x: 18, y: -128 } },
    { id: "leftKnee", part: "leftUpper", point: { x: -14, y: -22 }, bar: { x: -20, y: -118 } },
    { id: "rightKnee", part: "rightUpper", point: { x: 14, y: -22 }, bar: { x: 20, y: -118 } }
  ],
  bar: airplaneBar(-128, 18, 10),
  follow: { x: 0.6, y: 1, lean: 0.3 },
  // A step: the bar tips to one side, so that knee's string lifts that foot, then to the other.
  perform: {
    duration: 1.8,
    keys: [
      { at: 0, x: 0, y: 0, tilt: 0 },
      { at: 0.22, x: 0, y: -2, tilt: 18 },
      { at: 0.42, x: 0, y: 0, tilt: 0 },
      { at: 0.64, x: 0, y: -2, tilt: -18 },
      { at: 0.84, x: 0, y: 0, tilt: 0 },
      { at: 1, x: 0, y: 0, tilt: 0 }
    ]
  }
};
var MARIONETTE_RIG_CAR = {
  width: 64,
  height: 36,
  parts: [
    {
      id: "body",
      joint: { x: 0, y: -10 },
      shapes: [
        { d: roundedRectPath2(-26, -22, 52, 14, 6), color: "primary.main" },
        {
          d: polygonPath([
            { x: -10, y: -22 },
            { x: -5, y: -35 },
            { x: 9, y: -35 },
            { x: 15, y: -22 }
          ]),
          color: "primary.dark"
        },
        {
          d: polygonPath([
            { x: -7, y: -24 },
            { x: -3, y: -33 },
            { x: 2, y: -33 },
            { x: 2, y: -24 }
          ]),
          color: "background.paper"
        },
        {
          d: polygonPath([
            { x: 5, y: -24 },
            { x: 5, y: -33 },
            { x: 8, y: -33 },
            { x: 12, y: -24 }
          ]),
          color: "background.paper"
        },
        { d: circlePath2({ x: -24, y: -15 }, 2.4), color: "warning.light" },
        { d: roundedRectPath2(22, -16, 5, 3, 1), color: "error.main" }
      ]
    },
    {
      id: "frontWheel",
      parent: "body",
      joint: { x: -14, y: -6 },
      wheel: { radius: 6 },
      shapes: [
        { d: circlePath2({ x: -14, y: -6 }, 6), color: "grey.900" },
        { d: circlePath2({ x: -14, y: -6 }, 2.6), color: "grey.400" },
        { d: limbPath({ x: -14, y: -6 }, { x: -14, y: -10.5 }, 0.9), color: "grey.400" }
      ]
    },
    {
      id: "rearWheel",
      parent: "body",
      joint: { x: 14, y: -6 },
      wheel: { radius: 6 },
      shapes: [
        { d: circlePath2({ x: 14, y: -6 }, 6), color: "grey.900" },
        { d: circlePath2({ x: 14, y: -6 }, 2.6), color: "grey.400" },
        { d: limbPath({ x: 14, y: -6 }, { x: 14, y: -10.5 }, 0.9), color: "grey.400" }
      ]
    }
  ],
  attachments: [
    { id: "front", part: "body", point: { x: -26, y: -16 }, bar: { x: -20, y: -96 } },
    { id: "roof", part: "body", point: { x: 2, y: -35 }, bar: { x: 0, y: -96 } },
    { id: "rear", part: "body", point: { x: 26, y: -16 }, bar: { x: 20, y: -96 } }
  ],
  bar: {
    grip: { x: 0, y: -96 },
    shapes: [{ d: limbPath({ x: -20, y: -96 }, { x: 20, y: -96 }, 1.2), color: "grey.700" }]
  },
  follow: { x: 1, y: 0, lean: 0 },
  // A roll: the bar slides along, the car follows a beat late and rolls on its wheels, then it settles.
  perform: {
    duration: 1.6,
    keys: [
      { at: 0, x: 0, y: 0, tilt: 0 },
      { at: 0.4, x: 26, y: 0, tilt: 0 },
      { at: 0.6, x: 26, y: 0, tilt: 0 },
      { at: 1, x: 0, y: 0, tilt: 0 }
    ]
  }
};

// src/components/section/feature-flow/panels/puppet-theatre/feature-flow-puppet-theatre-panel.const.ts
var PUPPET_THEATRE_WIDTH = 400;
var PUPPET_THEATRE_HEIGHT = 300;
var PUPPET_THEATRE_PUPPET_SPAN = { from: 36, to: 364 };
var PUPPET_THEATRE_ROWS = [
  { upTo: 5, rows: [{ y: 252, scale: 1 }] },
  {
    upTo: 10,
    rows: [
      { y: 236, scale: 0.82 },
      { y: 272, scale: 1 }
    ]
  },
  {
    upTo: Infinity,
    rows: [
      { y: 224, scale: 0.7 },
      { y: 250, scale: 0.85 },
      { y: 276, scale: 1 }
    ]
  }
];
var PUPPET_THEATRE_PUPPET_UNIT = 0.34;
var PUPPET_THEATRE_BAR_CLEARANCE = 14;
var PUPPET_THEATRE_PUPPET_MIN_SIZE = 28;
var PUPPET_THEATRE_SWAY_PHASE_STEP = 0.618;
var PUPPET_THEATRE_PUPPET_KINDS = [
  "train",
  "car",
  "rocket",
  "figure",
  "tractor"
];
var PUPPET_THEATRE_KIND_RULES = [
  { kind: "rocket", pattern: /deploy|publish|canary|release|launch|ship|preview/ },
  { kind: "tractor", pattern: /(^|-)prs?(-|$)|merge|commit|wip|land|conflict/ },
  { kind: "train", pattern: /sync|sweep|chain|ticket|standup|session|branch|status|context/ },
  {
    kind: "figure",
    pattern: /grill|question|query|ask|wait|research|triage|diagnos|review|audit|wiki|ingest|extract|capture|log|quote|vocab|writ|article|doc|note/
  },
  {
    kind: "car",
    pattern: /create|component|build|implement|migrate|port|scaffold|setup|prototype|tdd/
  }
];
var PUPPET_THEATRE_TONES = {
  skyHigh: { light: "secondary.light", dark: "grey.900" },
  skyMid: { light: "secondary.main", dark: "grey.800" },
  skyLow: { light: "warning.light", dark: "secondary.dark" },
  sun: { light: "background.paper", dark: "secondary.light" },
  cloud: { light: "background.paper", dark: "grey.700" },
  farMountain: { light: "warning.dark", dark: "grey.600" },
  nearMountain: { light: "primary.dark", dark: "grey.700" },
  field: { light: "secondary.dark", dark: "primary.dark" },
  fieldRow: { light: "secondary.main", dark: "primary.main" },
  foliage: { light: "primary.main", dark: "primary.main" },
  foliageDark: { light: "primary.dark", dark: "success.dark" },
  wood: { light: "grey.800", dark: "grey.500" },
  paper: { light: "background.paper", dark: "grey.300" },
  ink: { light: "grey.800", dark: "common.white" },
  accent: { light: "secondary.main", dark: "secondary.main" },
  accentWarm: { light: "error.main", dark: "error.main" },
  accentCool: { light: "info.main", dark: "info.main" }
};
var PUPPET_THEATRE_DEFAULT_TRIGGERS = ["hover", "focus"];
var PUPPET_THEATRE_PLACEHOLDER_PUPPETS = {
  figure: MARIONETTE_RIG_FIGURE,
  train: MARIONETTE_RIG_CAR,
  car: MARIONETTE_RIG_CAR,
  tractor: MARIONETTE_RIG_CAR,
  rocket: MARIONETTE_RIG_CAR
};
var PUPPET_THEATRE_FLOOR_TOP = 214;

// src/components/section/feature-flow/panels/puppet-theatre/feature-flow-puppet-theatre-panel.utils.ts
var clean = (value) => Number(value.toFixed(4));
function layoutPuppets(count) {
  if (count <= 0) return [];
  const { rows } = PUPPET_THEATRE_ROWS.find((tier) => count <= tier.upTo) ?? PUPPET_THEATRE_ROWS[PUPPET_THEATRE_ROWS.length - 1] ?? { rows: [] };
  const { from, to } = PUPPET_THEATRE_PUPPET_SPAN;
  const gap = (to - from) / (count + 1);
  return Array.from({ length: count }, (_, index) => {
    const row = rows[index % rows.length] ?? { y: PUPPET_THEATRE_HEIGHT, scale: 1 };
    return { x: from + gap * (index + 1), y: row.y, scale: row.scale };
  });
}
var hashName = (name) => [...name].reduce((hash, char) => hash * 31 + char.charCodeAt(0) >>> 0, 7);
function puppetKindFor(name) {
  const words = name.replace(/^\//, "").toLowerCase();
  const rule = PUPPET_THEATRE_KIND_RULES.find(({ pattern }) => pattern.test(words));
  if (rule) return rule.kind;
  return PUPPET_THEATRE_PUPPET_KINDS[hashName(words) % PUPPET_THEATRE_PUPPET_KINDS.length] ?? PUPPET_THEATRE_PUPPET_KINDS[0] ?? "car";
}
var puppetSwayPhase = (index) => index * PUPPET_THEATRE_SWAY_PHASE_STEP % 1;
var toTheatrePercent = (x, y) => ({
  left: `${clean(x / PUPPET_THEATRE_WIDTH * 100)}%`,
  top: `${clean(y / PUPPET_THEATRE_HEIGHT * 100)}%`
});
var toContainerHeight = (height) => `${clean(height / PUPPET_THEATRE_HEIGHT * 100)}cqh`;
var VIEWBOX_PER_CQH = PUPPET_THEATRE_HEIGHT / 100;
var puppetSizeInTheatre = (puppet, placement) => ({
  width: puppet.width * PUPPET_THEATRE_PUPPET_UNIT * placement.scale * VIEWBOX_PER_CQH,
  height: puppet.height * PUPPET_THEATRE_PUPPET_UNIT * placement.scale * VIEWBOX_PER_CQH
});
function barRiseFor(barHeight, placement) {
  const unit = PUPPET_THEATRE_PUPPET_UNIT * placement.scale * VIEWBOX_PER_CQH;
  const toFrameTop = placement.y / unit;
  return Math.max(0, toFrameTop + PUPPET_THEATRE_BAR_CLEARANCE - barHeight);
}
function resolvePuppetTheatreTone(palette, mode, tone) {
  const token = PUPPET_THEATRE_TONES[tone][mode];
  return resolvePaletteToken2(palette, token) ?? "currentColor";
}

// src/components/section/feature-flow/panels/puppet-theatre/feature-flow-puppet-theatre-panel.styles.ts
var paletteOf = (theme) => theme.vars?.palette ?? theme.palette;
var toneIn = (theme, scheme, name) => resolvePuppetTheatreTone(paletteOf(theme), scheme, name);
var toneStyle = (theme, property, name) => ({
  [property]: toneIn(theme, "light", name),
  ...theme.applyStyles("dark", { [property]: toneIn(theme, "dark", name) })
});
var featureFlowPuppetTheatrePanelRootSx = (theme) => ({
  position: { md: "sticky" },
  top: { md: FEATURE_FLOW_STAGE_PANEL_STICKY_TOP },
  width: "100%",
  aspectRatio: "4 / 3",
  maxWidth: "100%",
  borderRadius: 2,
  containerType: "size",
  ...toneStyle(theme, "color", "ink"),
  ...toneStyle(theme, "backgroundColor", "skyMid")
});
var featureFlowPuppetTheatreFloorSx = (theme) => ({
  position: "absolute",
  left: 0,
  right: 0,
  bottom: 0,
  top: `${PUPPET_THEATRE_FLOOR_TOP / PUPPET_THEATRE_HEIGHT * 100}%`,
  ...toneStyle(theme, "backgroundColor", "wood"),
  pointerEvents: "none"
});
var featureFlowPuppetTheatreListSx = {
  position: "absolute",
  inset: 0,
  m: 0,
  p: 0,
  listStyle: "none"
};
var featureFlowPuppetTheatrePuppetSlotSx = (slot) => {
  const width = `max(${slot.width}cqh, ${PUPPET_THEATRE_PUPPET_MIN_SIZE}px)`;
  const height = `max(${slot.height}cqh, ${PUPPET_THEATRE_PUPPET_MIN_SIZE}px)`;
  return {
    position: "absolute",
    left: slot.left,
    top: slot.top,
    width,
    height,
    ml: `calc(${width} / -2)`,
    mt: `calc(${height} * -1)`,
    zIndex: slot.active ? 3 : 1
  };
};
var featureFlowPuppetTheatrePuppetHitSx = (theme) => ({
  position: "relative",
  width: "100%",
  height: "100%",
  color: "inherit",
  outline: "none",
  cursor: "pointer",
  "& > a, & > *:not(svg):not(span)": {
    position: "absolute",
    inset: 0,
    outline: "none"
  },
  "&:has(:focus-visible), &:focus-visible": { ...resolveInteractiveStates(theme).focusRing }
});
var featureFlowPuppetTheatreRigSx = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%"
};
var featureFlowPuppetTheatreSequenceSx = (theme) => ({
  position: "absolute",
  inset: 0,
  pointerEvents: "none",
  ...toneStyle(theme, "color", "accent")
});
var featureFlowPuppetTheatreTextSx = {
  position: "absolute",
  top: { xs: 16, sm: 24 },
  left: { xs: 16, sm: 24 },
  maxWidth: "58%",
  display: "flex",
  flexDirection: "column",
  gap: 0.75,
  pointerEvents: "none"
};
var featureFlowPuppetTheatreTitleSx = (theme) => ({
  ...toneStyle(theme, "color", "ink")
});
var featureFlowPuppetTheatreDescriptionSx = (theme) => ({
  ...toneStyle(theme, "color", "ink"),
  opacity: 0.85
});
var featureFlowPuppetTheatreHintSx = (theme) => ({
  position: "absolute",
  left: { xs: 16, sm: 24 },
  bottom: { xs: 12, sm: 16 },
  maxWidth: "82%",
  ...toneStyle(theme, "color", "paper"),
  letterSpacing: "0.04em",
  pointerEvents: "none"
});

// src/components/section/feature-flow/panels/puppet-theatre/feature-flow-puppet-theatre-panel.tsx
var import_jsx_runtime68 = require("react/jsx-runtime");
function backdropLayers(colorOf, gradientId) {
  const svg = (children) => /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(
    "svg",
    {
      viewBox: `0 0 ${PUPPET_THEATRE_WIDTH} ${PUPPET_THEATRE_HEIGHT}`,
      preserveAspectRatio: "none",
      width: "100%",
      height: "100%",
      "aria-hidden": "true",
      focusable: "false",
      children
    }
  );
  return [
    {
      content: svg(
        /* @__PURE__ */ (0, import_jsx_runtime68.jsxs)(import_jsx_runtime68.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime68.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime68.jsxs)("linearGradient", { id: gradientId, x1: "0", y1: "0", x2: "0", y2: "1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime68.jsx)("stop", { offset: "0", stopColor: colorOf("skyHigh") }),
            /* @__PURE__ */ (0, import_jsx_runtime68.jsx)("stop", { offset: "0.55", stopColor: colorOf("skyMid") }),
            /* @__PURE__ */ (0, import_jsx_runtime68.jsx)("stop", { offset: "1", stopColor: colorOf("skyLow") })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(
            "rect",
            {
              width: PUPPET_THEATRE_WIDTH,
              height: PUPPET_THEATRE_HEIGHT,
              fill: `url(#${gradientId})`
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime68.jsx)("circle", { cx: "292", cy: "146", r: "24", fill: colorOf("sun"), opacity: "0.9" })
        ] })
      )
    },
    {
      content: svg(
        /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(
          "path",
          {
            d: "M0 200 L48 150 L96 182 L160 128 L232 186 L300 140 L360 176 L400 152 L400 300 L0 300 Z",
            fill: colorOf("farMountain"),
            opacity: "0.85"
          }
        )
      )
    },
    {
      content: svg(
        /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(
          "path",
          {
            d: "M0 224 L70 178 L140 214 L214 170 L290 218 L350 190 L400 208 L400 300 L0 300 Z",
            fill: colorOf("nearMountain")
          }
        )
      )
    },
    {
      content: svg(
        /* @__PURE__ */ (0, import_jsx_runtime68.jsx)("path", { d: "M0 236 Q100 214 200 226 T400 222 L400 300 L0 300 Z", fill: colorOf("field") })
      )
    }
  ];
}
var FeatureFlowPuppetTheatrePanel = import_react69.default.forwardRef(function FeatureFlowPuppetTheatrePanel2({
  item,
  isExpanded,
  renderLink = renderDefaultFeatureFlowCardLink,
  renderAdornment,
  collapsedHint,
  expandedHint,
  titleComponent = FEATURE_FLOW_STAGE_PANEL_TITLE_COMPONENT,
  mode,
  interaction,
  // Declared options that are not built yet: accepted, so they never reach the DOM.
  timeOfDay: _timeOfDay,
  atmosphere: _atmosphere,
  cloudStyle: _cloudStyle,
  stage: _stage,
  sx,
  ...other
}, ref) {
  const theme = (0, import_styles17.useTheme)();
  const gradientId = (0, import_react69.useId)();
  const frameRef = (0, import_react69.useRef)(null);
  const rootRef = (0, import_utils7.useForkRef)(ref, frameRef);
  const [active, setActive] = (0, import_react69.useState)(null);
  const activePuppet = active?.stage === item.title ? active.index : null;
  const labelOpen = activePuppet !== null && !active?.dismissed;
  const activate = (index) => setActive(
    (current) => current?.stage === item.title && current.index === index ? current : { stage: item.title, index, dismissed: false }
  );
  const deactivate = (index) => setActive((current) => current?.index === index ? null : current);
  (0, import_react69.useEffect)(() => {
    if (!labelOpen) return void 0;
    const dismissLabelOnEscape = (event) => {
      if (event.key !== "Escape") return;
      setActive((current) => current ? { ...current, dismissed: true } : current);
    };
    document.addEventListener("keydown", dismissLabelOnEscape);
    return () => document.removeEventListener("keydown", dismissLabelOnEscape);
  }, [labelOpen]);
  const triggers = interaction?.triggers ?? PUPPET_THEATRE_DEFAULT_TRIGGERS;
  const triggeredBy = (trigger) => triggers.includes(trigger);
  const cards = (0, import_react69.useMemo)(() => item.highlightCards ?? [], [item.highlightCards]);
  const placements = (0, import_react69.useMemo)(() => layoutPuppets(cards.length), [cards.length]);
  const puppets = (0, import_react69.useMemo)(
    () => cards.map((card, index) => {
      const placement = placements[index] ?? { x: 0, y: PUPPET_THEATRE_HEIGHT, scale: 1 };
      const puppet = PUPPET_THEATRE_PLACEHOLDER_PUPPETS[puppetKindFor(card.title)];
      const raised = raiseBar(puppet, barRiseFor(-puppet.bar.grip.y, placement));
      return { puppet: raised, placement, size: puppetSizeInTheatre(puppet, placement) };
    }),
    [cards, placements]
  );
  const { mode: colorMode, systemMode } = (0, import_styles17.useColorScheme)();
  const scheme = (colorMode === "system" ? systemMode : colorMode) ?? "light";
  const palette = theme.vars?.palette ?? theme.palette;
  const colorOf = (name) => resolvePuppetTheatreTone(palette, scheme, name);
  const layers = (0, import_react69.useMemo)(
    () => backdropLayers(colorOf, `puppet-theatre-sky-${gradientId}`),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [palette, scheme, gradientId]
  );
  const staticMode = mode?.kind === "travelling" ? void 0 : mode;
  const pointer = mode?.kind === "travelling" ? false : staticMode?.pointer ?? true;
  const drift = mode?.kind === "travelling" ? true : staticMode?.drift ?? true;
  const hint = useFeatureFlowPanelHint(isExpanded, collapsedHint, expandedHint);
  const sequencePoints = puppets.map(({ placement, size }) => ({
    x: placement.x,
    y: placement.y - size.height / 2
  }));
  return /* @__PURE__ */ (0, import_jsx_runtime68.jsxs)(
    ParallaxScene,
    {
      ref: rootRef,
      layers,
      pointer,
      drift,
      scroll: false,
      sx: [featureFlowPuppetTheatrePanelRootSx, ...Array.isArray(sx) ? sx : [sx]],
      ...other,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(import_Box45.default, { sx: featureFlowPuppetTheatreFloorSx, "aria-hidden": "true" }),
        item.ordered && /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(import_Box45.default, { sx: featureFlowPuppetTheatreSequenceSx, children: /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(
          SequenceMarkers,
          {
            points: sequencePoints,
            width: PUPPET_THEATRE_WIDTH,
            height: PUPPET_THEATRE_HEIGHT,
            ordered: true
          }
        ) }),
        cards.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(import_Box45.default, { component: item.ordered ? "ol" : "ul", sx: featureFlowPuppetTheatreListSx, children: cards.map((card, index) => {
          const built = puppets[index];
          if (!built) return null;
          const isActive = activePuppet === index;
          const label = /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(
            SkillLabel,
            {
              card,
              open: isActive && labelOpen,
              frameRef,
              adornment: renderAdornment?.(card)
            }
          );
          return /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(
            import_Box45.default,
            {
              component: "li",
              sx: featureFlowPuppetTheatrePuppetSlotSx({
                ...toTheatrePercent(built.placement.x, built.placement.y),
                width: parseFloat(toContainerHeight(built.size.width)),
                height: parseFloat(toContainerHeight(built.size.height)),
                active: isActive
              }),
              onMouseEnter: triggeredBy("hover") ? () => activate(index) : void 0,
              onMouseLeave: triggeredBy("hover") ? () => deactivate(index) : void 0,
              onFocus: triggeredBy("focus") ? () => activate(index) : void 0,
              onBlur: triggeredBy("focus") ? () => deactivate(index) : void 0,
              onClick: triggeredBy("click") ? () => activate(index) : void 0,
              children: /* @__PURE__ */ (0, import_jsx_runtime68.jsxs)(import_Box45.default, { sx: featureFlowPuppetTheatrePuppetHitSx, ...!card.href && { tabIndex: 0 }, children: [
                /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(
                  MarionetteRig,
                  {
                    puppet: built.puppet,
                    perform: isActive,
                    idlePhase: puppetSwayPhase(index),
                    sx: featureFlowPuppetTheatreRigSx
                  }
                ),
                card.href ? renderLink({
                  href: resolveSafeHref(card.href),
                  card,
                  children: label
                }) : label
              ] })
            },
            card.title
          );
        }) }),
        /* @__PURE__ */ (0, import_jsx_runtime68.jsxs)(import_Box45.default, { sx: featureFlowPuppetTheatreTextSx, children: [
          /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(import_Typography18.default, { variant: "h4", component: titleComponent, sx: featureFlowPuppetTheatreTitleSx, children: item.title }),
          /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(import_Typography18.default, { variant: "body2", sx: featureFlowPuppetTheatreDescriptionSx, children: item.description })
        ] }),
        hint !== null && /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(import_Typography18.default, { variant: "caption", component: "p", sx: featureFlowPuppetTheatreHintSx, children: hint })
      ]
    }
  );
});
FeatureFlowPuppetTheatrePanel.displayName = "FeatureFlowPuppetTheatrePanel";

// src/components/section/integrations-showcase/integrations-showcase-section.tsx
var import_react72 = __toESM(require("react"), 1);
var import_framer_motion26 = require("framer-motion");
var import_Box48 = __toESM(require("@mui/material/Box"), 1);
var import_Grid3 = __toESM(require("@mui/material/Grid"), 1);

// src/components/motion/variants/scale/scale.ts
var scale = (direction, options = {}) => {
  const key = `scale${direction.replace(/in|out/, "")}`;
  const hidden = { [key]: 0, opacity: 0 };
  const shown = { [key]: 1, opacity: 1 };
  const [start, end] = isEntering(direction) ? [hidden, shown] : [shown, hidden];
  return {
    initial: start,
    animate: { ...end, transition: transitionEnter(options.transitionIn) },
    exit: { ...start, transition: transitionExit(options.transitionOut) }
  };
};

// src/components/section/integrations-showcase/decorative-line/decorative-line.tsx
var import_react70 = __toESM(require("react"), 1);
var import_Box46 = __toESM(require("@mui/material/Box"), 1);

// src/components/section/integrations-showcase/decorative-line/decorative-line.styles.ts
var decorativeLineSx = (theme) => ({
  position: "absolute",
  color: theme.vars.palette.divider,
  pointerEvents: "none"
});

// src/components/section/integrations-showcase/decorative-line/decorative-line.tsx
var import_jsx_runtime69 = require("react/jsx-runtime");
var IntegrationsShowcaseLine = import_react70.default.forwardRef(
  function IntegrationsShowcaseLine2({ vertical, sx, ...other }, ref) {
    return /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(
      import_Box46.default,
      {
        ref,
        component: "svg",
        "aria-hidden": "true",
        width: vertical ? "2" : "64",
        height: vertical ? "64" : "2",
        viewBox: vertical ? "0 0 2 64" : "0 0 64 2",
        sx: [decorativeLineSx, ...Array.isArray(sx) ? sx : [sx]],
        ...other,
        children: vertical ? /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(
          "line",
          {
            x1: "1",
            y1: "0",
            x2: "1",
            y2: "64",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeDasharray: "3 4"
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(
          "line",
          {
            x1: "0",
            y1: "1",
            x2: "64",
            y2: "1",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeDasharray: "3 4"
          }
        )
      }
    );
  }
);
IntegrationsShowcaseLine.displayName = "IntegrationsShowcaseLine";

// src/components/section/integrations-showcase/decorative-dot/decorative-dot.tsx
var import_react71 = __toESM(require("react"), 1);
var import_Box47 = __toESM(require("@mui/material/Box"), 1);

// src/components/section/integrations-showcase/decorative-dot/decorative-dot.styles.ts
var decorativeDotSx = (theme) => ({
  position: "absolute",
  color: theme.vars.palette.divider,
  pointerEvents: "none"
});

// src/components/section/integrations-showcase/decorative-dot/decorative-dot.tsx
var import_jsx_runtime70 = require("react/jsx-runtime");
var IntegrationsShowcaseDot = import_react71.default.forwardRef(
  function IntegrationsShowcaseDot2({ sx, ...other }, ref) {
    return /* @__PURE__ */ (0, import_jsx_runtime70.jsx)(
      import_Box47.default,
      {
        ref,
        component: "svg",
        "aria-hidden": "true",
        width: "8",
        height: "8",
        viewBox: "0 0 8 8",
        sx: [decorativeDotSx, ...Array.isArray(sx) ? sx : [sx]],
        ...other,
        children: /* @__PURE__ */ (0, import_jsx_runtime70.jsx)("circle", { cx: "4", cy: "4", r: "4", fill: "currentColor" })
      }
    );
  }
);
IntegrationsShowcaseDot.displayName = "IntegrationsShowcaseDot";

// src/components/section/integrations-showcase/integrations-showcase-section.const.ts
var INTEGRATIONS_SHOWCASE_COLUMN_GAP_MD = 6;
var INTEGRATIONS_SHOWCASE_ROW_GAP_XS = 4;
var INTEGRATIONS_SHOWCASE_IMAGE_MAX_WIDTH = 480;
var INTEGRATIONS_SHOWCASE_ACCENTS_PADDING = 32;
var INTEGRATIONS_SHOWCASE_DOT_OUTER_OPACITY = 0.5;
var INTEGRATIONS_SHOWCASE_DOT_INNER_OPACITY = 1;
var INTEGRATIONS_SHOWCASE_DOT_INNER_SIZE = 6;

// src/components/section/integrations-showcase/integrations-showcase-section.styles.ts
var integrationsShowcaseRootSx = {
  width: "100%",
  py: { xs: 8, md: 12 }
};
var integrationsShowcaseContentSx = {
  position: "relative"
};
var integrationsShowcaseGridSx = {
  alignItems: "center"
};
var integrationsShowcaseTextColumnSx = {
  maxWidth: 480
};
var integrationsShowcaseImageWrapperSx = {
  display: "flex",
  justifyContent: "center"
};
var integrationsShowcaseImageSx = {
  width: "100%",
  maxWidth: INTEGRATIONS_SHOWCASE_IMAGE_MAX_WIDTH,
  height: "auto",
  borderRadius: 2
};
var integrationsShowcaseAccentsSx = {
  display: { xs: "none", md: "flex" },
  position: "absolute",
  top: 0,
  bottom: 0,
  left: "50%",
  transform: "translateX(-50%)",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "space-between",
  py: `${INTEGRATIONS_SHOWCASE_ACCENTS_PADDING}px`
};
var integrationsShowcaseVerticalLineSx = {
  position: "absolute",
  top: 0,
  height: "100%"
};
var integrationsShowcaseDotOuterSx = {
  opacity: INTEGRATIONS_SHOWCASE_DOT_OUTER_OPACITY
};
var integrationsShowcaseDotInnerSx = {
  opacity: INTEGRATIONS_SHOWCASE_DOT_INNER_OPACITY,
  width: INTEGRATIONS_SHOWCASE_DOT_INNER_SIZE,
  height: INTEGRATIONS_SHOWCASE_DOT_INNER_SIZE
};
var integrationsShowcaseDotSpacerSx = {
  flexGrow: 1
};
var integrationsShowcaseGridSpacing = {
  columnSpacing: { xs: 0, md: INTEGRATIONS_SHOWCASE_COLUMN_GAP_MD },
  rowSpacing: { xs: INTEGRATIONS_SHOWCASE_ROW_GAP_XS, md: 0 }
};
var integrationsShowcaseTextColumnSize = { xs: 12, md: 6, lg: 5 };
var integrationsShowcaseImageColumnSize = { xs: 12, md: 6, lg: 7 };

// src/components/section/integrations-showcase/integrations-showcase-section.tsx
var import_jsx_runtime71 = require("react/jsx-runtime");
var IntegrationsShowcaseSection = import_react72.default.forwardRef(function IntegrationsShowcaseSection2({ caption, title, txtGradient, description, image, sx, ...other }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime71.jsx)(
    import_Box48.default,
    {
      ref,
      component: "section",
      sx: [integrationsShowcaseRootSx, ...Array.isArray(sx) ? sx : [sx]],
      ...other,
      children: /* @__PURE__ */ (0, import_jsx_runtime71.jsxs)(MotionViewport, { sx: integrationsShowcaseContentSx, children: [
        /* @__PURE__ */ (0, import_jsx_runtime71.jsxs)(
          import_Box48.default,
          {
            component: import_framer_motion26.m.div,
            variants: fade("in"),
            "aria-hidden": "true",
            sx: integrationsShowcaseAccentsSx,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime71.jsx)(IntegrationsShowcaseLine, { vertical: true, sx: integrationsShowcaseVerticalLineSx }),
              /* @__PURE__ */ (0, import_jsx_runtime71.jsx)(IntegrationsShowcaseDot, { sx: integrationsShowcaseDotOuterSx }),
              /* @__PURE__ */ (0, import_jsx_runtime71.jsx)(IntegrationsShowcaseDot, { sx: integrationsShowcaseDotInnerSx }),
              /* @__PURE__ */ (0, import_jsx_runtime71.jsx)(import_Box48.default, { sx: integrationsShowcaseDotSpacerSx }),
              /* @__PURE__ */ (0, import_jsx_runtime71.jsx)(IntegrationsShowcaseDot, { sx: integrationsShowcaseDotInnerSx }),
              /* @__PURE__ */ (0, import_jsx_runtime71.jsx)(IntegrationsShowcaseDot, { sx: integrationsShowcaseDotOuterSx })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime71.jsxs)(import_Grid3.default, { container: true, sx: integrationsShowcaseGridSx, ...integrationsShowcaseGridSpacing, children: [
          /* @__PURE__ */ (0, import_jsx_runtime71.jsx)(import_Grid3.default, { size: integrationsShowcaseTextColumnSize, children: /* @__PURE__ */ (0, import_jsx_runtime71.jsx)(import_Box48.default, { sx: integrationsShowcaseTextColumnSx, children: /* @__PURE__ */ (0, import_jsx_runtime71.jsx)(
            SectionTitle,
            {
              caption,
              title,
              txtGradient,
              description
            }
          ) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime71.jsx)(import_Grid3.default, { size: integrationsShowcaseImageColumnSize, children: /* @__PURE__ */ (0, import_jsx_runtime71.jsx)(import_Box48.default, { sx: integrationsShowcaseImageWrapperSx, children: /* @__PURE__ */ (0, import_jsx_runtime71.jsx)(
            import_Box48.default,
            {
              component: import_framer_motion26.m.img,
              variants: scale("in"),
              src: image.src,
              alt: image.alt,
              sx: integrationsShowcaseImageSx
            }
          ) }) })
        ] })
      ] })
    }
  );
});
IntegrationsShowcaseSection.displayName = "IntegrationsShowcaseSection";

// src/components/section/testimonials-wall/testimonials-wall-section.tsx
var import_react74 = __toESM(require("react"), 1);
var import_framer_motion27 = require("framer-motion");
var import_Box50 = __toESM(require("@mui/material/Box"), 1);
var import_Grid4 = __toESM(require("@mui/material/Grid"), 1);
var import_Button5 = __toESM(require("@mui/material/Button"), 1);
var import_Masonry = __toESM(require("@mui/lab/Masonry"), 1);

// src/components/section/testimonials-wall/card/card.tsx
var import_react73 = __toESM(require("react"), 1);
var import_Box49 = __toESM(require("@mui/material/Box"), 1);
var import_Link7 = __toESM(require("@mui/material/Link"), 1);
var import_Avatar = __toESM(require("@mui/material/Avatar"), 1);
var import_Typography19 = __toESM(require("@mui/material/Typography"), 1);

// src/components/section/testimonials-wall/testimonials-wall-section.utils.ts
function formatTestimonialWallDate(date) {
  const parsed = date instanceof Date ? date : new Date(date);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric"
  }).format(parsed);
}

// src/components/section/testimonials-wall/card/card.const.ts
var TESTIMONIALS_WALL_DEFAULT_SOURCE_LABEL = "View source";
var TESTIMONIALS_WALL_CARD_OVERLAY_ALPHA = 0.08;
var TESTIMONIALS_WALL_QUOTE_MARK_SIZE = 36;

// src/components/section/testimonials-wall/card/icons.tsx
var import_jsx_runtime72 = require("react/jsx-runtime");
var QUOTE_MARK_ICON = /* @__PURE__ */ (0, import_jsx_runtime72.jsx)(
  "svg",
  {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    "aria-hidden": "true",
    focusable: "false",
    width: "100%",
    height: "100%",
    children: /* @__PURE__ */ (0, import_jsx_runtime72.jsxs)("g", { fill: "currentColor", children: [
      /* @__PURE__ */ (0, import_jsx_runtime72.jsx)("path", { d: "M9.6 6.7C6.6 7.8 4.6 10.2 4.6 13.4a3 3 0 1 0 2.2-2.9c.2-1.8 1.4-3.2 3.4-4z" }),
      /* @__PURE__ */ (0, import_jsx_runtime72.jsx)("path", { d: "M18.6 6.7c-3 1.1-5 3.5-5 6.7a3 3 0 1 0 2.2-2.9c.2-1.8 1.4-3.2 3.4-4z" })
    ] })
  }
);

// src/components/section/testimonials-wall/card/card.styles.ts
var import_styles18 = require("@mui/material/styles");
var cardSx = (hasBackground) => (theme) => {
  const shared = {
    p: 3,
    gap: 2,
    display: "flex",
    flexDirection: "column",
    borderRadius: 2
  };
  if (!hasBackground) {
    return { ...shared, bgcolor: "background.paper", color: "text.primary" };
  }
  const whiteColor = typeof theme.palette.common?.white === "string" ? theme.palette.common.white : "#ffffff";
  return {
    ...shared,
    bgcolor: (0, import_styles18.alpha)(whiteColor, TESTIMONIALS_WALL_CARD_OVERLAY_ALPHA),
    backdropFilter: "blur(6px)",
    WebkitBackdropFilter: "blur(6px)",
    color: "common.white"
  };
};
var cardQuoteMarkSx = {
  opacity: 0.48,
  lineHeight: 1,
  width: TESTIMONIALS_WALL_QUOTE_MARK_SIZE,
  height: TESTIMONIALS_WALL_QUOTE_MARK_SIZE,
  flexShrink: 0
};
var cardQuoteTextSx = {
  flexGrow: 1
};
var cardAttributionRowSx = {
  display: "flex",
  alignItems: "center",
  gap: 2,
  pt: 1
};
var cardAuthorNameSx = {
  color: "inherit"
};
var cardAuthorMetaSx = {
  color: "inherit",
  opacity: 0.72,
  display: "block",
  mt: 0.5
};
var cardSourceLinkSx = {
  display: "inline-flex",
  alignItems: "center",
  alignSelf: "flex-start",
  color: "inherit",
  typography: "caption",
  textDecorationColor: "currentcolor"
};

// src/components/section/testimonials-wall/card/card.tsx
var import_jsx_runtime73 = require("react/jsx-runtime");
var TestimonialsWallCard = import_react73.default.forwardRef(
  function TestimonialsWallCard2({ item, hasBackground = false, sx, ...other }, ref) {
    const formattedDate = formatTestimonialWallDate(item.date);
    const meta = [item.authorRole, formattedDate].filter(Boolean).join(" \u2022 ");
    return /* @__PURE__ */ (0, import_jsx_runtime73.jsxs)(
      import_Box49.default,
      {
        ref,
        component: "article",
        sx: [cardSx(hasBackground), ...Array.isArray(sx) ? sx : [sx]],
        ...other,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_Box49.default, { "aria-hidden": "true", sx: cardQuoteMarkSx, children: QUOTE_MARK_ICON }),
          /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_Typography19.default, { variant: "body2", sx: cardQuoteTextSx, children: item.quote }),
          /* @__PURE__ */ (0, import_jsx_runtime73.jsxs)(import_Box49.default, { sx: cardAttributionRowSx, children: [
            /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_Avatar.default, { alt: item.authorName, src: item.avatarSrc, children: item.authorName.charAt(0) }),
            /* @__PURE__ */ (0, import_jsx_runtime73.jsxs)(import_Box49.default, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_Typography19.default, { variant: "subtitle2", sx: cardAuthorNameSx, children: item.authorName }),
              meta && /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_Typography19.default, { variant: "caption", sx: cardAuthorMetaSx, children: meta })
            ] })
          ] }),
          item.sourceUrl && /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(
            import_Link7.default,
            {
              href: item.sourceUrl,
              target: "_blank",
              rel: "noopener noreferrer",
              sx: cardSourceLinkSx,
              children: item.sourceLabel ?? TESTIMONIALS_WALL_DEFAULT_SOURCE_LABEL
            }
          )
        ]
      }
    );
  }
);
TestimonialsWallCard.displayName = "TestimonialsWallCard";

// src/components/section/testimonials-wall/testimonials-wall-section.const.ts
var TESTIMONIALS_WALL_DEFAULT_COLUMNS = {
  xs: 1,
  sm: 2,
  md: 3,
  lg: 3,
  xl: 3
};
var TESTIMONIALS_WALL_DEFAULT_SPACING = 3;
var TESTIMONIALS_WALL_HEADING_MAX_WIDTH = 480;
var TESTIMONIALS_WALL_BOUNDED_HEADING_MAX_WIDTH = 420;
var TESTIMONIALS_WALL_SCRIM_ALPHA = 0.82;
var TESTIMONIALS_WALL_SECTION_DEFAULT_SOURCE_LABEL = "View source";

// src/components/section/testimonials-wall/testimonials-wall-section.styles.ts
var import_styles19 = require("@mui/material/styles");
var testimonialsWallRootSx = (backgroundImageUrl, boundedHeight) => (theme) => {
  const base = {
    width: "100%",
    py: { xs: 8, md: 12 },
    ...boundedHeight && {
      height: { md: boundedHeight },
      overflow: "hidden",
      py: { xs: 8, md: 0 }
    }
  };
  if (!backgroundImageUrl) {
    return base;
  }
  const scrimColor = typeof theme.palette.common?.black === "string" ? theme.palette.common.black : "#000000";
  const scrim = (0, import_styles19.alpha)(scrimColor, TESTIMONIALS_WALL_SCRIM_ALPHA);
  return {
    ...base,
    position: "relative",
    color: "common.white",
    backgroundImage: `linear-gradient(${scrim}, ${scrim}), url(${backgroundImageUrl})`,
    backgroundSize: "cover",
    backgroundPosition: "center"
  };
};
var testimonialsWallContentSx = (boundedHeight) => ({
  position: "relative",
  ...boundedHeight && { height: 1 }
});
var testimonialsWallGridSx = (boundedHeight) => ({
  alignItems: boundedHeight ? "center" : "flex-start",
  ...boundedHeight && {
    height: 1,
    justifyContent: { xs: "center", md: "space-between" }
  }
});
var testimonialsWallGridSpacing = (boundedHeight) => boundedHeight ? 3 : { xs: 4, md: 6 };
var testimonialsWallScrollableContentSx = (boundedHeight) => (theme) => boundedHeight ? {
  ...theme.mixins.hideScrollY,
  py: { md: 10 },
  height: { md: 1 },
  overflowY: { xs: "unset", md: "auto" }
} : {};
var testimonialsWallHeadingColumnSx = (boundedHeight) => ({
  maxWidth: {
    md: boundedHeight ? TESTIMONIALS_WALL_BOUNDED_HEADING_MAX_WIDTH : TESTIMONIALS_WALL_HEADING_MAX_WIDTH
  },
  ...boundedHeight && { textAlign: { xs: "center", md: "unset" } }
});
var testimonialsWallSourceButtonSx = (hasBackground) => (theme) => ({
  mt: 3,
  ...hasBackground && {
    boxShadow: theme.vars.customShadows.primary,
    "&:hover": { boxShadow: theme.vars.customShadows.primary }
  }
});
var testimonialsWallHeadingColumnSize = { xs: 12, md: 4 };
var testimonialsWallWithHeadingSize = { xs: 12, md: 8 };
var testimonialsWallFullWidthSize = { xs: 12 };
var testimonialsWallBoundedHeadingColumnSize = { xs: 10, md: 4 };
var testimonialsWallBoundedWithHeadingSize = { xs: 12, md: 7, lg: 6 };
var testimonialsWallAccentColorSx = {
  color: "primary.main",
  background: "none",
  WebkitBackgroundClip: "unset",
  backgroundClip: "unset",
  WebkitTextFillColor: "unset"
};
var testimonialsWallMasonrySx = {
  ml: 0
};
var testimonialsWallMasonryItemSx = {
  minHeight: "1px"
};

// src/components/section/testimonials-wall/testimonials-wall-section.tsx
var import_jsx_runtime74 = require("react/jsx-runtime");
var TestimonialsWallSection = import_react74.default.forwardRef(
  function TestimonialsWallSection2({
    caption,
    title,
    txtGradient,
    description,
    items,
    backgroundImageUrl,
    columns = TESTIMONIALS_WALL_DEFAULT_COLUMNS,
    spacing = TESTIMONIALS_WALL_DEFAULT_SPACING,
    sourceUrl,
    sourceLabel,
    sourceIcon,
    boundedHeight,
    sx,
    ...other
  }, ref) {
    const hasBackground = Boolean(backgroundImageUrl);
    const hasHeading = Boolean(title);
    const hasSource = Boolean(sourceUrl);
    const showHeadingColumn = hasHeading || hasSource;
    const headingColumnSize = boundedHeight ? testimonialsWallBoundedHeadingColumnSize : testimonialsWallHeadingColumnSize;
    const withHeadingSize = boundedHeight ? testimonialsWallBoundedWithHeadingSize : testimonialsWallWithHeadingSize;
    return /* @__PURE__ */ (0, import_jsx_runtime74.jsx)(
      PageSection,
      {
        ref,
        decoration: false,
        containerPy: 0,
        containerSx: boundedHeight ? { height: 1 } : void 0,
        sx: [
          testimonialsWallRootSx(backgroundImageUrl, boundedHeight),
          ...Array.isArray(sx) ? sx : [sx]
        ],
        ...other,
        children: /* @__PURE__ */ (0, import_jsx_runtime74.jsx)(MotionViewport, { viewport: { amount: "some" }, sx: testimonialsWallContentSx(boundedHeight), children: /* @__PURE__ */ (0, import_jsx_runtime74.jsxs)(
          import_Grid4.default,
          {
            container: true,
            spacing: testimonialsWallGridSpacing(boundedHeight),
            sx: testimonialsWallGridSx(boundedHeight),
            children: [
              showHeadingColumn && /* @__PURE__ */ (0, import_jsx_runtime74.jsx)(import_Grid4.default, { size: headingColumnSize, children: /* @__PURE__ */ (0, import_jsx_runtime74.jsxs)(import_Box50.default, { sx: testimonialsWallHeadingColumnSx(boundedHeight), children: [
                hasHeading && /* @__PURE__ */ (0, import_jsx_runtime74.jsx)(
                  SectionTitle,
                  {
                    caption,
                    title,
                    txtGradient,
                    description,
                    slotProps: hasBackground ? {
                      caption: { sx: { color: "inherit", opacity: 0.6 } },
                      title: { sx: { color: "inherit" } },
                      description: {
                        sx: (theme) => ({
                          ...theme.typography.body1,
                          color: "inherit",
                          fontWeight: theme.typography.fontWeightSemiBold
                        })
                      },
                      txtGradient: { sx: testimonialsWallAccentColorSx }
                    } : void 0
                  }
                ),
                sourceUrl && /* @__PURE__ */ (0, import_jsx_runtime74.jsx)(
                  import_Button5.default,
                  {
                    href: sourceUrl,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    variant: hasBackground ? "contained" : "outlined",
                    color: hasBackground ? "primary" : void 0,
                    startIcon: sourceIcon,
                    sx: testimonialsWallSourceButtonSx(hasBackground),
                    children: sourceLabel ?? TESTIMONIALS_WALL_SECTION_DEFAULT_SOURCE_LABEL
                  }
                )
              ] }) }),
              /* @__PURE__ */ (0, import_jsx_runtime74.jsx)(
                import_Grid4.default,
                {
                  size: showHeadingColumn ? withHeadingSize : testimonialsWallFullWidthSize,
                  sx: boundedHeight ? { height: 1 } : void 0,
                  children: /* @__PURE__ */ (0, import_jsx_runtime74.jsx)(import_Box50.default, { sx: testimonialsWallScrollableContentSx(boundedHeight), children: /* @__PURE__ */ (0, import_jsx_runtime74.jsx)(
                    import_Masonry.default,
                    {
                      columns,
                      spacing,
                      sx: testimonialsWallMasonrySx,
                      children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime74.jsx)(
                        import_Box50.default,
                        {
                          component: import_framer_motion27.m.div,
                          variants: fade("inUp"),
                          sx: testimonialsWallMasonryItemSx,
                          children: /* @__PURE__ */ (0, import_jsx_runtime74.jsx)(TestimonialsWallCard, { item, hasBackground })
                        },
                        item.id
                      ))
                    }
                  ) })
                }
              )
            ]
          }
        ) })
      }
    );
  }
);
TestimonialsWallSection.displayName = "TestimonialsWallSection";

// src/components/section/services-shell/services-shell.tsx
var import_react75 = __toESM(require("react"), 1);
var import_Box51 = __toESM(require("@mui/material/Box"), 1);
var import_jsx_runtime75 = require("react/jsx-runtime");
var ServicesShell = import_react75.default.forwardRef(
  function ServicesShell2({ children, sx, ...other }, ref) {
    const sxArray = Array.isArray(sx) ? sx : [sx];
    return /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(import_Box51.default, { ref, component: "section", sx: sxArray, ...other, children: /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(MotionViewport, { children: /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(SectionContainer, { children }) }) });
  }
);
ServicesShell.displayName = "ServicesShell";
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  AboutHeroSection,
  AnimatedHeroHeading,
  DIFF_MODAL_DEFAULT_COPY,
  DiffModal,
  FEATURE_FLOW_STAGE_PANEL_COLLAPSED_HINT,
  FEATURE_FLOW_STAGE_PANEL_EXPANDED_HINT,
  FaqAccordion,
  FaqSection,
  FeatureFlow,
  FeatureFlowConstellationPanel,
  FeatureFlowEngineRoomPanel,
  FeatureFlowPuppetTheatrePanel,
  FeatureFlowSection,
  FeatureFlowStagePanel,
  IntegrationsShowcaseSection,
  PROVENANCE_ICON_COLOR_VAR,
  PROVENANCE_ICON_DEFAULT_CHANGES_LABEL,
  PROVENANCE_ICON_DEFAULT_COPY,
  PROVENANCE_ICON_FOCUS_COLOR_VAR,
  PROVENANCE_ICON_HOVER_BG_VAR,
  ProvenanceIcon,
  ScrollParallaxHero,
  ScrollParallaxHeroSection,
  ServicesShell,
  TestimonialsWallSection,
  renderDefaultFeatureFlowCardAdornment,
  useScrollPercent,
  useTransformY
});
//# sourceMappingURL=section.cjs.map