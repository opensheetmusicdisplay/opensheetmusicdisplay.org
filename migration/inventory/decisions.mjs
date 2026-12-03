// What the new site does with each old address. One place; the inventories, the generator of
// public/_redirects and the checks all read it. `why` says where a target comes from: the 2026-11-01
// URL inventory's "Action" column, the new site's page for the same content, or a decision made
// here (marked DECIDED, to be confirmed by the maintainers).

export const SITE = 'https://opensheetmusicdisplay.org';

/**
 * Pages and posts that get one 301. Each source is also written without its trailing slash
 * (the asset layer does not match the two forms for a redirect-only address).
 */
export const PAGE_REDIRECTS = [
  // Showcase: one collection, one URL pattern (existing rules, the URL inventory).
  ['/showcases/', '/showcase/', 'URL inventory'],
  // Pianu is offline and left the showcase: its old addresses and
  // the entry page it had on this site go to the showcase index.
  ['/showcase-pianu-com/', '/showcase/', 'project decision (2026-12-02): Pianu is offline and no longer in the showcase'],
  ['/pianu/', '/showcase/', 'project decision (2026-12-02): Pianu is offline and no longer in the showcase; the live site 301s it (Redirection plugin)'],
  ['/showcase/pianu/', '/showcase/', 'project decision (2026-12-02): the entry page of Pianu, removed with the entry'],
  ['/showcase-moonpiano/', '/showcase/moonpiano/', 'URL inventory'],
  ['/teach-yourself-piano-with-moonpiano/', '/showcase/moonpiano/', 'old rule of the template'],
  ['/showcase-piano-gym/', '/showcase/piano-gym/', 'URL inventory'],
  ['/submit-your-showcase/', '/showcase/submit/', 'URL inventory'],
  // The new site's page for the same content.
  ['/contact/', '/custom-development/#contact', 'new page: the contact form (the public README links /contact/)'],
  ['/team/', '/about/#team', 'new page'],
  ['/licenses/', '/about/#licenses', 'new page'],
  ['/newsletter/', '/community/#newsletter', 'new page'],
  ['/about-open-sheet-music-display/', '/about/', 'new page'],
  ['/faqs/', '/docs/faq/', 'new page'],
  ['/demos/public-typescript-demo/', 'https://opensheetmusicdisplay.github.io/demo/', 'new page'],
  // The library page became the home page; the docs took the downloads page.
  ['/typescript-library/', '/', 'URL inventory'],
  ['/downloads/', '/docs/', 'URL inventory'],
  ['/screencasts/', '/sponsor/', 'URL inventory (open: where the screencasts live)'],
  ['/show/', '/compare/', 'URL inventory'],
  ['/news-feed/', '/blog/', 'URL inventory'],
  ['/qr-code-test/', '/', 'URL inventory'],
  ['/members/', '/', 'URL inventory'],
  ['/message-received/', '/', 'URL inventory'],
  ['/orders/', '/', 'URL inventory'],
  // OSMD for WordPress moved to its own site.
  ['/wp-plugin/', 'https://osmd-wp.com/', 'URL inventory'],
  ['/wp-plugin/pricing/', 'https://osmd-wp.com/pricing/', 'URL inventory'],
  ['/wp-plugin/ideas-feedback/', 'https://osmd-wp.com/help/', 'project decision (2026-11-28): osmd-wp.com has no feedback page; its help page ends with the support address. The live site redirects there since that day'],
  ['/demos/wordpress-demo/', 'https://osmd-wp.com/', 'URL inventory'],
  ['/demos/wordpress-premium-demo/', 'https://osmd-wp.com/pricing/', 'project decision (2026-11-28): the premium demo site starts from the pricing page ("Try premium in a demo site"); the old page links there since that day'],
  // The two NFT posts are dropped.
  ['/blog/10-ideas-for-nfts-in-classical-music/', '/blog/', 'the two NFT posts are dropped'],
  ['/blog/nfts-are-boring-nfts-are-revolutionary/', '/blog/', 'the two NFT posts are dropped'],
  // Old demo addresses and tools (the URL inventory "Other URLs").
  ['/demo/', '/demos/', 'the URL inventory (404 on the live site today)'],
  ['/ot-demo/', '/demos/', 'the URL inventory (404 on the live site today)'],
  ['/viewer/', 'https://musicxml.tools/viewer/', 'the URL inventory (404 on the live site today)'],
  // Decided here (each of them shows in Search Console).
  ['/terms-of-service/', '/privacy-policy/', 'DECIDED: the URL inventory says "decide"; the site has no terms page, and the privacy policy covers the sponsor sign-up and contact data'],
  ['/github-sponsor-sign-up/github-sponsor-sign-up-thank-you/', '/github-sponsor-sign-up/sent/', 'project decision: the new sign-up\'s thank-you page'],
  ['/public-ts-demo/', 'https://opensheetmusicdisplay.github.io/demo/', 'project decision: the old demos page linked it at the root; the live site 301s it to /demos/public-ts-demo/'],
  ['/sponsors-ts-demo/', '/demos/sponsors-ts-demo/', 'project decision: the old demos page linked it at the root; the live site 301s it to /demos/sponsors-ts-demo/'],
  ['/html-demo/', '/demos/', 'DECIDED: seen in Search Console, 404 today'],
  ['/musicxml-editor/', '/demos/', 'DECIDED: seen in Search Console (www host), 404 today; there is no editor to point to'],
  ['/classdoc/', 'https://opensheetmusicdisplay.github.io/classdoc/', 'DECIDED: the API reference stays on GitHub Pages (site map); 404 today, linked from the generated class docs of that site'],
  // The rules of the old site's redirect plugin (checked 2026-11-24). Each goes straight to where the
  // content lives now, not to the plugin's own target: those are old WordPress addresses, most of them
  // 404 or redirected again (a chain). osmd-wp.com has a pricing page and one home page whose top
  // holds the demo (free and premium); it has no feedback page, so that rule goes to its help page,
  // which ends with the support address.
  // The premium demo addresses go to the pricing page: the premium demo site starts from there.
  ['/pricing/', 'https://osmd-wp.com/pricing/', "rule of the old site's redirect plugin"],
  ['/wordpress-premium-plugin/', 'https://osmd-wp.com/pricing/', "rule of the old site's redirect plugin"],
  ['/pricing-wordpress-premium-plugin/', 'https://osmd-wp.com/pricing/', "rule of the old site's redirect plugin"],
  ['/wordpress-demo/', 'https://osmd-wp.com/', "rule of the old site's redirect plugin"],
  ['/wordpress-premium-demo/', 'https://osmd-wp.com/pricing/', "rule of the old site's redirect plugin"],
  ['/ideas-feedback/', 'https://osmd-wp.com/help/', "rule of the old site's redirect plugin"],
  ['/about-osmd/', '/about/', "rule of the old site's redirect plugin"],
  ['/jimmys-audio-player/', '/showcase/', "rule of the old site's redirect plugin"],
  ['/your-showcase/', '/showcase/submit/', "rule of the old site's redirect plugin"],
  ['/submit-your-showcase-2/', '/showcase/submit/', "rule of the old site's redirect plugin"],
  ['/osmd-blog/', '/blog/', "rule of the old site's redirect plugin"],
  ['/github-sponsor-sign-up-thank-you/', '/github-sponsor-sign-up/sent/', "rule of the old site's redirect plugin"],
  ['/demos/public-ts-demo/', 'https://opensheetmusicdisplay.github.io/demo/', "rule of the old site's redirect plugin"],
  ['/blog/music-xml-transposition-plugin-3/', '/blog/music-xml-transposition-plugin/', "rule of the old site's redirect plugin"],
  ['/blog/support-osmd-on-github-sponsors-now/', '/blog/osmd-on-github-sponsors-now/', "rule of the old site's redirect plugin"],
  ['/blog/blog-osmd-version-1-4-5/', '/blog/osmd-version-1-4-5/', "rule of the old site's redirect plugin"],
  ['/blog/performance-mode-wp-premium-feature-highlight/', '/blog/performance-mode-wp-premium/', "rule of the old site's redirect plugin"],
  ['/blog/open-sheet-music-display/', '/blog/release-1-8-0/', "rule of the old site's redirect plugin"],
  ['/blog/jianpu-mode-now-in-early-access-for-sponsors-numbered-musical-notation/', '/blog/jianpu-mode/', "rule of the old site's redirect plugin"],
  ['/blog/jianpu-osmd-2-2-0/', '/blog/jianpu-osmd-2-2-1/', "rule of the old site's redirect plugin"],
  // Addresses the old site's visitors asked for and got a 404 (its redirect plugin's 404 log), where the new site has the content.
  ['/showcase/community-audio-player/', '/showcase/', 'DECIDED: a showcase entry that no longer exists (404 on the old site)'],
  ['/demo-2/', '/demos/', 'DECIDED: the same as /demo/ (404 on the old site)'],
  ['/assets/osmd_logo.svg', '/favicon.svg', 'DECIDED: a logo file that is requested (404 on the old site); the logo mark is the favicon, as for the upload logos'],
];

/**
 * Addresses that keep their path because the new site builds them there. Each is written
 * once without the trailing slash as a 301 to the slash form, so the visitor gets a 301 and not
 * the asset layer's 307. Posts are added from the WordPress list.
 */
export const KEEP = {
  '/': 'home',
  '/about/': 'about page (new site)',
  '/blog/': 'blog index (wp-export)',
  '/feed/': 'feed (wp-export)',
  '/music-xml-audio-player/': 'audio player page (wp-export)',
  '/privacy-policy-kotlin-test-app/': 'Kotlin test app privacy page, a link to the policy iubenda hosts (wp-export)',
  '/privacy-policy/': 'legal',
  '/showcase/': 'showcase index (new site; Search Console saw it once)',
  '/github-sponsor-sign-up/': 'sponsor sign-up (sponsor)',
  '/demos/': 'demos index (demos-pages)',
  '/demos/jianpu-demo/': 'demo page (demos-pages)',
  '/demos/sponsors-ts-demo/': 'demo page (demos-pages)',
};

/** The three hosted demo builds: not redirected, served as files at these exact addresses (demo-builds). */
export const DEMO_BUILDS = ['/wp-content/uploads/sites/2/ts-gh-sponsors-demo/', '/wp-content/uploads/sites/2/ts-jianpu-demo/', '/wp-content/uploads/sites/2/osmd-braille-demo/'];

/**
 * Logos that the npm README, the React wrapper's README and the generated class docs still load
 * from the old upload folders (the export's media manifest does not hold them; the first answers
 * 500 and the second 404 on the live site today). Both go to the new site's logo mark: the live
 * site's favicon is this logo (OSMD_logo_box.svg). DECIDED here.
 */
export const LOGO_REDIRECTS = [
  ['/wp-content/uploads/sites/2/2021/02/OSMD_logo_box.svg', '/favicon.svg', 'the OSMD box logo: the live favicon is this file'],
  ['/wp-content/uploads/2016/05/OSMD_3_icon_only.svg', '/favicon.svg', 'the OSMD icon: npm README and class docs load it; 500 on the live site today'],
];

/**
 * The old upload paths under /wp-content/uploads/sites/2/ of files the export keeps under /media/ but
 * whose manifest key is the same file at /wp-content/uploads/<year>/<month>/ (the multisite folder
 * is the spelling people still request). One 301 each, to the file the manifest already maps.
 */
export const UPLOAD_ALIASES = [
  ['/wp-content/uploads/sites/2/2021/02/transpose-after.png', '/media/2021/02/transpose-after.png'],
  ['/wp-content/uploads/sites/2/2021/01/osmd_process.svg', '/media/20240204221558/osmd_process.svg'],
  ['/wp-content/uploads/sites/2/2019/08/OSMD-SmartMockUp.jpeg', '/media/2019/08/OSMD-SmartMockUp.jpeg'],
  ['/wp-content/uploads/sites/2/2021/07/WholeNoteExample-1.musicxml', '/media/2021/07/WholeNoteExample-1.musicxml'],
  ['/wp-content/uploads/sites/2/2021/07/LineExample.musicxml', '/media/2021/07/LineExample.musicxml'],
  ['/wp-content/uploads/sites/2/2021/07/BackupRead.gif', '/media/2021/07/BackupRead.gif'],
  ['/wp-content/uploads/sites/2/2021/07/VoiceStaffExample.musicxml', '/media/2021/07/VoiceStaffExample.musicxml'],
].map(([from, to]) => [from, to, 'DECIDED: the file is kept under /media/; this is the old multisite spelling of its address']);

/** Posts that are dropped: they go to /blog/ (listed in PAGE_REDIRECTS). */
export const DROPPED_POSTS = ['/blog/10-ideas-for-nfts-in-classical-music/', '/blog/nfts-are-boring-nfts-are-revolutionary/'];

/**
 * Uploads that are dropped on purpose: files we may not show. The old addresses of such a file (the
 * original, its sized copies, the multisite spelling, the attachment page) answer the site's own 404,
 * never a redirect to a file that is gone. `stem` is the file name without extension, size suffix
 * (-300x158) and WordPress's edit suffix (-e1617790344134); one entry covers every copy of the file.
 */
export const DROPPED_MEDIA = [
  { stem: 'joey', why: 'DECIDED: not ours to use, removed 2026-12-02 (a still from a TV series, the featured image of the audio-player post); the file is gone, so its old addresses answer the site\'s own 404' },
];
const mediaStem = (name) => name.toLowerCase().replace(/\.[a-z0-9]+$/, '').replace(/-scaled$/, '').replace(/-\d+x\d+$/, '').replace(/-e\d+$/, '').replace(/-\d+x\d+$/, '');
/** The DROPPED_MEDIA entry that a path or file name belongs to, or undefined. */
export const droppedMedia = (pathOrName) => DROPPED_MEDIA.find((d) => d.stem === mediaStem(String(pathOrName).split('/').pop()));
export const droppedMediaDecision = (d) => ({ action: 'gone', status: 404, why: d.why });

/** Technical addresses of a WordPress site, and what the new site does with each. */
export const FEEDS = [
  ['/feed/atom/', 'Atom feed'],
  ['/feed/rss/', 'RSS feed'],
  ['/feed/rss2/', 'RSS 2 feed'],
  ['/feed/rdf/', 'RDF feed'],
  ['/blog/feed/', 'the blog feed'],
  ['/comments/feed/', 'the comments feed (comments are not kept)'],
];
export const SITEMAPS = ['/sitemap_index.xml', '/sitemap.xml', '/wp-sitemap.xml', '/post-sitemap.xml', '/page-sitemap.xml', '/category-sitemap.xml', '/post_tag-sitemap.xml', '/author-sitemap.xml'];
export const SITEMAP_TARGET = '/sitemap-index.xml';
/**
 * Found by the 404 watch of the launch day (2026-12-03), not in the URL inventory: one 301 each, in both
 * slash forms (build-redirects.mjs).
 */
export const WATCH_REDIRECTS = [
  ['/cookie-policy/', '/privacy-policy/', 'DECIDED (404 watch, day 0): the old cookie page; the privacy policy says which cookies the site sets'],
  // The old permalink of the first post, with a misspelled slug and .html: the one dated address the date rules do not cover.
  ['/2016/09/19/hello-world-openmusicdisplay-musicxml.html', '/blog/hello-world-opensheetmusicdisplay-musicxml/', 'DECIDED (404 watch, day 0): the old permalink with the misspelled slug and .html'],
];
/**
 * Prefixes whose whole subtree goes one place (404 watch, day 0). Dynamic rules, written last:
 * [from with a splat, to, why].
 */
export const WATCH_DYNAMIC = [
  ['/classdoc/*', 'https://opensheetmusicdisplay.github.io/classdoc/:splat', 'DECIDED (404 watch, day 0): the API reference stays on GitHub Pages, path for path (the class pages exist there under the same names)'],
  ['/page/*', '/blog/', 'DECIDED (404 watch, day 0): WordPress search and archive pagination (/page/5/) goes to the blog index; /blog/page/* has its own rule'],
];

/** Archive prefixes of the old blog: all go to the blog index (the URL inventory "Other URLs"). */
export const ARCHIVE_PREFIXES = ['/blog/category/', '/blog/tag/', '/blog/author/', '/blog/page/'];
export const ARCHIVE_YEARS = Array.from({ length: 11 }, (_, i) => 2016 + i);

/**
 * Files a WordPress site or Google's funding manifest convention serves and that must keep
 * answering 200. The files themselves live in public/.
 */
export const STATIC_FILES = [
  ['/funding.json', 'funding manifest: the OSMD README links it and /.well-known/funding-manifest-urls points at it'],
  ['/.well-known/funding-manifest-urls', 'funding manifest discovery file'],
  ['/robots.txt', 'robots.txt (built by the SEO integration)'],
  ['/llms.txt', 'llms.txt (built by the SEO integration)'],
  ['/sitemap-index.xml', 'the new sitemap index'],
];

/**
 * The attachment page of an uploaded file (/blog/<post>/<file>/): pictures, but also MusicXML and mxl
 * files and videos. WordPress redirected it to the file. Where the site has the file (a post uses it,
 * it is in KEEP_ALSO of scripts/wp-export/export.mjs, or public/media/ holds a copy of the same name
 * or stem, see kept-media.mjs) the Worker does the same, from legacy-ids.json: one 301 to the /media/
 * file. Where it has none, the page is GONE and answers the site's own 404: DECIDED here. Why: an
 * attachment page is a WordPress artifact (a page with nothing but one file), and the file itself is
 * in no post, no page, no repository README and no outside link we found, so the export does not keep
 * it; a 301 to a file that does not exist would be a broken redirect, and a 410 would tell a crawler
 * the site once had something worth removing. A plain 404 says the same and costs no rule. The
 * pages this covers have no Search Console impressions worth a redirect; if one of the files is wanted
 * after all, add it to KEEP_ALSO and run the export, and its page redirects again.
 */
export const UNUSED_IMAGE_PAGE = { action: 'gone', status: 404, why: "DECIDED: the attachment page of a file no post, page or outside link uses (a picture, a MusicXML file or a video); the site does not keep the file, so the page answers its 404" };
export const attachmentPageDecision = (fileIsKept, bucketAddress = '') =>
  droppedMedia(bucketAddress) ? droppedMediaDecision(droppedMedia(bucketAddress)) : fileIsKept ? { action: 'media', why: "the file's new address under /media/, from kept-media.mjs (Worker)" } : UNUSED_IMAGE_PAGE;

/** Where each old redirect source goes, for the inventories: address -> decision. */
export function pageDecisionMap() {
  return new Map(PAGE_REDIRECTS.map(([from, to, why]) => [from, { action: 'redirect', to, why }]));
}

/** Addresses that appear in notes but never existed on the live site (404 today): nothing to keep. */
export const NOT_IN_USE = {
  '/braille-demo': 'a short link that was planned, never created: 404 on the live site',
  '/braille-demo/': 'a short link that was planned, never created: 404 on the live site',
};

/** Decision for an address of the urls inventory (pages, posts and other WordPress addresses). */
export function decisionFor(p, kind) {
  const redirect = pageDecisionMap().get(p);
  if (redirect) return redirect;
  if (KEEP[p]) return { action: 'keep', why: KEEP[p] };
  if (kind === 'post') return { action: 'keep', why: 'post: same address (wp-export)' };
  if (NOT_IN_USE[p]) return { action: 'none', why: NOT_IN_USE[p] };
  // Archives of the old blog (Search Console knows ~100 of them): all to the blog index.
  if (ARCHIVE_PREFIXES.some((prefix) => p.startsWith(prefix))) return { action: 'redirect', to: '/blog/', why: 'the URL inventory: category, tag, author and page-number archives go to /blog/' };
  // A known address without its trailing slash (Search Console lists /blog/jianpu-osmd-2-2-1).
  if (!p.endsWith('/') && (KEEP[p + '/'] || p.startsWith('/blog/'))) return { action: 'redirect', to: p + '/', why: 'the address without its trailing slash: one 301 to the slash form' };
  return { action: 'undecided' };
}

export const SPECIAL = { dropped: DROPPED_POSTS };
