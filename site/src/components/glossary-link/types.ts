import type { ReactElement } from 'react';

/** A word of docs/glossary/, as scripts/generate-glossary.ts writes it. */
export interface GlossaryTerm {
  /** The address of the word's page, e.g. "/glossary/skill". */
  href: string;
  /** The word. */
  title: string;
  /** Its short definition. */
  description: string;
}

export interface GlossaryLinkProps {
  /** The address the link goes to. */
  href: string | undefined;
  /** The link itself. It must hold a ref, as an `<a>` or Docusaurus's `Link` does. */
  children: ReactElement;
  /** Injectable for tests; defaults to the real build-time generated data. */
  terms?: readonly GlossaryTerm[];
}
