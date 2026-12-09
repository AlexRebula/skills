import React, { type ComponentProps, type ReactNode } from 'react';
import MDXComponents from '@theme-original/MDXComponents';
import MDXA from '@theme/MDXComponents/A';
import { VocabularyLink } from '@site/src/components/vocabulary-link';

// Swizzled (wrapped): every link in a docs page that goes to a word of
// docs/vocabulary/ gets the word's definition tooltip. Docusaurus has already
// turned a Markdown link such as `[skill](../vocabulary/skill.md)` into the
// page's address by now, so the link's href is what the words are looked up by.
// Every other link renders exactly as Docusaurus draws it.
function VocabularyAwareA(props: ComponentProps<typeof MDXA>): ReactNode {
  return (
    <VocabularyLink href={props.href}>
      <MDXA {...props} />
    </VocabularyLink>
  );
}

export default {
  ...MDXComponents,
  a: VocabularyAwareA,
};
