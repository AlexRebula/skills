import * as React from 'react';
import React__default, { ReactNode, ComponentProps } from 'react';
import { SxProps, Theme } from '@mui/material/styles';
import { CardProps } from '@mui/material/Card';
import { PaperProps } from '@mui/material/Paper';
import { ApexOptions } from 'apexcharts';
import { Props } from 'react-apexcharts';

type StatCardColor = 'primary' | 'secondary' | 'info' | 'success' | 'warning' | 'error';

type RadialProgressItem = {
    /** Series segment label displayed in the chart and legend. */
    label: string;
    /** Percentage value (0–100) for this segment. */
    value: number;
    /** MUI palette key used to colour this segment and its legend dot. */
    color: StatCardColor;
};
type RadialProgressCardProps = Omit<CardProps, 'title' | 'children'> & {
    /**
     * Card title shown in the `CardHeader`.
     * Omit to suppress the header entirely.
     */
    title?: string;
    /**
     * Card subheader shown below `title`.
     * Ignored when `title` is not provided.
     */
    subheader?: string;
    /**
     * Number shown in the radial chart centre — typically an aggregate percentage.
     *
     * **Example:** `35` renders as `"35"` with the `totalLabel` below it.
     */
    total: number;
    /**
     * Short label shown below `total` in the chart centre.
     *
     * @default '%'
     */
    totalLabel?: string;
    /**
     * Chart height in pixels.
     *
     * @default 280
     */
    chartHeight?: number;
    /**
     * Array of series items — one radial segment per item.
     * Segments are rendered from outermost (first) to innermost (last).
     */
    series: RadialProgressItem[];
    sx?: SxProps<Theme>;
};

/**
 * `RadialProgressCard`
 *
 * A `Card` containing a multi-series radial-bar chart and a legend row.
 * Independently implemented using standard MUI theme tokens.
 *
 * **Usage:**
 * ```tsx
 * <RadialProgressCard
 *   title="Store Readiness"
 *   total={35}
 *   totalLabel="% Ready"
 *   series={[
 *     { label: 'Quality',    value: 90, color: 'success'  },
 *     { label: 'Components', value: 50, color: 'primary'  },
 *     { label: 'Theme',      value: 40, color: 'warning'  },
 *     { label: 'Docs',       value: 20, color: 'error'    },
 *   ]}
 * />
 * ```
 *
 * **Quality status (18 Sep 2026):** DoD 22/27 · Best practices 13/13
 */
declare function RadialProgressCard({ title, subheader, total, totalLabel, chartHeight, series, sx, ...other }: RadialProgressCardProps): React.JSX.Element;

interface ChartCardBaseProps extends Omit<PaperProps, 'title' | 'children'> {
    /** Card heading, shown in the header row. */
    title: string;
    /** Secondary line below the title, in `text.secondary`. */
    subheader?: string;
    /** Header control rendered right of the title (e.g. a year filter or menu icon). */
    action?: ReactNode;
    /** Chart body — any ReactNode. Typically a `Chart` built with `useChart`. */
    chart: ReactNode;
    /** Optional content below the chart body (e.g. a legend row or totals). */
    footer?: ReactNode;
    /** When true, renders a centred loading skeleton instead of `chart`. @default false */
    loading?: boolean;
}
/**
 * What a chart card built on `ChartCardBase` takes from it: everything but the slots the card fills itself. The
 * title, subheader, `loading`, `sx` and every other `Paper` prop reach the card's root.
 */
type ChartCardRootProps = Omit<ChartCardBaseProps, 'chart' | 'action' | 'footer'>;

/**
 * Shared outer shell for every chart card in this library: a `Paper` with a
 * title/subheader/action header row, a chart body slot, an optional footer,
 * and a loading skeleton state — see `docs/roadmap.md`'s "G2 (chart cards)"
 * phase, which names this component as the shell the other eight planned
 * chart cards are meant to share.
 *
 * `ChartCardBase` renders whatever `chart` it is given — it has no
 * ApexCharts knowledge of its own. Compose it with `Chart` + `useChart`
 * (this same folder's `./chart` engine) to render an actual chart inside
 * it; see this component's own Storybook stories for a worked example.
 *
 * **Quality status (18 Sep 2026):** DoD 17/19 · Best practices not re-audited
 */
declare const ChartCardBase: React__default.ForwardRefExoticComponent<Omit<ChartCardBaseProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

/**
 * Full ApexCharts options shape, re-exported so consumers of this package
 * don't need their own direct dependency on `apexcharts` just for the type.
 */
type ChartOptions = ApexOptions;
/**
 * Props for {@link Chart}.
 *
 * Extends the native `<div>` element props (the root wrapper) plus the
 * subset of `react-apexcharts`'s own props this component forwards as-is.
 */
type ChartProps = ComponentProps<'div'> & Pick<Props, 'type' | 'series' | 'options'> & {
    /** MUI sx prop — forwarded (array-safe) to the root wrapper. */
    sx?: SxProps<Theme>;
    slotProps?: {
        /** sx forwarded to the loading placeholder shown while the ApexCharts bundle loads. */
        loading?: SxProps<Theme>;
    };
};

/**
 * A theme-aware wrapper around `react-apexcharts` that shows {@link ChartLoading} until the bundle
 * arrives. Build its `options` with `useChart`. It always renders left to right, because ApexCharts'
 * own right-to-left support is unreliable.
 *
 * @example
 * ```tsx
 * const options = useChart({ xaxis: { categories: months } });
 * <Chart type="area" series={series} options={options} />
 * ```
 */
declare function Chart({ type, series, options, slotProps, className, sx, ...other }: ChartProps): React.JSX.Element;
declare namespace Chart {
    var displayName: string;
}

/**
 * Builds chart options from the library's theme-aware defaults, with `overrides` merged on top:
 * nested objects merge key by key, and arrays and primitives are replaced. Build every chart's
 * options here so a dashboard's charts stay consistent.
 *
 * @example
 * ```tsx
 * const options = useChart({ xaxis: { categories: months } });
 * <Chart type="area" series={series} options={options} />
 * ```
 */
declare function useChart(overrides?: ChartOptions): ChartOptions;

interface AreaLineSeriesItem {
    name: string;
    data: number[];
}
interface AreaLineChartCardProps extends ChartCardRootProps {
    /** Named data series, each drawn as a smooth line over a soft fill. */
    series: AreaLineSeriesItem[];
    /** X-axis category labels, e.g. month abbreviations or week numbers. */
    categories: string[];
    /** Available years for the header year filter. When omitted, no filter is shown. */
    yearOptions?: number[];
    /** Initially selected year. @default first item in yearOptions */
    defaultYear?: number;
    /** Called with the year picked in the filter; the card keeps the selection itself. */
    onYearChange?: (year: number) => void;
    /** Accessible name of the year filter. @default 'Year' */
    yearLabel?: string;
}

/**
 * AreaLineChartCard — one or more series as smooth lines over soft gradient fills in a chart card, with an optional
 * year filter in the header.
 *
 * With `yearOptions`, the header shows a year select that starts on `defaultYear` (or the first option), keeps the
 * picked year itself and reports it through `onYearChange`; the card does not filter `series` — the caller passes the
 * year's data. A legend shows above the chart when there is more than one series. Built on `ChartCardBase`: the title,
 * subheader, `loading` and other `Paper` props reach the card.
 *
 * @example
 * <AreaLineChartCard
 *   title="Visitors"
 *   categories={['Jan', 'Feb', 'Mar']}
 *   series={[{ name: 'Site', data: [10, 41, 35] }]}
 *   yearOptions={[2026, 2025]}
 *   onYearChange={setYear}
 * />
 *
 * **Quality status (29 Oct 2026):** DoD not audited · Best practices not re-audited
 */
declare const AreaLineChartCard: React__default.ForwardRefExoticComponent<Omit<AreaLineChartCardProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

interface BudgetDataPoint {
    label: string;
    value: number;
}
interface BudgetVsActualCardProps extends ChartCardRootProps {
    /** Static budget — the planned amount for each period, fixed at period start. */
    plannedSeries: BudgetDataPoint[];
    /** Actual spend — the amount spent in each period, recorded as it happens. */
    actualSeries: BudgetDataPoint[];
    /** X-axis title, e.g. 'Week' or 'Month'. */
    xAxisLabel?: string;
    /** ISO 4217 currency code, e.g. 'AUD', or a prefix symbol such as '€'. */
    currency?: string;
    /** When true renders cumulative totals; when false renders period deltas. @default false */
    cumulativeMode?: boolean;
    /** Series names, for the legend and tooltip. @default { planned: 'Planned', actual: 'Actual' } */
    seriesLabels?: {
        planned: string;
        actual: string;
    };
    /** The mode chip's words. @default { cumulative: 'Cumulative', delta: 'Delta' } */
    modeLabels?: {
        cumulative: string;
        delta: string;
    };
    /** Locale for the axis and tooltip values. @default 'en-AU' */
    locale?: string;
}

/**
 * BudgetVsActualCard — planned against actual spend per period, as grouped columns in a chart card: planned in a
 * muted grey, actual in the primary colour, with a legend below and a chip in the header naming the mode.
 *
 * Both series are amounts per period. By default each column is that period's amount (the delta); with
 * `cumulativeMode` each is the running total up to that period. The x-axis takes the planned series' labels; the
 * y-axis and tooltip show amounts with `currency`. Built on `ChartCardBase`: the title, subheader, `loading` and other
 * `Paper` props reach the card.
 *
 * @example
 * <BudgetVsActualCard
 *   title="Hosting"
 *   currency="AUD"
 *   plannedSeries={[{ label: 'Jul', value: 100 }, { label: 'Aug', value: 100 }]}
 *   actualSeries={[{ label: 'Jul', value: 80 }, { label: 'Aug', value: 120 }]}
 * />
 *
 * **Quality status (29 Oct 2026):** DoD not audited · Best practices not re-audited
 */
declare const BudgetVsActualCard: React__default.ForwardRefExoticComponent<Omit<BudgetVsActualCardProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

interface DonutChartCardProps extends ChartCardRootProps {
    /** Segment values, matched by index to `labels`. */
    series: number[];
    /** Segment labels, matched by index to `series`. */
    labels: string[];
    /** Total displayed in the chart centre. When omitted, renders the sum of series. */
    total?: number;
    /** The word above the total in the centre. @default 'Total' */
    totalLabel?: string;
    /** Locale for the total and the legend's values. @default 'en-AU' */
    locale?: string;
    /**
     * Puts each legend value on its label's line rather than under it, so the legend is shorter and wraps less: for a
     * card that has to match the height of other chart cards in a row. @default false
     */
    compactLegend?: boolean;
}

/**
 * DonutChartCard — a breakdown as a donut in a chart card: one segment per label, the total in the hole, and a
 * legend below listing each label with its value in the segment's colour.
 *
 * The total is the sum of `series` unless `total` is given. `series` and `labels` are paired by index; when their
 * lengths differ only the pairs are drawn. `compactLegend` puts each value beside its label rather than under it, for a
 * shorter legend. Built on `ChartCardBase`: the title, subheader, `loading` and other `Paper` props reach the card.
 *
 * @example
 * <DonutChartCard title="Time spent" series={[40, 30, 20, 10]} labels={['Building', 'Reviewing', 'Writing', 'Meetings']} />
 *
 * **Quality status (29 Oct 2026):** DoD not audited · Best practices not re-audited
 */
declare const DonutChartCard: React__default.ForwardRefExoticComponent<Omit<DonutChartCardProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

interface BarSeriesItem {
    name: string;
    data: number[];
}
interface GroupedBarChartCardProps extends ChartCardRootProps {
    /** Named data series, one bar per category each. */
    series: BarSeriesItem[];
    /** X-axis category labels. */
    categories: string[];
    /** When true renders bars stacked instead of grouped. @default false */
    stacked?: boolean;
}

/**
 * GroupedBarChartCard — several series as columns over shared categories in a chart card, side by side or, with
 * `stacked`, stacked; the series take the theme's chart colours in order, with a legend below.
 *
 * `stacked` only changes the chart's options, so toggling it redraws the same chart rather than mounting a new one.
 * Built on `ChartCardBase`: the title, subheader, `loading` and other `Paper` props reach the card.
 *
 * @example
 * <GroupedBarChartCard
 *   title="Commits"
 *   categories={['Aug', 'Sep', 'Oct']}
 *   series={[{ name: 'Library', data: [12, 18, 9] }, { name: 'Portfolio', data: [7, 4, 11] }]}
 * />
 *
 * **Quality status (29 Oct 2026):** DoD not audited · Best practices not re-audited
 */
declare const GroupedBarChartCard: React__default.ForwardRefExoticComponent<Omit<GroupedBarChartCardProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

interface HorizontalBarItem {
    label: string;
    value: number;
}
interface HorizontalBarChartCardProps extends ChartCardRootProps {
    /** Ranked items, one bar each, in the order given. */
    items: HorizontalBarItem[];
    /** Reference maximum for bar width calculation. Defaults to the max item value. */
    max?: number;
    /** Locale for the values in the tooltip. @default 'en-AU' */
    locale?: string;
}

/**
 * HorizontalBarChartCard — ranked items as horizontal bars in a chart card, one bar per item, labelled on the left.
 *
 * The bars run from zero to `max`, or to the largest value when `max` is omitted, so a value equal to `max` fills the
 * width. Built on `ChartCardBase`: the title, subheader, `loading` and other `Paper` props reach the card.
 *
 * @example
 * <HorizontalBarChartCard title="Skills" items={[{ label: 'React', value: 8 }, { label: 'Node', value: 5 }]} />
 *
 * **Quality status (29 Oct 2026):** DoD not audited · Best practices not re-audited
 */
declare const HorizontalBarChartCard: React__default.ForwardRefExoticComponent<Omit<HorizontalBarChartCardProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

interface ProjectionDataPoint {
    label: string;
    value: number;
}
interface ProjectionCardProps extends ChartCardRootProps {
    /** Actual cost series — grows as spend is recorded. */
    actualSeries: ProjectionDataPoint[];
    /** Projected return series — derived from the investment model. */
    projectedSeries: ProjectionDataPoint[];
    /** X-axis title, e.g. 'Month'. */
    xAxisLabel?: string;
    /** ISO 4217 currency code, e.g. 'AUD', or a prefix symbol such as '€'. */
    currency?: string;
    /** Renders a vertical annotation at the break-even crossing point. @default true */
    breakEvenAnnotation?: boolean;
    /** The break-even line's label. @default 'Break even' */
    breakEvenLabel?: string;
    /** Series names, for the legend and tooltip. @default { actual: 'Actual cost', projected: 'Projected return' } */
    seriesLabels?: {
        actual: string;
        projected: string;
    };
    /** Locale for the axis and tooltip values. @default 'en-AU' */
    locale?: string;
}

/**
 * ProjectionCard — actual cost against projected return as two lines in a chart card: actual solid in the primary
 * colour, projected dashed in the secondary, with a legend below.
 *
 * Where the projected return first reaches the actual cost from below, a dashed vertical line labelled "Break even"
 * marks the period; there is none when the lines never cross or `breakEvenAnnotation` is false. The x-axis takes the
 * longer series' labels; the y-axis and tooltip show amounts with `currency`. Built on `ChartCardBase`: the title,
 * subheader, `loading` and other `Paper` props reach the card.
 *
 * @example
 * <ProjectionCard
 *   title="Course"
 *   currency="AUD"
 *   actualSeries={[{ label: 'Jan', value: 300 }, { label: 'Feb', value: 350 }]}
 *   projectedSeries={[{ label: 'Jan', value: 0 }, { label: 'Feb', value: 400 }]}
 * />
 *
 * **Quality status (29 Oct 2026):** DoD not audited · Best practices not re-audited
 */
declare const ProjectionCard: React__default.ForwardRefExoticComponent<Omit<ProjectionCardProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

interface RadarSeriesItem {
    name: string;
    /** One value per category, in the same order. */
    data: number[];
}
interface RadarChartCardProps extends ChartCardRootProps {
    /** Named data series, each drawn as a polygon on the same grid. */
    series: RadarSeriesItem[];
    /** Axis labels: one polygon vertex each. */
    categories: string[];
}

/**
 * RadarChartCard — several series on one radar grid in a chart card: one vertex per category, each series a
 * semi-transparent polygon with a solid border, with a legend below.
 *
 * Built on `ChartCardBase`: the title, subheader, `loading` and other `Paper` props reach the card.
 *
 * @example
 * <RadarChartCard
 *   title="Strengths"
 *   categories={['Design', 'Code', 'Tests']}
 *   series={[{ name: 'This year', data: [80, 50, 30] }]}
 * />
 *
 * **Quality status (29 Oct 2026):** DoD not audited · Best practices not re-audited
 */
declare const RadarChartCard: React__default.ForwardRefExoticComponent<Omit<RadarChartCardProps, "ref"> & React__default.RefAttributes<HTMLDivElement>>;

type SparklineType = 'bar' | 'area' | 'line';
/** Embeddable mini chart passed as the `chart` slot to `StatCard` or `BalanceSummaryCard`. */
interface SparklineBarChartProps {
    data: number[];
    /** @default 'bar' */
    type?: SparklineType;
    /** MUI palette key for the chart colour. @default 'primary' */
    color?: 'primary' | 'secondary' | 'info' | 'success' | 'warning' | 'error';
    /** @default 84 */
    width?: number;
    /** @default 56 */
    height?: number;
    sx?: SxProps<Theme>;
}

/**
 * Embeddable mini sparkline chart for use in stat tiles and summary cards.
 *
 * Renders a minimal ApexCharts instance with axes, grid, legend, and tooltip
 * all hidden so the chart sits flush inside its parent without adding visual
 * noise. The fill/stroke colour is derived from `theme.palette[color].main`.
 *
 * Designed to slot into the `chart` prop of `StatCard` or `BalanceSummaryCard`.
 *
 * @example
 * ```tsx
 * <SparklineBarChart data={[5, 18, 12, 51, 68, 11, 9]} color="success" />
 * ```
 *
 * **Quality status (18 Sep 2026):** DoD 15/19 · Best practices not re-audited
 */
declare function SparklineBarChart({ data, type, color, width, height, sx, }: SparklineBarChartProps): React.JSX.Element;

export { AreaLineChartCard, type AreaLineChartCardProps, type AreaLineSeriesItem, type BarSeriesItem, type BudgetDataPoint, BudgetVsActualCard, type BudgetVsActualCardProps, Chart, ChartCardBase, type ChartCardBaseProps, type ChartCardRootProps, type ChartOptions, type ChartProps, DonutChartCard, type DonutChartCardProps, GroupedBarChartCard, type GroupedBarChartCardProps, HorizontalBarChartCard, type HorizontalBarChartCardProps, type HorizontalBarItem, ProjectionCard, type ProjectionCardProps, type ProjectionDataPoint, RadarChartCard, type RadarChartCardProps, type RadarSeriesItem, RadialProgressCard, type RadialProgressCardProps, type RadialProgressItem, SparklineBarChart, type SparklineBarChartProps, type SparklineType, useChart };
