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

// src/motion-index.ts
var motion_index_exports = {};
__export(motion_index_exports, {
  AnimatedTabPanel: () => AnimatedTabPanel,
  BreakdownCarouselView: () => BreakdownCarouselView,
  BreakdownExpandingView: () => BreakdownExpandingView,
  BreakdownStackedView: () => BreakdownStackedView,
  Cog: () => Cog,
  CogRing: () => CogRing,
  CogShape: () => CogShape,
  ConveyorBelt: () => ConveyorBelt,
  ConveyorBeltShape: () => ConveyorBeltShape,
  DIFF_MODAL_DEFAULT_COPY: () => DIFF_MODAL_DEFAULT_COPY,
  DetailPanel: () => DetailPanel,
  DetailPanelCardLink: () => DetailPanelCardLink,
  DiffModal: () => DiffModal,
  ExpandableRow: () => ExpandableRow,
  ExpandableRowList: () => ExpandableRowList,
  ExpandingPeriodStrip: () => ExpandingPeriodStrip,
  FeatureFlowCardAccordionList: () => FeatureFlowCardAccordionList,
  FloatingIconCloud: () => FloatingIconCloud,
  FloatingSideNav: () => FloatingSideNav,
  FloatingSubNav: () => FloatingSubNav,
  HeroBackground: () => HeroBackground,
  HeroButtonsRow: () => HeroButtonsRow,
  HighlightCarousel: () => HighlightCarousel,
  HorizontalScrollRail: () => HorizontalScrollRail,
  ImageCarousel: () => ImageCarousel,
  InteractiveHeroLogo: () => InteractiveHeroLogo,
  MeshFitAlert: () => MeshFitAlert,
  MotionContainer: () => MotionContainer,
  MotionViewport: () => MotionViewport,
  OUTCOME_PACKAGE_CORNER_RADIUS: () => OUTCOME_PACKAGE_CORNER_RADIUS,
  OUTCOME_PACKAGE_HEIGHT: () => OUTCOME_PACKAGE_HEIGHT,
  OUTCOME_PACKAGE_KINDS: () => OUTCOME_PACKAGE_KINDS,
  OUTCOME_PACKAGE_KIND_ORDER: () => OUTCOME_PACKAGE_KIND_ORDER,
  OUTCOME_PACKAGE_WIDTH: () => OUTCOME_PACKAGE_WIDTH,
  OutcomePackage: () => OutcomePackage,
  PROVENANCE_ICON_COLOR_VAR: () => PROVENANCE_ICON_COLOR_VAR,
  PROVENANCE_ICON_DEFAULT_CHANGES_LABEL: () => PROVENANCE_ICON_DEFAULT_CHANGES_LABEL,
  PROVENANCE_ICON_DEFAULT_COPY: () => PROVENANCE_ICON_DEFAULT_COPY,
  PROVENANCE_ICON_FOCUS_COLOR_VAR: () => PROVENANCE_ICON_FOCUS_COLOR_VAR,
  PROVENANCE_ICON_HOVER_BG_VAR: () => PROVENANCE_ICON_HOVER_BG_VAR,
  PageSubsectionIntro: () => PageSubsectionIntro,
  ProvenanceIcon: () => ProvenanceIcon,
  SIDE_NAV_BOTTOM: () => SIDE_NAV_BOTTOM,
  SIDE_NAV_BOTTOM_CLEARANCE: () => SIDE_NAV_BOTTOM_CLEARANCE,
  SIDE_NAV_COMPACT_ICON_SIZE: () => SIDE_NAV_COMPACT_ICON_SIZE,
  SIDE_NAV_COMPACT_ITEM_SIZE: () => SIDE_NAV_COMPACT_ITEM_SIZE,
  SIDE_NAV_COMPACT_LABEL_FONT_SIZE: () => SIDE_NAV_COMPACT_LABEL_FONT_SIZE,
  SIDE_NAV_HEIGHT: () => SIDE_NAV_HEIGHT,
  SIDE_NAV_ITEM_ICON_SIZE: () => SIDE_NAV_ITEM_ICON_SIZE,
  SIDE_NAV_SIDE_LEFT: () => SIDE_NAV_SIDE_LEFT,
  SIDE_NAV_SIDE_RIGHT_EDGE: () => SIDE_NAV_SIDE_RIGHT_EDGE,
  SIDE_NAV_SIDE_WIDTH: () => SIDE_NAV_SIDE_WIDTH,
  ScrollProgress: () => ScrollProgress,
  SectionTitleAnimated: () => SectionTitleAnimated,
  StickyImageColumn: () => StickyImageColumn,
  bounce: () => bounce,
  cogPlace: () => cogPlace,
  cogRingViewBox: () => cogRingViewBox,
  container: () => container,
  fade: () => fade,
  fitFlowTeeth: () => fitFlowTeeth,
  flip: () => flip,
  floatingSideNavColumnQuery: () => floatingSideNavColumnQuery,
  floatingSideNavShortColumnQuery: () => floatingSideNavShortColumnQuery,
  getSideNavCompactColumnHeight: () => getSideNavCompactColumnHeight,
  hover: () => hover,
  layoutCogRing: () => layoutCogRing,
  maxMeshToothThickness: () => maxMeshToothThickness,
  maxParentToothThickness: () => maxParentToothThickness,
  maxSkillCogs: () => maxSkillCogs,
  meshedToothThickness: () => meshedToothThickness,
  renderDefaultFeatureFlowCardAdornment: () => renderDefaultFeatureFlowCardAdornment,
  resolveCogRingFit: () => resolveCogRingFit,
  resolveToothFit: () => resolveToothFit,
  rotate: () => rotate,
  scale: () => scale,
  skillCogTeeth: () => skillCogTeeth,
  slide: () => slide,
  tap: () => tap,
  teethForRadius: () => teethForRadius,
  transitionEnter: () => transitionEnter,
  transitionExit: () => transitionExit,
  transitionHover: () => transitionHover,
  transitionTap: () => transitionTap,
  useScrollParallax: () => useScrollParallax,
  useScrollProgress: () => useScrollProgress,
  zoom: () => zoom
});
module.exports = __toCommonJS(motion_index_exports);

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
function travelOf(direction, distance) {
  return direction === "in" || direction === "out" ? 0 : SIGNS[direction] * distance;
}
function positionOf(direction, keys) {
  if (direction === "in" || direction === "out") return () => ({});
  const key = /Up|Down/.test(direction) ? keys.y : keys.x;
  return (value) => ({ [key]: value });
}

// src/components/motion/variants/fade/fade.const.ts
var FADE_DEFAULT_DISTANCE = 120;

// src/components/motion/variants/fade/fade.ts
var fade = (direction, options = {}) => {
  const away = travelOf(direction, options.distance ?? FADE_DEFAULT_DISTANCE);
  const at2 = positionOf(direction, { x: "x", y: "y" });
  const hidden = { ...at2(away), opacity: 0 };
  const shown = { ...at2(0), opacity: 1 };
  const [start, end] = isEntering(direction) ? [hidden, shown] : [shown, hidden];
  return {
    initial: start,
    animate: { ...end, transition: transitionEnter(options.transitionIn) },
    exit: { ...start, transition: transitionExit(options.transitionOut) }
  };
};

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

// src/components/motion/variants/slide/slide.const.ts
var SLIDE_DEFAULT_DISTANCE = 160;

// src/components/motion/variants/slide/slide.ts
var slide = (direction, options = {}) => {
  const away = travelOf(direction, options.distance ?? SLIDE_DEFAULT_DISTANCE);
  const at2 = positionOf(direction, { x: "x", y: "y" });
  const [start, end] = isEntering(direction) ? [at2(away), at2(0)] : [at2(0), at2(away)];
  return {
    initial: start,
    animate: { ...end, transition: transitionEnter(options.transitionIn) },
    exit: { ...start, transition: transitionExit(options.transitionOut) }
  };
};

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

// src/components/motion/variants/bounce/bounce.const.ts
var BOUNCE_DEFAULT_DISTANCE = 640;
var BOUNCE_IN_SCALE_KEYFRAMES = [0.4, 1.08, 0.96, 1.01, 1];
var BOUNCE_IN_OPACITY_KEYFRAMES = [0, 1, 1, 1, 1];
var BOUNCE_IN_STRETCH_KEYFRAMES = [2.5, 0.92, 0.97, 0.99, 1];
var BOUNCE_IN_SETTLE_OFFSETS = [20, -10, 3];
var BOUNCE_OUT_SCALE_KEYFRAMES = [0.95, 1.06, 0.4];
var BOUNCE_OUT_OPACITY_KEYFRAMES = [1, 1, 0];
var BOUNCE_OUT_STRETCH_KEYFRAMES = [0.98, 0.92, 2.5];
var BOUNCE_OUT_WINDUP = 18;

// src/components/motion/variants/bounce/bounce.ts
var SIDES = {
  Up: { axis: "y", stretch: "scaleY", enterFrom: 1, exitTo: -1 },
  Down: { axis: "y", stretch: "scaleY", enterFrom: -1, exitTo: 1 },
  Left: { axis: "x", stretch: "scaleX", enterFrom: -1, exitTo: -1 },
  Right: { axis: "x", stretch: "scaleX", enterFrom: 1, exitTo: 1 }
};
var enterFrom = (side, distance, transition) => {
  const { axis, stretch, enterFrom: sign } = SIDES[side];
  return {
    initial: {},
    animate: {
      [axis]: [sign * distance, ...BOUNCE_IN_SETTLE_OFFSETS.map((swing) => -sign * swing), 0],
      [stretch]: [...BOUNCE_IN_STRETCH_KEYFRAMES],
      opacity: [...BOUNCE_IN_OPACITY_KEYFRAMES],
      transition: transitionEnter(transition)
    }
  };
};
var exitTo = (side, distance, transition) => {
  const { axis, stretch, exitTo: sign } = SIDES[side];
  return {
    animate: {
      [axis]: [0, -sign * BOUNCE_OUT_WINDUP, sign * distance],
      [stretch]: [...BOUNCE_OUT_STRETCH_KEYFRAMES],
      opacity: [...BOUNCE_OUT_OPACITY_KEYFRAMES],
      transition: transitionExit(transition)
    }
  };
};
var bounce = (direction, options) => {
  const distance = options?.distance ?? BOUNCE_DEFAULT_DISTANCE;
  const transition = options?.transition;
  if (direction === "in") {
    return {
      initial: {},
      animate: {
        scale: [...BOUNCE_IN_SCALE_KEYFRAMES],
        opacity: [...BOUNCE_IN_OPACITY_KEYFRAMES],
        transition: transitionEnter(transition)
      }
    };
  }
  if (direction === "out") {
    return {
      animate: {
        scale: [...BOUNCE_OUT_SCALE_KEYFRAMES],
        opacity: [...BOUNCE_OUT_OPACITY_KEYFRAMES],
        transition: transitionExit(transition)
      }
    };
  }
  return direction.startsWith("in") ? enterFrom(direction.slice(2), distance, transition) : exitTo(direction.slice(3), distance, transition);
};

// src/components/motion/variants/rotate/rotate.const.ts
var ROTATE_DEFAULT_DEGREES = 360;

// src/components/motion/variants/rotate/rotate.ts
var rotate = (direction, options = {}) => {
  const hidden = { opacity: 0, rotate: -(options.deg ?? ROTATE_DEFAULT_DEGREES) };
  const leaving = transitionExit(options.transitionOut);
  return direction === "in" ? {
    initial: hidden,
    animate: { opacity: 1, rotate: 0, transition: transitionEnter(options.transitionIn) },
    exit: { ...hidden, transition: leaving }
  } : { initial: { opacity: 1, rotate: 0 }, animate: { ...hidden, transition: leaving } };
};

// src/components/motion/variants/flip/flip.const.ts
var FLIP_IN_ROTATION = -180;
var FLIP_OUT_ROTATION = 70;

// src/components/motion/variants/flip/flip.ts
var flip = (direction, options = {}) => {
  const turned = (value) => ({ [`rotate${direction.slice(-1)}`]: value });
  const exit = transitionExit(options.transitionOut);
  if (isEntering(direction)) {
    const hidden = { ...turned(FLIP_IN_ROTATION), opacity: 0 };
    return {
      initial: hidden,
      animate: { ...turned(0), opacity: 1, transition: transitionEnter(options.transitionIn) },
      exit: { ...hidden, transition: exit }
    };
  }
  return {
    initial: { ...turned(0), opacity: 1 },
    animate: { ...turned(FLIP_OUT_ROTATION), opacity: 0, transition: exit }
  };
};

// src/components/motion/variants/zoom/zoom.const.ts
var ZOOM_DEFAULT_DISTANCE = 720;

// src/components/motion/variants/zoom/zoom.ts
var zoom = (direction, options = {}) => {
  const away = travelOf(direction, options.distance ?? ZOOM_DEFAULT_DISTANCE);
  const at2 = positionOf(direction, { x: "translateX", y: "translateY" });
  const hidden = { ...at2(away), scale: 0, opacity: 0 };
  const transition = transitionEnter(options.transitionIn);
  if (isEntering(direction)) {
    return {
      initial: hidden,
      animate: { ...at2(0), scale: 1, opacity: 1, transition },
      exit: hidden
    };
  }
  return { initial: { scale: 1, opacity: 1 }, animate: { ...hidden, transition } };
};

// src/components/motion/variants/actions/actions.const.ts
var DEFAULT_HOVER_SCALE = 1.09;
var DEFAULT_TAP_SCALE = 0.9;
var TRANSITION_HOVER_DURATION = 0.32;
var TRANSITION_TAP_STIFFNESS = 400;
var TRANSITION_TAP_DAMPING = 18;
var TRANSITION_TAP_TYPE = "spring";

// src/components/motion/variants/actions/actions.ts
var hover = (scale2 = DEFAULT_HOVER_SCALE) => ({ scale: scale2 });
var tap = (scale2 = DEFAULT_TAP_SCALE) => ({ scale: scale2 });
var transitionTap = (overrides) => ({
  stiffness: TRANSITION_TAP_STIFFNESS,
  damping: TRANSITION_TAP_DAMPING,
  type: TRANSITION_TAP_TYPE,
  ...overrides
});
var transitionHover = (overrides) => ({
  ease: TRANSITION_EASE,
  duration: TRANSITION_HOVER_DURATION,
  ...overrides
});

// src/components/motion/container/motion-container.tsx
var import_framer_motion = require("framer-motion");
var import_Box = __toESM(require("@mui/material/Box"), 1);
var import_jsx_runtime = require("react/jsx-runtime");
function MotionContainer({ action = false, animate, ...boxProps }) {
  const states = action ? { initial: false, animate: animate ? "animate" : "exit" } : { initial: "initial", animate: "animate", exit: "exit" };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_Box.default, { component: import_framer_motion.motion.div, variants: container(), ...states, ...boxProps });
}

// src/components/motion/viewport/motion-viewport.tsx
var import_framer_motion2 = require("framer-motion");
var import_Box2 = __toESM(require("@mui/material/Box"), 1);
var import_useMediaQuery = __toESM(require("@mui/material/useMediaQuery"), 1);
var import_jsx_runtime2 = require("react/jsx-runtime");
function MotionViewport({
  disableAnimateOnMobile = true,
  viewport,
  ...boxProps
}) {
  const smallScreen = (0, import_useMediaQuery.default)((theme) => theme.breakpoints.down("sm"));
  if (disableAnimateOnMobile && smallScreen) return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_Box2.default, { ...boxProps });
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
    import_Box2.default,
    {
      component: import_framer_motion2.m.div,
      variants: container(),
      initial: "initial",
      whileInView: "animate",
      viewport: { once: true, amount: 0.3, ...viewport },
      ...boxProps
    }
  );
}

// src/components/motion/hero-background/hero-background.tsx
var import_react3 = __toESM(require("react"), 1);
var import_framer_motion5 = require("framer-motion");
var import_Box5 = __toESM(require("@mui/material/Box"), 1);

// src/components/motion/hero-background/svg-primitives/hero-background-svg.tsx
var import_react = __toESM(require("react"), 1);
var import_framer_motion3 = require("framer-motion");
var import_Box3 = __toESM(require("@mui/material/Box"), 1);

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

// src/components/motion/hero-background/svg-primitives/hero-background-svg.const.ts
var HERO_CANVAS_WIDTH = 1440;
var HERO_CANVAS_HEIGHT = 1080;
var HERO_GRID_LINE_COUNT = 12;
var HERO_EDGE_FADE_MASK_ELLIPSE = { cx: "50%", cy: "50%", rx: "50%", ry: "36%" };
var HERO_EDGE_FADE_MASK_GRADIENT_TRANSFORM = "matrix(720 0 0 420 720 560)";
var HERO_EDGE_FADE_MASK_STOPS = [
  { offset: "0%", stopOpacity: 1 },
  { offset: "100%", stopOpacity: 0.08 }
];
var HERO_RING_ACCENT_PATH = "M1 41C1 63.0914 18.9086 81 41 81C63.0914 81 81 63.0914 81 41C81 18.9086 63.0914 1 41 1";
var HERO_RING_ACCENT_TRANSFORMS = [
  "translate(calc(50% - 480px), calc(50% - 80px))",
  "translate(calc(50% + 400px), calc(50% + 80px))"
];
var HERO_CENTER_ACCENT_TRANSFORM = "translate(calc(0% - 200px), calc(0% + 200px))";
var HERO_CENTER_ACCENT_RADIUS = 5;
var HERO_PLUS_MARK_PATH = DECORATIVE_MARK_PLUS_PATH_DATA;
var HERO_PLUS_MARK_TRANSFORMS = [
  "translate(calc(50% - 448px), calc(50% - 128px))",
  "translate(calc(50% + 432px), calc(50% + 192px))"
];

// src/components/motion/hero-background/svg-primitives/hero-background-svg.utils.ts
var heroSvgTransition = {
  duration: 1.2,
  ease: [0.43, 0.13, 0.23, 0.96]
};
var heroSvgDrawInVariants = {
  initial: { pathLength: 0, opacity: 0 },
  animate: { pathLength: 1, opacity: 1, transition: heroSvgTransition }
};
var heroFadeInVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: heroSvgTransition }
};
var heroLineDrawInVariantsX = {
  initial: { x2: "0%", strokeOpacity: 0 },
  animate: { x2: "100%", strokeOpacity: 1, transition: heroSvgTransition }
};
var heroLineDrawInVariantsY = {
  initial: { y2: "0%", strokeOpacity: 0 },
  animate: { y2: "100%", strokeOpacity: 1, transition: heroSvgTransition }
};
function generateHeroGridLineTransform(axis, index, count) {
  const fn = axis === "x" ? "translateX" : "translateY";
  return index < count / 2 ? `${fn}(calc(((${index} * var(--stroke-spacing)) + var(--stroke-spacing) / 2) * -1))` : `${fn}(calc(((${count - (index + 1)} * var(--stroke-spacing)) + var(--stroke-spacing) / 2)))`;
}

// src/components/motion/hero-background/svg-primitives/hero-background-svg.styles.ts
var heroDecorationCanvasRootSx = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%"
};

// src/components/motion/hero-background/svg-primitives/hero-background-svg.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
var gridLineIndexes = Array.from({ length: HERO_GRID_LINE_COUNT }, (_, index) => index);
var HeroDecorationCanvas = import_react.default.forwardRef(
  function HeroDecorationCanvas2({ sx, ...other }, ref) {
    const maskId = import_react.default.useId();
    const gradientId = `${maskId}-gradient`;
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
      import_Box3.default,
      {
        ref,
        component: "svg",
        xmlns: "http://www.w3.org/2000/svg",
        width: HERO_CANVAS_WIDTH,
        height: HERO_CANVAS_HEIGHT,
        viewBox: `0 0 ${HERO_CANVAS_WIDTH} ${HERO_CANVAS_HEIGHT}`,
        fill: "none",
        "aria-hidden": "true",
        sx: [heroDecorationCanvasRootSx, ...Array.isArray(sx) ? sx : [sx]],
        ...other,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("defs", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "radialGradient",
              {
                id: gradientId,
                cx: "0",
                cy: "0",
                r: "1",
                gradientTransform: HERO_EDGE_FADE_MASK_GRADIENT_TRANSFORM,
                gradientUnits: "userSpaceOnUse",
                children: HERO_EDGE_FADE_MASK_STOPS.map((stop) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                  "stop",
                  {
                    offset: stop.offset,
                    stopColor: "#FFFFFF",
                    stopOpacity: stop.stopOpacity
                  },
                  stop.offset
                ))
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("mask", { id: maskId, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "ellipse",
              {
                cx: HERO_EDGE_FADE_MASK_ELLIPSE.cx,
                cy: HERO_EDGE_FADE_MASK_ELLIPSE.cy,
                rx: HERO_EDGE_FADE_MASK_ELLIPSE.rx,
                ry: HERO_EDGE_FADE_MASK_ELLIPSE.ry,
                fill: `url(#${gradientId})`
              }
            ) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("g", { mask: `url(#${maskId})`, "data-hero-decoration-shape-group": "", children: [
            gridLineIndexes.map((index) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              import_framer_motion3.motion.line,
              {
                x1: "0",
                y1: "50%",
                y2: "50%",
                style: {
                  transform: generateHeroGridLineTransform("y", index, HERO_GRID_LINE_COUNT),
                  stroke: "var(--hero-line-stroke-color)",
                  strokeWidth: "var(--hero-line-stroke-width)",
                  strokeDasharray: "var(--stroke-dasharray)"
                },
                variants: heroLineDrawInVariantsX
              },
              `grid-h-${index}`
            )),
            gridLineIndexes.map((index) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              import_framer_motion3.motion.line,
              {
                x1: "50%",
                x2: "50%",
                y1: "0",
                style: {
                  transform: generateHeroGridLineTransform("x", index, HERO_GRID_LINE_COUNT),
                  stroke: "var(--hero-line-stroke-color)",
                  strokeWidth: "var(--hero-line-stroke-width)",
                  strokeDasharray: "var(--stroke-dasharray)"
                },
                variants: heroLineDrawInVariantsY
              },
              `grid-v-${index}`
            )),
            HERO_RING_ACCENT_TRANSFORMS.map((transform, index) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              import_framer_motion3.motion.path,
              {
                d: HERO_RING_ACCENT_PATH,
                style: {
                  transform,
                  stroke: "var(--hero-circle-stroke-color)",
                  strokeWidth: "var(--hero-circle-stroke-width)",
                  strokeDasharray: "var(--stroke-dasharray)"
                },
                variants: heroFadeInVariants
              },
              `ring-${index}`
            )),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              import_framer_motion3.motion.circle,
              {
                "data-hero-center-accent": "",
                cx: "50%",
                cy: "50%",
                fill: "var(--hero-circle-stroke-color)",
                stroke: "none",
                style: { transform: HERO_CENTER_ACCENT_TRANSFORM },
                initial: { r: 0 },
                animate: { r: HERO_CENTER_ACCENT_RADIUS }
              }
            ),
            HERO_PLUS_MARK_TRANSFORMS.map((transform, index) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              import_framer_motion3.motion.path,
              {
                d: HERO_PLUS_MARK_PATH,
                stroke: "var(--hero-plus-stroke-color)",
                style: { transform },
                variants: heroSvgDrawInVariants
              },
              `plus-${index}`
            ))
          ] })
        ]
      }
    );
  }
);
HeroDecorationCanvas.displayName = "HeroDecorationCanvas";

// src/components/motion/hero-background/floating-dot/floating-dot.tsx
var import_react2 = require("react");
var import_framer_motion4 = require("framer-motion");
var import_Box4 = __toESM(require("@mui/material/Box"), 1);

// src/utils/theme/to-sx-array/to-sx-array.ts
function toSxArray(sx) {
  if (Array.isArray(sx)) return sx;
  return sx ? [sx] : [];
}

// src/components/motion/hero-background/floating-dot/floating-dot.const.ts
var HERO_FLOATING_DOT_SIZE = 12;
var HERO_FLOATING_DOT_FLOAT_DISTANCE = 20;
var HERO_FLOATING_DOT_FLOAT_DURATION = 7;

// src/components/motion/hero-background/floating-dot/floating-dot.styles.ts
var heroFloatingDotOuterSx = {
  pointerEvents: "none",
  position: "absolute",
  left: "50%",
  top: "50%",
  height: HERO_FLOATING_DOT_SIZE,
  width: HERO_FLOATING_DOT_SIZE
};
var heroFloatingDotInnerSx = (theme, color) => {
  const { lighter, light, main, dark } = theme.vars.palette[color];
  return {
    height: "100%",
    width: "100%",
    borderRadius: "50%",
    backgroundImage: `linear-gradient(150deg, ${lighter}, ${light})`,
    boxShadow: `inset 0 -1px 3px ${main}`,
    ...theme.applyStyles("dark", { boxShadow: `inset 0 -1px 3px ${dark}` })
  };
};

// src/components/motion/hero-background/floating-dot/floating-dot.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
var FLOAT_LOOP = {
  duration: HERO_FLOATING_DOT_FLOAT_DURATION,
  ease: "linear",
  repeat: Infinity,
  repeatType: "reverse"
};
var HeroFloatingDot = (0, import_react2.forwardRef)(
  function HeroFloatingDot2({ color, floatAxis, sx, ...other }, ref) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      import_Box4.default,
      {
        component: import_framer_motion4.motion.div,
        ref,
        "aria-hidden": "true",
        variants: fade("in"),
        sx: [heroFloatingDotOuterSx, ...toSxArray(sx)],
        ...other,
        children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          import_Box4.default,
          {
            component: import_framer_motion4.motion.div,
            sx: (theme) => heroFloatingDotInnerSx(theme, color),
            animate: { [floatAxis]: [0, HERO_FLOATING_DOT_FLOAT_DISTANCE] },
            transition: FLOAT_LOOP
          }
        )
      }
    );
  }
);
HeroFloatingDot.displayName = "HeroFloatingDot";

// src/utils/theme/theme-utils/theme-utils.ts
function channelAlpha(channel, alpha4) {
  return `rgba(${channel} / ${alpha4})`;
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

// src/components/theming/interactive-states/interactive-states.ts
var import_styles3 = require("@mui/material/styles");

// src/components/theming/theme-provider/giselle/tokens/shadows.ts
var import_styles2 = require("@mui/material/styles");

// src/components/theming/theme-provider/giselle/tokens/palette.ts
var import_styles = require("@mui/material/styles");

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
  return (0, import_styles2.createTheme)().shadows.map(
    (shadow) => shadow.replace(
      /rgba\(0,0,0,([\d.]+)\)/g,
      (_match, alpha4) => channelAlpha(colorChannel, Number(alpha4))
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

// src/components/theming/theme-provider/giselle/tokens/mixins.ts
function bgGradient({ images }) {
  return {
    backgroundImage: images.join(", "),
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    backgroundSize: "cover"
  };
}

// src/components/motion/hero-background/hero-background.styles.ts
var heroBackgroundRootSx = (theme) => ({
  position: "absolute",
  inset: 0,
  overflow: "hidden",
  zIndex: -1,
  pointerEvents: "none",
  "--hero-background-tint": channelAlpha(theme.vars.palette.primary.mainChannel, 0.16)
});
var heroBackgroundGradientSx = (theme) => ({
  position: "absolute",
  inset: 0,
  background: `radial-gradient(circle at 50% 40%, var(--hero-background-tint) 0%, ${theme.vars.palette.background.default} 70%)`
});
var heroBackgroundImageBaseSx = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  objectFit: "cover",
  opacity: 0.24
};
var heroBackgroundImageSx = heroBackgroundImageBaseSx;
var heroBackgroundImageLightWithDarkVariantSx = (theme) => ({
  ...heroBackgroundImageBaseSx,
  ...theme.applyStyles("dark", { display: "none" })
});
var heroBackgroundImageDarkSx = (theme) => ({
  ...heroBackgroundImageBaseSx,
  display: "none",
  ...theme.applyStyles("dark", { display: "block" })
});
var heroBackgroundFadeOverlaySx = (theme) => ({
  position: "absolute",
  inset: 0,
  ...bgGradient({
    images: [
      `linear-gradient(180deg, ${theme.vars.palette.background.default} 0%, ${channelAlpha(theme.vars.palette.background.defaultChannel, 0.45)} 22%, ${channelAlpha(theme.vars.palette.background.defaultChannel, 0.45)} 78%, ${theme.vars.palette.background.default} 100%)`
    ]
  })
});
var heroBackgroundDecorationRootSx = (theme) => ({
  position: "absolute",
  inset: 0,
  "--stroke-dasharray": 3,
  "--stroke-spacing": "80px",
  "--hero-line-stroke-width": 1,
  "--hero-circle-stroke-width": 1,
  "--hero-line-stroke-color": channelAlpha(theme.vars.palette.grey["500Channel"], 0.32),
  "--hero-circle-stroke-color": channelAlpha(theme.vars.palette.grey["500Channel"], 0.48),
  "--hero-plus-stroke-color": theme.vars.palette.text.disabled,
  ...theme.applyStyles("dark", {
    "--hero-line-stroke-color": channelAlpha(theme.vars.palette.grey["600Channel"], 0.16),
    "--hero-circle-stroke-color": channelAlpha(theme.vars.palette.grey["600Channel"], 0.24)
  })
});
var heroBackgroundDotPlacementSx = {
  error: {
    width: 14,
    height: 14,
    transform: "translate(calc(50% - 457px), calc(50% - 259px))"
  },
  warning: { transform: "translate(calc(50% - 356px), calc(50% + 37px))" },
  info: { transform: "translate(calc(50% + 332px), calc(50% + 135px))" },
  secondary: { transform: "translate(calc(50% + 430px), calc(50% - 160px))" },
  success: { transform: "translate(calc(50% + 136px), calc(50% + 332px))" }
};

// src/components/motion/hero-background/hero-background.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
var HeroBackground = import_react3.default.forwardRef(
  function HeroBackground2({ backgroundImageSrc, backgroundImageSrcDark, sx, ...other }, ref) {
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_Box5.default, { ref, sx: [heroBackgroundRootSx, ...Array.isArray(sx) ? sx : [sx]], ...other, children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_Box5.default, { sx: heroBackgroundGradientSx }),
      backgroundImageSrc && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
        import_Box5.default,
        {
          component: "img",
          src: backgroundImageSrc,
          alt: "",
          "aria-hidden": "true",
          sx: backgroundImageSrcDark ? heroBackgroundImageLightWithDarkVariantSx : heroBackgroundImageSx
        }
      ),
      backgroundImageSrc && backgroundImageSrcDark && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
        import_Box5.default,
        {
          component: "img",
          src: backgroundImageSrcDark,
          alt: "",
          "aria-hidden": "true",
          sx: heroBackgroundImageDarkSx
        }
      ),
      backgroundImageSrc && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_Box5.default, { sx: heroBackgroundFadeOverlaySx }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
        import_Box5.default,
        {
          component: import_framer_motion5.motion.div,
          initial: "initial",
          animate: "animate",
          variants: container(),
          "aria-hidden": "true",
          sx: heroBackgroundDecorationRootSx,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(HeroDecorationCanvas, {}),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(HeroFloatingDot, { color: "error", floatAxis: "x", sx: heroBackgroundDotPlacementSx.error }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              HeroFloatingDot,
              {
                color: "warning",
                floatAxis: "y",
                sx: heroBackgroundDotPlacementSx.warning
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(HeroFloatingDot, { color: "info", floatAxis: "x", sx: heroBackgroundDotPlacementSx.info }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              HeroFloatingDot,
              {
                color: "secondary",
                floatAxis: "x",
                sx: heroBackgroundDotPlacementSx.secondary
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              HeroFloatingDot,
              {
                color: "success",
                floatAxis: "y",
                sx: heroBackgroundDotPlacementSx.success
              }
            )
          ]
        }
      )
    ] });
  }
);
HeroBackground.displayName = "HeroBackground";

// src/components/motion/floating-icon-cloud/floating-icon-cloud.tsx
var import_react5 = __toESM(require("react"), 1);
var import_framer_motion7 = require("framer-motion");
var import_Box7 = __toESM(require("@mui/material/Box"), 1);
var import_Tooltip2 = __toESM(require("@mui/material/Tooltip"), 1);
var import_utils = require("@mui/material/utils");

// src/components/material/data-display/rich-tooltip/rich-tooltip.tsx
var import_Box6 = __toESM(require("@mui/material/Box"), 1);
var import_Fade = __toESM(require("@mui/material/Fade"), 1);
var import_Tooltip = __toESM(require("@mui/material/Tooltip"), 1);
var import_Typography = __toESM(require("@mui/material/Typography"), 1);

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
var import_jsx_runtime6 = require("react/jsx-runtime");
function RichTooltip({
  children,
  title,
  description,
  icon,
  interactive = false,
  sx,
  ...other
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
    import_Tooltip.default,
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
      title: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_Box6.default, { sx: richTooltipHeadingRowSx, children: [
          icon,
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_Typography.default, { variant: "subtitle2", component: "span", sx: richTooltipHeadingSx, children: title })
        ] }),
        description && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_Typography.default, { variant: "body2", sx: richTooltipBodySx, children: description })
      ] }),
      ...other,
      children
    }
  );
}
RichTooltip.displayName = "RichTooltip";

// src/components/motion/floating-icon-cloud/floating-icon-cloud.const.ts
var ICON_CLOUD_ICON_SIZE = 40;
var ICON_CLOUD_ICON_SIZE_COMPACT = 28;
var ICON_CLOUD_MIN_RADIUS_PERCENT = 20;
var ICON_CLOUD_MAX_RADIUS_PERCENT = 46;
var ICON_CLOUD_VERTICAL_SQUASH = 0.55;
var ICON_CLOUD_ANGLE_JITTER_FACTOR = 0.6;
var ICON_CLOUD_MAX_DELAY = 1.2;
var ICON_CLOUD_FLOAT_DURATION = 5;
var ICON_CLOUD_FLOAT_RANGE = 14;
var ICON_CLOUD_DEPTH_SCALE = { near: 1, mid: 0.77, far: 0.6 };
var ICON_CLOUD_DEPTH_OPACITY = { near: 1, mid: 0.7, far: 0.45 };
var ICON_CLOUD_ENTRANCE_DURATION = 0.6;
var ICON_CLOUD_DEFAULT_PARALLAX = { near: -6, mid: -4, far: -2 };
var ICON_CLOUD_PARALLAX_SPRING = { mass: 0.1, damping: 20, stiffness: 300 };
var ICON_CLOUD_SWAY_RANGE = 10;
var ICON_CLOUD_SWAY_DURATION = 6;
var ICON_CLOUD_ORBIT_RADIUS = 8;
var ICON_CLOUD_ORBIT_DURATION = 9;
var ICON_CLOUD_ORBIT_STEPS = 8;

// src/components/motion/floating-icon-cloud/floating-icon-cloud.utils.ts
function resolveFloatingIconCloudPosition(computed, explicit) {
  if (!explicit) return computed;
  return { xPercent: explicit.x, yPercent: explicit.y, delay: computed.delay };
}
function resolveFloatingIconCloudParallax(parallax, active) {
  if (!parallax || !active) return { near: 0, mid: 0, far: 0 };
  return { ...ICON_CLOUD_DEFAULT_PARALLAX, ...parallax === true ? {} : parallax };
}
function floatingIconCloudHasDescription(item) {
  return item.description != null && item.description !== "";
}
var TWO_PI = Math.PI * 2;
function seededFraction(seed) {
  const value = Math.sin(seed) * 43758.5453;
  return value - Math.floor(value);
}
function computeFloatingIconCloudPositions(count, seed = 1) {
  if (count <= 0) return [];
  return Array.from({ length: count }, (_, index) => {
    const baseAngle = index / count * TWO_PI;
    const slotHalfWidth = Math.PI / count;
    const angleJitter = (seededFraction(seed + index * 12.9898) - 0.5) * 2 * ICON_CLOUD_ANGLE_JITTER_FACTOR * slotHalfWidth;
    const angle = baseAngle + angleJitter;
    const radiusFraction = seededFraction(seed + index * 78.233 + 4.1414);
    const radius = ICON_CLOUD_MIN_RADIUS_PERCENT + radiusFraction * (ICON_CLOUD_MAX_RADIUS_PERCENT - ICON_CLOUD_MIN_RADIUS_PERCENT);
    const delayFraction = seededFraction(seed + index * 39.346);
    return {
      xPercent: Math.cos(angle) * radius,
      yPercent: Math.sin(angle) * radius * ICON_CLOUD_VERTICAL_SQUASH,
      delay: delayFraction * ICON_CLOUD_MAX_DELAY
    };
  });
}

// src/components/motion/floating-icon-cloud/floating-icon-cloud.animations.ts
function buildFloatTransition(delay) {
  return {
    duration: ICON_CLOUD_FLOAT_DURATION,
    ease: "easeInOut",
    repeat: Infinity,
    delay
  };
}
function circlePoints(radius, steps) {
  const angles = Array.from({ length: steps + 1 }, (_, i) => i / steps * Math.PI * 2);
  return {
    x: angles.map((angle) => Math.sin(angle) * radius),
    y: angles.map((angle) => -Math.cos(angle) * radius)
  };
}
function buildDriftMotion(drift, delay) {
  if (drift === "sway") {
    return {
      animate: { x: [-ICON_CLOUD_SWAY_RANGE, ICON_CLOUD_SWAY_RANGE, -ICON_CLOUD_SWAY_RANGE] },
      transition: { ...buildFloatTransition(delay), duration: ICON_CLOUD_SWAY_DURATION }
    };
  }
  if (drift === "orbit") {
    return {
      animate: circlePoints(ICON_CLOUD_ORBIT_RADIUS, ICON_CLOUD_ORBIT_STEPS),
      transition: {
        ...buildFloatTransition(delay),
        duration: ICON_CLOUD_ORBIT_DURATION,
        ease: "linear"
      }
    };
  }
  return {
    animate: { y: [0, -ICON_CLOUD_FLOAT_RANGE, 0] },
    transition: buildFloatTransition(delay)
  };
}
function buildItemMotionProps({
  mode,
  reducedMotion,
  delay,
  drift = "bob"
}) {
  if (reducedMotion) return {};
  if (mode === "static") {
    return {
      initial: { scale: 0, opacity: 0 },
      whileInView: { scale: 1, opacity: 1 },
      viewport: { once: true },
      transition: { duration: ICON_CLOUD_ENTRANCE_DURATION, ease: "easeOut", delay }
    };
  }
  return buildDriftMotion(drift, delay);
}

// src/components/motion/floating-icon-cloud/use-floating-icon-cloud-parallax.ts
var import_react4 = require("react");
var import_framer_motion6 = require("framer-motion");
var import_useMediaQuery2 = __toESM(require("@mui/material/useMediaQuery"), 1);
function useLayerY(scrollY, elementRef, distance) {
  return (0, import_framer_motion6.useSpring)(
    (0, import_framer_motion6.useTransform)(scrollY, (value) => {
      const height = elementRef.current?.offsetHeight;
      return height ? value / height * 100 * distance : 0;
    }),
    { ...ICON_CLOUD_PARALLAX_SPRING, restDelta: 1e-3 }
  );
}
function useFloatingIconCloudParallax(rootRef, parallax) {
  const { scrollY } = (0, import_framer_motion6.useScroll)();
  const mdUp = (0, import_useMediaQuery2.default)((theme) => theme.breakpoints.up("md"));
  const reducedMotion = (0, import_framer_motion6.useReducedMotion)() ?? false;
  const [mounted, setMounted] = (0, import_react4.useState)(false);
  (0, import_react4.useEffect)(() => {
    setMounted(true);
  }, []);
  const multiplier = resolveFloatingIconCloudParallax(parallax, mounted && mdUp && !reducedMotion);
  return {
    near: useLayerY(scrollY, rootRef, multiplier.near),
    mid: useLayerY(scrollY, rootRef, multiplier.mid),
    far: useLayerY(scrollY, rootRef, multiplier.far)
  };
}

// src/components/motion/floating-icon-cloud/floating-icon-cloud.styles.ts
var COMMON_BLACK_CHANNEL2 = "var(--mui-palette-common-blackChannel)";
var ICON_DROP_SHADOW = `drop-shadow(0 2px 4px ${channelAlpha(COMMON_BLACK_CHANNEL2, 0.18)})`;
var floatingIconCloudRootSx = {
  position: "relative",
  width: "100%",
  height: { xs: 200, sm: 260, md: 320 }
};
var floatingIconCloudItemSx = (xPercent, yPercent, depth) => ({
  position: "absolute",
  top: `calc(50% + ${yPercent}%)`,
  left: `calc(50% + ${xPercent}%)`,
  // Self-centering first, then the depth scale, so the scale grows from the item's own centre.
  transform: depth ? `translate(-50%, -50%) scale(${ICON_CLOUD_DEPTH_SCALE[depth]})` : "translate(-50%, -50%)",
  ...depth && { opacity: ICON_CLOUD_DEPTH_OPACITY[depth] }
});
var floatingIconCloudImageSx = {
  display: "block",
  width: {
    xs: ICON_CLOUD_ICON_SIZE_COMPACT,
    sm: ICON_CLOUD_ICON_SIZE_COMPACT,
    md: ICON_CLOUD_ICON_SIZE
  },
  height: {
    xs: ICON_CLOUD_ICON_SIZE_COMPACT,
    sm: ICON_CLOUD_ICON_SIZE_COMPACT,
    md: ICON_CLOUD_ICON_SIZE
  },
  objectFit: "contain",
  filter: ICON_DROP_SHADOW
};
var floatingIconCloudNodeSx = {
  display: "inline-flex",
  filter: ICON_DROP_SHADOW
};
var floatingIconCloudParallaxStyle = (y) => ({ y });

// src/components/motion/floating-icon-cloud/floating-icon-cloud.tsx
var import_jsx_runtime7 = require("react/jsx-runtime");
var FloatingIconCloud = import_react5.default.forwardRef(
  function FloatingIconCloud2({ items, seed = 1, motion: motionMode = "float", parallax, sx, ...other }, ref) {
    const rootRef = (0, import_react5.useRef)(null);
    const handleRef = (0, import_utils.useForkRef)(ref, rootRef);
    const layerY = useFloatingIconCloudParallax(rootRef, parallax);
    const reducedMotion = (0, import_framer_motion7.useReducedMotion)() ?? false;
    const positions = (0, import_react5.useMemo)(
      () => computeFloatingIconCloudPositions(items.length, seed),
      [items.length, seed]
    );
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
      import_Box7.default,
      {
        ref: handleRef,
        sx: [floatingIconCloudRootSx, ...Array.isArray(sx) ? sx : [sx]],
        ...other,
        children: items.map((item, index) => {
          const { xPercent, yPercent, delay } = resolveFloatingIconCloudPosition(
            positions[index],
            item.position
          );
          const hasDescription = floatingIconCloudHasDescription(item);
          const tabIndex = hasDescription ? 0 : void 0;
          const anchor = item.icon === void 0 ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
            import_Box7.default,
            {
              component: "img",
              src: item.src,
              alt: item.label,
              tabIndex,
              sx: floatingIconCloudImageSx
            }
          ) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
            import_Box7.default,
            {
              role: "img",
              "aria-label": item.label,
              tabIndex,
              sx: floatingIconCloudNodeSx,
              children: item.icon
            }
          );
          return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
            import_Box7.default,
            {
              sx: floatingIconCloudItemSx(xPercent, yPercent, item.depth),
              children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                import_Box7.default,
                {
                  component: import_framer_motion7.motion.div,
                  style: floatingIconCloudParallaxStyle(layerY[item.depth ?? "near"]),
                  children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                    import_Box7.default,
                    {
                      component: import_framer_motion7.motion.div,
                      ...buildItemMotionProps({
                        mode: motionMode,
                        reducedMotion,
                        delay,
                        drift: item.drift
                      }),
                      children: hasDescription ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                        RichTooltip,
                        {
                          title: item.label,
                          description: item.description,
                          icon: item.tooltipIcon,
                          children: anchor
                        }
                      ) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_Tooltip2.default, { title: item.label, arrow: true, placement: "top", children: anchor })
                    }
                  )
                }
              )
            },
            `${item.label}-${index}`
          );
        })
      }
    );
  }
);
FloatingIconCloud.displayName = "FloatingIconCloud";

// src/components/motion/section-title-animated/section-title-animated.tsx
var import_react7 = __toESM(require("react"), 1);
var import_framer_motion8 = require("framer-motion");
var import_Box9 = __toESM(require("@mui/material/Box"), 1);
var import_Typography2 = __toESM(require("@mui/material/Typography"), 1);

// src/components/material/layout/section-title/section-caption/section-caption.tsx
var import_react6 = require("react");
var import_Box8 = __toESM(require("@mui/material/Box"), 1);

// src/components/material/layout/section-title/section-caption/section-caption.styles.ts
var sectionCaptionSx = {
  typography: "overline",
  color: "text.secondary"
};

// src/components/material/layout/section-title/section-caption/section-caption.tsx
var import_jsx_runtime8 = require("react/jsx-runtime");
var SectionCaption = (0, import_react6.forwardRef)(
  function SectionCaption2({ title, sx, ...other }, ref) {
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_Box8.default, { component: "span", ref, sx: [sectionCaptionSx, ...toSxArray(sx)], ...other, children: title });
  }
);
SectionCaption.displayName = "SectionCaption";

// src/components/motion/section-title-animated/section-title-animated.utils.ts
var DEFAULT_ANIMATION_DIRECTION = {
  fade: "inUp",
  zoom: "inUp",
  scale: "in"
};
function buildItemVariants(animationVariant, animationDirection, animationDistance, transitionIn) {
  const direction = animationDirection ?? DEFAULT_ANIMATION_DIRECTION[animationVariant];
  switch (animationVariant) {
    case "scale":
      return scale(direction, { transitionIn });
    case "zoom":
      return zoom(direction, {
        distance: animationDistance,
        transitionIn
      });
    case "fade":
    default:
      return fade(direction, {
        distance: animationDistance,
        transitionIn
      });
  }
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

// src/components/motion/section-title-animated/section-title-animated.styles.ts
var sectionTitleAnimatedRootSx = sectionTitleRootSx;
var sectionTitleAnimatedDescriptionSx = sectionTitleDescriptionSx;
var txtGradientAnimatedSpanSx = txtGradientSpanSx;

// src/components/motion/section-title-animated/section-title-animated.tsx
var import_jsx_runtime9 = require("react/jsx-runtime");
var SectionTitleAnimated = import_react7.default.forwardRef(
  function SectionTitleAnimated2({
    caption,
    title,
    txtGradient,
    description,
    titleComponent = "h2",
    titleVariant = "h2",
    animationVariant = "fade",
    animationDirection,
    animationDistance,
    transitionIn,
    viewport,
    slotProps,
    sx,
    ...other
  }, ref) {
    const variants = buildItemVariants(
      animationVariant,
      animationDirection,
      animationDistance,
      transitionIn
    );
    const animatedSlot = (content) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_Box9.default, { component: import_framer_motion8.motion.div, variants, children: content });
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
      import_Box9.default,
      {
        component: import_framer_motion8.motion.div,
        ref,
        variants: container(),
        initial: "initial",
        whileInView: "animate",
        viewport: { once: true, amount: 0.25, ...viewport },
        sx: [sectionTitleAnimatedRootSx, ...toSxArray(sx)],
        ...other,
        children: [
          caption ? animatedSlot(/* @__PURE__ */ (0, import_jsx_runtime9.jsx)(SectionCaption, { title: caption, sx: slotProps?.caption?.sx })) : null,
          animatedSlot(
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_Typography2.default, { component: titleComponent, variant: titleVariant, sx: slotProps?.title?.sx, children: [
              title,
              " ",
              txtGradient ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_Box9.default, { component: "span", sx: txtGradientAnimatedSpanSx, children: txtGradient }) : null
            ] })
          ),
          description ? animatedSlot(
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
              import_Box9.default,
              {
                sx: [sectionTitleAnimatedDescriptionSx, ...toSxArray(slotProps?.description?.sx)],
                children: description
              }
            )
          ) : null
        ]
      }
    );
  }
);
SectionTitleAnimated.displayName = "SectionTitleAnimated";

// src/components/motion/use-scroll-parallax/use-scroll-parallax.ts
var import_react8 = require("react");
var import_framer_motion9 = require("framer-motion");

// src/components/motion/use-scroll-parallax/use-scroll-parallax.const.ts
var LAYER_MULTIPLIERS = [40, 80, 120, 160, 200];
var USE_SCROLL_PARALLAX_SPRING_MASS = 0.1;
var USE_SCROLL_PARALLAX_SPRING_DAMPING = 20;
var USE_SCROLL_PARALLAX_SPRING_STIFFNESS = 300;

// src/components/motion/use-scroll-parallax/use-scroll-parallax.ts
function useScrollParallax() {
  const ref = (0, import_react8.useRef)(null);
  const { scrollYProgress } = (0, import_framer_motion9.useScroll)({
    target: ref,
    offset: ["start end", "end start"]
  });
  const springConfig = {
    mass: USE_SCROLL_PARALLAX_SPRING_MASS,
    damping: USE_SCROLL_PARALLAX_SPRING_DAMPING,
    stiffness: USE_SCROLL_PARALLAX_SPRING_STIFFNESS
  };
  const t0 = (0, import_framer_motion9.useTransform)(scrollYProgress, [0, 1], [-LAYER_MULTIPLIERS[0], LAYER_MULTIPLIERS[0]]);
  const t1 = (0, import_framer_motion9.useTransform)(scrollYProgress, [0, 1], [-LAYER_MULTIPLIERS[1], LAYER_MULTIPLIERS[1]]);
  const t2 = (0, import_framer_motion9.useTransform)(scrollYProgress, [0, 1], [-LAYER_MULTIPLIERS[2], LAYER_MULTIPLIERS[2]]);
  const t3 = (0, import_framer_motion9.useTransform)(scrollYProgress, [0, 1], [-LAYER_MULTIPLIERS[3], LAYER_MULTIPLIERS[3]]);
  const t4 = (0, import_framer_motion9.useTransform)(scrollYProgress, [0, 1], [-LAYER_MULTIPLIERS[4], LAYER_MULTIPLIERS[4]]);
  const l0 = (0, import_framer_motion9.useSpring)(t0, springConfig);
  const l1 = (0, import_framer_motion9.useSpring)(t1, springConfig);
  const l2 = (0, import_framer_motion9.useSpring)(t2, springConfig);
  const l3 = (0, import_framer_motion9.useSpring)(t3, springConfig);
  const l4 = (0, import_framer_motion9.useSpring)(t4, springConfig);
  return { ref, layers: [l0, l1, l2, l3, l4] };
}

// src/components/motion/interactive-hero-logo/interactive-hero-logo.tsx
var import_react13 = require("react");
var import_framer_motion13 = require("framer-motion");
var import_Box13 = __toESM(require("@mui/material/Box"), 1);

// src/utils/hooks/use-image-preloader/use-image-preloader.ts
function preloadImages(srcs) {
  srcs.forEach((src) => {
    if (src) {
      const img = new Image();
      img.src = src;
    }
  });
}

// src/components/motion/interactive-hero-logo/portrait-layer/portrait-layer.tsx
var import_react9 = __toESM(require("react"), 1);
var import_framer_motion10 = require("framer-motion");
var import_Box10 = __toESM(require("@mui/material/Box"), 1);

// src/components/motion/interactive-hero-logo/portrait-layer/portrait-layer.styles.ts
var portraitWrapperSx = {
  top: "50%",
  left: "50%",
  zIndex: 3,
  width: "100%",
  height: "100%",
  overflow: "visible",
  objectFit: "contain",
  objectPosition: "center center",
  position: "absolute",
  pointerEvents: "none",
  transform: "translate(-50%, -50%) scale(3.8)"
};
var portraitImageSx = {
  width: "100%",
  height: "100%",
  objectFit: "contain",
  objectPosition: "center center",
  display: "block"
};

// src/components/motion/interactive-hero-logo/portrait-layer/portrait-layer.tsx
var import_jsx_runtime10 = require("react/jsx-runtime");
var PortraitLayer = import_react9.default.forwardRef(
  function PortraitLayer2({ portraitSrc, portraitAlt, showPortrait, portraitFadeTransition }, ref) {
    if (!portraitSrc) {
      return null;
    }
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_Box10.default, { ref, sx: portraitWrapperSx, children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      import_Box10.default,
      {
        component: import_framer_motion10.motion.img,
        alt: portraitAlt,
        src: portraitSrc,
        initial: {
          opacity: 0,
          scale: 1.035,
          filter: "blur(10px)"
        },
        animate: {
          opacity: showPortrait ? 1 : 0,
          scale: showPortrait ? 1 : 1.035,
          filter: showPortrait ? "blur(0px)" : "blur(10px)"
        },
        transition: portraitFadeTransition,
        sx: portraitImageSx
      }
    ) });
  }
);
PortraitLayer.displayName = "PortraitLayer";

// src/components/motion/interactive-hero-logo/original-logo-layer/original-logo-layer.tsx
var import_react10 = __toESM(require("react"), 1);
var import_framer_motion11 = require("framer-motion");
var import_Box11 = __toESM(require("@mui/material/Box"), 1);

// src/components/motion/interactive-hero-logo/original-logo-layer/original-logo-layer.styles.ts
var originalLayerSx = {
  position: "relative",
  zIndex: 1,
  width: 1,
  height: 1,
  willChange: "transform"
};
var activeFrameImageSx = {
  width: 1,
  height: 1
};

// src/components/motion/interactive-hero-logo/original-logo-layer/original-logo-layer.utils.ts
function getOriginalLogoLayerAnimateState(hoverPhase, hasArtisticContent) {
  const isVisible = hoverPhase === "idle" || !hasArtisticContent;
  return {
    opacity: isVisible ? 1 : 0,
    scale: isVisible ? 1 : 0.985,
    filter: isVisible ? "blur(0px)" : "blur(4px)"
  };
}

// src/components/motion/interactive-hero-logo/original-logo-layer/original-logo-layer.tsx
var import_jsx_runtime11 = require("react/jsx-runtime");
var OriginalLogoLayer = import_react10.default.forwardRef(
  function OriginalLogoLayer2({ hoverPhase, logoFadeTransition, activeFrame, logoAlt, hasArtisticContent = false, children }, ref) {
    const animateState = getOriginalLogoLayerAnimateState(hoverPhase, hasArtisticContent);
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
      import_Box11.default,
      {
        ref,
        component: import_framer_motion11.motion.div,
        initial: {
          opacity: 0,
          scale: 1,
          filter: "blur(0px)"
        },
        animate: animateState,
        transition: logoFadeTransition,
        sx: originalLayerSx,
        children: activeFrame ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_Box11.default, { component: "img", alt: logoAlt ?? "Logo", src: activeFrame, sx: activeFrameImageSx }) : children
      }
    );
  }
);
OriginalLogoLayer.displayName = "OriginalLogoLayer";

// src/components/motion/interactive-hero-logo/artistic-logo-layer/artistic-logo-layer.tsx
var import_react11 = __toESM(require("react"), 1);
var import_framer_motion12 = require("framer-motion");
var import_Box12 = __toESM(require("@mui/material/Box"), 1);

// src/components/motion/interactive-hero-logo/artistic-logo-layer/artistic-logo-layer.styles.ts
var artisticLogoSx = {
  inset: 0,
  zIndex: 2,
  width: 1,
  height: 1,
  objectFit: "contain",
  objectPosition: "center center",
  position: "absolute",
  pointerEvents: "none"
};

// src/components/motion/interactive-hero-logo/artistic-logo-layer/artistic-logo-layer.tsx
var import_jsx_runtime12 = require("react/jsx-runtime");
var ArtisticLogoLayer = import_react11.default.forwardRef(
  function ArtisticLogoLayer2({ artisticLogoSrc, showArtisticLogo, logoFadeTransition, logoAlt }, ref) {
    if (!artisticLogoSrc) {
      return null;
    }
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
      import_Box12.default,
      {
        ref,
        component: import_framer_motion12.motion.img,
        alt: logoAlt ?? "Logo",
        src: artisticLogoSrc,
        initial: {
          opacity: 1,
          scale: 1.03,
          filter: "blur(8px)"
        },
        animate: {
          opacity: showArtisticLogo ? 1 : 0,
          scale: showArtisticLogo ? 1 : 1.03,
          filter: showArtisticLogo ? "blur(0px)" : "blur(8px)"
        },
        transition: logoFadeTransition,
        sx: artisticLogoSx
      }
    );
  }
);
ArtisticLogoLayer.displayName = "ArtisticLogoLayer";

// src/components/motion/interactive-hero-logo/use-hover-phase-transition.ts
var import_react12 = require("react");

// src/components/motion/interactive-hero-logo/interactive-hero-logo.const.ts
var DEFAULT_PORTRAIT_DIRECTION = "forward";
var PORTRAIT_ACTIVATION_DELAY_MS = 500;

// src/components/motion/interactive-hero-logo/interactive-hero-logo.utils.ts
function getRandomPortraitSrc(src) {
  if (typeof src === "string") return src;
  if (src.length === 0) return "";
  return src[Math.floor(Math.random() * src.length)] ?? "";
}
function getPortraitDirectionFromAngle(angle) {
  const abs = Math.abs(angle);
  if (abs >= 157.5) return "left";
  if (angle >= 112.5) return "down-left";
  if (angle >= 67.5) return "down";
  if (angle >= 22.5) return "down-right";
  if (angle >= -22.5) return "right";
  if (angle >= -67.5) return "up-right";
  if (angle >= -112.5) return "up";
  if (angle >= -157.5) return "up-left";
  return "left";
}
function buildPortraitSourceMap(portraitSrc, portraitSources) {
  const map = {};
  if (portraitSrc) {
    map["forward"] = portraitSrc;
  }
  portraitSources?.forEach(({ direction, src }) => {
    const isEmpty = typeof src === "string" ? src === "" : src.length === 0;
    if (!isEmpty) {
      map[direction] = src;
    }
  });
  return map;
}
function getCursorStyle(reducedMotion, isPointerDown) {
  if (reducedMotion === true) return "default";
  return isPointerDown ? "grabbing" : "grab";
}
function shouldShowArtisticLogo(hoverPhase, artisticLogoSrc) {
  return Boolean(artisticLogoSrc) && hoverPhase === "artistic";
}
function getRestingHoverPhase({
  persistPortrait,
  hasActivatedPortrait,
  hasPortrait
}) {
  return persistPortrait && hasActivatedPortrait && hasPortrait ? "portrait" : "idle";
}
function resolvePointerArea(root, pointerAreaSelector) {
  if (!root || !pointerAreaSelector) return root;
  return root.closest(pointerAreaSelector) ?? root;
}
function shouldActivateOnPress(pointerType) {
  return pointerType !== "mouse";
}

// src/components/motion/interactive-hero-logo/use-hover-phase-transition.ts
function useHoverPhaseTransition({
  isHovered,
  hasPortrait,
  reducedMotion,
  persistPortrait = false
}) {
  const [hoverPhase, setHoverPhase] = (0, import_react12.useState)("idle");
  const [hasActivatedPortrait, setHasActivatedPortrait] = (0, import_react12.useState)(false);
  const [activePortraitDirection, setActivePortraitDirection] = (0, import_react12.useState)(DEFAULT_PORTRAIT_DIRECTION);
  const portraitTimeoutRef = (0, import_react12.useRef)(null);
  (0, import_react12.useEffect)(() => {
    if (portraitTimeoutRef.current) {
      globalThis.clearTimeout(portraitTimeoutRef.current);
      portraitTimeoutRef.current = null;
    }
    if (!isHovered) {
      setActivePortraitDirection(DEFAULT_PORTRAIT_DIRECTION);
      setHoverPhase(getRestingHoverPhase({ persistPortrait, hasActivatedPortrait, hasPortrait }));
      return void 0;
    }
    if (hasActivatedPortrait && hasPortrait) {
      setHoverPhase("portrait");
      return void 0;
    }
    setHoverPhase("artistic");
    if (!hasPortrait) {
      return void 0;
    }
    portraitTimeoutRef.current = globalThis.setTimeout(
      () => {
        setHasActivatedPortrait(true);
        setActivePortraitDirection(DEFAULT_PORTRAIT_DIRECTION);
        setHoverPhase("portrait");
      },
      reducedMotion ? 0 : PORTRAIT_ACTIVATION_DELAY_MS
    );
    return () => {
      if (portraitTimeoutRef.current) {
        globalThis.clearTimeout(portraitTimeoutRef.current);
        portraitTimeoutRef.current = null;
      }
    };
  }, [hasActivatedPortrait, hasPortrait, isHovered, persistPortrait, reducedMotion]);
  const activatePortrait = (0, import_react12.useCallback)(() => {
    if (!hasPortrait) return;
    setHasActivatedPortrait(true);
    setActivePortraitDirection(DEFAULT_PORTRAIT_DIRECTION);
    setHoverPhase("portrait");
  }, [hasPortrait]);
  return {
    hoverPhase,
    hasActivatedPortrait,
    activePortraitDirection,
    setActivePortraitDirection,
    activatePortrait
  };
}

// src/components/motion/interactive-hero-logo/interactive-hero-logo.styles.ts
var innerContainerSx = {
  position: "relative",
  display: "inline-flex",
  width: 1,
  height: 1,
  overflow: "visible",
  transformStyle: "preserve-3d",
  transition: "filter 240ms ease",
  mb: { xs: 0 }
};
var rootBoxSx = (cursor) => () => ({
  perspective: 1200,
  cursor,
  overflow: "visible"
});
var logoStack3dWrapperSx = {
  position: "relative",
  width: 1,
  height: 1
};

// src/components/motion/interactive-hero-logo/interactive-hero-logo.tsx
var import_jsx_runtime13 = require("react/jsx-runtime");
function InteractiveHeroLogo({
  sx,
  rootSx: rootSx2,
  frameSources,
  artisticLogoSrc,
  logoAlt,
  portraitSrc,
  portraitSources,
  portraitAlt = "Portrait",
  persistPortrait = false,
  pointerAreaSelector,
  children,
  ...other
}) {
  const reducedMotion = (0, import_framer_motion13.useReducedMotion)();
  const rootRef = (0, import_react13.useRef)(null);
  const scrub = (0, import_framer_motion13.useMotionValue)(0);
  const scrubSpring = (0, import_framer_motion13.useSpring)(scrub, { stiffness: 240, damping: 28, mass: 0.25 });
  const tiltX = (0, import_framer_motion13.useMotionValue)(0);
  const tiltY = (0, import_framer_motion13.useMotionValue)(0);
  const panX = (0, import_framer_motion13.useMotionValue)(0);
  const panY = (0, import_framer_motion13.useMotionValue)(0);
  const rotateX = (0, import_framer_motion13.useSpring)(tiltX, { stiffness: 220, damping: 13, mass: 0.24 });
  const rotateY = (0, import_framer_motion13.useSpring)(tiltY, { stiffness: 220, damping: 13, mass: 0.24 });
  const x = (0, import_framer_motion13.useSpring)(panX, { stiffness: 230, damping: 13, mass: 0.2 });
  const y = (0, import_framer_motion13.useSpring)(panY, { stiffness: 230, damping: 13, mass: 0.2 });
  const validFrames = (0, import_react13.useMemo)(() => (frameSources ?? []).filter(Boolean), [frameSources]);
  const portraitSourceMap = (0, import_react13.useMemo)(
    () => buildPortraitSourceMap(portraitSrc, portraitSources),
    [portraitSrc, portraitSources]
  );
  const hasPortrait = (0, import_react13.useMemo)(
    () => Object.values(portraitSourceMap).some(Boolean),
    [portraitSourceMap]
  );
  const allPortraitSrcs = (0, import_react13.useMemo)(
    () => Object.values(portraitSourceMap).flatMap(
      (src) => typeof src === "string" ? [src] : [...src ?? []]
    ),
    [portraitSourceMap]
  );
  (0, import_react13.useEffect)(() => {
    preloadImages(allPortraitSrcs);
  }, [allPortraitSrcs]);
  const [activePortraitSrcResolved, setActivePortraitSrcResolved] = (0, import_react13.useState)("");
  const frameCount = validFrames.length;
  const [frameIndex, setFrameIndex] = (0, import_react13.useState)(0);
  const [isPointerDown, setIsPointerDown] = (0, import_react13.useState)(false);
  const [isHovered, setIsHovered] = (0, import_react13.useState)(false);
  const {
    hoverPhase,
    hasActivatedPortrait,
    activePortraitDirection,
    setActivePortraitDirection,
    activatePortrait
  } = useHoverPhaseTransition({ isHovered, hasPortrait, reducedMotion, persistPortrait });
  (0, import_react13.useEffect)(() => {
    if (hoverPhase !== "portrait") {
      return;
    }
    tiltX.set(0);
    tiltY.set(0);
    panX.set(0);
    panY.set(0);
  }, [hoverPhase, panX, panY, tiltX, tiltY]);
  (0, import_react13.useEffect)(() => {
    if (frameCount <= 1 || reducedMotion) {
      setFrameIndex(0);
      return;
    }
    const unsubscribe = scrubSpring.on("change", (value) => {
      const normalized = Math.min(1, Math.max(0, value));
      const nextIndex = Math.round(normalized * (frameCount - 1));
      setFrameIndex(nextIndex);
    });
    return unsubscribe;
  }, [frameCount, reducedMotion, scrubSpring]);
  const handlePointerDown = (0, import_react13.useCallback)(() => setIsPointerDown(true), []);
  const handlePointerUp = (0, import_react13.useCallback)(() => setIsPointerDown(false), []);
  const handlePointerEnter = (0, import_react13.useCallback)(() => setIsHovered(true), []);
  const handleInnerPointerLeave = (0, import_react13.useCallback)(() => setIsHovered(false), []);
  const handleInnerPointerDown = (0, import_react13.useCallback)(
    (event) => {
      if (shouldActivateOnPress(event.pointerType)) activatePortrait();
    },
    [activatePortrait]
  );
  const handlePointerMove = (0, import_react13.useCallback)(
    (event) => {
      if (reducedMotion) return;
      const rect = rootRef.current?.getBoundingClientRect();
      if (!rect) return;
      const pointerX = (event.clientX - rect.left) / rect.width;
      const pointerY = (event.clientY - rect.top) / rect.height;
      const normalizedX = Math.min(1, Math.max(0, pointerX));
      const normalizedY = Math.min(1, Math.max(0, pointerY));
      if (hasActivatedPortrait) {
        const deltaX = event.clientX - (rect.left + rect.width / 2);
        const deltaY = event.clientY - (rect.top + rect.height / 2);
        const angle = Math.atan2(deltaY, deltaX) * 180 / Math.PI;
        const nextDirection = getPortraitDirectionFromAngle(angle);
        setActivePortraitDirection(nextDirection);
        tiltX.set(0);
        tiltY.set(0);
        panX.set(0);
        panY.set(0);
        return;
      }
      scrub.set(normalizedX);
      tiltX.set((0.5 - normalizedY) * 40);
      tiltY.set((normalizedX - 0.5) * 48);
      panX.set((normalizedX - 0.5) * 44);
      panY.set((normalizedY - 0.5) * 32);
    },
    [
      hasActivatedPortrait,
      panX,
      panY,
      reducedMotion,
      scrub,
      setActivePortraitDirection,
      tiltX,
      tiltY
    ]
  );
  const handlePointerLeave = (0, import_react13.useCallback)(() => {
    setIsHovered(false);
    setIsPointerDown(false);
    setActivePortraitDirection(DEFAULT_PORTRAIT_DIRECTION);
    scrub.set(0.5);
    tiltX.set(0);
    tiltY.set(0);
    panX.set(0);
    panY.set(0);
  }, [panX, panY, scrub, setActivePortraitDirection, tiltX, tiltY]);
  (0, import_react13.useEffect)(() => {
    if (!pointerAreaSelector) return void 0;
    const area = resolvePointerArea(rootRef.current, pointerAreaSelector);
    if (!area) return void 0;
    area.addEventListener("pointermove", handlePointerMove);
    area.addEventListener("pointerleave", handlePointerLeave);
    area.addEventListener("pointerdown", handlePointerDown);
    area.addEventListener("pointerup", handlePointerUp);
    area.addEventListener("pointercancel", handlePointerUp);
    return () => {
      area.removeEventListener("pointermove", handlePointerMove);
      area.removeEventListener("pointerleave", handlePointerLeave);
      area.removeEventListener("pointerdown", handlePointerDown);
      area.removeEventListener("pointerup", handlePointerUp);
      area.removeEventListener("pointercancel", handlePointerUp);
    };
  }, [
    handlePointerDown,
    handlePointerLeave,
    handlePointerMove,
    handlePointerUp,
    pointerAreaSelector
  ]);
  (0, import_react13.useEffect)(() => {
    const rawSrc = portraitSourceMap[activePortraitDirection] ?? portraitSourceMap[DEFAULT_PORTRAIT_DIRECTION];
    if (rawSrc) {
      setActivePortraitSrcResolved(getRandomPortraitSrc(rawSrc));
    }
  }, [activePortraitDirection, portraitSourceMap]);
  const activeFrame = validFrames[Math.min(frameIndex, Math.max(0, frameCount - 1))];
  const showArtisticLogo = shouldShowArtisticLogo(hoverPhase, artisticLogoSrc);
  const showPortrait = activePortraitSrcResolved && hoverPhase === "portrait";
  const shadowX = (0, import_framer_motion13.useTransform)(panX, (value) => value * -0.3);
  const shadowY = (0, import_framer_motion13.useTransform)(panY, (value) => 10 + value * 0.45);
  const shadowBlur = isHovered ? 24 : 16;
  const shadowAlpha = isHovered ? 0.34 : 0.22;
  const logoStackFilter = import_framer_motion13.useMotionTemplate`brightness(0.9) drop-shadow(${shadowX}px ${shadowY}px ${shadowBlur}px rgb(var(--mui-palette-grey-900Channel) / ${shadowAlpha}))`;
  const logoFadeTransition = reducedMotion ? { duration: 0 } : { duration: 0.55, ease: [0.22, 1, 0.36, 1] };
  const portraitFadeTransition = reducedMotion ? { duration: 0 } : { duration: 0.9, ease: [0.22, 1, 0.36, 1] };
  const cursorStyle = getCursorStyle(reducedMotion, isPointerDown);
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
    import_Box13.default,
    {
      ...other,
      ref: rootRef,
      component: import_framer_motion13.motion.div,
      ...pointerAreaSelector ? {} : {
        onPointerMove: handlePointerMove,
        onPointerLeave: handlePointerLeave,
        onPointerDown: handlePointerDown,
        onPointerUp: handlePointerUp,
        onPointerCancel: handlePointerUp
      },
      sx: [rootBoxSx(cursorStyle), ...Array.isArray(rootSx2) ? rootSx2 : [rootSx2]],
      children: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
        import_Box13.default,
        {
          onPointerEnter: handlePointerEnter,
          onPointerLeave: handleInnerPointerLeave,
          onPointerDown: handleInnerPointerDown,
          sx: [innerContainerSx, ...Array.isArray(sx) ? sx : [sx]],
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
              import_Box13.default,
              {
                component: import_framer_motion13.motion.div,
                style: reducedMotion ? void 0 : {
                  rotateX,
                  rotateY,
                  x,
                  y,
                  filter: logoStackFilter
                },
                sx: logoStack3dWrapperSx,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
                    OriginalLogoLayer,
                    {
                      hoverPhase,
                      logoFadeTransition,
                      activeFrame,
                      logoAlt,
                      hasArtisticContent: Boolean(artisticLogoSrc),
                      children
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
                    ArtisticLogoLayer,
                    {
                      artisticLogoSrc,
                      showArtisticLogo,
                      logoFadeTransition,
                      logoAlt
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
              PortraitLayer,
              {
                portraitSrc: activePortraitSrcResolved,
                portraitAlt,
                showPortrait: Boolean(showPortrait),
                portraitFadeTransition
              }
            )
          ]
        }
      )
    }
  );
}

// src/components/motion/hero-buttons-row/hero-buttons-row.tsx
var import_framer_motion14 = require("framer-motion");
var import_Box14 = __toESM(require("@mui/material/Box"), 1);
var import_Button = __toESM(require("@mui/material/Button"), 1);

// src/components/motion/hero-buttons-row/hero-buttons-row.styles.ts
var rowSx = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: { xs: 1.25, sm: 1.5 }
};
var buttonSx = {
  minWidth: 156,
  height: 48,
  borderColor: "currentColor"
};

// src/components/motion/hero-buttons-row/hero-buttons-row.tsx
var import_jsx_runtime14 = require("react/jsx-runtime");
function HeroButtonsRow({ items, motionProps, sx, ...other }) {
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_Box14.default, { sx: [rowSx, ...Array.isArray(sx) ? sx : [sx]], ...other, children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_framer_motion14.motion.div, { ...motionProps, children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
    import_Button.default,
    {
      href: item.href,
      target: item.target,
      rel: item.rel,
      startIcon: item.startIcon,
      endIcon: item.endIcon,
      color: "inherit",
      size: "large",
      variant: item.variant ?? "contained",
      sx: buttonSx,
      children: item.label
    }
  ) }, item.label)) });
}

// src/components/material/navigation/floating-sub-nav/floating-sub-nav.tsx
var import_react19 = require("react");
var import_framer_motion16 = require("framer-motion");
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
var import_react18 = __toESM(require("react"), 1);
var import_framer_motion15 = require("framer-motion");
var import_Box15 = __toESM(require("@mui/material/Box"), 1);
var import_Stack = __toESM(require("@mui/material/Stack"), 1);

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
var import_react17 = __toESM(require("react"), 1);
var import_Tooltip3 = __toESM(require("@mui/material/Tooltip"), 1);
var import_ButtonBase = __toESM(require("@mui/material/ButtonBase"), 1);

// src/components/theming/interactive-states/state-group/state-group.tsx
var import_react15 = require("react");

// src/components/theming/interactive-states/state-group/state-group-context.ts
var import_react14 = require("react");
var StateGroupContext = (0, import_react14.createContext)(null);

// src/components/theming/interactive-states/state-group/state-group.tsx
var import_jsx_runtime15 = require("react/jsx-runtime");
function StateGroup({ current = null, active = true, children }) {
  const value = (0, import_react15.useMemo)(() => ({ current, active }), [current, active]);
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(StateGroupContext.Provider, { value, children });
}
StateGroup.displayName = "StateGroup";

// src/components/theming/interactive-states/state-group/use-state-group-member.ts
var import_react16 = require("react");
function useStateGroupMember(id) {
  const group = (0, import_react16.useContext)(StateGroupContext);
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
var import_jsx_runtime16 = require("react/jsx-runtime");
var SubNavButton = import_react17.default.forwardRef(
  function SubNavButton2({ item, isActive, onPress }, ref) {
    const handleClick = (0, import_react17.useCallback)(() => onPress(item.id), [onPress, item.id]);
    return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_Tooltip3.default, { title: item.label, placement: "top", arrow: true, children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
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
var import_jsx_runtime17 = require("react/jsx-runtime");
var NavPill = import_react18.default.forwardRef(function NavPill2({ items, activeId, onPress }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
    import_framer_motion15.m.div,
    {
      ref,
      variants: pillVariants,
      initial: "initial",
      animate: "animate",
      exit: "exit",
      transition: pillTransition,
      children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_Box15.default, { component: "nav", "aria-label": "Section navigation", sx: pillSx, children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_Stack.default, { direction: "row", spacing: PILL_BUTTON_ROW_SPACING, children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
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
var import_jsx_runtime18 = require("react/jsx-runtime");
function FloatingSubNav({ items, activeId, onSelect, sticky = false }) {
  const handlePress = (0, import_react19.useCallback)((id) => onSelect(id), [onSelect]);
  if (sticky) {
    return /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_Box16.default, { sx: stickyWrapperSx, children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_Box16.default, { sx: stickyInnerSx, children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_framer_motion16.AnimatePresence, { children: activeId !== null && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(NavPill, { items, activeId, onPress: handlePress }) }) }) });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_framer_motion16.AnimatePresence, { children: activeId !== null && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_Box16.default, { sx: fixedWrapperSx, children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(NavPill, { items, activeId, onPress: handlePress }) }) });
}

// src/components/motion/floating-side-nav/floating-side-nav.tsx
var import_react20 = __toESM(require("react"), 1);
var import_framer_motion17 = require("framer-motion");
var import_styles4 = require("@mui/material/styles");
var import_useMediaQuery3 = __toESM(require("@mui/material/useMediaQuery"), 1);
var import_Box17 = __toESM(require("@mui/material/Box"), 1);
var import_ButtonBase2 = __toESM(require("@mui/material/ButtonBase"), 1);
var import_Tooltip4 = __toESM(require("@mui/material/Tooltip"), 1);
var import_Typography3 = __toESM(require("@mui/material/Typography"), 1);

// src/components/motion/floating-side-nav/floating-side-nav.animations.ts
var SIDE_NAV_EASING = [0.4, 0, 0.2, 1];
var SIDE_NAV_TRANSITION_DURATION = 0.28;
var sideNavTransition = {
  duration: SIDE_NAV_TRANSITION_DURATION,
  ease: SIDE_NAV_EASING
};
var sideNavVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 10 }
};
var sideNavColumnVariants = {
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -10 }
};

// src/utils/theme/viewport-queries/viewport-queries.ts
var SHORT_VIEWPORT_MAX_HEIGHT = 900;
var minWidthQuery = (minWidth) => `@media (min-width:${minWidth}px)`;

// src/components/motion/floating-side-nav/floating-side-nav.const.ts
var SIDE_NAV_ITEM_MIN_HEIGHT = {
  xs: 32,
  sm: 40,
  md: 48,
  lg: 76
};
var SIDE_NAV_ITEM_ICON_SIZE = {
  xs: 18,
  sm: 22,
  md: 26,
  lg: 30
};
var SIDE_NAV_BOTTOM = {
  xs: 8,
  sm: 16,
  md: 24,
  lg: 24,
  xl: 0
};
var SIDE_NAV_ITEM_GAP = {
  xs: 0,
  sm: 4,
  md: 6,
  lg: 6
};
var SIDE_NAV_PILL_PADDING = 6;
var SIDE_NAV_PILL_BORDER_WIDTH = 1;
var perBreakpoint = (value) => ({
  xs: value("xs"),
  sm: value("sm"),
  md: value("md"),
  lg: value("lg"),
  xl: value("xl")
});
var SIDE_NAV_HEIGHT = perBreakpoint(
  (bp) => bp === "xl" ? 0 : SIDE_NAV_ITEM_MIN_HEIGHT[bp] + 2 * (SIDE_NAV_PILL_PADDING + SIDE_NAV_PILL_BORDER_WIDTH)
);
var SIDE_NAV_BOTTOM_CLEARANCE = perBreakpoint(
  (bp) => SIDE_NAV_HEIGHT[bp] + SIDE_NAV_BOTTOM[bp]
);
var SIDE_NAV_SIDE_LEFT = 20;
var SIDE_NAV_SIDE_WIDTH = SIDE_NAV_ITEM_MIN_HEIGHT.lg + 2 * (SIDE_NAV_PILL_PADDING + SIDE_NAV_PILL_BORDER_WIDTH);
var SIDE_NAV_SIDE_RIGHT_EDGE = SIDE_NAV_SIDE_LEFT + SIDE_NAV_SIDE_WIDTH;
var SIDE_NAV_COMPACT_ITEM_SIZE = 64;
var SIDE_NAV_COMPACT_ICON_SIZE = 26;
var SIDE_NAV_COMPACT_LABEL_FONT_SIZE = 10;
var getSideNavCompactColumnHeight = (count) => count * SIDE_NAV_COMPACT_ITEM_SIZE + Math.max(0, count - 1) * SIDE_NAV_ITEM_GAP.lg + 2 * (SIDE_NAV_PILL_PADDING + SIDE_NAV_PILL_BORDER_WIDTH);

// src/components/motion/floating-side-nav/floating-side-nav.styles.ts
var grey500Ch2 = (theme) => theme.vars.palette.grey["500Channel"];
var pxScale = (scale2) => ({
  xs: `${scale2.xs}px`,
  sm: `${scale2.sm}px`,
  md: `${scale2.md}px`,
  lg: `${scale2.lg}px`
});
var floatingSideNavWrapperSx = (theme) => ({
  position: "fixed",
  bottom: { ...pxScale(SIDE_NAV_BOTTOM), xl: "auto" },
  top: { xl: "50%" },
  left: { xs: "50%", xl: `${SIDE_NAV_SIDE_LEFT}px` },
  transform: { xs: "translateX(-50%)", xl: "translateY(-50%)" },
  width: { xs: "max-content", xl: "auto" },
  maxWidth: { xs: "100%", xl: "none" },
  zIndex: theme.zIndex.speedDial
});
var floatingSideNavPillSx = (theme) => ({
  display: "flex",
  // Row (bar) below `xl`, column (side column) from `xl` up.
  flexDirection: { xs: "row", xl: "column" },
  // Per-breakpoint px (not spacing units): zero at `xs` so 9 items fit 320px.
  // `lg` value (6px) carries up to `xl`, the column's original gap.
  gap: pxScale(SIDE_NAV_ITEM_GAP),
  // In px, not spacing units, so the exported SIDE_NAV_HEIGHT holds whatever the theme's spacing.
  p: `${SIDE_NAV_PILL_PADDING}px`,
  borderRadius: 2.5,
  bgcolor: "background.paper",
  border: `${SIDE_NAV_PILL_BORDER_WIDTH}px solid ${channelAlpha(grey500Ch2(theme), 0.14)}`,
  boxShadow: `0 2px 8px 0 ${channelAlpha(grey500Ch2(theme), 0.1)}, 0 8px 32px -4px ${channelAlpha(grey500Ch2(theme), 0.18)}`,
  ...theme.applyStyles("dark", {
    border: `${SIDE_NAV_PILL_BORDER_WIDTH}px solid ${channelAlpha(grey500Ch2(theme), 0.08)}`,
    boxShadow: `0 1px 4px 0 ${channelAlpha(theme.vars.palette.common.blackChannel, 0.12)}`
  })
});
var floatingSideNavItemSx = (isActive) => (theme) => ({
  display: "flex",
  // Row layout (icon beside label) below `lg`, where the label is hidden and a
  // Tooltip stands in for it; column (icon above label) at `lg`+, matching the
  // reference app's own breakpoint.
  flexDirection: { xs: "row", lg: "column" },
  gap: { xs: 0, lg: 0.75 },
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
  width: SIDE_NAV_ITEM_MIN_HEIGHT,
  height: SIDE_NAV_ITEM_MIN_HEIGHT,
  minHeight: SIDE_NAV_ITEM_MIN_HEIGHT,
  p: 0,
  borderRadius: 1.5,
  color: isActive ? "primary.main" : "text.disabled",
  ...interactiveStateSx({ current: isActive })(theme)
});
var floatingSideNavIconSx = {
  display: "flex",
  flexShrink: 0,
  fontSize: SIDE_NAV_ITEM_ICON_SIZE
};
var floatingSideNavLabelSx = {
  display: { xs: "none", lg: "block" },
  fontWeight: 600,
  letterSpacing: 0.3,
  lineHeight: 1,
  color: "inherit",
  textAlign: "center"
};
var floatingSideNavColumnQuery = (columnFrom) => minWidthQuery(columnFrom);
var floatingSideNavShortColumnQuery = (columnFrom) => `@media (min-width:${columnFrom}px) and (max-height:${SHORT_VIEWPORT_MAX_HEIGHT - 0.05}px)`;
var floatingSideNavWrapperColumnFromSx = (columnFrom) => (theme) => {
  const xl = theme.breakpoints.values.xl;
  return {
    ...columnFrom > xl && {
      [`@media (min-width:${xl}px) and (max-width:${columnFrom - 0.05}px)`]: {
        top: "auto",
        bottom: `${SIDE_NAV_BOTTOM.lg}px`,
        left: "50%",
        transform: "translateX(-50%)",
        width: "max-content",
        maxWidth: "100%"
      }
    },
    [floatingSideNavColumnQuery(columnFrom)]: {
      top: "50%",
      bottom: "auto",
      left: `${SIDE_NAV_SIDE_LEFT}px`,
      transform: "translateY(-50%)",
      width: "auto",
      maxWidth: "none"
    },
    [floatingSideNavShortColumnQuery(columnFrom)]: {
      top: "calc(50% + var(--layout-header-desktop-height, 0px) / 2)"
    }
  };
};
var floatingSideNavPillColumnFromSx = (columnFrom) => (theme) => {
  const xl = theme.breakpoints.values.xl;
  return {
    ...columnFrom > xl && {
      [`@media (min-width:${xl}px) and (max-width:${columnFrom - 0.05}px)`]: {
        flexDirection: "row"
      }
    },
    [floatingSideNavColumnQuery(columnFrom)]: { flexDirection: "column" }
  };
};
var floatingSideNavCompactItemSx = (columnFrom) => ({
  [floatingSideNavShortColumnQuery(columnFrom)]: {
    width: SIDE_NAV_COMPACT_ITEM_SIZE,
    height: SIDE_NAV_COMPACT_ITEM_SIZE,
    minHeight: SIDE_NAV_COMPACT_ITEM_SIZE,
    gap: 0.5
  }
});
var floatingSideNavCompactIconSx = (columnFrom) => ({
  [floatingSideNavShortColumnQuery(columnFrom)]: { fontSize: SIDE_NAV_COMPACT_ICON_SIZE }
});
var floatingSideNavCompactLabelSx = (columnFrom) => ({
  [floatingSideNavShortColumnQuery(columnFrom)]: { fontSize: SIDE_NAV_COMPACT_LABEL_FONT_SIZE }
});

// src/components/motion/floating-side-nav/floating-side-nav.tsx
var import_jsx_runtime19 = require("react/jsx-runtime");
var FloatingSideNav = import_react20.default.forwardRef(
  function FloatingSideNav2({ items, isVisible, activeId, onSelect, columnFrom, sx, ...other }, ref) {
    const theme = (0, import_styles4.useTheme)();
    const switchWidth = columnFrom ?? theme.breakpoints.values.xl;
    const isColumn = (0, import_useMediaQuery3.default)(`(min-width:${switchWidth}px)`);
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(import_framer_motion17.AnimatePresence, { children: isVisible && /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(import_Box17.default, { sx: [floatingSideNavWrapperSx, floatingSideNavWrapperColumnFromSx(switchWidth)], children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
      import_framer_motion17.motion.div,
      {
        variants: isColumn ? sideNavColumnVariants : sideNavVariants,
        initial: "initial",
        animate: "animate",
        exit: "exit",
        transition: sideNavTransition,
        children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
          import_Box17.default,
          {
            ref,
            component: "nav",
            "aria-label": "Section navigation",
            sx: [
              floatingSideNavPillSx,
              floatingSideNavPillColumnFromSx(switchWidth),
              ...Array.isArray(sx) ? sx : [sx]
            ],
            ...other,
            children: items.map((item) => {
              const isActive = activeId === item.id;
              return (
                // Tooltip surfaces the label in the bar below `lg`, where it's visually hidden, or the item's own `tooltip`.
                /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
                  import_Tooltip4.default,
                  {
                    title: item.tooltip ?? item.label,
                    describeChild: item.tooltip !== void 0,
                    placement: isColumn ? "right" : "top",
                    arrow: true,
                    children: /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(
                      import_ButtonBase2.default,
                      {
                        component: "button",
                        type: "button",
                        "aria-label": item.label,
                        "aria-pressed": isActive,
                        onClick: () => onSelect(item.id),
                        sx: [
                          floatingSideNavItemSx(isActive),
                          floatingSideNavCompactItemSx(switchWidth)
                        ],
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
                            import_Box17.default,
                            {
                              "aria-hidden": "true",
                              sx: [floatingSideNavIconSx, floatingSideNavCompactIconSx(switchWidth)],
                              children: item.icon
                            }
                          ),
                          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
                            import_Typography3.default,
                            {
                              variant: "caption",
                              component: "span",
                              sx: [floatingSideNavLabelSx, floatingSideNavCompactLabelSx(switchWidth)],
                              children: item.label
                            }
                          )
                        ]
                      }
                    )
                  },
                  item.id
                )
              );
            })
          }
        )
      }
    ) }) });
  }
);
FloatingSideNav.displayName = "FloatingSideNav";

// src/components/material/layout/page-subsection-intro/page-subsection-intro.tsx
var import_react24 = __toESM(require("react"), 1);
var import_framer_motion18 = require("framer-motion");
var import_Box21 = __toESM(require("@mui/material/Box"), 1);
var import_Button2 = __toESM(require("@mui/material/Button"), 1);
var import_Grid = __toESM(require("@mui/material/Grid"), 1);
var import_Typography5 = __toESM(require("@mui/material/Typography"), 1);

// src/components/material/data-display/decorative-mark/decorative-mark.tsx
var import_react21 = __toESM(require("react"), 1);
var import_Box18 = __toESM(require("@mui/material/Box"), 1);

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
var import_jsx_runtime20 = require("react/jsx-runtime");
var SVG_MARK_SX = {
  "corner-plus": cornerPlusSx,
  "corner-x": cornerXSx,
  "triangle-left": triangleLeftSx,
  "triangle-down": triangleDownSx
};
var DecorativeMark = import_react21.default.forwardRef(
  function DecorativeMark2({ kind, vertical, sx, ...other }, ref) {
    if (kind === "border-line" || kind === "dot") {
      const markSx = kind === "dot" ? dotSx : borderLineSx(vertical);
      return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
        import_Box18.default,
        {
          ref,
          "aria-hidden": "true",
          sx: [markSx, ...toSxArray(sx)],
          ...other
        }
      );
    }
    const { viewBox, d, paint } = DECORATIVE_MARK_SVG_SHAPES[kind];
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
      import_Box18.default,
      {
        component: "svg",
        ref,
        "aria-hidden": "true",
        sx: [SVG_MARK_SX[kind], ...toSxArray(sx)],
        viewBox,
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ...other,
        children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("path", { d, ...{ [paint]: "currentColor" } })
      }
    );
  }
);
DecorativeMark.displayName = "DecorativeMark";

// src/components/material/data-display/icon/giselle/giselle-icon.tsx
var import_react22 = require("react");
var import_react23 = require("@iconify/react");
var import_Box19 = __toESM(require("@mui/material/Box"), 1);

// src/components/material/data-display/icon/giselle/giselle-icon.styles.ts
var giselleIconRootSx = (width, height) => ({
  lineHeight: 0,
  display: "inline-flex",
  flexShrink: 0,
  width,
  height
});

// src/components/material/data-display/icon/giselle/giselle-icon.tsx
var import_jsx_runtime21 = require("react/jsx-runtime");
function GiselleIconBase({
  icon,
  width = 20,
  height,
  sx,
  className,
  style,
  flip: flip2,
  rotate: rotate2,
  ...other
}) {
  const h = height ?? width;
  return /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
    import_Box19.default,
    {
      component: "span",
      sx: [giselleIconRootSx(width, h), ...Array.isArray(sx) ? sx : [sx]],
      ...other,
      children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
        import_react23.Icon,
        {
          icon,
          width: "100%",
          height: "100%",
          flip: flip2,
          rotate: rotate2,
          className,
          style
        }
      )
    }
  );
}
var GiselleIcon = (0, import_react22.memo)(GiselleIconBase);
GiselleIcon.displayName = "GiselleIcon";

// src/components/material/layout/section-title/section-title.tsx
var import_Box20 = __toESM(require("@mui/material/Box"), 1);
var import_Typography4 = __toESM(require("@mui/material/Typography"), 1);
var import_jsx_runtime22 = require("react/jsx-runtime");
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
  const accent = txtGradient ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(import_Box20.default, { component: "span", sx: [txtGradientSpanSx, ...toArray(slotProps?.txtGradient?.sx)], children: txtGradient }) : null;
  return /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(import_Box20.default, { sx: [sectionTitleRootSx, ...toArray(sx)], ...other, children: [
    caption ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(SectionCaption, { title: caption, sx: slotProps?.caption?.sx }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(import_Typography4.default, { component: titleComponent, variant: titleVariant, sx: slotProps?.title?.sx, children: [
      title,
      " ",
      accent
    ] }),
    description ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(import_Box20.default, { sx: [sectionTitleDescriptionSx, ...toArray(slotProps?.description?.sx)], children: description }) : null
  ] });
}

// src/components/material/layout/page-subsection-intro/page-subsection-intro.const.ts
var PAGE_SUBSECTION_INTRO_GRID_ROW_SPACING = { xs: 3, md: 0 };
var PAGE_SUBSECTION_INTRO_GRID_COLUMN_SPACING = {
  xs: 0,
  md: 8
};
var PAGE_SUBSECTION_INTRO_TITLE_GRID_SIZE = { xs: 12, md: 6, lg: 6 };
var PAGE_SUBSECTION_INTRO_TEXT_GRID_SIZE = { xs: 12, md: 6, lg: 6 };
var PAGE_SUBSECTION_INTRO_TITLE_COMPONENT = "h3";
var PAGE_SUBSECTION_INTRO_TITLE_VARIANT = "h3";
var PAGE_SUBSECTION_INTRO_CTA_SIZE = "large";
var PAGE_SUBSECTION_INTRO_CTA_COLOR = "inherit";
var PAGE_SUBSECTION_INTRO_CTA_VARIANT = "outlined";
var PAGE_SUBSECTION_INTRO_CTA_ICON = "eva:arrow-ios-forward-fill";
var PAGE_SUBSECTION_INTRO_DECORATION_INSET = 80;
var PAGE_SUBSECTION_INTRO_TRIANGLE_OPACITY = 0.4;

// src/components/material/layout/page-subsection-intro/page-subsection-intro.styles.ts
var inset = PAGE_SUBSECTION_INTRO_DECORATION_INSET;
var pageSubsectionIntroRootSx = {
  pt: 10,
  textAlign: { xs: "center", md: "left" }
};
var pageSubsectionIntroTextSx = {
  fontSize: { md: 20 },
  lineHeight: { md: 1.8 },
  color: "text.disabled"
};
var pageSubsectionIntroLeadTextSx = { color: "text.primary" };
var pageSubsectionIntroCtaSx = { mx: "auto", mt: 5 };
var PAGE_SUBSECTION_INTRO_DEFAULT_DECORATION = [
  {
    kind: "triangle-left",
    sx: { left: inset, top: inset, opacity: PAGE_SUBSECTION_INTRO_TRIANGLE_OPACITY }
  },
  { kind: "border-line", vertical: true, sx: { left: inset, top: 0 } }
];

// src/components/material/layout/page-subsection-intro/page-subsection-intro.animations.ts
var PAGE_SUBSECTION_INTRO_ENTRANCE_DISTANCE = 24;
var PAGE_SUBSECTION_INTRO_ENTRANCE_VARIANTS = fade("inUp", {
  distance: PAGE_SUBSECTION_INTRO_ENTRANCE_DISTANCE
});

// src/components/material/layout/page-subsection-intro/page-subsection-intro.utils.ts
function resolvePageSubsectionIntroDecoration(decoration) {
  if (decoration === true) return PAGE_SUBSECTION_INTRO_DEFAULT_DECORATION;
  if (decoration === false) return [];
  return decoration;
}
function resolvePageSubsectionIntroEntranceVariants(reducedMotion) {
  return reducedMotion ? void 0 : PAGE_SUBSECTION_INTRO_ENTRANCE_VARIANTS;
}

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

// src/components/material/layout/page-subsection-intro/page-subsection-intro.tsx
var import_jsx_runtime23 = require("react/jsx-runtime");
var PageSubsectionIntro = import_react24.default.forwardRef(
  function PageSubsectionIntro2({
    caption,
    title,
    titleHighlight,
    leadText,
    restText,
    cta,
    titleComponent = PAGE_SUBSECTION_INTRO_TITLE_COMPONENT,
    decoration = true,
    sx,
    ...other
  }, ref) {
    const marks = resolvePageSubsectionIntroDecoration(decoration);
    const entranceVariants = resolvePageSubsectionIntroEntranceVariants((0, import_framer_motion18.useReducedMotion)());
    return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
      import_Box21.default,
      {
        ref,
        sx: [pageSubsectionIntroRootSx, ...Array.isArray(sx) ? sx : [sx]],
        ...other,
        children: /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(MotionViewport, { children: [
          marks.map((mark, index) => /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(DecorativeMark, { ...mark }, index)),
          /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(
            import_Grid.default,
            {
              container: true,
              rowSpacing: PAGE_SUBSECTION_INTRO_GRID_ROW_SPACING,
              columnSpacing: PAGE_SUBSECTION_INTRO_GRID_COLUMN_SPACING,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(import_Grid.default, { size: PAGE_SUBSECTION_INTRO_TITLE_GRID_SIZE, children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
                  SectionTitle,
                  {
                    caption,
                    title,
                    txtGradient: titleHighlight,
                    titleComponent,
                    titleVariant: PAGE_SUBSECTION_INTRO_TITLE_VARIANT
                  }
                ) }),
                /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(import_Grid.default, { size: PAGE_SUBSECTION_INTRO_TEXT_GRID_SIZE, children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(import_framer_motion18.m.div, { variants: entranceVariants, children: /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_Typography5.default, { sx: pageSubsectionIntroTextSx, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(import_Box21.default, { component: "span", sx: pageSubsectionIntroLeadTextSx, children: leadText }),
                  restText && /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_jsx_runtime23.Fragment, { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("br", {}),
                    restText
                  ] })
                ] }) }) })
              ]
            }
          ),
          cta && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(import_framer_motion18.m.div, { variants: entranceVariants, children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
            import_Button2.default,
            {
              size: PAGE_SUBSECTION_INTRO_CTA_SIZE,
              color: PAGE_SUBSECTION_INTRO_CTA_COLOR,
              variant: PAGE_SUBSECTION_INTRO_CTA_VARIANT,
              href: resolveSafeHref(cta.href),
              target: cta.target,
              rel: cta.target === "_blank" ? "noopener" : void 0,
              startIcon: cta.startIcon,
              endIcon: cta.icon ?? (!cta.startIcon && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(GiselleIcon, { icon: PAGE_SUBSECTION_INTRO_CTA_ICON, "aria-hidden": "true" })),
              sx: pageSubsectionIntroCtaSx,
              children: cta.label
            }
          ) })
        ] })
      }
    );
  }
);
PageSubsectionIntro.displayName = "PageSubsectionIntro";

// src/components/motion/scroll-progress/scroll-progress.tsx
var import_react26 = __toESM(require("react"), 1);
var import_framer_motion20 = require("framer-motion");
var import_Box22 = __toESM(require("@mui/material/Box"), 1);

// src/components/motion/scroll-progress/use-scroll-progress.ts
var import_react25 = require("react");
var import_framer_motion19 = require("framer-motion");
function useScrollProgress(target = "document") {
  const elementRef = (0, import_react25.useRef)(null);
  const { scrollYProgress } = (0, import_framer_motion19.useScroll)(
    target === "container" ? { container: elementRef } : void 0
  );
  return { scrollYProgress, elementRef };
}

// src/components/motion/scroll-progress/scroll-progress.styles.ts
var scrollProgressRootSx = (thickness, color) => (theme) => {
  const { light, main } = theme.vars.palette[color];
  return {
    position: "fixed",
    zIndex: theme.zIndex.appBar + 1,
    top: 0,
    left: 0,
    right: 0,
    height: thickness,
    background: `linear-gradient(to right, ${light}, ${main})`,
    transformOrigin: "0%"
  };
};
var scrollProgressBarStyle = (scaleX) => ({ scaleX });

// src/components/motion/scroll-progress/scroll-progress.const.ts
var SCROLL_PROGRESS_DEFAULT_THICKNESS = 4;
var SCROLL_PROGRESS_SPRING_STIFFNESS = 100;
var SCROLL_PROGRESS_SPRING_DAMPING = 30;
var SCROLL_PROGRESS_SPRING_REST_DELTA = 1e-3;

// src/components/motion/scroll-progress/scroll-progress.tsx
var import_jsx_runtime24 = require("react/jsx-runtime");
var ScrollProgress = import_react26.default.forwardRef(
  function ScrollProgress2({ thickness = SCROLL_PROGRESS_DEFAULT_THICKNESS, color = "primary", progress, sx, ...other }, ref) {
    const { scrollYProgress: internalProgress } = useScrollProgress();
    const scrollYProgress = progress ?? internalProgress;
    const scaleX = (0, import_framer_motion20.useSpring)(scrollYProgress, {
      stiffness: SCROLL_PROGRESS_SPRING_STIFFNESS,
      damping: SCROLL_PROGRESS_SPRING_DAMPING,
      restDelta: SCROLL_PROGRESS_SPRING_REST_DELTA
    });
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
      import_Box22.default,
      {
        ref,
        component: import_framer_motion20.motion.div,
        style: scrollProgressBarStyle(scaleX),
        sx: [scrollProgressRootSx(thickness, color), ...Array.isArray(sx) ? sx : [sx]],
        ...other
      }
    );
  }
);
ScrollProgress.displayName = "ScrollProgress";

// src/components/motion/highlight-carousel/highlight-carousel.tsx
var import_react28 = __toESM(require("react"), 1);
var import_framer_motion21 = require("framer-motion");
var import_Box24 = __toESM(require("@mui/material/Box"), 1);
var import_Link = __toESM(require("@mui/material/Link"), 1);
var import_IconButton = __toESM(require("@mui/material/IconButton"), 1);
var import_Typography7 = __toESM(require("@mui/material/Typography"), 1);

// src/components/motion/highlight-carousel/highlight-carousel.styles.ts
var COMMON_BLACK_CHANNEL3 = "var(--mui-palette-common-blackChannel)";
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
  background: `linear-gradient(to top, ${channelAlpha(COMMON_BLACK_CHANNEL3, 1)} 0%, ${channelAlpha(COMMON_BLACK_CHANNEL3, 0.5)} 40%, transparent 69%)`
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
var highlightTextVariants = (distance) => ({
  enter: (step) => ({
    opacity: 0,
    x: step >= 0 ? distance : -distance
  }),
  center: { opacity: 1, x: 0 },
  exit: (step) => ({
    opacity: 0,
    x: step >= 0 ? -distance : distance
  })
});

// src/components/motion/highlight-carousel/highlight-dots/highlight-dots.tsx
var import_react27 = __toESM(require("react"), 1);
var import_Box23 = __toESM(require("@mui/material/Box"), 1);
var import_ButtonBase3 = __toESM(require("@mui/material/ButtonBase"), 1);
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
var import_jsx_runtime25 = require("react/jsx-runtime");
var HighlightDots = import_react27.default.forwardRef(
  function HighlightDots2({ count, selectedIndex, onSelect, sx, ...other }, ref) {
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(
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
            return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
              import_ButtonBase3.default,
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
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_Typography6.default, { component: "span", "aria-live": "polite", sx: highlightDotsLiveRegionSx, children: highlightDotsAnnouncement(selectedIndex, count) })
        ]
      }
    );
  }
);
HighlightDots.displayName = "HighlightDots";

// src/components/motion/highlight-carousel/highlight-carousel.tsx
var import_jsx_runtime26 = require("react/jsx-runtime");
function wrapIndex(index, count) {
  return (Math.trunc(index) % count + count) % count;
}
var HighlightCarousel = import_react28.default.forwardRef(
  function HighlightCarousel2({ cards, navigation = "overlay", activeIndex, onActiveIndexChange, ratio, sx, ...other }, ref) {
    const [internalIndex, setInternalIndex] = (0, import_react28.useState)(0);
    const reducedMotion = (0, import_framer_motion21.useReducedMotion)();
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
    const card = /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(
      import_Box24.default,
      {
        ref: isDotsBelow ? void 0 : ref,
        sx: isDotsBelow ? [highlightCarouselRootSx, ...ratioSx, highlightDotsCardSx] : [highlightCarouselRootSx, ...ratioSx, ...rootSx2],
        ...isDotsBelow ? {} : other,
        children: [
          cards.map((card2, index) => /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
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
          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_Box24.default, { "aria-hidden": true, sx: highlightScrimSx }),
          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_Box24.default, { sx: highlightTextSlotSx, children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_framer_motion21.AnimatePresence, { mode: "wait", custom: step, children: /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(
            import_framer_motion21.m.div,
            {
              custom: step,
              variants: textVariants,
              initial: "enter",
              animate: "center",
              exit: "exit",
              transition: { duration: 0.28, ease: "easeOut" },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_Typography7.default, { variant: "h4", sx: highlightTitleSx, children: selectedCard?.title }),
                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_Typography7.default, { variant: "body1", sx: highlightDetailTextSx, children: selectedCard?.description }),
                selectedCard?.href && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
                  import_Link.default,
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
                !selectedCard?.href && selectedCard?.linkLabel && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_Typography7.default, { variant: "body2", sx: highlightLearnMoreLinkSx, children: selectedCard.linkLabel })
              ]
            },
            selectedIndex
          ) }) }),
          hasNavigation && !isDotsBelow && /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_Box24.default, { sx: highlightControlsRowSx, children: [
            /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_Typography7.default, { variant: "caption", "aria-live": "polite", sx: highlightIndexLabelSx, children: [
              selectedIndex + 1,
              "/",
              cards.length
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
              import_IconButton.default,
              {
                "aria-label": "Previous highlight",
                size: "small",
                onClick: () => goTo(selectedIndex - 1, -1),
                sx: highlightArrowButtonSx,
                children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(GiselleIcon, { icon: "solar:alt-arrow-left-bold", width: 18, "aria-hidden": "true" })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
              import_IconButton.default,
              {
                "aria-label": "Next highlight",
                size: "small",
                onClick: () => goTo(selectedIndex + 1, 1),
                sx: highlightArrowButtonSx,
                children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(GiselleIcon, { icon: "solar:alt-arrow-right-bold", width: 18, "aria-hidden": "true" })
              }
            )
          ] })
        ]
      }
    );
    if (!isDotsBelow) return card;
    return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_Box24.default, { ref, sx: [highlightDotsWrapperSx, ...rootSx2], ...other, children: [
      card,
      hasNavigation && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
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

// src/components/motion/image-carousel/image-carousel.tsx
var import_react30 = __toESM(require("react"), 1);
var import_framer_motion22 = require("framer-motion");
var import_Box25 = __toESM(require("@mui/material/Box"), 1);
var import_IconButton2 = __toESM(require("@mui/material/IconButton"), 1);
var import_Link2 = __toESM(require("@mui/material/Link"), 1);
var import_Typography8 = __toESM(require("@mui/material/Typography"), 1);

// src/components/motion/image-carousel/image-carousel.animations.ts
var IMAGE_CAROUSEL_TEXT_SLIDE_DISTANCE = 24;
var IMAGE_CAROUSEL_TEXT_DURATION_SECONDS = 0.28;
var imageCarouselTextVariants = (distance) => ({
  enter: (step) => ({ opacity: 0, x: step >= 0 ? distance : -distance }),
  center: { opacity: 1, x: 0 },
  exit: (step) => ({ opacity: 0, x: step >= 0 ? -distance : distance })
});

// src/components/motion/image-carousel/image-carousel.const.ts
var IMAGE_CAROUSEL_SWIPE_DISTANCE_PX = 40;
var IMAGE_CAROUSEL_DEFAULT_RATIO = "4 / 3";
var IMAGE_CAROUSEL_ARROW_ATTRIBUTE = "data-carousel-arrow";
var IMAGE_CAROUSEL_PREVIOUS_LABEL = "Previous image";
var IMAGE_CAROUSEL_NEXT_LABEL = "Next image";

// src/components/motion/image-carousel/image-carousel.styles.ts
var COMMON_WHITE_CHANNEL2 = "var(--mui-palette-common-whiteChannel)";
var imageCarouselRootSx = {
  position: "relative",
  width: "100%",
  touchAction: "pan-y",
  userSelect: "none",
  outline: "none",
  borderRadius: 4,
  "&:focus-visible": {
    outline: "2px solid",
    outlineColor: "primary.main",
    outlineOffset: 4
  },
  // Where there is a mouse the arrows wait out of sight and show when the carousel is hovered or has focus.
  "@media (hover: hover)": {
    [`&:hover [${IMAGE_CAROUSEL_ARROW_ATTRIBUTE}], &:focus-within [${IMAGE_CAROUSEL_ARROW_ATTRIBUTE}]`]: {
      opacity: 1
    }
  }
};
var imageCarouselFrameSx = (ratio) => ({
  position: "relative",
  width: "100%",
  aspectRatio: ratio,
  borderRadius: 4,
  overflow: "hidden",
  boxShadow: 8
});
var imageCarouselStackedImageSx = (isActive) => ({
  position: "absolute",
  inset: 0,
  display: "block",
  width: "100%",
  height: "100%",
  objectFit: "cover",
  pointerEvents: "none",
  opacity: isActive ? 1 : 0,
  transition: "opacity 0.5s ease",
  "@media (prefers-reduced-motion: reduce)": { transition: "none" }
});
var imageCarouselArrowSx = (side, top) => ({
  position: "absolute",
  top,
  transform: "translateY(-50%)",
  [side]: 12,
  zIndex: 2,
  width: 44,
  height: 44,
  borderRadius: "50%",
  color: "common.white",
  bgcolor: channelAlpha(COMMON_WHITE_CHANNEL2, 0.18),
  backdropFilter: "blur(12px) saturate(140%)",
  WebkitBackdropFilter: "blur(12px) saturate(140%)",
  border: "1px solid",
  borderColor: channelAlpha(COMMON_WHITE_CHANNEL2, 0.35),
  transition: "opacity 0.2s ease, background-color 0.2s ease",
  "&:hover": { bgcolor: channelAlpha(COMMON_WHITE_CHANNEL2, 0.3) },
  "@media (hover: hover)": { opacity: 0 },
  "@media (prefers-reduced-motion: reduce)": { transition: "none" }
});
var imageCarouselCaptionSx = (hasTitle) => ({
  mt: hasTitle ? 0.5 : 1.5,
  color: "text.secondary"
});
var imageCarouselTitleSx = {
  mt: 1.5,
  color: "text.primary"
};
var imageCarouselCreditLinkSx = {
  color: "inherit"
};
var imageCarouselDotsSx = {
  mt: 1.5
};

// src/components/motion/image-carousel/image-carousel.utils.ts
function wrapIndex2(index, count) {
  if (count < 1) return 0;
  return (index % count + count) % count;
}
function isWebAddress(href) {
  try {
    const { protocol } = new URL(href);
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
}
function slideStep(from, to, count) {
  if (count < 1) return 1;
  if (to === wrapIndex2(from + 1, count)) return 1;
  if (to === wrapIndex2(from - 1, count)) return -1;
  return to > from ? 1 : -1;
}

// src/components/motion/image-carousel/use-image-carousel.ts
var import_react29 = require("react");
var import_useMediaQuery4 = __toESM(require("@mui/material/useMediaQuery"), 1);
function useImageCarousel({ count, autoTurnMs }) {
  const [index, setIndex] = (0, import_react29.useState)(0);
  const [hovered, setHovered] = (0, import_react29.useState)(false);
  const [focused, setFocused] = (0, import_react29.useState)(false);
  const [moved, setMoved] = (0, import_react29.useState)(false);
  const swipeStart = (0, import_react29.useRef)(null);
  const reducedMotion = (0, import_useMediaQuery4.default)("(prefers-reduced-motion: reduce)");
  const shown = count < 1 ? 0 : Math.min(index, count - 1);
  const goTo = (0, import_react29.useCallback)(
    (next) => {
      setMoved(true);
      setIndex(wrapIndex2(next, count));
    },
    [count]
  );
  (0, import_react29.useEffect)(() => {
    if (!autoTurnMs || count < 2 || hovered || focused || moved || reducedMotion) return void 0;
    const timer = window.setInterval(
      () => setIndex((current) => wrapIndex2(current + 1, count)),
      autoTurnMs
    );
    return () => window.clearInterval(timer);
  }, [autoTurnMs, count, hovered, focused, moved, reducedMotion]);
  const carouselPointerEnter = () => setHovered(true);
  const carouselPointerLeave = () => setHovered(false);
  const carouselFocus = () => setFocused(true);
  const carouselBlur = () => setFocused(false);
  const carouselPointerDown = (event) => {
    swipeStart.current = event.clientX;
  };
  const carouselPointerUp = (event) => {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (start === null) return;
    const travelled = event.clientX - start;
    if (Math.abs(travelled) >= IMAGE_CAROUSEL_SWIPE_DISTANCE_PX)
      goTo(shown + (travelled < 0 ? 1 : -1));
  };
  const carouselPointerCancel = () => {
    swipeStart.current = null;
  };
  const carouselKeyDown = (event) => {
    if (event.key === "ArrowRight") goTo(shown + 1);
    if (event.key === "ArrowLeft") goTo(shown - 1);
  };
  return {
    index: shown,
    goTo,
    carouselHandlers: {
      onPointerEnter: carouselPointerEnter,
      onPointerLeave: carouselPointerLeave,
      onFocus: carouselFocus,
      onBlur: carouselBlur,
      onPointerDown: carouselPointerDown,
      onPointerUp: carouselPointerUp,
      onPointerCancel: carouselPointerCancel,
      onKeyDown: carouselKeyDown
    }
  };
}

// src/components/motion/image-carousel/image-carousel.tsx
var import_jsx_runtime27 = require("react/jsx-runtime");
var OVER_ARROW_TOP = "40%";
var BELOW_ARROW_TOP = "50%";
function Credit({ credit }) {
  if (!isWebAddress(credit.href)) return /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(import_jsx_runtime27.Fragment, { children: credit.label });
  return /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
    import_Link2.default,
    {
      href: credit.href,
      target: "_blank",
      rel: "noopener noreferrer",
      underline: "always",
      sx: imageCarouselCreditLinkSx,
      children: credit.label
    }
  );
}
var ImageCarousel = import_react30.default.forwardRef(
  function ImageCarousel2({ items, label, captionPlacement = "below", autoTurnMs, arrows = true, ratio, sx, ...other }, ref) {
    const count = items.length;
    const { index, goTo, carouselHandlers } = useImageCarousel({ count, autoTurnMs });
    const reducedMotion = (0, import_framer_motion22.useReducedMotion)();
    const [nav, setNav] = (0, import_react30.useState)({ index, step: 1 });
    if (nav.index !== index) {
      setNav({ index, step: slideStep(nav.index, index, count) });
    }
    const step = nav.step;
    if (count === 0) return null;
    const several = count > 1;
    const current = items[index];
    const isOver = captionPlacement === "over";
    const arrowPreviousClick = () => goTo(index - 1);
    const arrowNextClick = () => goTo(index + 1);
    const arrowTop = isOver ? OVER_ARROW_TOP : BELOW_ARROW_TOP;
    const arrowButtons = arrows && several && /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(import_jsx_runtime27.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
        import_IconButton2.default,
        {
          size: "small",
          "aria-label": IMAGE_CAROUSEL_PREVIOUS_LABEL,
          ...{ [IMAGE_CAROUSEL_ARROW_ATTRIBUTE]: "" },
          sx: imageCarouselArrowSx("left", arrowTop),
          onClick: arrowPreviousClick,
          children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(GiselleIcon, { icon: "solar:alt-arrow-left-linear", width: 22, "aria-hidden": "true" })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
        import_IconButton2.default,
        {
          size: "small",
          "aria-label": IMAGE_CAROUSEL_NEXT_LABEL,
          ...{ [IMAGE_CAROUSEL_ARROW_ATTRIBUTE]: "" },
          sx: imageCarouselArrowSx("right", arrowTop),
          onClick: arrowNextClick,
          children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(GiselleIcon, { icon: "solar:alt-arrow-right-linear", width: 22, "aria-hidden": "true" })
        }
      )
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
      import_Box25.default,
      {
        ref,
        role: "group",
        "aria-roledescription": "carousel",
        "aria-label": label,
        tabIndex: 0,
        sx: [imageCarouselRootSx, ...Array.isArray(sx) ? sx : [sx]],
        ...other,
        ...carouselHandlers,
        onDragStart: (event) => event.preventDefault(),
        children: isOver ? /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(import_jsx_runtime27.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
            HighlightCarousel,
            {
              cards: items.map((item) => ({
                id: item.id,
                title: item.title ?? item.alt,
                description: item.caption ?? "",
                media: item.src,
                // the credit goes inside the photo with the other words: a link only for an http or https address
                ...item.credit && {
                  linkLabel: item.credit.label,
                  ...isWebAddress(item.credit.href) && {
                    href: item.credit.href,
                    linkNewTab: true
                  }
                }
              })),
              navigation: "dots-below",
              ratio,
              activeIndex: index,
              onActiveIndexChange: goTo
            }
          ),
          arrowButtons
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(import_jsx_runtime27.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(import_Box25.default, { sx: imageCarouselFrameSx(ratio ?? IMAGE_CAROUSEL_DEFAULT_RATIO), children: [
            items.map((item, position) => /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
              import_Box25.default,
              {
                component: "img",
                src: item.src,
                alt: position === index ? item.alt : "",
                "aria-hidden": position === index ? void 0 : true,
                loading: position === 0 ? "eager" : "lazy",
                draggable: false,
                sx: imageCarouselStackedImageSx(position === index)
              },
              item.id
            )),
            arrowButtons
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(import_framer_motion22.AnimatePresence, { mode: "wait", custom: step, children: (current.title || current.caption || current.credit) && /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(
            import_framer_motion22.m.div,
            {
              custom: step,
              variants: imageCarouselTextVariants(
                reducedMotion ? 0 : IMAGE_CAROUSEL_TEXT_SLIDE_DISTANCE
              ),
              initial: "enter",
              animate: "center",
              exit: "exit",
              transition: {
                duration: reducedMotion ? 0 : IMAGE_CAROUSEL_TEXT_DURATION_SECONDS,
                ease: "easeOut"
              },
              children: [
                current.title && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
                  import_Typography8.default,
                  {
                    variant: "subtitle1",
                    "data-carousel-title": "",
                    sx: imageCarouselTitleSx,
                    children: current.title
                  }
                ),
                (current.caption || current.credit) && /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(import_Typography8.default, { variant: "body2", sx: imageCarouselCaptionSx(Boolean(current.title)), children: [
                  current.caption,
                  current.caption && current.credit ? " " : null,
                  current.credit && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Credit, { credit: current.credit })
                ] })
              ]
            },
            current.id
          ) }),
          several && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
            HighlightDots,
            {
              count,
              selectedIndex: index,
              onSelect: goTo,
              sx: imageCarouselDotsSx
            }
          )
        ] })
      }
    );
  }
);
ImageCarousel.displayName = "ImageCarousel";

// src/components/motion/sticky-image-column/sticky-image-column.tsx
var import_react31 = __toESM(require("react"), 1);
var import_framer_motion23 = require("framer-motion");
var import_Box26 = __toESM(require("@mui/material/Box"), 1);
var import_Stack2 = __toESM(require("@mui/material/Stack"), 1);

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
var import_jsx_runtime28 = require("react/jsx-runtime");
var RESTING_REVEAL_STYLE = {
  opacity: 1,
  y: 0,
  scale: 1,
  filter: "none"
};
var StickyImageColumn = import_react31.default.forwardRef(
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
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(
      import_Stack2.default,
      {
        ref,
        sx: [
          stickyImageColumnStickyStackSx,
          ...stickyTop === void 0 ? [] : [stickyImageColumnStickyTopSx(stickyTop)]
        ],
        ...other,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(import_Box26.default, { component: "img", alt: "", "aria-hidden": true, src: ghostSrc, sx: stickyImageColumnOuterGhostSx }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(import_Box26.default, { sx: [stickyImageColumnCardSx, ...Array.isArray(sx) ? sx : [sx]], children: /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(import_Box26.default, { component: import_framer_motion23.m.div, style: revealStyle, sx: stickyImageColumnRevealWrapperSx, children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
              import_Box26.default,
              {
                component: "img",
                alt: "",
                "aria-hidden": true,
                src: ghostSrc,
                sx: stickyImageColumnInnerGhostSx
              }
            ),
            allSrcs.map((src) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
              import_Box26.default,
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

// src/components/motion/detail-panel/detail-panel.tsx
var import_react40 = __toESM(require("react"), 1);
var import_framer_motion24 = require("framer-motion");
var import_Box33 = __toESM(require("@mui/material/Box"), 1);
var import_Grid2 = __toESM(require("@mui/material/Grid"), 1);
var import_Stack3 = __toESM(require("@mui/material/Stack"), 1);
var import_Container = __toESM(require("@mui/material/Container"), 1);
var import_Typography11 = __toESM(require("@mui/material/Typography"), 1);
var import_useMediaQuery6 = __toESM(require("@mui/material/useMediaQuery"), 1);
var import_styles6 = require("@mui/material/styles");

// src/components/material/data-display/inline-markdown/inline-markdown.tsx
var import_react32 = __toESM(require("react"), 1);
var import_Box27 = __toESM(require("@mui/material/Box"), 1);
var import_Link4 = __toESM(require("@mui/material/Link"), 1);

// src/components/material/data-display/glossary-term-tooltip/glossary-term-tooltip.tsx
var import_Link3 = __toESM(require("@mui/material/Link"), 1);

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
var import_jsx_runtime29 = require("react/jsx-runtime");
function GlossaryTermTooltip({
  term,
  href,
  readLabel = DEFAULT_READ_DEFINITION_LABEL,
  onReadClick,
  children
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
    RichTooltip,
    {
      interactive: true,
      disableTouchListener: true,
      title: term.title,
      description: /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(import_jsx_runtime29.Fragment, { children: [
        term.description,
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(import_Link3.default, { href, onClick: onReadClick, underline: "hover", sx: glossaryReadLinkSx, children: readLabel })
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

// src/components/material/data-display/inline-markdown/inline-markdown.tsx
var import_jsx_runtime30 = require("react/jsx-runtime");
function renderTokens(tokens, findTerm, readLabel) {
  const inner = (children) => renderTokens(children, findTerm, readLabel);
  return tokens.map((token, index) => {
    switch (token.type) {
      case "text":
        return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_react32.Fragment, { children: token.text }, index);
      case "code":
        return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_Box27.default, { component: "code", sx: inlineMarkdownCodeSx, children: token.text }, index);
      case "bold":
        return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("strong", { children: inner(token.children) }, index);
      case "link": {
        if (token.href === null) return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_react32.Fragment, { children: inner(token.children) }, index);
        const link = /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_Link4.default, { href: token.href, underline: "hover", children: inner(token.children) }, index);
        const term = findTerm(token.href);
        return term ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(GlossaryTermTooltip, { term, href: token.href, readLabel, children: link }, index) : link;
      }
    }
  });
}
var InlineMarkdown = import_react32.default.forwardRef(
  function InlineMarkdown2({ children, glossary, sx, ...other }, ref) {
    const findTerm = createGlossaryLookup(glossary?.terms);
    const tokens = parseInlineMarkdown(
      children,
      (href) => Boolean(findTerm(href)) && isSafeLinkHref(href)
    );
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_Box27.default, { ref, component: "span", sx: [...Array.isArray(sx) ? sx : [sx]], ...other, children: renderTokens(tokens, findTerm, glossary?.labels?.readDefinition) });
  }
);
InlineMarkdown.displayName = "InlineMarkdown";

// src/components/material/surfaces/card/metric/metric-card.tsx
var import_Box29 = __toESM(require("@mui/material/Box"), 1);
var import_Paper = __toESM(require("@mui/material/Paper"), 1);
var import_Typography9 = __toESM(require("@mui/material/Typography"), 1);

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
var import_react33 = __toESM(require("react"), 1);
var import_Box28 = __toESM(require("@mui/material/Box"), 1);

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
var import_jsx_runtime31 = require("react/jsx-runtime");
var MetricCardDecoration = import_react33.default.forwardRef(
  function MetricCardDecoration2({ color = "primary", sx, ...other }, ref) {
    const rootSx2 = [metricCardDecorationSx(color), ...Array.isArray(sx) ? sx : [sx]];
    return /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(import_Box28.default, { ref, sx: rootSx2, ...other });
  }
);
MetricCardDecoration.displayName = "MetricCardDecoration";

// src/components/material/surfaces/card/metric/metric-card.tsx
var import_jsx_runtime32 = require("react/jsx-runtime");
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
  return /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(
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
        decoration && /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(import_Box29.default, { "aria-hidden": "true", sx: decorationOverlaySx, children: decoration }),
        /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(import_Box29.default, { sx: metricCardContentSx, children: [
          /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(import_Box29.default, { sx: metricCardValueSx, children: value }),
          /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(import_Typography9.default, { noWrap: true, variant: "subtitle2", component: "div", sx: metricCardLabelSx, children: label }),
          sublabel && /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(import_Typography9.default, { noWrap: true, variant: "caption", component: "div", sx: metricCardSublabelSx, children: sublabel })
        ] }),
        icon && /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(import_Box29.default, { "aria-hidden": "true", sx: metricCardIconBoxSx(color), children: icon })
      ]
    }
  );
}

// src/components/material/data-display/icon/icon-strip/icon-strip.tsx
var import_react34 = __toESM(require("react"), 1);
var import_Box30 = __toESM(require("@mui/material/Box"), 1);
var import_Tooltip5 = __toESM(require("@mui/material/Tooltip"), 1);
var import_Typography10 = __toESM(require("@mui/material/Typography"), 1);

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
var import_jsx_runtime33 = require("react/jsx-runtime");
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
  return /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)(import_Box30.default, { sx: [iconStripRootSx, ...Array.isArray(sx) ? sx : [sx]], ...other, children: [
    heading && /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(
      import_Typography10.default,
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
    /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(
      import_Box30.default,
      {
        sx: [iconStripListSx(centeredWrap, gap), ...Array.isArray(listSx) ? listSx : [listSx]],
        children: items.map((item) => {
          const content = item.label ? /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)(import_Box30.default, { sx: iconStripLabeledItemSx, children: [
            /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(import_Box30.default, { "aria-hidden": true, sx: iconStripIconSlotSx, children: item.icon }),
            /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(import_Typography10.default, { sx: iconStripItemLabelSx, variant: "caption", children: item.label })
          ] }) : item.icon;
          return /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(import_react34.default.Fragment, { children: item.tooltip ? /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(import_Tooltip5.default, { title: item.tooltip, children: /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(import_Box30.default, { component: "span", sx: iconStripTooltipWrapperSx, children: content }) }) : content }, item.key);
        })
      }
    )
  ] });
}

// src/components/material/data-display/icon/tech-strip/tech-icon-strip.tsx
var import_jsx_runtime34 = require("react/jsx-runtime");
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
  return /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(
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
var import_react36 = __toESM(require("react"), 1);
var import_Box32 = __toESM(require("@mui/material/Box"), 1);
var import_IconButton3 = __toESM(require("@mui/material/IconButton"), 1);
var import_Step = __toESM(require("@mui/material/Step"), 1);
var import_StepButton = __toESM(require("@mui/material/StepButton"), 1);
var import_StepContent = __toESM(require("@mui/material/StepContent"), 1);
var import_StepLabel = __toESM(require("@mui/material/StepLabel"), 1);
var import_Stepper = __toESM(require("@mui/material/Stepper"), 1);
var import_useMediaQuery5 = __toESM(require("@mui/material/useMediaQuery"), 1);

// src/components/material/navigation/giselle-stepper/actions/giselle-stepper-actions.tsx
var import_react35 = __toESM(require("react"), 1);
var import_Box31 = __toESM(require("@mui/material/Box"), 1);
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
var import_jsx_runtime35 = require("react/jsx-runtime");
var GiselleStepperActions = import_react35.default.forwardRef(
  function GiselleStepperActions2({ activeIndex, stepCount, onActiveIndexChange, backLabel, nextLabel, sx, ...other }, ref) {
    const lastIndex = stepCount - 1;
    const openIndex = clampGiselleStepperIndex(activeIndex, lastIndex);
    const backButtonClick = () => onActiveIndexChange(openIndex - 1);
    const nextButtonClick = () => onActiveIndexChange(openIndex + 1);
    return /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)(
      import_Box31.default,
      {
        ref,
        sx: [giselleStepperActionsRowSx, ...Array.isArray(sx) ? sx : [sx]],
        ...other,
        children: [
          openIndex > 0 && /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(import_Button3.default, { size: GISELLE_STEPPER_ACTIONS_SIZE, onClick: backButtonClick, children: backLabel ?? GISELLE_STEPPER_ACTIONS_DEFAULT_BACK_LABEL }),
          openIndex < lastIndex && /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(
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
var import_styles5 = require("@mui/material/styles");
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
        ...inverted && { borderColor: (0, import_styles5.alpha)(white, 0.35) }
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
        color: inverted ? (0, import_styles5.alpha)(white, 0.88) : "text.secondary",
        ...inverted && { borderColor: (0, import_styles5.alpha)(white, 0.35) }
      },
      // A title is larger than the text under it: `h6` over body text. Labels under the circles are one step smaller.
      "& .MuiStepLabel-label": {
        typography: horizontal ? "subtitle1" : "h6",
        ...inverted && {
          color: (0, import_styles5.alpha)(white, 0.78),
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
          backgroundColor: (0, import_styles5.alpha)(theme.palette.common.white, 0.16),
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
var import_jsx_runtime36 = require("react/jsx-runtime");
var GiselleStepper = import_react36.default.forwardRef(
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
    const [internalIndex, setInternalIndex] = (0, import_react36.useState)(0);
    const reducedMotion = (0, import_useMediaQuery5.default)(GISELLE_STEPPER_REDUCED_MOTION_QUERY);
    const idPrefix = (0, import_react36.useId)();
    const buttonRefs = (0, import_react36.useRef)([]);
    const focusAfterRender = (0, import_react36.useRef)(null);
    const lastIndex = items.length - 1;
    const isControlled = activeIndex !== void 0;
    const openIndex = clampGiselleStepperIndex(
      isControlled ? activeIndex : internalIndex,
      lastIndex
    );
    (0, import_react36.useEffect)(() => {
      if (focusAfterRender.current === openIndex) {
        buttonRefs.current[openIndex]?.focus();
        focusAfterRender.current = null;
      }
    }, [openIndex]);
    const anchor = (0, import_react36.useRef)(null);
    (0, import_react36.useLayoutEffect)(() => {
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
    return /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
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
          const circleNode = /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
            import_Box32.default,
            {
              component: GISELLE_STEPPER_CIRCLE_COMPONENT,
              "aria-hidden": circle2 === "large" ? true : void 0,
              sx: giselleStepperCircleSx(
                circle2,
                isCircleReached(isOpen, item),
                inverted,
                showsCheck
              ),
              children: showsCheck ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(GiselleIcon, { icon: "solar:check-bold", width: 14, "aria-hidden": true }) : circleContent(circle2, item, index)
            }
          );
          return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(
            import_Step.default,
            {
              completed: item.completed ?? false,
              sx: showsCheck ? giselleStepperDoneLabelSx : void 0,
              disabled: item.disabled,
              ...item.stepProps,
              children: [
                interactive ? /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(import_Box32.default, { sx: ticking ? giselleStepperToggleRowSx : void 0, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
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
                  ticking && /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
                    import_IconButton3.default,
                    {
                      role: "checkbox",
                      "aria-checked": Boolean(item.completed),
                      "aria-label": item.toggleLabel,
                      onClick: () => item.onToggleCompleted?.(!item.completed),
                      sx: giselleStepperToggleSx,
                      "data-stepper-tick": ""
                    }
                  )
                ] }) : /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_StepLabel.default, { icon: circleNode, optional: item.optional, children: item.title }),
                hasContent && /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(
                  import_StepContent.default,
                  {
                    id: contentId,
                    transitionDuration: resolveStepTransition(reducedMotion, anchorClickedStep),
                    children: [
                      item.content,
                      showActions && /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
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

// src/components/motion/detail-panel/card-link/card-link.tsx
var import_react38 = __toESM(require("react"), 1);
var import_Link5 = __toESM(require("@mui/material/Link"), 1);

// src/components/motion/detail-panel/card-link/card-link.context.ts
var import_react37 = require("react");
var DetailPanelCardLinkContext = (0, import_react37.createContext)(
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
var import_jsx_runtime37 = require("react/jsx-runtime");
var DetailPanelCardLink = import_react38.default.forwardRef(
  function DetailPanelCardLink2({ card, children, sx, ...other }, ref) {
    const context = (0, import_react38.useContext)(DetailPanelCardLinkContext);
    const index = Math.trunc(card) - 1;
    if (!context || !Number.isFinite(index) || index < 0 || index >= context.cardCount) {
      return /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(import_jsx_runtime37.Fragment, { children });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
      import_Link5.default,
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
var import_react39 = require("react");
function isRichLongDescription(item) {
  return typeof item.longDescription !== "string" && item.longDescription != null && !isDetailPanelSteps(item.longDescription);
}
function isDetailPanelSteps(value) {
  return Array.isArray(value) && value.length > 0 && value.every(
    (step) => typeof step === "object" && step !== null && !(0, import_react39.isValidElement)(step) && typeof step.title === "string" && "content" in step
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
var import_jsx_runtime38 = require("react/jsx-runtime");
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
  const [shown, setShown] = (0, import_react40.useState)({ step: 0, card: 0 });
  const reserveHeight = (0, import_react40.useSyncExternalStore)(
    subscribeNever,
    () => true,
    () => false
  );
  const theme = (0, import_styles6.useTheme)();
  const isPhone = (0, import_useMediaQuery6.default)(theme.breakpoints.down("md"));
  const cardCount = cards.length;
  const showStep = (stepIndex) => setShown((current) => {
    const named = steps?.[stepIndex]?.card;
    const card = named !== void 0 && named >= 0 && named < cardCount ? named : current.card;
    return { step: stepIndex, card };
  });
  const showCard = (card) => setShown({ step: steps ? stepForCard(steps, card) : 0, card });
  const showCardFromLink = (card) => setShown((current) => ({ ...current, card }));
  const header = /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)(import_Stack3.default, { direction: "row", spacing: 2, sx: itemDetailHeaderSlotSx, children: [
    /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(GiselleIcon, { icon: item.icon, width: 44, sx: itemDetailHeaderIconSx, "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(import_Typography11.default, { variant: "h3", children: item.title })
  ] });
  const metrics = item.metrics?.length ? /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(import_Box33.default, { sx: itemDetailMetricsGridSx(item.metrics.length), children: item.metrics.map(({ value, label, sublabel, icon }) => /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(
    MetricCard,
    {
      value,
      label,
      sublabel,
      icon: icon ? /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(GiselleIcon, { icon, width: 36, "aria-hidden": "true" }) : void 0,
      color: "primary",
      decoration: /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(MetricCardDecoration, { color: "primary" })
    },
    label
  )) }) : null;
  const stepContent = (content) => {
    if (typeof content !== "string") return content;
    const segments = parseCardLinks(content, hasStepper ? cardCount : 0);
    return /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(import_Typography11.default, { variant: "body1", sx: itemDetailLongDescriptionSx, children: segments.map(
      (segment, index) => segment.kind === "card" ? /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(DetailPanelCardLink, { card: segment.card, children: segment.text }, index) : /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(InlineMarkdown, { children: segment.text }, index)
    ) });
  };
  const longDescriptionContent = () => {
    if (steps) {
      return /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(import_Stack3.default, { spacing: 2, children: steps.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(import_Box33.default, { children: stepContent(step.content) }, `${index}-${step.title}`)) });
    }
    if (isRichLongDescription(item)) return item.longDescription;
    return /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(import_Typography11.default, { variant: "body1", sx: itemDetailLongDescriptionSx, children: typeof item.longDescription === "string" ? /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(InlineMarkdown, { children: item.longDescription }) : item.description });
  };
  const longDescription = longDescriptionContent();
  const technologies = item.technologies?.length ? /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(
    TechIconStrip,
    {
      heading: "Technologies",
      centeredWrap: false,
      items: item.technologies.map((tech) => ({
        label: tech.name,
        icon: /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(GiselleIcon, { icon: tech.icon, width: 32, "aria-hidden": "true" })
      }))
    }
  ) : null;
  const shownCard = cards[shown.card];
  const stepItems = (showCardInStep) => (steps ?? []).map((step, index) => ({
    id: `${index}-${step.title}`,
    title: step.title,
    content: /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)(import_jsx_runtime38.Fragment, { children: [
      stepContent(step.content),
      showCardInStep && index === shown.step && shownCard && /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(import_Box33.default, { sx: itemDetailPhoneOnlySx, children: /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(HighlightCarousel, { cards: [shownCard], navigation: highlightNavigation }) })
    ] })
  }));
  const stepper = hasStepper && steps ? /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(DetailPanelCardLinkContext.Provider, { value: { cardCount, showCard: showCardFromLink }, children: /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)(import_Box33.default, { sx: itemDetailStepperReserveSx, children: [
    /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(import_Box33.default, { sx: itemDetailStepperSlotSx, children: /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(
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
    reserveHeight && steps.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(
      import_Box33.default,
      {
        "aria-hidden": "true",
        "data-step-sizer": "",
        sx: itemDetailStepperSizerSx,
        children: /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(GiselleStepper, { activeIndex: index, showActions: true, items: stepItems(false) })
      },
      `${index}-${step.title}`
    ))
  ] }) }) : null;
  return /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(import_Container.default, { children: /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)(import_Grid2.default, { container: true, spacing: { xs: 4, md: 8 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(import_Grid2.default, { size: { xs: 12, md: 6 }, children: /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)(import_Stack3.default, { spacing: 4, children: [
      header,
      hasStepper ? /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)(import_jsx_runtime38.Fragment, { children: [
        metrics,
        stepper,
        technologies
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)(import_jsx_runtime38.Fragment, { children: [
        metrics,
        longDescription,
        technologies
      ] })
    ] }) }),
    renderHighlightPanel ? /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(import_Grid2.default, { size: { xs: 12, md: 6 }, children: renderHighlightPanel(item) }) : cards.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(import_Grid2.default, { size: { xs: 12, md: 6 }, sx: hasStepper ? itemDetailDesktopOnlySx : void 0, children: /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(
      HighlightCarousel,
      {
        cards,
        navigation: highlightNavigation,
        ...hasStepper ? { activeIndex: shown.card, onActiveIndexChange: showCard } : {}
      }
    ) })
  ] }) });
}
var DetailPanel = import_react40.default.forwardRef(function DetailPanel2({
  item,
  onNodeRef,
  renderHighlightPanel,
  highlightNavigation,
  highlightStepper,
  detailPanelColor = "primary",
  sx,
  ...other
}, ref) {
  const reducedMotion = (0, import_framer_motion24.useReducedMotion)();
  const slideDistance = reducedMotion ? 0 : 8;
  return /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(import_framer_motion24.m.div, { ref, layout: true, transition: DETAIL_PANEL_LAYOUT_TRANSITION, children: /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(import_framer_motion24.AnimatePresence, { mode: "wait", children: item && /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(
    import_framer_motion24.m.div,
    {
      initial: { opacity: 0, y: slideDistance },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -slideDistance },
      transition: { duration: 0.22, ease: "easeOut" },
      children: /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(
        import_Box33.default,
        {
          ref: (node) => onNodeRef?.(item.id, node),
          sx: [detailPanelSx(detailPanelColor), ...Array.isArray(sx) ? sx : [sx]],
          ...other,
          children: /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(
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

// src/components/motion/expandable-row/expandable-row.tsx
var import_react41 = __toESM(require("react"), 1);
var import_framer_motion25 = require("framer-motion");
var import_Box34 = __toESM(require("@mui/material/Box"), 1);
var import_Stack4 = __toESM(require("@mui/material/Stack"), 1);
var import_Typography12 = __toESM(require("@mui/material/Typography"), 1);
var import_ButtonBase4 = __toESM(require("@mui/material/ButtonBase"), 1);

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
var import_jsx_runtime39 = require("react/jsx-runtime");
var ExpandableRow = import_react41.default.forwardRef(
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
    const reducedMotion = (0, import_framer_motion25.useReducedMotion)();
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
    return /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(import_framer_motion25.m.div, { variants: fade("inUp", { distance: reducedMotion ? 0 : 24 }), children: /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(
      import_ButtonBase4.default,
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
        children: isTile ? /* @__PURE__ */ (0, import_jsx_runtime39.jsxs)(import_jsx_runtime39.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(import_Box34.default, { sx: expandableTileIconBoxSx(tint2), children: /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(GiselleIcon, { icon, width: EXPANDABLE_ROW_TILE_ICON_SIZE, "aria-hidden": "true" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(import_Typography12.default, { variant: "subtitle1", component: "h6", sx: expandableTileTitleSx, children: title })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime39.jsxs)(import_jsx_runtime39.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(GiselleIcon, { icon, width: 48, "aria-hidden": "true" }),
          /* @__PURE__ */ (0, import_jsx_runtime39.jsxs)(import_Stack4.default, { spacing: 1, sx: itemRowTextSlotSx, children: [
            /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(import_Typography12.default, { variant: "h4", component: "h6", color: "inherit", children: title }),
            /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(import_Typography12.default, { color: "inherit", children: description })
          ] })
        ] })
      }
    ) });
  }
);
ExpandableRow.displayName = "ExpandableRow";

// src/components/motion/expandable-row-list/expandable-row-list.tsx
var import_react42 = require("react");
var import_Box35 = __toESM(require("@mui/material/Box"), 1);
var import_Stack5 = __toESM(require("@mui/material/Stack"), 1);
var import_Typography13 = __toESM(require("@mui/material/Typography"), 1);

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
var import_jsx_runtime40 = require("react/jsx-runtime");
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
  const ownPrefix = (0, import_react42.useId)();
  const prefix = tabIdPrefix ?? ownPrefix;
  const rowRefs = (0, import_react42.useRef)([]);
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
    return /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(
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
  return /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)(StateGroup, { current: groupCurrent, active: variant === "row" && dimOthers, children: [
    title && /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(
      SectionTitle,
      {
        caption,
        title,
        txtGradient,
        description,
        sx: expandableRowListTitleSx
      }
    ),
    variant === "tile" ? /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(
      import_Box35.default,
      {
        sx: [expandableRowListTileGridSx, selectionOnly && expandableRowListTabsHintRevealSx],
        ...tabListProps,
        ...groupHandlers,
        children: rows
      }
    ) : /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(
      import_Stack5.default,
      {
        spacing: 1.5,
        sx: [expandableRowListRowStackSx, selectionOnly && expandableRowListTabsHintRevealSx],
        ...tabListProps,
        ...groupHandlers,
        children: rows
      }
    ),
    selectionOnly && /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(
      import_Typography13.default,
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

// src/components/motion/feature-flow-card-accordion-list/feature-flow-card-accordion-list.tsx
var import_react48 = __toESM(require("react"), 1);
var import_Box39 = __toESM(require("@mui/material/Box"), 1);
var import_Link7 = __toESM(require("@mui/material/Link"), 1);
var import_Typography16 = __toESM(require("@mui/material/Typography"), 1);

// src/components/material/surfaces/card/accordion/accordion.tsx
var import_react44 = require("react");
var import_Box36 = __toESM(require("@mui/material/Box"), 1);
var import_Checkbox = __toESM(require("@mui/material/Checkbox"), 1);
var import_Accordion2 = __toESM(require("@mui/material/Accordion"), 1);
var import_AccordionDetails = __toESM(require("@mui/material/AccordionDetails"), 1);
var import_AccordionSummary2 = __toESM(require("@mui/material/AccordionSummary"), 1);

// src/components/material/input/toggle-icon-button/icon.tsx
var import_react43 = require("react");
var import_IconButton4 = __toESM(require("@mui/material/IconButton"), 1);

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
var import_jsx_runtime41 = require("react/jsx-runtime");
var DEFAULT_PRESSED_ICON = /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(import_SvgIcon.default, { sx: defaultIconSvgSx, viewBox: "0 0 24 24", children: /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("path", { d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" }) });
var DEFAULT_HOVER_ICON = /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(import_SvgIcon.default, { sx: defaultIconSvgSx, viewBox: "0 0 24 24", children: /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("path", { d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm4.59-12.42L10 14.17l-2.59-2.58L6 13l4 4 8-8-1.41-1.42z" }) });

// src/components/material/input/toggle-icon-button/icon.tsx
var import_jsx_runtime42 = require("react/jsx-runtime");
function ToggleIconButton({
  pressed,
  idleIcon,
  pressedIcon = DEFAULT_PRESSED_ICON,
  hoverIcon = DEFAULT_HOVER_ICON,
  onPressedChange,
  sx,
  ...other
}) {
  const handleClick = (0, import_react43.useCallback)(
    (e) => {
      e.stopPropagation();
      onPressedChange?.(!pressed);
    },
    [pressed, onPressedChange]
  );
  return /* @__PURE__ */ (0, import_jsx_runtime42.jsxs)(
    import_IconButton4.default,
    {
      onClick: handleClick,
      "aria-pressed": pressed,
      size: "small",
      sx: [rootSx, ...Array.isArray(sx) ? sx : [sx]],
      ...other,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("span", { className: "ti-idle", children: idleIcon }),
        /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("span", { className: "ti-pressed", children: pressedIcon }),
        /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("span", { className: "ti-hover", children: hoverIcon })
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
var import_jsx_runtime43 = require("react/jsx-runtime");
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
  const id = (0, import_react44.useId)();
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
    leadingElement = checkIcon === void 0 ? /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(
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
    ) : /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(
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
    leadingElement = /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(import_Box36.default, { "aria-hidden": "true", sx: leadingIconSx, children: leadingIcon });
  } else {
    leadingElement = leadingAction;
  }
  const accordionSummary = /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)(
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
  return /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)(import_Accordion2.default, { sx: accordionSx(sx, flush), ...other, children: [
    hasRow ? /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)(import_Box36.default, { sx: summaryRowSx, children: [
      hasLeadingElement && leadingElement,
      accordionSummary,
      trailingAction
    ] }) : accordionSummary,
    /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(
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

// src/components/motion/provenance-icon/provenance-icon.tsx
var import_react47 = __toESM(require("react"), 1);
var import_Box38 = __toESM(require("@mui/material/Box"), 1);
var import_Button4 = __toESM(require("@mui/material/Button"), 1);
var import_IconButton6 = __toESM(require("@mui/material/IconButton"), 1);
var import_Paper2 = __toESM(require("@mui/material/Paper"), 1);
var import_Popper = __toESM(require("@mui/material/Popper"), 1);
var import_Typography15 = __toESM(require("@mui/material/Typography"), 1);
var import_utils2 = require("@mui/material/utils");

// src/components/motion/diff-modal/diff-modal.tsx
var import_react45 = require("react");
var import_Box37 = __toESM(require("@mui/material/Box"), 1);
var import_CircularProgress = __toESM(require("@mui/material/CircularProgress"), 1);
var import_Dialog = __toESM(require("@mui/material/Dialog"), 1);
var import_DialogContent = __toESM(require("@mui/material/DialogContent"), 1);
var import_DialogTitle = __toESM(require("@mui/material/DialogTitle"), 1);
var import_IconButton5 = __toESM(require("@mui/material/IconButton"), 1);
var import_Link6 = __toESM(require("@mui/material/Link"), 1);
var import_Tab = __toESM(require("@mui/material/Tab"), 1);
var import_Tabs = __toESM(require("@mui/material/Tabs"), 1);
var import_Typography14 = __toESM(require("@mui/material/Typography"), 1);
var import_useMediaQuery7 = __toESM(require("@mui/material/useMediaQuery"), 1);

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
var import_styles7 = require("@mui/material/styles");
var DIFF_MODAL_TINT = 0.14;
var tint = (theme, color) => theme.vars ? channelAlpha(theme.vars.palette[color].mainChannel, DIFF_MODAL_TINT) : (0, import_styles7.alpha)(theme.palette[color].main, DIFF_MODAL_TINT);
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
      import_Box37.default,
      {
        component: "span",
        "aria-hidden": "true",
        sx: removed ? diffModalRemovedSignSx : diffModalAddedSignSx,
        children: removed ? DIFF_MODAL_REMOVED_SIGN : DIFF_MODAL_ADDED_SIGN
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_Box37.default, { component: "span", sx: diffModalVisuallyHiddenSx, children: `${removed ? text2.removedLabel : text2.addedLabel}: ` }),
    content
  ] });
}
function DiffLine({ row, text: text2 }) {
  if (row.type === "context") {
    return /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)("tr", { "data-diff-row": "context", children: [
      /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_Box37.default, { component: "td", sx: diffModalLineNumberSx, children: row.oldLineNumber }),
      /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("td", { colSpan: 3, children: row.newContent ?? row.oldContent })
    ] });
  }
  const hasOld = row.type === "remove" || row.type === "change";
  const hasNew = row.type === "add" || row.type === "change";
  return /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)("tr", { "data-diff-row": row.type, children: [
    /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_Box37.default, { component: "td", sx: diffModalLineNumberSx, children: row.oldLineNumber }),
    /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_Box37.default, { component: "td", "data-diff-side": "old", sx: hasOld ? diffModalRemovedSx : void 0, children: hasOld && /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(ChangedText, { side: "old", content: row.oldContent, text: text2 }) }),
    /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_Box37.default, { component: "td", sx: diffModalLineNumberSx, children: row.newLineNumber }),
    /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_Box37.default, { component: "td", "data-diff-side": "new", sx: hasNew ? diffModalAddedSx : void 0, children: hasNew && /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(ChangedText, { side: "new", content: row.newContent, text: text2 }) })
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
  const fullScreen = (0, import_useMediaQuery7.default)(DIFF_MODAL_FULL_SCREEN_QUERY);
  const id = (0, import_react45.useId)();
  const [selected, setSelected] = (0, import_react45.useState)(null);
  const active = selected !== null && selected < files.length ? selected : defaultDiffFileIndex(files);
  const file = files[active];
  const contentRef = (0, import_react45.useRef)(null);
  const [scrollable, setScrollable] = (0, import_react45.useState)(false);
  (0, import_react45.useEffect)(() => {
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
            (upstreamSha || updated) && /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)(import_Typography14.default, { variant: "caption", component: "span", sx: diffModalMetaSx, children: [
              upstreamSha && /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)(import_jsx_runtime44.Fragment, { children: [
                `${text2.upstreamLabel} @ `,
                upstreamUrl ? /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_Link6.default, { href: resolveSafeHref(upstreamUrl), sx: diffModalShaSx, children: shortSha(upstreamSha) }) : /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_Box37.default, { component: "span", sx: diffModalShaSx, children: shortSha(upstreamSha) })
              ] }),
              upstreamSha && updated && " \xB7 ",
              updated && `${text2.updatedLabel} ${updated}`
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_IconButton5.default, { "aria-label": text2.closeLabel, onClick: onClose, sx: diffModalCloseButtonSx, children: /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("path", { d: "M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" }) }) })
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
              children: file && /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)(import_Box37.default, { component: "table", sx: diffModalTableSx, children: [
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
          scrollable && /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_Typography14.default, { variant: "caption", "aria-hidden": "true", sx: diffModalScrollHintSx, children: text2.scrollHint })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_DialogContent.default, { sx: diffModalContentSx, children: /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_Box37.default, { role: "status", sx: diffModalMessageSx, children: state === "loading" ? /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)(import_jsx_runtime44.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_CircularProgress.default, { size: DIFF_MODAL_LOADING_SIZE, "aria-hidden": "true" }),
          /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_Typography14.default, { variant: "body2", children: text2.loadingLabel })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)(import_jsx_runtime44.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_Typography14.default, { variant: "body2", children: text2.failedMessage }),
          changesHref && /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_Link6.default, { href: resolveSafeHref(changesHref), variant: "body2", children: text2.failedLinkLabel })
        ] }) }) })
      ]
    }
  );
}

// src/components/motion/provenance-icon/glyph/provenance-glyph.tsx
var import_react46 = __toESM(require("react"), 1);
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
var ProvenanceGlyph = import_react46.default.forwardRef(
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
  const { hover: hover2, focusRing } = resolveInteractiveStates(theme);
  const ringColour = focusRing.outline.replace(/^\d+px solid /, "");
  return {
    width: PROVENANCE_ICON_TRIGGER_SIZE,
    height: PROVENANCE_ICON_TRIGGER_SIZE,
    p: 0,
    borderRadius: 0.75,
    color: `var(${PROVENANCE_ICON_COLOR_VAR}, ${color})`,
    '&:hover, &[aria-expanded="true"]': {
      bgcolor: `var(${PROVENANCE_ICON_HOVER_BG_VAR}, ${hover2.backgroundColor})`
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
var ProvenanceIcon = import_react47.default.forwardRef(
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
    const [open, setOpen] = (0, import_react47.useState)(false);
    const [trigger, setTrigger] = (0, import_react47.useState)(null);
    const rootRef = (0, import_react47.useRef)(null);
    const closeTimerRef = (0, import_react47.useRef)(null);
    const rootForkRef = (0, import_utils2.useForkRef)(rootRef, ref);
    const popoverId = (0, import_react47.useId)();
    const { status } = provenance;
    const { label, description } = resolveProvenanceIconCopy(status, copy);
    const diffs = provenanceDiffs(provenance);
    const diffsUrl = provenanceDiffsUrl(provenance);
    const opensDiff = Boolean(diffs || diffsUrl);
    const showsChangesLink = !opensDiff && showsProvenanceChangesLink(provenance, changesHref);
    const [diffOpen, setDiffOpen] = (0, import_react47.useState)(false);
    const [fetched, setFetched] = (0, import_react47.useState)(null);
    const current = fetched?.url === diffsUrl ? fetched : null;
    const diffFiles = diffs ?? (current && "files" in current ? current.files : void 0);
    let diffState = "loading";
    if (diffFiles) diffState = "ready";
    else if (current) diffState = "failed";
    (0, import_react47.useEffect)(() => {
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
    const cancelClose = (0, import_react47.useCallback)(() => {
      if (closeTimerRef.current === null) return;
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }, []);
    (0, import_react47.useEffect)(() => cancelClose, [cancelClose]);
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
    (0, import_react47.useEffect)(() => {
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
        import_Box38.default,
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
              import_IconButton6.default,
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
                    import_Typography15.default,
                    {
                      variant: PROVENANCE_ICON_HEADING_VARIANT,
                      component: PROVENANCE_ICON_POPOVER_TEXT_COMPONENT,
                      sx: provenanceIconHeadingSx,
                      children: label
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(
                    import_Typography15.default,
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

// src/components/motion/feature-flow-card-accordion-list/feature-flow-card-accordion-list.const.ts
var FEATURE_FLOW_CARD_DEFAULT_LINK_LABEL = "Learn more";

// src/components/motion/feature-flow-card-accordion-list/feature-flow-card-accordion-list.styles.ts
var featureFlowCardAccordionListRootSx = {
  display: "flex",
  flexDirection: "column",
  gap: 2
};
var featureFlowCardAccordionListSectionSx = {
  display: "flex",
  flexDirection: "column"
};
var featureFlowCardAccordionListGroupLabelSx = {
  display: "block",
  px: 2.5,
  mb: 1,
  color: "text.secondary"
};
var featureFlowCardAccordionSx = (theme) => ({
  "&.Mui-expanded": {
    backgroundColor: theme.vars.palette.background.paper
  }
});
var featureFlowCardAdornmentSx = {
  display: "flex",
  alignItems: "center",
  flexShrink: 0
};
var featureFlowCardParagraphSx = {
  color: "text.secondary",
  "& + &": { mt: 1.5 }
};
var featureFlowCardLinkSlotSx = {
  mt: 1
};

// src/components/motion/feature-flow-card-accordion-list/feature-flow-card-accordion-list.utils.ts
function toCardSections(cards, groups) {
  if (!groups?.length) return cards.length ? [{ cards }] : [];
  const placed = /* @__PURE__ */ new Set();
  const sections = [];
  for (const group of groups) {
    const titles = new Set(group.cardTitles);
    const groupCards = cards.filter((card) => titles.has(card.title) && !placed.has(card.title));
    if (groupCards.length === 0) continue;
    for (const card of groupCards) placed.add(card.title);
    sections.push({ label: group.label, cards: groupCards });
  }
  const ungrouped = cards.filter((card) => !placed.has(card.title));
  if (ungrouped.length) sections.push({ cards: ungrouped });
  const [onlySection] = sections;
  if (sections.length === 1 && onlySection) return [{ cards: onlySection.cards }];
  return sections;
}

// src/components/motion/feature-flow-card-accordion-list/feature-flow-card-accordion-list.tsx
var import_jsx_runtime48 = require("react/jsx-runtime");
var renderDefaultLink = ({ href, children }) => /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(import_Link7.default, { href, variant: "body2", children });
var FeatureFlowCardAccordionList = import_react48.default.forwardRef(function FeatureFlowCardAccordionList2({
  item,
  paragraphs,
  groups,
  renderLink = renderDefaultLink,
  renderAdornment = renderDefaultFeatureFlowCardAdornment,
  linkLabel = FEATURE_FLOW_CARD_DEFAULT_LINK_LABEL,
  expandIcon,
  sx,
  ...other
}, ref) {
  const labelIdPrefix = (0, import_react48.useId)();
  const [expandedTitle, setExpandedTitle] = (0, import_react48.useState)(null);
  const sections = toCardSections(item.highlightCards ?? [], groups);
  if (sections.length === 0) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(
    import_Box39.default,
    {
      ref,
      sx: [featureFlowCardAccordionListRootSx, ...Array.isArray(sx) ? sx : [sx]],
      ...other,
      children: sections.map((section, sectionIndex) => {
        const labelId = section.label ? `${labelIdPrefix}-group-${sectionIndex}` : void 0;
        return /* @__PURE__ */ (0, import_jsx_runtime48.jsxs)(
          import_Box39.default,
          {
            role: labelId ? "group" : void 0,
            "aria-labelledby": labelId,
            sx: featureFlowCardAccordionListSectionSx,
            children: [
              section.label && /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(
                import_Typography16.default,
                {
                  id: labelId,
                  variant: "overline",
                  component: "p",
                  sx: featureFlowCardAccordionListGroupLabelSx,
                  children: section.label
                }
              ),
              section.cards.map((card) => {
                const cardParagraphs = paragraphs?.[card.title];
                const body = cardParagraphs?.length ? cardParagraphs : [card.description];
                const adornment = renderAdornment(card);
                const hasAdornment = adornment !== null && adornment !== void 0 && adornment !== false;
                return /* @__PURE__ */ (0, import_jsx_runtime48.jsxs)(
                  Accordion,
                  {
                    title: card.title,
                    expanded: expandedTitle === card.title,
                    expandIcon,
                    onChange: (_event, isExpanded) => setExpandedTitle(isExpanded ? card.title : null),
                    leadingAction: hasAdornment ? /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(import_Box39.default, { sx: featureFlowCardAdornmentSx, children: adornment }) : void 0,
                    sx: featureFlowCardAccordionSx,
                    children: [
                      body.map((paragraph, paragraphIndex) => /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(
                        import_Typography16.default,
                        {
                          variant: "body2",
                          component: "p",
                          sx: featureFlowCardParagraphSx,
                          children: typeof paragraph === "string" ? /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(InlineMarkdown, { children: paragraph }) : paragraph
                        },
                        paragraphIndex
                      )),
                      card.href && /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(import_Box39.default, { sx: featureFlowCardLinkSlotSx, children: renderLink({
                        href: resolveSafeHref(card.href),
                        children: linkLabel,
                        card
                      }) })
                    ]
                  },
                  card.title
                );
              })
            ]
          },
          section.label ?? `ungrouped-${sectionIndex}`
        );
      })
    }
  );
});
FeatureFlowCardAccordionList.displayName = "FeatureFlowCardAccordionList";

// src/components/motion/outcome-package/outcome-package.tsx
var import_react50 = __toESM(require("react"), 1);
var import_react51 = require("@iconify/react");
var import_styles9 = require("@mui/material/styles");

// src/components/motion/use-palette-color/use-palette-color.ts
var import_react49 = require("react");
var import_styles8 = require("@mui/material/styles");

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
  const theme = (0, import_styles8.useTheme)();
  const palette = theme.vars?.palette ?? theme.palette;
  return (0, import_react49.useCallback)((token) => paletteColor(palette, token), [palette]);
}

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
var circle = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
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
var clamp = (value, min, max) => Math.min(max, Math.max(min, value));
function roundedRectPath(width, height, radius) {
  const r = clamp(radius, 0, Math.min(width, height) / 2);
  if (r === 0) return `M0 0H${width}V${height}H0Z`;
  return [
    `M${r} 0H${width - r}`,
    `A${r} ${r} 0 0 1 ${width} ${r}V${height - r}`,
    `A${r} ${r} 0 0 1 ${width - r} ${height}H${r}`,
    `A${r} ${r} 0 0 1 0 ${height - r}V${r}`,
    `A${r} ${r} 0 0 1 ${r} 0Z`
  ].join("");
}
function ticketPath(width, height, radius, notch) {
  const n = clamp(notch, 0, height / 2);
  const r = clamp(radius, 0, Math.min(width / 2, height / 2 - n));
  const mid = height / 2;
  return [
    `M${r} 0H${width - r}`,
    `A${r} ${r} 0 0 1 ${width} ${r}V${mid - n}`,
    `A${n} ${n} 0 0 0 ${width} ${mid + n}V${height - r}`,
    `A${r} ${r} 0 0 1 ${width - r} ${height}H${r}`,
    `A${r} ${r} 0 0 1 0 ${height - r}V${mid + n}`,
    `A${n} ${n} 0 0 0 0 ${mid - n}V${r}`,
    `A${r} ${r} 0 0 1 ${r} 0Z`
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
var import_jsx_runtime49 = require("react/jsx-runtime");
var OutcomePackageRoot = (0, import_styles9.styled)(OUTCOME_PACKAGE_ROOT_COMPONENT)({});
var OutcomePackage = import_react50.default.forwardRef(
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
    const gradientId = (0, import_react50.useId)();
    const colorOf = usePaletteColor();
    const spec = OUTCOME_PACKAGE_KINDS[kind];
    const { body, marks } = drawOutcomePackage(kind, { cornerRadius, markColor });
    const bodyFill = colorOf(color ?? spec.body);
    return /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)(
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
          gradientTo && /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("linearGradient", { id: gradientId, x1: "0", y1: "0", x2: "0", y2: "1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("stop", { offset: "0", stopColor: bodyFill }),
            /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("stop", { offset: "1", stopColor: colorOf(gradientTo) })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(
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
            /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(
              import_react51.Icon,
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
          ) : marks.map((shape) => /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(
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

// src/components/motion/cog/cog.tsx
var import_react53 = __toESM(require("react"), 1);
var import_Box40 = __toESM(require("@mui/material/Box"), 1);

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
  const side = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
  return side(a, b, c) * side(a, b, d) < 0 && side(c, d, a) * side(c, d, b) < 0;
}
function outlinesOverlap(first, second, near, radius = 70) {
  const nearIndices = (outline) => outline.flatMap((p, i) => Math.hypot(p[0] - near[0], p[1] - near[1]) < radius ? [i] : []);
  const firstNear = nearIndices(first);
  const secondNear = nearIndices(second);
  const at2 = (outline, i) => outline[i % outline.length];
  if (firstNear.some((i) => pointInPolygon(at2(first, i), second))) return true;
  if (secondNear.some((i) => pointInPolygon(at2(second, i), first))) return true;
  return firstNear.some(
    (i) => secondNear.some(
      (j) => segmentsCross(at2(first, i), at2(first, i + 1), at2(second, j), at2(second, j + 1))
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
  const distance = pitchRadius(parentTeeth, module2) + pitchRadius(childTeeth, module2);
  return outline.map(([x, y]) => [x, y + distance]);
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

// src/components/motion/cog/cog-shape/cog-shape.tsx
var import_react52 = __toESM(require("react"), 1);
var import_framer_motion26 = require("framer-motion");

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
var clamp2 = (value, min, max) => Math.min(max, Math.max(min, value));
var resolveCogTeeth = (teeth, radius, module2) => toothCount(radius === void 0 ? teeth ?? COG_DEFAULT_TEETH : teethForRadius(radius, module2));
var circlePath = (radius) => `M${-radius} 0a${radius} ${radius} 0 1 0 ${2 * radius} 0a${radius} ${radius} 0 1 0 ${-2 * radius} 0Z`;
function drawCog(teeth, module2, hole, toothThickness = 0) {
  const n = toothCount(teeth);
  const pitch = pitchRadius(n, module2);
  const outline = outlinePath(gearPoints(n, module2, 0, toothBacklash(module2, toothThickness)));
  const holeRadius = clamp2(hole, 0, 0.95) * pitch;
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
var import_jsx_runtime50 = require("react/jsx-runtime");
var CogShape = import_react52.default.forwardRef(function CogShape2({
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
  cx = 0,
  cy = 0,
  scale: scale2 = 1,
  children,
  ...other
}, ref) {
  const colorOf = usePaletteColor();
  const still = (0, import_framer_motion26.useReducedMotionConfig)() ?? false;
  const gradientId = (0, import_react52.useId)();
  const teeth = resolveCogTeeth(teethProp, radius, module2);
  const fit = resolveToothFit(teeth, module2, toothThickness, mesh);
  const drawing = (0, import_react52.useMemo)(
    () => drawCog(teeth, module2, hole, fit.thickness),
    [teeth, module2, hole, fit.thickness]
  );
  const animation = still ? null : spinAnimation(spin);
  const bodyFill = colorOf(color);
  const outlined = hasBorder(borderColor, borderWidth);
  const outerBordered = hasBorder(outerBorderColor, outerBorderWidth);
  return /* @__PURE__ */ (0, import_jsx_runtime50.jsxs)(
    "g",
    {
      ref,
      ...other,
      transform: `translate(${cx} ${cy})${scale2 === 1 ? "" : ` scale(${scale2})`}`,
      opacity,
      "data-tooth-thickness": fit.thickness.toFixed(3),
      "data-tooth-fit": mesh ? toothFitState(fit) : void 0,
      children: [
        gradientTo && /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime50.jsxs)(
          "linearGradient",
          {
            id: gradientId,
            gradientUnits: "userSpaceOnUse",
            x1: "0",
            y1: -drawing.outer,
            x2: "0",
            y2: drawing.outer,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("stop", { offset: "0", stopColor: bodyFill }),
              /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("stop", { offset: "1", stopColor: colorOf(gradientTo) })
            ]
          }
        ) }),
        /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("g", { transform: `rotate(${rotation})`, "data-cog-rotor": true, children: /* @__PURE__ */ (0, import_jsx_runtime50.jsxs)("g", { children: [
          animation && /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(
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
          outerBordered && outerBorderColor && outerBorderHalo && /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(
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
          outerBordered && outerBorderColor && /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(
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
          /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(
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

// src/components/motion/cog/cog.const.ts
var COG_ROOT_COMPONENT = "svg";

// src/components/motion/cog/cog.styles.ts
var cogRootSx = {
  display: "block",
  flexShrink: 0,
  overflow: "visible",
  pointerEvents: "none"
};

// src/components/motion/cog/cog.tsx
var import_jsx_runtime51 = require("react/jsx-runtime");
var Cog = import_react53.default.forwardRef(function Cog2({
  teeth: teethProp,
  radius,
  module: module2 = GEAR_DEFAULT_MODULE,
  rotation,
  spin,
  color,
  gradientTo,
  borderColor,
  borderWidth,
  outerBorderColor,
  outerBorderWidth,
  outerBorderNonScaling,
  outerBorderHalo,
  opacity,
  bodyOpacity,
  hole,
  toothThickness,
  mesh,
  size,
  title,
  children,
  sx,
  ...other
}, ref) {
  const teeth = resolveCogTeeth(teethProp, radius, module2);
  const outer = outerRadius(teeth, module2);
  const width = size ?? 2 * outer;
  return /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(
    import_Box40.default,
    {
      ref,
      component: COG_ROOT_COMPONENT,
      viewBox: `${-outer} ${-outer} ${2 * outer} ${2 * outer}`,
      width,
      height: width,
      "data-teeth": teeth,
      role: title ? "img" : void 0,
      "aria-label": title,
      "aria-hidden": title ? void 0 : true,
      focusable: "false",
      ...other,
      sx: [cogRootSx, ...Array.isArray(sx) ? sx : [sx]],
      children: /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(
        CogShape,
        {
          teeth,
          module: module2,
          rotation,
          spin,
          color,
          gradientTo,
          borderColor,
          borderWidth,
          outerBorderColor,
          outerBorderWidth,
          outerBorderNonScaling,
          outerBorderHalo,
          opacity,
          bodyOpacity,
          hole,
          toothThickness,
          mesh,
          children
        }
      )
    }
  );
});

// src/components/motion/conveyor-belt/conveyor-belt.tsx
var import_react55 = __toESM(require("react"), 1);
var import_Box41 = __toESM(require("@mui/material/Box"), 1);

// src/components/motion/conveyor-belt/conveyor-belt-shape/conveyor-belt-shape.tsx
var import_react54 = __toESM(require("react"), 1);
var import_framer_motion27 = require("framer-motion");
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
  const [channels, alpha4] = (body ?? "").split("/").map((part) => part.trim());
  const parts = (channels ?? "").split(/\s+/);
  if (alpha4 === void 0) return `${fn}(${parts.join(", ")})`;
  const fraction2 = alpha4.endsWith("%") ? String(Number(alpha4.slice(0, -1)) / 100) : alpha4;
  return `${fn?.replace(/a?$/, "a")}(${[...parts, fraction2].join(", ")})`;
}
function linearChannel(channel) {
  const c = channel / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}
function relativeLuminance(value) {
  const color = toCommaColor(value);
  const rgb = (0, import_styles10.decomposeColor)(color.startsWith("hsl") ? (0, import_styles10.hslToRgb)(color) : color);
  const [r = 0, g = 0, b = 0] = rgb.values;
  return 0.2126 * linearChannel(r) + 0.7152 * linearChannel(g) + 0.0722 * linearChannel(b);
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
  const { rgb, alpha: alpha4 } = colorChannels(top);
  const a = alpha4 * opacity;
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
  const pick = (scheme) => {
    const palette = theme.colorSchemes?.[scheme]?.palette ?? theme.palette;
    return pickBeltColors(palette, backdrop(palette, scheme));
  };
  return theme.colorSchemes ? { light: pick("light"), dark: pick("dark") } : { light: pick("light") };
}

// src/components/motion/conveyor-belt/conveyor-belt-shape/conveyor-belt-shape.tsx
var import_jsx_runtime52 = require("react/jsx-runtime");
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
var ConveyorBeltShape = import_react54.default.forwardRef(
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
    const picks = (0, import_react54.useMemo)(
      () => picking ? beltSchemePicks(theme, backdrop) : void 0,
      [picking, theme, backdrop]
    );
    const still = (0, import_framer_motion27.useReducedMotionConfig)() ?? false;
    const geometry = conveyorBeltGeometry(bodyHeight, module2);
    const animation = still ? null : beltAnimation(speed, geometry.pitch);
    const margin = beltBodyMargin(module2);
    const fill = picks ? `var(${CONVEYOR_BELT_BODY_VAR})` : colorOf(color ?? CONVEYOR_BELT_DEFAULT_COLOR);
    const edgeFill = picks ? `var(${CONVEYOR_BELT_EDGE_VAR})` : colorOf(edgeColor ?? CONVEYOR_BELT_DEFAULT_EDGE_COLOR);
    const fit = resolveToothFit(void 0, module2, toothThickness, mesh);
    const teethPath = (0, import_react54.useMemo)(
      () => beltTeethPath(width, bodyHeight, module2, gapAt, fit.thickness),
      [width, bodyHeight, module2, gapAt, fit.thickness]
    );
    return /* @__PURE__ */ (0, import_jsx_runtime52.jsxs)(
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
          /* @__PURE__ */ (0, import_jsx_runtime52.jsx)(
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
          edgeWidth > 0 && /* @__PURE__ */ (0, import_jsx_runtime52.jsx)(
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
          /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("g", { "data-belt-teeth": true, transform: `translate(${wrappedShift(offset, geometry.pitch)} 0)`, children: /* @__PURE__ */ (0, import_jsx_runtime52.jsxs)("g", { children: [
            animation && /* @__PURE__ */ (0, import_jsx_runtime52.jsx)(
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
            /* @__PURE__ */ (0, import_jsx_runtime52.jsx)(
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

// src/components/motion/conveyor-belt/conveyor-belt.const.ts
var CONVEYOR_BELT_ROOT_COMPONENT = "svg";

// src/components/motion/conveyor-belt/conveyor-belt.styles.ts
var conveyorBeltRootSx = {
  display: "block",
  maxWidth: "100%",
  height: "auto",
  pointerEvents: "none"
};

// src/components/motion/conveyor-belt/conveyor-belt.tsx
var import_jsx_runtime53 = require("react/jsx-runtime");
var ConveyorBelt = import_react55.default.forwardRef(
  function ConveyorBelt2({
    width = CONVEYOR_BELT_DEFAULT_WIDTH,
    bodyHeight = CONVEYOR_BELT_DEFAULT_BODY_HEIGHT,
    module: module2 = GEAR_DEFAULT_MODULE,
    gapAt,
    offset,
    speed,
    color,
    edgeColor,
    backdrop,
    edgeWidth,
    opacity,
    toothThickness,
    mesh,
    headroom = 0,
    title,
    children,
    sx,
    ...other
  }, ref) {
    const { tipY } = conveyorBeltGeometry(bodyHeight, module2);
    const height = headroom + tipY;
    return /* @__PURE__ */ (0, import_jsx_runtime53.jsx)(
      import_Box41.default,
      {
        ref,
        component: CONVEYOR_BELT_ROOT_COMPONENT,
        viewBox: `0 ${-headroom} ${width} ${height}`,
        width,
        height,
        role: title ? "img" : void 0,
        "aria-label": title,
        "aria-hidden": title ? void 0 : true,
        focusable: "false",
        ...other,
        sx: [conveyorBeltRootSx, ...Array.isArray(sx) ? sx : [sx]],
        children: /* @__PURE__ */ (0, import_jsx_runtime53.jsx)(
          ConveyorBeltShape,
          {
            width,
            bodyHeight,
            module: module2,
            gapAt,
            offset,
            speed,
            color,
            edgeColor,
            backdrop,
            edgeWidth,
            opacity,
            toothThickness,
            mesh,
            children
          }
        )
      }
    );
  }
);

// src/components/motion/cog-ring/cog-ring.tsx
var import_react56 = __toESM(require("react"), 1);
var import_Box42 = __toESM(require("@mui/material/Box"), 1);
var import_styles12 = require("@mui/material/styles");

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
var clamp3 = (value, min, max) => Math.min(max, Math.max(min, value));
var at = (angle, distance) => ({
  x: distance * Math.sin(angle),
  y: -distance * Math.cos(angle)
});
function distanceToSegment2(point, a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const length = dx * dx + dy * dy;
  const t = length === 0 ? 0 : clamp3(((point.x - a.x) * dx + (point.y - a.y) * dy) / length, 0, 1);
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
  const r = pitchRadius(teeth, module2);
  const ring = flowRadius + r + gap;
  const beltFree = (flowRadius - r - 2 * module2 - sizing.beltClearance * module2) / ring;
  const edge = Math.acos(clamp3(beltFree, -1, 1));
  if (count === 1) return { arcStart: Math.PI, step: 0, fits: beltFree > -1 };
  const step = (GEAR_TAU - 2 * edge) / (count - 1);
  const path = [at(0, ring), at(0, flowRadius + r)];
  const neighbour = at(step, ring);
  const clear = distanceToSegment2(neighbour, path[0], path[1]);
  const need = 2 * (r + GEAR_ADDENDUM * module2) + sizing.cogClearance * module2;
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
var skillCogTeeth = (count, options = {}) => layoutCogRing({ ...options, count }).teeth;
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
var import_jsx_runtime54 = require("react/jsx-runtime");
function fitState(fit) {
  const states = [fit.belt, fit.flow, fit.skill].flatMap(
    (level) => level ? [toothFitState(level)] : []
  );
  if (states.includes("no-room")) return "no-room";
  return states.includes("too-thick") ? "too-thick" : "ok";
}
var CogRing = import_react56.default.forwardRef(function CogRing2({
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
  return /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)(
    import_Box42.default,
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
        showBelt && /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(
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
        /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)(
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
              flowLabel && /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(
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
          return /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(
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
              children: showNumbers && /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(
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

// src/components/motion/mesh-fit-alert/mesh-fit-alert.tsx
var import_react57 = __toESM(require("react"), 1);
var import_Alert = __toESM(require("@mui/material/Alert"), 1);

// src/components/motion/mesh-fit-alert/mesh-fit-alert.utils.ts
var modules = (value) => `${value.toFixed(2)} modules`;
function meshFitMessage(label, fit) {
  if (!fit || fit.fits) return null;
  if (!fit.possible) {
    return `${label}: the teeth it meshes with leave it no room: even the thinnest teeth overlap them.`;
  }
  return `${label}: the teeth are too thick for the gaps they mesh into. ${modules(fit.requested)} was asked for and ${modules(fit.max)} is the most that fits (${modules(fit.overBy)} too much), so they are drawn at ${modules(fit.thickness)}.`;
}

// src/components/motion/mesh-fit-alert/mesh-fit-alert.tsx
var import_jsx_runtime55 = require("react/jsx-runtime");
var MeshFitAlert = import_react57.default.forwardRef(
  function MeshFitAlert2({ fit, label, ...other }, ref) {
    const message = meshFitMessage(label, fit);
    if (message === null) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime55.jsx)(import_Alert.default, { ref, severity: "warning", role: "alert", "data-mesh-fit-alert": true, ...other, children: message });
  }
);

// src/components/motion/animated-tab-panel/animated-tab-panel.tsx
var import_react58 = __toESM(require("react"), 1);
var import_framer_motion28 = require("framer-motion");
var import_Box43 = __toESM(require("@mui/material/Box"), 1);

// src/components/motion/animated-tab-panel/animated-tab-panel.const.ts
var ANIMATED_TAB_PANEL_SLIDE_DISTANCE = 24;
var ANIMATED_TAB_PANEL_DURATION = 0.24;

// src/components/motion/animated-tab-panel/animated-tab-panel.animations.ts
var animatedTabPanelVariants = (reducedMotion) => {
  const distance = reducedMotion ? 0 : ANIMATED_TAB_PANEL_SLIDE_DISTANCE;
  return {
    initial: { opacity: 0, x: distance },
    animate: { opacity: 1, x: 0 },
    // `-0` would read as a slide in a deep comparison; with no distance there is no slide at all.
    exit: { opacity: 0, x: distance === 0 ? 0 : -distance }
  };
};

// src/components/motion/animated-tab-panel/animated-tab-panel.styles.ts
var animatedTabPanelRootSx = {
  position: "relative",
  overflow: "hidden"
};

// src/components/motion/animated-tab-panel/animated-tab-panel.tsx
var import_jsx_runtime56 = require("react/jsx-runtime");
var AnimatedTabPanel = import_react58.default.forwardRef(
  function AnimatedTabPanel2({ activeIndex, children, sx, ...other }, ref) {
    const reducedMotion = (0, import_framer_motion28.useReducedMotion)() ?? false;
    return /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(import_Box43.default, { ref, sx: [animatedTabPanelRootSx, ...Array.isArray(sx) ? sx : [sx]], ...other, children: /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(import_framer_motion28.AnimatePresence, { mode: "wait", initial: false, children: /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(
      import_framer_motion28.motion.div,
      {
        "data-slot": "panel",
        "data-index": activeIndex,
        variants: animatedTabPanelVariants(reducedMotion),
        initial: "initial",
        animate: "animate",
        exit: "exit",
        transition: { duration: ANIMATED_TAB_PANEL_DURATION, ease: "easeOut" },
        children
      },
      activeIndex
    ) }) });
  }
);
AnimatedTabPanel.displayName = "AnimatedTabPanel";

// src/components/motion/breakdown-carousel-view/breakdown-carousel-view.tsx
var import_react59 = __toESM(require("react"), 1);
var import_Box44 = __toESM(require("@mui/material/Box"), 1);
var import_Tab2 = __toESM(require("@mui/material/Tab"), 1);
var import_Tabs2 = __toESM(require("@mui/material/Tabs"), 1);

// src/components/motion/breakdown-carousel-view/breakdown-carousel-view.styles.ts
var breakdownCarouselViewRootSx = {
  display: "flex",
  flexDirection: "column",
  gap: 2,
  minWidth: 0
};
var breakdownCarouselViewTabsSx = {
  borderBottom: 1,
  borderColor: "divider"
};

// src/components/motion/breakdown-carousel-view/breakdown-carousel-view.utils.ts
function initialSlideIndex(slides, id) {
  const index = id === void 0 ? -1 : slides.findIndex((slide2) => slide2.id === id);
  return index === -1 ? 0 : index;
}
function clampedSlideIndex(slides, index) {
  return Math.max(0, Math.min(index, slides.length - 1));
}

// src/components/motion/breakdown-carousel-view/breakdown-carousel-view.tsx
var import_jsx_runtime57 = require("react/jsx-runtime");
var BreakdownCarouselView = import_react59.default.forwardRef(
  function BreakdownCarouselView2({ slides, defaultActiveId, sx, ...other }, ref) {
    const id = (0, import_react59.useId)();
    const [selectedIndex, setActiveIndex] = (0, import_react59.useState)(
      () => initialSlideIndex(slides, defaultActiveId)
    );
    const activeIndex = clampedSlideIndex(slides, selectedIndex);
    const active = slides[activeIndex];
    const handleTabChange = (_event, next) => setActiveIndex(next);
    return /* @__PURE__ */ (0, import_jsx_runtime57.jsxs)(
      import_Box44.default,
      {
        ref,
        sx: [breakdownCarouselViewRootSx, ...Array.isArray(sx) ? sx : [sx]],
        ...other,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime57.jsx)(
            import_Tabs2.default,
            {
              value: activeIndex,
              onChange: handleTabChange,
              variant: "scrollable",
              sx: breakdownCarouselViewTabsSx,
              children: slides.map((slide2, index) => /* @__PURE__ */ (0, import_jsx_runtime57.jsx)(
                import_Tab2.default,
                {
                  label: slide2.label,
                  id: `${id}-tab-${index}`,
                  "aria-controls": `${id}-panel`
                },
                slide2.id
              ))
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime57.jsx)(
            AnimatedTabPanel,
            {
              activeIndex,
              id: `${id}-panel`,
              role: "tabpanel",
              "aria-labelledby": `${id}-tab-${activeIndex}`,
              children: active?.content
            }
          )
        ]
      }
    );
  }
);
BreakdownCarouselView.displayName = "BreakdownCarouselView";

// src/components/motion/breakdown-expanding-view/breakdown-expanding-view.tsx
var import_react61 = __toESM(require("react"), 1);
var import_Box46 = __toESM(require("@mui/material/Box"), 1);

// src/components/motion/breakdown-expanding-view/item/breakdown-expanding-view-item.tsx
var import_react60 = __toESM(require("react"), 1);
var import_framer_motion29 = require("framer-motion");
var import_Box45 = __toESM(require("@mui/material/Box"), 1);
var import_ButtonBase5 = __toESM(require("@mui/material/ButtonBase"), 1);
var import_Typography17 = __toESM(require("@mui/material/Typography"), 1);

// src/components/motion/breakdown-expanding-view/item/breakdown-expanding-view-item.animations.ts
var breakdownExpandingContentVariants = {
  collapsed: { height: 0, opacity: 0 },
  expanded: { height: "auto", opacity: 1 }
};

// src/components/motion/breakdown-expanding-view/item/breakdown-expanding-view-item.const.ts
var BREAKDOWN_EXPANDING_DURATION = 0.24;
var BREAKDOWN_EXPANDING_CHEVRON_SIZE = 20;

// src/components/motion/breakdown-expanding-view/item/breakdown-expanding-view-item.styles.ts
var breakdownExpandingItemRootSx = {
  borderBottom: 1,
  borderColor: "divider"
};
var breakdownExpandingItemHeaderSx = (theme) => ({
  display: "flex",
  alignItems: "center",
  gap: 1.5,
  width: 1,
  py: 1.5,
  px: 1,
  borderRadius: 1,
  textAlign: "left",
  // The helper returns plain CSS; it is a valid style object here.
  ...interactiveStateSx()(theme)
});
var breakdownExpandingItemLabelSx = {
  flex: 1,
  minWidth: 0
};
var breakdownExpandingItemChevronSx = (expanded) => ({
  flexShrink: 0,
  color: "text.secondary",
  transform: expanded ? "rotate(90deg)" : "none",
  transition: (theme) => theme.transitions.create("transform")
});
var breakdownExpandingItemContentSx = {
  overflow: "hidden"
};
var breakdownExpandingItemContentInnerSx = {
  pb: 2
};

// src/components/motion/breakdown-expanding-view/item/breakdown-expanding-view-item.tsx
var import_jsx_runtime58 = require("react/jsx-runtime");
var BreakdownExpandingViewItem = import_react60.default.forwardRef(function BreakdownExpandingViewItem2({ item, expanded, onToggle, sx, ...other }, ref) {
  const id = (0, import_react60.useId)();
  const reducedMotion = (0, import_framer_motion29.useReducedMotion)() ?? false;
  return /* @__PURE__ */ (0, import_jsx_runtime58.jsxs)(
    import_Box45.default,
    {
      ref,
      sx: [breakdownExpandingItemRootSx, ...Array.isArray(sx) ? sx : [sx]],
      ...other,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime58.jsxs)(
          import_ButtonBase5.default,
          {
            id: `${id}-header`,
            "aria-expanded": expanded,
            "aria-controls": expanded ? `${id}-region` : void 0,
            onClick: onToggle,
            sx: breakdownExpandingItemHeaderSx,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime58.jsx)(import_Typography17.default, { variant: "subtitle2", component: "span", sx: breakdownExpandingItemLabelSx, children: item.label }),
              item.summary !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime58.jsx)(import_Typography17.default, { variant: "body2", component: "span", color: "text.secondary", children: item.summary }),
              /* @__PURE__ */ (0, import_jsx_runtime58.jsx)(import_Box45.default, { component: "span", "aria-hidden": "true", sx: breakdownExpandingItemChevronSx(expanded), children: /* @__PURE__ */ (0, import_jsx_runtime58.jsx)(GiselleIcon, { icon: "eva:arrow-ios-forward-fill", width: BREAKDOWN_EXPANDING_CHEVRON_SIZE }) })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime58.jsx)(import_framer_motion29.AnimatePresence, { initial: false, children: expanded && /* @__PURE__ */ (0, import_jsx_runtime58.jsx)(
          import_Box45.default,
          {
            component: import_framer_motion29.motion.div,
            id: `${id}-region`,
            role: "region",
            "aria-labelledby": `${id}-header`,
            variants: breakdownExpandingContentVariants,
            initial: "collapsed",
            animate: "expanded",
            exit: "collapsed",
            transition: {
              duration: reducedMotion ? 0 : BREAKDOWN_EXPANDING_DURATION,
              ease: "easeOut"
            },
            sx: breakdownExpandingItemContentSx,
            children: /* @__PURE__ */ (0, import_jsx_runtime58.jsx)(import_Box45.default, { sx: breakdownExpandingItemContentInnerSx, children: item.content })
          },
          "content"
        ) })
      ]
    }
  );
});
BreakdownExpandingViewItem.displayName = "BreakdownExpandingViewItem";

// src/components/motion/breakdown-expanding-view/breakdown-expanding-view.styles.ts
var breakdownExpandingViewRootSx = {
  minWidth: 0
};

// src/components/motion/breakdown-expanding-view/breakdown-expanding-view.utils.ts
function nextOpenId(openId, clickedId) {
  return openId === clickedId ? void 0 : clickedId;
}

// src/components/motion/breakdown-expanding-view/breakdown-expanding-view.tsx
var import_jsx_runtime59 = require("react/jsx-runtime");
var BreakdownExpandingView = import_react61.default.forwardRef(
  function BreakdownExpandingView2({ items, defaultExpandedId, sx, ...other }, ref) {
    const [openId, setOpenId] = (0, import_react61.useState)(defaultExpandedId);
    return /* @__PURE__ */ (0, import_jsx_runtime59.jsx)(
      import_Box46.default,
      {
        ref,
        sx: [breakdownExpandingViewRootSx, ...Array.isArray(sx) ? sx : [sx]],
        ...other,
        children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime59.jsx)(
          BreakdownExpandingViewItem,
          {
            item,
            expanded: item.id === openId,
            onToggle: () => setOpenId((current) => nextOpenId(current, item.id))
          },
          item.id
        ))
      }
    );
  }
);
BreakdownExpandingView.displayName = "BreakdownExpandingView";

// src/components/motion/breakdown-stacked-view/breakdown-stacked-view.tsx
var import_react63 = __toESM(require("react"), 1);
var import_framer_motion31 = require("framer-motion");
var import_Box48 = __toESM(require("@mui/material/Box"), 1);

// src/components/motion/breakdown-stacked-view/panel/breakdown-stacked-view-panel.tsx
var import_react62 = __toESM(require("react"), 1);
var import_framer_motion30 = require("framer-motion");
var import_Box47 = __toESM(require("@mui/material/Box"), 1);
var import_Typography18 = __toESM(require("@mui/material/Typography"), 1);

// src/components/motion/breakdown-stacked-view/breakdown-stacked-view.animations.ts
var stackedViewVariants = container();
var stackedViewPanelVariants = fade("inUp");

// src/components/motion/breakdown-stacked-view/panel/breakdown-stacked-view-panel.styles.ts
var breakdownStackedPanelRootSx = {
  minWidth: 0
};
var breakdownStackedPanelLabelSx = {
  mb: 1,
  color: "text.secondary"
};

// src/components/motion/breakdown-stacked-view/panel/breakdown-stacked-view-panel.tsx
var import_jsx_runtime60 = require("react/jsx-runtime");
var BreakdownStackedViewPanel = import_react62.default.forwardRef(function BreakdownStackedViewPanel2({ item, sx, ...other }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime60.jsxs)(
    import_Box47.default,
    {
      ref,
      component: import_framer_motion30.motion.div,
      variants: stackedViewPanelVariants,
      "data-slot": "panel",
      sx: [breakdownStackedPanelRootSx, ...Array.isArray(sx) ? sx : [sx]],
      ...other,
      children: [
        item.label && /* @__PURE__ */ (0, import_jsx_runtime60.jsx)(
          import_Typography18.default,
          {
            variant: "overline",
            component: "p",
            "data-slot": "label",
            sx: breakdownStackedPanelLabelSx,
            children: item.label
          }
        ),
        item.content
      ]
    }
  );
});
BreakdownStackedViewPanel.displayName = "BreakdownStackedViewPanel";

// src/components/motion/breakdown-stacked-view/breakdown-stacked-view.styles.ts
var breakdownStackedViewRootSx = {
  display: "flex",
  flexDirection: "column",
  gap: 3,
  minWidth: 0
};

// src/components/motion/breakdown-stacked-view/breakdown-stacked-view.tsx
var import_jsx_runtime61 = require("react/jsx-runtime");
var BreakdownStackedView = import_react63.default.forwardRef(
  function BreakdownStackedView2({ items, sx, ...other }, ref) {
    const reducedMotion = (0, import_framer_motion31.useReducedMotion)() ?? false;
    return /* @__PURE__ */ (0, import_jsx_runtime61.jsx)(
      import_Box48.default,
      {
        ref,
        component: import_framer_motion31.motion.div,
        variants: stackedViewVariants,
        initial: reducedMotion ? false : "initial",
        animate: "animate",
        sx: [breakdownStackedViewRootSx, ...Array.isArray(sx) ? sx : [sx]],
        ...other,
        children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime61.jsx)(BreakdownStackedViewPanel, { item }, item.id))
      }
    );
  }
);
BreakdownStackedView.displayName = "BreakdownStackedView";

// src/components/motion/expanding-period-strip/expanding-period-strip.tsx
var import_react64 = __toESM(require("react"), 1);
var import_framer_motion32 = require("framer-motion");
var import_Box49 = __toESM(require("@mui/material/Box"), 1);
var import_Chip = __toESM(require("@mui/material/Chip"), 1);
var import_Button5 = __toESM(require("@mui/material/Button"), 1);

// src/components/motion/expanding-period-strip/expanding-period-strip.const.ts
var EXPANDING_PERIOD_STRIP_COMPACT_COUNT = 4;
var EXPANDING_PERIOD_STRIP_EXPAND_LABEL = "Show all";
var EXPANDING_PERIOD_STRIP_COLLAPSE_LABEL = "Show fewer";
var EXPANDING_PERIOD_STRIP_DURATION = 0.2;

// src/components/motion/expanding-period-strip/expanding-period-strip.animations.ts
var CHIP_AWAY = { opacity: 0, scale: 0.94 };
var expandingPeriodStripChipVariants = {
  initial: CHIP_AWAY,
  animate: { opacity: 1, scale: 1 },
  exit: CHIP_AWAY
};
var expandingPeriodStripTransition = (reducedMotion) => ({
  duration: reducedMotion ? 0 : EXPANDING_PERIOD_STRIP_DURATION
});

// src/components/motion/expanding-period-strip/expanding-period-strip.styles.ts
var expandingPeriodStripRootSx = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: 1,
  minWidth: 0
};

// src/components/motion/expanding-period-strip/expanding-period-strip.utils.ts
function compactPeriods(periods, activeId, count) {
  const activeIndex = periods.findIndex((period) => period.id === activeId);
  const start = Math.max(0, activeIndex - count + 1);
  return periods.slice(start, start + count);
}

// src/components/motion/expanding-period-strip/expanding-period-strip.tsx
var import_jsx_runtime62 = require("react/jsx-runtime");
var ExpandingPeriodStrip = import_react64.default.forwardRef(
  function ExpandingPeriodStrip2({
    periods,
    activeId,
    defaultActiveId,
    onSelect,
    compactCount = EXPANDING_PERIOD_STRIP_COMPACT_COUNT,
    expandLabel = EXPANDING_PERIOD_STRIP_EXPAND_LABEL,
    collapseLabel = EXPANDING_PERIOD_STRIP_COLLAPSE_LABEL,
    sx,
    ...other
  }, ref) {
    const reducedMotion = (0, import_framer_motion32.useReducedMotion)() ?? false;
    const [ownActiveId, setOwnActiveId] = (0, import_react64.useState)(defaultActiveId ?? periods[0]?.id);
    const [expanded, setExpanded] = (0, import_react64.useState)(false);
    const currentId = activeId ?? ownActiveId;
    const shown = expanded ? periods : compactPeriods(periods, currentId, compactCount);
    const transition = expandingPeriodStripTransition(reducedMotion);
    const handleSelect = (id) => {
      setOwnActiveId(id);
      setExpanded(false);
      onSelect?.(id);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime62.jsx)(
      import_Box49.default,
      {
        ref,
        sx: [expandingPeriodStripRootSx, ...Array.isArray(sx) ? sx : [sx]],
        ...other,
        children: /* @__PURE__ */ (0, import_jsx_runtime62.jsxs)(import_framer_motion32.LayoutGroup, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime62.jsx)(import_framer_motion32.AnimatePresence, { initial: false, mode: "popLayout", children: shown.map((period) => /* @__PURE__ */ (0, import_jsx_runtime62.jsx)(
            import_framer_motion32.motion.div,
            {
              layout: true,
              variants: expandingPeriodStripChipVariants,
              initial: "initial",
              animate: "animate",
              exit: "exit",
              transition,
              children: /* @__PURE__ */ (0, import_jsx_runtime62.jsx)(
                import_Chip.default,
                {
                  clickable: true,
                  "data-slot": "period",
                  label: period.label,
                  color: period.id === currentId ? "primary" : "default",
                  variant: period.id === currentId ? "filled" : "outlined",
                  "aria-pressed": period.id === currentId,
                  onClick: () => handleSelect(period.id)
                }
              )
            },
            period.id
          )) }),
          periods.length > compactCount && /* @__PURE__ */ (0, import_jsx_runtime62.jsx)(import_framer_motion32.motion.div, { layout: true, transition, children: /* @__PURE__ */ (0, import_jsx_runtime62.jsx)(
            import_Button5.default,
            {
              size: "small",
              "data-slot": "toggle",
              "aria-expanded": expanded,
              onClick: () => setExpanded((open) => !open),
              children: expanded ? collapseLabel : expandLabel
            }
          ) })
        ] })
      }
    );
  }
);
ExpandingPeriodStrip.displayName = "ExpandingPeriodStrip";

// src/components/motion/horizontal-scroll-rail/horizontal-scroll-rail.tsx
var import_react66 = __toESM(require("react"), 1);
var import_Box50 = __toESM(require("@mui/material/Box"), 1);

// src/components/motion/horizontal-scroll-rail/arrow/horizontal-scroll-rail-arrow.tsx
var import_react65 = __toESM(require("react"), 1);
var import_IconButton7 = __toESM(require("@mui/material/IconButton"), 1);

// src/components/motion/horizontal-scroll-rail/arrow/horizontal-scroll-rail-arrow.const.ts
var HORIZONTAL_SCROLL_RAIL_ARROW_ICON_SIZE = 20;
var HORIZONTAL_SCROLL_RAIL_ARROW_ICONS = {
  back: "eva:arrow-ios-back-fill",
  forward: "eva:arrow-ios-forward-fill"
};

// src/components/motion/horizontal-scroll-rail/arrow/horizontal-scroll-rail-arrow.tsx
var import_jsx_runtime63 = require("react/jsx-runtime");
var HorizontalScrollRailArrow = import_react65.default.forwardRef(function HorizontalScrollRailArrow2({ direction, label, ...other }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime63.jsx)(import_IconButton7.default, { ref, size: "small", "aria-label": label, ...other, children: /* @__PURE__ */ (0, import_jsx_runtime63.jsx)(
    GiselleIcon,
    {
      icon: HORIZONTAL_SCROLL_RAIL_ARROW_ICONS[direction],
      width: HORIZONTAL_SCROLL_RAIL_ARROW_ICON_SIZE
    }
  ) });
});
HorizontalScrollRailArrow.displayName = "HorizontalScrollRailArrow";

// src/components/motion/horizontal-scroll-rail/horizontal-scroll-rail.const.ts
var HORIZONTAL_SCROLL_RAIL_SCROLL_AMOUNT = 240;
var HORIZONTAL_SCROLL_RAIL_DRAG_THRESHOLD = 5;
var HORIZONTAL_SCROLL_RAIL_BACK_LABEL = "Scroll back";
var HORIZONTAL_SCROLL_RAIL_FORWARD_LABEL = "Scroll forward";

// src/components/motion/horizontal-scroll-rail/horizontal-scroll-rail.styles.ts
var horizontalScrollRailRootSx = {
  display: "flex",
  alignItems: "center",
  gap: 1,
  minWidth: 0
};
var horizontalScrollRailTrackSx = (gap) => ({
  display: "flex",
  flex: 1,
  minWidth: 0,
  gap,
  overflowX: "auto",
  scrollBehavior: "smooth",
  "@media (prefers-reduced-motion: reduce)": { scrollBehavior: "auto" },
  scrollbarWidth: "none",
  msOverflowStyle: "none",
  "&::-webkit-scrollbar": { display: "none" },
  userSelect: "none",
  "& > *": { flexShrink: 0 }
});

// src/components/motion/horizontal-scroll-rail/horizontal-scroll-rail.utils.ts
var EDGE_TOLERANCE2 = 1;
function canScrollBack(scrollLeft) {
  return scrollLeft > EDGE_TOLERANCE2;
}
function canScrollForward(scrollLeft, scrollWidth, clientWidth) {
  return scrollLeft + clientWidth < scrollWidth - EDGE_TOLERANCE2;
}

// src/components/motion/horizontal-scroll-rail/horizontal-scroll-rail.tsx
var import_jsx_runtime64 = require("react/jsx-runtime");
var HorizontalScrollRail = import_react66.default.forwardRef(
  function HorizontalScrollRail2({
    children,
    showArrows = true,
    scrollAmount = HORIZONTAL_SCROLL_RAIL_SCROLL_AMOUNT,
    gap = 2,
    dragToScroll = true,
    backLabel = HORIZONTAL_SCROLL_RAIL_BACK_LABEL,
    forwardLabel = HORIZONTAL_SCROLL_RAIL_FORWARD_LABEL,
    sx,
    ...other
  }, ref) {
    const trackRef = (0, import_react66.useRef)(null);
    const dragRef = (0, import_react66.useRef)(null);
    const swallowClickRef = (0, import_react66.useRef)(false);
    const [ends, setEnds] = (0, import_react66.useState)({ back: false, forward: false });
    const measure = (0, import_react66.useCallback)(() => {
      const track = trackRef.current;
      if (!track) return;
      setEnds({
        back: canScrollBack(track.scrollLeft),
        forward: canScrollForward(track.scrollLeft, track.scrollWidth, track.clientWidth)
      });
    }, []);
    (0, import_react66.useEffect)(() => {
      measure();
      const track = trackRef.current;
      if (!track || typeof ResizeObserver === "undefined") return void 0;
      const observer = new ResizeObserver(measure);
      observer.observe(track);
      return () => observer.disconnect();
    }, [measure]);
    const scrollBy = (delta) => {
      const track = trackRef.current;
      if (!track) return;
      track.scrollLeft += delta;
      measure();
    };
    const handlePointerDown = (event) => {
      const track = trackRef.current;
      if (!dragToScroll || !track || event.pointerType !== "mouse" || event.button !== 0) return;
      dragRef.current = { startX: event.clientX, startScroll: track.scrollLeft, moved: false };
    };
    const handlePointerMove = (event) => {
      const drag = dragRef.current;
      const track = trackRef.current;
      if (!drag || !track) return;
      const delta = event.clientX - drag.startX;
      if (!drag.moved && Math.abs(delta) > HORIZONTAL_SCROLL_RAIL_DRAG_THRESHOLD) {
        drag.moved = true;
        track.style.scrollBehavior = "auto";
      }
      if (drag.moved) track.scrollLeft = drag.startScroll - delta;
    };
    const endDrag = (released) => {
      const moved = dragRef.current?.moved ?? false;
      dragRef.current = null;
      if (trackRef.current) trackRef.current.style.scrollBehavior = "";
      if (moved && released) {
        swallowClickRef.current = true;
        setTimeout(() => {
          swallowClickRef.current = false;
        }, 0);
      }
      measure();
    };
    const handlePointerUp = () => endDrag(true);
    const handlePointerLeave = () => endDrag(false);
    const handleClickCapture = (event) => {
      if (!swallowClickRef.current) return;
      swallowClickRef.current = false;
      event.preventDefault();
      event.stopPropagation();
    };
    return /* @__PURE__ */ (0, import_jsx_runtime64.jsxs)(
      import_Box50.default,
      {
        ref,
        sx: [horizontalScrollRailRootSx, ...Array.isArray(sx) ? sx : [sx]],
        ...other,
        children: [
          showArrows && /* @__PURE__ */ (0, import_jsx_runtime64.jsx)(
            HorizontalScrollRailArrow,
            {
              direction: "back",
              label: backLabel,
              disabled: !ends.back,
              onClick: () => scrollBy(-scrollAmount)
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime64.jsx)(
            import_Box50.default,
            {
              ref: trackRef,
              "data-slot": "track",
              onScroll: measure,
              onPointerDown: handlePointerDown,
              onPointerMove: handlePointerMove,
              onPointerUp: handlePointerUp,
              onPointerLeave: handlePointerLeave,
              onClickCapture: handleClickCapture,
              sx: horizontalScrollRailTrackSx(gap),
              children
            }
          ),
          showArrows && /* @__PURE__ */ (0, import_jsx_runtime64.jsx)(
            HorizontalScrollRailArrow,
            {
              direction: "forward",
              label: forwardLabel,
              disabled: !ends.forward,
              onClick: () => scrollBy(scrollAmount)
            }
          )
        ]
      }
    );
  }
);
HorizontalScrollRail.displayName = "HorizontalScrollRail";
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  AnimatedTabPanel,
  BreakdownCarouselView,
  BreakdownExpandingView,
  BreakdownStackedView,
  Cog,
  CogRing,
  CogShape,
  ConveyorBelt,
  ConveyorBeltShape,
  DIFF_MODAL_DEFAULT_COPY,
  DetailPanel,
  DetailPanelCardLink,
  DiffModal,
  ExpandableRow,
  ExpandableRowList,
  ExpandingPeriodStrip,
  FeatureFlowCardAccordionList,
  FloatingIconCloud,
  FloatingSideNav,
  FloatingSubNav,
  HeroBackground,
  HeroButtonsRow,
  HighlightCarousel,
  HorizontalScrollRail,
  ImageCarousel,
  InteractiveHeroLogo,
  MeshFitAlert,
  MotionContainer,
  MotionViewport,
  OUTCOME_PACKAGE_CORNER_RADIUS,
  OUTCOME_PACKAGE_HEIGHT,
  OUTCOME_PACKAGE_KINDS,
  OUTCOME_PACKAGE_KIND_ORDER,
  OUTCOME_PACKAGE_WIDTH,
  OutcomePackage,
  PROVENANCE_ICON_COLOR_VAR,
  PROVENANCE_ICON_DEFAULT_CHANGES_LABEL,
  PROVENANCE_ICON_DEFAULT_COPY,
  PROVENANCE_ICON_FOCUS_COLOR_VAR,
  PROVENANCE_ICON_HOVER_BG_VAR,
  PageSubsectionIntro,
  ProvenanceIcon,
  SIDE_NAV_BOTTOM,
  SIDE_NAV_BOTTOM_CLEARANCE,
  SIDE_NAV_COMPACT_ICON_SIZE,
  SIDE_NAV_COMPACT_ITEM_SIZE,
  SIDE_NAV_COMPACT_LABEL_FONT_SIZE,
  SIDE_NAV_HEIGHT,
  SIDE_NAV_ITEM_ICON_SIZE,
  SIDE_NAV_SIDE_LEFT,
  SIDE_NAV_SIDE_RIGHT_EDGE,
  SIDE_NAV_SIDE_WIDTH,
  ScrollProgress,
  SectionTitleAnimated,
  StickyImageColumn,
  bounce,
  cogPlace,
  cogRingViewBox,
  container,
  fade,
  fitFlowTeeth,
  flip,
  floatingSideNavColumnQuery,
  floatingSideNavShortColumnQuery,
  getSideNavCompactColumnHeight,
  hover,
  layoutCogRing,
  maxMeshToothThickness,
  maxParentToothThickness,
  maxSkillCogs,
  meshedToothThickness,
  renderDefaultFeatureFlowCardAdornment,
  resolveCogRingFit,
  resolveToothFit,
  rotate,
  scale,
  skillCogTeeth,
  slide,
  tap,
  teethForRadius,
  transitionEnter,
  transitionExit,
  transitionHover,
  transitionTap,
  useScrollParallax,
  useScrollProgress,
  zoom
});
//# sourceMappingURL=motion.cjs.map