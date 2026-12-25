// Writes the README tables, the exports and the generated parts of the idea pages. With --check, changes nothing and fails if they are out of date.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { readEntries, ROOT } from './catalog.ts';
import { dcatJson } from './dcat.ts';
import { ideaOutputs, readIdeas } from './ideas.ts';
import { catalogCsv, catalogJson, withTable } from './outputs.ts';

export function outputs(root: string = ROOT): Map<string, string> {
  const sources = readEntries(root).map((entry) => entry.source);
  return new Map([
    ['README.md', withTable(readFileSync(path.join(root, 'README.md'), 'utf8'), sources)],
    ['exports/catalog.json', catalogJson(sources)],
    ['exports/catalog.csv', catalogCsv(sources)],
    ['exports/data.json', dcatJson(sources)],
    ...ideaOutputs(readIdeas(root), sources, root),
  ]);
}

export function outOfDate(root: string = ROOT): string[] {
  return [...outputs(root)].filter(([file, text]) => {
    const full = path.join(root, file);
    return !existsSync(full) || readFileSync(full, 'utf8') !== text;
  }).map(([file]) => file);
}

if (import.meta.main) {
  if (process.argv.includes('--check')) {
    const stale = outOfDate();
    if (stale.length) {
      console.error(`Out of date: ${stale.join(', ')}. Run "npm run build".`);
      process.exitCode = 1;
    } else console.log('README table, exports and idea pages match the catalog.');
  } else {
    for (const [file, text] of outputs()) writeFileSync(path.join(ROOT, file), text);
    console.log('Wrote the README table, the exports and the generated parts of the idea pages.');
  }
}
