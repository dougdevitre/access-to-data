// Reads the project ideas, checks them against the catalog and writes the parts of each page that come from it.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { Ajv2020 } from 'ajv/dist/2020.js';
import formats from 'ajv-formats';
import { ROOT, type Source } from './catalog.ts';
import { ACCESS, between, cell, USE } from './outputs.ts';

export interface Idea {
  number: number;
  id: string;
  title: string;
  summary: string;
  fits: { name: string; url: string }[];
  size: 'small' | 'medium' | 'large';
  detail: 'full' | 'short';
  sources: string[];
  main_caution: string;
}

const HEADINGS = ['## The problem', '## Who it helps', '## Steps', '## Protect people', '## A small first version'];
const SIZE: Record<Idea['size'], string> = { small: 'Small', medium: 'Medium', large: 'Large' };
const PERSONAL: Record<Source['personal_data']['level'], string> = {
  none: 'None', places: 'Places and addresses', personal: '**Yes: names, homes or addresses**',
};
export const LIST_BLOCK = 'ideas';
export const FACTS_BLOCK = 'facts';

export const pagePath = (idea: Pick<Idea, 'id'>): string => `ideas/${idea.id}.md`;

export function readIdeas(root: string = ROOT): Idea[] {
  return (JSON.parse(readFileSync(path.join(root, 'ideas/ideas.json'), 'utf8')) as { ideas: Idea[] }).ideas;
}

export function ideaSchemaErrors(ideas: Idea[], root: string = ROOT): string[] {
  const ajv = new Ajv2020({ allErrors: true, strict: true, allowUnionTypes: true });
  (formats as unknown as (instance: Ajv2020) => void)(ajv);
  const validate = ajv.compile(JSON.parse(readFileSync(path.join(root, 'ideas/schema.json'), 'utf8')) as object);
  return validate({ ideas }) ? [] : (validate.errors ?? []).map((e) => `ideas.json: ${e.instancePath || 'file'} ${e.message ?? 'is not valid'}`);
}

/** Every idea has one page, and every source it names is in the catalog. */
export function ideaErrors(ideas: Idea[], sources: Source[], root: string = ROOT): string[] {
  const errors: string[] = [];
  const known = new Set(sources.map((s) => s.id));
  const seen = new Set<string>();
  ideas.forEach((idea, at) => {
    const fail = (message: string) => errors.push(`${idea.id}: ${message}`);
    if (idea.number !== at + 1) fail(`is number ${idea.number} but sits at place ${at + 1}`);
    if (seen.has(idea.id)) fail('the id is used twice');
    seen.add(idea.id);
    for (const id of idea.sources) if (!known.has(id)) fail(`names "${id}", which is not in the catalog`);

    const file = path.join(root, pagePath(idea));
    if (!existsSync(file)) return fail(`has no page at ${pagePath(idea)}`);
    const text = readFileSync(file, 'utf8');
    if (!text.startsWith(`# ${idea.title}\n`)) fail(`the page must start with "# ${idea.title}"`);
    for (const heading of HEADINGS) if (!text.includes(`\n${heading}\n`)) fail(`the page has no "${heading}" part`);
    if (idea.detail === 'full' && !text.includes('\n## Leave out for now\n')) fail('a full page needs a "## Leave out for now" part');
    for (const [, id] of text.matchAll(/\.\.\/catalog\/sources\/([a-z0-9-]+)\.json/g)) {
      if (!idea.sources.includes(id!)) fail(`links to "${id}" but does not list it in ideas.json`);
    }
  });
  for (const name of readdirSync(path.join(root, 'ideas'))) {
    if (name.endsWith('.md') && name !== 'README.md' && !seen.has(name.slice(0, -3))) errors.push(`ideas/${name} is not listed in ideas.json`);
  }
  return errors;
}

const fits = (idea: Idea): string => idea.fits.map((f) => `[${f.name}](${f.url})`).join(', ') || 'Any project';

/** The list of ideas. `from` is the path from the page to the ideas folder. */
export function ideaTable(ideas: Idea[], from: string): string {
  return [
    '| # | Idea | What it does | Fits | Size |', '|---|---|---|---|---|',
    ...ideas.map((i) => `| ${i.number} | [${cell(i.title)}](${from}${i.id}.md) | ${cell(i.summary)} | ${fits(i)} | ${SIZE[i.size]} |`),
  ].join('\n');
}

/** Size, main caution and sources, with terms read from the catalog so they cannot fall behind it. */
export function ideaFacts(idea: Idea, sources: Source[]): string {
  const used = idea.sources.map((id) => {
    const source = sources.find((s) => s.id === id);
    if (!source) throw new Error(`${idea.id}: "${id}" is not in the catalog`);
    return source;
  });
  const names = (use: Source['license']['commercial_use']) => used.filter((s) => s.license.commercial_use === use).map((s) => s.name);
  const ask = names('unconfirmed');
  const no = names('no');
  return [
    `**Size:** ${SIZE[idea.size]} · **Fits:** ${fits(idea)}`, '',
    `**Main caution:** ${idea.main_caution}`, '',
    '| Source | Access | Commercial use | Personal details |', '|---|---|---|---|',
    ...used.map((s) => `| [${cell(s.name)}](../catalog/sources/${s.id}.json) | ${ACCESS[s.access.kind]} | ${USE[s.license.commercial_use]} | ${PERSONAL[s.personal_data.level]} |`),
    ...(ask.length ? ['', `**Ask first:** we could not confirm the reuse terms for ${ask.join('; ')}. Read each entry and ask the publisher before you republish the data.`] : []),
    ...(no.length ? ['', `**Not for commercial use:** ${no.join('; ')}.`] : []),
  ].join('\n');
}

/** The files the ideas feed: the list in two places and the facts on each page. */
export function ideaOutputs(ideas: Idea[], sources: Source[], root: string = ROOT): Map<string, string> {
  const read = (file: string) => readFileSync(path.join(root, file), 'utf8');
  return new Map([
    ['ideas/README.md', between(read('ideas/README.md'), LIST_BLOCK, ideaTable(ideas, ''), 'ideas/README.md')],
    ...ideas.map((idea): [string, string] => [pagePath(idea), between(read(pagePath(idea)), FACTS_BLOCK, ideaFacts(idea, sources), pagePath(idea))]),
  ]);
}
