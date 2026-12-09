import { ComponentType, ReactNode } from 'react';
import { Dayjs } from 'dayjs';
import { Country } from 'react-phone-number-input';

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
/** Where the pictures come from and where a new one goes. The page owns both. */
interface AssetPickerSource {
    /** The pictures the library holds, newest first is a good order. Called when the library opens. */
    loadAssets: () => Promise<AssetOption[]>;
    /** Stores a new picture and registers it; returns it as the library now has it. Throw an `Error` to show its message. */
    onUpload?: (file: File) => Promise<AssetOption>;
    /** The address of a stored value that is not in the library list yet: an old path string, or an id. */
    resolveUrl?: (value: string) => string | undefined;
    /** Which stored values are asset ids; anything else is an old path. @default a value in UUID form */
    isAssetId?: (value: string) => boolean;
    /** The file types an upload may have, as native `accept`. @default 'image/jpeg,image/png,image/webp' */
    accept?: string;
    /** The largest upload, in bytes. @default 5 MB */
    maxSize?: number;
    labels?: Partial<AssetPickerLabels>;
}

/** The words of `useAssetSource`: the picker's own, plus what is shown when an upload fails. */
interface AssetSourceLabels extends AssetPickerLabels {
    /** Shown when preparing, sending or registering an upload fails for any reason. */
    uploadFailed: string;
}

/** Whether an item is live or still a draft. */
type ItemRefStatus = 'draft' | 'published';
/** One item a reference can point at, as the page lists it. */
interface ItemRefOption {
    /** What the reference stores. */
    id: string;
    /** The item's title, in the current language (or the fallback the page chose). */
    title: string;
    status: ItemRefStatus;
    /** The item's type, in words ("Banner", "Help card"). */
    typeLabel?: string;
    /** Where the item opens, for a link. */
    href?: string;
}
/** Where the items come from and how one opens. The page owns them and filters by the allowed types. */
interface ItemRefSource {
    /** The items that can be picked, matching what was typed (`''` for all). Only the allowed, reusable ones. */
    loadOptions: (query: string) => Promise<ItemRefOption[]>;
    /** One item by id, for the title and status of a stored reference. Left out, the options are searched. */
    resolveOption?: (id: string) => Promise<ItemRefOption | undefined>;
    /** Opens an item, when it has no `href` (a drawer, for one). */
    onOpenItem?: (option: ItemRefOption) => void;
    labels?: Partial<ItemRefPickerLabels>;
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

/**
 * The colours a label can take. `'default'` isn't a palette key: `label.styles.ts`
 * handles it itself with the grey channel and `text.secondary`.
 */
type LabelColor = 'default' | 'primary' | 'secondary' | 'info' | 'success' | 'warning' | 'error';

/** Text the checklist shows and announces. Every entry has an English default. */
type ChecklistLabels = {
    /** Name and tooltip of the `+` button in the heading row ("Add subtask"). */
    addItem?: string;
    /**
     * The dashed row an empty list shows in place of its rows ("Add the first subtask"). Left out, it says `addItem`, so a page
     * that gave its own `addItem` is never shown English here.
     */
    addFirstItem?: string;
    /** Placeholder of the empty new row. */
    newItemPlaceholder?: string;
    /** Accessible name of each row's drag handle. */
    dragHandle?: string;
    /** Accessible name of each row's remove button. */
    removeItem?: string;
    /** Name of the heading toggle that switches the list into editing. */
    editItems?: string;
    /** Name of the heading toggle while editing. */
    doneEditing?: string;
    /**
     * Accessible name of a step's text box while it is edited, from its 1-based position and the number of steps
     * ("Step 2 of 5"). Give a string to use the same name for every step.
     */
    stepInput?: string | ((position: number, total: number) => string);
    /**
     * Accessible name of a step's drag handle in view mode (a form with Edit), from its 1-based position and the number
     * of steps ("Move step 2 of 5"). A string is used for every step.
     */
    moveStep?: string | ((position: number, total: number) => string);
    /**
     * Accessible name of a row's "open" button (shown when `onItemOpen` is set), from its 1-based position and the number
     * of rows ("Open step 2 of 5"). A string is used for every row.
     */
    openStep?: string | ((position: number, total: number) => string);
    /** Accessible name of a step's delete icon in view mode ("Delete step 2 of 5"). A string is used for every step. */
    removeStep?: string | ((position: number, total: number) => string);
    /**
     * What the polite status message says right after a step was deleted in view mode, from the deleted text ("Step
     * deleted"); the Undo button sits next to it. The delete is saved when the undo window ends.
     */
    stepRemoved?: string | ((title: string) => string);
    /** Label of the Undo button next to the "step deleted" message ("Undo"). */
    undoRemove?: string;
    /** What the status message says after an Undo put the step back, from its text ("Step restored"). */
    stepRestored?: string | ((title: string) => string);
    /** What the live region says after a step was moved in view mode, from its new position and the number of steps. */
    stepMoved?: string | ((position: number, total: number) => string);
    /** Title of the remove confirmation. */
    removeConfirmTitle?: string;
    /** Body of the remove confirmation. Say here what happens to the removed item's history. */
    removeConfirmMessage?: string | ((title: string) => string);
    /** Confirm button of the remove confirmation. */
    removeConfirm?: string;
    /** Cancel button of the remove confirmation. */
    removeCancel?: string;
    /** Accessible name of the small dot on a row whose save was sent and is not confirmed yet ("Saving"). */
    saving?: string;
    /** The button beside a refused save's message that sends it, and the saves after it, again ("Retry"). */
    retry?: string;
};
/** What a caller's list callback may return: nothing, or an error message that is shown under the list. */
type ChecklistResult = void | string | null | undefined | Promise<void | string | null | undefined>;

/** The words of the cover look. Any left out are the defaults. */
interface UploadCoverLabels {
    /** The drop zone's first line. @default 'Drop an image here' */
    dropText?: string;
    /** The drop zone's second line. @default 'or click to choose a file' */
    dropHint?: string;
    /** The first line while an image uploads. @default 'Uploading…' */
    uploadingText?: string;
    /** The second line while an image uploads. @default 'One moment.' */
    uploadingHint?: string;
    /** The label of the address box. @default 'Image address' */
    addressLabel?: string;
    /** The helper line under the address box. */
    addressHelper?: string;
    /** The note while the picture loads. @default 'Loading image…' */
    loadingText?: string;
    /** What is said when the address does not load an image. @default "That address doesn't load an image." */
    brokenText?: string;
    /** What is said when the typed address is not an `http`, `https` or relative one, so no picture is drawn. @default 'Use an http or https address.' */
    unsafeText?: string;
    /** The picture's alternative text. @default 'Image preview' */
    previewAlt?: string;
}

/** A place on the page a link can point to: the editor's link form offers it by `label` and writes `#id`. */
interface MarkdownLinkTarget {
    /** The `id` of the element on the page, without the `#`. */
    id: string;
    /** What the link form shows for it, for example the title of a timeline phase. */
    label: string;
}
/** A word the site has a definition for. In the text it is an ordinary Markdown link to the word's page. */
interface MarkdownGlossaryTerm {
    /** The address of the word's page, for example `/glossary/agent`. A link to exactly this address is the term. */
    href: string;
    /** The word, as the tooltip and the editor's list show it. */
    title: string;
    /** A short definition, shown in the tooltip. */
    description: string;
}
/** The words of the glossary features, so the app can say them in its own language. Each falls back to English. */
interface MarkdownGlossaryLabels {
    /** The editor's toolbar button. @default 'Glossary term' */
    button?: string;
    /** The link inside the tooltip. @default 'Read definition' */
    readDefinition?: string;
    /** The label of the editor's list of terms. @default 'Term' */
    term?: string;
    /** The button that starts a new term, followed by the selected word. @default 'Create term' */
    create?: string;
    /** The new term's word field. @default 'Word' */
    word?: string;
    /** The new term's definition field. @default 'Short definition' */
    definition?: string;
    /** The button that creates the new term and links it. @default 'Create and link' */
    createAndLink?: string;
    /** The button back from a new term to the list. @default 'Back to the list' */
    back?: string;
    /** Shown when the new word already has a term. @default 'This word already has a term.' */
    exists?: string;
    /** The button that inserts the picked term. @default 'Insert' */
    insert?: string;
    /** The button that takes the term's link off. @default 'Remove' */
    remove?: string;
}
/** A term as the author types it in the editor, before the app has stored it and given it a page. */
type MarkdownGlossaryDraft = Pick<MarkdownGlossaryTerm, 'title' | 'description'>;
/** The app's glossary: the terms it has, and optionally its own words for the glossary features. */
interface MarkdownGlossary {
    terms: readonly MarkdownGlossaryTerm[];
    /**
     * Turns on creating a term from the editor. The app stores the term, makes its page and returns it with its address;
     * the editor then links it. Throw an `Error` to show its message in the form. Add the term to `terms` too, so that
     * readers get its tooltip.
     */
    onCreate?: (draft: MarkdownGlossaryDraft) => Promise<MarkdownGlossaryTerm>;
    labels?: MarkdownGlossaryLabels;
}
/**
 * What the field hands the editor you pass in, and so what that editor must take. The library's `MarkdownEditor` (from
 * `@littlebranches/giselle-mui/lab`) takes all of it; another editor can too.
 */
interface MarkdownEditorComponentProps {
    /** The Markdown to show. */
    value: string;
    /** Called with the new Markdown after each edit, never for text the editor merely opened. */
    onChange: (markdown: string) => void;
    /** The hint shown while the document is empty. */
    placeholder?: string;
    /** The name of the writing area for screen readers. */
    label?: string;
    /** Turns on images: receives the chosen image and returns the address it was stored at. */
    onUploadImage?: (file: File) => Promise<string>;
    /** The largest image to accept, in bytes. */
    maxImageSize?: number;
    /** Places on the page a link can point to: the link form lists them, so a link to one is picked rather than typed. */
    linkTargets?: readonly MarkdownLinkTarget[];
    /** The app's glossary: the editor offers its terms from a toolbar button, and writes the pick as a link. */
    glossary?: MarkdownGlossary;
}
/** What the field hands the renderer that shows its value in view mode. */
interface MarkdownViewProps {
    /** The Markdown to draw. */
    children: string;
    /** The app's glossary: a link to one of its terms shows the definition in a tooltip. */
    glossary?: MarkdownGlossary;
}
/** The renderer that shows a Markdown value as formatted text in view mode. */
type MarkdownViewComponent = ComponentType<MarkdownViewProps>;
/**
 * The editor you pass in: a component that takes `MarkdownEditorComponentProps`, and may carry the renderer for the view
 * mode as `View`. The library's `MarkdownEditor` (from `@littlebranches/giselle-mui/lab`) does, so a form that passes it
 * shows the value as formatted text in view mode with nothing more to pass. Without a `View` the value shows as raw text.
 */
type MarkdownEditorComponent = ComponentType<MarkdownEditorComponentProps> & {
    View?: MarkdownViewComponent;
};
/** The words of the field's switch and raw box. Each falls back to an English default. */
interface MarkdownFieldLabels {
    /** The name of the Write / Markdown switch for screen readers. */
    switchLabel?: string;
    write?: string;
    markdown?: string;
    /** The label of the raw Markdown box, when the field has no `label`. */
    rawLabel?: string;
    /** The name of the writing area (the editor) for screen readers. Left out, it is the field's `label`. */
    editorLabel?: string;
    /** The hint under the raw box, when the field has no `helperText`. */
    rawHelperText?: string;
    /** The hint under the editor, when the field has no `helperText`. */
    writeHelperText?: string;
}

/** Where an image comes from: its words and the page it can be seen on. */
interface GalleryCredit {
    label: string;
    /** An `http` or `https` address. */
    href: string;
}
/** The optional text parts an image can carry, each switched on per field. */
type GalleryPart = 'title' | 'caption' | 'credit';
/** One image of a gallery field. The field's value is an array of these. */
interface GalleryImage {
    /** Made for each new image and kept when the image moves: other content can refer to an image by it. */
    id: string;
    /** The picture's address: what `onUpload` answered, or a temporary local address when there is no `onUpload`. */
    src: string;
    /** What the picture shows, for people who cannot see it. Required. */
    alt: string;
    /** A few words over the photo. Present only when the part is switched on and filled in. */
    title?: string;
    /** What the photo shows and when. Present only when the part is switched on and filled in. */
    caption?: string;
    /** Where the photo comes from. Present only when the part is switched on and filled in. */
    credit?: GalleryCredit;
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

/** The words a group field shows. */
interface GroupFieldLabels {
    /** The button that opens the group for editing in view mode. */
    edit: (label: string) => string;
}

/** How exact a single date is. `about` is a year written with a tilde (~1992): the year, not exactly. */
type TimelineDatePrecision = 'year' | 'about' | 'month' | 'day';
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

/** The words of the icon picker. Any left out are English. */
interface IconPickerLabels {
    /** The trigger when no icon is chosen. */
    none: string;
    /** The search box's name. */
    search: string;
    /** Shown when the search finds nothing. */
    noResults: string;
    /** Shown when the page gave the picker no icons. */
    noIcons: string;
    /** The button that clears the field. */
    remove: string;
    /** The count under the grid: how many of how many icons are shown. */
    showing: (shown: number, total: number) => string;
}

/** Which underlying react-hook-form-controlled input a `DynamicFieldConfig` renders. */
type DynamicFieldType = 'text' | 'password' | 'email' | 'select' | 'multiselect' | 'autocomplete' | 'country' | 'number' | 'slider' | 'code' | 'radio' | 'rating' | 'checkbox' | 'multiCheckbox' | 'bulletList' | 'switch' | 'multiSwitch' | 'chips' | 'markdown' | 'upload' | 'uploadBox' | 'uploadAvatar' | 'gallery' | 'phone' | 'date' | 'time' | 'dateTime' | 'timelineDate' | 'list' | 'group' | 'asset' | 'choice' | 'icon' | 'color' | 'itemRef' | 'itemRefList' | 'status' | 'copyText' | 'progress' | 'image' | 'link';
/** One selectable option for a `type: 'select'` or `type: 'multiselect'` field. */
type DynamicFieldOption = {
    label: string;
    value: string | number;
    /** An Iconify name, `set:name`, drawn on the option's button in a `type: 'choice'` field. */
    icon?: string;
    /** The colour of the option's label in a `type: 'status'` field's read-only display. @default 'default' */
    color?: LabelColor;
};
/** The words of a `type: 'copyText'` field's copy button. The library has no English for them: the app gives all three. */
interface DynamicFieldCopyLabels {
    /** The accessible name of the copy button. */
    copy: string;
    /** Announced after a successful copy. */
    copied: string;
    /** Announced when the copy failed. */
    failed: string;
}
/** The words of a `type: 'link'` field's link. The library has no English for them: the app gives them. */
interface DynamicFieldLinkLabels {
    /** Said after the link's text for a screen reader, since the link opens in a new tab ("opens in a new tab"). */
    opensInNewTab: string;
}
/**
 * Declarative description of one form field — what `DynamicForm`'s `fields`
 * prop is an array of, and what `DynamicField` renders one of.
 */
/** A field that follows another: the source field's name, and how its value becomes this field's value. */
type DynamicFieldFollows = {
    field: string;
    transform: (value: string) => string;
};
/** The words of the default checks a field type has (required, dates, slider, rating, phone, code). Any left out are English. */
type DynamicFieldValidationMessages = {
    /** An empty `required` field. Left out, "<label> is required". */
    required?: (label: string) => string;
    invalidDate?: (label: string) => string;
    beforeMinDate?: (label: string, min: string) => string;
    afterMaxDate?: (label: string, max: string) => string;
    notNumber?: (label: string) => string;
    outOfRange?: (label: string, min: number, max: number) => string;
    invalidPhone?: (label: string) => string;
    wrongCodeLength?: (label: string, length: number) => string;
    tooLong?: (label: string, max: number) => string;
    invalidEmail?: (label: string) => string;
    notWhole?: (label: string) => string;
    /** A value of the wrong shape or outside what the field offers (an icon, asset, chips, colour or upload). */
    invalidValue?: (label: string) => string;
};
type DynamicFieldConfig = {
    /** react-hook-form field name — must match a key in the form's schema/defaults. */
    name: string;
    /**
     * Which control renders this field. Can change at runtime: switching
     * `type` on an already-rendered field swaps to a different underlying
     * component type, so React unmounts the old control and mounts the new
     * one cleanly (no shared state carries over between them).
     */
    type: DynamicFieldType;
    label?: string;
    helperText?: string;
    /** Required when `type` is `'select'`, `'status'`, `'multiselect'`, `'autocomplete'`, `'radio'`, `'multiCheckbox'`, `'progress'`, or `'multiSwitch'`; ignored otherwise. */
    options?: DynamicFieldOption[];
    /**
     * Initial value `DynamicForm` derives its `useForm` defaults from — a
     * `string | number` for `'text'`/`'select'`/`'phone'`/`'slider'`/
     * `'timelineDate'` (a timeline date in its saved form, such as `'1980-06-21'` or `'2017-09/2024-02'`)/
     * `'country'` (an ISO 3166-1 alpha-2 code, e.g. `'US'`), a `boolean` for
     * `'checkbox'`/`'switch'`, an array of option values for
     * `'multiselect'`/`'multiCheckbox'`/`'multiSwitch'`, or an array of strings for `'chips'` and for `'bulletList'` (the points).
     */
    defaultValue?: string | number | boolean | Array<string | number> | GalleryImage[] | Array<Record<string, unknown> | null> | Record<string, unknown>;
    /**
     * Used when `type` is `'text'`, `'email'`, `'password'` or `'markdown'`: the most characters. Left out, text fields stop at
     * 10 000 and Markdown fields at 200 000. A UX limit only (it can be bypassed): the server must cap too. Ignored otherwise.
     */
    maxLength?: number;
    /** Minimum value; used when `type` is `'slider'` (defaults to `RHFSlider`'s own default) or `'number'` (a smaller value is refused; left out, the safe-integer floor). */
    min?: number;
    /** Maximum value; used when `type` is `'slider'` (defaults to `RHFSlider`'s own default), `'rating'` (the stars, default 5) or `'number'` (a larger value is refused, never clamped; left out, the safe-integer ceiling). */
    max?: number;
    /** Used when `type` is `'number'`: refuse a fraction. A UX check only, the server must check too. */
    integer?: boolean;
    /** Used when `type` is `'rating'`: the step of the stars, such as `0.5` for half stars. Left out, whole stars. */
    precision?: number;
    /**
     * Used when `type` is `'date'` or `'dateTime'`: the earliest date accepted (a Dayjs, a `Date` or an ISO text). The picker
     * greys out earlier days and the form refuses them. Left out, year 1000. A UX check only: the server must check too.
     */
    minDate?: Dayjs | Date | string;
    /** Used when `type` is `'date'` or `'dateTime'`: the latest date accepted. Left out, year 9999. A UX check only. */
    maxDate?: Dayjs | Date | string;
    /** Used when `type` is `'code'`: how many characters the code has (and boxes are drawn). @default 6 */
    codeLength?: number;
    /** The words of this field's default checks (`validate` keeps its own message). Left out, English. */
    validationMessages?: DynamicFieldValidationMessages;
    /** Step size; only used when `type` is `'slider'` (defaults to `RHFSlider`'s own default). */
    step?: number;
    /** Used when `type` is `'upload'`: store an array of files instead of a single one. Ignored otherwise. */
    multiple?: boolean;
    /** Used when `type` is `'upload'`, `'uploadBox'` or `'gallery'`: native `<input accept>` syntax (a gallery defaults to JPEG, PNG and WebP). Ignored otherwise (`'uploadAvatar'` is always image-only). */
    accept?: string;
    /** Used when `type` is `'upload'`, `'uploadBox'`, `'uploadAvatar'` or `'gallery'`: maximum file size in bytes. Ignored otherwise. */
    maxSize?: number;
    /**
     * Used when `type` is `'upload'`, `'uploadBox'`, `'uploadAvatar'` or `'gallery'` (each file, one after another): uploads a picked or dropped file through the
     * page and answers with its address. With it the field keeps the returned address (an array of addresses with
     * `multiple`) instead of the `File`, shows that it is uploading, locks until it ends, and shows the message of a
     * rejected upload. The files are checked against `accept` and `maxSize` first. Without it the field holds the
     * `File`. Ignored for other types.
     */
    onUpload?: (file: File) => Promise<string>;
    /** Used when `type` is `'gallery'` or `'list'`: the fewest images or rows that can be saved. Ignored otherwise. */
    minItems?: number;
    /** Used when `type` is `'gallery'` or `'list'`: the most images or rows; adding locks, with the reason shown, when full. Ignored otherwise. */
    maxItems?: number;
    /**
     * Used when `type` is `'list'`: the field each row edits. Its `name` is not used; a `'group'` gives each row its own
     * fields. The value is an array with one entry per row, in the order shown.
     */
    itemField?: DynamicFieldConfig;
    /** Used when `type` is `'group'`: the nested fields, named relative to the group. The value is an object. */
    fields?: DynamicFieldConfig[];
    /** Used when `type` is `'list'`: the words of the add, move and remove buttons and of the limits (`edit` is for a standalone `ListField`). Left out, English. */
    listLabels?: Partial<ListFieldLabels>;
    /** Used when `type` is `'group'`: the words of a standalone `GroupField`'s Edit button; inside `DynamicForm` a group has none (its values are edited in place). */
    groupLabels?: Partial<GroupFieldLabels>;
    /** Used when `type` is `'list'`: the title of a row, from its value and position. Left out, "<item label> <n>". */
    itemTitle?: (value: unknown, index: number) => string;
    /**
     * Used when `type` is `'asset'`: the site's picture library (`loadAssets`), the upload that stores and registers a new
     * picture (`onUpload`), how an old path or an id becomes an address, and the allowed types and size. The value is the
     * asset id, or an old path string that still shows.
     */
    assetSource?: AssetPickerSource;
    /** Used when `type` is `'asset'`: `'side'` (the picture beside the buttons) or `'stacked'` (buttons on top, the picture under them at its own ratio). @default 'side' */
    assetLayout?: 'side' | 'stacked';
    /**
     * Used when `type` is `'icon'`: every icon the picker offers, by name (`solar:star-bold`). The page owns the list and the
     * icon data that draws the icons. The value is the icon's name.
     */
    iconNames?: readonly string[];
    /** Used when `type` is `'icon'`: the words of the picker. Left out, English. */
    iconPickerLabels?: Partial<IconPickerLabels>;
    /**
     * Used when `type` is `'itemRef'` or `'itemRefList'`: the items that can be picked (`loadOptions`, already narrowed by the
     * page to the allowed types), how a stored id is looked up and how an item opens. The value is `{ $ref: id }` (or
     * `null`), or a list of them in order for `'itemRefList'`, whose `minItems` and `maxItems` apply.
     */
    itemRefSource?: ItemRefSource;
    /** Used when `type` is `'gallery'`: the words of the field (drop zone, button names, messages). Left out, English. */
    galleryLabels?: Partial<GalleryLabels>;
    /** Used when `type` is `'gallery'`: the optional text parts each image gets boxes for (`'title'`, `'caption'`, `'credit'`). Left out, only the description. */
    galleryParts?: GalleryPart[];
    /**
     * Used when `type` is `'gallery'`: the images and their order are fixed (no drop zone, no move or remove buttons, rows
     * cannot be dragged) and only the description and the text parts can be edited, for a second language.
     */
    galleryTextOnly?: boolean;
    /**
     * Used when `type` is `'gallery'`: draws a preview of the images now, above the list in edit mode and in place of the
     * thumbnails in the read-only view (an `ImageCarousel`, for instance). Passed in rather than imported, so the form does
     * not pull a carousel and its animation library into every page.
     */
    renderGalleryPreview?: (images: GalleryImage[]) => ReactNode;
    /**
     * `gallery`: the widest the read-only view (the preview, or the thumbnails) may be, a number of px or a CSS width. In a form
     * that starts in view, the hover box with the pencil is then as wide as the view and not as wide as the row. Left out,
     * the view takes the whole row.
     */
    galleryPreviewMaxWidth?: number | string;
    /**
     * Used when `type` is `'upload'` (single file) or `'uploadBox'`: adds a text box next to the drop zone where an
     * address can be typed or pasted, for an image already hosted elsewhere. The typed address becomes the value, an
     * upload fills the box with its returned address, and the box is locked while an upload runs. Off by default.
     * Ignored for other types.
     */
    addressInput?: boolean;
    /**
     * Used when `type` is `'chips'`: one plain text field that splits on commas into the list, with no chips. Ignored otherwise.
     *
     * @deprecated Tags are chips: leave this out and `type: 'chips'` is the tag field (type a tag and press Enter, or paste a
     * comma-separated list and each becomes a chip). Kept only so a page that sets it keeps working until it is removed.
     */
    chipsAsText?: boolean;
    /** Used when `type` is `'upload'` with one file: `'cover'` gives the look of a cover image; `'list'` is the default. */
    uploadVariant?: 'list' | 'cover';
    /** Used with `uploadVariant="cover"`: the words of the cover look. */
    uploadLabels?: UploadCoverLabels;
    /**
     * Used when `type` is `'markdown'`: the editor to write in, for example the library's `MarkdownEditor` from
     * `@littlebranches/giselle-mui/lab`. It is passed in rather than imported so the form's own bundle does not need the
     * editor's optional libraries. Without it the field is only a raw Markdown box.
     */
    editor?: MarkdownEditorComponent;
    /**
     * Used when `type` is `'markdown'`: turns on images in the editor (toolbar, paste and drop). Receives the chosen image
     * and returns the address it was stored at; throw an `Error` to show its message under the editor.
     */
    onUploadImage?: (file: File) => Promise<string>;
    /**
     * Used when `type` is `'markdown'`: places on the page a link can point to (a timeline phase, say). The editor's link form
     * lists them, so a link to one is picked rather than typed (`#id`).
     */
    markdownLinkTargets?: readonly MarkdownLinkTarget[];
    /** Used when `type` is `'markdown'`: the app's glossary, whose terms the editor can add as links. */
    markdownGlossary?: MarkdownGlossary;
    /** Used when `type` is `'markdown'`: the largest image to accept, in bytes (the editor's own default is 5 MB). */
    maxImageSize?: number;
    /** Used when `type` is `'markdown'`: the words of the Write / Markdown switch and the raw box. */
    markdownLabels?: MarkdownFieldLabels;
    /** Used when `type` is `'markdown'`: `'card'` spaces the switch, the body and the helper line as a card of fields does (the blog's). @default 'compact' */
    markdownSpacing?: 'compact' | 'card';
    /** Used when `type` is `'markdown'` and an `editor` is passed: `false` hides the Write / Markdown switch, so the editor is the only view. @default true */
    markdownSwitch?: boolean;
    /** Used when `type` is `'phone'`; ignored otherwise. See `RHFPhoneInput`'s `defaultCountry`. */
    defaultCountry?: Country;
    /**
     * Used when `type` is `'date'`; ignored otherwise. The views of the date picker, as the MUI X `DatePicker`'s `views`:
     * `['year', 'month']` draws a month and year picker with no day (a value such as "Nov 2026"), and the read-only display
     * of that value shows the month and year only. Left out, the picker is a full day picker.
     *
     * @deprecated A year or month picker is a `timelineDate`: use `type: 'timelineDate'` with `timelineDatePrecisions`
     * (for example `['month']`), which saves `2026-11` instead of the first of the month. A day picker needs no `dateViews`
     * (it is the default), so the prop as a whole is deprecated.
     */
    dateViews?: ('year' | 'month' | 'day')[];
    /**
     * Used when `type` is `'timelineDate'`; ignored otherwise. The precisions offered (`'year'`, `'about'`, `'month'`,
     * `'day'`); a range's ends use the same list, never `'about'`. Left out, every precision is offered.
     */
    timelineDatePrecisions?: readonly TimelineDatePrecision[];
    /**
     * Used when `type` is `'timelineDate'`; ignored otherwise. The field's words (see `TimelineDateLabels`); English by
     * default. An empty `shownAs` leaves out the "Shown on the timeline as" line.
     */
    timelineDateLabels?: Partial<TimelineDateLabels>;
    /**
     * Used when `type` is `'timelineDate'`; ignored otherwise. A due date with an optional start date, as in a task panel: one date and an
     * "Add start date" button, saved as a range (`2026-12-01/2026-12-20`). Range and Until now are not offered. @default false
     */
    timelineDateStartDue?: boolean;
    /** Used when `type` is `'timelineDate'`; ignored otherwise. `false` offers no Range, for a start and an end kept as two fields. @default true */
    timelineDateRange?: boolean;
    /**
     * When true, this field renders as a plain read-only label showing its
     * current value instead of an editable control — the same behaviour for
     * every `DynamicFieldType`, handled once by `DynamicField` rather than
     * duplicated per field type.
     */
    disabled?: boolean;
    /**
     * Shows this field as a read-only display instead of an editable control, with the value
     * formatted for its type: the option label for selects, Yes/No for booleans (see
     * `booleanLabels`), chips for multi-value fields, an em dash when empty. Overrides the
     * form-wide `readOnly` either way; `readOnly: false` keeps one field editable in a read-only
     * form. Unlike `disabled`, which shows the raw value.
     */
    readOnly?: boolean;
    /**
     * Replaces the read-only display of this field with any node (a copy button, a status chip, a
     * formatted date). Receives the field's current value. Only used while the field is read-only
     * or disabled; the label stays.
     */
    renderValue?: (value: unknown) => ReactNode;
    /** Read-only text for a `'checkbox'` or `'switch'` field; defaults to `Yes` / `No`. */
    booleanLabels?: {
        true: string;
        false: string;
    };
    /**
     * Used when `type` is `'copyText'`: the words of its copy button. Required for that type, so no English word is shown; a
     * `'copyText'` field without them draws its value with no copy button. Ignored otherwise.
     */
    copyLabels?: DynamicFieldCopyLabels;
    /**
     * Used when `type` is `'link'`: the text the link shows, else the address itself. Ignored otherwise.
     */
    linkText?: string;
    /**
     * Used when `type` is `'link'`: the words of the link (`opensInNewTab`, for a screen reader). Left out, the link has no extra
     * word. Ignored otherwise.
     */
    linkLabels?: DynamicFieldLinkLabels;
    /**
     * Used when `type` is `'progress'`: the words that say how far it is ("3 of 5 done"), from the number ticked and the number
     * of options. Left out, it reads "3 / 5", which has no word to translate. Ignored otherwise.
     */
    progressLabel?: (done: number, total: number) => string;
    /**
     * Used when `type` is `'image'`: the picture's description for people who cannot see it. Left out, the picture is
     * decorative and has an empty one. Ignored otherwise.
     */
    imageAlt?: string;
    /**
     * Draws this field at the start of a normal form's button row (the blog form's Publish switch) instead of in the field
     * list. It is still an ordinary field: it is in the form's values, validation and submit. A form that starts in view, whose
     * buttons are not in a row under the fields, or a form without its submit button, keeps it in the field list.
     */
    inActions?: boolean;
    /** Switch only: the label while it is on; left out, `label` shows. Read-only view uses `booleanLabels`. */
    checkedLabel?: string;
    /** Switch only: the label while it is off; left out, `label` shows. Read-only view uses `booleanLabels`. */
    uncheckedLabel?: string;
    /** Text field in a plain form (`startsInView={false}`): takes `transform(source value)` while the source changes, until edited by hand. */
    follows?: DynamicFieldFollows;
    /** Native `autoComplete` token (for example `'email'`) for the text-like types. Left out, autofill stays off. */
    autoComplete?: string;
    /** Marks the field required: an asterisk, and "<label> is required" (`validationMessages.required`) for an empty value. */
    required?: boolean;
    /**
     * A check the form runs on a filled-in value (not when a `resolver` is given): return a message to refuse it. It runs
     * after the default check of the field's type (a real date inside its range, a slider or rating inside its bounds, a
     * valid phone number, a code of the right length), which it adds to. UX only: the server must check every value again.
     */
    validate?: (value: unknown) => string | undefined;
    /**
     * Says in one sentence what saving this field's change does elsewhere ("Moves Phase 3 from position 3 to 5"), called with
     * the new value, the saved value and all the form's values as they stand (the new one included). Return a sentence and the
     * form shows it with Apply and Cancel before the change is saved; Cancel puts the saved value back. Return nothing when the
     * change has no effect to warn about. Only a top-level field's own preview runs (a field inside a group or list field is saved with its parent). Runs in view mode on a field's own save, and on a form-wide save for every changed field.
     */
    effectPreview?: (next: unknown, previous: unknown, values: Record<string, unknown>) => string | null | undefined;
    /** Live field: fires `(next, previous)` on each user change, even in a read-only form; a returned string or rejection reverts it and shows the error. See `DynamicForm`. */
    onChange?: (next: unknown, previous: unknown) => void | string | null | undefined | Promise<void | string | null | undefined>;
    /** Takes the whole row in a two-column `DynamicForm` (a long text, a checklist). Has no effect in a one-column form. */
    fullWidth?: boolean;
    /**
     * Leaves this field out of the read-only display (a form-wide `readOnly`, or a form that starts in view outside edit mode).
     * It shows again while editing. Use it for a value another part of the page already shows, such as a title that is
     * the drawer's heading. A field with `readOnly: false` is not hidden.
     */
    hideWhenReadOnly?: boolean;
    /**
     * Draws this text field as the heading of the `DetailsDrawer` it is in while the form is being edited: large, in
     * the heading style, in place of the drawer's static title (which is the only place the title shows in view mode, so
     * a heading field is left out of the read-only display inside a drawer). It keeps its label, required marker and
     * validation message. Outside a drawer, or when not editing, it is a normal full-width field. Use it on one `'text'`
     * field.
     */
    heading?: boolean;
    /**
     * Used when `type` is `'multiCheckbox'`: turns the checklist into one whose items can be edited in place. It gets a
     * heading row (the label, a "ticked / total" badge, a `+` button and an edit toggle), and `options` become the
     * items: each `value` is the item's stable id, each `label` its text. The caller owns the items: it saves each
     * action through the `on…Item` callbacks and passes the updated `options` back. Ticks stay live through `onChange`.
     * A `multiCheckbox` without this behaves as before.
     */
    itemsEditable?: boolean;
    /** Controls whether an `itemsEditable` list is being edited. Leave it out and the list's own toggle switches it. */
    itemsEditing?: boolean;
    /** Fires when the list's edit toggle is used. */
    onItemsEditingChange?: (editing: boolean) => void;
    /** A new item was entered (`+`, then Enter or leaving a filled row). A returned message or rejection is shown under the list. */
    onAddItem?: (title: string) => ChecklistResult;
    /** An item's text was changed and left. */
    onRenameItem?: (id: string | number, title: string) => ChecklistResult;
    /** An item was dragged, or moved with Alt+Arrow on its handle; `toIndex` is its index in the new order. */
    onMoveItem?: (id: string | number, toIndex: number) => ChecklistResult;
    /** An item was removed, after the user confirmed. */
    onRemoveItem?: (id: string | number) => ChecklistResult;
    /**
     * Used with `itemsEditable`: holds the list changes as a draft until Save instead of reporting each one at once. The
     * form must be `startsInView`; the list is editable while the form is being edited. `onSubmit` receives the draft as
     * `data['<name>Items']`, an array of `{ id, label }` in the new order (an item added in the draft has an id starting
     * with `new:`); Cancel drops it. The `onAddItem` and the other callbacks are not called.
     */
    itemsDraft?: boolean;
    /**
     * Used with `itemsEditable`: `false` makes it a plain editable list with no ticks: no checkbox on a row and no "ticked
     * / total" badge, and `onChange` is not used. Drag handle, in-place text editing, `+`, delete with Undo and
     * `onItemOpen` all stay. In a draft the value has no "checked" meaning: `onSubmit` receives the items in order as
     * `data['<name>Items']` (`{ id, label }[]`), like any step list. @default true
     */
    itemsCheckable?: boolean;
    /**
     * Used with `itemsEditable`: what stands before each row. `'checkbox'` is the checklist (the default; `'none'` when
     * `itemsCheckable` is `false`); `'none'` a plain list; `'bullet'` a bullet list: a dot before each text, the heading
     * shows the number of items in brackets instead of the "ticked / total" badge, the `helperText` sits directly under the
     * heading, and the add control is a "+ Add item" button at the end of the list (its words are `itemLabels.addItem`). A
     * bullet list has no ticks. Drag handle, in-place editing, delete with Undo and `onItemOpen` stay. @default 'checkbox'
     */
    itemMarker?: 'checkbox' | 'bullet' | 'none';
    /**
     * Used with `itemsEditable`: shows an "open" icon button on every row (named by `itemLabels.openStep(position, total)`,
     * default "Open step 2 of 5") that calls this with the row's `value`, so the caller can open a panel for the row's
     * other fields. A tab stop of its own. Left out, no button.
     */
    onItemOpen?: (value: string) => void;
    /** Text of an `itemsEditable` list: the add tooltip, drag handle and remove button names, the removal confirmation. */
    itemLabels?: ChecklistLabels;
    /**
     * Used when `type` is `'text'`: draws a multi-line box. While a form that starts in view is being edited, Enter in it adds a
     * line (in a single-line field Enter moves to the next field instead).
     *
     * @deprecated A multi-line text is Markdown. Use `type: 'markdown'` (with the library's `MarkdownEditor` as `editor`), the
     * field every CMS multi-line text now uses. The bare multi-line box stays only for a form that is not CMS content.
     */
    multiline?: boolean;
    /** Used with `multiline`: how many rows the box starts at. @default 3 */
    minRows?: number;
    /** Used with `multiline`: how many rows the box grows to with its text before it scrolls inside. @default 12 */
    maxRows?: number;
    /** Used when `type` is `'text'`, `'password'` or `'email'`: the hint shown while the field is empty. */
    placeholder?: string;
    /**
     * Used when `type` is `'text'`, `'password'` or `'email'`: draws the field bare, with no floating label and no outline, only the text
     * and its hint. The `label` stays as the input's accessible name. For a field that sits in a surface of its own that has the border (a
     * composer, a card), so the field does not draw a second one. @default false
     */
    bare?: boolean;
    /**
     * Where the label sits in the read-only display of a form (the view mode of a form that starts in view, and `readOnly`):
     * `'side'` puts it on the left of the value, on one row, like a short field in a task panel; `'heading'` puts it above
     * the value, like a long field. Every label has the same size and weight. Left out, a multi-line text, `'markdown'`,
     * `'multiCheckbox'`, `'upload'`, `'uploadBox'` or `'code'` field has its label above and every other type is a side row.
     */
    labelPlacement?: 'side' | 'heading';
    /** Optional accordion group this field belongs to — see `DynamicForm`. */
    group?: string;
};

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

/**
 * Says in one sentence what a change to this field does elsewhere in the content ("Moves Phase 3 from position 3 to 5"). It
 * hears the new value, the saved one, the content as it would be after the change, and the concrete dotted path of the field
 * that changed (`phases.2.start` for a field of a list's row). Return nothing when the change has nothing to warn about.
 */
type ContentEffectPreview = (next: unknown, previous: unknown, content: Record<string, unknown>, path: string) => string | null | undefined;
/** One option of a `status` (with the colour of its label) or of a `progress` (one item of the checklist). */
interface ContentFieldColoredOption {
    value: string;
    label: string;
    color?: LabelColor;
}
/** What every content field says about itself, whatever its widget. */
interface ContentFieldConfigBase {
    /** The dotted path of the value in the content (`title`, `address.city`); a list's element is `cards.*`. */
    path: string;
    label: string;
    help?: string;
    placeholder?: string;
    required: boolean;
    /** The accordion the field is shown in. */
    group: string;
    /** Lower first inside its group; `null` keeps the order given. */
    order: number | null;
    hidden: boolean;
    readOnly: boolean;
    defaultValue?: unknown;
    /** Shown with Apply and Cancel before a change to this field is saved; see `ContentEffectPreview`. */
    effectPreview?: ContentEffectPreview;
}
/**
 * One field of a content type's generated editor, typed by shape so any content model that describes its fields this way
 * can use the adapter (a sections SDK's `describeFields` output, for one). The library does not import that model.
 */
type ContentFieldConfig = ContentFieldConfigBase & ({
    widget: 'text' | 'textarea' | 'richtext' | 'url' | 'date';
    minLength?: number;
    maxLength?: number;
    rows?: number;
} | {
    widget: 'number';
    min?: number;
    max?: number;
    integer: boolean;
} | {
    widget: 'switch';
} | {
    widget: 'select';
    options: {
        value: string;
        label: string;
        icon?: string;
    }[];
} | {
    widget: 'choice';
    options: {
        value: string;
        label: string;
        icon?: string;
    }[];
} | {
    widget: 'icon';
} | {
    widget: 'color';
    options?: {
        value: string;
        label: string;
        icon?: string;
    }[];
} | {
    widget: 'image';
} | {
    widget: 'status';
    options: ContentFieldColoredOption[];
} | {
    widget: 'copy-text';
} | {
    widget: 'progress';
    options: ContentFieldColoredOption[];
} | {
    widget: 'timeline-date';
    precisions?: ('year' | 'about' | 'month' | 'day')[];
    range: boolean;
}
/** Reserved for a person: the value is a person's id. The library has no person picker yet, so it is drawn as a text field. */
 | {
    widget: 'people';
} | {
    widget: 'item-ref';
    allowedTypeKeys: string[];
} | {
    widget: 'item-ref-list';
    allowedTypeKeys: string[];
    min?: number;
    max?: number;
} | {
    widget: 'list';
    item: ContentFieldConfig;
    min?: number;
    max?: number;
}
/**
 * A list of pictures drawn as one gallery (many files dropped at once, a row each). `item` is the picture: a group with an `image`
 * (an asset reference) and an `alt`, and optionally a `title`, a `caption` and a `credit` group (`label`, `href`).
 */
 | {
    widget: 'gallery';
    item: ContentFieldConfig;
    min?: number;
    max?: number;
} | {
    widget: 'group';
    fields: ContentFieldConfig[];
});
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

/** A place that uses an item: a page or another block. */
interface CmsItemUsage {
    /** Unique in the list. */
    id: string;
    title: string;
    kind: 'page' | 'block';
    /** Where the place opens, for a link. */
    href?: string;
    /** For a page: where visitors see it (`/` for the home page), so the preview can open it. */
    path?: string;
}
/** Everything the panel opens an item with. Plain data: it may come from a server. */
interface CmsItemEditorState {
    item: {
        id: string;
        title: string;
        typeKey: string;
        /** The type's name in words ("Hero"). */
        typeLabel: string;
        /** `false`: one content serves every language, so there are no language tabs. */
        translatable: boolean;
    };
    /** The language this state is for. */
    language: string;
    /** The newest saved version of this entry, which the next save is based on; `null` when none exists yet. */
    baseVersion: number | null;
    /** The newest version's status, `null` when there is none. */
    status: 'draft' | 'published' | null;
    /** The type's field descriptions: the form is built from these alone. */
    fields: ContentFieldConfig[];
    content: Record<string, unknown>;
    /** `own`: this entry's newest version; `english`: a language with no entry starts from English; `empty`: nothing yet. */
    startedFrom: 'own' | 'english' | 'empty';
    /** Only some callers (owners) may delete. */
    canDelete: boolean;
    /** Every place the item is used. */
    usedIn: CmsItemUsage[];
    /** The `richtext` text paths written in Markdown (`summary`, `items.*.body`); they use the panel's `markdownEditor`. */
    markdownPaths?: string[];
    /** The picture shown while the item's own `image` is empty, so the editor shows what visitors see. */
    defaultImage?: {
        src: string;
        alt: string;
    };
}
/** One field problem of a refused save: the dotted path (`items.1.title`) and what is wrong. */
interface CmsItemIssue {
    path: string;
    message: string;
    /** For a refused reference: why, so `words.referenceReasons` can say it. */
    code?: 'missing' | 'not-reusable' | 'cycle';
}
/** Why an operation did nothing. Raw errors never reach the panel; each refusal says what the screen needs. */
type CmsItemRefusal = {
    ok: false;
    kind: 'stale';
    newerVersion: number;
    changedBy: string | null;
} | {
    ok: false;
    kind: 'invalid';
    issues: CmsItemIssue[];
} | {
    ok: false;
    kind: 'in-use';
    places: CmsItemUsage[];
} | {
    ok: false;
    kind: 'not-found';
} | {
    ok: false;
    kind: 'forbidden';
} | {
    ok: false;
    kind: 'failed';
};
/** What every operation answers: its value, or a typed refusal. */
type CmsItemResult<T> = {
    ok: true;
    value: T;
} | CmsItemRefusal;
/** The operations of one content item. A site maps its auth-guarded server actions to these. */
interface CmsItemSource {
    /** The item in a language, ready for the form. */
    load: (itemId: string, language: string) => Promise<CmsItemResult<CmsItemEditorState>>;
    /** Saves `content` as a new draft on `baseVersion` (`null`: the entry has none yet); a stale base is refused. */
    saveDraft: (itemId: string, language: string, content: Record<string, unknown>, baseVersion: number | null) => Promise<CmsItemResult<CmsItemEditorState>>;
    /** Makes `version` (the entry's newest) the live one. */
    publish: (itemId: string, language: string, version: number) => Promise<CmsItemResult<CmsItemEditorState>>;
    /**
     * Opens the site with the editor's drafts showing (the site's preview switch). Left out, the panel has no Preview.
     * Called with the state the panel shows, whose `usedIn` places (and their `path`) say which page to open.
     */
    preview?: (itemId: string, language: string, state: CmsItemEditorState) => void;
    /** Deletes the item. Left out, the panel has no Delete. */
    remove?: (itemId: string) => Promise<CmsItemResult<void>>;
    /** The picture library and upload the item's `image` fields use. Left out, those fields have nothing to choose from. */
    assets?: AssetPickerSource;
    /** The items a reference field offers, in the language being edited. */
    itemRefs?: (field: {
        path: string;
        allowedTypeKeys: string[];
    }, language: string) => ItemRefSource;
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

/** One section of a page, as a page layout stores it: its template and the ids of the items in each slot, in order. */
interface PageLayoutSection {
    /** Unique within the page and stable, so a moved section is still recognised. */
    key: string;
    /** The key of its template. */
    template: string;
    /** The id the section is linked to on the page (`#anchor`). */
    anchor?: string;
    /** Slot key to the ids of its items, in order. A slot with no items may be left out. */
    slots: Record<string, string[]>;
}
/** One slot of a template: which block types it takes and how many. */
interface PageLayoutSlot {
    key: string;
    label: string;
    /** The block types it takes. */
    allowedTypeKeys: string[];
    /** The fewest items it needs to publish; a draft may have fewer. */
    min?: number;
    /** The most items it holds. */
    max?: number;
}
/** A named layout for a section, with its slots. */
interface PageLayoutTemplate {
    key: string;
    name: string;
    slots: PageLayoutSlot[];
}
/** A block type the "add a block" picker can offer. */
interface PageLayoutBlockType {
    key: string;
    /** In words ("Banner", "Help list"). */
    label: string;
}
/** An item that can sit in a slot, as the editor shows it. */
interface PageLayoutItem {
    id: string;
    title: string;
    typeKey: string;
    status?: 'draft' | 'published';
    /** Where it opens, for a link. */
    href?: string;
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

/** Everything the panel opens a page's layout with. Plain data: it may come from a server. */
interface CmsLayoutEditorState {
    /** The page whose layout this is. */
    pageKey: string;
    /** The sections in order, as the newest saved version holds them (none when the page has no layout yet). */
    sections: PageLayoutSection[];
    /** The newest saved version, which the next save is based on; `null` when the page has none yet. */
    baseVersion: number | null;
    /** The newest version's status, `null` when there is none. */
    status: 'draft' | 'published' | null;
    /** The templates "Add a section" offers, plus any the page already uses. */
    templates: PageLayoutTemplate[];
    /** The block types, for their names in the "add a block" picker. */
    blockTypes: PageLayoutBlockType[];
    /** The items the sections hold, by id. */
    items: Record<string, PageLayoutItem>;
    /** Where the editor's preview of this layout opens; `null`: the layout has no preview, so the panel shows no Preview. */
    previewPath?: string | null;
}
/** The values a coded issue is about (a section key, a slot key, a count), for its sentence. */
type CmsLayoutIssueParams = Record<string, string | number | boolean>;
/** The slot-rule codes the panel words itself (`words.issues`); any other code reads `words.issues.other`. */
type CmsLayoutIssueCode = 'layout-template-unknown' | 'layout-slot-unknown' | 'layout-item-missing' | 'layout-type-not-allowed' | 'layout-slot-max' | 'layout-slot-min' | 'layout-section-duplicate' | 'layout-invalid';
/**
 * One problem of a refused save or publish: where it is (a dotted path) and what is wrong, as a stable `code` with its
 * `params`, which the panel words in its own language. `message` is shown only for an issue with no `code`.
 */
interface CmsLayoutIssue {
    path: string;
    code?: string;
    params?: CmsLayoutIssueParams;
    message?: string;
}
/**
 * Why an operation did nothing. Raw errors never reach the panel; each refusal says what the screen needs. The kinds are
 * the item panel's, so the same server actions' answers fit; `in-use` does not happen to a layout and reads as `failed`.
 */
type CmsLayoutRefusal = {
    ok: false;
    kind: 'stale';
    newerVersion: number;
    changedBy: string | null;
} | {
    ok: false;
    kind: 'invalid';
    issues: CmsLayoutIssue[];
} | {
    ok: false;
    kind: 'in-use';
    places?: unknown;
} | {
    ok: false;
    kind: 'not-found';
} | {
    ok: false;
    kind: 'forbidden';
} | {
    ok: false;
    kind: 'failed';
};
/** What every operation answers: its value, or a typed refusal. */
type CmsLayoutResult<T> = {
    ok: true;
    value: T;
} | CmsLayoutRefusal;
/** The operations of one page's layout. A site maps its auth-guarded server actions to these. */
interface CmsLayoutSource {
    /** The page's newest layout, with the templates, block types and items the editor draws. */
    load: (pageKey: string) => Promise<CmsLayoutResult<CmsLayoutEditorState>>;
    /** Saves `sections` as a new draft on `baseVersion` (`null`: the page has none yet); a stale base is refused. */
    saveDraft: (pageKey: string, sections: PageLayoutSection[], baseVersion: number | null) => Promise<CmsLayoutResult<CmsLayoutEditorState>>;
    /** Makes `version` (the page's newest) the live one; a slot below its minimum is refused with coded issues. */
    publish: (pageKey: string, version: number) => Promise<CmsLayoutResult<CmsLayoutEditorState>>;
    /** The reusable items of the given types a slot can take, matching what was typed. Left out, "add a block" offers none. */
    reusableItems?: (pageKey: string, typeKeys: string[], query: string) => Promise<CmsLayoutResult<PageLayoutItem[]>>;
    /** Makes a new, empty block of a type; the panel puts it in the slot it was asked for. Left out, none can be made. */
    createBlock?: (pageKey: string, typeKey: string) => Promise<CmsLayoutResult<PageLayoutItem>>;
}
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

/** The words of a content item's draft and publish bar. Required by an app that edits content as a draft: no English is shown. */
interface ItemDraftWords {
    saveDraft: string;
    savingDraft: string;
    publish: string;
    publishing: string;
    /** Said while the form holds changes that are not saved as a draft. */
    unsaved: string;
    draftSaved: string;
    published: string;
    /** Said when a request failed and the app gave no message. */
    failed: string;
    /** The button that takes back the last change (needs `onUndo`). */
    undo?: string;
    /** The button on a refused, out-of-date save that loads the item again (needs `onReload`). */
    reload?: string;
}
/** The words of a task's dates. Without them the dates are not drawn: the library has no English to label them with. */
interface ItemDateWords {
    /** The group the dates sit in. */
    group: string;
    /** The one date of a milestone (a point in time). */
    date: string;
    start: string;
    /** The label of a task's due date, which can have a start date inside it. */
    end: string;
    /** What an empty date says, muted, in place of a dash ("No due date"). */
    empty?: string;
    /**
     * How the generated due date field is set up, for an app that is not in English or offers fewer precisions: its words
     * (`timelineDateLabels`), the precisions it offers (`timelineDatePrecisions`) and how its value reads in view mode.
     */
    field?: Pick<DynamicFieldConfig, 'timelineDateLabels' | 'timelineDatePrecisions' | 'renderValue'>;
}
/** Every word the drawer shows. All of them come from the app: the library has no English fallback. */
interface ItemDetailsWords {
    /** The label of the done switch. */
    doneLabel: string;
    /** The words on the done button while the item is open: "Mark complete". @default 'Mark complete' */
    markComplete?: string;
    /** The words on the done button once the item is done: "Completed". @default 'Completed' */
    completed?: string;
    /** The label of the description field, and the name of the group it sits in. */
    descriptionLabel: string;
    /** The words of the read-only done switch and of a yes/no property. */
    yes: string;
    no: string;
    /** The Save and Cancel buttons beside a field being edited, and what is announced while and after a save. */
    save: string;
    cancel: string;
    saving: string;
    saved: string;
    /** Announced when a save is refused because a field is invalid. */
    invalid: string;
    /** The label of the title field. Without it the title is only a heading; with it, and `onPatch`, the title is edited in place. */
    titleLabel?: string;
    /** The words of the dates; without them a task's dates are not drawn. */
    dates?: ItemDateWords;
    /** The draft and publish bar's words; without them a `draft` item has no bar. */
    draft?: ItemDraftWords;
    /**
     * Every word of the children's list (adding, moving, removing, undoing). Required for an item with children, so none falls
     * back to English: without it the children are not drawn. `addFirstItem` may be left out (the empty list then says `addItem`).
     */
    checklist?: Required<Omit<ChecklistLabels, 'addFirstItem'>> & Pick<ChecklistLabels, 'addFirstItem'>;
    /** The sentences of a coded refusal returned by `onPatch`. Without them a refusal reads as `invalid`. */
    refusals?: ItemRefusalWords;
    /** The meta line: the version, and who last edited it and when. */
    version: (version: number) => string;
    /**
     * Who last edited it and when. `at` is the stored timestamp as the view holds it (an ISO string); the app formats it in its
     * own language and its visitor's time zone, as it does every other date.
     */
    lastEdited: (by: string | null, at: string) => string;
}
/** The sentences of a refusal, in the app's language: none has an English default. */
interface ItemRefusalWords {
    /** Another person saved a newer version first: who (`null` when unknown) and which version. */
    stale: (changedBy: string | null, newerVersion: number) => string;
    /** One refused field: its issue's code, the numbers it needs and the field's name. The sentences of every issue are joined. */
    issue: (code: string, params: Record<string, unknown>, path: string) => string;
    inUse: string;
    notFound: string;
    forbidden: string;
    failed: string;
}

/** What a column's filter compares. */
type DataTableFilterType = 'text' | 'number' | 'date';
/**
 * How a filter compares a cell's value with its `filter`, named as AG Grid names them. For a date, `lessThan` reads as
 * "before" and `greaterThan` as "after".
 */
type DataTableFilterOperator = 'contains' | 'notContains' | 'equals' | 'notEqual' | 'startsWith' | 'endsWith' | 'lessThan' | 'greaterThan' | 'blank' | 'notBlank';
/** The words of the column menu and the filter bar. Any left out are English. */
interface DataTableMenuLabels {
    /** The accessible name of a column's menu button, from the column's label. */
    columnMenu?: (columnLabel: string) => string;
    /** The menu item that sorts the column ascending. */
    sortAscending?: string;
    /** The menu item that sorts the column descending. */
    sortDescending?: string;
    /** The menu item that opens the column's filter. */
    filter?: string;
    /** The menu item that opens the sort choices. */
    sortMenu?: string;
    /** The menu item that opens the choices for moving the column. */
    moveColumn?: string;
    /** The item that moves the column one place left. */
    moveLeft?: string;
    /** The item that moves the column one place right. */
    moveRight?: string;
    /** The menu item that hides the column. */
    hideColumn?: string;
    /** @deprecated Not used: columns are shown again from the toolbar's Columns panel, not from a plus in the header. */
    showHiddenColumns?: string;
    /** The accessible name of the filter popover, from the column's label. */
    filterTitle?: (columnLabel: string) => string;
    /** The accessible name of the operator list. */
    operator?: string;
    /** The label of the value input. */
    value?: string;
    /** The button that applies the filter. */
    apply?: string;
    /** The button that removes the column's filter. */
    clear?: string;
    /** What a refused value says: out of range, not a number or day, too long, or an operator the column does not offer. @default 'Enter a valid value.' */
    invalidValue?: string;
    /** The words for an operator on a column of this type, for example "Contains" or, for a date, "Before". */
    operatorLabel?: (operator: DataTableFilterOperator, filterType: DataTableFilterType) => string;
    /** The accessible name of the bar of active filters. */
    filters?: string;
    /** The accessible name of a chip's remove button, from the chip's text ("Status contains paid"). */
    removeFilter?: (summary: string) => string;
    /** The button that removes every filter. */
    clearAll?: string;
}
/** What a screen reader is told while a row is moved: which step of the move, the row and where it stands now. */
interface DataTableReorderEvent {
    type: 'lift' | 'move' | 'drop' | 'cancel';
    /** The row's id. */
    id: string | number;
    /** The row's place in the table now, counting from 1. For `move` and `drop`, the place it is over. */
    position: number;
    /** How many rows the table has. */
    total: number;
}

/** The words of the toolbar's panels. Any left out are English. */
interface DetailsTableToolbarLabels {
    /** The Columns button, which opens the panel that shows and hides columns. The key keeps its old name. @default 'Columns' */
    options?: string;
    /** The Columns panel's heading. */
    showHideColumns?: string;
    /** How many columns are hidden, beside that heading. */
    hiddenCount?: (count: number) => string;
    /** The Filter button while filters are in force, with how many. */
    filterCount?: (count: number) => string;
    /** The Filter panel when no filter is in force. */
    noFilters?: string;
    /** The label of the column choice that starts a new filter. */
    addFilter?: string;
    /** The button of that choice before a column is picked. */
    pickColumn?: string;
    /** What a filter value field says when its value is not one the column can be filtered by. */
    invalidValue?: string;
    /** The label of the Sort panel's column choice. */
    sortBy?: string;
    /** The Sort panel's choice that sorts by no column. */
    noSort?: string;
    /** The label of the Sort panel's direction choice. */
    direction?: string;
    /** The Sort panel's button that removes the sort. */
    clearSort?: string;
    /** The search button's and the box's accessible name. */
    search?: string;
    /** The search box's placeholder. */
    searchPlaceholder?: string;
    /** The accessible name of the button that empties the search box. */
    clearSearch?: string;
    /** The More button's accessible name: the menu of the page's extra actions, and at phone width of Sort, Columns, the toggle and the help. */
    more?: string;
    /** The info button's accessible name and its menu item, which show the table's hint. */
    help?: string;
    /** The accessible name of the status line's group of quick filters. */
    quickFilters?: string;
    /** The count at the right of the status line (`toolbarCount`), for example "178 of 622". */
    shownOf?: (shown: number, total: number) => string;
}
/** The words `DetailsTable` shows itself. Give them in the page's language; any left out are English. */
interface DetailsTableLabels {
    /** The table's hint, behind the toolbar's info button. */
    hint?: string;
    /** Shown instead of the table when there are no rows. */
    empty?: string;
    /** @deprecated Not used: the toolbar's Columns button (`toolbar.options`) replaced the old Columns button. */
    columns?: string;
    /** @deprecated Not used: the Columns panel counts the hidden columns (`toolbar.hiddenCount`). */
    columnsHidden?: (count: number) => string;
    /** A columns menu item's accessible name. */
    showColumn?: (columnLabel: string) => string;
    /** Shown under the header when the filters leave no row. */
    noMatches?: string;
    /** The words of the column menus and the filter bar. Any left out are English. */
    menu?: DataTableMenuLabels;
    /** The words of the toolbar: its Filter, Sort and Columns panels, the search, the More menu, the status line and the chips. Any left out are English. */
    toolbar?: DetailsTableToolbarLabels;
    /** The hint behind the toolbar's info button while rows can be moved (`reorderable`). */
    reorderHint?: string;
    /** The drag handle's accessible name (`reorderable`). */
    reorderRow?: string;
    /** The sentence a screen reader is told as a row is lifted, moved, dropped or put back (`reorderable`). */
    reorderAnnouncement?: (event: DataTableReorderEvent) => string;
    /** What a screen reader is told about a lifted row (`reorderable`). */
    reorderInstructions?: string;
    /** The panel's close button. */
    closeDetails?: string;
    /** The accessible name of the panel's "..." menu button (see `getRowMenuItems`). */
    rowMenu?: string;
    /** What the panel says while a new row is being made (`pending`). */
    pending?: string;
    /** The accessible name of the bar on the top of the page while rows are on their way (`loading`). @default 'Loading…' */
    loading?: string;
    /** The message above the rows when they could not be loaded (`loadFailed`). */
    loadFailed?: string;
    /** The message above the rows when they have not come after `slowAfterMs` (`loading`). */
    loadSlow?: string;
    /** The button of those two messages. @default 'Try again' */
    retry?: string;
    /** The accessible name of the bar over the table while a change is on its way (`busy`). */
    busy?: string;
    /** The label of the page size choice (`pagination`). */
    rowsPerPage?: string;
    /** The range shown in the pager, for example "1–25 of 34" (`pagination`). */
    rowsShown?: (from: number, to: number, total: number) => string;
    /** The previous page button's accessible name (`pagination`). */
    previousPage?: string;
    /** The next page button's accessible name (`pagination`). */
    nextPage?: string;
    /** The accessible name and tooltip of a row's trash button, from the row's title (`onRemoveRow`). */
    removeRow?: (title: string) => string;
    /** The accessible name of a row's checkbox, from the row's title (`selectable`). */
    selectRow?: (title: string) => string;
    /** The accessible name of the header checkbox that ticks every row on the page (`selectable`). */
    selectAll?: string;
    /** What the floating bar says, for example "3 rows selected" (`selectable`). */
    selected?: (count: number) => string;
    /** The accessible name of the bar's trash button (`onRemoveSelected`). */
    removeSelected?: string;
    /** The accessible name of the bar's close button, which clears the selection (`selectable`). */
    clearSelection?: string;
    /**
     * What the dragged element says while several ticked rows are dragged together, from how many, in the site's own word for its
     * rows ("3 components").
     * @default (count) => `${count} items`
     */
    dragging?: (count: number) => string;
}

/**
 * The words of the table under the log: every one required, so no English default reaches a screen in another
 * language. The words of a load that fails or runs slow are here, since a log asks a server for its rows.
 */
type AuditLogTableWords = Required<Omit<DetailsTableLabels, 'menu' | 'toolbar' | 'columns' | 'columnsHidden' | 'empty' | 'rowMenu'>> & {
    toolbar: Required<DetailsTableToolbarLabels>;
    menu: Required<Omit<DataTableMenuLabels, 'showHiddenColumns'>>;
};
/** Every word of the log, and every one required. Build them with `createAuditLogWords(catalog)` from `@littlebranches/giselle-mui/cms-words`. */
interface AuditLogWords {
    /** The when column's header. */
    when: string;
    /** The person column's header. */
    person: string;
    /** The action column's header. */
    action: string;
    /** The subject column's header. */
    subject: string;
    /** The details column's header. */
    note: string;
    /** Said where an entry has no person. */
    noPerson: string;
    /** Shown instead of the table when nothing is recorded. */
    empty: string;
    /** The words of the table under the log. */
    table: AuditLogTableWords;
}

/** What the CMS change log records. The sections SDK's `CmsChangeLogAction` is the same list. */
type CmsChangeLogActionKey = 'publish_item' | 'publish_layout' | 'delete_item' | 'save_template' | 'register_asset' | 'create_page' | 'update_page' | 'unpublish_page' | 'rename_page' | 'delete_page' | 'replace_asset' | 'delete_asset' | 'set_asset_alts';
/** The facts an entry's drawer can show from the record's `detail`, each named once (`from` and `to` mean an address for a page and a file for an image). */
type CmsChangeLogFactKey = 'page' | 'address' | 'oldAddress' | 'newAddress' | 'file' | 'oldFile' | 'newFile' | 'type' | 'title' | 'template' | 'languages';
/** The words of the facts, by key. */
type CmsChangeLogFactLabels = Record<CmsChangeLogFactKey, string>;
/** One line of the CMS change log, typed by its shape: the SDK's `CmsChangeLogEntry` fits as it is. */
interface CmsChangeLogRecord {
    id: number | string;
    /** When it happened (ISO 8601). */
    at: string;
    /** Who did it; `null` when nobody can be named. */
    userEmail: string | null;
    action: CmsChangeLogActionKey;
    /** The item, layout, page or template it was about. */
    subjectId: string | null;
    language: string | null;
    version: number | null;
    /** Extra facts some actions record (a page's key and address, an asset's path). Only text values are read. */
    detail: Record<string, unknown> | null;
}
/** What `load` is asked for: the SDK's `CmsChangeLogQuery` accepts it as it is. `from` is inclusive, `to` exclusive (ISO 8601). */
interface CmsChangeLogRequest {
    person?: string;
    action?: CmsChangeLogActionKey;
    from?: string;
    to?: string;
    /** From 1. */
    page: number;
    pageSize: number;
}
/** One page of the log and the number of entries that match, over all pages: the SDK's `CmsChangeLogPage` fits as it is. */
interface CmsChangeLogResult {
    entries: readonly CmsChangeLogRecord[];
    total: number;
}
/** Every word of the view: the audit log's, a sentence per kind of change, and the note of a version. */
interface CmsChangeLogWords extends AuditLogWords {
    actions: Record<CmsChangeLogActionKey, string>;
    /** The note of an entry that names a version. */
    version: (version: number) => string;
    /** The entry drawer: its heading, the label of each fact the record's detail gives, and the drawer's own words. */
    entry: {
        heading: string;
        facts: CmsChangeLogFactLabels;
        drawer: ItemDetailsWords;
    };
}

interface AssertCompleteWordsOptions {
    /**
     * Words that are meant to read the same as in English (for example "OK"), by dotted path: `'preview'`,
     * `'delete.cancel'`, or a function-valued word such as `'list.moveUp'`.
     */
    allowSameAsEnglish?: string[];
}

/** The two functions a test runner gives. Vitest (with `globals`) and Jest have them as globals; otherwise pass them in. */
interface CmsConformanceRunner {
    describe: (name: string, fn: () => void) => void;
    it: (name: string, fn: () => unknown) => void;
}
type RefusalKind = CmsItemRefusal['kind'];
interface CmsConformanceOptions {
    /** The wiring under test: the server actions your app gives the details drawer's content mode (`ItemDetails` with `contentItem`), as the caller allowed to edit. */
    source: CmsItemSource;
    /** The words your app gives the panel. */
    words: CmsItemEditorWords;
    /** The languages your app offers as tabs. */
    languages: string[];
    /** An item that exists and that the `source` caller may edit. */
    itemId: string;
    /**
     * The same wiring as a caller without the role. It must refuse everything with `forbidden` and read nothing.
     * Build it the way your app builds the real one (for example a server action called with no session).
     */
    unauthorized: CmsItemSource;
    /** How many times your app has read its data so far; the suite compares it before and after a call. */
    reads: () => number;
    /** The language the words are written in, for `assertCompleteWords`. @default the first of `languages` */
    locale?: string;
    /** Passed to `assertCompleteWords`. */
    allowSameAsEnglish?: AssertCompleteWordsOptions['allowSameAsEnglish'];
    /** An id that matches no item. @default 'conformance-missing-item' */
    missingItemId?: string;
    /** A language the item has no entry for yet: `load` must then say it did not start from the language's own entry. */
    untranslated?: {
        language: string;
        itemId?: string;
    };
    /**
     * Calls that your app knows are refused, one per kind you want checked (a stale save, an invalid one, a delete of an
     * item that is in use, a failure). Each returns the source's answer, which must be that typed refusal.
     */
    refusals?: Partial<Record<Exclude<RefusalKind, 'forbidden' | 'not-found'>, () => Promise<unknown>>>;
    /** The test runner's `describe` and `it`. @default the globals */
    runner?: CmsConformanceRunner;
    /** Your app's wiring of `CmsLayoutPanel`, checked the same way when given. `reads` counts its reads too. */
    layout?: CmsLayoutConformanceOptions;
    /** Your app's wiring of `CmsChangeLog`, checked the same way when given. `reads` counts its reads too. */
    changeLog?: CmsChangeLogConformanceOptions;
}
/** The change log view's wiring under test. */
interface CmsChangeLogConformanceOptions {
    /** The `load` your app gives `CmsChangeLog` (a server action over the SDK's `changeLog`), as a caller allowed to read the log. */
    load: (request: CmsChangeLogRequest) => Promise<CmsChangeLogResult>;
    /** The same wiring as a caller without the role. It must reject and read nothing. */
    unauthorized: (request: CmsChangeLogRequest) => Promise<CmsChangeLogResult>;
    /** The words your app gives the view. */
    words: CmsChangeLogWords;
    /** The language the words are written in, for `assertCompleteWords`. @default the suite's `locale` */
    locale?: string;
    /** Passed to `assertCompleteWords`. */
    allowSameAsEnglish?: AssertCompleteWordsOptions['allowSameAsEnglish'];
}
type LayoutRefusalKind = CmsLayoutRefusal['kind'];
/** The layout panel's wiring under test: the same checks as the item panel's, for one page's layout. */
interface CmsLayoutConformanceOptions {
    /** The server actions your app gives `CmsLayoutPanel`, as the caller allowed to edit. */
    source: CmsLayoutSource;
    /** The same wiring as a caller without the role. It must refuse everything with `forbidden` and read nothing. */
    unauthorized: CmsLayoutSource;
    /** The words your app gives the layout panel. */
    words: CmsLayoutPanelWords;
    /** A page whose layout exists and that the `source` caller may edit. */
    pageKey: string;
    /**
     * A page key your app answers `not-found` for. Left out, that check does not run: a well-formed key with no layout may
     * open as an empty layout (the sections SDK's actions do). A malformed key is always checked.
     */
    missingPageKey?: string;
    /** The language the words are written in, for `assertCompleteWords`. @default the suite's `locale` */
    locale?: string;
    /** Passed to `assertCompleteWords`. */
    allowSameAsEnglish?: AssertCompleteWordsOptions['allowSameAsEnglish'];
    /** Calls that your app knows are refused, by kind (a stale save, an invalid one, a failure). */
    refusals?: Partial<Record<Exclude<LayoutRefusalKind, 'forbidden' | 'not-found' | 'in-use'>, () => Promise<unknown>>>;
}
/**
 * Registers the tests every CMS consumer runs against its own wiring of the details drawer's content mode. Call it from a test file:
 *
 * ```ts
 * runCmsConformance({ source, words, languages: ['sl', 'en'], itemId, unauthorized, reads });
 * ```
 *
 * It checks that: an operation that fails answers a typed refusal, never a raw error; a caller without the role is
 * `forbidden` before anything is read; a malformed id reads nothing; `preview` and `assets` are a function / a source or
 * absent (absent ones leave their buttons out); `load` for every language answers its own language and where it started
 * from; each refusal kind you provoke is the kind the panel has words for; and the words are a complete translation.
 */
declare function runCmsConformance(options: CmsConformanceOptions): void;

export { type CmsConformanceOptions, type CmsConformanceRunner, type CmsLayoutConformanceOptions, runCmsConformance };
