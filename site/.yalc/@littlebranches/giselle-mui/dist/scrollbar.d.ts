import React, { ReactNode } from 'react';
import { Props } from 'simplebar-react';
import { SystemStyleObject } from '@mui/system';
import { Theme, SxProps } from '@mui/material/styles';

/**
 * Props for `Scrollbar`. Also accepts every `simplebar-react` prop (e.g.
 * `autoHide`, `forceVisible`), passed straight through.
 */
interface ScrollbarProps extends Omit<Props, 'children'> {
    /** The scrollable content. */
    children?: ReactNode;
    /** Stretch the content to the container's full height. Defaults to `true`. */
    fillContent?: boolean;
    /** Styles for SimpleBar's inner elements. */
    slotProps?: {
        /** Applied to `.simplebar-wrapper`. */
        wrapperSx?: SystemStyleObject<Theme>;
        /** Applied to `.simplebar-content-wrapper` — the element that actually scrolls. */
        contentWrapperSx?: SystemStyleObject<Theme>;
        /** Applied to `.simplebar-content`. */
        contentSx?: SystemStyleObject<Theme>;
    };
    /** MUI sx prop: forwarded to root element. */
    sx?: SxProps<Theme>;
}

/**
 * Scrollbar — a scroll container with a slim, themed, cross-browser scrollbar
 * (SimpleBar). Requires the optional `simplebar-react` peer dependency and its
 * stylesheet; import from `@littlebranches/giselle-mui/scrollbar`. See README.md.
 *
 * `ref` points at the element that actually scrolls, so callers can read or
 * set `scrollTop`.
 *
 * @example
 * ```tsx
 * import 'simplebar-react/dist/simplebar.min.css';
 * import { Scrollbar } from '@littlebranches/giselle-mui/scrollbar';
 *
 * <Scrollbar sx={{ maxHeight: 320 }}>
 *   <Table>…</Table>
 * </Scrollbar>
 * ```
 */
declare const Scrollbar: React.ForwardRefExoticComponent<ScrollbarProps & React.RefAttributes<HTMLDivElement>>;

export { Scrollbar, type ScrollbarProps };
