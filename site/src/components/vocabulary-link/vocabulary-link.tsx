import React, { type ReactNode } from 'react';
import { GlossaryTermTooltip } from '@littlebranches/giselle-mui';
import defaultTerms from '../../data/vocabulary.json';
import type { VocabularyLinkProps } from './types';

/**
 * Wraps a link to one of the words in docs/vocabulary/ in the word's
 * definition tooltip. Any other link is returned as it is. The words come
 * from each word's own file (see scripts/generate-vocabulary.ts), so a
 * definition is written in one place.
 */
export function VocabularyLink({
  href,
  children,
  terms = defaultTerms,
}: VocabularyLinkProps): ReactNode {
  // Only the whole address is the word: a link to a heading on its page is not.
  const term = href ? terms.find((candidate) => candidate.href === href) : undefined;

  if (!term) return children;

  return (
    <GlossaryTermTooltip term={term} href={term.href}>
      {children}
    </GlossaryTermTooltip>
  );
}
