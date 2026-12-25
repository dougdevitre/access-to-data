import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { describe, test } from 'node:test';
import { readEntries, ROOT, type Source } from '../scripts/catalog.ts';
import { ideaErrors, ideaFacts, ideaSchemaErrors, ideaTable, pagePath, readIdeas, type Idea } from '../scripts/ideas.ts';

const sources = readEntries().map((e) => e.source);
const ideas = readIdeas();
const first = ideas[0]!;
const page = (file: string): string => readFileSync(path.join(ROOT, file), 'utf8');

/** A folder with one good idea page, so tests break the rules one at a time. */
function folder(text: string, extra: Record<string, string> = {}): string {
  const root = mkdtempSync(path.join(tmpdir(), 'access-to-data-ideas-'));
  mkdirSync(path.join(root, 'ideas'));
  for (const [name, body] of Object.entries({ [`${first.id}.md`]: text, ...extra })) writeFileSync(path.join(root, 'ideas', name), body);
  return root;
}
const errorsFor = (idea: Idea, root: string) => ideaErrors([idea], sources, root).join('\n');

describe('the ideas as they are', () => {
  test('every idea follows the schema, has a page and uses only catalog sources', () => {
    assert.deepEqual(ideaSchemaErrors(ideas), []);
    assert.deepEqual(ideaErrors(ideas, sources), []);
  });
  test('the front page carries the same notice as the README', () => {
    const notice = (text: string) => /<!-- BEGIN DISCLAIMER[\s\S]*?END DISCLAIMER -->/.exec(text)?.[0].replaceAll('](../', '](');
    assert.ok(notice(page('README.md')));
    assert.equal(notice(page('ideas/README.md')), notice(page('README.md')));
  });
  test('every link inside the repo leads somewhere', () => {
    for (const file of ['README.md', 'CONTRIBUTING.md', 'ideas/README.md', ...ideas.map(pagePath)]) {
      for (const [, target] of page(file).matchAll(/\]\((?!https?:|mailto:)([^)\s]+)\)/g)) {
        const [name, anchor] = target!.split('#');
        const full = name ? path.join(ROOT, path.dirname(file), name) : path.join(ROOT, file);
        assert.ok(existsSync(full), `${file} links to ${target}`);
        if (!anchor) continue;
        const anchors = [...readFileSync(full, 'utf8').matchAll(/^#+ (.+)$/gm)].map(([, h]) => h!.toLowerCase().replace(/[^a-z0-9 -]/g, '').replaceAll(' ', '-'));
        assert.ok(anchors.includes(anchor), `${file} links to ${target}, and no heading matches`);
      }
    }
  });
});

describe('the idea rules', () => {
  const good = page(pagePath(first));
  test('a good page passes', () => assert.equal(errorsFor(first, folder(good)), ''));
  test('a source that is not in the catalog is refused', () => {
    assert.match(errorsFor({ ...first, sources: [...first.sources, 'made-up'] }, folder(good)), /"made-up", which is not in the catalog/);
  });
  test('a page must exist, keep its headings and list what it links to', () => {
    assert.match(errorsFor({ ...first, id: 'missing' }, folder(good)), /has no page/);
    assert.match(errorsFor(first, folder(good.replace('## Protect people', '## Notes'))), /no "## Protect people" part/);
    assert.match(errorsFor(first, folder(`${good}\n[x](../catalog/sources/fdic-bank-branches.json)\n`)), /links to "fdic-bank-branches"/);
  });
  test('a page nobody listed is refused', () => {
    assert.match(errorsFor(first, folder(good, { 'stray.md': '# Stray\n' })), /stray\.md is not listed/);
  });
  test('the schema refuses an unknown size', () => {
    assert.notDeepEqual(ideaSchemaErrors([{ ...first, size: 'huge' as Idea['size'] }]), []);
  });
});

describe('the generated parts', () => {
  const withUse = (use: Source['license']['commercial_use']) => [{ ...structuredClone(sources.find((s) => s.id === first.sources[0])!), license: { name: 'x', url: null, basis: 'to_confirm' as const, commercial_use: use } }];
  const one = { ...first, sources: [first.sources[0]!] };
  test('terms come from the catalog, with a warning when they are not confirmed or not allowed', () => {
    assert.match(ideaFacts(one, withUse('unconfirmed')), /\*\*Ask first:\*\*/);
    assert.match(ideaFacts(one, withUse('no')), /\*\*Not for commercial use:\*\*/);
    assert.doesNotMatch(ideaFacts(one, withUse('yes')), /Ask first|Not for commercial use/);
  });
  test('the list has one row for each idea', () => {
    assert.equal(ideaTable(ideas, '').split('\n').length, ideas.length + 2);
  });
});
