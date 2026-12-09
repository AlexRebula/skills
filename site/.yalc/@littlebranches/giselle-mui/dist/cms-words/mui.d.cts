import { Localization } from '@mui/material/locale';
import { PickersInputLocaleText } from '@mui/x-date-pickers/locales';

/** What an app hands to MUI for one language: the core components' texts, and the date pickers' texts. */
interface CmsMuiLocale {
    /** Pass to `createTheme(themeOptions, core)`. Empty for English, which is MUI's own default. */
    core: Localization;
    /** Pass to `<LocalizationProvider localeText={...}>`. Empty for English. */
    datePickers: PickersInputLocaleText;
}
/**
 * The Slovenian texts of the MUI parts the library's panel uses: the Autocomplete behind the reference and chips fields,
 * an Alert's close button, and the date pickers' buttons, titles and field names. MUI core ships no Slovenian locale in
 * its installed version, so these are supplied here.
 *
 * Still English: the date pickers' clock and time texts (the panel has no time field), the data grid, and the
 * pagination and rating names (the panel uses none of them).
 */
declare const slovenianMuiLocale: CmsMuiLocale;
/** The MUI texts for a language the pack covers; English is MUI's default, so its parts are empty. */
declare function getCmsMuiLocale(locale: 'en' | 'sl'): CmsMuiLocale;

export { type CmsMuiLocale, getCmsMuiLocale, slovenianMuiLocale };
