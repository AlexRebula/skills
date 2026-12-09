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

// src/cms-conformance-index.ts
var cms_conformance_index_exports = {};
__export(cms_conformance_index_exports, {
  runCmsConformance: () => runCmsConformance
});
module.exports = __toCommonJS(cms_conformance_index_exports);

// src/components/material/data-display/cms-change-log/cms-change-log.const.ts
var CMS_CHANGE_LOG_ACTION_KEYS = [
  "publish_item",
  "publish_layout",
  "create_page",
  "update_page",
  "save_template",
  "register_asset",
  "delete_item",
  "unpublish_page",
  "rename_page",
  "delete_page",
  "replace_asset",
  "delete_asset",
  "set_asset_alts"
];
var PAGE_FACTS = [
  { key: "page", detail: "pageKey", as: "text" },
  { key: "address", detail: "slug", as: "address" }
];
var CMS_CHANGE_LOG_FACTS = {
  publish_item: [],
  publish_layout: [],
  delete_item: [
    { key: "type", detail: "typeKey", as: "text" },
    { key: "title", detail: "title", as: "text" }
  ],
  save_template: [{ key: "template", detail: "key", as: "text" }],
  register_asset: [{ key: "file", detail: "path", as: "text" }],
  delete_asset: [{ key: "file", detail: "path", as: "text" }],
  create_page: PAGE_FACTS,
  update_page: PAGE_FACTS,
  unpublish_page: PAGE_FACTS,
  rename_page: [
    { key: "page", detail: "pageKey", as: "text" },
    { key: "oldAddress", detail: "from", as: "address" },
    { key: "newAddress", detail: "to", as: "address" }
  ],
  delete_page: [
    { key: "page", detail: "pageKey", as: "text" },
    { key: "address", detail: "slug", as: "address" },
    { key: "title", detail: "titles", as: "pageTitle" }
  ],
  replace_asset: [
    { key: "oldFile", detail: "from", as: "text" },
    { key: "newFile", detail: "to", as: "text" }
  ],
  set_asset_alts: [{ key: "languages", detail: "languages", as: "list" }]
};
var CMS_CHANGE_LOG_DETAIL_NOT_SHOWN = {
  unpublish_page: ["version"]
};
var CMS_CHANGE_LOG_FACT_KEYS = [
  ...new Set(Object.values(CMS_CHANGE_LOG_FACTS).flatMap((facts) => facts.map((fact) => fact.key)))
];

// src/utils/lower-first/lower-first.ts
function lowerFirst(text) {
  if (/^[A-Z]{2}/.test(text)) return text;
  return text.charAt(0).toLowerCase() + text.slice(1);
}

// src/utils/cms-words/cms-words.resolver.ts
var FORMATTERS = { lowerFirst };
function interpolate(key, template, params) {
  return template.replace(/\{\{\s*([\w.]+)\s*(?:,\s*(\w+)\s*)?\}\}/g, (_match, name, format) => {
    if (!(name in params)) throw new Error(`cms words: "${key}" needs the value "${name}".`);
    const value = String(params[name]);
    if (!format) return value;
    const formatter = FORMATTERS[format];
    if (!formatter) throw new Error(`cms words: "${key}" uses an unknown format "${format}".`);
    return formatter(value);
  });
}
function lookup(catalog, key) {
  let node = catalog;
  for (const part of key.split(".")) {
    if (node === null || typeof node !== "object" || !(part in node)) {
      throw new Error(`cms words: the catalog has no "${key}".`);
    }
    node = node[part];
  }
  if (typeof node !== "string") throw new Error(`cms words: "${key}" is not a text.`);
  return node;
}
function createCmsItemEditorWords(catalog, { locale = "en" } = {}) {
  const { text, plural } = catalogReader(catalog, locale);
  return {
    languageTabs: text("languageTabs"),
    languages: { ...catalog.languages },
    notTranslated: text("notTranslated"),
    noContent: text("noContent"),
    startedFromEnglish: text("startedFromEnglish"),
    startedEmpty: text("startedEmpty"),
    defaultImage: { title: text("defaultImage.title"), alt: text("defaultImage.alt") },
    loading: text("loading"),
    loadSlow: text("loadSlow"),
    loadingBar: text("loadingBar"),
    status: {
      published: (version) => text("status.published", { version }),
      draft: (version) => text("status.draft", { version }),
      none: text("status.none")
    },
    usedOn: (count) => plural("usedOn", count),
    saveDraft: text("saveDraft"),
    savingDraft: text("savingDraft"),
    preview: text("preview"),
    publish: text("publish"),
    publishing: text("publishing"),
    unsaved: text("unsaved"),
    draftSaved: text("draftSaved"),
    published: text("published"),
    changeAdded: text("changeAdded"),
    undo: text("undo"),
    undone: text("undone"),
    effectPreview: {
      title: text("effectPreview.title"),
      confirm: text("effectPreview.confirm"),
      cancel: text("effectPreview.cancel")
    },
    invalidFields: text("invalidFields"),
    reload: text("reload"),
    stale: (version, changedBy) => changedBy ? text("staleBy", { version, who: changedBy }) : text("stale", { version }),
    invalid: text("invalid"),
    referenceReasons: {
      missing: text("referenceReasons.missing"),
      "not-reusable": text("referenceReasons.not-reusable"),
      cycle: text("referenceReasons.cycle")
    },
    refusals: {
      forbidden: text("refusals.forbidden"),
      notFound: text("refusals.notFound"),
      failed: text("refusals.failed")
    },
    delete: {
      delete: text("delete.delete"),
      title: text("delete.title"),
      message: text("delete.message"),
      confirm: text("delete.confirm"),
      cancel: text("delete.cancel")
    },
    whereUsed: {
      title: (itemTitle) => itemTitle ? text("whereUsed.titleNamed", { title: itemTitle }) : text("whereUsed.title"),
      message: (count) => plural("whereUsed.message", count),
      open: (usage) => text("whereUsed.open", { title: usage.title }),
      page: text("whereUsed.page"),
      block: text("whereUsed.block")
    },
    checks: {
      tooShort: (label, min) => plural("checks.tooShort", min, { label }),
      tooLong: (label, max) => plural("checks.tooLong", max, { label }),
      notUrl: (label) => text("checks.notUrl", { label }),
      notNumber: (label) => text("checks.notNumber", { label }),
      notWhole: (label) => text("checks.notWhole", { label }),
      belowMin: (label, min) => text("checks.belowMin", { label, min }),
      aboveMax: (label, max) => text("checks.aboveMax", { label, max }),
      invalidDate: (label) => text("checks.invalidDate", { label }),
      dateOutOfRange: (label, min, max) => text("checks.dateOutOfRange", { label, min, max }),
      notAnOption: (label) => text("checks.notAnOption", { label }),
      blank: (label) => text("checks.blank", { label })
    },
    list: {
      add: (label) => text("list.add", { label }),
      moveUp: (title) => text("list.moveUp", { title }),
      moveDown: (title) => text("list.moveDown", { title }),
      remove: (title) => text("list.remove", { title }),
      full: (max) => text("list.full", { max }),
      atMinimum: (min) => text("list.atMinimum", { min }),
      tooFew: (min) => text("list.tooFew", { min }),
      tooMany: (max) => text("list.tooMany", { max }),
      notAnOption: (value) => text("list.notAnOption", { value }),
      moved: (title, position, total) => text("list.moved", { title, position, total }),
      added: (title) => text("list.added", { title }),
      removed: (title) => text("list.removed", { title }),
      empty: text("list.empty"),
      keyboardHint: text("list.keyboardHint"),
      row: (index) => text("list.row", { number: index + 1 }),
      expandRow: (title) => text("list.expandRow", { title }),
      collapseRow: (title) => text("list.collapseRow", { title }),
      dragHandle: (title) => text("list.dragHandle", { title }),
      pickedUp: (title) => text("list.pickedUp", { title })
    },
    assets: assetWords(text),
    references: {
      search: text("references.search"),
      noOptions: text("references.noOptions"),
      loading: text("references.loading"),
      change: text("references.change"),
      cancel: text("references.cancel"),
      remove: text("references.remove"),
      open: (title) => text("references.open", { title }),
      openButton: text("references.openButton"),
      draft: text("references.draft"),
      published: text("references.published"),
      unknown: (id) => text("references.unknown", { id }),
      loadFailed: (id) => text("references.loadFailed", { id }),
      none: text("references.none"),
      add: (label) => text("references.add", { label }),
      dragHandle: (title) => text("references.dragHandle", { title }),
      moveUp: (title) => text("references.moveUp", { title }),
      moveDown: (title) => text("references.moveDown", { title }),
      removeItem: (title) => text("references.removeItem", { title }),
      full: (max) => text("references.full", { max }),
      atMinimum: (min) => text("references.atMinimum", { min }),
      moved: (title, position, total) => text("references.moved", { title, position, total }),
      edit: (label) => text("references.edit", { label })
    },
    booleans: { true: text("booleans.true"), false: text("booleans.false") },
    markdownHelp: text("markdownHelp"),
    gallery: galleryWords(text, plural)
  };
}
function createCmsLayoutPanelWords(catalog, { locale = "en" } = {}) {
  const { text, plural } = catalogReader(catalog, locale);
  const editor = (key, params) => text(`layout.editor.${key}`, params);
  const issue = (code, names) => (params) => text(
    `layout.issues.${code}`,
    Object.fromEntries(
      names.map((name) => {
        const value = typeof params === "object" && params ? params[name] : void 0;
        return [name, value === void 0 ? "" : String(value)];
      })
    )
  );
  return {
    editor: {
      sectionTitle: (template, position) => editor("sectionTitle", { template, position }),
      dragHandle: (title) => editor("dragHandle", { title }),
      moveUp: (title) => editor("moveUp", { title }),
      moveDown: (title) => editor("moveDown", { title }),
      removeSection: (title) => editor("removeSection", { title }),
      sectionMoved: (title, position, total) => editor("sectionMoved", { title, position, total }),
      sectionAdded: (title) => editor("sectionAdded", { title }),
      sectionRemoved: (title) => editor("sectionRemoved", { title }),
      dragPickedUp: (title, position, total) => editor("dragPickedUp", { title, position, total }),
      dragOver: (title, position, total) => editor("dragOver", { title, position, total }),
      dragDroppedInPlace: (title, position, total) => editor("dragDroppedInPlace", { title, position, total }),
      dragCancelled: (title) => editor("dragCancelled", { title }),
      dragInstructions: editor("dragInstructions"),
      addSection: editor("addSection"),
      chooseTemplate: editor("chooseTemplate"),
      noSections: editor("noSections"),
      addBlock: editor("addBlock"),
      slotFull: (max) => editor("slotFull", { max }),
      slotBelowMin: (slot, section, min, count) => plural("layout.editor.slotBelowMin", min, { slot, section, has: count }),
      emptySlot: editor("emptySlot"),
      removeBlock: (title) => editor("removeBlock", { title }),
      unknown: (id) => text("references.unknown", { id }),
      open: (title) => text("references.open", { title }),
      openButton: text("references.openButton"),
      draft: text("references.draft"),
      published: text("references.published"),
      addBlockTitle: (slot) => editor("addBlockTitle", { slot }),
      blockType: editor("blockType"),
      createNew: (label) => editor("createNew", { label }),
      pickExisting: editor("pickExisting"),
      searchExisting: editor("searchExisting"),
      noExisting: editor("noExisting"),
      loading: editor("loading"),
      createFailed: (label) => editor("createFailed", { label }),
      cancel: editor("cancel"),
      saveDraft: text("saveDraft"),
      publish: text("publish"),
      preview: text("preview"),
      publishBlocked: editor("publishBlocked")
    },
    loading: text("layout.loading"),
    status: {
      published: (version) => text("status.published", { version }),
      draft: (version) => text("status.draft", { version }),
      none: text("status.none")
    },
    unsaved: text("unsaved"),
    draftSaved: text("draftSaved"),
    published: text("published"),
    blockCreated: text("layout.blockCreated"),
    openNewBlock: text("layout.openNewBlock"),
    reload: text("reload"),
    stale: (version, changedBy) => changedBy ? text("staleBy", { version, who: changedBy }) : text("stale", { version }),
    invalid: text("invalid"),
    refusals: {
      forbidden: text("refusals.forbidden"),
      notFound: text("layout.notFound"),
      failed: text("refusals.failed")
    },
    issues: {
      "layout-template-unknown": issue("layout-template-unknown", ["section", "template"]),
      "layout-slot-unknown": issue("layout-slot-unknown", ["section", "slot", "template"]),
      "layout-item-missing": issue("layout-item-missing", ["section", "slot", "itemId"]),
      "layout-type-not-allowed": issue("layout-type-not-allowed", [
        "section",
        "slot",
        "typeKey",
        "allowed"
      ]),
      "layout-slot-max": issue("layout-slot-max", ["section", "slot", "count", "max"]),
      "layout-slot-min": issue("layout-slot-min", ["section", "slot", "count", "min"]),
      "layout-section-duplicate": issue("layout-section-duplicate", ["key"]),
      "layout-invalid": issue("layout-invalid", []),
      other: text("layout.issues.other")
    }
  };
}
var OPERATORS = [
  "contains",
  "notContains",
  "equals",
  "notEqual",
  "startsWith",
  "endsWith",
  "lessThan",
  "greaterThan",
  "blank",
  "notBlank"
];
function pageTableWords(text, prefix = "pages.table") {
  const t = (key, params) => text(`${prefix}.${key}`, params);
  const announce = {
    lift: "reorderLift",
    move: "reorderMove",
    drop: "reorderDrop"
  };
  return {
    hint: t("hint"),
    noMatches: t("noMatches"),
    showColumn: (column) => t("showColumn", { column }),
    reorderHint: t("reorderHint"),
    reorderRow: t("reorderRow"),
    reorderInstructions: t("reorderInstructions"),
    reorderAnnouncement: ({ type, position, total }) => t(announce[type] ?? "reorderCancel", { position, total }),
    closeDetails: t("closeDetails"),
    pending: t("pending"),
    loading: t("loading"),
    busy: t("busy"),
    rowsPerPage: t("rowsPerPage"),
    rowsShown: (from, to, total) => t("rowsShown", { from, to, total }),
    previousPage: t("previousPage"),
    nextPage: t("nextPage"),
    removeRow: (title) => t("removeRow", { title }),
    selectRow: (title) => t("selectRow", { title }),
    selectAll: t("selectAll"),
    selected: (count) => t("selected", { count }),
    removeSelected: t("removeSelected"),
    clearSelection: t("clearSelection"),
    dragging: (count) => t("dragging", { count }),
    toolbar: {
      options: t("toolbar.options"),
      showHideColumns: t("toolbar.showHideColumns"),
      hiddenCount: (count) => t("toolbar.hiddenCount", { count }),
      filterCount: (count) => t("toolbar.filterCount", { count }),
      noFilters: t("toolbar.noFilters"),
      addFilter: t("toolbar.addFilter"),
      pickColumn: t("toolbar.pickColumn"),
      invalidValue: t("toolbar.invalidValue"),
      sortBy: t("toolbar.sortBy"),
      noSort: t("toolbar.noSort"),
      direction: t("toolbar.direction"),
      clearSort: t("toolbar.clearSort"),
      search: t("toolbar.search"),
      searchPlaceholder: t("toolbar.searchPlaceholder"),
      clearSearch: t("toolbar.clearSearch"),
      more: t("toolbar.more"),
      help: t("toolbar.help"),
      quickFilters: t("toolbar.quickFilters"),
      shownOf: (shown, total) => t("toolbar.shownOf", { shown, total })
    },
    menu: {
      columnMenu: (column) => t("menu.columnMenu", { column }),
      sortAscending: t("menu.sortAscending"),
      sortDescending: t("menu.sortDescending"),
      filter: t("menu.filter"),
      sortMenu: t("menu.sortMenu"),
      moveColumn: t("menu.moveColumn"),
      moveLeft: t("menu.moveLeft"),
      moveRight: t("menu.moveRight"),
      hideColumn: t("menu.hideColumn"),
      filterTitle: (column) => t("menu.filterTitle", { column }),
      operator: t("menu.operator"),
      value: t("menu.value"),
      apply: t("menu.apply"),
      clear: t("menu.clear"),
      invalidValue: t("toolbar.invalidValue"),
      // on a date column, less and greater than read "before" and "after"; an operator the table does not have reads "Operator"
      operatorLabel: (operator, filterType) => {
        if (filterType === "date" && operator === "lessThan") return t("operators.before");
        if (filterType === "date" && operator === "greaterThan") return t("operators.after");
        return OPERATORS.includes(operator) ? t(`operators.${operator}`) : t("menu.operator");
      },
      filters: t("menu.filters"),
      removeFilter: (summary) => t("menu.removeFilter", { summary }),
      clearAll: t("menu.clearAll")
    }
  };
}
function auditLogWords(text) {
  return {
    when: text("auditLog.when"),
    person: text("auditLog.person"),
    action: text("auditLog.action"),
    subject: text("auditLog.subject"),
    note: text("auditLog.note"),
    noPerson: text("auditLog.noPerson"),
    empty: text("auditLog.empty"),
    table: {
      ...pageTableWords(text, "auditLog.table"),
      loadFailed: text("auditLog.table.loadFailed"),
      loadSlow: text("auditLog.table.loadSlow"),
      retry: text("auditLog.table.retry")
    }
  };
}
function createCmsChangeLogWords(catalog, { locale = "en" } = {}) {
  const { text } = catalogReader(catalog, locale);
  return {
    ...auditLogWords(text),
    actions: {
      publish_item: text("changeLog.actions.publish_item"),
      publish_layout: text("changeLog.actions.publish_layout"),
      delete_item: text("changeLog.actions.delete_item"),
      save_template: text("changeLog.actions.save_template"),
      register_asset: text("changeLog.actions.register_asset"),
      create_page: text("changeLog.actions.create_page"),
      update_page: text("changeLog.actions.update_page"),
      unpublish_page: text("changeLog.actions.unpublish_page"),
      rename_page: text("changeLog.actions.rename_page"),
      delete_page: text("changeLog.actions.delete_page"),
      replace_asset: text("changeLog.actions.replace_asset"),
      delete_asset: text("changeLog.actions.delete_asset"),
      set_asset_alts: text("changeLog.actions.set_asset_alts")
    },
    version: (version) => text("changeLog.version", { version }),
    entry: {
      heading: text("changeLog.entry.heading"),
      facts: {
        page: text("changeLog.entry.facts.page"),
        address: text("changeLog.entry.facts.address"),
        oldAddress: text("changeLog.entry.facts.oldAddress"),
        newAddress: text("changeLog.entry.facts.newAddress"),
        file: text("changeLog.entry.facts.file"),
        oldFile: text("changeLog.entry.facts.oldFile"),
        newFile: text("changeLog.entry.facts.newFile"),
        type: text("changeLog.entry.facts.type"),
        title: text("changeLog.entry.facts.title"),
        template: text("changeLog.entry.facts.template"),
        languages: text("changeLog.entry.facts.languages")
      },
      drawer: createItemDetailsWords(catalog, { locale })
    }
  };
}
function createItemDetailsWords(catalog, { locale = "en" } = {}) {
  const { text } = catalogReader(catalog, locale);
  const t = (key, params) => text(`itemDetails.${key}`, params);
  const when = (at) => {
    const date = new Date(at);
    return Number.isNaN(date.getTime()) ? at : new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" }).format(date);
  };
  return {
    doneLabel: t("doneLabel"),
    descriptionLabel: t("descriptionLabel"),
    yes: t("yes"),
    no: t("no"),
    save: t("save"),
    cancel: t("cancel"),
    saving: t("saving"),
    saved: t("saved"),
    invalid: t("invalid"),
    version: (version) => t("version", { version }),
    lastEdited: (by, at) => by === null ? t("lastEditedBySomeone", { at: when(at) }) : t("lastEdited", { by, at: when(at) })
  };
}
function catalogReader(catalog, locale) {
  const data = catalog;
  const rules = new Intl.PluralRules(locale);
  const text = (key, params = {}) => interpolate(key, lookup(data, key), params);
  const plural = (key, count, params = {}) => {
    const form = count === 0 && hasKey(data, `${key}_zero`) ? "zero" : rules.select(count);
    return interpolate(`${key}_${form}`, lookup(data, `${key}_${form}`), { ...params, count });
  };
  return { text, plural };
}
function galleryWords(text, plural) {
  const at = (key) => (position) => text(`gallery.${key}`, { number: position });
  return {
    dropTitle: text("gallery.dropTitle"),
    altField: text("gallery.altField"),
    titleField: text("gallery.titleField"),
    captionField: text("gallery.captionField"),
    creditField: text("gallery.creditField"),
    creditLinkField: text("gallery.creditLinkField"),
    altLabel: at("altLabel"),
    dragHandle: at("dragHandle"),
    dragHint: text("gallery.dragHint"),
    descriptionMissing: text("gallery.descriptionMissing"),
    thumbnailLabel: at("thumbnailLabel"),
    expandRow: at("expandRow"),
    collapseRow: at("collapseRow"),
    removedNotice: text("gallery.removedNotice"),
    undoRemoval: text("gallery.undoRemoval"),
    remove: at("remove"),
    titleLabel: at("titleLabel"),
    captionLabel: at("captionLabel"),
    creditLabel: at("creditLabel"),
    creditLinkLabel: at("creditLinkLabel"),
    uploading: text("gallery.uploading"),
    altRequired: text("gallery.altRequired"),
    creditInvalid: text("gallery.creditInvalid"),
    minItems: (min) => plural("gallery.minItems", min),
    maxItems: (max) => plural("gallery.maxItems", max)
  };
}
function assetWords(text) {
  return {
    choose: text("assets.choose"),
    upload: text("assets.upload"),
    dropHint: text("assets.dropHint"),
    remove: text("assets.remove"),
    uploading: text("assets.uploading"),
    none: text("assets.none"),
    dialogTitle: text("assets.dialogTitle"),
    dialogCancel: text("assets.dialogCancel"),
    loading: text("assets.loading"),
    loadFailed: text("assets.loadFailed"),
    notFound: (id) => text("assets.notFound", { id }),
    unsafeAddress: text("assets.unsafeAddress"),
    empty: text("assets.empty"),
    pick: (asset) => text("assets.pick", { label: asset.label || asset.id }),
    current: text("assets.current"),
    legacyPath: (path) => text("assets.legacyPath", { path }),
    wrongType: (file, allowed) => text("assets.wrongType", { name: file.name, allowed }),
    tooLarge: (file, size, max) => text("assets.tooLarge", { name: file.name, size, max }),
    uploadFailed: text("assets.uploadFailed")
  };
}
function hasKey(data, key) {
  try {
    lookup(data, key);
    return true;
  } catch {
    return false;
  }
}

// src/utils/cms-words/locales/en.ts
var pagesTable = {
  hint: "Click a header to sort and a page for its details.",
  noMatches: "No pages match the filters.",
  showColumn: "Show the {{column}} column",
  reorderHint: "Drag a page by its handle to move it, and click a page for its details.",
  reorderRow: "Move page",
  reorderInstructions: "Press Alt with ArrowUp or ArrowDown on the handle to move the page.",
  reorderLift: "Page picked up, position {{position}} of {{total}}.",
  reorderMove: "Page moved to position {{position}} of {{total}}.",
  reorderDrop: "Page dropped at position {{position}} of {{total}}.",
  reorderCancel: "Move cancelled, page back at position {{position}} of {{total}}.",
  closeDetails: "Close details",
  pending: "Adding \u2026",
  loading: "Loading \u2026",
  busy: "Working \u2026",
  rowsPerPage: "Pages per screen",
  rowsShown: "{{from}}\u2013{{to}} of {{total}}",
  previousPage: "Previous page",
  nextPage: "Next page",
  removeRow: "Remove {{title}}",
  selectRow: "Select {{title}}",
  selectAll: "Select every page shown",
  selected: "Selected: {{count}}",
  removeSelected: "Remove the selected pages",
  clearSelection: "Clear the selection",
  dragging: "Pages: {{count}}",
  toolbar: {
    options: "Columns",
    showHideColumns: "Show or hide columns",
    hiddenCount: "Hidden: {{count}}",
    filterCount: "Filters: {{count}}",
    noFilters: "No filter yet.",
    addFilter: "Add filter",
    pickColumn: "Pick a column",
    invalidValue: "Enter a valid value.",
    sortBy: "Sort by",
    noSort: "No sort",
    direction: "Direction",
    clearSort: "Clear sort",
    search: "Search",
    searchPlaceholder: "Search pages",
    clearSearch: "Clear the search",
    more: "More",
    help: "About this table",
    quickFilters: "Quick filters",
    shownOf: "{{shown}} of {{total}}"
  },
  menu: {
    columnMenu: "{{column}} column menu",
    sortAscending: "Sort ascending",
    sortDescending: "Sort descending",
    filter: "Filter",
    sortMenu: "Sort",
    moveColumn: "Move column",
    moveLeft: "Move left",
    moveRight: "Move right",
    hideColumn: "Hide column",
    filterTitle: "Filter {{column}}",
    operator: "Operator",
    value: "Value",
    apply: "Apply",
    clear: "Clear",
    filters: "Active filters",
    removeFilter: "Remove filter: {{summary}}",
    clearAll: "Clear all"
  },
  operators: {
    contains: "Contains",
    notContains: "Does not contain",
    equals: "Equals",
    notEqual: "Does not equal",
    startsWith: "Starts with",
    endsWith: "Ends with",
    lessThan: "Less than",
    greaterThan: "Greater than",
    blank: "Is empty",
    notBlank: "Is not empty",
    before: "Before",
    after: "After"
  }
};
var en = {
  languageTabs: "Language",
  languages: {
    en: "English",
    sl: "Slovenian",
    de: "German",
    hr: "Croatian",
    it: "Italian",
    fr: "French",
    es: "Spanish"
  },
  notTranslated: "This block is not translated: one content serves every language.",
  noContent: "This block has no editable content yet.",
  startedFromEnglish: "There is nothing in this language yet: the form starts from the English text.",
  startedEmpty: "This block has no content yet.",
  defaultImage: { title: "No picture chosen: the page shows this one.", alt: "Default picture" },
  loading: "Loading the block \u2026",
  loadSlow: "This is taking longer than usual. You can keep waiting or reload.",
  loadingBar: "Saving",
  status: {
    published: "Published (version {{version}})",
    draft: "Draft (version {{version}}), not published yet",
    none: "Nothing saved yet"
  },
  usedOn_zero: "Not used anywhere",
  usedOn_one: "Used in {{count}} place",
  usedOn_other: "Used in {{count}} places",
  saveDraft: "Save draft",
  savingDraft: "Saving \u2026",
  preview: "Preview the page with drafts",
  publish: "Publish",
  publishing: "Publishing \u2026",
  unsaved: "You have changes that are not saved yet.",
  draftSaved: "Draft saved. Visitors still see the published version.",
  published: "Published. Visitors now see this version.",
  changeAdded: "Change added to the draft",
  undo: "Undo",
  undone: "Change undone",
  effectPreview: { title: "Apply this change?", confirm: "Apply", cancel: "Cancel" },
  invalidFields: "Check the highlighted fields",
  reload: "Reload",
  stale: "Someone saved a newer version {{version}} meanwhile. Nothing was overwritten.",
  staleBy: "Someone ({{who}}) saved a newer version {{version}} meanwhile. Nothing was overwritten.",
  invalid: "Not saved:",
  referenceReasons: {
    missing: "The block no longer exists.",
    "not-reusable": "This block cannot be reused in other places.",
    cycle: "A block cannot contain itself."
  },
  refusals: {
    forbidden: "You may not do this.",
    notFound: "This block no longer exists.",
    failed: "Something went wrong. Try again."
  },
  delete: {
    delete: "Delete",
    title: "Delete this block?",
    message: "The block and all its versions will be deleted.",
    confirm: "Delete",
    cancel: "Keep"
  },
  whereUsed: {
    title: "This block cannot be deleted",
    titleNamed: '"{{title}}" cannot be deleted',
    message_one: "It is still used in {{count}} place. Remove it there first.",
    message_other: "It is still used in {{count}} places. Remove it there first.",
    open: "Open {{title}}",
    page: "Page",
    block: "Block"
  },
  checks: {
    tooShort_one: "{{label}} needs at least {{count}} character",
    tooShort_other: "{{label}} needs at least {{count}} characters",
    tooLong_one: "{{label}} can have at most {{count}} character",
    tooLong_other: "{{label}} can have at most {{count}} characters",
    notUrl: "{{label}} must be a full address, such as https://example.com",
    notNumber: "{{label}} must be a number",
    notWhole: "{{label}} must be a whole number",
    belowMin: "{{label}} must be at least {{min}}",
    aboveMax: "{{label}} can be at most {{max}}",
    invalidDate: "{{label}} is not a valid date",
    dateOutOfRange: "{{label}} must be between {{min}} and {{max}}",
    notAnOption: "{{label}} must be one of the choices offered",
    blank: "{{label}} needs some text, not only spaces."
  },
  list: {
    add: "Add {{label, lowerFirst}}",
    moveUp: "Move {{title}} up",
    moveDown: "Move {{title}} down",
    remove: "Remove {{title}}",
    full: "The list is full: it holds at most {{max}}.",
    atMinimum: "At least {{min}} must stay, so none can be removed.",
    tooFew: "Add at least {{min}}",
    tooMany: "Keep at most {{max}}",
    notAnOption: '"{{value}}" is not one of the choices',
    moved: "{{title}} moved to position {{position}} of {{total}}",
    added: "{{title}} added",
    removed: "{{title}} removed",
    empty: "Nothing here yet.",
    keyboardHint: "Alt with the up or down arrow moves a row.",
    row: "Row {{number}}",
    expandRow: "Edit {{title}}",
    collapseRow: "Close {{title}}",
    dragHandle: "Drag {{title}}",
    pickedUp: "Picked up {{title}}"
  },
  assets: {
    choose: "Choose from library",
    upload: "Upload a new picture",
    dropHint: "Drop a picture here, or click to upload",
    remove: "Remove picture",
    uploading: "Uploading\u2026",
    none: "No picture chosen",
    dialogTitle: "Choose a picture",
    dialogCancel: "Cancel",
    loading: "Loading pictures\u2026",
    loadFailed: "The pictures could not be loaded. Try again.",
    notFound: "Picture not found in the library ({{id}}).",
    unsafeAddress: "This picture\u2019s address is not allowed, so it is not shown.",
    empty: "The library has no pictures yet. Upload one.",
    pick: "Use {{label}}",
    current: "Current picture",
    legacyPath: "Stored as a file path ({{path}}), not in the library. Choose or upload a picture to switch it.",
    wrongType: '"{{name}}" cannot be used. Upload {{allowed}}.',
    tooLarge: '"{{name}}" is {{size}}. The largest picture is {{max}}.',
    uploadFailed: "The upload failed. Try again."
  },
  references: {
    search: "Search items",
    noOptions: "No items match",
    loading: "Loading items\u2026",
    change: "Change",
    cancel: "Cancel",
    remove: "Remove",
    open: "Open {{title}}",
    openButton: "Open",
    draft: "Draft",
    published: "Published",
    unknown: "Item not found ({{id}})",
    loadFailed: "Could not load the item ({{id}}). Try again later.",
    none: "Nothing picked yet.",
    add: "Add {{label, lowerFirst}}",
    dragHandle: "Drag {{title}}",
    moveUp: "Move {{title}} up",
    moveDown: "Move {{title}} down",
    removeItem: "Remove {{title}}",
    full: "The list is full: it holds at most {{max}}.",
    atMinimum: "At least {{min}} must stay, so none can be removed.",
    moved: "{{title}} moved to position {{position}} of {{total}}",
    edit: "Edit {{label, lowerFirst}}"
  },
  booleans: { true: "Yes", false: "No" },
  markdownHelp: "Markdown: bold, italics, links, lists.",
  gallery: {
    dropTitle: "Drop images here, or choose them",
    altField: "Description",
    titleField: "Title",
    captionField: "Caption",
    creditField: "Credit",
    creditLinkField: "Link",
    altLabel: "Description of image {{number}}",
    dragHandle: "Drag image {{number}}",
    dragHint: "Drag to move, or press Alt+ArrowUp / Alt+ArrowDown",
    descriptionMissing: "Description needed",
    thumbnailLabel: "Larger picture of image {{number}}",
    expandRow: "Edit image {{number}}",
    collapseRow: "Close image {{number}}",
    removedNotice: "Image removed.",
    undoRemoval: "Undo",
    remove: "Remove image {{number}}",
    titleLabel: "Title of image {{number}}",
    captionLabel: "Caption of image {{number}}",
    creditLabel: "Credit of image {{number}}",
    creditLinkLabel: "Credit link of image {{number}}",
    uploading: "Uploading\u2026",
    altRequired: "Every image needs a description.",
    creditInvalid: "A credit needs its words and an http or https link.",
    minItems_one: "Add at least {{count}} image.",
    minItems_other: "Add at least {{count}} images.",
    maxItems_one: "At most {{count}} image.",
    maxItems_other: "At most {{count}} images."
  },
  media: {
    empty: "There are no images yet.",
    unnamed: "Untitled image",
    kindLabel: "Image",
    columns: { preview: "Image", name: "Name", size: "Size", usage: "Used", alt: "Alt text" },
    dimensions: "{{width}} \xD7 {{height}} px",
    fileSizeKb: "{{value}} KB",
    fileSizeMb: "{{value}} MB",
    altMissing: "No alt text",
    altSet: "Alt text: {{languages}}",
    fields: {
      preview: "Picture",
      file: "File",
      replace: "New file",
      replaceHelp: "Pick a new file and save. Every place that uses this image then shows the new file.",
      usages: "Where it is used"
    },
    altHelp: "Describe what the picture shows, for people who cannot see it. A language left empty shows the English text.",
    altField: "Alt text ({{language}})",
    altSave: "Save",
    altSaving: "Saving \u2026",
    altCancel: "Cancel",
    altSaved: "Saved.",
    altFailed: "The alt text could not be saved. Check your connection and try again.",
    invalid: "Check the highlighted fields",
    replacing: "Replacing the file \u2026",
    replaced: "File replaced. Every place that uses this image now shows the new file.",
    replaceFailed: "The file could not be replaced. Nothing changed.",
    usagesLoading: "Loading \u2026",
    usagesFailed: "Where the image is used could not be loaded.",
    kinds: { item: "Content", layout: "Page layout", page: "Page share image" },
    inPublished: "Published",
    inNewest: "Newest version",
    inHistory: "An older version only",
    menu: "Image actions",
    delete: "Delete \u201C{{name}}\u201D",
    removing: "\u201C{{name}}\u201D is being deleted.",
    removingMany_one: "{{count}} image is being deleted.",
    removingMany_other: "{{count}} images are being deleted.",
    deleted: "Image deleted.",
    deletedFileKept: "Image deleted. Its file could not be removed from storage; it does no harm and can be cleaned up later.",
    deleteImage: "Delete image",
    deleteInUse: "This image is still used, so it was not deleted. Remove it from the places listed under \u201CWhere it is used\u201D first.",
    deleteFailed: "The image could not be deleted. Nothing changed.",
    retry: "Try again",
    dismiss: "Dismiss",
    table: {
      ...pagesTable,
      hint: "Click a header to sort and an image for its details.",
      noMatches: "No images match the filters.",
      rowsPerPage: "Images per screen",
      removeRow: "Delete {{title}}",
      selectRow: "Select {{title}}",
      selectAll: "Select every image shown",
      removeSelected: "Delete the selected images",
      toolbar: { ...pagesTable.toolbar, searchPlaceholder: "Search images" }
    }
  },
  layout: {
    loading: "Loading the layout \u2026",
    notFound: "This page no longer exists, or it has no layout.",
    blockCreated: "The new block is in its slot. Open it to write it; the layout is saved first.",
    openNewBlock: "Save and open the new block",
    issues: {
      "layout-template-unknown": '{{section}} uses the template "{{template}}", which does not exist.',
      "layout-slot-unknown": '{{section}}: its template has no slot "{{slot}}".',
      "layout-item-missing": "{{section}}, {{slot}}: the block {{itemId}} no longer exists.",
      "layout-type-not-allowed": '{{section}}, {{slot}}: a block of type "{{typeKey}}" is not allowed here. Allowed: {{allowed}}.',
      "layout-slot-max": "{{section}}, {{slot}}: it holds {{count}}, and at most {{max}} are allowed.",
      "layout-slot-min": "{{section}}, {{slot}}: it needs at least {{min}} to publish (it has {{count}}).",
      "layout-section-duplicate": 'Two sections have the same key "{{key}}".',
      "layout-invalid": "The layout does not follow the rules of its sections.",
      other: "One part of the layout is not valid."
    },
    editor: {
      sectionTitle: "{{position}}. {{template}}",
      dragHandle: "Drag {{title}}",
      moveUp: "Move {{title}} up",
      moveDown: "Move {{title}} down",
      removeSection: "Remove {{title}}",
      sectionMoved: "{{title}} moved to position {{position}} of {{total}}",
      sectionAdded: "{{title}} added at the end",
      sectionRemoved: "{{title}} removed",
      dragPickedUp: "Picked up {{title}}, position {{position}} of {{total}}. Use the arrow keys to move it, Space to drop it.",
      dragOver: "Over position {{position}} of {{total}}, {{title}}",
      dragDroppedInPlace: "{{title}} dropped, still at position {{position}} of {{total}}",
      dragCancelled: "Move cancelled, {{title}} is back where it was",
      dragInstructions: "Press Space to pick up this section, the arrow keys to move it, Space again to drop it, Escape to cancel.",
      addSection: "Add a section",
      chooseTemplate: "Section template",
      noSections: "This page has no sections yet. Add one from a template.",
      addBlock: "Add a block",
      slotFull: "Full: this slot holds at most {{max}}.",
      slotBelowMin_one: "{{section}}: {{slot}} needs at least {{count}} block to publish (it has {{has}}).",
      slotBelowMin_other: "{{section}}: {{slot}} needs at least {{count}} blocks to publish (it has {{has}}).",
      emptySlot: "Empty",
      removeBlock: "Take {{title}} out of this slot",
      addBlockTitle: "Add a block to {{slot}}",
      blockType: "Block type",
      createNew: "Create a new {{label, lowerFirst}}",
      pickExisting: "Or use one that already exists",
      searchExisting: "Search",
      noExisting: "No reusable blocks of this type yet.",
      loading: "Loading \u2026",
      createFailed: "The new {{label, lowerFirst}} could not be created. Try again.",
      cancel: "Cancel",
      publishBlocked: "Publishing is blocked until every slot has enough blocks:"
    }
  },
  pageDetails: {
    title: "Title ({{language}})",
    description: "Description ({{language}})",
    shareImage: "Share picture",
    shareImageHelp: "Shown when the page is shared. Left empty, the site's default share picture is used.",
    shareImageAlt: "Share picture alt text ({{language}})",
    shareImageAltHelp: "Needed once a share picture is chosen.",
    required: "{{label}} is required",
    save: "Save",
    saving: "Saving \u2026",
    saved: "Page details saved"
  },
  auditLog: {
    when: "When",
    person: "Person",
    action: "Action",
    subject: "What",
    note: "Details",
    noPerson: "Unknown",
    empty: "Nothing has been recorded yet.",
    table: {
      ...pagesTable,
      toolbar: { ...pagesTable.toolbar, searchPlaceholder: "Search the log" },
      hint: "Click a header to sort. Filter from a column menu.",
      noMatches: "No entries match the filters.",
      rowsPerPage: "Entries per screen",
      loadFailed: "The change log could not be loaded.",
      loadSlow: "This is taking longer than usual.",
      retry: "Try again"
    }
  },
  changeLog: {
    actions: {
      publish_item: "Published an item",
      publish_layout: "Published a page layout",
      delete_item: "Deleted an item",
      save_template: "Saved a section template",
      register_asset: "Added an image",
      create_page: "Created a page",
      update_page: "Changed a page",
      unpublish_page: "Unpublished a page",
      rename_page: "Renamed a page",
      delete_page: "Deleted a page",
      replace_asset: "Replaced an image",
      delete_asset: "Deleted an image",
      set_asset_alts: "Changed the descriptions of an image"
    },
    version: "Version {{version}}",
    entry: {
      heading: "Change",
      facts: {
        page: "Page",
        address: "Address",
        oldAddress: "Old address",
        newAddress: "New address",
        file: "File",
        oldFile: "Old file",
        newFile: "New file",
        type: "Type",
        title: "Title",
        template: "Template",
        languages: "Languages"
      }
    }
  },
  itemDetails: {
    doneLabel: "Done",
    descriptionLabel: "Description",
    yes: "Yes",
    no: "No",
    save: "Save",
    cancel: "Cancel",
    saving: "Saving",
    saved: "Saved",
    invalid: "Check the marked fields",
    version: "Version {{version}}",
    lastEdited: "Last edited by {{by}}, {{at}}",
    lastEditedBySomeone: "Last edited {{at}}"
  },
  board: {
    views: { label: "View", list: "List", timeline: "Timeline", board: "Board" },
    columns: { title: "Title", lane: "Lane", date: "Date", steps: "Steps" },
    detailsLabel: "Item",
    reorder: "Reorder",
    reorderHint: "Drag a row by its handle to move it.",
    reorderSorted: "Clear the sort to reorder.",
    menu: "Actions",
    addPhase: "Add",
    newPhaseTitle: "New item",
    removePhase: "Remove",
    removeLabel: "Remove {{title}}",
    removed: "{{title}} is removed.",
    removedMany: "{{count}} items are removed.",
    selectionNote: "{{count}} more go with them",
    removedDone: "Removed",
    undo: "Undo",
    retry: "Try again",
    failed: "That did not work. Try again.",
    invalidDate: "That is not a date.",
    dismiss: "Dismiss",
    table: {
      empty: "Nothing here yet.",
      hint: "Click a header to sort and a row for its details.",
      noMatches: "Nothing matches the filters.",
      rowsPerPage: "Rows per screen",
      searchPlaceholder: "Search"
    }
  },
  members: {
    columns: { name: "Name", email: "Email", role: "Role", state: "State" },
    roles: { owner: "Owner", editor: "Editor", member: "Member" },
    states: { invited: "Invited", active: "Active" },
    detailsLabel: "Member",
    roleLabel: "Role",
    invite: { owner: "Invite an owner", editor: "Invite an editor", member: "Invite a member" },
    inviteEmail: "Email address to invite",
    empty: "There are no members yet.",
    invalidEmail: "That is not an email address.",
    alreadyMember: "That person is already a member.",
    lastOwner: "The last owner cannot be removed or demoted. Make someone else an owner first.",
    remove: "Remove member",
    removeLabel: "Remove {{name}}",
    removed: "{{name}} is removed.",
    removedDone: "Removed",
    undo: "Undo",
    retry: "Try again",
    dismiss: "Dismiss",
    failed: "That did not work. Try again.",
    menu: "Member actions",
    save: "Save",
    cancel: "Cancel",
    saving: "Saving \u2026",
    saved: "Role saved",
    invalid: "Choose a role.",
    table: {
      hint: "Click a header to sort and a member for the details.",
      noMatches: "No members match the filters.",
      rowsPerPage: "Members per screen",
      searchPlaceholder: "Search members"
    }
  },
  pageActions: {
    unpublish: "Unpublish",
    unpublishing: "Unpublishing \u2026",
    unpublished: "Unpublished. Visitors no longer see this page; its draft is kept.",
    rename: "Rename address",
    renameTitle: "Rename the page\u2019s address",
    slugLabel: "New address",
    address: "Address",
    redirectNote: "The old address /{{slug}} will redirect to the new one for as long as the page is published.",
    renameConfirm: "Rename",
    renaming: "Renaming \u2026",
    slugRequired: "Enter an address.",
    slugFormat: "Use lowercase letters without accents, digits and single hyphens (for example summer-news).",
    slugTooLong: "The address can have at most {{max}} characters.",
    slugSame: "This is already the page\u2019s address.",
    delete: "Delete",
    deleteTitle: "Delete this page?",
    deleteMessage: "The page and its layout are removed for good. Its address /{{slug}} stops resolving (visitors get \u201Cnot found\u201D) and any redirect to it is removed. This cannot be undone.",
    deleteMessageNoAddress: "The page and its layout are removed for good, and any redirect to it is removed. This cannot be undone.",
    deleteConfirm: "Delete page",
    deleting: "Deleting \u2026",
    cancel: "Cancel",
    failed: "The action could not be done. Nothing changed. Check your connection and try again."
  },
  pages: {
    dialogTitle: "New page",
    title: "Title",
    slug: "Address",
    slugHelp: "The page will be at /{{slug}}. Lowercase letters, digits and hyphens.",
    create: "Create page",
    creating: "Creating \u2026",
    cancel: "Cancel",
    required: "{{label}} is required",
    slugFormat: "Use lowercase letters without accents, digits and single hyphens (for example summer-news).",
    slugReserved: "The address \u201C{{slug}}\u201D belongs to a fixed part of the site. Choose another one.",
    slugTaken: "Another page already uses the address \u201C{{slug}}\u201D. Choose another one.",
    pageKeyTaken: "The page key \u201C{{pageKey}}\u201D is already taken. Try again.",
    refused: "The page was not created.",
    failed: "The page could not be created. Check your connection and try again.",
    status: "Status",
    updated: "Updated",
    published: "Published (version {{version}})",
    draft: "Not published",
    noAddress: "No address",
    details: "Page",
    empty: "There are no pages yet.",
    rowMenu: "Page actions",
    openLayout: "Open layout",
    table: pagesTable
  }
};

// src/components/material/form/cms-item-editor/cms-item-editor.utils.ts
function issueInWords(issue, fields, words) {
  if (issue.code && words?.referenceReasons) return words.referenceReasons[issue.code];
  if (!issue.path) return issue.message;
  const parts = [];
  let level = fields;
  let current;
  for (const part of issue.path.split(".")) {
    if (current?.widget === "list" && /^\d+$/.test(part)) {
      parts.push(String(Number(part) + 1));
      current = current.item;
      level = current.widget === "group" ? current.fields : [];
      continue;
    }
    current = level.find((field) => field.path.split(".").at(-1) === part);
    if (!current) return `${issue.path}: ${issue.message}`;
    parts.push(current.label);
    level = current.widget === "group" ? current.fields : [];
  }
  return `${parts.join(" \u203A ")}: ${issue.message}`;
}
function refusalText(refusal, words, fields = []) {
  switch (refusal.kind) {
    case "stale":
      return words.stale(refusal.newerVersion, refusal.changedBy);
    case "invalid":
      return refusal.issues.length ? `${words.invalid} ${refusal.issues.map((issue) => issueInWords(issue, fields, words)).join("; ")}` : words.refusals.failed;
    case "in-use":
      return words.whereUsed.message(refusal.places.length);
    case "forbidden":
      return words.refusals.forbidden;
    case "not-found":
      return words.refusals.notFound;
    default:
      return words.refusals.failed;
  }
}

// src/components/material/form/cms-layout-panel/cms-layout-panel.utils.ts
var CODES = [
  "layout-template-unknown",
  "layout-slot-unknown",
  "layout-item-missing",
  "layout-type-not-allowed",
  "layout-slot-max",
  "layout-slot-min",
  "layout-section-duplicate",
  "layout-invalid"
];
var isCode = (code) => CODES.includes(code);
function paramsInWords(issue, words, context) {
  const params = { ...issue.params };
  if (!context) return params;
  const typeLabel = (key) => context.blockTypes?.find((type) => type.key === key)?.label ?? key;
  if (typeof params.typeKey === "string") params.typeKey = typeLabel(params.typeKey);
  if (typeof params.allowed === "string") {
    params.allowed = params.allowed.split(",").map((key) => typeLabel(key.trim())).join(", ");
  }
  const index = context.sections.findIndex((section2) => section2.key === params.section);
  const section = context.sections[index];
  if (!section) return params;
  const template = context.templates.find((candidate) => candidate.key === section.template);
  params.section = words.editor.sectionTitle(template?.name ?? section.template, index + 1);
  const slot = template?.slots.find((candidate) => candidate.key === params.slot);
  if (slot) params.slot = slot.label;
  return params;
}
function layoutIssueText(issue, words, context) {
  if (!issue.code) return issue.message || words.issues.other;
  if (!isCode(issue.code)) return words.issues.other;
  return words.issues[issue.code](paramsInWords(issue, words, context));
}
function layoutRefusalText(refusal, words, context) {
  switch (refusal.kind) {
    case "stale":
      return words.stale(refusal.newerVersion, refusal.changedBy);
    case "invalid":
      return refusal.issues.length ? `${words.invalid} ${refusal.issues.map((issue) => layoutIssueText(issue, words, context)).join(" ")}` : words.refusals.failed;
    case "forbidden":
      return words.refusals.forbidden;
    case "not-found":
      return words.refusals.notFound;
    default:
      return words.refusals.failed;
  }
}

// src/utils/cms-words/assert-complete-words.ts
var SAMPLES = ["Sample", 0, 1, 2, 3, 5];
var isLeaf = (value) => typeof value === "string" || typeof value === "function";
function leaves(node, prefix = "", out = /* @__PURE__ */ new Map()) {
  if (isLeaf(node)) {
    out.set(prefix, node);
  } else if (node && typeof node === "object") {
    for (const [key, value] of Object.entries(node)) {
      leaves(value, prefix ? `${prefix}.${key}` : key, out);
    }
  }
  return out;
}
var isOpenKey = (path) => path.startsWith("languages.");
function call(fn, sample) {
  try {
    const result = fn(sample, sample, sample);
    return typeof result === "string" ? { text: result } : { problem: `returned ${typeof result}, not text` };
  } catch (error) {
    return { problem: `threw "${error instanceof Error ? error.message : String(error)}"` };
  }
}
function sameAsEnglish(word, english) {
  if (typeof word === "string" && typeof english === "string") return word === english;
  if (typeof word !== "function" || typeof english !== "function") return false;
  const pairs = SAMPLES.map(
    (sample) => [call(word, sample), call(english, sample)]
  ).filter(([, reference]) => reference.text !== void 0);
  return pairs.length > 0 && pairs.every(([mine, reference]) => mine.text === reference.text);
}
function assertCompleteWords(words, locale, {
  allowSameAsEnglish = [],
  contract = "item-panel",
  english: reference
} = {}) {
  const english = leaves(
    reference ?? (contract === "layout-panel" ? createCmsLayoutPanelWords(en) : createCmsItemEditorWords(en))
  );
  const actual = leaves(words);
  const isEnglish = locale.toLowerCase().split(/[-_]/)[0] === "en";
  const allowed = new Set(allowSameAsEnglish);
  const missing = [];
  const extra = [];
  const wrongKind = [];
  const broken = [];
  const identical = [];
  const unknownAllowed = allowSameAsEnglish.filter((key) => !english.has(key));
  for (const [key, reference2] of english) {
    if (isOpenKey(key) && !actual.has(key)) continue;
    const word = actual.get(key);
    if (word === void 0) {
      missing.push(key);
    } else if (typeof word !== typeof reference2) {
      wrongKind.push(`${key} (a ${typeof word}, expected a ${typeof reference2})`);
    } else {
      if (typeof word === "function") {
        const problem = SAMPLES.map((sample) => call(word, sample).problem).find(Boolean);
        if (problem) broken.push(`${key} ${problem}`);
        else if (!isEnglish && !allowed.has(key) && sameAsEnglish(word, reference2))
          identical.push(key);
      } else if (!isEnglish && !allowed.has(key) && sameAsEnglish(word, reference2)) {
        identical.push(key);
      }
    }
  }
  for (const key of actual.keys()) {
    if (!english.has(key) && !isOpenKey(key)) extra.push(key);
  }
  const lines = [
    missing.length && `Missing words: ${missing.join(", ")}`,
    extra.length && `Extra words: ${extra.join(", ")}`,
    wrongKind.length && `Words of the wrong kind: ${wrongKind.join(", ")}`,
    broken.length && `Words that fail when called: ${broken.join("; ")}`,
    identical.length && `Words identical to the English ones (still English, or add them to allowSameAsEnglish): ${identical.join(", ")}`,
    unknownAllowed.length && `allowSameAsEnglish names words that do not exist: ${unknownAllowed.join(", ")}`
  ].filter(Boolean);
  if (lines.length) {
    const which = contract === "layout-panel" ? "layout panel " : "";
    throw new Error(`The "${locale}" ${which}words are not complete:
- ${lines.join("\n- ")}`);
  }
}

// src/utils/cms-conformance/run-cms-conformance.ts
var MALFORMED_IDS = [
  "",
  "   ",
  "../../etc/passwd",
  "'; DROP TABLE items; --",
  "%00",
  "a".repeat(300)
];
var STARTED_FROM = ["own", "english", "empty"];
var KINDS = ["stale", "invalid", "in-use", "not-found", "forbidden", "failed"];
var LAYOUT_KINDS = ["stale", "invalid", "not-found", "forbidden", "failed"];
var describeValue = (value) => {
  try {
    return JSON.stringify(value) ?? String(value);
  } catch {
    return String(value);
  }
};
var isRefusal = (value) => !!value && typeof value === "object" && value.ok === false && KINDS.includes(value.kind);
async function answer(what, call2) {
  try {
    return await call2();
  } catch (error) {
    const text = error instanceof Error ? error.message : String(error);
    throw new Error(
      `${what} returned a raw error instead of a typed refusal: "${text}". Catch it and answer { ok: false, kind: '${KINDS.join("' | '")}' }.`,
      { cause: error }
    );
  }
}
function expectRefusal(what, value, kind) {
  if (!isRefusal(value)) {
    throw new Error(
      `${what} must answer a typed refusal { ok: false, kind: '${kind ?? KINDS.join("' | '")}' }, but answered ${describeValue(value)}.`
    );
  }
  if (kind && value.kind !== kind) {
    throw new Error(`${what} must answer the refusal "${kind}", but answered "${value.kind}".`);
  }
  return value;
}
function runCmsConformance(options) {
  const globals = globalThis;
  const runner = options.runner ?? (globals.describe && globals.it ? { describe: globals.describe, it: globals.it } : void 0);
  if (!runner) {
    throw new Error(
      "runCmsConformance needs a test runner: call it where `describe` and `it` are global (Jest, or Vitest with `globals: true`), or pass `runner: { describe, it }`."
    );
  }
  const { describe, it } = runner;
  const { source, unauthorized, words, languages, itemId, reads } = options;
  const missingItemId = options.missingItemId ?? "conformance-missing-item";
  const locale = options.locale ?? languages[0] ?? "en";
  describe("CMS conformance", () => {
    describe("refusals", () => {
      it("answers not-found, typed, for an item that does not exist", async () => {
        const value = await answer(
          "load of a missing item",
          () => source.load(missingItemId, languages[0] ?? "en")
        );
        expectRefusal("load of a missing item", value, "not-found");
      });
      for (const [kind, provoke] of Object.entries(options.refusals ?? {})) {
        it(`answers the typed refusal "${kind}"`, async () => {
          const value = await answer(`the "${kind}" call`, provoke);
          expectRefusal(`The "${kind}" call`, value, kind);
        });
      }
      it("has a sentence on the screen for every refusal kind", () => {
        const samples = [
          { ok: false, kind: "stale", newerVersion: 2, changedBy: null },
          { ok: false, kind: "invalid", issues: [{ path: "title", message: "Required" }] },
          { ok: false, kind: "in-use", places: [] },
          { ok: false, kind: "not-found" },
          { ok: false, kind: "forbidden" },
          { ok: false, kind: "failed" }
        ];
        for (const sample of samples) {
          let text;
          try {
            text = refusalText(sample, words);
          } catch (error) {
            throw new Error(
              `The words cannot say the refusal "${sample.kind}": ${error.message}`,
              { cause: error }
            );
          }
          if (typeof text !== "string" || !text.trim()) {
            throw new Error(`The words give no sentence for the refusal "${sample.kind}".`);
          }
        }
      });
    });
    describe("the role check comes before any read", () => {
      const calls = [
        ["load", (target) => target.load(itemId, languages[0] ?? "en")],
        ["saveDraft", (target) => target.saveDraft(itemId, languages[0] ?? "en", {}, null)],
        ["publish", (target) => target.publish(itemId, languages[0] ?? "en", 1)],
        ...source.remove ? [["remove", (target) => target.remove?.(itemId)]] : []
      ];
      for (const [name, call2] of calls) {
        it(`${name}: a caller without the role is forbidden and nothing is read`, async () => {
          const before = reads();
          const value = await answer(`${name} without the role`, () => call2(unauthorized));
          expectRefusal(`${name} without the role`, value, "forbidden");
          const extra = reads() - before;
          if (extra !== 0) {
            throw new Error(
              `${name} without the role read the data ${extra} time(s) before refusing. Check the role first, then read.`
            );
          }
        });
      }
    });
    describe("a malformed id does not read", () => {
      for (const id of MALFORMED_IDS) {
        it(`load of ${JSON.stringify(id.length > 24 ? `${id.slice(0, 24)}\u2026` : id)}`, async () => {
          const before = reads();
          const value = await answer(
            "load of a malformed id",
            () => source.load(id, languages[0] ?? "en")
          );
          expectRefusal("load of a malformed id", value, "not-found");
          const extra = reads() - before;
          if (extra !== 0) {
            throw new Error(
              `load of a malformed id read the data ${extra} time(s). Check the id's shape first, then read.`
            );
          }
        });
      }
    });
    describe("optional parts", () => {
      it("preview is a function, or absent so the panel has no Preview button", () => {
        const preview = source.preview;
        if (preview !== void 0 && typeof preview !== "function") {
          throw new Error(
            `preview must be a function or left out (the panel hides its button when it is absent), but is ${describeValue(preview)}.`
          );
        }
      });
      it("assets is a source with loadAssets, or absent so image fields have no library", () => {
        const assets = source.assets;
        if (assets === void 0) return;
        if (!assets || typeof assets !== "object" || typeof assets.loadAssets !== "function") {
          throw new Error(
            `assets must be a source with a loadAssets function or left out, but is ${describeValue(assets)}.`
          );
        }
      });
      it("remove is a function, or absent so the panel has no Delete button", () => {
        const remove = source.remove;
        if (remove !== void 0 && typeof remove !== "function") {
          throw new Error(
            `remove must be a function or left out, but is ${describeValue(remove)}.`
          );
        }
      });
    });
    describe("load", () => {
      for (const language of languages) {
        it(`reports the language and where it started from, for "${language}"`, async () => {
          const value = await answer(`load for "${language}"`, () => source.load(itemId, language));
          if (isRefusal(value)) {
            throw new Error(
              `load for "${language}" of the item ${JSON.stringify(itemId)} was refused with "${value.kind}"; the conformance item must be one the caller can load.`
            );
          }
          const result = value;
          if (result?.ok !== true || !result.value) {
            throw new Error(
              `load for "${language}" must answer { ok: true, value }, but answered ${describeValue(value)}.`
            );
          }
          if (result.value.language !== language) {
            throw new Error(
              `load for "${language}" answered the language ${describeValue(result.value.language)}.`
            );
          }
          if (!STARTED_FROM.includes(result.value.startedFrom)) {
            throw new Error(
              `load for "${language}" must say where it started from (startedFrom: ${STARTED_FROM.map((s) => `'${s}'`).join(" | ")}), but gave ${describeValue(result.value.startedFrom)}.`
            );
          }
        });
      }
      if (options.untranslated) {
        const { language, itemId: untranslatedId = itemId } = options.untranslated;
        it(`a language with no entry ("${language}") reports where it started from`, async () => {
          const value = await answer(
            `load for "${language}"`,
            () => source.load(untranslatedId, language)
          );
          const result = value;
          if (result?.ok !== true || !result.value) {
            throw new Error(
              `load for "${language}" must answer { ok: true, value }, but answered ${describeValue(value)}.`
            );
          }
          if (result.value.startedFrom === "own") {
            throw new Error(
              `"${language}" has no entry, but load said startedFrom 'own'. It must say 'english' or 'empty', so the panel can tell the editor.`
            );
          }
          if (!STARTED_FROM.includes(result.value.startedFrom)) {
            throw new Error(
              `load for "${language}" gave an unknown startedFrom ${describeValue(result.value.startedFrom)}.`
            );
          }
        });
      }
    });
    describe("words", () => {
      it("are a complete translation", () => {
        assertCompleteWords(words, locale, { allowSameAsEnglish: options.allowSameAsEnglish });
      });
      it("name every language of the tabs", () => {
        const names = words.languages ?? {};
        const nameless = languages.filter(
          (language) => typeof names[language] !== "string" || !names[language].trim()
        );
        if (nameless.length) {
          throw new Error(
            `words.languages has no name for ${nameless.map((language) => `"${language}"`).join(", ")}.`
          );
        }
      });
    });
    if (options.layout) registerLayoutConformance(runner, options.layout, reads, locale);
    if (options.changeLog) registerChangeLogConformance(runner, options.changeLog, reads, locale);
  });
}
function registerLayoutConformance({ describe, it }, layout, reads, defaultLocale) {
  const { source, unauthorized, words, pageKey } = layout;
  const expectLayoutRefusal = (what, value, kind) => {
    const refusal = expectRefusal(what, value, kind);
    if (!LAYOUT_KINDS.includes(refusal.kind)) {
      throw new Error(
        `${what} answered "${refusal.kind}", which the layout panel has no words for.`
      );
    }
  };
  describe("layout", () => {
    describe("refusals", () => {
      const { missingPageKey } = layout;
      if (missingPageKey !== void 0) {
        it("answers not-found, typed, for a page that does not exist", async () => {
          const value = await answer(
            "layout load of a missing page",
            () => source.load(missingPageKey)
          );
          expectLayoutRefusal("layout load of a missing page", value, "not-found");
        });
      }
      for (const [kind, provoke] of Object.entries(layout.refusals ?? {})) {
        it(`answers the typed refusal "${kind}"`, async () => {
          const value = await answer(`the layout "${kind}" call`, provoke);
          expectLayoutRefusal(`The layout "${kind}" call`, value, kind);
        });
      }
      it("has a sentence on the screen for every refusal kind", () => {
        const samples = [
          { ok: false, kind: "stale", newerVersion: 2, changedBy: null },
          {
            ok: false,
            kind: "invalid",
            issues: [
              {
                path: "sections.0",
                code: "layout-slot-min",
                params: { section: "s", slot: "s", count: 0, min: 1 }
              }
            ]
          },
          { ok: false, kind: "not-found" },
          { ok: false, kind: "forbidden" },
          { ok: false, kind: "failed" }
        ];
        for (const sample of samples) {
          let text;
          try {
            text = layoutRefusalText(sample, words);
          } catch (error) {
            throw new Error(
              `The layout words cannot say the refusal "${sample.kind}": ${error.message}`,
              { cause: error }
            );
          }
          if (typeof text !== "string" || !text.trim()) {
            throw new Error(`The layout words give no sentence for the refusal "${sample.kind}".`);
          }
        }
      });
    });
    describe("the role check comes before any read", () => {
      const calls = [
        ["load", (target) => target.load(pageKey)],
        ["saveDraft", (target) => target.saveDraft(pageKey, [], null)],
        ["publish", (target) => target.publish(pageKey, 1)]
      ];
      if (source.createBlock) {
        calls.push(["createBlock", (target) => target.createBlock?.(pageKey, "conformance")]);
      }
      if (source.reusableItems) {
        calls.push([
          "reusableItems",
          (target) => target.reusableItems?.(pageKey, ["conformance"], "")
        ]);
      }
      for (const [name, call2] of calls) {
        it(`${name}: a caller without the role is forbidden and nothing is read`, async () => {
          const before = reads();
          const value = await answer(`layout ${name} without the role`, () => call2(unauthorized));
          expectLayoutRefusal(`layout ${name} without the role`, value, "forbidden");
          const extra = reads() - before;
          if (extra !== 0) {
            throw new Error(
              `layout ${name} without the role read the data ${extra} time(s) before refusing. Check the role first, then read.`
            );
          }
        });
      }
    });
    describe("a malformed page key does not read", () => {
      for (const key of MALFORMED_IDS) {
        it(`load of ${JSON.stringify(key.length > 24 ? `${key.slice(0, 24)}\u2026` : key)}`, async () => {
          const before = reads();
          const value = await answer("layout load of a malformed key", () => source.load(key));
          expectLayoutRefusal("layout load of a malformed key", value, "not-found");
          const extra = reads() - before;
          if (extra !== 0) {
            throw new Error(
              `layout load of a malformed key read the data ${extra} time(s). Check the key's shape first, then read.`
            );
          }
        });
      }
    });
    describe("optional parts", () => {
      for (const name of ["reusableItems", "createBlock"]) {
        it(`${name} is a function, or absent so the panel leaves it out`, () => {
          const part = source[name];
          if (part !== void 0 && typeof part !== "function") {
            throw new Error(
              `${name} must be a function or left out, but is ${describeValue(part)}.`
            );
          }
        });
      }
    });
    describe("load", () => {
      it("answers the page asked for, with its sections and the version they are on", async () => {
        const value = await answer("layout load", () => source.load(pageKey));
        if (isRefusal(value)) {
          throw new Error(
            `layout load of the page ${JSON.stringify(pageKey)} was refused with "${value.kind}"; the conformance page must be one the caller can load.`
          );
        }
        const result = value;
        if (result?.ok !== true || !result.value) {
          throw new Error(
            `layout load must answer { ok: true, value }, but answered ${describeValue(value)}.`
          );
        }
        if (result.value.pageKey !== pageKey) {
          throw new Error(
            `layout load of ${JSON.stringify(pageKey)} answered the page ${describeValue(result.value.pageKey)}.`
          );
        }
        if (!Array.isArray(result.value.sections)) {
          throw new Error(
            `layout load must answer the sections as a list, but gave ${describeValue(result.value.sections)}.`
          );
        }
        const base = result.value.baseVersion;
        if (base !== null && typeof base !== "number") {
          throw new Error(
            `layout load must answer baseVersion as a number or null, but gave ${describeValue(base)}.`
          );
        }
      });
    });
    describe("words", () => {
      it("are a complete translation", () => {
        assertCompleteWords(words, layout.locale ?? defaultLocale, {
          contract: "layout-panel",
          allowSameAsEnglish: layout.allowSameAsEnglish
        });
      });
    });
  });
}
async function settleCall(call2) {
  try {
    return { value: await call2() };
  } catch (error) {
    return { error: error ?? new Error("rejected") };
  }
}
function registerChangeLogConformance({ describe, it }, changeLog, reads, defaultLocale) {
  const { load, unauthorized, words } = changeLog;
  const first = { page: 1, pageSize: 25 };
  describe("change log", () => {
    it("a caller without the role is refused and nothing is read", async () => {
      const before = reads();
      const outcome = await settleCall(() => unauthorized(first));
      if (!("error" in outcome)) {
        throw new Error(
          `change log load without the role must reject, but answered ${describeValue(outcome.value)}.`
        );
      }
      const extra = reads() - before;
      if (extra !== 0) {
        throw new Error(
          `change log load without the role read the data ${extra} time(s) before refusing. Check the role first, then read.`
        );
      }
    });
    describe("a request that is not valid is rejected and reads nothing", () => {
      const requests = [
        ["page 0", { page: 0, pageSize: 25 }],
        ["a page size of 100000", { page: 1, pageSize: 1e5 }],
        ["an action the log does not know", { page: 1, pageSize: 25, action: "drop_table" }],
        ["a date that is no date", { page: 1, pageSize: 25, from: "yesterday-ish" }]
      ];
      for (const [name, request] of requests) {
        it(name, async () => {
          const before = reads();
          const outcome = await settleCall(() => load(request));
          if (!("error" in outcome)) {
            throw new Error(
              `change log load of ${name} must reject, but answered ${describeValue(outcome.value)}.`
            );
          }
          const extra = reads() - before;
          if (extra !== 0) {
            throw new Error(
              `change log load of ${name} read the data ${extra} time(s). Check the request first, then read.`
            );
          }
        });
      }
    });
    describe("load", () => {
      it("answers a page of entries with the total, and no more entries than asked for", async () => {
        const result = await load({ page: 1, pageSize: 1 });
        if (!result || !Array.isArray(result.entries) || typeof result.total !== "number") {
          throw new Error(
            `change log load must answer { entries, total }, but answered ${describeValue(result)}.`
          );
        }
        if (result.entries.length > 1) {
          throw new Error(
            `change log load asked for 1 entry answered ${result.entries.length}: the database must page, not the page.`
          );
        }
        if (result.total < result.entries.length) {
          throw new Error("change log load answered a total smaller than the entries it gave.");
        }
        for (const entry of result.entries) {
          const known = CMS_CHANGE_LOG_ACTION_KEYS.includes(entry.action);
          if (typeof entry.id !== "number" && typeof entry.id !== "string" || typeof entry.at !== "string" || Number.isNaN(Date.parse(entry.at)) || !known) {
            throw new Error(
              `change log load gave an entry that is not one (an id, an ISO time and a known action are needed): ${describeValue(entry)}.`
            );
          }
          const action = entry.action;
          const shown = (CMS_CHANGE_LOG_FACTS[action] ?? []).map((fact) => fact.detail);
          const quiet = CMS_CHANGE_LOG_DETAIL_NOT_SHOWN[action] ?? [];
          const unknown = Object.keys(entry.detail ?? {}).filter(
            (key) => !shown.includes(key) && !quiet.includes(key)
          );
          if (unknown.length) {
            throw new Error(
              `change log entry of kind ${entry.action} has detail keys the log has no label for (they are not shown): ${unknown.join(", ")}. Add them to CMS_CHANGE_LOG_FACTS with a word each.`
            );
          }
        }
      });
    });
    describe("words", () => {
      it("have a sentence for every kind of change the log knows", () => {
        const missing = CMS_CHANGE_LOG_ACTION_KEYS.filter(
          (key) => typeof words.actions?.[key] !== "string" || !words.actions[key].trim()
        );
        if (missing.length) {
          throw new Error(
            `change log words have no sentence for: ${missing.join(", ")}. Build them with createCmsChangeLogWords from a catalog that has them.`
          );
        }
      });
      it("have a label for every fact the entry drawer can show", () => {
        const missing = CMS_CHANGE_LOG_FACT_KEYS.filter(
          (key) => typeof words.entry?.facts?.[key] !== "string" || !words.entry.facts[key].trim()
        );
        if (missing.length) {
          throw new Error(
            `change log words have no label for the fact(s): ${missing.join(", ")}. Build them with createCmsChangeLogWords from a catalog that has changeLog.entry.facts.`
          );
        }
      });
      it("are a complete translation", () => {
        assertCompleteWords(words, changeLog.locale ?? defaultLocale, {
          english: createCmsChangeLogWords(en),
          allowSameAsEnglish: changeLog.allowSameAsEnglish
        });
      });
    });
  });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  runCmsConformance
});
//# sourceMappingURL=cms-conformance.cjs.map