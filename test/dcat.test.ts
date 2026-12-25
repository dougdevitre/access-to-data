import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, test } from 'node:test';
import { Ajv2020 } from 'ajv/dist/2020.js';
import formats from 'ajv-formats';
import { readEntries, ROOT } from '../scripts/catalog.ts';
import { dcatDataset, dcatJson } from '../scripts/dcat.ts';

const sources = readEntries().map((e) => e.source);
const read = (file: string) => JSON.parse(readFileSync(path.join(ROOT, file), 'utf8')) as Record<string, unknown>;

// The government's own rules, so the export is checked against the standard and not against our reading of it.
const ajv = new Ajv2020({ allErrors: true, strict: false, unicodeRegExp: false }); // The email rule uses escapes that the unicode mode refuses.
(formats as unknown as (instance: Ajv2020) => void)(ajv);
ajv.addFormat('iri', (text: string) => URL.canParse(text));
for (const schema of read('test/fixtures/dcat-us-3.0.json')['schemas'] as object[]) ajv.addSchema(schema);
const validate = ajv.getSchema('https://resources.data.gov/dcat-us/3.0.0/definitions/catalog')!;
const errors = (text: string): string[] => (validate(JSON.parse(text)) ? [] : (validate.errors ?? []).map((e) => `${e.instancePath} ${e.message}`));

describe('the DCAT-US export', () => {
  test('follows the official schema once a contact email is set', () => {
    assert.deepEqual(errors(dcatJson(sources, 'contact@example.org')), []);
  });
  test('misses only the contact email while none is set', () => {
    const found = errors(dcatJson(sources));
    assert.equal(found.length, sources.length);
    for (const error of found) assert.match(error, /^\/dataset\/\d+ must have required property 'contactPoint'$/);
  });
  test('the official schema does refuse a bad file', () => {
    assert.notDeepEqual(errors(JSON.stringify({ dataset: [{ title: 1 }] })), []);
  });
  test('every "updates" word in our schema has a word in the standard', () => {
    const words = (read('catalog/schema.json') as { properties: { updates: { enum: string[] } } }).properties.updates.enum;
    for (const updates of words) {
      const { accrualPeriodicity } = dcatDataset({ ...sources[0]!, updates });
      if (updates !== 'not_stated') assert.notEqual(accrualPeriodicity, 'unknown', updates);
    }
  });
  test('terms that are not confirmed are never given as a license', () => {
    const open = sources.find((s) => s.license.basis === 'to_confirm')!;
    const text = dcatDataset(open);
    assert.equal('license' in text, false);
    assert.match((text['rights'] as string[]).join(' '), /could not confirm the reuse terms/);
  });
  test('the care note travels with each entry, and no change date is claimed', () => {
    for (const s of sources) {
      const d = dcatDataset(s);
      assert.ok((d['description'] as string).includes(s.care_note));
      assert.equal('modified' in d, false);
    }
  });
});
