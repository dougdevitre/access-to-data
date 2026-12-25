// Turns the catalog into the files people read: the README table, exports/catalog.json and exports/catalog.csv.
import type { Source } from './catalog.ts';

export const ACCESS: Record<Source['access']['kind'], string> = {
  open: 'No key', free_key: 'Free key', free_login: 'Free login', on_request: 'By request', paid: 'Paid',
};
export const USE: Record<Source['license']['commercial_use'], string> = {
  yes: 'Yes', conditions: 'With conditions', no: 'No', unconfirmed: 'Not confirmed',
};
const beginMark = (block: string): string => `<!-- BEGIN GENERATED: ${block} (npm run build) -->`;
const endMark = (block: string): string => `<!-- END GENERATED: ${block} -->`;
export const BEGIN = beginMark('catalog');
export const END = endMark('catalog');

export const cell = (text: string): string => text.replace(/\|/g, '\\|').replace(/\s+/g, ' ').trim();

export function readmeTable(sources: Source[]): string {
  const rows = [...sources].sort((a, b) => a.name.localeCompare(b.name, 'en')).map((s) =>
    `| [${cell(s.name)}](catalog/sources/${s.id}.json) | ${cell(s.publisher)} | ${cell(s.coverage.places.join(', '))} | ${ACCESS[s.access.kind]} | ${USE[s.license.commercial_use]} | ${s.checked.date} |`);
  return [
    `**${sources.length} source${sources.length === 1 ? '' : 's'}**`, '',
    '| Source | Publisher | Covers | Access | Commercial use | Last checked |',
    '|---|---|---|---|---|---|', ...rows,
  ].join('\n');
}

/** Replaces the text between a page's two markers and leaves the rest alone. */
export function between(page: string, block: string, text: string, file: string): string {
  const start = page.indexOf(beginMark(block));
  const end = page.indexOf(endMark(block));
  if (start < 0 || end < start) throw new Error(`${file} has lost its ${block} markers`);
  return `${page.slice(0, start + beginMark(block).length)}\n${text}\n${page.slice(end)}`;
}

export const withTable = (readme: string, sources: Source[]): string => between(readme, 'catalog', readmeTable(sources), 'README.md');

export function catalogJson(sources: Source[]): string {
  const entries = sources.map(({ $schema: _schema, ...rest }) => rest);
  return `${JSON.stringify({ name: 'Access to Data catalog', note: 'Each dataset keeps its publisher\'s own license. Read it before you use the data.', count: entries.length, sources: entries }, null, 2)}\n`;
}

/** Quotes a value for CSV. A leading = + - or @ gets an apostrophe, so a spreadsheet never runs it as a formula. */
export function csvCell(value: string): string {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return /[",\n\r]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
}

export function catalogCsv(sources: Source[]): string {
  const header = ['id', 'name', 'summary', 'publisher', 'topics', 'covers', 'home_page', 'data_url', 'format', 'access', 'license', 'license_url', 'commercial_use', 'license_basis', 'credit', 'trust_level', 'updates', 'care_note', 'personal_data', 'last_checked'];
  const rows = sources.map((s) => [
    s.id, s.name, s.summary, s.publisher, s.topics.join('; '), s.coverage.places.join('; '), s.home_page,
    s.data[0]?.url ?? '', s.data[0]?.format ?? '', s.access.kind, s.license.name, s.license.url ?? '', s.license.commercial_use,
    s.license.basis, s.credit.text, s.trust_level, s.updates, s.care_note, s.personal_data.level, s.checked.date,
  ]);
  return `${[header, ...rows].map((row) => row.map(csvCell).join(',')).join('\n')}\n`;
}
