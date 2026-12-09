import React, { type ComponentProps, type ReactNode } from 'react';
import MDXComponents from '@theme-original/MDXComponents';
import MDXA from '@theme/MDXComponents/A';
import { GlossaryLink } from '@site/src/components/glossary-link';

// Swizzled (wrapped): every link in a docs page that goes to a word of
// docs/glossary/ gets the word's definition tooltip. Docusaurus has already
// turned a Markdown link such as `[skill](../glossary/skill.md)` into the
// page's address by now, so the link's href is what the words are looked up by.
// Every other link renders exactly as Docusaurus draws it.
function GlossaryAwareA(props: ComponentProps<typeof MDXA>): ReactNode {
  return (
    <GlossaryLink href={props.href}>
      <MDXA {...props} />
    </GlossaryLink>
  );
}

export default {
  ...MDXComponents,
  a: GlossaryAwareA,
};
