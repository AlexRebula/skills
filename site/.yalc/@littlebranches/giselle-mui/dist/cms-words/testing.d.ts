/** One picture in the site's library. */
interface AssetOption {
    /** What the content stores to point at it. */
    id: string;
    /** Where the picture can be loaded from, for the preview. */
    url: string;
    /** A name to find it by. */
    label?: string | null;
    /** The MIME type, such as `image/webp`. */
    mime?: string;
    bytes?: number;
    width?: number | null;
    height?: number | null;
}
/** The words of the picker. Any left out are English. */
interface AssetPickerLabels {
    choose: string;
    /** The name of the drop zone for screen readers. */
    upload: string;
    /** Shown in the drop zone. */
    dropHint: string;
    remove: string;
    uploading: string;
    /** Shown in place of the picture when there is none. */
    none: string;
    dialogTitle: string;
    dialogCancel: string;
    loading: string;
    loadFailed: string;
    /** Shown in place of the picture when a value is stored but no such picture is in the library. */
    notFound: (id: string) => string;
    /** Shown in place of the picture when the library has it but its address is not one an image may load. */
    unsafeAddress: string;
    empty: string;
    /** The accessible name of one picture in the library. */
    pick: (asset: AssetOption) => string;
    /** The alternative text of the preview. */
    current: string;
    /** Shown under a picture that is still stored as a path, not as an asset of the library. */
    legacyPath: (path: string) => string;
    /** A file of a type the library does not take; `allowed` is the list of types in words. */
    wrongType: (file: File, allowed: string) => string;
    /** A file larger than the limit; both sizes in words. */
    tooLarge: (file: File, size: string, max: string) => string;
}

/** The words of `useAssetSource`: the picker's own, plus what is shown when an upload fails. */
interface AssetSourceLabels extends AssetPickerLabels {
    /** Shown when preparing, sending or registering an upload fails for any reason. */
    uploadFailed: string;
}

/** The words of the item reference pickers. Any left out are English. */
interface ItemRefPickerLabels {
    search: string;
    noOptions: string;
    loading: string;
    change: string;
    /** Leaves the search box opened by Change without picking. */
    cancel: string;
    remove: string;
    /** The accessible name of the open link. */
    open: (title: string) => string;
    /** The words on the open link. */
    openButton: string;
    draft: string;
    published: string;
    /** A stored reference whose item is not found. */
    unknown: (id: string) => string;
    /** A stored reference whose lookup failed (the item may still exist). */
    loadFailed: (id: string) => string;
    /** Shown when nothing is picked. */
    none: string;
    /** The search box of a list. */
    add: (label: string) => string;
    dragHandle: (title: string) => string;
    moveUp: (title: string) => string;
    moveDown: (title: string) => string;
    removeItem: (title: string) => string;
    full: (max: number) => string;
    atMinimum: (min: number) => string;
    moved: (title: string, position: number, total: number) => string;
    /** The button that opens the field for editing in view mode. */
    edit: (label: string) => string;
}

/** The words of a gallery field. Left out, they are English. */
interface GalleryLabels {
    /** The drop zone's text. */
    dropTitle: string;
    /**
     * The words shown on the boxes of a row: the description, the title, the caption, the credit's words and the credit's
     * link. Short, because the border of a box cuts a long floating label.
     */
    altField: string;
    titleField: string;
    captionField: string;
    creditField: string;
    creditLinkField: string;
    /** What the text box of image `position` (1-based) is called for assistive technology; it names its image. */
    altLabel: (position: number) => string;
    /**
     * @deprecated The move up and move down buttons are gone: a row is moved by its handle (dragged, or with Alt+ArrowUp and
     * Alt+ArrowDown). Kept so a consumer that sets it still compiles; it is no longer used.
     */
    moveUp: (position: number) => string;
    /** The name of the handle that drags the row of image `position` (1-based). */
    dragHandle: (position: number) => string;
    /** @deprecated See `moveUp`: no longer used. */
    moveDown: (position: number) => string;
    /** The hint of the handle, shown on hover and focus: how a row is moved. */
    dragHint: string;
    remove: (position: number) => string;
    /** The names of the optional text boxes of image `position` (1-based): its title, caption, the words of its credit and the credit's link. */
    titleLabel: (position: number) => string;
    captionLabel: (position: number) => string;
    creditLabel: (position: number) => string;
    creditLinkLabel: (position: number) => string;
    /**
     * What a row says when its image has no description yet (a freshly dropped file), in place of the description.
     */
    descriptionMissing: string;
    /** What the thumbnail of image `position` is called for assistive technology: it shows a larger picture when hovered or focused. */
    thumbnailLabel: (position: number) => string;
    /** The names of the button that opens the row of image `position` for editing, and the one that closes it. */
    expandRow: (position: number) => string;
    collapseRow: (position: number) => string;
    /** Said, politely, after an image is removed, with the button that brings it back. */
    removedNotice: string;
    undoRemoval: string;
    /** Shown while a file is uploading. */
    uploading: string;
    /** Why saving is refused when an image has no description. */
    altRequired: string;
    /** Why saving is refused when a credit lacks its words or its link, or its link is not an `http` or `https` address. */
    creditInvalid: string;
    /** Why saving is refused with fewer than `min` images. */
    minItems: (min: number) => string;
    /** Why a drop is cut short, and saving refused, with more than `max` images. */
    maxItems: (max: number) => string;
}

/** The words of a list field. Each takes the row's title or the item's label where it names one. */
interface ListFieldLabels {
    /** The names of a row's line that opens and closes it. */
    expandRow: (rowTitle: string) => string;
    collapseRow: (rowTitle: string) => string;
    /** The add button. */
    add: (itemLabel: string) => string;
    dragHandle: (rowTitle: string) => string;
    moveUp: (rowTitle: string) => string;
    moveDown: (rowTitle: string) => string;
    remove: (rowTitle: string) => string;
    /** Shown under the list while it is full. */
    full: (max: number) => string;
    /** Shown under the list while no row can be removed. */
    atMinimum: (min: number) => string;
    /** The check's message when the list has too few rows. */
    tooFew: (min: number) => string;
    /** The check's message when the list has too many rows. */
    tooMany: (max: number) => string;
    /** The check's message when a choice field holds a value that is not among its options (also used by select, radio, country and the multi-choice types). */
    notAnOption: (value: string) => string;
    /** Announced after a move. */
    moved: (rowTitle: string, position: number, total: number) => string;
    added: (rowTitle: string) => string;
    removed: (rowTitle: string) => string;
    /** Shown in place of the rows when there are none. */
    empty: string;
    /** The button that opens the list for editing in view mode. */
    edit: (label: string) => string;
    /** The hint about moving with the keyboard. */
    keyboardHint: string;
}

/** The words of the delete button and its confirmation. Any left out are English. */
interface DynamicFormDeleteLabels {
    /** The Delete button. */
    delete?: string;
    /** The confirmation's title. */
    title?: string;
    /** The confirmation's text. */
    message?: string;
    /** The confirmation's button that deletes. */
    confirm?: string;
    /** The confirmation's button that keeps. */
    cancel?: string;
}

/** The words of the checks the adapter adds. Any left out are English. */
interface ContentFieldMessages {
    tooShort?: (label: string, min: number) => string;
    tooLong?: (label: string, max: number) => string;
    notUrl?: (label: string) => string;
    notNumber?: (label: string) => string;
    notWhole?: (label: string) => string;
    belowMin?: (label: string, min: number) => string;
    aboveMax?: (label: string, max: number) => string;
    invalidDate?: (label: string) => string;
    dateOutOfRange?: (label: string, min: string, max: string) => string;
    notAnOption?: (label: string) => string;
    /** A text, Markdown or web address (`url`) field holding only spaces. */
    blank?: (label: string) => string;
}

/**
 * Every word of the panel, and every one required: the panel hands words down to the forms, pickers and drawer, so a word left
 * out would let an English default reach the screen. Nested labels are required in full here, though the standalone
 * components they come from keep optional labels with English defaults.
 */
interface CmsItemEditorWords {
    /** The accessible name of the language tabs. */
    languageTabs: string;
    /** A language's name, by code. */
    languages: Record<string, string>;
    notTranslated: string;
    /** Shown instead of the form when every field of the item is hidden: the block has nothing to edit yet. */
    noContent: string;
    startedFromEnglish: string;
    startedEmpty: string;
    defaultImage: {
        title: string;
        alt: string;
    };
    loading: string;
    /**
     * Said above the item when it has not come after 15 seconds ("This is taking longer than usual"), with a button to try again (`reload`). The
     * bar is then gone and the panel usable. Left out, a slow load keeps the bar and says nothing more.
     */
    loadSlow?: string;
    /** The accessible name of the drawer's loading bar while the panel loads or saves ("Saving" in English). */
    loadingBar: string;
    status: {
        published: (version: number) => string;
        draft: (version: number) => string;
        none: string;
    };
    usedOn: (count: number) => string;
    saveDraft: string;
    savingDraft: string;
    /** The Preview button, beside Save draft and Publish. */
    preview: string;
    publish: string;
    publishing: string;
    /** Beside the form while the draft has edits the server has not seen. */
    unsaved: string;
    /** After Save draft succeeded. */
    draftSaved: string;
    /** After Publish succeeded. */
    published: string;
    /** The form's own message when one field's edit went into the draft. */
    changeAdded: string;
    /** The Undo button, beside the form while the draft has changes the editor can take back. */
    undo: string;
    /** Announced after Undo took a change back. */
    undone: string;
    /** The confirmation a field's effect preview asks before a change applies. */
    effectPreview: {
        title: string;
        confirm: string;
        cancel: string;
    };
    invalidFields: string;
    reload: string;
    /** A stale save: the newer version and who saved it (when known). */
    stale: (version: number, changedBy: string | null) => string;
    /** The start of an invalid refusal, before the fields it names. */
    invalid: string;
    /** Why a reference was refused. */
    referenceReasons: Record<'missing' | 'not-reusable' | 'cycle', string>;
    /** A refusal that has no detail of its own. */
    refusals: {
        forbidden: string;
        notFound: string;
        failed: string;
    };
    delete: Required<DynamicFormDeleteLabels>;
    whereUsed: {
        title: (itemTitle?: string) => string;
        message: (count: number) => string;
        open: (usage: {
            title: string;
        }) => string;
        page: string;
        block: string;
    };
    /** The words of the form's field checks. Every one is given, so no English default can reach the screen. */
    checks: Required<ContentFieldMessages>;
    /**
     * The words of every list: the add, move and remove buttons and their announcements, the limits, a row's title when it has none
     * (`row`), and the drag handle and its announcement for a list drawn as rows. Every one is given.
     */
    list: Omit<ListFieldLabels, 'edit'> & {
        row: (index: number) => string;
        dragHandle: (title: string) => string;
        pickedUp: (title: string) => string;
    };
    /** The words of the picture picker. Every one is given. */
    assets: AssetSourceLabels;
    /** The words of the reference pickers. Every one is given. */
    references: ItemRefPickerLabels;
    /** How a switch shows its value in view mode (`Yes` and `No`). */
    booleans: {
        true: string;
        false: string;
    };
    /** The help under a Markdown field. */
    markdownHelp: string;
    /** The words of a `gallery` field (drop zone, buttons, messages). Left out, English. */
    gallery?: Partial<GalleryLabels>;
}

/**
 * The words of the editor. Any left out are English. A block's row is an item reference's summary, so its words
 * (`unknown`, `open`, `openButton`, `draft`, `published`) are the item reference pickers' own.
 */
interface PageLayoutEditorLabels extends Pick<ItemRefPickerLabels, 'unknown' | 'open' | 'openButton' | 'draft' | 'published'> {
    sectionTitle: (template: string, position: number) => string;
    dragHandle: (title: string) => string;
    moveUp: (title: string) => string;
    moveDown: (title: string) => string;
    removeSection: (title: string) => string;
    sectionMoved: (title: string, position: number, total: number) => string;
    sectionAdded: (title: string) => string;
    sectionRemoved: (title: string) => string;
    /** @deprecated Not used: the drag is the browser's, with no spoken steps; the move is announced by `sectionMoved`. */
    dragPickedUp: (title: string, position: number, total: number) => string;
    dragOver: (title: string, position: number, total: number) => string;
    dragDroppedInPlace: (title: string, position: number, total: number) => string;
    dragCancelled: (title: string) => string;
    /** @deprecated Not used: the handle is moved by Alt+ArrowUp and Alt+ArrowDown (`aria-keyshortcuts`). */
    dragInstructions: string;
    addSection: string;
    chooseTemplate: string;
    noSections: string;
    addBlock: string;
    /** Shown beside a full slot's Add button. */
    slotFull: (max: number) => string;
    /** A slot below its minimum: publishing is blocked. */
    slotBelowMin: (slot: string, section: string, min: number, count: number) => string;
    emptySlot: string;
    removeBlock: (title: string) => string;
    /** The add-a-block dialog. */
    addBlockTitle: (slot: string) => string;
    blockType: string;
    createNew: (typeLabel: string) => string;
    pickExisting: string;
    searchExisting: string;
    noExisting: string;
    loading: string;
    /** Shown when creating a new block failed. */
    createFailed: (typeLabel: string) => string;
    cancel: string;
    saveDraft: string;
    publish: string;
    preview: string;
    /** Above the bar when publishing is blocked. */
    publishBlocked: string;
}

/** The values a coded issue is about (a section key, a slot key, a count), for its sentence. */
type CmsLayoutIssueParams = Record<string, string | number | boolean>;
/** The slot-rule codes the panel words itself (`words.issues`); any other code reads `words.issues.other`. */
type CmsLayoutIssueCode = 'layout-template-unknown' | 'layout-slot-unknown' | 'layout-item-missing' | 'layout-type-not-allowed' | 'layout-slot-max' | 'layout-slot-min' | 'layout-section-duplicate' | 'layout-invalid';
/**
 * Every word of the panel, and every one required, so a word left out is a type error instead of English on the screen.
 * The save model's words (status, unsaved, saved, published, stale, refusals) read as the item panel's do.
 */
interface CmsLayoutPanelWords {
    /** Every word of the layout editor inside the panel. */
    editor: PageLayoutEditorLabels;
    /** The accessible name of the placeholder while the layout loads. */
    loading: string;
    status: {
        published: (version: number) => string;
        draft: (version: number) => string;
        none: string;
    };
    /** Beside the editor while the layout has changes the server has not seen. */
    unsaved: string;
    /** After Save draft succeeded. */
    draftSaved: string;
    /** After Publish succeeded. */
    published: string;
    /** After a new block was made and put in its slot. */
    blockCreated: string;
    /** The button after `blockCreated` that saves the layout and opens the new block. */
    openNewBlock: string;
    /** The button of a stale save's notice that loads the newer version. */
    reload: string;
    /** A stale save: the newer version and who saved it (when known). */
    stale: (version: number, changedBy: string | null) => string;
    /** The start of an invalid refusal, before the problems it names. */
    invalid: string;
    /** A refusal that has no detail of its own. */
    refusals: {
        forbidden: string;
        notFound: string;
        failed: string;
    };
    /**
     * A coded issue of a refused save or publish, as a sentence. Each is given the issue's `params`, with `section` and
     * `slot` already put in words (the section's title, the slot's label); `other` is for a code the panel does not know.
     */
    issues: Record<CmsLayoutIssueCode, (params: CmsLayoutIssueParams) => string> & {
        other: string;
    };
}

interface AssertCompleteWordsOptions {
    /**
     * Words that are meant to read the same as in English (for example "OK"), by dotted path: `'preview'`,
     * `'delete.cancel'`, or a function-valued word such as `'list.moveUp'`.
     */
    allowSameAsEnglish?: string[];
}
/**
 * Throws, naming every key at fault, when the words are not a complete translation. Run it in your own app's test:
 *
 * ```ts
 * assertCompleteWords(createCmsItemEditorWords(sl, { locale: 'sl' }), 'sl');
 * ```
 *
 * It checks against the English pack: a key the words lack, a key they add, a word of the wrong kind (text where a
 * function belongs), a function that throws or returns something other than text, and, for a language that is not
 * English, a word identical to the English one (an English sentence left in a Slovenian screen). A function-valued
 * word is called with sample arguments, so the text it builds is checked too. Words you meant to keep identical go
 * in `allowSameAsEnglish`. `languages` may hold any set of languages; each one it shares with English is checked.
 * The layout panel's words are checked the same way with `{ contract: 'layout-panel' }`.
 */
declare function assertCompleteWords(words: CmsItemEditorWords, locale: string, options?: AssertCompleteWordsOptions & {
    contract?: 'item-panel';
}): void;
/**
 * The layout panel's words (`CmsLayoutPanelWords`), checked against the English pack's layout words with
 * `{ contract: 'layout-panel' }`.
 */
declare function assertCompleteWords(words: CmsLayoutPanelWords, locale: string, options: AssertCompleteWordsOptions & {
    contract: 'layout-panel';
}): void;
/**
 * The same check for the words of another component of the pack (`CreatePageDialog`, say): pass that component's
 * English words, built from the English catalog, as `english`.
 *
 * ```ts
 * assertCompleteWords(createCreatePageDialogWords(sl, { locale: 'sl' }), 'sl', {
 *   english: createCreatePageDialogWords(en),
 * });
 * ```
 */
declare function assertCompleteWords<Words extends object>(words: Words, locale: string, options: AssertCompleteWordsOptions & {
    english: Words;
}): void;

export { type AssertCompleteWordsOptions, assertCompleteWords };
