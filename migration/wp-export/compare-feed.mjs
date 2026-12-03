#!/usr/bin/env node
// Compares the new feed (dist/feed/index.xml after `npm run build`) with the live WordPress feed, item by
// item: guid, link, pubDate and title. Reads https://opensheetmusicdisplay.org/feed/ (GET, plain user agent).
//   node migration/wp-export/compare-feed.mjs [path-to-live-feed.xml]
import { readFile } from 'node:fs/promises';
import { parseHTML } from '../../scripts/wp-export/node_modules/linkedom/esm/index.js';

const here = new URL('../../', import.meta.url);
const newXml = await readFile(new URL('dist/feed/index.xml', here), 'utf8');
const liveXml = process.argv[2]
  ? await readFile(process.argv[2], 'utf8')
  : await (await fetch('https://opensheetmusicdisplay.org/feed/', { headers: { 'User-Agent': 'osmd-relaunch-export/1.0' } })).text();

const dec = (s) => parseHTML(`<p>${s}</p>`).document.querySelector('p').textContent;
const items = (xml) =>
  [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, b]) => {
    const t = (tag) => (b.match(new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)</${tag}>`))?.[1] ?? '').replace(/<!\[CDATA\[|\]\]>/g, '').trim();
    return {
      title: dec(t('title')),
      link: t('link'),
      guid: t('guid'),
      guidKind: b.match(/<guid isPermaLink="(\w+)"/)?.[1],
      ts: Date.parse(t('pubDate')),
    };
  });
const live = items(liveXml);
const mine = items(newXml);
let bad = 0;
console.log('| # | guid | link | date | title |\n|---|---|---|---|---|');
live.forEach((l, i) => {
  const m = mine[i] ?? {};
  const ok = {
    guid: l.guid === m.guid && l.guidKind === m.guidKind,
    link: l.link === m.link,
    date: l.ts === m.ts,
    title: l.title === m.title,
  };
  bad += Object.values(ok).filter((v) => !v).length;
  const mark = (v) => (v ? 'same' : 'DIFFERENT');
  console.log(`| ${i + 1} | ${mark(ok.guid)} ${l.guid} | ${mark(ok.link)} | ${mark(ok.date)} ${new Date(l.ts).toISOString()} | ${mark(ok.title)} |`);
});
console.log(`\nlive items: ${live.length}, new items: ${mine.length}, differences: ${bad}`);
process.exit(bad || live.length !== mine.length ? 1 : 0);
