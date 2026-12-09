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

declare const TIMELINE_DATE_MIN_YEAR = 1900;
declare const TIMELINE_DATE_MAX_YEAR = 2100;
declare const DEFAULT_TIMELINE_DATE_LABELS: TimelineDateLabels;
/** A label with its `{name}` placeholders filled in. */
declare function fillLabel(template: string, values: Record<string, string | number>): string;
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

export { DEFAULT_TIMELINE_DATE_LABELS, TIMELINE_DATE_MAX_YEAR, TIMELINE_DATE_MIN_YEAR, type TimelineDateLabels, type TimelineDatePoint, type TimelineDatePrecision, type TimelineDateRangeEnd, type TimelineDateValue, fillLabel, formatTimelineDate, isTimelineDate, parseTimelineDate, storeTimelineDate, timelineDateProblem };
