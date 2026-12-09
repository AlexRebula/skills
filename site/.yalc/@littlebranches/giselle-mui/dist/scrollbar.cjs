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

// src/scrollbar-index.ts
var scrollbar_index_exports = {};
__export(scrollbar_index_exports, {
  Scrollbar: () => Scrollbar
});
module.exports = __toCommonJS(scrollbar_index_exports);

// src/components/material/layout/scrollbar/scrollbar.tsx
var import_react = __toESM(require("react"), 1);
var import_simplebar_react = __toESM(require("simplebar-react"), 1);
var import_styles = require("@mui/material/styles");

// src/utils/theme/to-sx-array/to-sx-array.ts
function toSxArray(sx) {
  if (Array.isArray(sx)) return sx;
  return sx ? [sx] : [];
}

// src/utils/theme/theme-utils/theme-utils.ts
function channelAlpha(channel, alpha) {
  return `rgba(${channel} / ${alpha})`;
}

// src/components/material/layout/scrollbar/scrollbar.styles.ts
var scrollbarRootSx = (fillContent) => (theme) => ({
  minWidth: 0,
  minHeight: 0,
  flexGrow: 1,
  display: "flex",
  flexDirection: "column",
  "& .simplebar-scrollbar:before": {
    backgroundColor: channelAlpha(theme.vars.palette.grey["500Channel"], 0.48)
  },
  // SimpleBar's own stylesheet gives the visible thumb `opacity: .5`, which
  // multiplies with the colour's alpha above (0.48 × 0.5 ≈ 0.24 measured in the
  // browser). Resetting it to 1 leaves the colour as the single source of the
  // thumb's alpha. Only the visible state is touched — the hidden state's
  // `opacity: 0` stays SimpleBar's, so auto-hide still fades the thumb out.
  "& .simplebar-scrollbar.simplebar-visible:before": {
    opacity: 1
  },
  ...fillContent && {
    "& .simplebar-content": {
      display: "flex",
      flexDirection: "column",
      height: "100%"
    }
  }
});
var scrollbarSlotsSx = (slotProps) => ({
  ...slotProps?.wrapperSx && { "& .simplebar-wrapper": slotProps.wrapperSx },
  ...slotProps?.contentWrapperSx && {
    "& .simplebar-content-wrapper": slotProps.contentWrapperSx
  },
  ...slotProps?.contentSx && { "& .simplebar-content": slotProps.contentSx }
});
var scrollbarSx = (fillContent, slotProps) => [
  scrollbarRootSx(fillContent),
  scrollbarSlotsSx(slotProps)
];

// src/components/material/layout/scrollbar/scrollbar.tsx
var import_jsx_runtime = require("react/jsx-runtime");
var ScrollbarRoot = (0, import_styles.styled)(import_simplebar_react.default)({});
var Scrollbar = import_react.default.forwardRef(function Scrollbar2({ children, fillContent = true, slotProps, sx, ...other }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    ScrollbarRoot,
    {
      scrollableNodeProps: { ref },
      sx: [...scrollbarSx(fillContent, slotProps), ...toSxArray(sx)],
      ...other,
      children
    }
  );
});
Scrollbar.displayName = "Scrollbar";
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Scrollbar
});
//# sourceMappingURL=scrollbar.cjs.map