import type { ReactElement } from 'react';

/** A word of docs/vocabulary/, as scripts/generate-vocabulary.ts writes it. */
export interface VocabularyTerm {
  /** The address of the word's page, e.g. "/vocabulary/skill". */
  href: string;
  /** The word. */
  title: string;
  /** Its short definition. */
  description: string;
}

export interface VocabularyLinkProps {
  /** The address the link goes to. */
  href: string | undefined;
  /** The link itself. It must hold a ref, as an `<a>` or Docusaurus's `Link` does. */
  children: ReactElement;
  /** Injectable for tests; defaults to the real build-time generated data. */
  terms?: readonly VocabularyTerm[];
}
