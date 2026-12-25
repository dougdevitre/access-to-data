// Opens every link in the catalog and the pages, and writes a short report. It runs once a month, not on every change.
// Give it entry files after the report name to check only those. It reads only what each site answers. It downloads no dataset, sends no key and changes no file but the report.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { readEntries, ROOT, ruleReport, type Entry, type Source } from './catalog.ts';
import { pagePath, readIdeas } from './ideas.ts';

export type Outcome = 'ok' | 'blocked' | 'moved' | 'broken' | 'skipped';
export interface Target { url: string; kind: 'page' | 'data'; where: string[] }
export interface Result { target: Target; outcome: Outcome; detail: string }
type Fetch = (url: string, init: RequestInit) => Promise<Response>;

const HEADERS = { 'User-Agent': 'access-to-data link check (https://github.com/dougdevitre/access-to-data)', Accept: '*/*' };
const TIMEOUT_MS = 30_000;
const HOSTS_AT_ONCE = 6;
const PAUSE_MS = 400;
const MAX_SERVICE_ANSWER = 5_000_000;
/** Issue text can hold 65,536 characters. */
const MAX_REPORT = 60_000;

/** Addresses we never open by machine, and why. */
const SKIP: [RegExp, string][] = [
  [/^https:\/\/www\.stlcitypermits\.com\/API\/VacantBuilding\//, 'the City says this request is slow and asks people not to repeat it'],
];
const ARCGIS = /\/(MapServer|FeatureServer|ImageServer)(\/\d+)?\/?$/i;

export function catalogTargets(sources: Source[]): Target[] {
  return sources.flatMap((s) => [
    ...[s.home_page, s.license.url, s.access.sign_up_url].filter((url) => typeof url === 'string').map((url): Target => ({ url, kind: 'page', where: [s.id] })),
    ...s.data.map((d): Target => ({ url: d.url, kind: 'data', where: [s.id] })),
  ]);
}

export const pageTargets = (file: string, text: string): Target[] =>
  [...text.matchAll(/\]\((https:\/\/[^)\s]+)\)/g)].map(([, url]) => ({ url: url!, kind: 'page', where: [file] }));

/** One target per address. An address used as data anywhere is treated as data. */
export function joined(targets: Target[]): Target[] {
  const byUrl = new Map<string, Target>();
  for (const t of targets) {
    const url = t.url.split('#')[0]!;
    const seen = byUrl.get(url);
    if (!seen) byUrl.set(url, { ...t, url, where: [...t.where] });
    else {
      if (t.kind === 'data') seen.kind = 'data';
      for (const where of t.where) if (!seen.where.includes(where)) seen.where.push(where);
    }
  }
  return [...byUrl.values()];
}

/** Some sites answer 200 from a "we are down" page, which is neither a good answer nor a move. */
const DOWN_PAGE = /(unavailab|maintenance|outage)/i;

const host = (url: string): string => new URL(url).hostname.replace(/^www\./, '');

export function judge(status: number, target: Target, finalUrl: string): Pick<Result, 'outcome' | 'detail'> {
  if (status >= 200 && status < 300) {
    if (finalUrl && DOWN_PAGE.test(new URL(finalUrl).pathname) && !DOWN_PAGE.test(new URL(target.url).pathname)) {
      return { outcome: 'broken', detail: 'sent us to a "not available right now" page' };
    }
    return target.kind === 'page' && finalUrl && host(finalUrl) !== host(target.url)
      ? { outcome: 'moved', detail: `now opens ${finalUrl}` }
      : { outcome: 'ok', detail: `answered ${status}` };
  }
  if ([401, 403, 405, 406, 429].includes(status)) return { outcome: 'blocked', detail: `answered ${status}: it needs a key or refuses programs` };
  if (target.kind === 'data' && [400, 422].includes(status)) return { outcome: 'ok', detail: `answered ${status}: it is there and wants more details` };
  return { outcome: 'broken', detail: `answered ${status}` };
}

/** A map service can answer 200 and still hold an error, so read what it says. */
export function judgeService(text: string): Pick<Result, 'outcome' | 'detail'> {
  let body: { error?: { code?: unknown } } | null;
  try { body = JSON.parse(text) as typeof body; } catch { return { outcome: 'broken', detail: 'the map service did not answer with JSON' }; }
  if (!body?.error) return { outcome: 'ok', detail: 'the map service answered' };
  const code = Number(body.error.code);
  return [401, 403, 498, 499].includes(code)
    ? { outcome: 'blocked', detail: `the map service asks for a login (${code})` }
    : { outcome: 'broken', detail: `the map service answered with an error${Number.isFinite(code) ? ` (${code})` : ''}` };
}

async function readText(response: Response): Promise<string> {
  if (Number(response.headers.get('content-length') ?? 0) > MAX_SERVICE_ANSWER) { await response.body?.cancel(); return '{}'; }
  return response.text();
}

async function attempt(target: Target, fetchImpl: Fetch): Promise<Pick<Result, 'outcome' | 'detail'>> {
  const ask = (url: string, method: 'HEAD' | 'GET') => fetchImpl(url, { method, headers: HEADERS, redirect: 'follow', signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (ARCGIS.test(target.url)) {
    const response = await ask(`${target.url}?f=json`, 'GET');
    if (response.ok) return judgeService(await readText(response));
    await response.body?.cancel();
    return judge(response.status, target, response.url);
  }
  // HEAD asks for the answer without the content. Some sites refuse it, so a poor answer gets one normal request.
  const head = await ask(target.url, 'HEAD').catch(() => undefined);
  if (head?.ok) return judge(head.status, target, head.url);
  const response = await ask(target.url, 'GET');
  await response.body?.cancel();
  return judge(response.status, target, response.url);
}

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export async function checkOne(target: Target, fetchImpl: Fetch = fetch, pause = 3000): Promise<Result> {
  const skip = SKIP.find(([pattern]) => pattern.test(target.url));
  if (skip) return { target, outcome: 'skipped', detail: skip[1] };
  let last: Pick<Result, 'outcome' | 'detail'> = { outcome: 'broken', detail: 'did not answer' };
  for (let tries = 0; tries < 3; tries += 1) {
    if (tries) await wait(pause * tries);
    try {
      last = await attempt(target, fetchImpl);
    } catch (error) {
      const cause = (error as { cause?: { code?: unknown } }).cause?.code;
      last = { outcome: 'broken', detail: (error as Error).name === 'TimeoutError' ? 'took too long to answer' : `could not connect${typeof cause === 'string' ? ` (${cause})` : ''}` };
      continue;
    }
    if (!/^answered 5\d\d/.test(last.detail)) break;
  }
  return { target, ...last };
}

/** A few sites at a time, and one request at a time for each site. */
export async function checkAll(targets: Target[], fetchImpl: Fetch = fetch, pause = PAUSE_MS): Promise<Result[]> {
  const groups = new Map<string, Target[]>();
  for (const t of targets) groups.set(host(t.url), [...(groups.get(host(t.url)) ?? []), t]);
  const queue = [...groups.values()];
  const results: Result[] = [];
  await Promise.all(Array.from({ length: HOSTS_AT_ONCE }, async () => {
    for (let group = queue.shift(); group; group = queue.shift()) {
      for (const target of group) {
        results.push(await checkOne(target, fetchImpl, pause * 5));
        await wait(pause);
      }
    }
  }));
  return results.sort((a, b) => a.target.url.localeCompare(b.target.url, 'en'));
}

/** Text from other sites goes in the report only inside code marks, so it cannot add links or pictures. */
const code = (text: string): string => `\`${text.replace(/[`\s]+/g, ' ').slice(0, 300)}\``;

export function report(results: Result[], stale: string[], date: string): { text: string; needsWork: boolean } {
  const of = (outcome: Outcome) => results.filter((r) => r.outcome === outcome);
  const lines = (list: Result[]) => list.map((r) => `- ${code(r.target.url)}: ${r.outcome === 'moved' ? code(r.detail) : r.detail} (in ${r.target.where.join(', ')})`);
  const broken = of('broken');
  const moved = of('moved');
  const byHand = [...of('blocked'), ...of('skipped')];
  const needsWork = broken.length + moved.length + stale.length > 0;
  const text = [
    `Checked ${results.length} links on ${date}: ${of('ok').length} answered, ${broken.length} did not, ${moved.length} moved, ${byHand.length} need a person.`, '',
    ...(broken.length ? ['## Did not answer', '', 'Open each one yourself first. A site can be down for a day.', '', ...lines(broken), ''] : []),
    ...(moved.length ? ['## Moved to another site', '', 'Read the new page before you change the entry. The terms may have changed too.', '', ...lines(moved), ''] : []),
    ...(stale.length ? ['## Entries to read again', '', 'The last check is over 90 days old.', '', ...stale.map((s) => `- ${s}`), ''] : []),
    ...(byHand.length ? ['<details><summary>Check these by hand</summary>', '', ...lines(byHand), '', '</details>', ''] : []),
    '_Written by the monthly link check. An answer does not prove that the data or the license is unchanged._',
  ].join('\n');
  return { text: text.length > MAX_REPORT ? `${text.slice(0, MAX_REPORT)}\n\n_The rest was cut to fit._` : text, needsWork };
}

/** With no file names, everything. With some, only those entries, so a small change opens few links. */
export function chosen(entries: Entry[], files: string[]): Entry[] {
  const names = new Set(files.map((file) => path.basename(file)));
  return names.size ? entries.filter((entry) => names.has(entry.file)) : entries;
}

if (import.meta.main) {
  const [out, ...only] = process.argv.slice(2);
  const sources = chosen(readEntries(), only).map((entry) => entry.source);
  const pages = only.length ? [] : ['README.md', 'CONTRIBUTING.md', 'DISCLAIMER.md', 'ideas/README.md', ...readIdeas().map(pagePath)];
  const targets = joined([...catalogTargets(sources), ...pages.flatMap((file) => pageTargets(file, readFileSync(path.join(ROOT, file), 'utf8')))]);
  const date = new Date().toISOString().slice(0, 10);
  const stale = only.length ? [] : ruleReport(readEntries()).reminders.filter((line) => line.includes('last checked'));
  const results = await checkAll(targets);
  const { text, needsWork } = report(results, stale, date);
  if (out) writeFileSync(out, `${text}\n`);
  else console.log(text);
  for (const r of results) if (r.outcome !== 'ok') console.log(`${r.outcome}: ${r.target.url} ${r.detail}`);
  if (process.env['GITHUB_OUTPUT']) writeFileSync(process.env['GITHUB_OUTPUT'], `needs_work=${needsWork}\n`, { flag: 'a' });
  console.log(text.split('\n')[0]);
}
