import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { generateGlossary } from './generate-glossary';

const REPO_DOCS = join(__dirname, '..', 'docs');

describe('generateGlossary', () => {
  let docsRoot: string;

  function writeWord(file: string, body: string) {
    writeFileSync(join(docsRoot, 'glossary', file), body);
  }

  beforeEach(() => {
    docsRoot = mkdtempSync(join(tmpdir(), 'glossary-'));
    mkdirSync(join(docsRoot, 'glossary'));
  });

  afterEach(() => {
    rmSync(docsRoot, { recursive: true, force: true });
  });

  it("reads each word's address, title and short definition from its own file", () => {
    writeWord(
      'skill.md',
      '---\ntitle: "Skill"\ndescription: "One packaged procedure."\n---\n\n## What it means\n'
    );

    expect(generateGlossary(docsRoot)).toEqual({
      terms: [{ href: '/glossary/skill', title: 'Skill', description: 'One packaged procedure.' }],
      problems: [],
    });
  });

  it('leaves out the list of words and files that are not Markdown', () => {
    writeWord('index.md', '## Terms\n');
    writeWord('_category_.json', '{}');
    writeWord('flow.md', '---\ntitle: "Flow"\ndescription: "A path through skills."\n---\n');

    expect(generateGlossary(docsRoot).terms.map((term) => term.title)).toEqual(['Flow']);
  });

  it('reports a word with no short definition', () => {
    writeWord('wrap.md', '---\ntitle: "Wrap"\n---\n\n## What it means\n');

    expect(generateGlossary(docsRoot)).toEqual({
      terms: [],
      problems: ['wrap.md: no "description" in its frontmatter'],
    });
  });

  it('reports a word with no title', () => {
    writeWord('router.md', '---\ndescription: "Names the other skills."\n---\n');

    expect(generateGlossary(docsRoot).problems).toEqual([
      'router.md: no "title" in its frontmatter',
    ]);
  });

  it('names both fields when a word has neither', () => {
    writeWord('flow.md', '## What it means\n');

    expect(generateGlossary(docsRoot).problems).toEqual([
      'flow.md: no "title" and no "description" in its frontmatter',
    ]);
  });

  it('finds a title and a short definition for every word in docs/glossary/', () => {
    const { terms, problems } = generateGlossary(REPO_DOCS);

    expect(problems).toEqual([]);
    expect(terms.length).toBeGreaterThan(0);
  });
});
