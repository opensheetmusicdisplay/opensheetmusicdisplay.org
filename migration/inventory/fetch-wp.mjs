// Reads what the old WordPress site publishes about itself, read-only, into a scratch folder:
//   node migration/inventory/fetch-wp.mjs <outDir>
// pages.json, posts.json, media.json, categories.json, tags.json, users.json and
// page-content/<id>.json from https://opensheetmusicdisplay.org/wp-json/wp/v2/. A plain client name as user agent and a pause
// between requests; nothing is written to the site. The REST API answers 500 for /show/ (id 3304)
// when its content is asked for, so that page's content is missing and listed in `failed.json`.
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const out = process.argv[2];
if (!out) throw new Error('usage: fetch-wp.mjs <outDir>');
mkdirSync(path.join(out, 'page-content'), { recursive: true });
const BASE = 'https://opensheetmusicdisplay.org/wp-json/wp/v2/';
const UA = 'osmd-url-inventory';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function get(url) {
  await sleep(1500);
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  return { status: res.status, totalPages: Number(res.headers.get('x-wp-totalpages') || 1), body: res.ok ? await res.json() : null };
}

async function all(name, fields, perPage = 20) {
  const items = [];
  for (let page = 1; ; page++) {
    const res = await get(`${BASE}${name}?per_page=${perPage}&page=${page}&_fields=${fields}`);
    if (res.status !== 200) throw new Error(`${name} page ${page}: ${res.status}`);
    items.push(...res.body);
    if (page >= res.totalPages) return items;
  }
}

const save = (file, data) => writeFileSync(path.join(out, file), JSON.stringify(data, null, 1));
const failed = [];

const pages = await all('pages', 'id,slug,link,date,modified,title,parent');
save('pages.json', pages);
for (const page of pages) {
  const res = await get(`${BASE}pages/${page.id}?_fields=id,link,content`);
  if (res.status === 200) save(`page-content/${page.id}.json`, res.body);
  else failed.push({ page: page.link, id: page.id, status: res.status });
}
save('posts.json', await all('posts', 'id,slug,link,date,modified,title,content,status,categories,tags,author'));
save('media.json', await all('media', 'id,slug,link,guid,source_url,date,mime_type,post,media_details', 50));
save('categories.json', await all('categories', 'id,slug,link,count,parent', 100));
save('tags.json', await all('tags', 'id,slug,link,count', 100));
save('users.json', await all('users', 'id,slug,link', 100));
save('failed.json', failed);
console.log(`pages ${pages.length}, failed ${failed.length}`);
