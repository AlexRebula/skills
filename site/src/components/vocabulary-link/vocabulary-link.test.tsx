import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { VocabularyLink } from './vocabulary-link';
import type { VocabularyTerm } from './types';

const TERMS: VocabularyTerm[] = [
  { href: '/vocabulary/skill', title: 'Skill', description: 'One packaged procedure.' },
];

describe('VocabularyLink', () => {
  it('shows the word and its short definition when the pointer is on a link to its page', async () => {
    render(
      <VocabularyLink href="/vocabulary/skill" terms={TERMS}>
        <a href="/vocabulary/skill">skills</a>
      </VocabularyLink>
    );

    await userEvent.hover(screen.getByRole('link', { name: 'skills' }));

    const tooltip = await screen.findByRole('tooltip');
    expect(tooltip).toHaveTextContent('Skill');
    expect(tooltip).toHaveTextContent('One packaged procedure.');
    expect(screen.getByRole('link', { name: 'Read definition' })).toHaveAttribute(
      'href',
      '/vocabulary/skill'
    );
  });

  it('leaves a link to any other page as it is', async () => {
    render(
      <VocabularyLink href="/overview" terms={TERMS}>
        <a href="/overview">overview</a>
      </VocabularyLink>
    );

    await userEvent.hover(screen.getByRole('link', { name: 'overview' }));

    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('leaves a link to a part of a word page as it is, since only the whole address is the word', async () => {
    render(
      <VocabularyLink href="/vocabulary/skill#in-this-fork" terms={TERMS}>
        <a href="/vocabulary/skill#in-this-fork">in this fork</a>
      </VocabularyLink>
    );

    await userEvent.hover(screen.getByRole('link', { name: 'in this fork' }));

    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });
});
