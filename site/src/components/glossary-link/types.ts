import type { ReactElement } from 'react';
import type { MarkdownGlossaryTerm } from '@littlebranches/giselle-mui';

export interface GlossaryLinkProps {
  /** The address the link goes to. */
  href: string | undefined;
  /** The link itself. It must hold a ref, as an `<a>` or Docusaurus's `Link` does. */
  children: ReactElement;
  /** Injectable for tests; defaults to the words scripts/generate-glossary.ts writes. */
  terms?: readonly MarkdownGlossaryTerm[];
}
