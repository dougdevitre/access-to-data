import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { describe, test } from 'node:test';
import { outOfDate } from '../scripts/build.ts';
import { fileErrors, readEntries, ruleReport, schemaErrors, type Entry, type Source } from '../scripts/catalog.ts';
import { catalogCsv, catalogJson, csvCell, readmeTable, withTable } from '../scripts/outputs.ts';

const entries = readEntries();
const NOW = '2026-12-31';
/** A copy of the first real entry with some fields changed, so tests break the rules one at a time. */
function entry(change: (s: Source) => void, file?: string): Entry {
  const source = structuredClone(entries.find((e) => e.source.id === 'usda-snap-retailers')!.source);
  change(source);
  return { file: file ?? 'usda-snap-retailers.json', source };
}
const ruleErrors = (...list: Entry[]) => ruleReport(list, NOW).errors.join('\n');

describe('the catalog as it is', () => {
  test('every entry follows the schema and the rules', () => {
    assert.deepEqual(schemaErrors(entries), []);
    assert.deepEqual(ruleReport(entries).errors, []);
  });
  test('the README table and the exports match the entries', () => assert.deepEqual(outOfDate(), []));
});

describe('the schema', () => {
  test('refuses a missing care note, an unknown field and a plain http link', () => {
    assert.match(schemaErrors([entry((s) => { delete (s as Partial<Source>).care_note; })]).join(), /care_note/);
    assert.match(schemaErrors([entry((s) => { (s as unknown as Record<string, unknown>)['rating'] = 5; })]).join(), /additional properties/);
    assert.notDeepEqual(schemaErrors([entry((s) => { s.home_page = 'http://example.org'; })]), []);
  });
  test('refuses a date that is not a date', () => {
    assert.notDeepEqual(schemaErrors([entry((s) => { s.checked.date = 'last week'; })]), []);
  });
});

describe('the rules', () => {
  test('a good entry passes', () => assert.equal(ruleErrors(entry(() => {})), ''));
  test('the id matches the file name and is used once', () => {
    assert.match(ruleErrors(entry(() => {}, 'other.json')), /must match the file name/);
    assert.match(ruleErrors(entry(() => {}), entry((s) => { s.data = [{ label: 'Other', url: 'https://example.org/a', format: 'CSV', tested: null }]; })), /already used/);
  });
  test('commercial use cannot be claimed before the terms are confirmed', () => {
    assert.match(ruleErrors(entry((s) => { s.license.basis = 'to_confirm'; })), /until the terms are confirmed/);
    assert.match(ruleErrors(entry((s) => { s.license.url = null; })), /needs a link to the terms/);
  });
  test('a source that needs a key says where to get one', () => {
    assert.match(ruleErrors(entry((s) => { s.access = { kind: 'free_key' }; })), /sign_up_url/);
  });
  test('no date is in the future', () => {
    assert.match(ruleErrors(entry((s) => { s.checked.date = '2027-06-01'; })), /in the future/);
    assert.match(ruleErrors(entry((s) => { s.data[0]!.tested = '2027-06-01'; })), /in the future/);
  });
  test('an address never carries a key', () => {
    assert.match(ruleErrors(entry((s) => { s.data[0]!.url = 'https://example.org/data?api_key=abc123'; })), /key or token/);
  });
  test('two entries cannot share one data address', () => {
    assert.match(ruleErrors(entry(() => {}), entry((s) => { s.id = 'copy'; }, 'copy.json')), /same address/);
  });
  test('an old check and unconfirmed terms are reminders, not failures', () => {
    const old = entry((s) => { s.checked.date = '2026-01-01'; s.license.basis = 'to_confirm'; s.license.commercial_use = 'unconfirmed'; });
    const report = ruleReport([old], NOW);
    assert.deepEqual(report.errors, []);
    assert.equal(report.reminders.length, 2);
  });
});

describe('links, not data', () => {
  const root = mkdtempSync(path.join(tmpdir(), 'access-to-data-'));
  const save = (name: string, text: string) => { writeFileSync(path.join(root, name), text); return name; };
  test('refuses a stored dataset, a very large file and a key', () => {
    assert.match(fileErrors([save('stores.csv', 'a,b\n')], root).join(), /does not store data files/);
    assert.match(fileErrors([save('big.json', 'x'.repeat(200_001))], root).join(), /over 200 kB/);
    // Built in two parts so this file does not hold something that looks like a key.
    assert.match(fileErrors([save('notes.md', `key: ${'AKIA' + 'ABCDEFGHIJKLMNOP'}`)], root).join(), /AWS access key/);
  });
  test('accepts an ordinary page', () => assert.deepEqual(fileErrors([save('page.md', '# Hello\n')], root), []));
});

describe('the outputs', () => {
  const sources = entries.map((e) => e.source);
  test('the table has one row per source and escapes the column mark', () => {
    assert.equal(readmeTable(sources).split('\n').filter((line) => line.startsWith('| [')).length, sources.length);
    assert.match(readmeTable([entry((s) => { s.name = 'A | B'; }).source]), /A \\\| B/);
  });
  test('a README without its markers is refused', () => assert.throws(() => withTable('# Title', sources), /markers/));
  test('the JSON export holds every source', () => {
    const parsed = JSON.parse(catalogJson(sources)) as { count: number; sources: Source[] };
    assert.equal(parsed.count, sources.length);
    assert.deepEqual(parsed.sources.map((s) => s.id), sources.map((s) => s.id));
  });
  test('the CSV quotes commas and never starts a cell with a formula', () => {
    assert.equal(csvCell('a, "b"'), '"a, ""b"""');
    assert.equal(csvCell('=SUM(A1)'), "'=SUM(A1)");
    assert.equal(catalogCsv(sources).trim().split('\n').length, sources.length + 1);
  });
});
