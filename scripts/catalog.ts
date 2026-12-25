// Reads the catalog and applies its rules. Used by build.ts, check.ts and the tests.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Ajv2020 } from 'ajv/dist/2020.js';
import formats from 'ajv-formats';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
/** An entry older than this gets a reminder, not a failure. */
export const STALE_AFTER_DAYS = 90;

export interface DataLink { label: string; url: string; format: string; note?: string; tested: string | null }
export interface Source {
  $schema?: string;
  id: string;
  name: string;
  summary: string;
  publisher: string;
  topics: string[];
  coverage: { level: 'city' | 'region' | 'state' | 'country' | 'global'; places: string[] };
  home_page: string;
  data: DataLink[];
  access: { kind: 'open' | 'free_key' | 'free_login' | 'on_request' | 'paid'; sign_up_url?: string; note?: string };
  license: {
    name: string;
    url: string | null;
    basis: 'publisher_page' | 'official_listing' | 'to_confirm';
    commercial_use: 'yes' | 'conditions' | 'no' | 'unconfirmed';
    note?: string;
  };
  credit: { text: string; required: boolean };
  trust_level: 'official_record' | 'official_estimate' | 'research_model' | 'compiled' | 'community';
  updates: string;
  care_note: string;
  personal_data: { level: 'none' | 'places' | 'personal'; note: string };
  checked: { date: string; method: 'person' | 'ai_reader' | 'automatic_request'; pages: string[]; note?: string };
}
export interface Entry { file: string; source: Source }
export interface Report { errors: string[]; reminders: string[] }

const today = (): string => new Date().toISOString().slice(0, 10);
const days = (from: string, to: string): number => Math.round((Date.parse(to) - Date.parse(from)) / 86_400_000);

export function readEntries(root: string = ROOT): Entry[] {
  const dir = path.join(root, 'catalog/sources');
  return readdirSync(dir)
    .filter((file) => file.endsWith('.json'))
    .sort()
    .map((file) => {
      try {
        return { file, source: JSON.parse(readFileSync(path.join(dir, file), 'utf8')) as Source };
      } catch (error) {
        throw new Error(`${file} is not valid JSON: ${(error as Error).message}`);
      }
    });
}

/** The schema says what an entry must contain. */
export function schemaErrors(entries: Entry[], root: string = ROOT): string[] {
  const ajv = new Ajv2020({ allErrors: true, strict: true, allowUnionTypes: true });
  (formats as unknown as (instance: Ajv2020) => void)(ajv);
  const validate = ajv.compile(JSON.parse(readFileSync(path.join(root, 'catalog/schema.json'), 'utf8')) as object);
  return entries.flatMap(({ file, source }) =>
    validate(source) ? [] : (validate.errors ?? []).map((e) => `${file}: ${e.instancePath || 'entry'} ${e.message ?? 'is not valid'}`),
  );
}

/** Rules that compare one field with another, or one entry with the rest. */
export function ruleReport(entries: Entry[], now: string = today()): Report {
  const errors: string[] = [];
  const reminders: string[] = [];
  const ids = new Map<string, string>();
  const addresses = new Map<string, string>();
  for (const { file, source: s } of entries) {
    const fail = (message: string) => errors.push(`${file}: ${message}`);
    if (`${s.id}.json` !== file) fail(`the id "${s.id}" must match the file name`);
    if (ids.has(s.id)) fail(`the id "${s.id}" is already used by ${ids.get(s.id)}`);
    ids.set(s.id, file);

    const { basis, commercial_use: use, url } = s.license;
    if (basis === 'to_confirm' && use !== 'unconfirmed') fail('commercial use must be "unconfirmed" until the terms are confirmed');
    if (use === 'yes' && !url) fail('commercial use "yes" needs a link to the terms');
    if (['free_key', 'free_login'].includes(s.access.kind) && !s.access.sign_up_url) fail('a source that needs a key or login needs sign_up_url');

    if (s.checked.date > now) fail(`checked.date ${s.checked.date} is in the future`);
    if (days(s.checked.date, now) > STALE_AFTER_DAYS) reminders.push(`${file}: last checked ${s.checked.date}, over ${STALE_AFTER_DAYS} days ago`);
    if (basis === 'to_confirm') reminders.push(`${file}: license terms are still to be confirmed`);

    for (const link of s.data) {
      if (link.tested && link.tested > now) fail(`"${link.label}" was tested on a date in the future`);
      if (/[?&][^=&]*(key|token|secret|password)[^=&]*=[^&]+/i.test(link.url)) fail(`"${link.label}" has a key or token in its address`);
      const other = addresses.get(link.url);
      if (other) fail(`"${link.label}" uses the same address as ${other}; join the two entries`);
      addresses.set(link.url, file);
    }
  }
  return { errors, reminders };
}

const SECRET_PATTERNS: [string, RegExp][] = [
  ['an Anthropic key', /sk-ant-[A-Za-z0-9_-]{16,}/],
  ['an AWS access key', /\b(AKIA|ASIA)[A-Z0-9]{16}\b/],
  ['a GitHub token', /\b(gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})\b/],
  ['a Google API key', /\bAIza[A-Za-z0-9_-]{35}\b/],
  ['a private key', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
];
const ALLOWED_TYPES = new Set(['.json', '.md', '.ts', '.yml', '']);
const MAX_BYTES = 200_000;

/** Only links belong here: no keys, no datasets. `files` are paths inside the repo. */
export function fileErrors(files: string[], root: string = ROOT): string[] {
  const errors: string[] = [];
  for (const file of files) {
    const full = path.join(root, file);
    if (!existsSync(full) || file === 'package-lock.json') continue;
    const text = readFileSync(full, 'utf8');
    for (const [what, pattern] of SECRET_PATTERNS) if (pattern.test(text)) errors.push(`${file}: looks like it holds ${what}`);
    const isExport = file.startsWith('exports/');
    if (!isExport && !ALLOWED_TYPES.has(path.extname(file))) errors.push(`${file}: this repo links to data and does not store data files`);
    if (!isExport && Buffer.byteLength(text) > MAX_BYTES) errors.push(`${file}: is over ${MAX_BYTES / 1000} kB; link to data instead of storing it`);
  }
  return errors;
}
