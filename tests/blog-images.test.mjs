// The blog's featured images (src/pages/blog/_images.ts, src/components/BlogFeaturedImage.astro):
// - in the posts' front matter: every `image` is a file in public/media/ and has an `imageAlt`; an
//   animated GIF has its still frame `<name>-still.jpg` next to it (nothing on the site moves on
//   its own, WCAG 2.2.2); the schema refuses a post with `image` and no `imageAlt` (content sync in
//   a copy of the site in .test-builds/, as tests/showcase-cards.test.mjs does it);
// - on /blog/: one picture per post that has one, none for a post without, each decorative
//   (alt=""), with width and height, lazy, not inside a link, and made smaller by the build (WebP
//   copies, never the original files);
// - on each post: the picture after the heading block (at the side from 1024 px, above the text
//   with `imageAbove`) with width, height and imageAlt as its text alternative,
//   the one eager image of the page; left out only where the body starts with its own copy;
// - every image address in the blog's HTML is on this site, and every copy it names is in the build.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync } from 'node:fs';
import path from 'node:path';
import { assertFreshBuild, at } from './helpers/worker.mjs';

const SITE = 'https://opensheetmusicdisplay.org';
/** Posts whose body starts with their own copy of the featured image: no second one on top. */
const BODY_STARTS_WITH_IT = ['render-music-ml-wp-plugin'];

const unquote = (v) => (v ?? '').trim().replace(/^"(.*)"$/, '$1').replace(/\\"/g, '"');
const posts = readdirSync(at('src/content/blog'))
  .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
  .map((f) => {
    const text = readFileSync(at(`src/content/blog/${f}`), 'utf8');
    const front = text.split(/^---$/m)[1];
    const field = (name) => front.match(new RegExp(`^${name}:(.*)$`, 'm'))?.[1];
    return {
      slug: f.replace(/\.md$/, ''),
      image: field('image') && unquote(field('image')),
      imageAlt: field('imageAlt') && unquote(field('imageAlt')),
      draft: /^draft: true$/m.test(front),
      imageAbove: /^imageAbove: true$/m.test(front),
    };
  })
  .filter((p) => !p.draft);

/** Frames in a GIF, by walking its blocks (header, colour table, extensions, images). */
function gifFrames(file) {
  const b = readFileSync(file);
  let i = 13;
  if (b[10] & 0x80) i += 3 * 2 ** ((b[10] & 7) + 1);
  const skipSubBlocks = () => {
    while (b[i] !== 0) i += b[i] + 1;
    i++;
  };
  let frames = 0;
  while (i < b.length) {
    const block = b[i];
    if (block === 0x3b) break;
    if (block === 0x21) {
      i += 2;
      skipSubBlocks();
    } else if (block === 0x2c) {
      frames++;
      const packed = b[i + 9];
      i += 10;
      if (packed & 0x80) i += 3 * 2 ** ((packed & 7) + 1);
      i++; // LZW minimum code size
      skipSubBlocks();
    } else throw new Error(`${file}: unexpected GIF block 0x${block.toString(16)} at ${i}`);
  }
  return frames;
}

const html = (p) => readFileSync(at(`dist/${p}`), 'utf8');
const mainOf = (page) => page.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? '';
const imgs = (part) => [...part.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
const hasEmptyAlt = (tag) => /\salt(=""|(?=[\s>]))/.test(tag);
const unescape = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
/** Every address a tag loads an image from: src, srcset candidates, poster. */
const addresses = (tag) => [
  ...['src', 'poster'].map((a) => attr(tag, a)).filter(Boolean),
  ...(attr(tag, 'srcset') ?? '').split(',').map((c) => c.trim().split(/\s+/)[0]).filter(Boolean),
];
const localFile = (address) => decodeURIComponent(address.replace(SITE, '').split(/[?#]/)[0]);

test('front matter: every featured image is a file, has an imageAlt, and an animated GIF has its still', () => {
  const withImage = posts.filter((p) => p.image);
  assert.ok(withImage.length >= 30, `only ${withImage.length} posts with an image`);
  for (const { slug, image, imageAlt } of withImage) {
    assert.match(image, /^\/media\//, `${slug}: image is a path under /media/`);
    assert.ok(existsSync(at(`public${image}`)), `${slug}: ${image} is not in public/`);
    assert.ok(imageAlt && imageAlt.trim().length >= 5, `${slug}: imageAlt is missing or empty`);
    assert.doesNotMatch(imageAlt, /[–—]/, `${slug}: no em or en dash in imageAlt`);
    if (/\.gif$/i.test(image) && gifFrames(at(`public${image}`)) > 1) {
      const still = image.replace(/\.gif$/i, '-still.jpg');
      assert.ok(existsSync(at(`public${still}`)), `${slug}: ${image} is animated; ${still} is missing`);
    }
  }
});

test('the GIF reader counts frames', () => {
  assert.equal(gifFrames(at('public/media/20240204221525/plugin-gif-1.gif')), 22);
  assert.ok(gifFrames(at('public/media/2021/07/BackupRead.gif')) > 1);
});

test('/blog/: one decorative, lazy, smaller picture per post that has one, never inside a link', () => {
  assertFreshBuild();
  const main = mainOf(html('blog/index.html'));
  const entries = [...main.matchAll(/<(article|li)\b[^>]*>([\s\S]*?)<\/\1>/g)].map((m) => m[2]);
  for (const { slug, image } of posts) {
    const entry = entries.filter((e) => e.includes(`href="/blog/${slug}/"`));
    assert.equal(entry.length, 1, `/blog/ lists ${slug} once`);
    const pictures = imgs(entry[0]);
    assert.equal(pictures.length, image ? 1 : 0, `${slug}: ${image ? 'one picture' : 'no <img>'}`);
    assert.equal(entry[0].match(/data-blog-placeholder/g)?.length ?? 0, image ? 0 : 1, `${slug}: ${image ? 'no placeholder' : 'exactly one placeholder'}`);
    assert.equal([...entry[0].matchAll(/<a\b/g)].length, 1, `${slug}: one link per entry`);
  }
  const all = imgs(main);
  assert.equal(all.length, posts.filter((p) => p.image).length, 'pictures on /blog/');
  for (const tag of all) {
    assert.ok(hasEmptyAlt(tag), `decorative (alt=""): ${tag}`);
    assert.match(attr(tag, 'width') ?? '', /^\d+$/, `width: ${tag}`);
    assert.match(attr(tag, 'height') ?? '', /^\d+$/, `height: ${tag}`);
    assert.equal(attr(tag, 'loading'), 'lazy', `lazy: ${tag}`);
    assert.equal(attr(tag, 'decoding'), 'async', `async: ${tag}`);
    for (const address of addresses(tag)) assert.match(address, /_[\w-]+\.webp$/, `a smaller copy, not the original: ${address}`);
  }
  assert.doesNotMatch(main, /<a\b[^>]*>(?:(?!<\/a>)[\s\S])*<img\b/, 'no picture inside a link');
});

test('/blog/: the placeholder of a post without a picture is decorative, has no link and sits only on the index', () => {
  assertFreshBuild();
  const main = mainOf(html('blog/index.html'));
  const boxes = [...main.matchAll(/<div\b[^>]*data-blog-placeholder[^>]*>([\s\S]*?<\/svg>)\s*<\/div>/g)];
  assert.equal(boxes.length, posts.filter((p) => !p.image).length, 'one placeholder per post without a picture');
  for (const [box, inner] of boxes) {
    assert.match(box, /\baria-hidden="true"/, 'hidden from assistive technology');
    assert.doesNotMatch(inner, /<(a|img|button|input)\b|tabindex|<title/i, 'no link, no image, nothing focusable or named');
    assert.doesNotMatch(box, /\b(href|src|srcset|url\()\s*=?\s*["']?(https?:)?\/\//, 'nothing loads from another host');
  }
  for (const page of ['index.html', 'showcase/index.html', ...posts.map((p) => `blog/${p.slug}/index.html`)]) {
    if (existsSync(at(`dist/${page}`))) assert.doesNotMatch(html(page), /data-blog-placeholder/, `${page}: no placeholder`);
  }
});

test('every post with an image shows it on its page: width, height, imageAlt, eager; the rest lazy', () => {
  assertFreshBuild();
  const leftOut = [];
  for (const { slug, image, imageAlt, imageAbove } of posts) {
    const main = mainOf(html(`blog/${slug}/index.html`));
    const tags = imgs(main);
    const top = tags.filter((t) => /\bpost-featured\b/.test(t));
    if (!image) {
      assert.equal(top.length, 0, `${slug}: no image, no picture on top`);
      continue;
    }
    if (top.length === 0) {
      leftOut.push(slug);
      // The body's own copy comes first, right after the heading block.
      const afterHeader = main.slice(main.indexOf('</header>'));
      assert.ok(imgs(afterHeader).length > 0, `${slug}: the body shows the picture`);
      continue;
    }
    assert.equal(top.length, 1, `${slug}: one picture on top`);
    const tag = top[0];
    assert.match(attr(tag, 'width') ?? '', /^\d+$/, `${slug}: width`);
    assert.match(attr(tag, 'height') ?? '', /^\d+$/, `${slug}: height`);
    assert.equal(unescape(attr(tag, 'alt') ?? ''), imageAlt, `${slug}: imageAlt is the text alternative`);
    assert.equal(attr(tag, 'loading'), 'eager', `${slug}: the top picture loads first`);
    assert.equal(/\blg:float-right\b/.test(tag), !imageAbove, `${slug}: ${imageAbove ? 'above the text (imageAbove)' : 'at the side from 1024 px'}`);
    assert.ok(main.indexOf(tag) > main.indexOf('</header>') && main.indexOf(tag) < main.indexOf('post-body'), `${slug}: between the heading block and the text`);
    for (const address of addresses(tag)) assert.match(address, /_[\w-]+\.webp$/, `${slug}: a WebP copy: ${address}`);
    for (const other of tags.filter((t) => t !== tag)) assert.notEqual(attr(other, 'loading'), 'eager', `${slug}: only the top picture is eager: ${other}`);
  }
  assert.deepEqual(leftOut.sort(), BODY_STARTS_WITH_IT, 'posts whose top picture is left out because the body starts with it');
});

test('no image address in the blog points off this site, and every one is in the build', () => {
  assertFreshBuild();
  const pages = ['blog/index.html', ...posts.map((p) => `blog/${p.slug}/index.html`)];
  for (const page of pages) {
    const body = html(page).slice(html(page).indexOf('</head>'));
    const tags = [...body.matchAll(/<(img|source|video)\b[^>]*>/g)].map((m) => m[0]);
    for (const address of tags.flatMap(addresses)) {
      assert.ok(address.startsWith('/') && !address.startsWith('//') || address.startsWith(`${SITE}/`), `${page}: ${address} is not on this site`);
      assert.ok(existsSync(at(`dist${localFile(address)}`)), `${page}: ${address} is not in the build`);
    }
  }
});

// The schema, in a copy of the site (src and the config copied, the rest linked; see
// tests/showcase-no-image.test.mjs for why it sits in .test-builds/).
let dir;
before(() => {
  mkdirSync(at('.test-builds'), { recursive: true });
  dir = mkdtempSync(path.join(at('.test-builds'), 'blog-'));
  for (const name of readdirSync(at('.'))) {
    if (['src', 'dist', 'node_modules', '.astro', '.git', '.wrangler', '.test-builds', 'astro.config.mjs'].includes(name)) continue;
    symlinkSync(at(name), path.join(dir, name));
  }
  cpSync(at('src'), path.join(dir, 'src'), { recursive: true });
  cpSync(at('astro.config.mjs'), path.join(dir, 'astro.config.mjs'));
});
after(() => dir && rmSync(dir, { recursive: true, force: true }));

test('the schema refuses a post with image and no imageAlt, with a message that says what to fix', { timeout: 5 * 60_000 }, () => {
  const name = 'zz-fixture-image-no-alt';
  cpSync(at(`tests/fixtures/blog/${name}.md`), path.join(dir, 'src/content/blog', `${name}.md`));
  const run = spawnSync(process.execPath, [at('node_modules/astro/bin/astro.mjs'), 'sync'], {
    cwd: dir,
    encoding: 'utf8',
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
    timeout: 4 * 60_000,
  });
  const out = run.stdout + run.stderr;
  assert.notEqual(run.status, 0, `content sync fails:\n${out.slice(-2000)}`);
  assert.match(out, /A post with an image needs imageAlt/, 'the message says what to fix');
  assert.match(out, new RegExp(name), 'and names the post');
});
