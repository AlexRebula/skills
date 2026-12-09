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

// src/cms-words-index.ts
var cms_words_index_exports = {};
__export(cms_words_index_exports, {
  createAuditLogWords: () => createAuditLogWords,
  createCmsChangeLogWords: () => createCmsChangeLogWords,
  createCmsItemEditorWords: () => createCmsItemEditorWords,
  createCmsItemPanelWords: () => createCmsItemPanelWords,
  createCmsLayoutPanelWords: () => createCmsLayoutPanelWords,
  createCreatePageDialogWords: () => createCreatePageDialogWords,
  createItemDetailsWords: () => createItemDetailsWords,
  createMediaLibraryWords: () => createMediaLibraryWords,
  createMembersBoardWords: () => createMembersBoardWords,
  createPageDetailsFormWords: () => createPageDetailsFormWords,
  createPageItemActionsWords: () => createPageItemActionsWords,
  createPageListWords: () => createPageListWords,
  createTimelineBoardWords: () => createTimelineBoardWords
});
module.exports = __toCommonJS(cms_words_index_exports);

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
var createCmsItemPanelWords = createCmsItemEditorWords;
function createPageItemActionsWords(catalog, { locale = "en" } = {}) {
  const { text } = catalogReader(catalog, locale);
  return {
    unpublish: text("pageActions.unpublish"),
    unpublishing: text("pageActions.unpublishing"),
    unpublished: text("pageActions.unpublished"),
    rename: text("pageActions.rename"),
    renameTitle: text("pageActions.renameTitle"),
    slugLabel: text("pageActions.slugLabel"),
    address: text("pageActions.address"),
    redirectNote: (oldSlug) => text("pageActions.redirectNote", { slug: oldSlug }),
    renameConfirm: text("pageActions.renameConfirm"),
    renaming: text("pageActions.renaming"),
    slugRequired: text("pageActions.slugRequired"),
    slugFormat: text("pageActions.slugFormat"),
    slugTooLong: (max) => text("pageActions.slugTooLong", { max }),
    slugSame: text("pageActions.slugSame"),
    delete: text("pageActions.delete"),
    deleteTitle: text("pageActions.deleteTitle"),
    deleteMessage: (slug) => slug === null ? text("pageActions.deleteMessageNoAddress") : text("pageActions.deleteMessage", { slug }),
    deleteConfirm: text("pageActions.deleteConfirm"),
    deleting: text("pageActions.deleting"),
    cancel: text("pageActions.cancel"),
    failed: text("pageActions.failed")
  };
}
function createPageDetailsFormWords(catalog, { locale = "en" } = {}) {
  const { text, plural } = catalogReader(catalog, locale);
  const { uploadFailed: _uploadFailed, ...assets } = assetWords(text);
  return {
    languages: { ...catalog.languages },
    title: (language) => text("pageDetails.title", { language }),
    description: (language) => text("pageDetails.description", { language }),
    shareImage: text("pageDetails.shareImage"),
    shareImageHelp: text("pageDetails.shareImageHelp"),
    shareImageAlt: (language) => text("pageDetails.shareImageAlt", { language }),
    shareImageAltHelp: text("pageDetails.shareImageAltHelp"),
    required: (label) => text("pageDetails.required", { label }),
    tooLong: (label, max) => plural("checks.tooLong", max, { label }),
    save: text("pageDetails.save"),
    saving: text("pageDetails.saving"),
    saved: text("pageDetails.saved"),
    invalidFields: text("invalidFields"),
    assets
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
function createCreatePageDialogWords(catalog, { locale = "en" } = {}) {
  const { text, plural } = catalogReader(catalog, locale);
  return {
    dialogTitle: text("pages.dialogTitle"),
    title: text("pages.title"),
    slug: text("pages.slug"),
    slugHelp: (slug) => text("pages.slugHelp", { slug }),
    create: text("pages.create"),
    creating: text("pages.creating"),
    cancel: text("pages.cancel"),
    required: (label) => text("pages.required", { label }),
    tooLong: (label, max) => plural("checks.tooLong", max, { label }),
    slugFormat: text("pages.slugFormat"),
    slugReserved: (slug) => text("pages.slugReserved", { slug }),
    slugTaken: (slug) => text("pages.slugTaken", { slug }),
    pageKeyTaken: (pageKey) => text("pages.pageKeyTaken", { pageKey }),
    refused: text("pages.refused"),
    failed: text("pages.failed")
  };
}
function createPageListWords(catalog, { locale = "en" } = {}) {
  const { text } = catalogReader(catalog, locale);
  return {
    title: text("pages.title"),
    slug: text("pages.slug"),
    status: text("pages.status"),
    updated: text("pages.updated"),
    published: (version) => text("pages.published", { version }),
    draft: text("pages.draft"),
    noAddress: text("pages.noAddress"),
    details: text("pages.details"),
    empty: text("pages.empty"),
    rowMenu: text("pages.rowMenu"),
    openLayout: text("pages.openLayout"),
    table: pageTableWords(text)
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
function createAuditLogWords(catalog, { locale = "en" } = {}) {
  const { text } = catalogReader(catalog, locale);
  return auditLogWords(text);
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
function createTimelineBoardWords(catalog, { locale = "en", overrides = {} } = {}) {
  const { text } = catalogReader(catalog, locale);
  const t = (key, params) => text(`board.${key}`, params);
  const base = pageTableWords(text, "pages.table");
  const { columns, table, ...list } = overrides.list ?? {};
  return {
    views: {
      label: t("views.label"),
      list: t("views.list"),
      timeline: t("views.timeline"),
      board: t("views.board"),
      ...overrides.views
    },
    list: {
      columns: {
        title: t("columns.title"),
        lane: t("columns.lane"),
        date: t("columns.date"),
        steps: t("columns.steps"),
        ...columns
      },
      detailsLabel: t("detailsLabel"),
      reorder: t("reorder"),
      reorderHint: t("reorderHint"),
      reorderSorted: t("reorderSorted"),
      ...list,
      table: {
        ...base,
        empty: t("table.empty"),
        hint: t("table.hint"),
        noMatches: t("table.noMatches"),
        rowsPerPage: t("table.rowsPerPage"),
        toolbar: { ...base.toolbar, searchPlaceholder: t("table.searchPlaceholder") },
        ...table
      }
    },
    panel: { menu: t("menu"), ...overrides.panel },
    editor: {
      addPhase: t("addPhase"),
      newPhaseTitle: t("newPhaseTitle"),
      removePhase: t("removePhase"),
      removeLabel: ({ title }) => t("removeLabel", { title }),
      removed: ({ title }) => t("removed", { title }),
      removedMany: ({ count }) => t("removedMany", { count }),
      // the second line of the floating bar: said only when rows go with the ticked ones
      selectionNote: ({ count }) => count > 0 ? t("selectionNote", { count }) : void 0,
      undo: t("undo"),
      removedDone: t("removedDone"),
      retry: t("retry"),
      failed: t("failed"),
      invalidDate: t("invalidDate"),
      dismiss: t("dismiss"),
      ...overrides.editor
    }
  };
}
function createMembersBoardWords(catalog, { locale = "en" } = {}) {
  const { text } = catalogReader(catalog, locale);
  const t = (key, params) => text(`members.${key}`, params);
  return {
    columns: {
      name: t("columns.name"),
      email: t("columns.email"),
      role: t("columns.role"),
      state: t("columns.state")
    },
    roles: { owner: t("roles.owner"), editor: t("roles.editor"), member: t("roles.member") },
    states: { invited: t("states.invited"), active: t("states.active") },
    detailsLabel: t("detailsLabel"),
    roleLabel: t("roleLabel"),
    invite: {
      owner: t("invite.owner"),
      editor: t("invite.editor"),
      member: t("invite.member")
    },
    inviteEmail: t("inviteEmail"),
    empty: t("empty"),
    invalidEmail: t("invalidEmail"),
    alreadyMember: t("alreadyMember"),
    lastOwner: t("lastOwner"),
    remove: t("remove"),
    removeLabel: (name) => t("removeLabel", { name }),
    removed: (name) => t("removed", { name }),
    removedDone: t("removedDone"),
    undo: t("undo"),
    retry: t("retry"),
    dismiss: t("dismiss"),
    failed: t("failed"),
    menu: t("menu"),
    save: t("save"),
    cancel: t("cancel"),
    saving: t("saving"),
    saved: t("saved"),
    invalid: t("invalid"),
    yes: text("booleans.true"),
    no: text("booleans.false"),
    table: (() => {
      const base = pageTableWords(text, "pages.table");
      return {
        ...base,
        hint: t("table.hint"),
        noMatches: t("table.noMatches"),
        rowsPerPage: t("table.rowsPerPage"),
        toolbar: { ...base.toolbar, searchPlaceholder: t("table.searchPlaceholder") }
      };
    })()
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
function sizeWords(text) {
  return (bytes) => bytes < 1024 * 1024 ? text("media.fileSizeKb", { value: Math.max(1, Math.round(bytes / 1024)) }) : text("media.fileSizeMb", { value: String(Math.round(bytes / (1024 * 1024) * 10) / 10) });
}
function createMediaLibraryWords(catalog, { locale = "en" } = {}) {
  const { text, plural } = catalogReader(catalog, locale);
  const named = (key) => (name) => text(key, { name });
  return {
    empty: text("media.empty"),
    unnamed: text("media.unnamed"),
    kindLabel: text("media.kindLabel"),
    columns: {
      preview: text("media.columns.preview"),
      name: text("media.columns.name"),
      size: text("media.columns.size"),
      usage: text("media.columns.usage"),
      alt: text("media.columns.alt")
    },
    dimensions: (width, height) => text("media.dimensions", { width, height }),
    fileSize: sizeWords(text),
    usedOn: (count) => plural("usedOn", count),
    altMissing: text("media.altMissing"),
    altSet: (languages) => text("media.altSet", { languages }),
    fields: {
      preview: text("media.fields.preview"),
      file: text("media.fields.file"),
      replace: text("media.fields.replace"),
      replaceHelp: text("media.fields.replaceHelp"),
      usages: text("media.fields.usages")
    },
    altHelp: text("media.altHelp"),
    altField: (language) => text("media.altField", { language }),
    altSave: text("media.altSave"),
    altSaving: text("media.altSaving"),
    altCancel: text("media.altCancel"),
    altSaved: text("media.altSaved"),
    altFailed: text("media.altFailed"),
    invalid: text("media.invalid"),
    tooLong: (label, max) => plural("checks.tooLong", max, { label }),
    replacing: text("media.replacing"),
    replaced: text("media.replaced"),
    replaceFailed: text("media.replaceFailed"),
    wrongType: (file, allowed) => text("assets.wrongType", { name: file.name, allowed }),
    tooLarge: (file, size, max) => text("assets.tooLarge", { name: file.name, size, max }),
    usagesLoading: text("media.usagesLoading"),
    usagesFailed: text("media.usagesFailed"),
    kinds: {
      item: text("media.kinds.item"),
      layout: text("media.kinds.layout"),
      page: text("media.kinds.page")
    },
    inPublished: text("media.inPublished"),
    inNewest: text("media.inNewest"),
    inHistory: text("media.inHistory"),
    menu: text("media.menu"),
    delete: named("media.delete"),
    deleteImage: text("media.deleteImage"),
    removing: named("media.removing"),
    removingMany: (count) => plural("media.removingMany", count),
    undo: text("undo"),
    deleted: text("media.deleted"),
    deletedFileKept: text("media.deletedFileKept"),
    deleteInUse: text("media.deleteInUse"),
    deleteFailed: text("media.deleteFailed"),
    retry: text("media.retry"),
    dismiss: text("media.dismiss"),
    table: pageTableWords(text, "media.table"),
    languages: { ...catalog.languages }
  };
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  createAuditLogWords,
  createCmsChangeLogWords,
  createCmsItemEditorWords,
  createCmsItemPanelWords,
  createCmsLayoutPanelWords,
  createCreatePageDialogWords,
  createItemDetailsWords,
  createMediaLibraryWords,
  createMembersBoardWords,
  createPageDetailsFormWords,
  createPageItemActionsWords,
  createPageListWords,
  createTimelineBoardWords
});
//# sourceMappingURL=cms-words.cjs.map