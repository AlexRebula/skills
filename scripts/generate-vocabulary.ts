#!/usr/bin/env node
/**
 * generate-vocabulary.ts
 *
 * Collects the words of docs/vocabulary/ into the site's glossary data: each
 * word's page address, its title and its short definition, read from the
 * `title` and `description` in the frontmatter of the word's own file (see
 * skill-frontmatter.ts). The site's tooltips read this file, so a definition
 * is written once, in the word's page.
 *
 * Usage:
 *   npx tsx scripts/generate-vocabulary.ts [--docs-root <path>] [--out <path>]
 *
 * Exit codes:
 *   0: data file written
 *   1: a word's file has no title or no short definition
 */

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readFrontmatter } from './skill-frontmatter.ts';

const __dirname = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(__dirname, '..');

/** The folder of the word pages, under the docs root; also their address on the site. */
const VOCABULARY_DIR = 'vocabulary';

/** The list of all words: a page of its own, not a word. */
const INDEX_FILE = 'index.md';

/** A word as the site's tooltip shows it. */
export interface VocabularyTerm {
  /** The address of the word's page, for example `/vocabulary/skill`. */
  href: string;
  /** The word. */
  title: string;
  /** Its short definition. */
  description: string;
}

export interface VocabularyResult {
  /** Every word with a title and a short definition, in file-name order. */
  terms: VocabularyTerm[];
  /** One line per word file that lacks one: "<file>: why". */
  problems: string[];
}

export function generateVocabulary(docsRoot: string): VocabularyResult {
  const dir = join(docsRoot, VOCABULARY_DIR);
  const files = readdirSync(dir)
    .filter((file) => file.endsWith('.md') && file !== INDEX_FILE)
    .sort();
  const terms: VocabularyTerm[] = [];
  const problems: string[] = [];
  for (const file of files) {
    const frontmatter = readFrontmatter(readFileSync(join(dir, file), 'utf-8'));
    const title = frontmatter.title?.trim();
    const description = frontmatter.description?.trim();
    if (!title || !description) {
      problems.push(`${file}: no "${title ? 'description' : 'title'}" in its frontmatter`);
      continue;
    }
    terms.push({ href: `/${VOCABULARY_DIR}/${basename(file, '.md')}`, title, description });
  }
  return { terms, problems };
}

function getFlag(argv: string[], name: string, fallback: string): string {
  const idx = argv.indexOf(name);
  return idx !== -1 && argv[idx + 1] ? argv[idx + 1] : fallback;
}

function main(): void {
  const argv = process.argv.slice(2);
  const docsRoot = getFlag(argv, '--docs-root', join(REPO_ROOT, 'docs'));
  const out = getFlag(argv, '--out', join(REPO_ROOT, 'site/src/data/vocabulary.json'));
  const { terms, problems } = generateVocabulary(docsRoot);

  if (problems.length > 0) {
    console.error(
      `ERROR: ${problems.length} word(s) in docs/${VOCABULARY_DIR}/ have no usable definition:`
    );
    for (const problem of problems) console.error(`  - ${problem}`);
    process.exit(1);
  }

  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, JSON.stringify(terms, null, 2) + '\n');
  console.log(`Wrote ${terms.length} word(s) to ${out}`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main();
}
