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
export {
  getCmsMuiLocale,
  slovenianMuiLocale
};
//# sourceMappingURL=mui.js.map