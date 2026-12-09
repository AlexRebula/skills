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

// src/cms-words-mui-index.ts
var cms_words_mui_index_exports = {};
__export(cms_words_mui_index_exports, {
  getCmsMuiLocale: () => getCmsMuiLocale,
  slovenianMuiLocale: () => slovenianMuiLocale
});
module.exports = __toCommonJS(cms_words_mui_index_exports);

// src/utils/cms-words/cms-words.mui.ts
var slovenianMuiLocale = {
  core: {
    components: {
      MuiAutocomplete: {
        defaultProps: {
          clearText: "Po\u010Disti",
          closeText: "Zapri",
          loadingText: "Nalaganje \u2026",
          noOptionsText: "Ni mo\u017Enosti",
          openText: "Odpri"
        }
      },
      MuiAlert: { defaultProps: { closeText: "Zapri" } }
    }
  },
  datePickers: {
    datePickerToolbarTitle: "Izberite datum",
    dateTimePickerToolbarTitle: "Izberite datum in uro",
    previousMonth: "Prej\u0161nji mesec",
    nextMonth: "Naslednji mesec",
    openPreviousView: "Odpri prej\u0161nji pogled",
    openNextView: "Odpri naslednji pogled",
    calendarViewSwitchingButtonAriaLabel: (view) => view === "year" ? "Prikazan je pogled leta, preklopi na pogled koledarja" : "Prikazan je pogled koledarja, preklopi na pogled leta",
    cancelButtonLabel: "Prekli\u010Di",
    clearButtonLabel: "Po\u010Disti",
    okButtonLabel: "V redu",
    todayButtonLabel: "Danes",
    nextStepButtonLabel: "Naprej",
    openDatePickerDialogue: (formattedDate) => formattedDate ? `Izberite datum, izbran datum je ${formattedDate}` : "Izberite datum",
    fieldClearLabel: "Po\u010Disti",
    dateTableLabel: "izberite datum",
    year: "Leto",
    month: "Mesec",
    day: "Dan",
    weekDay: "Dan v tednu",
    empty: "Prazno"
  }
};
function getCmsMuiLocale(locale) {
  return locale === "sl" ? slovenianMuiLocale : { core: {}, datePickers: {} };
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getCmsMuiLocale,
  slovenianMuiLocale
});
//# sourceMappingURL=mui.cjs.map