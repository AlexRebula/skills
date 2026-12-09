"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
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
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/timeline-date-index.ts
var timeline_date_index_exports = {};
__export(timeline_date_index_exports, {
  DEFAULT_TIMELINE_DATE_LABELS: () => DEFAULT_TIMELINE_DATE_LABELS,
  TIMELINE_DATE_MAX_YEAR: () => TIMELINE_DATE_MAX_YEAR,
  TIMELINE_DATE_MIN_YEAR: () => TIMELINE_DATE_MIN_YEAR,
  fillLabel: () => fillLabel,
  formatTimelineDate: () => formatTimelineDate,
  isTimelineDate: () => isTimelineDate,
  parseTimelineDate: () => parseTimelineDate,
  storeTimelineDate: () => storeTimelineDate,
  timelineDateProblem: () => timelineDateProblem
});
module.exports = __toCommonJS(timeline_date_index_exports);

// src/components/material/input/rhf-timeline-date/timeline-date.utils.ts
var TIMELINE_DATE_MIN_YEAR = 1900;
var TIMELINE_DATE_MAX_YEAR = 2100;
var DEFAULT_TIMELINE_DATE_LABELS = {
  year: "Year",
  about: "About a year",
  month: "Month",
  day: "Day",
  range: "Range",
  from: "From",
  to: "To",
  present: "Until now",
  startDate: "Start date",
  dueDate: "Due date",
  addStartDate: "Add start date",
  removeStartDate: "Remove start date",
  precision: "How exact the date is",
  rangePrecision: "How exact the ends are",
  shownAs: "Shown on the timeline as",
  backwards: "The range ends before it starts.",
  sameStartDue: "The start date must be before the due date. For one day, remove the start date.",
  unknownText: 'The saved text "{text}" is not a date form the timeline understands. Pick a date to replace it.',
  yearOutOfRange: "The year must be between {min} and {max}.",
  notRealDate: "{date} is not a real date: {month} {year} has {days} days.",
  notUnderstood: "{label} is not a date form the timeline understands."
};
function fillLabel(template, values) {
  return template.replace(
    /\{(\w+)\}/g,
    (match, name) => name in values ? String(values[name]) : match
  );
}
var MONTHS = [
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
var FULL_MONTHS = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december"
];
function monthNumber(word) {
  const lower = word.toLowerCase();
  if (lower === "sept") return 9;
  const short = MONTHS.findIndex((name) => name.toLowerCase() === lower);
  if (short >= 0) return short + 1;
  const full = FULL_MONTHS.indexOf(lower);
  return full >= 0 ? full + 1 : null;
}
var WORD = "[A-Za-z]{3,9}";
var NOW = /^(present|today)$/i;
var daysInMonth = (year, month) => new Date(Date.UTC(year, month, 0)).getUTCDate();
function parsePoint(text, allowAbout) {
  const year = (allowAbout ? /^(~?)(\d{4})$/ : /^()(\d{4})$/).exec(text);
  if (year) return { precision: year[1] ? "about" : "year", year: Number(year[2]) };
  const month = new RegExp(`^(${WORD}) (\\d{4})$`).exec(text);
  if (month) {
    const m = monthNumber(month[1]);
    return m === null ? null : { precision: "month", year: Number(month[2]), month: m };
  }
  const day = new RegExp(`^(\\d{1,2}) (${WORD}) (\\d{4})$`).exec(text);
  if (day) {
    const m = monthNumber(day[2]);
    return m === null ? null : { precision: "day", year: Number(day[3]), month: m, day: Number(day[1]) };
  }
  return null;
}
var asEnd = (point) => point && point.precision !== "about" ? point : null;
var STORED_POINT = /^(\d{4})(?:(~)|-(\d{2})(?:-(\d{2}))?)?$/;
function parseStoredPoint(text, allowAbout) {
  const match = STORED_POINT.exec(text);
  if (!match) return null;
  const [, year, tilde, month, day] = match;
  if (tilde && !allowAbout) return null;
  if (month === void 0) return { precision: tilde ? "about" : "year", year: Number(year) };
  const m = Number(month);
  if (m < 1 || m > 12) return null;
  if (day === void 0) return { precision: "month", year: Number(year), month: m };
  const d = Number(day);
  if (d < 1 || d > 31) return null;
  return { precision: "day", year: Number(year), month: m, day: d };
}
function parseStored(text) {
  if (!text.includes("/")) {
    const point = parseStoredPoint(text, true);
    return point ? { kind: "point", point } : null;
  }
  const parts = text.split("/");
  if (parts.length !== 2) return null;
  const [first, last] = parts;
  const from = asEnd(parseStoredPoint(first, false));
  if (!from) return null;
  if (last === "") return { kind: "range", from, to: "present" };
  const to = asEnd(parseStoredPoint(last, false));
  return to ? { kind: "range", from, to } : null;
}
function parseTimelineDate(value) {
  const text = value.trim();
  if (!text) return null;
  const stored = parseStored(text);
  if (stored) return stored;
  const years = /^(\d{4})(?:[–-]|\s[–-]\s)(\d{4}|present|today)$/i.exec(text);
  if (years) {
    const from = { precision: "year", year: Number(years[1]) };
    return {
      kind: "range",
      from,
      to: NOW.test(years[2]) ? "present" : { precision: "year", year: Number(years[2]) }
    };
  }
  if (text.includes(" to ")) {
    const parts = text.split(" to ");
    if (parts.length !== 2) return null;
    const [first, last] = parts;
    const to = NOW.test(last) ? "present" : asEnd(parsePoint(last, false));
    if (!to) return null;
    const monthOnly = new RegExp(`^${WORD}$`).exec(first);
    if (monthOnly) {
      const m = monthNumber(first);
      if (m === null || to === "present" || to.precision !== "month") return null;
      return { kind: "range", from: { precision: "month", year: to.year, month: m }, to };
    }
    const from = asEnd(parsePoint(first, false));
    return from ? { kind: "range", from, to } : null;
  }
  const point = parsePoint(text, true);
  return point ? { kind: "point", point } : null;
}
var monthName = (month, locale) => locale ? new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" }).format(
  new Date(Date.UTC(2e3, month - 1, 1))
) : MONTHS[month - 1];
var formatPoint = (point, locale) => {
  const month = monthName(point.month ?? 1, locale);
  switch (point.precision) {
    case "year":
      return String(point.year);
    case "about":
      return `~${point.year}`;
    case "month":
      return `${month} ${point.year}`;
    default:
      return `${point.day} ${month} ${point.year}`;
  }
};
function formatCompactRange(from, to, locale, present) {
  if (to === "present") {
    return from.precision === "year" ? `${from.year}\u2013${present}` : `${formatPoint(from, locale)} \u2013 ${present}`;
  }
  if (storePoint(from) === storePoint(to)) return formatPoint(from, locale);
  if (from.precision === "year" && to.precision === "year") return `${from.year}\u2013${to.year}`;
  const sameYear = from.year === to.year;
  const fromMonth = from.month !== void 0 && from.precision !== "about" ? from.month : void 0;
  if (sameYear && from.precision === "day" && to.precision === "day") {
    const first = monthName(from.month, locale);
    return from.month === to.month ? `${from.day}\u2013${to.day} ${first} ${to.year}` : `${from.day} ${first} \u2013 ${formatPoint(to, locale)}`;
  }
  if (sameYear && from.precision === "month" && to.precision === "month" && fromMonth) {
    return `${monthName(fromMonth, locale)} \u2013 ${formatPoint(to, locale)}`;
  }
  return `${formatPoint(from, locale)} \u2013 ${formatPoint(to, locale)}`;
}
function formatTimelineDate(value, {
  locale,
  to: toWord = "to",
  present = "present",
  compact = false
} = {}) {
  if (value.kind === "point") return formatPoint(value.point, locale);
  const { from, to } = value;
  if (compact) return formatCompactRange(from, to, locale, present);
  if (to === "present") {
    return from.precision === "year" ? `${from.year}\u2013${present}` : `${formatPoint(from, locale)} ${toWord} ${present}`;
  }
  if (from.precision === "year" && to.precision === "year") return `${from.year}\u2013${to.year}`;
  if (from.precision === "month" && to.precision === "month" && from.year === to.year) {
    return `${monthName(from.month, locale)} ${toWord} ${formatPoint(to, locale)}`;
  }
  return `${formatPoint(from, locale)} ${toWord} ${formatPoint(to, locale)}`;
}
var pad = (n) => String(n).padStart(2, "0");
var storePoint = (point) => {
  switch (point.precision) {
    case "year":
      return String(point.year);
    case "about":
      return `${point.year}~`;
    case "month":
      return `${point.year}-${pad(point.month ?? 1)}`;
    default:
      return `${point.year}-${pad(point.month ?? 1)}-${pad(point.day ?? 1)}`;
  }
};
function storeTimelineDate(value) {
  if (value.kind === "point") return storePoint(value.point);
  return `${storePoint(value.from)}/${value.to === "present" ? "" : storePoint(value.to)}`;
}
var DEPTH = {
  year: 1,
  about: 1,
  month: 2,
  day: 3
};
var CUT = [1, 1e4, 100, 1];
function pointsOf(value) {
  if (value.kind === "point") return [value.point];
  return value.to === "present" ? [value.from] : [value.from, value.to];
}
var order = (point) => point.year * 1e4 + (point.month ?? 0) * 100 + (point.day ?? 0);
function timelineDateProblem(value, labels = DEFAULT_TIMELINE_DATE_LABELS) {
  const points = pointsOf(value);
  for (const point of points) {
    if (point.year < TIMELINE_DATE_MIN_YEAR || point.year > TIMELINE_DATE_MAX_YEAR) {
      return fillLabel(labels.yearOutOfRange, {
        min: TIMELINE_DATE_MIN_YEAR,
        max: TIMELINE_DATE_MAX_YEAR
      });
    }
    if (point.day !== void 0 && point.month !== void 0) {
      const days = daysInMonth(point.year, point.month);
      if (point.day < 1 || point.day > days) {
        return fillLabel(labels.notRealDate, {
          date: formatPoint(point),
          month: MONTHS[point.month - 1],
          year: point.year,
          days
        });
      }
    }
  }
  if (value.kind === "range" && value.to !== "present") {
    const { from, to } = value;
    const common = Math.min(DEPTH[from.precision], DEPTH[to.precision]);
    const trim = (p) => Math.floor(order(p) / (CUT[common] ?? 1));
    if (trim(from) > trim(to)) return labels.backwards;
  }
  return void 0;
}
var isTimelineDate = (text) => {
  const value = parseTimelineDate(text);
  return value !== null && timelineDateProblem(value) === void 0;
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  DEFAULT_TIMELINE_DATE_LABELS,
  TIMELINE_DATE_MAX_YEAR,
  TIMELINE_DATE_MIN_YEAR,
  fillLabel,
  formatTimelineDate,
  isTimelineDate,
  parseTimelineDate,
  storeTimelineDate,
  timelineDateProblem
});
//# sourceMappingURL=timeline-date.cjs.map