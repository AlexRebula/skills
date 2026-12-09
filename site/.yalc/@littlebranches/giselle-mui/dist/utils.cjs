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

// src/utils-index.ts
var utils_index_exports = {};
__export(utils_index_exports, {
  BREAKPOINTS: () => BREAKPOINTS,
  BREAKPOINTS_GRID: () => BREAKPOINTS_GRID,
  COUNTRIES: () => COUNTRIES,
  GISELLE_PRIMARY_DARK_MAIN: () => GISELLE_PRIMARY_DARK_MAIN,
  GISELLE_PRIMARY_MAIN: () => GISELLE_PRIMARY_MAIN,
  GISELLE_SECONDARY_MAIN: () => GISELLE_SECONDARY_MAIN,
  SHORT_VIEWPORT_MAX_HEIGHT: () => SHORT_VIEWPORT_MAX_HEIGHT,
  addChecks: () => addChecks,
  assignMilestoneSidesByDone: () => assignMilestoneSidesByDone,
  belowWidthQuery: () => belowWidthQuery,
  channelAlpha: () => channelAlpha,
  emptyRows: () => emptyRows,
  getComparator: () => getComparator,
  getCookieValue: () => getCookieValue,
  hexToChannel: () => hexToChannel,
  isDeepEqual: () => isDeepEqual,
  matchesPattern: () => matchesPattern,
  minWidthQuery: () => minWidthQuery,
  notBlank: () => notBlank,
  preloadImages: () => preloadImages,
  pxToRem: () => pxToRem,
  refuseBlankText: () => refuseBlankText,
  remToPx: () => remToPx,
  resolveMaturityColor: () => resolveMaturityColor,
  resolveMaturityLabel: () => resolveMaturityLabel,
  rowInPage: () => rowInPage,
  schemaUtils: () => schemaUtils,
  setCookieValue: () => setCookieValue,
  shortDesktopQuery: () => shortDesktopQuery,
  slugify: () => slugify,
  withChecks: () => withChecks
});
module.exports = __toCommonJS(utils_index_exports);

// src/utils/theme/theme-utils/theme-utils.ts
function channelAlpha(channel, alpha) {
  return `rgba(${channel} / ${alpha})`;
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
function pxToRem(px) {
  return `${px / 16}rem`;
}
function remToPx(rem) {
  return rem * 16;
}

// src/utils/theme/viewport-queries/viewport-queries.ts
var SHORT_VIEWPORT_MAX_HEIGHT = 900;
var minWidthQuery = (minWidth) => `@media (min-width:${minWidth}px)`;
var belowWidthQuery = (width) => `@media (max-width:${width - 0.05}px)`;
var shortDesktopQuery = (theme) => `@media (min-width:${theme.breakpoints.values.md}px) and (max-height:${SHORT_VIEWPORT_MAX_HEIGHT - 0.05}px)`;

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

// src/utils/maturity/maturity-utils.ts
function resolveMaturityColor(percent) {
  const clamped = Math.max(0, Math.min(100, percent));
  if (clamped >= 80) return "success";
  if (clamped >= 60) return "primary";
  if (clamped >= 40) return "info";
  if (clamped >= 20) return "warning";
  return "error";
}
function resolveMaturityLabel(percent) {
  const clamped = Math.max(0, Math.min(100, percent));
  if (clamped >= 80) return "Stable";
  if (clamped >= 60) return "Nearly ready";
  if (clamped >= 40) return "In progress";
  if (clamped >= 20) return "Early stage";
  return "Not started";
}

// src/utils/timeline/timeline-utils.ts
function assignMilestoneSidesByDone(phases) {
  return phases.map((phase) => ({
    ...phase,
    milestones: phase.milestones?.map((ms) => ({
      ...ms,
      side: ms.side ?? (ms.done ? "left" : "right")
    }))
  }));
}

// src/components/theming/theme-provider/giselle/theme-preset.const.ts
var GISELLE_PRIMARY_MAIN = "#2E7D32";
var GISELLE_PRIMARY_DARK_MAIN = "#76C442";
var GISELLE_SECONDARY_MAIN = "#F5A623";

// src/utils/breakpoints/breakpoints.ts
var BREAKPOINTS = [
  { label: "xs \u2014 360px", width: 360 },
  { label: "sm \u2014 600px", width: 600 },
  { label: "md \u2014 900px", width: 900 },
  { label: "lg \u2014 1200px", width: 1200 }
];
var BREAKPOINTS_GRID = [
  { label: "xs \u2014 360px", width: 360, cols: 1 },
  { label: "sm \u2014 600px", width: 600, cols: 2 },
  { label: "md \u2014 900px", width: 900, cols: 3 },
  { label: "lg \u2014 1200px", width: 1200, cols: 4 }
];

// src/utils/hooks/use-image-preloader/use-image-preloader.ts
function preloadImages(srcs) {
  srcs.forEach((src) => {
    if (src) {
      const img = new Image();
      img.src = src;
    }
  });
}

// src/utils/slugify/slugify.ts
function slugify(title) {
  return title.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

// src/utils/form/schema-utils/schema-utils.ts
var z = __toESM(require("zod"), 1);

// src/utils/form/field-rules/field-rules.ts
var import_dayjs = __toESM(require("dayjs"), 1);
var import_libphonenumber_js = require("libphonenumber-js");
var ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;
var ONLY_DIGITS = /^\d+$/;
var isEmpty = (value) => value === void 0 || value === null || value === "";
function checkOption(value, options) {
  return (options ?? []).some((option) => option.value === value) ? null : "notAnOption";
}
function checkOptions(values, options) {
  return values.some((value) => checkOption(value, options) !== null) ? "notAnOption" : null;
}
function checkCount(count, { min, max }) {
  if (min !== void 0 && count < min) return "tooFew";
  if (max !== void 0 && count > max) return "tooMany";
  return null;
}
function toValidDayjs(value) {
  if (value === null || value === void 0 || value === "") return void 0;
  if (typeof value === "string") {
    const parts = ISO_DATE.exec(value);
    if (parts) {
      const [year, month, day] = [Number(parts[1]), Number(parts[2]), Number(parts[3])];
      const made = new Date(year, month - 1, day);
      if (made.getFullYear() !== year || made.getMonth() !== month - 1 || made.getDate() !== day) {
        return void 0;
      }
    }
  }
  const parsed = import_dayjs.default.isDayjs(value) ? value : (0, import_dayjs.default)(value);
  return parsed.isValid() ? parsed : void 0;
}
function checkDate(value, { kind, min, max }) {
  const date = toValidDayjs(value);
  if (!date) return "invalidDate";
  if (kind === "time") return null;
  const unit = kind === "date" ? "day" : void 0;
  if (min && date.isBefore(min, unit)) return "beforeMin";
  if (max && date.isAfter(max, unit)) return "afterMax";
  return null;
}
function checkNumberInRange(value, { min, max }) {
  if (typeof value !== "number" || !Number.isFinite(value)) return "notNumber";
  return value < min || value > max ? "outOfRange" : null;
}
function checkPhone(value, { country, maxLength }) {
  if (isEmpty(value)) return null;
  if (typeof value !== "string" || value.length > maxLength) return "invalidPhone";
  return (0, import_libphonenumber_js.isValidPhoneNumber)(value, country) ? null : "invalidPhone";
}
function checkCode(value, { length, digitsOnly }) {
  if (isEmpty(value)) return null;
  if (typeof value !== "string" || value.length !== length) return "wrongLength";
  return digitsOnly && !ONLY_DIGITS.test(value) ? "wrongLength" : null;
}

// src/utils/form/schema-utils/schema-utils.ts
var OPTION_MESSAGES = {
  notAnOption: "That is not one of the choices."
};
var OPTIONS_MESSAGES = {
  notAnOption: "One of those is not among the choices.",
  tooFew: "Choose more.",
  tooMany: "Choose fewer."
};
var DATE_MESSAGES = {
  invalidDate: "That is not a valid date.",
  beforeMin: "That date is too early.",
  afterMax: "That date is too late."
};
var NUMBER_IN_RANGE_MESSAGES = {
  notNumber: "That must be a number.",
  outOfRange: "That number is out of range."
};
var PHONE_MESSAGES = {
  invalidPhone: "That is not a valid phone number."
};
var CODE_MESSAGES = {
  wrongLength: "That code is the wrong length."
};
function fromRule(reasonOf, messages) {
  return z.custom((input) => reasonOf(input) === null, {
    error: (issue) => {
      const reason = reasonOf(issue.input);
      return reason === null ? void 0 : messages[reason];
    }
  });
}
var EMAIL_MESSAGES = {
  required: "An email address is required.",
  invalid: "That email address doesn\u2019t look right."
};
var schemaUtils = {
  /**
   * A required, valid email address. An empty field and a malformed one both report an issue, and
   * only a field with a value has a code starting `invalid` that means the format is wrong.
   *
   * @example
   * const schema = z.object({ email: schemaUtils.email() });
   */
  email(options) {
    const messages = { ...EMAIL_MESSAGES, ...options?.error };
    return z.email({
      error: (issue) => issue.input && issue.code.startsWith("invalid") ? messages.invalid : messages.required
    });
  },
  /**
   * One of `options`, strictly (`1` is not `'1'`).
   *
   * @example
   * const schema = z.object({ role: schemaUtils.option(ROLE_OPTIONS) });
   */
  option(options, config) {
    const messages = { ...OPTION_MESSAGES, ...config?.error };
    return fromRule((input) => checkOption(input, options), messages);
  },
  /**
   * A list of values that are all among `options`, with `min` and `max` on how many.
   *
   * @example
   * const schema = z.object({ tags: schemaUtils.options(TAG_OPTIONS, { min: 1, max: 3 }) });
   */
  options(options, config) {
    const messages = { ...OPTIONS_MESSAGES, ...config?.error };
    return fromRule((input) => {
      if (!Array.isArray(input)) return "notAnOption";
      return checkCount(input.length, { min: config?.min, max: config?.max }) ?? checkOptions(input, options);
    }, messages);
  },
  /**
   * A real date (not `2026-02-31`) from a `Date`, a Dayjs object or an ISO text. A `date` is compared by day with `min` and `max`,
   * a `dateTime` by instant, a `time` has no range. Without `min` or `max` there is no limit on that side.
   *
   * @example
   * const schema = z.object({ birthday: schemaUtils.date({ kind: 'date', max: new Date() }) });
   */
  date(config) {
    const messages = { ...DATE_MESSAGES, ...config.error };
    const rule = {
      kind: config.kind,
      min: toValidDayjs(config.min),
      max: toValidDayjs(config.max)
    };
    return fromRule(
      (input) => checkDate(input, rule),
      messages
    );
  },
  /**
   * A finite number from `min` to `max`, both included. Only a number passes: `'5'` does not.
   *
   * @example
   * const schema = z.object({ volume: schemaUtils.numberInRange({ min: 0, max: 11 }) });
   */
  numberInRange(config) {
    const messages = { ...NUMBER_IN_RANGE_MESSAGES, ...config.error };
    return fromRule(
      (input) => checkNumberInRange(input, { min: config.min, max: config.max }),
      messages
    );
  },
  /**
   * A phone number `libphonenumber-js` accepts, at most `maxLength` characters. An empty text passes (add `.min(1)`-style
   * rules of your own to require one), anything that is not a text fails.
   *
   * @example
   * const schema = z.object({ phone: schemaUtils.phone({ country: 'AU', maxLength: 20 }) });
   */
  phone(config) {
    const messages = { ...PHONE_MESSAGES, ...config.error };
    return fromRule(
      (input) => typeof input === "string" ? checkPhone(input, { country: config.country, maxLength: config.maxLength }) : "invalidPhone",
      messages
    );
  },
  /**
   * A code of exactly `length` characters, digits only when `digitsOnly`. An empty text passes, anything that is not a text fails.
   *
   * @example
   * const schema = z.object({ code: schemaUtils.code({ length: 6, digitsOnly: true }) });
   */
  code(config) {
    const messages = { ...CODE_MESSAGES, ...config.error };
    return fromRule(
      (input) => typeof input === "string" ? checkCode(input, { length: config.length, digitsOnly: config.digitsOnly }) : "wrongLength",
      messages
    );
  }
};

// src/utils/form/field-checks/field-checks.ts
var DEFAULT_BLANK_MESSAGE = (label) => `${label} needs some text, not only spaces.`;
var notBlank = (label, message = DEFAULT_BLANK_MESSAGE) => (value) => typeof value === "string" && value.length > 0 && value.trim().length === 0 ? message(label) : void 0;
var matchesPattern = (pattern, message) => (value) => typeof value === "string" && value.trim().length > 0 && !pattern.test(value.trim()) ? message : void 0;
function withChecks(field, checks) {
  const own = field.validate;
  return {
    ...field,
    validate: (value) => {
      const message = own?.(value);
      if (message) return message;
      for (const check of checks) {
        const next = check(value);
        if (next) return next;
      }
      return void 0;
    }
  };
}
function addChecks(fields, byName) {
  const used = /* @__PURE__ */ new Set();
  const toList = (value) => typeof value === "function" ? [value] : [...value];
  const walk = (field, key) => {
    let next = field;
    if (field.itemField) next = { ...next, itemField: walk(field.itemField, `${key}[]`) };
    if (field.fields) {
      next = { ...next, fields: field.fields.map((child) => walk(child, `${key}.${child.name}`)) };
    }
    const checks = byName[key];
    if (checks === void 0) return next;
    used.add(key);
    return withChecks(next, toList(checks));
  };
  const result = fields.map((field) => walk(field, field.name));
  const missing = Object.keys(byName).filter((key) => !used.has(key));
  if (missing.length > 0) throw new Error(`No field to check: ${missing.join(", ")}`);
  return result;
}
function refuseBlankText(fields, message = DEFAULT_BLANK_MESSAGE) {
  const walk = (field) => {
    let next = field;
    if (field.itemField) next = { ...next, itemField: walk(field.itemField) };
    if (field.fields) next = { ...next, fields: field.fields.map(walk) };
    return next.type === "text" || next.type === "markdown" ? withChecks(next, [notBlank(next.label ?? next.name, message)]) : next;
  };
  return fields.map(walk);
}

// src/utils/table/table-utils.ts
function rowInPage(data, page, rowsPerPage) {
  const start = page * rowsPerPage;
  return data.slice(start, start + rowsPerPage);
}
function emptyRows(page, rowsPerPage, arrayLength) {
  return page === 0 ? 0 : Math.max(0, (page + 1) * rowsPerPage - arrayLength);
}
function valueAt(row, path) {
  return path.split(".").reduce((value, key) => value && value[key], row);
}
function getComparator(order, orderBy) {
  const direction = order === "asc" ? 1 : -1;
  return (a, b) => {
    const first = valueAt(a, orderBy);
    const second = valueAt(b, orderBy);
    if (first < second) return -direction;
    if (first > second) return direction;
    return 0;
  };
}

// src/utils/countries/countries.ts
var import_libphonenumber_js2 = require("libphonenumber-js");
var countryDisplayNames = new Intl.DisplayNames(["en"], { type: "region" });
var COUNTRIES = (0, import_libphonenumber_js2.getCountries)().map((code) => ({
  code,
  label: countryDisplayNames.of(code) ?? code,
  phone: `+${(0, import_libphonenumber_js2.getCountryCallingCode)(code)}`
})).filter((country) => country.label !== country.code).sort((a, b) => a.label.localeCompare(b.label));
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  BREAKPOINTS,
  BREAKPOINTS_GRID,
  COUNTRIES,
  GISELLE_PRIMARY_DARK_MAIN,
  GISELLE_PRIMARY_MAIN,
  GISELLE_SECONDARY_MAIN,
  SHORT_VIEWPORT_MAX_HEIGHT,
  addChecks,
  assignMilestoneSidesByDone,
  belowWidthQuery,
  channelAlpha,
  emptyRows,
  getComparator,
  getCookieValue,
  hexToChannel,
  isDeepEqual,
  matchesPattern,
  minWidthQuery,
  notBlank,
  preloadImages,
  pxToRem,
  refuseBlankText,
  remToPx,
  resolveMaturityColor,
  resolveMaturityLabel,
  rowInPage,
  schemaUtils,
  setCookieValue,
  shortDesktopQuery,
  slugify,
  withChecks
});
//# sourceMappingURL=utils.cjs.map