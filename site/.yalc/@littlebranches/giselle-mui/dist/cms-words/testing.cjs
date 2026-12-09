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

// src/cms-words-testing-index.ts
var cms_words_testing_index_exports = {};
__export(cms_words_testing_index_exports, {
  assertCompleteWords: () => assertCompleteWords
});
module.exports = __toCommonJS(cms_words_testing_index_exports);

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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  assertCompleteWords
});
//# sourceMappingURL=testing.cjs.map