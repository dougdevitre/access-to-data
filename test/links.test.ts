import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { readEntries } from '../scripts/catalog.ts';
import { catalogTargets, checkAll, checkOne, chosen, joined, judge, judgeService, pageTargets, report, type Result, type Target } from '../scripts/links.ts';

const target = (url: string, kind: Target['kind'] = 'page'): Target => ({ url, kind, where: ['test'] });
interface Call { url: string; method: string }
/** A stand-in for the web: answers from a list and remembers what was asked. */
function web(answer: (call: Call) => Response | Error) {
  const calls: Call[] = [];
  const fetchImpl = async (url: string, init: RequestInit): Promise<Response> => {
    const call = { url, method: String(init.method) };
    calls.push(call);
    const reply = answer(call);
    if (reply instanceof Error) throw reply;
    return reply;
  };
  return { calls, fetchImpl };
}
const say = (status: number, body: string | null = null) => new Response(body, { status });

describe('which links are checked', () => {
  test('every address in the catalog, once', () => {
    const sources = readEntries().map((e) => e.source);
    const urls = joined(catalogTargets(sources)).map((t) => t.url);
    assert.equal(new Set(urls).size, urls.length);
    for (const s of sources) for (const d of s.data) assert.ok(urls.includes(d.url.split('#')[0]!), d.url);
  });
  test('only the entries that changed, when they are named', () => {
    const entries = readEntries();
    assert.equal(chosen(entries, []).length, entries.length);
    assert.deepEqual(chosen(entries, ['catalog/sources/fdic-bank-branches.json']).map((e) => e.source.id), ['fdic-bank-branches']);
    assert.deepEqual(chosen(entries, ['none']), []);
  });
  test('City files that hold names of residents or owners are linked by page, not by file', () => {
    const urls = catalogTargets(readEntries().map((e) => e.source)).map((t) => t.url).join(' ');
    for (const file of ['occupancy-permits.zip', 'csb.zip', 'API/VacantBuilding']) assert.ok(!urls.includes(file), file);
  });
  test('web links on a page, and not links inside the repo', () => {
    assert.deepEqual(pageTargets('a.md', '[x](https://example.org/a) [y](README.md) [z](http://example.org)').map((t) => t.url), ['https://example.org/a']);
  });
  test('an address used twice keeps both places and counts as data', () => {
    const [one, ...rest] = joined([target('https://example.org/a#top'), { url: 'https://example.org/a', kind: 'data', where: ['b'] }]);
    assert.deepEqual(rest, []);
    assert.deepEqual(one, { url: 'https://example.org/a', kind: 'data', where: ['test', 'b'] });
  });
});

describe('what an answer means', () => {
  const page = target('https://example.org/a');
  test('missing pages are broken, and sites that refuse programs are not', () => {
    assert.equal(judge(200, page, page.url).outcome, 'ok');
    assert.equal(judge(404, page, page.url).outcome, 'broken');
    assert.equal(judge(410, page, page.url).outcome, 'broken');
    for (const status of [401, 403, 429]) assert.equal(judge(status, page, page.url).outcome, 'blocked');
  });
  test('a data address that wants more details is there, but a page that says so is broken', () => {
    assert.equal(judge(400, target(page.url, 'data'), page.url).outcome, 'ok');
    assert.equal(judge(400, page, page.url).outcome, 'broken');
  });
  test('a page that opens another site has moved, and "www" is not another site', () => {
    assert.equal(judge(200, page, 'https://other.example.com/').outcome, 'moved');
    assert.equal(judge(200, page, 'https://www.example.org/b').outcome, 'ok');
  });
  test('a site that sends us to a "not available" page is down, not moved', () => {
    assert.match(judge(200, page, 'https://other.example.com/temporary-unavailability-services_en').detail, /not available right now/);
  });
  test('a map service that answers 200 with an error inside is broken', () => {
    assert.equal(judgeService('{"layers":[]}').outcome, 'ok');
    assert.equal(judgeService('{"error":{"code":500}}').outcome, 'broken');
    assert.equal(judgeService('{"error":{"code":499}}').outcome, 'blocked');
    assert.equal(judgeService('<html>').outcome, 'broken');
  });
});

describe('how links are opened', () => {
  test('a good answer to HEAD is enough, so nothing is downloaded', async () => {
    const { calls, fetchImpl } = web(() => say(200));
    assert.equal((await checkOne(target('https://example.org/big.zip', 'data'), fetchImpl, 0)).outcome, 'ok');
    assert.deepEqual(calls.map((c) => c.method), ['HEAD']);
  });
  test('a site that refuses HEAD gets one normal request', async () => {
    const { calls, fetchImpl } = web(({ method }) => (method === 'HEAD' ? say(405) : say(200)));
    assert.equal((await checkOne(target('https://example.org/a'), fetchImpl, 0)).outcome, 'ok');
    assert.deepEqual(calls.map((c) => c.method), ['HEAD', 'GET']);
  });
  test('a map service is asked for its description', async () => {
    const { calls, fetchImpl } = web(() => say(200, '{"error":{"code":500}}'));
    assert.equal((await checkOne(target('https://example.org/rest/services/A/MapServer/0', 'data'), fetchImpl, 0)).outcome, 'broken');
    assert.equal(calls[0]!.url, 'https://example.org/rest/services/A/MapServer/0?f=json');
  });
  test('a site that is down is tried three times, and a missing page once', async () => {
    const down = web(() => new TypeError('fetch failed'));
    assert.match((await checkOne(target('https://example.org/a'), down.fetchImpl, 0)).detail, /could not connect/);
    assert.equal(down.calls.filter((c) => c.method === 'GET').length, 3);
    const missing = web(() => say(404));
    assert.equal((await checkOne(target('https://example.org/a'), missing.fetchImpl, 0)).outcome, 'broken');
    assert.equal(missing.calls.filter((c) => c.method === 'GET').length, 1);
  });
  test('the vacant building service is never asked, because the City asks people not to repeat it', async () => {
    const { calls, fetchImpl } = web(() => say(200));
    const [result] = await checkAll([target('https://www.stlcitypermits.com/API/VacantBuilding/GetAllVacantBuildings', 'data')], fetchImpl, 0);
    assert.equal(result!.outcome, 'skipped');
    assert.deepEqual(calls, []);
  });
});

describe('the report', () => {
  const result = (outcome: Result['outcome'], detail = 'x'): Result => ({ target: target('https://example.org/a'), outcome, detail });
  test('asks for work only when something is broken, moved or old', () => {
    assert.equal(report([result('ok'), result('blocked'), result('skipped')], [], '2026-12-25').needsWork, false);
    assert.equal(report([result('broken')], [], '2026-12-25').needsWork, true);
    assert.equal(report([result('moved')], [], '2026-12-25').needsWork, true);
    assert.equal(report([], ['a.json: last checked 2026-01-01'], '2026-12-25').needsWork, true);
  });
  test('an address from another site cannot add a link, a mention or a picture', () => {
    const { text } = report([result('moved', 'now opens https://evil.example/`![x](https://evil.example/p.png) @someone\n# Title')], [], '2026-12-25');
    const line = text.split('\n').find((l) => l.includes('evil.example'))!;
    assert.equal(line.split('`').length, 5);
    assert.ok(!text.includes('\n# Title'));
  });
  test('a very long report is cut to fit in an issue', () => {
    assert.ok(report(Array.from({ length: 3000 }, () => result('broken', 'answered 404')), [], '2026-12-25').text.length < 65_536);
  });
});
