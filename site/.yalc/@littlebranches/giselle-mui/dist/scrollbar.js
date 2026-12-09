'use client';

// src/components/material/layout/scrollbar/scrollbar.tsx
import React from "react";
import SimpleBar from "simplebar-react";
import { styled } from "@mui/material/styles";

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
import { jsx } from "react/jsx-runtime";
var ScrollbarRoot = styled(SimpleBar)({});
var Scrollbar = React.forwardRef(function Scrollbar2({ children, fillContent = true, slotProps, sx, ...other }, ref) {
  return /* @__PURE__ */ jsx(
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
export {
  Scrollbar
};
//# sourceMappingURL=scrollbar.js.map