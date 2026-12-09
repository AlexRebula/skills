import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { GlossaryLink } from './glossary-link';
import type { MarkdownGlossaryTerm } from '@littlebranches/giselle-mui';

const TERMS: MarkdownGlossaryTerm[] = [
  { href: '/glossary/skill', title: 'Skill', description: 'One packaged procedure.' },
];

describe('GlossaryLink', () => {
  it('shows the word and its short definition when the pointer is on a link to its page', async () => {
    render(
      <GlossaryLink href="/glossary/skill" terms={TERMS}>
        <a href="/glossary/skill">skills</a>
      </GlossaryLink>
    );

    await userEvent.hover(screen.getByRole('link', { name: 'skills' }));

    const tooltip = await screen.findByRole('tooltip');
    expect(tooltip).toHaveTextContent('Skill');
    expect(tooltip).toHaveTextContent('One packaged procedure.');
    expect(screen.getByRole('link', { name: 'Read definition' })).toHaveAttribute(
      'href',
      '/glossary/skill'
    );
  });

  it('leaves a link to any other page as it is', async () => {
    render(
      <GlossaryLink href="/overview" terms={TERMS}>
        <a href="/overview">overview</a>
      </GlossaryLink>
    );

    await userEvent.hover(screen.getByRole('link', { name: 'overview' }));

    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('leaves a link to a part of a word page as it is, since only the whole address is the word', async () => {
    render(
      <GlossaryLink href="/glossary/skill#in-this-fork" terms={TERMS}>
        <a href="/glossary/skill#in-this-fork">in this fork</a>
      </GlossaryLink>
    );

    await userEvent.hover(screen.getByRole('link', { name: 'in this fork' }));

    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });
});
