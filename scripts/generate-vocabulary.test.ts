import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { generateVocabulary } from './generate-vocabulary';

const REPO_DOCS = join(__dirname, '..', 'docs');

describe('generateVocabulary', () => {
  let docsRoot: string;

  function writeWord(file: string, body: string) {
    writeFileSync(join(docsRoot, 'vocabulary', file), body);
  }

  beforeEach(() => {
    docsRoot = mkdtempSync(join(tmpdir(), 'vocabulary-'));
    mkdirSync(join(docsRoot, 'vocabulary'));
  });

  afterEach(() => {
    rmSync(docsRoot, { recursive: true, force: true });
  });

  it("reads each word's address, title and short definition from its own file", () => {
    writeWord(
      'skill.md',
      '---\ntitle: "Skill"\ndescription: "One packaged procedure."\n---\n\n## What it means\n'
    );

    expect(generateVocabulary(docsRoot)).toEqual({
      terms: [
        { href: '/vocabulary/skill', title: 'Skill', description: 'One packaged procedure.' },
      ],
      problems: [],
    });
  });

  it('leaves out the list of words and files that are not Markdown', () => {
    writeWord('index.md', '## Terms\n');
    writeWord('_category_.json', '{}');
    writeWord('flow.md', '---\ntitle: "Flow"\ndescription: "A path through skills."\n---\n');

    expect(generateVocabulary(docsRoot).terms.map((term) => term.title)).toEqual(['Flow']);
  });

  it('reports a word with no short definition', () => {
    writeWord('wrap.md', '---\ntitle: "Wrap"\n---\n\n## What it means\n');

    expect(generateVocabulary(docsRoot)).toEqual({
      terms: [],
      problems: ['wrap.md: no "description" in its frontmatter'],
    });
  });

  it('reports a word with no title', () => {
    writeWord('router.md', '---\ndescription: "Names the other skills."\n---\n');

    expect(generateVocabulary(docsRoot).problems).toEqual([
      'router.md: no "title" in its frontmatter',
    ]);
  });

  it('finds a title and a short definition for every word in docs/vocabulary/', () => {
    const { terms, problems } = generateVocabulary(REPO_DOCS);

    expect(problems).toEqual([]);
    expect(terms.length).toBeGreaterThan(0);
  });
});
