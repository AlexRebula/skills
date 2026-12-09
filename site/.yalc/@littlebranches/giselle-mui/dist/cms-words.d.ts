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
/** @deprecated Renamed `CmsItemEditorWords`: `CmsItemPanel` is gone and the editor is what is left. The same type. */
type CmsItemPanelWords = CmsItemEditorWords;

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

/**
 * Every word of the dialog, and every one required, so no English default reaches a screen in another language. Build
 * them with `createCreatePageDialogWords(catalog)` from `@littlebranches/giselle-mui/cms-words`.
 */
interface CreatePageDialogWords {
    /** The dialog's heading. */
    dialogTitle: string;
    /** The title field's label. */
    title: string;
    /** The address field's label. */
    slug: string;
    /** Under the address field: where the page will be, from the address shown. */
    slugHelp: (slug: string) => string;
    /** The Create button. */
    create: string;
    /** The Create button while the page is being made. */
    creating: string;
    /** The Cancel button. */
    cancel: string;
    /** An empty required field, from its label (`required`, `title-required`). */
    required: (label: string) => string;
    /** A text over its limit, from its label and the limit (`too-big`). */
    tooLong: (label: string, max: number) => string;
    /** An address that is not lowercase words joined by single hyphens (`wrong-format`). */
    slugFormat: string;
    /** An address a fixed part of the site uses (`slug-reserved`), from the address. */
    slugReserved: (slug: string) => string;
    /** An address another page uses (`slug-taken`), from the address. */
    slugTaken: (slug: string) => string;
    /** The page key made for the page is taken (`page-key-taken`), from the key: trying again makes a new one. */
    pageKeyTaken: (pageKey: string) => string;
    /** A refusal with a code the dialog has no words for. */
    refused: string;
    /** `onCreate` threw: the page was not made (a lost connection, say). */
    failed: string;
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
/**
 * Every word of a page's drawer actions, and every one required, so no English default reaches a screen in another language.
 * Build them with `createPageItemActionsWords(catalog)` from `@littlebranches/giselle-mui/cms-words`.
 */
interface PageItemActionsWords {
    /** The Unpublish button. */
    unpublish: string;
    /** The Unpublish button while it works. */
    unpublishing: string;
    /** Said after the page was unpublished: visitors no longer see it. */
    unpublished: string;
    /** The Rename button (it renames the page's address). */
    rename: string;
    /** The rename dialog's heading. */
    renameTitle: string;
    /** The address field's label. */
    slugLabel: string;
    /** The label of a fixed page's address, shown read-only. */
    address: string;
    /** Under the address field: the old address redirects to the new one, from the old address. */
    redirectNote: (oldSlug: string) => string;
    /** The Rename button of the dialog. */
    renameConfirm: string;
    /** The same while it works. */
    renaming: string;
    /** An empty address. */
    slugRequired: string;
    /** An address that is not lowercase words joined by single hyphens. */
    slugFormat: string;
    /** An address over the limit, from the limit. */
    slugTooLong: (max: number) => string;
    /** The address typed is the page's own. */
    slugSame: string;
    /** The Delete button. */
    delete: string;
    /** The delete dialog's heading. */
    deleteTitle: string;
    /** What deleting does: the page is removed and its old address stops resolving, from the page's address (`null` when it has none). */
    deleteMessage: (slug: string | null) => string;
    /** The Delete button of the dialog. */
    deleteConfirm: string;
    /** The same while it works. */
    deleting: string;
    /** The Cancel button of the dialogs. */
    cancel: string;
    /** An action threw: nothing changed (a lost connection, say). */
    failed: string;
}

/**
 * Every word of the form, and every one required, so no English default reaches a screen in another language. Build them
 * with `createPageDetailsFormWords(catalog)` from `@littlebranches/giselle-mui/cms-words`, then override any you like.
 */
interface PageDetailsFormWords {
    /** A language's name, by code; a code with no name shows as it is. */
    languages: Record<string, string>;
    /** The title field's label, from the language's name. */
    title: (language: string) => string;
    /** The description field's label, from the language's name. */
    description: (language: string) => string;
    /** The share picture's label. */
    shareImage: string;
    /** Under the share picture: what it is for, and that empty uses the site's default picture. */
    shareImageHelp: string;
    /** The alternative text field's label, from the language's name. */
    shareImageAlt: (language: string) => string;
    /** Under the required language's alternative text: it is needed once a picture is chosen. */
    shareImageAltHelp: string;
    /** An empty required field, from its label. */
    required: (label: string) => string;
    /** A text over its limit, from its label and the limit. */
    tooLong: (label: string, max: number) => string;
    /** The Save button. */
    save: string;
    /** The Save button while the save runs. */
    saving: string;
    /** Announced after a save succeeded. */
    saved: string;
    /** Announced when Save is refused because a field is invalid. */
    invalidFields: string;
    /** The words of the picture picker. */
    assets: AssetPickerLabels;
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

/**
 * Every word of the media library, and every one required, so no English default reaches a screen in another language.
 * Build them with `createMediaLibraryWords(catalog)` from `@littlebranches/giselle-mui/cms-words`.
 */
interface MediaLibraryWords {
    empty: string;
    /** Shown for an image with no label and no usable path. */
    unnamed: string;
    /** What one image is called above its title in the drawer: "Image". */
    kindLabel: string;
    /** The list's column heads. */
    columns: {
        preview: string;
        name: string;
        size: string;
        usage: string;
        alt: string;
    };
    dimensions: (width: number, height: number) => string;
    /** A size in bytes in the language's units: `120 KB`, `1.4 MB`. */
    fileSize: (bytes: number) => string;
    /** The usage count: "Not used anywhere", "Used in 3 places". */
    usedOn: (count: number) => string;
    altMissing: string;
    /** From the names of the languages that have an alt text, joined. */
    altSet: (languages: string) => string;
    /** The labels of the drawer's fields; `usages` and `preview` also name their groups. */
    fields: {
        preview: string;
        file: string;
        replace: string;
        replaceHelp: string;
        usages: string;
    };
    altHelp: string;
    altField: (language: string) => string;
    /** The drawer's Save, its pending and Cancel words, and what is announced after a save. */
    altSave: string;
    altSaving: string;
    altCancel: string;
    altSaved: string;
    altFailed: string;
    /** Announced when a save is refused because a field is invalid. */
    invalid: string;
    /** An alt text over its limit, from its field's label and the limit. */
    tooLong: (label: string, max: number) => string;
    /** Replacing a file. */
    replacing: string;
    replaced: string;
    replaceFailed: string;
    /** A file of a type the library does not accept, from the file and what is allowed ("a JPEG, PNG or WebP image"). */
    wrongType: (file: File, allowed: string) => string;
    /** A file over the size limit, from the file, its size and the limit. */
    tooLarge: (file: File, size: string, max: string) => string;
    /** The where-used field: while it loads, and when it could not be loaded. */
    usagesLoading: string;
    usagesFailed: string;
    kinds: {
        item: string;
        layout: string;
        page: string;
    };
    inPublished: string;
    inNewest: string;
    inHistory: string;
    /** The accessible name of the drawer's "..." menu button. */
    menu: string;
    /** The name and tooltip of a row's trash button, and the drawer menu's item, from the image's name. */
    delete: (name: string) => string;
    /** The drawer menu's item that deletes the image. */
    deleteImage: string;
    /** Said while Undo is on offer after one image is deleted, and after several are. */
    removing: (name: string) => string;
    removingMany: (count: number) => string;
    undo: string;
    /** Said once the server has deleted the image. */
    deleted: string;
    deletedFileKept: string;
    deleteInUse: string;
    deleteFailed: string;
    retry: string;
    dismiss: string;
    /** The table's own words: its toolbar, column menus, pager and selection. */
    table: DetailsTableLabels;
    /** Language codes to their names (`{ sl: 'Slovenščina' }`); a code with no name shows as the code. */
    languages: Readonly<Record<string, string>>;
}

/** What a member may do on the site. Mirrors the SDK's roles by value; the library never imports them. */
type MemberRole = 'owner' | 'editor' | 'member';
/** `invited`: the invitation is sent and not yet accepted. `active`: the person has signed in. */
type MemberState = 'invited' | 'active';
interface MembersBoardWords {
    columns: {
        name: string;
        email: string;
        role: string;
        state: string;
    };
    roles: Readonly<Record<MemberRole, string>>;
    states: Readonly<Record<MemberState, string>>;
    /** The small heading over the drawer's title: what one row is called ("Member"). */
    detailsLabel: string;
    /** The label of the role field in the drawer. */
    roleLabel: string;
    /** The toolbar's plus and its menu, one entry per role; `member` is the default the plus runs. */
    invite: Readonly<Record<MemberRole, string>>;
    /** The accessible name of the box the address to invite is typed in. */
    inviteEmail: string;
    /** Said under the table when there is no member. */
    empty: string;
    /** Refused before any call: the address is not an email address. */
    invalidEmail: string;
    /** Refused before any call: the address already belongs to a member. */
    alreadyMember: string;
    /** Refused before any call: the last owner would be removed or demoted. */
    lastOwner: string;
    /** The drawer menu's item that removes the member. */
    remove: string;
    /** The tooltip and accessible name of a row's remove button, from the member's name. */
    removeLabel: (name: string) => string;
    /** The notice while Undo is on offer. */
    removed: (name: string) => string;
    /** The notice once the removal has gone through. */
    removedDone: string;
    undo: string;
    retry: string;
    dismiss: string;
    /** Said when a call throws (offline, a server error). */
    failed: string;
    /** The accessible name of the drawer's "..." menu. */
    menu: string;
    /** The role field's save and its announcements. */
    save: string;
    cancel: string;
    saving: string;
    saved: string;
    invalid: string;
    /** What a yes/no property reads as; the members have none, but the drawer's words are complete. */
    yes: string;
    no: string;
    /** The table's own words (the empty text is `empty`). */
    table: DetailsTableLabels;
}

/** The words of one kind of row, as the list's Type column shows it. */
interface TimelineBoardListKind {
    label: string;
    /** The colour of the chip. Without one the label is plain text, as a phase's is. */
    color?: LabelColor;
}
/** What the words of a move are told. */
interface TimelineBoardMovedInfo {
    /** The milestone's title. */
    title: string;
    /** The title of the phase it landed in. */
    phase: string;
    /** Its place there, from 1, and how many milestones that phase has now. */
    position: number;
    total: number;
}
/** The words of moving a milestone to another phase. Any left out are English. */
interface TimelineBoardMoveWords {
    /** The panel's "..." menu items for a milestone. */
    up: string;
    down: string;
    /** The item that moves it to the end of another phase, from that phase's title ("Move to Build"). */
    toPhase: (phase: string) => string;
    /** What is said when it has moved, with an Undo beside it: where it is now ("Moved Button to Build, 2 of 5."). */
    moved: (info: TimelineBoardMovedInfo) => string;
    /**
     * What is said when it has moved in server mode, to a phase whose other milestones the page does not know, so with no place
     * and no total ("Moved Button to Build.").
     */
    movedTo: (info: {
        title: string;
        phase: string;
    }) => string;
    /**
     * What is said when several milestones have moved together, with an Undo beside it, from how many and the phase they all went to
     * (an empty `phase` when they went to different ones): "Moved 3 components to Build." Say the site's own word for them.
     */
    movedMany: (info: {
        count: number;
        phase: string;
    }) => string;
    /** The accessible name of the drawer of phases shown while a milestone is dragged in server mode. */
    dropDrawer: string;
    /** The row menu's item that opens the phase picker in server mode ("Move to a phase..."), and the picker's title. */
    pick: string;
    /** The picker's search box's accessible name. */
    pickSearch: string;
    /** Said in the picker when the search matches no phase. */
    pickNone: string;
}
/** The views the board can show. */
type TimelineBoardView = 'list' | 'timeline' | 'board';
/** The words of the board view. */
interface TimelineBoardBoardWords {
    /** The accessible name of the row of columns. */
    region: string;
    /** The toolbar's hint, behind its info button. Left out, the table's own English. */
    hint?: string;
    /** Said above the columns while cards cannot be dragged because a sort, a filter or a search is in force; the card's panel menu still moves it. (The drag has no keyboard form: the menus are the keyboard route.) */
    narrowedHint: string;
    /** The accessible name of a column's count, from how many cards ("3 milestones"). */
    count: (cards: number) => string;
    /** Said in a column with no cards. */
    empty: string;
    /** The name of a column's drag handle, the thing it is dragged by. */
    columnHandle: string;
    /** The accessible name of a column's menu button. */
    columnMenu: string;
    /** The menu item that turns a phase's title into a text box. */
    rename: string;
    /** The menu item that opens the phase's own panel (the list of its events). */
    openPhase: string;
    /** The accessible name of the text box a phase's title is typed in ("Phase name"). */
    renameLabel: string;
    addCard: string;
    addPhase: string;
    /** The placeholder of the box a new milestone is named in ("Write a milestone name"). */
    writeName: string;
    /** Said under that box ("Press Enter to create the milestone."). */
    addHint: string;
    /** The menu item that ticks every step of a phase. */
    markPhaseDone: string;
    /** The menu item that unticks every step of a phase. */
    markPhaseNotDone: string;
    /** The accessible name of the tick of a phase that is done ("Prepare is done"). */
    phaseDone: (title: string) => string;
    /** The accessible name of a phase's completion circle, from its title and whether it is done now ("Mark Prepare as done"). */
    tickPhase: (title: string, done: boolean) => string;
    /** The label of the kind of card that is done, in the default progress bar's name ("Done"). */
    doneKind: string;
    /** The label of the kind of card that is not done yet ("Not done"). */
    notDoneKind: string;
    /** The accessible name of a card's completion circle, from the title and whether it is done now ("Mark Button as not done"). */
    tickCard: (title: string, done: boolean) => string;
    /** The count of ticked steps in a column's header ("2 of 5 done"). */
    stepsCount: (done: number, total: number) => string;
    /** The label of the switch that makes the columns as tall as the board, each scrolling inside. */
    fixedColumns: string;
    /** The menu item that deletes a phase. */
    deletePhase: string;
    /** The heading of the dialog that asks before a phase is deleted. */
    deleteTitle: string;
    /** What the dialog says goes with the phase: its cards and the phases under it. */
    deleteWarning: (info: TimelineBoardRemovalInfo) => string;
    confirmDelete: string;
    cancel: string;
    /** The accessible name of a card's button, from its title ("Open Collect the forms"). */
    openCard: (title: string) => string;
    /** The "show more" control of a column with more cards than are loaded (server mode). */
    showMore: string;
    /** The accessible name of a column's progress bar, from its parts and how many cards the column has. */
    progress: (parts: readonly {
        label: string;
        count: number;
    }[], total: number) => string;
}
/** The words of the `'steps'` view: the list's progress and state columns and a row's mark checkbox. */
interface TimelineBoardStepsWords {
    /** The state of a phase, from how many of its steps are ticked. */
    state: {
        done: string;
        started: string;
        notStarted: string;
    };
    /** The list's added columns. */
    columns: {
        mark: string;
        progress: string;
        state: string;
    };
    /** The accessible name of a phase row's mark checkbox, from the phase's title. */
    markPhase: (title: string) => string;
    /** The accessible name of a sub-item row's mark checkbox, from its title. Left out, `markPhase` is used. */
    markStep?: (title: string) => string;
    /** The bar menu's entry that ticks every chosen step. @default 'Mark complete' */
    markChosenDone?: string;
    /** The bar menu's entry that unticks every chosen step, when all are ticked. @default 'Mark incomplete' */
    markChosenUndone?: string;
    /** The selection bar's button that sets the date of every chosen step, and its tooltip. @default 'Set due date' */
    setChosenDate?: string;
    /** The name of the date field in that button's popover. @default 'Due date' */
    chosenDateField?: string;
    /** The settings of that date field (`timelineDatePrecisions`, `timelineDateLabels`), as the site's own step panel gives them. @default a year, a month or a day, no range, English words */
    chosenDateFieldConfig?: Partial<DynamicFieldConfig>;
    /** The popover's button that applies the date. @default 'Apply' */
    chosenDateApply?: string;
    /** The popover's button that clears the date of every chosen step. @default 'Clear date' */
    chosenDateClear?: string;
}
/** The words of the timeline view: the stepper beside it and the count on a card. */
interface TimelineBoardTimelineWords {
    /** The accessible name of the numbered stepper. */
    stepperLabel: string;
    /** The stepper's buttons. */
    next: string;
    back: string;
    /** The line under an open step and on a card, for example "3 / 7 steps". */
    stepsDone: (finished: number, total: number) => string;
    /** A phase's progress on its card with `timeline.show: 'phases'`. @default `${done} of ${total} done` */
    progress?: (done: number, total: number) => string;
    /** Said on a phase's card with `timeline.show: 'phases'` when it has no dates. @default 'no dates yet' */
    noDates?: string;
}
/** What the words are told about rows that are about to be, or have been, removed. */
interface TimelineBoardRemovalInfo {
    /** The title of the one row removed; empty when several rows are. */
    title: string;
    /** How many rows were asked for. */
    asked: number;
    /** How many rows go with them (the milestones of a phase and the phases under it). */
    count: number;
    /** How many of those are milestones. */
    milestones: number;
    /** The titles of the first few that go with them. */
    names: readonly string[];
    /** How many more go that the names do not list. */
    more: number;
}
/** Every word the board shows. */
interface TimelineBoardWords {
    /** The tab labels, shown when the board has more than one view. */
    views: Record<Exclude<TimelineBoardView, 'board'>, string> & {
        /** The label of the Board tab; give it with `words.board`. @default 'Board' */
        board?: string;
        /** The accessible name of the row of tabs. */
        label: string;
        /** The accessible name of the pinned copy of the row of tabs, which a `header` draws under the top bar. @default `label` */
        pinnedLabel?: string;
    };
    /** The words of the `'steps'` view; give them with `subItemView="steps"`. */
    steps?: TimelineBoardStepsWords;
    /** The words of the timeline view; give them when `views` includes `'timeline'`. */
    timeline?: TimelineBoardTimelineWords;
    /** The words of the board view; give them when `views` includes `'board'`. Without them the Board tab is not offered. */
    board?: TimelineBoardBoardWords;
    list: {
        columns: {
            title: string;
            lane: string;
            date: string;
            steps: string;
            /** The `'number'`, `'type'` and `'longTitle'` columns' heads. Left out, `#`, `Type` and `Long title`. */
            number?: string;
            type?: string;
            longTitle?: string;
        };
        /**
         * The words of each row kind in the Type column, by key: `phase`, `subItem` and any key the site's `list.kindOf` gives.
         * Left out, `phase` is a plain "Phase" and `subItem` an "Sub-item" chip.
         */
        kinds?: Readonly<Record<string, TimelineBoardListKind>>;
        /** The small heading over the details panel's title, for example "Phase". */
        detailsLabel: string;
        /** @deprecated Not used: rows are dragged by a handle that shows on hover, with no button to switch it on. */
        reorder?: string;
        /** The table's hint while rows can be dragged, behind the toolbar's info button. */
        reorderHint: string;
        /** @deprecated Not used: the handles are simply not drawn while a column is sorted, filtered or searched. */
        reorderSorted?: string;
        /** The `'sections'` layout's words: a section's chevron ("Collapse Build" / "Expand Build"), its count ("12 components") and its "Show more" button. */
        sections?: {
            /** Said in the dashed box of an open section with no rows. Left out, the board's own empty text (`board.empty`), else "Nothing in this section." */
            empty?: string;
            /** @default `${collapsed ? 'Expand' : 'Collapse'} ${title}` */
            toggle?: (title: string, collapsed: boolean) => string;
            /** @default `${count} items` */
            count?: (count: number) => string;
            /** @default 'Show more' */
            showMore?: string;
            /** A section's count when a filter or search narrows it ("3 of 180"). @default `${shown} of ${total}` */
            matching?: (shown: number, total: number) => string;
            /** The name of the button that renames a section, and of its text box, from the title. @default `Rename ${title}` */
            rename?: (title: string) => string;
            /** The button at the foot of the table that adds a section. @default `words.editor.addPhase` */
            add?: string;
            /** The accessible name of the box a new section's name is typed in. @default 'New section' */
            newName?: string;
            /** The "Show more" button's label while a page is on its way. @default 'Loading more…' */
            loading?: string;
        };
        /** The table's own words: the drag handle's name, what a screen reader is told as a row moves, the empty text. */
        table: DetailsTableLabels;
    };
    panel: {
        /** The link above an item's panel that opens its phase's panel, from the phase's title ("Phase: Discover"). @default `Phase: ${title}` */
        phaseCrumb?: (title: string) => string;
        /** The small heading over an item's panel ("Milestone", "Component", "Step"). @default 'Milestone' */
        itemLabel?: string;
        /** The panel's "..." menu. */
        menu: string;
    };
    editor: {
        addPhase: string;
        /** The title a new phase starts with. */
        newPhaseTitle: string;
        removePhase: string;
        /**
         * The tooltip and accessible name of a row's trash button, said before anything is removed: what the row is and what goes
         * with it ("Remove Gold Club and its 1 milestone"). `info.count` is 0 when nothing goes with it.
         */
        removeLabel: (info: TimelineBoardRemovalInfo) => string;
        /**
         * The notice while Undo is on offer, after one row is removed: its title and what went with it, friendly and in the page's
         * language ("Gold Club and its 3 milestones are removed: A, B, C and 1 more").
         */
        removed: (info: TimelineBoardRemovalInfo) => string;
        /** The same for several rows removed together; `info.asked` is how many rows, `info.title` is empty. */
        removedMany: (info: TimelineBoardRemovalInfo) => string;
        /** The second line of the floating bar for the ticked rows ("1 milestone goes with them"), or nothing when none goes. */
        selectionNote: (info: TimelineBoardRemovalInfo) => string | undefined;
        /** The words of moving a milestone to another phase. Any left out are English. */
        move?: Partial<TimelineBoardMoveWords>;
        /** The Undo button of that notice. */
        undo: string;
        /** The notice once the server has removed it. */
        removedDone: string;
        /** The Retry button of a failed add or remove. */
        retry: string;
        /** The text shown when a save, add or remove fails outright (offline, a server error). */
        failed: string;
        /** The text shown when a date in the form is not a valid month and year. */
        invalidDate: string;
        /** The accessible name of the button that dismisses a refusal's text. */
        dismiss: string;
    };
}

/**
 * The words of the table under the list (its caption, toolbar, column menus, pager and selection), every one required so
 * no English default reaches a screen in another language. `empty` and `rowMenu` are the list's own words; the words of a failed or slow load (`loadFailed`, `loadSlow`, `retry`) are not here, since the list asks no server for rows.
 */
type PageListTableWords = Required<Omit<DetailsTableLabels, 'menu' | 'toolbar' | 'columns' | 'columnsHidden' | 'empty' | 'rowMenu' | 'loadFailed' | 'loadSlow' | 'retry'>> & {
    toolbar: Required<DetailsTableToolbarLabels>;
    menu: Required<Omit<DataTableMenuLabels, 'showHiddenColumns'>>;
};
/**
 * Every word of the list, and every one required. Build them with `createPageListWords(catalog)` from
 * `@littlebranches/giselle-mui/cms-words`.
 */
interface PageListWords {
    /** The title column's header. */
    title: string;
    /** The address column's header. */
    slug: string;
    /** The status column's header. */
    status: string;
    /** The updated column's header. */
    updated: string;
    /** A published page's status, from its version. */
    published: (version: number) => string;
    /** A page that was never published. */
    draft: string;
    /** A page with no address of its own. */
    noAddress: string;
    /** The small heading over the details panel's title. */
    details: string;
    /** Shown instead of the table when there are no pages. */
    empty: string;
    /** The accessible name of the panel's "..." menu. */
    rowMenu: string;
    /** The panel's button (and menu item) that opens the page's layout. */
    openLayout: string;
    /** The words of the table under the list. */
    table: PageListTableWords;
}

/**
 * The plural forms a word has in a language, in i18next's JSON v4 shape: `key_one`, `key_other`, and for Slovenian
 * `key_two` and `key_few` too. `key_zero` is a special form for a count of exactly 0 (i18next reads it the same way).
 */
type Plural<Name extends string, Forms extends string> = {
    [Form in Forms as `${Name}_${Form}`]: string;
};
/** The words of a `DetailsTable` under a list: its hint, toolbar, column menus, pager and selection. */
interface CmsTableWords {
    hint: string;
    noMatches: string;
    /** `{{column}}` */
    showColumn: string;
    reorderHint: string;
    reorderRow: string;
    reorderInstructions: string;
    /** `{{position}}`, `{{total}}` */
    reorderLift: string;
    /** `{{position}}`, `{{total}}` */
    reorderMove: string;
    /** `{{position}}`, `{{total}}` */
    reorderDrop: string;
    /** `{{position}}`, `{{total}}` */
    reorderCancel: string;
    closeDetails: string;
    pending: string;
    loading: string;
    busy: string;
    rowsPerPage: string;
    /** `{{from}}`, `{{to}}`, `{{total}}` */
    rowsShown: string;
    previousPage: string;
    nextPage: string;
    /** `{{title}}` */
    removeRow: string;
    /** `{{title}}` */
    selectRow: string;
    selectAll: string;
    /** `{{count}}` */
    selected: string;
    removeSelected: string;
    clearSelection: string;
    /** `{{count}}`: what the dragged element says while several selected rows are dragged together */
    dragging: string;
    toolbar: {
        options: string;
        showHideColumns: string;
        /** `{{count}}` */
        hiddenCount: string;
        /** `{{count}}` */
        filterCount: string;
        noFilters: string;
        addFilter: string;
        pickColumn: string;
        invalidValue: string;
        sortBy: string;
        noSort: string;
        direction: string;
        clearSort: string;
        search: string;
        searchPlaceholder: string;
        clearSearch: string;
        more: string;
        help: string;
        quickFilters: string;
        /** `{{shown}}`, `{{total}}` */
        shownOf: string;
    };
    menu: {
        /** `{{column}}` */
        columnMenu: string;
        sortAscending: string;
        sortDescending: string;
        filter: string;
        sortMenu: string;
        moveColumn: string;
        moveLeft: string;
        moveRight: string;
        hideColumn: string;
        /** `{{column}}` */
        filterTitle: string;
        operator: string;
        value: string;
        apply: string;
        clear: string;
        filters: string;
        /** `{{summary}}` */
        removeFilter: string;
        clearAll: string;
    };
    /** A filter's operator; `before` and `after` are less and greater than on a date column. */
    operators: {
        contains: string;
        notContains: string;
        equals: string;
        notEqual: string;
        startsWith: string;
        endsWith: string;
        lessThan: string;
        greaterThan: string;
        blank: string;
        notBlank: string;
        before: string;
        after: string;
    };
}
/** The words that do not change with a count. A `{{name}}` is a placeholder; `{{name, lowerFirst}}` lower-cases its first letter. */
interface CmsWordsFixed {
    languageTabs: string;
    /** A language's name, by code. */
    languages: Record<string, string>;
    notTranslated: string;
    noContent: string;
    startedFromEnglish: string;
    startedEmpty: string;
    defaultImage: {
        title: string;
        alt: string;
    };
    loading: string;
    /** Said when an item has not come after 15 seconds. */
    loadSlow: string;
    loadingBar: string;
    status: {
        /** `{{version}}` */
        published: string;
        /** `{{version}}` */
        draft: string;
        none: string;
    };
    saveDraft: string;
    savingDraft: string;
    preview: string;
    publish: string;
    publishing: string;
    unsaved: string;
    draftSaved: string;
    published: string;
    changeAdded: string;
    /** The Undo button, which takes back the last change made since the draft was last saved. */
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
    /** `{{version}}` */
    stale: string;
    /** `{{version}}`, `{{who}}`: used when the person who saved is known. */
    staleBy: string;
    invalid: string;
    referenceReasons: {
        missing: string;
        'not-reusable': string;
        cycle: string;
    };
    refusals: {
        forbidden: string;
        notFound: string;
        failed: string;
    };
    delete: {
        delete: string;
        title: string;
        message: string;
        confirm: string;
        cancel: string;
    };
    whereUsed: {
        /** Used when the item has no title. */
        title: string;
        /** `{{title}}` */
        titleNamed: string;
        /** `{{title}}` */
        open: string;
        page: string;
        block: string;
    };
    checks: {
        /** `{{label}}` */
        notUrl: string;
        notNumber: string;
        notWhole: string;
        /** `{{label}}`, `{{min}}` */
        belowMin: string;
        /** `{{label}}`, `{{max}}` */
        aboveMax: string;
        invalidDate: string;
        /** `{{label}}`, `{{min}}`, `{{max}}` */
        dateOutOfRange: string;
        notAnOption: string;
        /** `{{label}}`: a text field that holds only spaces. */
        blank: string;
    };
    list: {
        /** `{{label, lowerFirst}}` */
        add: string;
        /** `{{title}}` */
        moveUp: string;
        moveDown: string;
        remove: string;
        /** `{{max}}` */
        full: string;
        /** `{{min}}` */
        atMinimum: string;
        /** `{{min}}` */
        tooFew: string;
        /** `{{max}}` */
        tooMany: string;
        /** `{{value}}` */
        notAnOption: string;
        /** `{{title}}`, `{{position}}`, `{{total}}` */
        moved: string;
        added: string;
        removed: string;
        empty: string;
        keyboardHint: string;
        /** `{{number}}` */
        row: string;
        /** `{{title}}` */
        expandRow: string;
        collapseRow: string;
        dragHandle: string;
        pickedUp: string;
    };
    assets: {
        choose: string;
        upload: string;
        dropHint: string;
        remove: string;
        uploading: string;
        none: string;
        dialogTitle: string;
        dialogCancel: string;
        loading: string;
        loadFailed: string;
        /** `{{id}}` */
        notFound: string;
        unsafeAddress: string;
        empty: string;
        /** `{{label}}` */
        pick: string;
        current: string;
        /** `{{path}}` */
        legacyPath: string;
        /** `{{name}}`, `{{allowed}}` */
        wrongType: string;
        /** `{{name}}`, `{{size}}`, `{{max}}` */
        tooLarge: string;
        uploadFailed: string;
    };
    references: {
        search: string;
        noOptions: string;
        loading: string;
        change: string;
        cancel: string;
        remove: string;
        /** `{{title}}` */
        open: string;
        openButton: string;
        draft: string;
        published: string;
        /** `{{id}}` */
        unknown: string;
        loadFailed: string;
        none: string;
        /** `{{label, lowerFirst}}` */
        add: string;
        /** `{{title}}` */
        dragHandle: string;
        moveUp: string;
        moveDown: string;
        removeItem: string;
        full: string;
        atMinimum: string;
        moved: string;
        /** `{{label, lowerFirst}}` */
        edit: string;
    };
    booleans: {
        true: string;
        false: string;
    };
    markdownHelp: string;
    /** A `gallery` field's words. A `{{number}}` is the image's 1-based position. */
    gallery: {
        dropTitle: string;
        altField: string;
        titleField: string;
        captionField: string;
        creditField: string;
        creditLinkField: string;
        /** `{{number}}` */
        altLabel: string;
        dragHandle: string;
        dragHint: string;
        descriptionMissing: string;
        thumbnailLabel: string;
        expandRow: string;
        collapseRow: string;
        removedNotice: string;
        undoRemoval: string;
        remove: string;
        titleLabel: string;
        captionLabel: string;
        creditLabel: string;
        creditLinkLabel: string;
        uploading: string;
        altRequired: string;
        creditInvalid: string;
    };
    /** The media library (`MediaLibrary`): a list of images that open in the one details drawer, with alt text per language, a file replacement, where an image is used, and a delete. Its counts use `usedOn`, its type and size sentences `assets.wrongType` and `assets.tooLarge`, its language names `languages`. */
    media: {
        empty: string;
        /** Used for an image with no label. */
        unnamed: string;
        /** What one image is called above its title in the drawer ("Image"). */
        kindLabel: string;
        columns: {
            preview: string;
            name: string;
            size: string;
            usage: string;
            alt: string;
        };
        /** `{{width}}`, `{{height}}` */
        dimensions: string;
        /** `{{value}}`: kilobytes. */
        fileSizeKb: string;
        /** `{{value}}`: megabytes. */
        fileSizeMb: string;
        altMissing: string;
        /** `{{languages}}`: the languages that have an alt text. */
        altSet: string;
        /** The labels of the drawer's three groups and its fields. */
        fields: {
            preview: string;
            file: string;
            replace: string;
            replaceHelp: string;
            usages: string;
        };
        altHelp: string;
        /** `{{language}}` */
        altField: string;
        altSave: string;
        altSaving: string;
        altCancel: string;
        altSaved: string;
        altFailed: string;
        /** Announced when a save is refused because a field is invalid. */
        invalid: string;
        replacing: string;
        replaced: string;
        replaceFailed: string;
        usagesLoading: string;
        usagesFailed: string;
        /** The three kinds of place an image is used. */
        kinds: {
            item: string;
            layout: string;
            page: string;
        };
        inPublished: string;
        inNewest: string;
        inHistory: string;
        /** The accessible name of the drawer's "..." menu button. */
        menu: string;
        /** `{{name}}`: the name and tooltip of a row's trash button, and the drawer menu's item. */
        delete: string;
        /** The drawer menu's item that deletes the image. */
        deleteImage: string;
        /** `{{name}}`: said while Undo is on offer, after one image is deleted. */
        removing: string;
        /** Said once the server has deleted the image. */
        deleted: string;
        deletedFileKept: string;
        deleteInUse: string;
        deleteFailed: string;
        retry: string;
        dismiss: string;
        /** The words of the table under the list. */
        table: CmsTableWords;
    };
    /** The layout panel (`CmsLayoutPanel`): its own words; its save model reads the panel's (`status`, `stale`, `refusals`). */
    layout: {
        /** The accessible name of the placeholder while the layout loads. */
        loading: string;
        /** The page, or its layout, is not there. */
        notFound: string;
        blockCreated: string;
        openNewBlock: string;
        /**
         * A coded issue of a refused save or publish (the sections SDK's slot-rule codes). `{{section}}` is the section's
         * title and `{{slot}}` the slot's label when the panel knows them; `other` is any code it does not know.
         */
        issues: {
            /** `{{section}}`, `{{template}}` */
            'layout-template-unknown': string;
            /** `{{section}}`, `{{slot}}`, `{{template}}` */
            'layout-slot-unknown': string;
            /** `{{section}}`, `{{slot}}`, `{{itemId}}` */
            'layout-item-missing': string;
            /** `{{section}}`, `{{slot}}`, `{{typeKey}}`, `{{allowed}}` */
            'layout-type-not-allowed': string;
            /** `{{section}}`, `{{slot}}`, `{{count}}`, `{{max}}` */
            'layout-slot-max': string;
            /** `{{section}}`, `{{slot}}`, `{{count}}`, `{{min}}` */
            'layout-slot-min': string;
            /** `{{key}}` */
            'layout-section-duplicate': string;
            'layout-invalid': string;
            other: string;
        };
        /** The layout editor's words. Its Save draft, Publish and Preview are the panel's; a block's row words are `references`'. */
        editor: {
            /** `{{template}}`, `{{position}}` */
            sectionTitle: string;
            /** `{{title}}` */
            dragHandle: string;
            /** `{{title}}` */
            moveUp: string;
            /** `{{title}}` */
            moveDown: string;
            /** `{{title}}` */
            removeSection: string;
            /** `{{title}}`, `{{position}}`, `{{total}}` */
            sectionMoved: string;
            /** `{{title}}` */
            sectionAdded: string;
            /** `{{title}}` */
            sectionRemoved: string;
            /** `{{title}}`, `{{position}}`, `{{total}}` */
            dragPickedUp: string;
            /** `{{title}}`, `{{position}}`, `{{total}}` */
            dragOver: string;
            /** `{{title}}`, `{{position}}`, `{{total}}` */
            dragDroppedInPlace: string;
            /** `{{title}}` */
            dragCancelled: string;
            dragInstructions: string;
            addSection: string;
            chooseTemplate: string;
            noSections: string;
            addBlock: string;
            /** `{{max}}` */
            slotFull: string;
            emptySlot: string;
            /** `{{title}}` */
            removeBlock: string;
            /** `{{slot}}` */
            addBlockTitle: string;
            blockType: string;
            /** `{{label, lowerFirst}}` (or `{{label}}`): the block type's name. */
            createNew: string;
            pickExisting: string;
            searchExisting: string;
            noExisting: string;
            loading: string;
            /** `{{label}}`: the block type's name. */
            createFailed: string;
            cancel: string;
            publishBlocked: string;
        };
    };
    /** The page details form (drawn by the one details drawer through `pageItemDetailsProps`): a page's title, description and share picture in each language. */
    pageDetails: {
        /** `{{language}}`: the language's name. */
        title: string;
        /** `{{language}}` */
        description: string;
        shareImage: string;
        shareImageHelp: string;
        /** `{{language}}` */
        shareImageAlt: string;
        shareImageAltHelp: string;
        /** `{{label}}` */
        required: string;
        save: string;
        saving: string;
        saved: string;
    };
    /**
     * A page's actions in the one details drawer (`PageItemActions`): Unpublish, Rename (its address, with the old one
     * redirecting) and Delete, with the checks on the new address and the confirm.
     */
    pageActions: {
        unpublish: string;
        unpublishing: string;
        unpublished: string;
        rename: string;
        renameTitle: string;
        slugLabel: string;
        /** The label of a fixed page's address, shown read-only. */
        address: string;
        /** `{{slug}}`: the old address. */
        redirectNote: string;
        renameConfirm: string;
        renaming: string;
        slugRequired: string;
        slugFormat: string;
        /** `{{max}}` */
        slugTooLong: string;
        slugSame: string;
        delete: string;
        deleteTitle: string;
        /** `{{slug}}`: the page's address. */
        deleteMessage: string;
        /** The sentence used when the page has no address of its own. */
        deleteMessageNoAddress: string;
        deleteConfirm: string;
        deleting: string;
        cancel: string;
        failed: string;
    };
    /**
     * The audit log (`AuditLog`): its column headers, the empty text and the words of the table under it, which start from
     * the page list's table words (`pages.table`) and add the words of a load that fails or runs slow.
     */
    auditLog: {
        when: string;
        person: string;
        action: string;
        subject: string;
        note: string;
        /** Said where an entry has no person (the database did it, or the person was removed). */
        noPerson: string;
        empty: string;
        table: CmsTableWords & {
            loadFailed: string;
            loadSlow: string;
            retry: string;
        };
    };
    /** The CMS change log (`CmsChangeLog`): one sentence per kind of change, and the note of an entry. */
    changeLog: {
        actions: {
            publish_item: string;
            publish_layout: string;
            delete_item: string;
            save_template: string;
            register_asset: string;
            create_page: string;
            update_page: string;
            unpublish_page: string;
            rename_page: string;
            delete_page: string;
            replace_asset: string;
            delete_asset: string;
            set_asset_alts: string;
        };
        /** `{{version}}` */
        version: string;
        /** The entry drawer (`CmsChangeLog`): its heading and the label of every fact it can show from the record's detail. */
        entry: {
            heading: string;
            facts: {
                page: string;
                address: string;
                oldAddress: string;
                newAddress: string;
                file: string;
                oldFile: string;
                newFile: string;
                type: string;
                title: string;
                template: string;
                languages: string;
            };
        };
    };
    /**
     * The words of a read-only details drawer (`createItemDetailsWords`): what `ItemDetails` shows around an item with no editing. A screen
     * that edits adds its own (dates, draft bar, children, refusals).
     */
    itemDetails: {
        doneLabel: string;
        descriptionLabel: string;
        yes: string;
        no: string;
        save: string;
        cancel: string;
        saving: string;
        saved: string;
        invalid: string;
        /** `{{version}}` */
        version: string;
        /** `{{by}}`, `{{at}}` */
        lastEdited: string;
        /** `{{at}}` */
        lastEditedBySomeone: string;
    };
    /**
     * A `TimelineBoard`'s own words (`createTimelineBoardWords`): its view switcher, the list's library columns, the row's details and menu,
     * reordering, and adding, removing and undoing. A screen names its own rows with overrides (its drawer's label, its empty text).
     * The table under it takes `pages.table`.
     */
    board: {
        views: {
            label: string;
            list: string;
            timeline: string;
            board: string;
        };
        columns: {
            title: string;
            lane: string;
            date: string;
            steps: string;
        };
        detailsLabel: string;
        reorder: string;
        reorderHint: string;
        reorderSorted: string;
        menu: string;
        addPhase: string;
        newPhaseTitle: string;
        removePhase: string;
        /** `{{title}}` */
        removeLabel: string;
        /** `{{title}}` */
        removed: string;
        /** `{{count}}` */
        removedMany: string;
        /** `{{count}}`: the rows that go with the ticked ones. */
        selectionNote: string;
        removedDone: string;
        undo: string;
        retry: string;
        failed: string;
        invalidDate: string;
        dismiss: string;
        /** The words of the table that name its rows: the rest are `pages.table`'s. */
        table: {
            empty: string;
            hint: string;
            noMatches: string;
            rowsPerPage: string;
            searchPlaceholder: string;
        };
    };
    /**
     * The members screen (`MembersBoard`): its columns, roles and states, the invite entries, the three refusals made before a call
     * (an address that is not one, one that is already a member, the last owner) and the words of removing and editing a role. The
     * table under it takes `pages.table`.
     */
    members: {
        columns: {
            name: string;
            email: string;
            role: string;
            state: string;
        };
        roles: {
            owner: string;
            editor: string;
            member: string;
        };
        states: {
            invited: string;
            active: string;
        };
        detailsLabel: string;
        roleLabel: string;
        invite: {
            owner: string;
            editor: string;
            member: string;
        };
        inviteEmail: string;
        empty: string;
        invalidEmail: string;
        alreadyMember: string;
        lastOwner: string;
        remove: string;
        /** `{{name}}` */
        removeLabel: string;
        /** `{{name}}` */
        removed: string;
        removedDone: string;
        undo: string;
        retry: string;
        dismiss: string;
        failed: string;
        menu: string;
        save: string;
        cancel: string;
        saving: string;
        saved: string;
        invalid: string;
        /** The words of the table that name its rows: the rest are `pages.table`'s. */
        table: {
            hint: string;
            noMatches: string;
            rowsPerPage: string;
            searchPlaceholder: string;
        };
    };
    /**
     * The pages: a new page's title and address and why an address is refused (`CreatePageDialog`), and the list of pages
     * (`PageList`, whose title and address headers are `title` and `slug`).
     */
    pages: {
        dialogTitle: string;
        title: string;
        slug: string;
        /** `{{slug}}`: the address shown. */
        slugHelp: string;
        create: string;
        creating: string;
        cancel: string;
        /** `{{label}}` */
        required: string;
        slugFormat: string;
        /** `{{slug}}` */
        slugReserved: string;
        /** `{{slug}}` */
        slugTaken: string;
        /** `{{pageKey}}` */
        pageKeyTaken: string;
        refused: string;
        failed: string;
        status: string;
        updated: string;
        /** `{{version}}` */
        published: string;
        draft: string;
        noAddress: string;
        details: string;
        empty: string;
        rowMenu: string;
        openLayout: string;
        /** The table's own words (`PageList`): its caption, toolbar, column menus, pager and selection. */
        table: CmsTableWords;
    };
}
/**
 * Every word of the CMS item editor as plain, JSON-serializable data in i18next's JSON v4 shape. `Forms` are the plural
 * forms the language has (`'one' | 'other'` for English, `'one' | 'two' | 'few' | 'other'` for Slovenian), so a catalog
 * written `satisfies CmsWordsCatalog<...>` fails to compile when any word or any form is missing.
 */
type CmsWordsCatalog<Forms extends string = string> = CmsWordsFixed & Plural<'usedOn', Forms | 'zero'> & {
    whereUsed: Plural<'message', Forms>;
    checks: Plural<'tooShort', Forms> & Plural<'tooLong', Forms>;
    layout: {
        editor: Plural<'slotBelowMin', Forms>;
    };
    gallery: Plural<'minItems', Forms> & Plural<'maxItems', Forms>;
    media: Plural<'removingMany', Forms>;
};
/** The plural forms of English. */
type EnglishForms = 'one' | 'other';
/** The plural forms of Slovenian (CLDR): 1, 2, 3 and 4, the rest. */
type SlovenianForms = 'one' | 'two' | 'few' | 'other';

interface CreateCmsItemEditorWordsOptions {
    /** The language of the catalog, for its plural rules (a BCP 47 tag). @default 'en' */
    locale?: string;
}
/** @deprecated Renamed `CreateCmsItemEditorWordsOptions`. The same type. */
type CreateCmsItemPanelWordsOptions = CreateCmsItemEditorWordsOptions;
/** A screen's own words over a board's (`createTimelineBoardWords`): each part replaces only the words it names. */
interface TimelineBoardWordsOverrides {
    views?: Partial<TimelineBoardWords['views']>;
    list?: Partial<Omit<TimelineBoardWords['list'], 'columns' | 'table'>> & {
        columns?: Partial<TimelineBoardWords['list']['columns']>;
        table?: Partial<DetailsTableLabels>;
    };
    panel?: Partial<TimelineBoardWords['panel']>;
    editor?: Partial<TimelineBoardWords['editor']>;
}
/** How `createTimelineBoardWords` builds a board's words: the language, and the screen's own words over them. */
interface CreateTimelineBoardWordsOptions extends CreateCmsItemEditorWordsOptions {
    overrides?: TimelineBoardWordsOverrides;
}
/**
 * Builds the panel's typed words from a catalog (`en` or `sl` from the pack, or your own in the same shape). The plural
 * form of a count comes from `Intl.PluralRules` for `locale`; a count of exactly 0 uses `key_zero` when the catalog has
 * it. A word the catalog lacks throws; nothing falls back to another language.
 *
 * Values are put in as they are, with no HTML escaping: React escapes them. The catalog is plain data, so the same
 * object also loads into i18next as a resource bundle.
 */
declare function createCmsItemEditorWords(catalog: CmsWordsCatalog, { locale }?: CreateCmsItemEditorWordsOptions): CmsItemEditorWords;
/** @deprecated Renamed `createCmsItemEditorWords`. The same function. */
declare const createCmsItemPanelWords: typeof createCmsItemEditorWords;
/**
 * Builds the words of a page's drawer actions (Unpublish, Rename, Delete) from a catalog (`en` or `sl` from the pack, or your
 * own in the same shape): its own `pageActions` words. A word the catalog lacks throws.
 */
declare function createPageItemActionsWords(catalog: CmsWordsCatalog, { locale }?: CreateCmsItemEditorWordsOptions): PageItemActionsWords;
/**
 * Builds the page details form's typed words from a catalog (`en` or `sl` from the pack, or your own in the same shape):
 * its own `pageDetails` words, with the language names, the length check, the invalid-fields message and the picture
 * picker's words shared with the panel. A word the catalog lacks throws; nothing falls back to another language.
 */
declare function createPageDetailsFormWords(catalog: CmsWordsCatalog, { locale }?: CreateCmsItemEditorWordsOptions): PageDetailsFormWords;
/**
 * Builds the layout panel's typed words from a catalog (`en` or `sl` from the pack, or your own in the same shape): its
 * own `layout` words, with the save model's words (status, unsaved, saved, published, stale, refusals) and a block row's
 * words (`references`) shared with the item panel. A word the catalog lacks throws; nothing falls back to another language.
 */
declare function createCmsLayoutPanelWords(catalog: CmsWordsCatalog, { locale }?: CreateCmsItemEditorWordsOptions): CmsLayoutPanelWords;
/**
 * Builds the create-page dialog's typed words from a catalog (`en` or `sl` from the pack, or your own in the same shape):
 * its own `pages` words, with the length check it shares with the panel. A word the catalog lacks throws.
 */
declare function createCreatePageDialogWords(catalog: CmsWordsCatalog, { locale }?: CreateCmsItemEditorWordsOptions): CreatePageDialogWords;
/**
 * Builds the page list's typed words from a catalog (`en` or `sl` from the pack, or your own in the same shape): its
 * `pages` words, with the title and address headers it shares with the create-page dialog. A word the catalog lacks throws.
 */
declare function createPageListWords(catalog: CmsWordsCatalog, { locale }?: CreateCmsItemEditorWordsOptions): PageListWords;
/**
 * Builds the audit log's typed words from a catalog (`en` or `sl` from the pack, or your own in the same shape): its
 * `auditLog` words. A word the catalog lacks throws.
 */
declare function createAuditLogWords(catalog: CmsWordsCatalog, { locale }?: CreateCmsItemPanelWordsOptions): AuditLogWords;
/**
 * Builds the CMS change log's typed words from a catalog: the audit log's words, a sentence per kind of change and the
 * note of a version. A word the catalog lacks throws.
 */
declare function createCmsChangeLogWords(catalog: CmsWordsCatalog, { locale }?: CreateCmsItemPanelWordsOptions): CmsChangeLogWords;
/**
 * Builds the words of a read-only details drawer (`ItemDetails` around an item nothing edits) from a catalog: the done, yes, no, save and
 * cancel words, the meta line, and nothing for the parts a screen that edits adds itself (dates, draft bar, children, refusals). A word
 * the catalog lacks throws.
 */
declare function createItemDetailsWords(catalog: CmsWordsCatalog, { locale }?: CreateCmsItemPanelWordsOptions): ItemDetailsWords;
/**
 * Builds a `TimelineBoard`'s words from a catalog (`en` or `sl` from the pack, or your own in the same shape): its `board` words and the
 * table's from `pages.table`, with the screen's own words over them (`overrides`: its drawer's label, its empty text). A word the
 * catalog lacks throws.
 */
declare function createTimelineBoardWords(catalog: CmsWordsCatalog, { locale, overrides }?: CreateTimelineBoardWordsOptions): TimelineBoardWords;
/**
 * Builds the members screen's typed words from a catalog (`en` or `sl` from the pack, or your own in the same shape): its
 * `members` words, and the table's from `pages.table`. A word the catalog lacks throws.
 */
declare function createMembersBoardWords(catalog: CmsWordsCatalog, { locale }?: CreateCmsItemEditorWordsOptions): MembersBoardWords;
/**
 * Builds the media library's typed words from a catalog (`en` or `sl` from the pack, or your own in the same shape): its
 * `media` words, with the counts of `usedOn`, the type and size sentences of `assets`, the limit sentence of `checks`
 * and the language names. A word the catalog lacks throws.
 */
declare function createMediaLibraryWords(catalog: CmsWordsCatalog, { locale }?: CreateCmsItemEditorWordsOptions): MediaLibraryWords;

export { type AuditLogWords, type CmsChangeLogWords, type CmsItemEditorWords, type CmsItemPanelWords, type CmsLayoutPanelWords, type CmsWordsCatalog, type CreateCmsItemEditorWordsOptions, type CreateCmsItemPanelWordsOptions, type CreatePageDialogWords, type CreateTimelineBoardWordsOptions, type EnglishForms, type MediaLibraryWords, type MembersBoardWords, type PageDetailsFormWords, type PageItemActionsWords, type PageListWords, type SlovenianForms, type TimelineBoardWordsOverrides, createAuditLogWords, createCmsChangeLogWords, createCmsItemEditorWords, createCmsItemPanelWords, createCmsLayoutPanelWords, createCreatePageDialogWords, createItemDetailsWords, createMediaLibraryWords, createMembersBoardWords, createPageDetailsFormWords, createPageItemActionsWords, createPageListWords, createTimelineBoardWords };
