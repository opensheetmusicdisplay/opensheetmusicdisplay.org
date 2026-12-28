// The rules a deploy stops on (scripts/deploy-bindings.mjs).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { bindingProblems, configVarNames, liveVersion, smokeProblems } from '../scripts/deploy-bindings.mjs';

const live = [
  { name: 'DB', type: 'd1', database_id: 'one' },
  { name: 'TARVENT_AUDIENCE_ID', type: 'plain_text', text: 'secret-ish' },
  { name: 'AI_DEMO', type: 'plain_text', text: 'off' },
  { name: 'TARVENT_API_KEY', type: 'secret_text' },
];
const change = (name, to) => live.map((binding) => (binding.name === name ? { ...binding, ...to } : binding));

test('the version with all the traffic is live; a split rollout is not', () => {
  assert.equal(liveVersion({ versions: [{ version_id: 'a', percentage: 100 }] }), 'a');
  assert.equal(liveVersion({ versions: [{ version_id: 'a', percentage: 90 }, { version_id: 'b', percentage: 10 }] }), null);
  assert.equal(liveVersion({ versions: [] }), null);
});

test('the variables wrangler.jsonc names are read past its comments', () => {
  const names = configVarNames(readFileSync(new URL('../wrangler.jsonc', import.meta.url), 'utf8'));
  assert.ok(names.includes('CONTACT_TO') && names.includes('SPONSOR_VIDEO'));
  assert.ok(!names.includes('TARVENT_ACCOUNT_ID'), 'lives on the Worker only');
});

test('the same bindings pass, and so do a new binding and a new value from wrangler.jsonc', () => {
  assert.deepEqual(bindingProblems(live, live, ['AI_DEMO']), []);
  assert.deepEqual(bindingProblems(live, [...change('AI_DEMO', { text: 'on' }), { name: 'NEW', type: 'ratelimit' }], ['AI_DEMO']), []);
});

test('another database, a lost secret, a changed type and a changed Worker variable stop the deploy, without their values', () => {
  assert.deepEqual(bindingProblems(live, change('DB', { database_id: 'two' }), []), ['DB is another database']);
  assert.deepEqual(bindingProblems(live, live.filter((b) => b.name !== 'TARVENT_API_KEY'), []), ['TARVENT_API_KEY (secret_text) is missing']);
  assert.deepEqual(bindingProblems(live, change('TARVENT_API_KEY', { type: 'plain_text' }), []), ['TARVENT_API_KEY is plain_text, live it is secret_text']);
  const [problem] = bindingProblems(live, change('TARVENT_AUDIENCE_ID', { text: 'other' }), ['AI_DEMO']);
  assert.match(problem, /TARVENT_AUDIENCE_ID has another value/);
  assert.doesNotMatch(problem, /secret-ish|other\b.*other\b/);
});

test('the smoke check wants this build, not just any answer', async () => {
  const home = '<html lang="en"><link href="/_astro/Layout.new.css">';
  const site = (css) => async (url) => {
    const { pathname } = new URL(url);
    if (pathname.startsWith('/no-such')) return new Response('', { status: 404 });
    if (pathname === '/') return new Response(`<link href="${css}">`);
    return new Response('<html lang="de"><rss>');
  };
  assert.deepEqual(await smokeProblems('https://x.test', home, site('/_astro/Layout.new.css')), []);
  assert.deepEqual(await smokeProblems('https://x.test', home, site('/_astro/Layout.old.css')), ["/: not this build's page"]);
  const down = await smokeProblems('https://x.test', home, async () => new Response('', { status: 503 }));
  assert.equal(down.length, 6);
});
