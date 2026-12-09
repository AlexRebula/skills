'use client';

// src/components/chart/radial-progress/radial-progress-card.tsx
import { lazy, Suspense, useMemo } from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import Divider from "@mui/material/Divider";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useTheme } from "@mui/material/styles";

// src/components/chart/radial-progress/radial-progress-card.styles.ts
function buildRadialProgressOptions(theme, labels, colors, total, totalLabel) {
  const textSecondary = theme.vars?.palette.text.secondary ?? theme.palette.text.secondary;
  const textPrimary = theme.vars?.palette.text.primary ?? theme.palette.text.primary;
  const trackBg = theme.vars?.palette.grey[200] ?? theme.palette.grey[200];
  return {
    chart: {
      type: "radialBar",
      sparkline: { enabled: true }
    },
    colors,
    labels,
    stroke: { lineCap: "round" },
    fill: { type: "solid" },
    grid: { padding: { top: -20, bottom: -20 } },
    plotOptions: {
      radialBar: {
        hollow: {
          margin: 10,
          size: "40%"
        },
        track: {
          margin: 10,
          background: trackBg,
          strokeWidth: "100%"
        },
        dataLabels: {
          total: {
            show: true,
            label: totalLabel,
            color: textSecondary,
            fontSize: "13px",
            fontWeight: 400,
            formatter: () => `${total}`
          },
          value: {
            offsetY: 2,
            color: textPrimary,
            fontSize: "15px",
            fontWeight: 700,
            formatter: (val) => `${Math.round(val)}%`
          },
          name: {
            offsetY: -10,
            fontSize: "11px",
            color: textSecondary
          }
        }
      }
    }
  };
}
var chartWrapSx = {
  mx: "auto",
  overflow: "hidden"
};
var legendDividerSx = {
  my: 2
};
var legendRowSx = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: 2,
  mt: 1
};
var legendItemSx = {
  display: "flex",
  alignItems: "center",
  gap: 0.75
};
var legendValueSx = {
  color: "text.secondary",
  ml: 0.5
};
var LEGEND_DOT_SIZE = 12;
var legendDotSx = (color) => ({
  width: LEGEND_DOT_SIZE,
  height: LEGEND_DOT_SIZE,
  borderRadius: "50%",
  bgcolor: color,
  flexShrink: 0
});
var chartFallbackSx = (chartHeight) => ({
  height: chartHeight
});

// src/components/chart/radial-progress/radial-progress-card.tsx
import { jsx, jsxs } from "react/jsx-runtime";
var ReactApexChart = lazy(() => import("react-apexcharts"));
function RadialProgressCard({
  title,
  subheader,
  total,
  totalLabel = "%",
  chartHeight = 280,
  series,
  sx,
  ...other
}) {
  const theme = useTheme();
  const resolvedColors = useMemo(
    () => series.map((item) => theme.palette[item.color].main),
    [series, theme]
  );
  const chartSeries = useMemo(() => series.map((s) => s.value), [series]);
  const chartLabels = useMemo(() => series.map((s) => s.label), [series]);
  const chartOptions = useMemo(
    () => buildRadialProgressOptions(theme, chartLabels, resolvedColors, total, totalLabel),
    [theme, chartLabels, resolvedColors, total, totalLabel]
  );
  return /* @__PURE__ */ jsxs(Card, { sx: [...Array.isArray(sx) ? sx : [sx]], ...other, children: [
    (title !== void 0 || subheader !== void 0) && /* @__PURE__ */ jsx(CardHeader, { title, subheader }),
    /* @__PURE__ */ jsxs(CardContent, { children: [
      /* @__PURE__ */ jsx(Box, { sx: chartWrapSx, children: /* @__PURE__ */ jsx(Suspense, { fallback: /* @__PURE__ */ jsx(Box, { sx: chartFallbackSx(chartHeight) }), children: /* @__PURE__ */ jsx(
        ReactApexChart,
        {
          type: "radialBar",
          series: chartSeries,
          options: chartOptions,
          width: "100%",
          height: chartHeight
        }
      ) }) }),
      /* @__PURE__ */ jsx(Divider, { sx: legendDividerSx }),
      /* @__PURE__ */ jsx(Box, { sx: legendRowSx, children: series.map((item, i) => /* @__PURE__ */ jsxs(Box, { sx: legendItemSx, children: [
        /* @__PURE__ */ jsx(Box, { sx: legendDotSx(resolvedColors[i] ?? theme.palette.primary.main) }),
        /* @__PURE__ */ jsx(Typography, { variant: "subtitle2", children: item.label }),
        /* @__PURE__ */ jsxs(Typography, { variant: "caption", sx: legendValueSx, children: [
          item.value,
          "%"
        ] })
      ] }, item.label)) })
    ] })
  ] });
}

// src/components/chart/chart-card-base/chart-card-base.tsx
import React from "react";
import Paper from "@mui/material/Paper";
import Box2 from "@mui/material/Box";
import Typography2 from "@mui/material/Typography";
import Skeleton from "@mui/material/Skeleton";

// src/components/chart/chart-card-base/chart-card-base.styles.ts
var chartCardBaseRootSx = {
  display: "flex",
  flexDirection: "column",
  p: 3
};
var chartCardBaseHeaderRowSx = {
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "space-between",
  gap: 2,
  mb: 3
};
var chartCardBaseHeaderTextSx = {
  minWidth: 0
};
var chartCardBaseBodySx = {
  flex: "1 1 auto",
  minHeight: 0
};
var chartCardBaseLoadingSx = {
  width: 1,
  height: 1,
  minHeight: 240,
  borderRadius: 1
};
var chartCardBaseFooterSx = (theme) => ({
  mt: 3,
  pt: 3,
  borderTop: `1px solid ${theme.vars.palette.divider}`
});
var CHART_CARD_CHART_HEIGHT = 300;
var chartCardChartSx = {
  height: CHART_CARD_CHART_HEIGHT
};

// src/components/chart/chart-card-base/chart-card-base.tsx
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
var ChartCardBase = React.forwardRef(
  function ChartCardBase2({ sx, title, subheader, action, chart, footer, loading = false, ...other }, ref) {
    return /* @__PURE__ */ jsxs2(
      Paper,
      {
        ref,
        variant: "outlined",
        elevation: 0,
        "aria-busy": loading || void 0,
        sx: [chartCardBaseRootSx, ...Array.isArray(sx) ? sx : [sx]],
        ...other,
        children: [
          /* @__PURE__ */ jsxs2(Box2, { sx: chartCardBaseHeaderRowSx, children: [
            /* @__PURE__ */ jsxs2(Box2, { sx: chartCardBaseHeaderTextSx, children: [
              /* @__PURE__ */ jsx2(Typography2, { variant: "subtitle1", noWrap: true, children: title }),
              subheader && /* @__PURE__ */ jsx2(Typography2, { variant: "body2", color: "text.secondary", noWrap: true, children: subheader })
            ] }),
            action
          ] }),
          /* @__PURE__ */ jsx2(Box2, { sx: chartCardBaseBodySx, "aria-live": loading ? "polite" : void 0, children: loading ? /* @__PURE__ */ jsx2(Skeleton, { variant: "rounded", sx: chartCardBaseLoadingSx }) : chart }),
          footer && /* @__PURE__ */ jsx2(Box2, { sx: chartCardBaseFooterSx, children: footer })
        ]
      }
    );
  }
);
ChartCardBase.displayName = "ChartCardBase";

// src/components/chart/chart-card-base/chart-card-base.utils.ts
var CURRENCY_CODE = /^[A-Z]{3}$/;
function formatChartValue(value, locale, currency) {
  if (currency && CURRENCY_CODE.test(currency)) {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      maximumFractionDigits: 0
    }).format(value);
  }
  const number = new Intl.NumberFormat(locale, {
    maximumFractionDigits: currency ? 0 : 2
  }).format(value);
  return currency ? `${currency}${number}` : number;
}
var CHART_CARD_LEGEND = {
  show: true,
  position: "bottom",
  horizontalAlign: "center"
};
function axisTitle(label) {
  return label ? { text: label } : void 0;
}

// src/components/chart/chart-card-base/chart/chart.tsx
import { lazy as lazy2, Suspense as Suspense2 } from "react";
import Box4 from "@mui/material/Box";

// src/components/chart/chart-card-base/chart/classes.ts
var chartClasses = {
  root: "chart__root",
  loading: "chart__loading",
  legends: {
    root: "chart__legends__root",
    item: {
      wrapper: "chart__legends__item__wrapper",
      root: "chart__legends__item__root",
      dot: "chart__legends__item__dot",
      icon: "chart__legends__item__icon",
      label: "chart__legends__item__label",
      value: "chart__legends__item__value"
    }
  }
};

// src/components/chart/chart-card-base/chart/chart.styles.ts
var chartRootSx = (theme) => ({
  width: "100%",
  flexShrink: 0,
  position: "relative",
  borderRadius: Number(theme.shape.borderRadius) * 1.5
});

// src/components/chart/chart-card-base/chart/chart-loading/chart-loading.tsx
import Box3 from "@mui/material/Box";
import Skeleton2 from "@mui/material/Skeleton";

// src/components/chart/chart-card-base/chart/chart-loading/chart-loading.styles.ts
var chartLoadingRootSx = {
  position: "absolute",
  inset: 0,
  zIndex: 1,
  padding: "inherit",
  overflow: "hidden",
  borderRadius: "inherit"
};
var chartLoadingSkeletonSx = (isRing) => ({
  width: "100%",
  height: "100%",
  borderRadius: isRing ? "50%" : "inherit"
});

// src/components/chart/chart-card-base/chart/chart-loading/chart-loading.tsx
import { jsx as jsx3 } from "react/jsx-runtime";
var RING_CHARTS = /* @__PURE__ */ new Set(["donut", "pie", "polarArea", "radialBar"]);
function ChartLoading({ type, className, sx, ...other }) {
  return /* @__PURE__ */ jsx3(
    Box3,
    {
      ...other,
      className: [chartClasses.loading, className].filter(Boolean).join(" "),
      sx: [chartLoadingRootSx, ...Array.isArray(sx) ? sx : [sx]],
      children: /* @__PURE__ */ jsx3(Skeleton2, { variant: "circular", sx: chartLoadingSkeletonSx(RING_CHARTS.has(type)) })
    }
  );
}
ChartLoading.displayName = "ChartLoading";

// src/components/chart/chart-card-base/chart/chart.tsx
import { jsx as jsx4 } from "react/jsx-runtime";
var LazyChart = lazy2(() => import("react-apexcharts"));
function Chart({
  type,
  series,
  options = {},
  slotProps,
  className,
  sx,
  ...other
}) {
  const rootClass = [chartClasses.root, className].filter(Boolean).join(" ");
  const loading = /* @__PURE__ */ jsx4(ChartLoading, { type, sx: slotProps?.loading });
  return /* @__PURE__ */ jsx4(
    Box4,
    {
      dir: "ltr",
      className: rootClass,
      sx: [chartRootSx, ...Array.isArray(sx) ? sx : [sx]],
      ...other,
      children: /* @__PURE__ */ jsx4(Suspense2, { fallback: loading, children: /* @__PURE__ */ jsx4(LazyChart, { width: "100%", height: "100%", type, series, options }) })
    }
  );
}
Chart.displayName = "Chart";

// src/components/chart/chart-card-base/chart/use-chart.ts
import { useTheme as useTheme2 } from "@mui/material/styles";

// src/utils/theme/theme-utils/theme-utils.ts
function channelAlpha(channel, alpha) {
  return `rgba(${channel} / ${alpha})`;
}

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

// src/components/chart/chart-card-base/chart/use-chart.utils.ts
function isPlainObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value) && Object.getPrototypeOf(value) === Object.prototype;
}
function deepMergeOptions(base, overrides) {
  const result = { ...base };
  for (const key of Object.keys(overrides)) {
    const baseValue = result[key];
    const overrideValue = overrides[key];
    result[key] = isPlainObject(baseValue) && isPlainObject(overrideValue) ? deepMergeOptions(baseValue, overrideValue) : overrideValue;
  }
  return result;
}

// src/components/chart/chart-card-base/chart/use-chart.ts
function useChart(overrides) {
  const theme = useTheme2();
  return deepMergeOptions(
    chartDefaults(theme),
    { ...overrides }
  );
}
var paletteOf = (theme) => theme.vars.palette;
var frame = (theme) => ({
  animations: {
    dynamicAnimation: { speed: 280, enabled: true },
    animateGradually: { delay: 60, enabled: true },
    speed: 280,
    enabled: true
  },
  toolbar: { show: false },
  zoom: { enabled: false },
  parentHeightOffset: 0,
  foreColor: paletteOf(theme).text.disabled,
  fontFamily: primaryFontStack
});
var seriesColours = ({ palette }) => [
  ...["primary", "info", "warning", "error", "success"].map((key) => palette[key].main),
  ...["info", "warning", "error", "success"].map((key) => palette[key].dark)
];
var centreLabels = (theme) => {
  const { text } = paletteOf(theme);
  const { h5, body2, fontWeightMedium } = theme.typography;
  return {
    total: {
      show: true,
      label: "Total",
      fontWeight: fontWeightMedium,
      fontSize: body2.fontSize,
      color: text.secondary
    },
    value: {
      fontWeight: h5.fontWeight,
      fontSize: h5.fontSize,
      color: text.primary,
      offsetY: 4
    }
  };
};
var plots = (theme) => {
  const { divider, grey } = paletteOf(theme);
  const greyChannel = grey["500Channel"];
  return {
    heatmap: { distributed: true },
    polarArea: { spokes: { connectorColors: divider }, rings: { strokeColor: divider } },
    radar: {
      polygons: {
        fill: { colors: ["transparent"] },
        connectorColors: divider,
        strokeColors: divider
      }
    },
    radialBar: {
      dataLabels: centreLabels(theme),
      track: { background: channelAlpha(greyChannel, 0.16), strokeWidth: "80%", margin: 2 },
      hollow: { margin: 0, size: "68%" }
    },
    pie: { donut: { labels: { ...centreLabels(theme), show: true } } },
    bar: { borderRadiusApplication: "end", borderRadius: 4, columnWidth: "60%" }
  };
};
var legendOptions = (theme) => ({
  labels: { colors: paletteOf(theme).text.primary },
  markers: { shape: "circle" },
  itemMargin: { vertical: 4, horizontal: 8 },
  fontWeight: theme.typography.fontWeightMedium,
  fontSize: theme.typography.body2.fontSize,
  horizontalAlign: "left",
  position: "bottom",
  show: false
});
var chartDefaults = (theme) => {
  const { divider, background } = paletteOf(theme);
  const { sm, md } = theme.breakpoints.values;
  const lighten = { filter: { type: "lighten" } };
  return {
    responsive: [
      { breakpoint: md, options: { plotOptions: { bar: { columnWidth: "66%" } } } },
      {
        breakpoint: sm,
        options: { plotOptions: { bar: { borderRadius: 3, columnWidth: "72%" } } }
      }
    ],
    legend: legendOptions(theme),
    // 'false' turns off ApexCharts' built-in tooltip themes, so `./styles.css` is the only styling.
    tooltip: { x: { show: true }, fillSeriesColor: false, theme: "false" },
    markers: { strokeColors: background.paper, size: 0 },
    yaxis: { tickAmount: 5 },
    xaxis: { axisTicks: { show: false }, axisBorder: { show: false } },
    grid: {
      xaxis: { lines: { show: false } },
      padding: { bottom: 0, right: 0, top: 0 },
      strokeDashArray: 3,
      borderColor: divider
    },
    states: { active: lighten, hover: lighten },
    fill: {
      gradient: {
        stops: [0, 100],
        opacityTo: 0,
        opacityFrom: 0.28,
        shadeIntensity: 0,
        type: "vertical"
      },
      opacity: 1
    },
    stroke: { width: 2.5, lineCap: "round", curve: "smooth" },
    dataLabels: { enabled: false },
    plotOptions: plots(theme),
    colors: seriesColours(theme),
    chart: frame(theme)
  };
};

// src/components/chart/chart-card-base/chart/chart-legends/chart-legends.tsx
import Box5 from "@mui/material/Box";

// src/utils/theme/to-sx-array/to-sx-array.ts
function toSxArray(sx) {
  if (Array.isArray(sx)) return sx;
  return sx ? [sx] : [];
}

// src/components/chart/chart-card-base/chart/chart-legends/chart-legends.styles.ts
var ICON_COLOUR = "var(--icon-color)";
var legendsListSx = (theme) => ({
  display: "flex",
  flexWrap: "wrap",
  gap: theme.spacing(1.5, 2.5)
});
var legendItemWrapperSx = { display: "inline-flex", flexDirection: "column" };
var legendItemColorVarSx = (color) => ({ "--icon-color": color });
var legendItemRowSx = (theme) => ({
  display: "inline-flex",
  alignItems: "center",
  columnGap: theme.spacing(1),
  fontSize: theme.typography.body2.fontSize,
  fontWeight: theme.typography.fontWeightMedium
});
var legendItemIconSx = {
  display: "inline-flex",
  color: ICON_COLOUR,
  "& > :not(style)": { width: 18, height: 18 }
};
var legendItemDotSx = {
  flexShrink: 0,
  width: 10,
  height: 10,
  borderRadius: "50%",
  backgroundColor: ICON_COLOUR
};
var legendItemLabelSx = { flexShrink: 0 };
var legendItemValueSx = (theme) => ({
  ...theme.typography.subtitle1,
  marginTop: theme.spacing(0.5)
});

// src/components/chart/chart-card-base/chart/chart-legends/chart-legends.tsx
import { Fragment, jsx as jsx5, jsxs as jsxs3 } from "react/jsx-runtime";
function ChartLegends({
  sx,
  className,
  slotProps,
  labels = [],
  colors = [],
  values = [],
  sublabels = [],
  icons = [],
  ...other
}) {
  const { item } = chartClasses.legends;
  const slotSx = (base, slot) => [base, ...toSxArray(slotProps?.[slot])];
  const hasIcons = icons.length > 0;
  return /* @__PURE__ */ jsx5(
    Box5,
    {
      component: "ul",
      className: [chartClasses.legends.root, className].filter(Boolean).join(" "),
      sx: [legendsListSx, ...toSxArray(sx)],
      ...other,
      children: labels.map((label, index) => /* @__PURE__ */ jsxs3(
        Box5,
        {
          component: "li",
          className: item.wrapper,
          sx: [
            legendItemWrapperSx,
            legendItemColorVarSx(colors[index]),
            ...toSxArray(slotProps?.wrapper)
          ],
          children: [
            /* @__PURE__ */ jsxs3(Box5, { className: item.root, sx: slotSx(legendItemRowSx, "root"), children: [
              /* @__PURE__ */ jsx5(
                Box5,
                {
                  component: "span",
                  className: hasIcons ? item.icon : item.dot,
                  sx: hasIcons ? slotSx(legendItemIconSx, "icon") : slotSx(legendItemDotSx, "dot"),
                  children: hasIcons ? icons[index] : null
                }
              ),
              /* @__PURE__ */ jsxs3(Box5, { component: "span", className: item.label, sx: slotSx(legendItemLabelSx, "label"), children: [
                label,
                sublabels.length > 0 && /* @__PURE__ */ jsxs3(Fragment, { children: [
                  " ",
                  `(${sublabels[index]})`
                ] })
              ] })
            ] }),
            values.length > 0 && /* @__PURE__ */ jsx5(Box5, { component: "span", className: item.value, sx: slotSx(legendItemValueSx, "value"), children: values[index] })
          ]
        },
        label
      ))
    }
  );
}
ChartLegends.displayName = "ChartLegends";

// src/components/chart/area-line-chart-card/area-line-chart-card.tsx
import React2, { useState } from "react";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import { jsx as jsx6 } from "react/jsx-runtime";
var AreaLineChartCard = React2.forwardRef(
  function AreaLineChartCard2({ series, categories, yearOptions, defaultYear, onYearChange, yearLabel = "Year", ...other }, ref) {
    const [year, setYear] = useState(defaultYear ?? yearOptions?.[0]);
    const selectChange = (event) => {
      const picked = Number(event.target.value);
      setYear(picked);
      onYearChange?.(picked);
    };
    const options = useChart({
      xaxis: { categories },
      stroke: { curve: "smooth", width: 2 },
      fill: { type: "gradient", gradient: { opacityFrom: 0.48, opacityTo: 0.04, stops: [0, 100] } },
      legend: { show: series.length > 1 }
    });
    return /* @__PURE__ */ jsx6(
      ChartCardBase,
      {
        ref,
        action: yearOptions?.length ? /* @__PURE__ */ jsx6(
          Select,
          {
            size: "small",
            value: year ?? "",
            onChange: selectChange,
            inputProps: { "aria-label": yearLabel },
            SelectDisplayProps: { "aria-label": yearLabel },
            children: yearOptions.map((option) => /* @__PURE__ */ jsx6(MenuItem, { value: option, children: option }, option))
          }
        ) : void 0,
        chart: /* @__PURE__ */ jsx6(Chart, { type: "area", series, options, sx: chartCardChartSx }),
        ...other
      }
    );
  }
);
AreaLineChartCard.displayName = "AreaLineChartCard";

// src/components/chart/budget-vs-actual-card/budget-vs-actual-card.tsx
import React3 from "react";
import Chip from "@mui/material/Chip";
import { useTheme as useTheme3 } from "@mui/material/styles";

// src/components/chart/budget-vs-actual-card/budget-vs-actual-card.utils.ts
function cumulativeValues(values) {
  let sum = 0;
  return values.map((value) => sum += value);
}
function periodValues(points, cumulative) {
  const amounts = points.map((point) => point.value);
  return cumulative ? cumulativeValues(amounts) : amounts;
}

// src/components/chart/budget-vs-actual-card/budget-vs-actual-card.tsx
import { jsx as jsx7 } from "react/jsx-runtime";
var SERIES_LABELS = { planned: "Planned", actual: "Actual" };
var MODE_LABELS = { cumulative: "Cumulative", delta: "Delta" };
var BudgetVsActualCard = React3.forwardRef(
  function BudgetVsActualCard2({
    plannedSeries,
    actualSeries,
    xAxisLabel,
    currency,
    cumulativeMode = false,
    seriesLabels = SERIES_LABELS,
    modeLabels = MODE_LABELS,
    locale = "en-AU",
    ...other
  }, ref) {
    const theme = useTheme3();
    const formatAmount = (value) => formatChartValue(value, locale, currency);
    const options = useChart({
      colors: [theme.palette.grey[400], theme.palette.primary.main],
      chart: { stacked: false },
      stroke: { show: true, width: 2, colors: ["transparent"] },
      xaxis: {
        categories: plannedSeries.map((point) => point.label),
        title: axisTitle(xAxisLabel)
      },
      yaxis: { labels: { formatter: formatAmount } },
      tooltip: { y: { formatter: formatAmount } },
      legend: CHART_CARD_LEGEND
    });
    return /* @__PURE__ */ jsx7(
      ChartCardBase,
      {
        ref,
        action: /* @__PURE__ */ jsx7(
          Chip,
          {
            size: "small",
            variant: "outlined",
            label: cumulativeMode ? modeLabels.cumulative : modeLabels.delta
          }
        ),
        chart: /* @__PURE__ */ jsx7(
          Chart,
          {
            type: "bar",
            series: [
              { name: seriesLabels.planned, data: periodValues(plannedSeries, cumulativeMode) },
              { name: seriesLabels.actual, data: periodValues(actualSeries, cumulativeMode) }
            ],
            options,
            sx: chartCardChartSx
          }
        ),
        ...other
      }
    );
  }
);
BudgetVsActualCard.displayName = "BudgetVsActualCard";

// src/components/chart/donut-chart-card/donut-chart-card.tsx
import React4 from "react";
import { useTheme as useTheme4 } from "@mui/material/styles";

// src/components/chart/donut-chart-card/donut-chart-card.styles.ts
var donutCompactLegendListSx = {
  m: 0,
  p: 0,
  rowGap: 1
};
var donutCompactLegendWrapperSx = {
  flexDirection: "row",
  alignItems: "center",
  gap: 1
};
var donutCompactLegendRowSx = {
  gap: "6px"
};
var donutCompactLegendValueSx = (theme) => ({
  ...theme.typography.subtitle2,
  marginTop: 0
});

// src/components/chart/donut-chart-card/donut-chart-card.utils.ts
function donutSegments(series, labels) {
  const count = Math.min(series.length, labels.length);
  return Array.from({ length: count }, (_, index) => ({
    label: labels[index],
    value: series[index]
  }));
}
function donutTotal(segments, total) {
  return total ?? segments.reduce((sum, segment) => sum + segment.value, 0);
}

// src/components/chart/donut-chart-card/donut-chart-card.tsx
import { jsx as jsx8 } from "react/jsx-runtime";
var DonutChartCard = React4.forwardRef(
  function DonutChartCard2({
    series,
    labels,
    total,
    totalLabel = "Total",
    locale = "en-AU",
    compactLegend = false,
    ...other
  }, ref) {
    const theme = useTheme4();
    const segments = donutSegments(series, labels);
    const centreTotal = donutTotal(segments, total);
    const options = useChart({
      labels: segments.map((segment) => segment.label),
      stroke: { show: false },
      dataLabels: { enabled: false },
      tooltip: { y: { formatter: (value) => formatChartValue(value, locale) } },
      plotOptions: {
        pie: {
          donut: {
            size: "60%",
            // Real colours, not the theme's CSS variables: ApexCharts writes these into SVG attributes.
            labels: {
              value: { color: theme.palette.text.primary },
              total: {
                color: theme.palette.text.secondary,
                show: true,
                showAlways: true,
                label: totalLabel,
                formatter: () => formatChartValue(centreTotal, locale)
              }
            }
          }
        }
      }
    });
    return /* @__PURE__ */ jsx8(
      ChartCardBase,
      {
        ref,
        chart: /* @__PURE__ */ jsx8(
          Chart,
          {
            type: "donut",
            series: segments.map((segment) => segment.value),
            options,
            sx: chartCardChartSx
          }
        ),
        footer: /* @__PURE__ */ jsx8(
          ChartLegends,
          {
            labels: segments.map((segment) => segment.label),
            colors: options.colors,
            values: segments.map((segment) => formatChartValue(segment.value, locale)),
            sx: compactLegend ? donutCompactLegendListSx : void 0,
            slotProps: compactLegend ? {
              wrapper: donutCompactLegendWrapperSx,
              root: donutCompactLegendRowSx,
              value: donutCompactLegendValueSx
            } : void 0
          }
        ),
        ...other
      }
    );
  }
);
DonutChartCard.displayName = "DonutChartCard";

// src/components/chart/grouped-bar-chart-card/grouped-bar-chart-card.tsx
import React5 from "react";
import { jsx as jsx9 } from "react/jsx-runtime";
var GroupedBarChartCard = React5.forwardRef(
  function GroupedBarChartCard2({ series, categories, stacked = false, ...other }, ref) {
    const options = useChart({
      chart: { stacked },
      plotOptions: { bar: { horizontal: false } },
      stroke: { show: true, width: 2, colors: ["transparent"] },
      xaxis: { categories },
      legend: CHART_CARD_LEGEND
    });
    return /* @__PURE__ */ jsx9(
      ChartCardBase,
      {
        ref,
        chart: /* @__PURE__ */ jsx9(Chart, { type: "bar", series, options, sx: chartCardChartSx }),
        ...other
      }
    );
  }
);
GroupedBarChartCard.displayName = "GroupedBarChartCard";

// src/components/chart/horizontal-bar-chart-card/horizontal-bar-chart-card.tsx
import React6 from "react";

// src/components/chart/horizontal-bar-chart-card/horizontal-bar-chart-card.utils.ts
function barScaleMax(items, max) {
  return max ?? Math.max(0, ...items.map((item) => item.value));
}

// src/components/chart/horizontal-bar-chart-card/horizontal-bar-chart-card.tsx
import { jsx as jsx10 } from "react/jsx-runtime";
var HorizontalBarChartCard = React6.forwardRef(
  function HorizontalBarChartCard2({ title, items, max, locale = "en-AU", ...other }, ref) {
    const options = useChart({
      plotOptions: { bar: { horizontal: true, barHeight: "48%" } },
      xaxis: {
        categories: items.map((item) => item.label),
        min: 0,
        max: barScaleMax(items, max)
      },
      tooltip: { y: { formatter: (value) => formatChartValue(value, locale) } }
    });
    return /* @__PURE__ */ jsx10(
      ChartCardBase,
      {
        ref,
        title,
        chart: /* @__PURE__ */ jsx10(
          Chart,
          {
            type: "bar",
            series: [{ name: title, data: items.map((item) => item.value) }],
            options,
            sx: chartCardChartSx
          }
        ),
        ...other
      }
    );
  }
);
HorizontalBarChartCard.displayName = "HorizontalBarChartCard";

// src/components/chart/projection-card/projection-card.tsx
import React7 from "react";
import { useTheme as useTheme5 } from "@mui/material/styles";

// src/components/chart/projection-card/projection-card.utils.ts
function breakEvenIndex(actual, projected) {
  const count = Math.min(actual.length, projected.length);
  for (let index = 1; index < count; index += 1) {
    if (projected[index - 1] < actual[index - 1] && projected[index] >= actual[index])
      return index;
  }
  return null;
}
function projectionCategories(actual, projected) {
  return (projected.length > actual.length ? projected : actual).map((point) => point.label);
}

// src/components/chart/projection-card/projection-card.tsx
import { jsx as jsx11 } from "react/jsx-runtime";
var SERIES_LABELS2 = { actual: "Actual cost", projected: "Projected return" };
var ProjectionCard = React7.forwardRef(
  function ProjectionCard2({
    actualSeries,
    projectedSeries,
    xAxisLabel,
    currency,
    breakEvenAnnotation = true,
    breakEvenLabel = "Break even",
    seriesLabels = SERIES_LABELS2,
    locale = "en-AU",
    ...other
  }, ref) {
    const theme = useTheme5();
    const actual = actualSeries.map((point) => point.value);
    const projected = projectedSeries.map((point) => point.value);
    const categories = projectionCategories(actualSeries, projectedSeries);
    const crossing = breakEvenAnnotation ? breakEvenIndex(actual, projected) : null;
    const formatAmount = (value) => formatChartValue(value, locale, currency);
    const options = useChart({
      colors: [theme.palette.primary.main, theme.palette.secondary.main],
      stroke: { width: 3, curve: "smooth", dashArray: [0, 6] },
      xaxis: { categories, title: axisTitle(xAxisLabel) },
      yaxis: { labels: { formatter: formatAmount } },
      tooltip: { y: { formatter: formatAmount } },
      annotations: {
        xaxis: crossing === null ? [] : [
          {
            x: categories[crossing],
            borderColor: theme.palette.text.secondary,
            strokeDashArray: 4,
            label: {
              text: breakEvenLabel,
              borderColor: theme.palette.text.secondary,
              style: {
                color: theme.palette.background.paper,
                background: theme.palette.text.secondary
              }
            }
          }
        ]
      },
      legend: CHART_CARD_LEGEND
    });
    return /* @__PURE__ */ jsx11(
      ChartCardBase,
      {
        ref,
        chart: /* @__PURE__ */ jsx11(
          Chart,
          {
            type: "line",
            series: [
              { name: seriesLabels.actual, data: actual },
              { name: seriesLabels.projected, data: projected }
            ],
            options,
            sx: chartCardChartSx
          }
        ),
        ...other
      }
    );
  }
);
ProjectionCard.displayName = "ProjectionCard";

// src/components/chart/radar-chart-card/radar-chart-card.tsx
import React8 from "react";

// src/components/chart/radar-chart-card/radar-chart-card.utils.ts
var RADAR_LABEL_ROOM = 70;
var RADAR_LABEL_LINE_LENGTH = 12;
function radarSize(chartHeight) {
  return Math.max(0, chartHeight / 2 - RADAR_LABEL_ROOM);
}
function wrapRadarLabel(label) {
  const lines = [];
  let line = "";
  for (const word of label.split(" ")) {
    if (line && `${line} ${word}`.length > RADAR_LABEL_LINE_LENGTH) {
      lines.push(line);
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  }
  lines.push(line);
  return lines;
}
function radarCategories(categories) {
  const bottom = categories.length % 2 === 0 ? categories.length / 2 : -1;
  return categories.map(
    (label, index) => index === 0 || index === bottom ? [label] : wrapRadarLabel(label)
  );
}

// src/components/chart/radar-chart-card/radar-chart-card.tsx
import { jsx as jsx12 } from "react/jsx-runtime";
var FILL_OPACITY = 0.48;
var RadarChartCard = React8.forwardRef(
  function RadarChartCard2({ series, categories, ...other }, ref) {
    const options = useChart({
      // `trim` also turns off the room ApexCharts keeps right of a category axis for its last label, which would push
      // the radar off centre.
      xaxis: { categories: radarCategories(categories), labels: { trim: true } },
      plotOptions: { radar: { size: radarSize(CHART_CARD_CHART_HEIGHT) } },
      // A wrapped label reaches the tooltip as its lines: join them back into one.
      tooltip: { x: { formatter: (value) => [value].flat().join(" ") } },
      fill: { opacity: FILL_OPACITY },
      stroke: { width: 2 },
      markers: { size: 0 },
      legend: CHART_CARD_LEGEND
    });
    return /* @__PURE__ */ jsx12(
      ChartCardBase,
      {
        ref,
        chart: /* @__PURE__ */ jsx12(Chart, { type: "radar", series, options, sx: chartCardChartSx }),
        ...other
      }
    );
  }
);
RadarChartCard.displayName = "RadarChartCard";

// src/components/chart/sparkline-bar/sparkline-bar-chart.tsx
import { lazy as lazy3, Suspense as Suspense3, useMemo as useMemo2 } from "react";
import Box6 from "@mui/material/Box";
import { useTheme as useTheme6 } from "@mui/material/styles";

// src/components/chart/sparkline-bar/sparkline-bar-chart.styles.ts
var sparklineRootSx = (width, height) => ({
  width,
  height,
  overflow: "hidden"
});
var sparklineFallbackSx = (width, height) => ({
  width,
  height
});

// src/components/chart/sparkline-bar/sparkline-bar-chart.tsx
import { jsx as jsx13 } from "react/jsx-runtime";
var ReactApexChart2 = lazy3(() => import("react-apexcharts"));
function SparklineBarChart({
  data,
  type = "bar",
  color = "primary",
  width = 84,
  height = 56,
  sx
}) {
  const theme = useTheme6();
  const resolvedColor = theme.palette[color].main;
  const chartOptions = useMemo2(
    () => ({
      chart: {
        type,
        sparkline: { enabled: true },
        background: "transparent",
        animations: { enabled: false },
        toolbar: { show: false }
      },
      colors: [resolvedColor],
      fill: {
        type: type === "area" ? "gradient" : "solid",
        gradient: type === "area" ? {
          shadeIntensity: 1,
          opacityFrom: 0.56,
          opacityTo: 0.01,
          stops: [0, 100]
        } : void 0
      },
      stroke: {
        width: type === "bar" ? 0 : 2,
        curve: "smooth"
      },
      plotOptions: {
        bar: {
          columnWidth: "68%",
          borderRadius: 1
        }
      },
      tooltip: { enabled: false },
      xaxis: { labels: { show: false }, axisBorder: { show: false }, axisTicks: { show: false } },
      yaxis: { labels: { show: false } },
      grid: { show: false, padding: { top: 0, right: 0, bottom: 0, left: 0 } },
      legend: { show: false }
    }),
    [type, resolvedColor]
  );
  const chartSeries = useMemo2(() => type === "bar" ? [{ data }] : [{ data }], [type, data]);
  return /* @__PURE__ */ jsx13(Box6, { sx: [sparklineRootSx(width, height), ...Array.isArray(sx) ? sx : [sx]], children: /* @__PURE__ */ jsx13(Suspense3, { fallback: /* @__PURE__ */ jsx13(Box6, { sx: sparklineFallbackSx(width, height) }), children: /* @__PURE__ */ jsx13(
    ReactApexChart2,
    {
      type,
      series: chartSeries,
      options: chartOptions,
      width,
      height
    }
  ) }) });
}
export {
  AreaLineChartCard,
  BudgetVsActualCard,
  Chart,
  ChartCardBase,
  DonutChartCard,
  GroupedBarChartCard,
  HorizontalBarChartCard,
  ProjectionCard,
  RadarChartCard,
  RadialProgressCard,
  SparklineBarChart,
  useChart
};
//# sourceMappingURL=chart.js.map