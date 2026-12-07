// /feed/ keeps working for today's subscribers: the address, the content type, and above all the
// guid of every item. Two Zapier zaps (OSMD blog to social media, Discord) recognize items by guid;
// a changed guid would make them post every old post again.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { startTestWorker, at } from './helpers/worker.mjs';
import { authorName } from '../src/data/authors.ts';
import { otherLanguages, frontMatter } from '../src/i18n/pages.mjs';
import { localeInfo } from '../src/i18n/locales.ts';

let site;
before(async () => (site = await startTestWorker()));
after(() => site?.dispose());

/**
 * A strict well-formedness check (no XML parser in the dependencies): tags nest and close, attributes
 * are quoted and unique, CDATA closes, `&` starts one of the five entities or a number, the namespace
 * prefixes used are declared. Returns the root element as {name, attrs, text, children}.
 */
function parseXml(xml) {
  assert.match(xml, /^<\?xml version="1.0" encoding="UTF-8"\?>\n/);
  // XML 1.0 forbids these characters anywhere, CDATA included.
  const bad = xml.match(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/);
  assert.ok(!bad, `forbidden character U+${bad?.[0].charCodeAt(0).toString(16).padStart(4, '0')}`);
  const root = { name: '#root', children: [], text: '' };
  const stack = [root];
  const declared = new Set(['xml']);
  const re = /<!\[CDATA\[([\s\S]*?)\]\]>|<!--[\s\S]*?-->|<\?[\s\S]*?\?>|<\/([\w:.-]+)\s*>|<([\w:.-]+)((?:\s+[\w:.-]+="[^"<]*")*)\s*(\/?)>|([^<]+)|(<)/g;
  const text = (t) => {
    assert.ok(!/&(?!(amp|lt|gt|quot|apos|#\d+|#x[0-9a-f]+);)/i.test(t), `bad entity in: ${t.slice(0, 80)}`);
    assert.ok(!t.includes(']]>'), `a raw "]]>" in text: ${t.slice(0, 80)}`);
    return t;
  };
  let m;
  while ((m = re.exec(xml))) {
    const top = stack.at(-1);
    if (m[7]) assert.fail(`stray "<" at ${m.index}: ${xml.slice(m.index, m.index + 60)}`);
    else if (m[1] !== undefined) top.text += m[1];
    else if (m[2]) {
      assert.equal(top.name, m[2], `</${m[2]}> closes <${top.name}>`);
      stack.pop();
    } else if (m[3]) {
      const attrs = {};
      for (const [, k, v] of m[4].matchAll(/([\w:.-]+)="([^"]*)"/g)) {
        assert.ok(!(k in attrs), `<${m[3]}>: attribute ${k} twice`);
        attrs[k] = text(v);
        if (k.startsWith('xmlns:')) declared.add(k.slice(6));
      }
      for (const name of [m[3], ...Object.keys(attrs).filter((k) => !k.startsWith('xmlns'))]) {
        const prefix = name.includes(':') ? name.split(':')[0] : null;
        assert.ok(!prefix || declared.has(prefix), `namespace prefix ${prefix} is not declared`);
      }
      const el = { name: m[3], attrs, children: [], text: '' };
      top.children.push(el);
      if (!m[5]) stack.push(el);
    } else if (m[6]) top.text += text(m[6]);
  }
  assert.equal(root.text.trim(), '', 'text outside the root element');
  assert.equal(stack.length, 1, `unclosed <${stack.at(-1).name}>`);
  assert.equal(root.children.length, 1, 'one root element');
  return root.children[0];
}

const kids = (el, name) => el.children.filter((c) => c.name === name);
const one = (el, name) => {
  const found = kids(el, name);
  assert.equal(found.length, 1, `exactly one <${name}>`);
  return found[0];
};
const feedItems = (xml) => kids(one(parseXml(xml), 'channel'), 'item');

/** Every address in some HTML that points anywhere (href, src, srcset, poster, action). */
function addresses(html) {
  const out = [];
  for (const [, , v] of html.matchAll(/\s(href|src|poster|action)="([^"]*)"/g)) out.push(v);
  for (const [, v] of html.matchAll(/\ssrcset="([^"]*)"/g)) for (const c of v.split(',')) out.push(c.trim().split(/\s+/)[0]);
  return out;
}

/** The guids of WordPress's live feed on 2026-11-21, newest first (https://opensheetmusicdisplay.org/feed/). */
const LIVE_GUIDS = [4445, 4383, 4394, 4321, 4236, 4176, 4112, 4064, 3915, 3774].map((id) => `https://opensheetmusicdisplay.org/?p=${id}`);

const items = (xml) =>
  [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, item]) => ({
    title: item.match(/<title>([\s\S]*?)<\/title>/)?.[1],
    link: item.match(/<link>(.*?)<\/link>/)?.[1],
    guid: item.match(/<guid isPermaLink="(true|false)">(.*?)<\/guid>/)?.slice(1),
    pubDate: item.match(/<pubDate>(.*?)<\/pubDate>/)?.[1],
  }));

test('/feed/ answers as RSS', async () => {
  const res = await site.request('/feed/');
  assert.equal(res.status, 200);
  assert.match(res.headers['content-type'], /^application\/rss\+xml/);
  assert.match(res.body, /^<\?xml/);
  assert.match(res.body, /<atom:link href="https:\/\/opensheetmusicdisplay\.org\/feed\/" rel="self"/);
});

test('/feed goes to /feed/', async () => {
  const res = await site.request('/feed');
  assert.equal(res.status, 301);
  assert.equal(res.headers.location, '/feed/');
});

// Newer posts written here push WordPress's items down the list; the WordPress items that are still
// among the ten newest keep WordPress's guids, in WordPress's order.
test('the feed lists the ten newest posts with the guids WordPress gave them', async () => {
  const res = await site.request('/feed/');
  const list = items(res.body);
  assert.equal(list.length, 10);
  const fromWordPress = list.map((i) => i.guid[1]).filter((g) => LIVE_GUIDS.includes(g));
  assert.deepEqual(fromWordPress, LIVE_GUIDS.slice(0, fromWordPress.length));
  for (const i of list) assert.equal(i.guid[0], 'false', `${i.link}: WordPress wrote isPermaLink="false"`);
});

test("every item's guid is the guid in its post's front matter", async () => {
  const res = await site.request('/feed/');
  for (const i of items(res.body)) {
    const slug = new URL(i.link).pathname.split('/')[2];
    const front = readFileSync(at(`src/content/blog/${slug}.md`), 'utf8').split(/^---$/m)[1];
    assert.equal(i.guid[1], front.match(/^guid: "(.+)"$/m)?.[1], i.link);
  }
});

test('every item links its post at the address WordPress had, and the post exists', async () => {
  const res = await site.request('/feed/');
  for (const i of items(res.body)) {
    assert.match(i.link, /^https:\/\/opensheetmusicdisplay\.org\/blog\/[a-z0-9-]+\/$/);
    const page = await site.request(new URL(i.link).pathname);
    assert.equal(page.status, 200, i.link);
  }
});

// The zaps take every item with a guid they haven't seen for a new post: a translation
// (src/content/blog/<lang>/<slug>.md) must never become an item, or the post would go out to the
// social channels again, once per language. The feed reads the English collection only.
test('a translated post never reaches the feed', async () => {
  const res = await site.request('/feed/');
  const translations = otherLanguages.flatMap((l) => {
    const dir = at(`src/content/blog/${l}`);
    return existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => ({ file: `src/content/blog/${l}/${f}`, ...frontMatter(readFileSync(`${dir}/${f}`, 'utf8')) })) : [];
  });
  assert.ok(translations.length > 0, 'no translated post to check the feed against');
  assert.doesNotMatch(res.body, new RegExp(`opensheetmusicdisplay\\.org/(${otherLanguages.join('|')})/`), 'an address of a translated page in the feed');
  for (const t of translations) {
    for (const field of ['title', 'description']) assert.ok(!res.body.includes(t.data[field]), `${t.file}: its ${field} is in the feed`);
  }
  assert.equal(items(res.body).length, 10, 'the ten newest English posts, no more');
});

// Every post has a guid in its front matter: a post from WordPress keeps WordPress's guid and its id;
// a post written here has no wpId, and its guid is its own address (src/content/blog/_release-post-guide.md).
// Files starting with "_" (the template and its guide) are not posts.
test('every post has a guid of its own in the front matter', () => {
  const dir = at('src/content/blog');
  const seen = new Map();
  for (const f of readdirSync(dir).filter((n) => n.endsWith('.md') && !n.startsWith('_'))) {
    const front = readFileSync(`${dir}/${f}`, 'utf8').split(/^---$/m)[1];
    const guid = front.match(/^guid: "(https?:\/\/.+)"$/m)?.[1];
    assert.ok(guid, `${f}: no guid`);
    assert.ok(!seen.has(guid), `${f}: same guid as ${seen.get(guid)}`);
    seen.set(guid, f);
    if (!/^wpId: \d+$/m.test(front)) {
      assert.match(guid, /^https:\/\/opensheetmusicdisplay\.org\/blog\/[a-z0-9-]+\/$/, `${f}: a post without wpId has its address as guid`);
    }
  }
});

test('the feed is well-formed XML, with the namespaces it uses declared', async () => {
  const res = await site.request('/feed/');
  const rssEl = parseXml(res.body);
  assert.equal(rssEl.name, 'rss');
  assert.equal(rssEl.attrs.version, '2.0');
  for (const [prefix, uri] of [
    ['content', 'http://purl.org/rss/1.0/modules/content/'],
    ['dc', 'http://purl.org/dc/elements/1.1/'],
    ['atom', 'http://www.w3.org/2005/Atom'],
  ]) assert.equal(rssEl.attrs[`xmlns:${prefix}`], uri);
  // The checker itself rejects what it should.
  const head = '<?xml version="1.0" encoding="UTF-8"?>\n';
  assert.throws(() => parseXml(head + '<rss><a></rss>'));
  assert.throws(() => parseXml(head + '<rss><a>Tom & Jerry</a></rss>'));
  assert.throws(() => parseXml(head + '<rss><dc:creator>x</dc:creator></rss>'));
  assert.throws(() => parseXml(head + '<rss>a\u0001b</rss>'), /forbidden character U\+0001/);
  assert.throws(() => parseXml(head + '<rss><![CDATA[a\u000Bb]]></rss>'), /forbidden character/);
  assert.throws(() => parseXml(head + '<rss>a ]]> b</rss>'), /raw "\]\]>"/);
  assert.throws(() => parseXml(head + '<rss></rss>stray text'), /outside the root/);
  assert.throws(() => parseXml(head + 'stray<rss></rss>'), /outside the root/);
  assert.throws(() => parseXml(head + '<rss></rss><rss></rss>'), /one root/);
  assert.doesNotThrow(() => parseXml(head + '<rss>tab\there\r\nnewline</rss>'));
  assert.doesNotThrow(() => parseXml(head + '<rss xmlns:dc="urn:x"><dc:creator><![CDATA[a & <b>]]></dc:creator></rss>'));
});

// What the social-media automation reads: the full HTML in content:encoded, the featured image at the
// top of both description and content:encoded, the author, and nothing but absolute addresses.
test('every item has dc:creator, content:encoded with its image on top, and an enclosure', async () => {
  const res = await site.request('/feed/');
  const list = feedItems(res.body);
  assert.equal(list.length, 10);
  for (const item of list) {
    const link = one(item, 'link').text;
    const slug = new URL(link).pathname.split('/')[2];
    const front = readFileSync(at(`src/content/blog/${slug}.md`), 'utf8').split(/^---$/m)[1];
    assert.equal(one(item, 'dc:creator').text, authorName(front.match(/^author: "(.+)"$/m)?.[1]), link);
    const content = one(item, 'content:encoded').text;
    assert.ok(content.length > 400, `${link}: content:encoded has the post's full text`);
    assert.match(content, /<p>/, link);
    const image = front.match(/^image: "(.+)"$/m)?.[1];
    if (image) {
      const src = `https://opensheetmusicdisplay.org${image}`;
      assert.ok(content.startsWith(`<img src="${src}"`), `${link}: content:encoded starts with the featured image`);
      assert.ok(one(item, 'description').text.startsWith(`<img src="${src}"`), `${link}: so does description`);
      const enclosure = one(item, 'enclosure');
      assert.equal(enclosure.attrs.url, src);
      assert.match(enclosure.attrs.type, /^image\/(png|jpeg|gif|webp|svg\+xml)$/);
      assert.equal(Number(enclosure.attrs.length), statSync(at(`public${image}`)).size, `${link}: enclosure length is the file's size`);
    } else assert.equal(kids(item, 'enclosure').length, 0);
  }
});

test('the feed holds absolute addresses only', async () => {
  const res = await site.request('/feed/');
  for (const item of feedItems(res.body)) {
    const link = one(item, 'link').text;
    for (const part of ['description', 'content:encoded']) {
      const found = addresses(one(item, part).text);
      assert.ok(found.length > 0);
      for (const a of found) assert.match(a, /^(https?:\/\/|mailto:)/, `${link} ${part}: "${a}" is not absolute`);
    }
  }
  assert.doesNotMatch(res.body, /\s(href|src)="(?!https?:|mailto:)/, 'no relative href or src anywhere, CDATA or not');
});

// A post's code sample may show `src="…"` or `href="…"` as plain text: only the attributes of real
// elements are made absolute.
test('absolutize: attributes of real elements only, never the text of a code sample', async () => {
  const { absolutize } = await import('../src/pages/feed/_absolutize.ts');
  const base = 'https://opensheetmusicdisplay.org/blog/a-post/';
  const html =
    '<p><a href="/docs/">docs</a> <a href="next/" title="href=&quot;/no&quot;">x</a> <a href="#top">t</a> <a href="mailto:a@b.c">m</a></p>\n' +
    '<img src="/media/a.png" srcset="/media/a-300.png 300w, /media/a.png 1x" alt=\'src="/x.png"\'>\n' +
    '<pre class="astro-code"><code><span class="line"><span style="color:#fff">&lt;img src="/media/sample.png" srcset="/a.png 1x"&gt;</span></span>\n' +
    '<span class="line">&lt;a href="/docs/"&gt;a&lt;/a&gt; and href=\'/b/\' and poster="/p.png"</span></code></pre>\n' +
    '<p>Plain text: src="/media/plain.png"</p>';
  const out = absolutize(html, base);
  // Real elements: absolute.
  assert.match(out, /<a href="https:\/\/opensheetmusicdisplay\.org\/docs\/">/);
  assert.match(out, /<a href="https:\/\/opensheetmusicdisplay\.org\/blog\/a-post\/next\/" title="href=&quot;\/no&quot;">/);
  assert.match(out, /<a href="https:\/\/opensheetmusicdisplay\.org\/blog\/a-post\/#top">/);
  assert.match(out, /<a href="mailto:a@b\.c">/);
  assert.match(out, /<img src="https:\/\/opensheetmusicdisplay\.org\/media\/a\.png" srcset="https:\/\/opensheetmusicdisplay\.org\/media\/a-300\.png 300w, https:\/\/opensheetmusicdisplay\.org\/media\/a\.png 1x" alt='src="\/x\.png"'>/);
  // Text: untouched, character for character.
  for (const text of ['&lt;img src="/media/sample.png" srcset="/a.png 1x"&gt;', '&lt;a href="/docs/"&gt;a&lt;/a&gt; and href=\'/b/\' and poster="/p.png"', 'Plain text: src="/media/plain.png"'])
    assert.ok(out.includes(text), `changed: ${text}`);
});

test('esc and cdata strip the characters XML forbids and keep tab, newline and carriage return', async () => {
  const { esc, cdata } = await import('../src/pages/feed/_xml.ts');
  assert.equal(esc('a\u0000b\u0001c\u000Bd\u001Fe￾f￿g'), 'abcdefg');
  assert.equal(esc('a\tb\nc\rd & <e> "f"'), 'a\tb\nc\rd &amp; &lt;e&gt; &quot;f&quot;');
  assert.equal(cdata('x\u0002y]]>z'), '<![CDATA[xy]]]]><![CDATA[>z]]>');
  const head = '<?xml version="1.0" encoding="UTF-8"?>\n';
  assert.doesNotThrow(() => parseXml(`${head}<rss><a t="${esc('q\u0001"')}">${esc('a\u0003&')}</a><b>${cdata('c\u000C]]>d')}</b></rss>`));
});

// A translated post links its language's feed, /<lang>/feed/ (the kit's build check wants every post
// page in a feed it links). That feed lists the language's translations only, each under its own
// address, with its own address as guid: no WordPress guid, no English address, nothing a zap knows.
const SITE = 'https://opensheetmusicdisplay.org';
const decode = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');

/** The built translations by language, newest English post first: { de: [{ slug, title, date }], ... }. */
function translationsByLanguage() {
  const out = {};
  for (const lang of otherLanguages) {
    const dir = at(`src/content/blog/${lang}`);
    if (!existsSync(dir)) continue;
    const list = readdirSync(dir)
      .filter((f) => f.endsWith('.md'))
      .map((f) => {
        const slug = f.replace(/\.md$/, '');
        const english = frontMatter(readFileSync(at(`src/content/blog/${slug}.md`), 'utf8')).data;
        return { slug, title: frontMatter(readFileSync(`${dir}/${f}`, 'utf8')).data.title, date: new Date(english.date), draft: english.draft === true };
      })
      .filter((t) => !t.draft)
      .sort((a, b) => b.date - a.date);
    if (list.length) out[lang] = list;
  }
  return out;
}

test("a language with a translated post has a feed of its own: its translations only, each under its own address", async () => {
  const byLanguage = translationsByLanguage();
  assert.ok(Object.keys(byLanguage).length > 0, 'no translated post to check');
  for (const [lang, posts] of Object.entries(byLanguage)) {
    const where = `/${lang}/feed/`;
    const res = await site.request(where);
    assert.equal(res.status, 200, where);
    assert.match(res.headers['content-type'], /^application\/rss\+xml/, where);
    const channel = one(parseXml(res.body), 'channel');
    assert.equal(one(channel, 'atom:link').attrs.href, `${SITE}${where}`, `${where}: self link`);
    assert.equal(one(channel, 'link').text, `${SITE}/${lang}/`, `${where}: the language's home page`);
    assert.equal(one(channel, 'language').text, localeInfo[lang].htmlLang, `${where}: language`);
    const list = kids(channel, 'item');
    const want = posts.slice(0, 10);
    assert.deepEqual(list.map((i) => one(i, 'link').text), want.map((p) => `${SITE}/${lang}/blog/${p.slug}/`), `${where}: the language's translations, newest first`);
    assert.deepEqual(list.map((i) => decode(one(i, 'title').text)), want.map((p) => p.title), `${where}: the translated headlines`);
    for (const item of list) {
      const link = one(item, 'link').text;
      const guid = one(item, 'guid');
      assert.equal(guid.attrs.isPermaLink, 'true', `${link}: its address is its guid`);
      assert.equal(guid.text, link, `${link}: guid`);
      assert.equal((await site.request(new URL(link).pathname)).status, 200, `${link}: the page exists`);
      for (const part of ['description', 'content:encoded']) {
        for (const a of addresses(one(item, part).text)) assert.match(a, /^(https?:\/\/|mailto:)/, `${link} ${part}: "${a}" is not absolute`);
      }
    }
    assert.doesNotMatch(res.body, /\?p=\d+/, `${where}: a WordPress guid`);
    assert.doesNotMatch(res.body, /<link>https:\/\/opensheetmusicdisplay\.org\/blog\//, `${where}: an English post as an item`);
  }
});

test('/<lang>/feed goes to /<lang>/feed/, and a feed never moves to another language', async () => {
  const [lang] = Object.keys(translationsByLanguage());
  const res = await site.request(`/${lang}/feed`);
  assert.equal(res.status, 301);
  assert.equal(res.headers.location, `/${lang}/feed/`);
  // The language redirect never sees a feed: /feed/ stays the English feed for every reader.
  const other = lang === 'de' ? 'fr' : 'de';
  for (const headers of [{ cookie: `lang=${lang}` }, { 'accept-language': `${lang},en;q=0.5` }]) {
    const english = await site.request('/feed/', { headers });
    assert.equal(english.status, 200, JSON.stringify(headers));
    assert.match(english.body, /<atom:link href="https:\/\/opensheetmusicdisplay\.org\/feed\/" rel="self"/);
  }
  const back = await site.request(`/${lang}/feed/`, { headers: { cookie: `lang=${other}` } });
  assert.equal(back.status, 200, `/${lang}/feed/ with a ${other} cookie`);
});

// xmllint (libxml2) as a second opinion, where the machine has it; CI's image does.
test('xmllint accepts the built feeds', { skip: spawnSync('xmllint', ['--version']).error ? 'xmllint is not installed' : false }, () => {
  const feeds = ['dist/feed/index.xml', ...otherLanguages.map((l) => `dist/${l}/feed/index.xml`).filter((f) => existsSync(at(f)))];
  const r = spawnSync('xmllint', ['--noout', ...feeds.map(at)], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
});
