# opensheetmusicdisplay.org

The website of **OpenSheetMusicDisplay (OSMD)**, the open-source MusicXML renderer: the home
page with a live score, the docs (guides, the developer FAQ, code samples that CI runs against
npm's OSMD), the comparison with other libraries, the showcase, the sponsor page, the demos and
the blog. English at the root; every page but the blog, the legal pages and the AI demo also in
nine more languages, and a blog post where someone translated it (src/i18n/README.md, "Blog posts").

Astro, static, served by a Cloudflare Worker, built on
[`@phonicscore/astro-kit`](https://github.com/phonicscore/astro-kit) 1.21 (`#semver:^1.21.0`).
It replaced the WordPress site at the same addresses. **Status: live** on
opensheetmusicdisplay.org: `prelaunch` is off in `src/site.config.ts`, so only the pages that ask
for it carry `noindex` (the missing-page answer, the forms' thank-you pages, the newsletter's
confirmed page); `tests/launch.test.mjs` pins that.

## Run it

```bash
npm ci
npm run dev
```

`npm run build` writes `dist/`; `npx wrangler dev` serves it the way Cloudflare does (redirects,
headers, the Worker's routes); without `--infer-origin-from-routes=false` it hands the Worker
every request as `http://opensheetmusicdisplay.org/…` (the route in `wrangler.jsonc`), which the
tests and checks switch off too. Node: the version in `.nvmrc` (22), which CI runs; `engines` asks
for 22.22 or newer (Astro's floor; the tests need 22.18 for reading `.ts` files). A newer Node
can resolve different package versions than CI does. `.env.example` lists the build variables
for a local `.env` (see [Deploy](#deploy-cloudflare-workers)). For the two forms to render
locally, build with Cloudflare's published Turnstile test key:
`PUBLIC_TURNSTILE_SITE_KEY=1x00000000000000000000AA npm run build`. For the newsletter under
`wrangler dev`, `.dev.vars` needs `TARVENT_ACCOUNT_ID`, `TARVENT_AUDIENCE_ID` and `TARVENT_API_KEY`
(they are not in `wrangler.jsonc`). The local D1 is keyed by the binding's name `DB`, so a local
database made while `wrangler.jsonc` still had a `database_id` is no longer seen (local test data
only: apply the schemas again with `npx wrangler d1 execute DB --local --file=…`).

## The folders

| Folder | What is in it |
|---|---|
| `src/pages/` | the routes: one `.astro` file per page or page family, `[locale]/` for the translated pages |
| `src/components/` | the frame (header, footer), the live score, the comparison table, code blocks; `pages/` holds the translated pages, `demos/` the demo pages: the hosted builds running in the page (`InPageDemo.astro`, `in-page-demo.ts`) |
| `src/content/` | Markdown: `blog/` (the posts), `docs/` (the guides), `pages/en/` (FAQ, imprint, privacy policy, the showcase submit page and two older pages), `showcase/` (one file per project); schemas in `src/content.config.ts` |
| `src/i18n/` | the languages: `locales.ts`, one folder of strings per language, the translators' rules |
| `src/data/` | numbers read at build time (GitHub, npm, GitHub Sponsors) and the comparison's cells |
| `src/vendor/osmd-extended/` | the sponsors' build that plays the live score (minified, with its own README) |
| `src/styles/`, `src/assets/`, `src/layouts/` | design tokens, fonts for the share cards, showcase images, the page shell |
| `public/` | files served as they are: `_redirects`, `_headers`, `media/` (the posts' images), `scores/`, `soundfonts/`, the demo builds under `wp-content/` |
| `worker/` | the Cloudflare Worker: route table, one module per route, D1 schemas |
| `samples/` | every code block of `/docs/` as a file that runs (own `package.json`) |
| `tests/` | `npm test`, one file per subject, and the Worker helper in `tests/helpers/` |
| `scripts/` | the whole-site checks, the samples runner, the URL check, the share cards' look and fonts, `wp-export/` (the WordPress export) |
| `migration/` | the old site's addresses and what happens to each, the export's raw answers and reports, the demo builds' manifests |
| `benchmarks/` | the speed measurements behind the FAQ's table (own `package.json`) |

## Scripts, tests and checks

All checks but `check` and `samples` run on the build, so `npm run build` first; `npm test`
stops with a message when `dist/` is older than `src/`, `public/`, `astro.config.mjs` or the
lockfile. The browser checks need Playwright's Chromium once: `npx playwright install
chromium-headless-shell` (what CI installs).

| Command | What it proves | Needs | Where |
|---|---|---|---|
| `npm run dev` | the site in Astro's dev server; no Worker, so no redirects, routes or language redirect | | local |
| `npm run build` | the site builds: it fails on a content entry that breaks its schema, a feed item without its old guid, a missing code sample; then draws the zh, ja and ko share cards again (`scripts/share-cards.mjs`) | for the forms, `PUBLIC_TURNSTILE_SITE_KEY` (locally the test key above) | CI |
| `npm run preview` | `dist/` in Astro's own server, without the Worker; `npx wrangler dev` serves it as Cloudflare does | a build | local |
| `npm run check` | `astro check`: TypeScript and Astro types, 0 errors | | CI |
| `npm test` | Node's test runner over `tests/*.test.mjs`, offline (table below) | a fresh build | CI |
| `npm run samples` | every code sample of `/docs/` runs against the installed OSMD package (below) | `npm ci --prefix samples` | CI |
| `npm run i18n:todo -- <lang>`, `i18n:stale`, `i18n:stamp -- <file>` | the files a language still lacks; the translations whose English changed since (exit 1); recording that a translation is up to date again (`src/i18n/README.md`) | | local (`npm test` fails on a stale file) |
| `npm run check:axe` | axe-core, WCAG 2.2 AA, every page in light and dark at 1280, 375 and 1440 px (the header's inline menu shows from 1440 px), the language menu closed and open: 0 violations; the demo pages with their score drawn, and once more in the states a visitor reaches by acting (settings open, the playback panel on each tab, annotations mode), counted on their own. Prints axe's undecided ("incomplete") nodes per rule without failing. CI runs the reduced set below for the other nine languages; `-- --all` audits every page | a build with the Turnstile test key, so the forms are audited | CI |
| `npm run check:layout` | no horizontal scroll on any page at 320, 375, 768, 1024, 1280 and 1440 px, and on the demo pages in the same acted states at 320, 375, 414, 768 and 1280 px; a failure names the elements past the edge. CI runs the reduced set below for the other nine languages; `-- --all` checks every page | the same build | CI |
| `npm run check:score` | the scores on the home page and the three demo pages (the builds' own dark mode) against their ground, light and dark: 4.5:1 for text, 3:1 for notes and lines (axe can't measure inside the SVG) | a build | CI |
| `npm run check:frames` | the keyboard check of the three demos that run in their pages: no iframe, "Open full screen" carries the query string, Tab order through the controls with visible focus and no trap, no positive tabindex, a button and a select by keyboard, settings sections open with Enter, the arrow keys move the cursor only from the score, the playback panel opens and closes by keyboard, invisible embedded controls take no focus; Chromium and WebKit | a build; WebKit (`npx playwright install webkit`); CI runs `-- --engines=chromium` | CI (Chromium) |
| `npm run check:webkit` | the header, language menu and theme toggle in Playwright's WebKit, by mouse at 1280 px (the menu's second row) and 1440 px (the inline menu) and by `tap()` on an iPhone; the live score loads no sound before the first Play | a build; WebKit | local |
| `npm run check:urls` | every address of the old site that anyone still uses answers 200, or one 301 to a page that answers 200, or 410 (below) | a build | CI |
| `npm run check:demos` | the three hosted demo builds can still do everything the old site's demos could (below); `-- --pages` runs the same rows against the demos in their pages | a build and the network | local |
| `npm run redirects:build` | writes `public/_redirects` and `worker/routes/legacy-ids.json` from the URL inventories (below) | | by hand |
| `npm run team:avatars` | fetches the team's GitHub profile pictures again into `src/assets/team/` (committed, served from this site by `/about/`, never loaded from GitHub); `-- <login>` for one person | the network | by hand |
| `npm run sponsors:snapshot` | refreshes `src/data/sponsors-snapshot.json`, the sponsor count and wall the build uses without a token | `gh` signed in as an organization owner with the `read:org` and `read:user` scopes | by hand |

The tests, one file per subject, each starting the real Worker in workerd (wrangler's
`unstable_startWorker`, `wrangler.jsonc` as it is) where it needs one:

| Test | What |
|---|---|
| `language` | the redirect to the visitor's language |
| `redirects` | every `public/_redirects` rule answers exactly one 301 to its target, the file is what the generator writes, Cloudflare's limits hold |
| `legacy` | old WordPress addresses `_redirects` can't match: `?p=` and `?page_id=` short links, query archives and feeds, the 410s |
| `headers` | `public/_headers`: security headers, long caching for `/_astro/`, noindex on workers.dev only |
| `launch` | the launched state: every sitemap address is a page without `noindex` and with its canonical on opensheetmusicdisplay.org; the missing-page answers, thank-you pages and confirmed pages keep `noindex` and stay out of the sitemap; `robots.txt` allows crawling and names the sitemap |
| `contact` | `POST /api/contact`: local D1, Turnstile and Postmark mocked, the fail-closed answers, the optional fields, the mail when Postmark fails, the hourly cron's cleanup of stored leads |
| `sponsor-signup` | `POST /api/sponsor-signup`: the same mocks, the table of `worker/sponsor-signups.sql`, every answer, the hourly cron's cleanup of stored sign-ups |
| `sponsors` | the sponsor wall and count: GitHub's answer or the snapshot, never a private sponsor, the token only to api.github.com |
| `ai-accompaniment` | the AI accompaniment demo: HTTPS, login and its guard, daily limits, size and origin rules, whole generations against mock services (no test reaches a paid service) |
| `feed` | `/feed/`: address, content type, and every item's guid as WordPress wrote it; no translation in it; each language's `/<lang>/feed/` with its translations only |
| `demo-builds` | the three hosted demo builds come out of the Worker byte for byte as their manifests say |
| `demo-samples` | `/demos/<page>/samples/*` answers with the build's own samples, byte for byte, and nothing outside its samples folder |
| `check-urls` | the URL checker's own rules, on made-up answers |
| `stats`, `compare` | the numbers read at build time fall back cleanly when GitHub or npm fail |
| `fetch-api` | the build's `GITHUB_TOKEN` goes to api.github.com only and is never printed |
| `language-routes` | the translated pages in every language that has them: alternates, sitemap, links that stay in the language or go to English where the language lacks the page, the language's missing-page answer, the English-only pages |
| `i18n-translations` | every translation file against its English: not stale, code, links and headings as in English, `{variables}`, no em or en dash, title and description lengths, never a name we keep off this site (below the table), no audio-to-sheet-music claim (`src/i18n/README.md`) |
| `i18n-numbers` | prices only through `{price_<tier>}`, and every sentence with a count in plural forms |
| `attachment-pages` | an old upload's attachment page goes to the file in one 301, or answers 404 when the site has no such file |
| `internal-links` | every internal link of every built page (`href` starting with `/`, or `https://opensheetmusicdisplay.org/…`) is in the build or answered by the Worker: a route, or a redirect that lands on a page |
| `site-server` | the page list the whole-site checks audit, the page behind the login included |
| `share-cards` | every share card's characters are in its fonts (read from each font's cmap); the zh, ja and ko cards in `dist/og/` are the ones their own fonts draw |
| `blog-head` | `/blog/` and every post link the feed in the head (a translated post its language's feed); posts carry `og:type` article, their published and modified time and author, and the BlogPosting JSON-LD |
| `authors` | the name map in `src/data/authors.ts` (six names, the fallback to the user name) and that every post's `author` is in it or on the "not yet named" list |
| `trusted-names` | the names under the "Trusted by" tiles on the home page in all ten languages: musicxml.tools breaks before its dot and PracticeBird before its second capital, each through a `<wbr>`, no name breaks anywhere else, and each tile's name is its link's name |
| `home-trusted` | the home page's "Trusted by" row and "Our own projects" in all ten languages (every showcase entry with a logo, the extras, A to Z, each an app icon whose name shows on hover and focus, both headings, no name we keep off this site), and the three showcase cards `src/data/home-projects.ts` names |
| `off-site-names` | the helper that reads the list of names we keep off this site and builds its patterns, on made-up names |
| `about-team` | the about page's team in every language it is built in: four people in a fixed order, each card linking its GitHub profile with the picture from this site's own files, and no claim that OSMD turns audio into notes |
| `blog-images` | the posts' featured images: every `image` is in `public/media/` with its `imageAlt` (a GIF with its still frame), decorative and lazy on `/blog/`, after the heading on the post, every copy in the build |
| `custom-development` | the four case studies on `/custom-development/` in every language: the client names, the labels and each client's logo from this site |
| `newsletter` | `POST /api/newsletter` against a Tarvent mock, the hourly cron's two log lines, the rate limit, the confirmed page in every language, the footer's form ([Newsletter](#newsletter)) |
| `showcase-cards` | the showcase cards (the logo, or the greyed-out OSMD mark) and entry pages (the screenshot with its text alternative), entries without a screenshot, the schema's refusal of an `image` without `imageAlt` |
| `sponsor-video` | the sponsor screencast against a mock GitHub: the switch, failing closed, sign-in, the signed cookie, the post's box in each state, sign-out, HTTPS and the rate limit ([The sponsor screencast](#the-sponsor-screencast)) |
| `um` | `/um/`, Usermaven through this site, against mocks: the visitor's IP address goes along, cookies never do, only the script's three paths and only for our workspace |
| `visibility` | what search engines, AI assistants and the analytics see: the sitemap and `llms.txt` leave out the thank-you pages, `/wp-content/` and the AI demo; a production build loads Usermaven through `/um/` only and nothing from another host in the head, waits for the visitor's first real input before it counts (since 2026-12-25; numbers from before are higher and don't compare), and counts the thank-you pages at once |

**Names we keep off this site.** There is a list of names that must never appear on this site. It
is not in this repository. `i18n-translations` and `home-trusted` read it from the environment
variable `OFF_SITE_NAMES` or, when that is unset, empty or holds no item, from the git-ignored file
`.off-site-names` at the repository's root. Both are read the same way: commas and line breaks
separate items, `#` starts a comment to the end of its line. An item is a name, or a domain whose
first label is the name (`tests/helpers/off-site-names.mjs`). Without the list those two tests are
skipped, with a note on how to supply it, and everything else runs; with
`OFF_SITE_NAMES_REQUIRED=true` they fail instead. CI has the list as the repository secret
`OFF_SITE_NAMES` and gives it to one step only, which runs those two test files after `npm test`
(where they skip). A failure message never prints the matched text: it gives the file, the
language, the key or line, and the item's number in the list.

**What CI checks in the other languages.** English (and every page outside a language folder)
gets the full axe and layout matrix. A page in de, es, pt, fr, it, pl, zh, ja or ko gets it when
it is the first page by address of every second template, alternating by language (template i of
`src/i18n/pages.mjs` in language j of the nine when i + j is even), so each template is fully
checked in four or five of the nine languages and each language on about half of its templates.
The home page and the missing-page answer are checked in every language, and where a language's
demo template is a sample, its page is the sponsors demo. Every other page of those languages gets
the layout check at 320 and 375 px with the language menu closed, and no axe. So CI skips axe, and
the layout at 768 to 1440 px and with the menu open, on the other half of each language's templates
(each of them is fully checked in four or five other languages), and the demo pages' acted states
outside English. `npm run check:axe -- --all` and `npm run check:layout -- --all` (or
`CHECK_ALL=1`) run everything: do that locally before a release and after changing a template, CI
does not. Measured on 2026-12-02 on a local build of 453 pages (the translations as AI drafts): the
CI set is 170 pages on the full set (84 English and 86 samples) and 283 at the
narrow widths, axe 2,076 audits (2,040 and 36 demo states) and layout 2,651 runs (2,040, 566 narrow
and 45 demo states). At CI's rates (0.486 s per audit, 0.358 s per layout run) that is about 17
minutes for axe and 16 for layout. The `test` job has 30 minutes: its tests read every page. CI's
runs of 2026-12-02 and 2026-12-03, at 453 pages on the CI set, took (minutes:seconds) 17:30 and
17:51 for `test`, 17:50 and 19:08 for `layout` and 16:47 and 21:06 for `axe`: the same page set
varied by four minutes between runs, and in the slower one the axe step alone ran 20:02. So CI
gives axe and layout a deadline of 35 minutes (`CHECK_DEADLINE_MIN` in the workflow) and a job
limit of 40.

Both checks take a page filter: `CHECK_ONLY=/pl/ npm run check:layout` (or `--only=/de/,/fr/`, several prefixes separated by commas) checks only the pages whose address starts with a prefix. Samples and narrow-only pages are decided on the whole page list first, so a filtered run does on its pages exactly what CI does on them; the first and the last line of the output say that a filter is on, and a filter that matches no page exits with 2.

The whole-site checks (`scripts/check-site.mjs`, `scripts/check-webkit.mjs`) serve `dist/`
through the Worker themselves (`scripts/site-server.mjs`); give them an address to check a
deployed site instead (`node scripts/check-site.mjs axe https://…`). They block requests to
other hosts. Both also fail when they skipped work: a page that doesn't answer 200 (the
missing-page address 404), a JavaScript error on a page, a language menu that doesn't open, the wrong header menu for the width (the inline menu from 1440 px, the second row below it), or
fewer audits or runs than the page list makes. Pages behind a login (`/demos/ai-accompaniment/`,
only while the AI demo is switched on) are audited with a test login; their test file covers them.
A click that times out in these two checks (the language menu, a demo state) is tried once more
after the page has settled, a demo state on a freshly opened page; a second failure is a named
problem and the run goes on, failing at the end with the list. Retries are counted in the output
("slow clicks that worked on the second try"). `CHECK_THROTTLE=4 npm run check:axe` slows every page's
CPU four times (Chromium's CPU throttling) to look like a slow runner; `CHECK_TRACE=1` prints
every menu click that took over 2 s. Both are off by default. Each run prints a progress line when a scheme and width is done, and when the demo states start and end. A page that is stuck for 2 minutes is given up on and checked once more in a fresh browser context; the output names it with the step it was stuck at ("pages that got stuck"), and a page stuck twice fails the run. A run ends with a report, never silently: after 4 minutes without a page opening or closing, or after `CHECK_DEADLINE_MIN` minutes in all (22 by default; CI sets 35, under its 40-minute job limit), it prints the progress so far, the pages in flight and the problems recorded, and fails. The score demos on the other pages are scrolled into view one by one and waited for (20 s per page at most).

CI (`.github/workflows/ci.yml`) runs on every push to `main` and every pull request, in four jobs (a fifth, `deploy`, follows them on `main`: [Deploy](#deploy-cloudflare-workers)):
`build` (`npm ci`, `check`, `build`), then on that build `test` (`npm test`, the feed through
`xmllint`, `check:urls`, the samples), `axe` (`check:axe`, `check:score`) and `layout`
(`check:layout`, `check:frames` in Chromium). All four run every time. It needs one secret, `OFF_SITE_NAMES` (the names we keep off this site, above), and only the step after `npm test` that runs the two guard tests can read it: a run that gets secrets fails there without it, and a pull request from a fork, which gets none, skips those two tests. npm and
Chromium's headless shell are cached, and a newer push to a pull request cancels the older run.
WebKit stays out of CI because it needs system packages from apt on every run.

### Code samples

Every code block on `/docs/` (and the install command and the seven lines on the home page) is a
file in `samples/`, listed in `samples/samples.json` with what its run proves, and shown with
`<CodeSample sample="getting-started/score.js" />` (`src/components/CodeSample.astro`); in a
guide's Markdown it is the line `<osmd-sample name="…"></osmd-sample>`. `samples/` has its own
`package.json`, so the site's install stays lean:

```bash
npm ci --prefix samples                                   # once
npm install --prefix samples --no-save opensheetmusicdisplay@latest   # as CI does
npm run samples                                           # all of them
npm run samples -- react                                  # those whose name contains "react"
```

Browser samples run in jsdom, each in its own process, scores served from `samples/fixtures/`
and `public/scores/`: no network. A sample marked `needs` (an OSMD version) has to fail until
that version is installed and pass from then on, and the docs label it with the version.

### A test file for a new Worker route

Each route keeps its tests in its own file, `tests/<route>.test.mjs`, on the shared helper
`tests/helpers/worker.mjs`. It starts the Worker with test secrets and bindings, answers the
Worker's outgoing requests with mocks (Postmark and Turnstile's siteverify built in, other hosts
from the test), and gives a local D1 when asked:

```js
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { startTestWorker } from './helpers/worker.mjs';

let site;
before(async () => {
  site = await startTestWorker({
    secrets: { SOME_API_KEY: 'test-value' }, // test values only, never a real secret
    outbound: { 'api.example.com': async (request) => Response.json({ ok: true }) },
    d1: true, // the kit's schema.sql; or a list of schema files
  });
});
after(() => site.dispose());

test('my route answers', async () => {
  const res = await site.request('/my-route/', { method: 'POST', data: 'a=1' });
  assert.equal(res.status, 303);
  assert.equal(site.calls.byHost['api.example.com'].length, 1);
});
```

`site.request` sends through curl (`--path-as-is`) and returns status, lowercased headers and
body; `site.d1(sql)` reads the local D1; `site.calls` holds what went to Postmark, Turnstile and each
mocked host, `site.calls.other` anything unmocked (answered 599), and `site.logs` every line
written to stdout or stderr while the Worker runs (its own logs among them). A case that needs other
secrets starts a Worker of its own with them (`withSecrets` in `tests/contact.test.mjs`): a running
Worker restarted with other secrets could still answer with the old ones.

## Benchmarks (the FAQ's speed table)

`benchmarks/` measures how long public OSMD from npm takes to read (`load()`) and render
(`render()`) the test scores in `benchmarks/scores.json`, in the installed Google Chrome (or
`--chrome <path>`). It has its own `package.json`; the scores are downloaded from the OSMD
repository at the tag in `scores.json` and checked against their SHA-256.

```bash
cd benchmarks && npm ci
node run.mjs                                         # OSMD 3.0.0: 5 fresh headless sessions, 2 warm-up and 10 measured rounds each
node run.mjs --osmd 2.3.1                            # another version listed in package.json ("osmd-<version>")
node run.mjs --headed --sessions 3                   # with a visible window, to compare with headless
node run.mjs --sessions 1 --warmup 1 --rounds 2      # a quick look; also --only <score id>, --out <file>
node run.mjs --summary results/<file>.json --html    # the rows of the FAQ's table, from a saved run
```

Each run writes one JSON file to `benchmarks/results/` with every timing, the machine, Chrome's
version and the load average at the start of each session. The FAQ's table sits between the
`speed-table:start` and `speed-table:end` comments in `src/content/pages/en/faq.md`: paste the
`--html` rows there and update the sentence above them (date, versions, machine). Close other heavy
programs while measuring.

## Adding content

**A blog post.** Copy `src/content/blog/_release-post-template.md` to
`src/content/blog/<slug>.md` and follow `_release-post-guide.md` next to it. The file name is the
address (`/blog/<slug>/`), `guid` is set once and never changed, `seoTitle` is at most 41
characters, and `draft: true` keeps it out of the build until the pull request that publishes it.
`/blog/`, `/feed/` and the home page's "Recent updates" pick it up.

**A docs page.** A Markdown file `src/content/docs/<id>.md` with `title`, `navTitle` (its name in
the guides' navigation), `seoTitle`, `description`, `group` (`start`, `frameworks` or `guides`)
and `order` (within the group). It builds at `/docs/<id>/` (`getting-started` is `/docs/` itself,
and `faq` is taken by the FAQ page). Every code block is a file in `samples/`, listed in
`samples/samples.json` with what its run proves, and placed in the Markdown as
`<osmd-sample name="<folder>/<file>"></osmd-sample>`; `npm run samples` runs it.
`{osmd.latest}` in the Markdown becomes npm's version of OSMD at build time.

**A showcase entry.** Projects add themselves by pull request: `CONTRIBUTING.md` has the steps
and `src/content/showcase/_template.md` the fields. Two images go to `src/assets/showcase/`: the
screenshot with OSMD's sheet music (at least 1000 px wide), shown on the entry's own page, and the
logo, which is the picture on the entry's card on `/showcase/` and the home page (a card without
a logo shows the greyed-out OSMD mark in its place). The schema in `src/content.config.ts` is the checklist the build enforces.

**A translation.** Strings live in `src/i18n/<lang>/<page>.ts`, typed against the English
(`src/i18n/en/`) with `satisfies`; guides, the FAQ-type pages and showcase entries are Markdown in
`src/content/{docs,pages,showcase}/<lang>/` at the English file names. `src/i18n/README.md` has the
rules, the glossary and the stale guard; `npm run i18n:todo -- <lang>` lists what a language lacks.
A language has a page once the files `src/i18n/pages.mjs` names for it exist: no list to edit.
A new English page that should be translatable: its strings in `src/i18n/en/<page>.ts`, the page
a component that takes `locale` (as `src/components/pages/*.astro` do), its route under
`src/pages/[locale]/` built from `localeRoutes()`, and an entry in `stringsPages` in
`src/i18n/pages.mjs`. A new language is one more entry in `locales` and `localeInfo` in
`src/i18n/locales.ts`, in `languages` in `src/i18n/pages.mjs`, and a folder of strings.

## Where things are

### Pages

| Address | Source |
|---|---|
| `/`, `/<lang>/` | `src/pages/index.astro`, `src/pages/[locale]/index.astro`, both `src/components/Home.astro` |
| `/docs/`, `/docs/<guide>/` | `src/content/docs/*.md` through `src/pages/docs/_DocsPage.astro` |
| `/docs/faq/`, `/imprint/`, `/privacy-policy/`, `/showcase/submit/`, and two older pages kept as they were | `src/content/pages/en/*.md` (each sets its `permalink`) through `src/pages/[...slug].astro` |
| `/demos/` | `src/pages/demos/index.astro` |
| `/demos/sponsors-ts-demo/`, `/demos/jianpu-demo/`, `/demos/braille/` | `src/pages/demos/<name>/`, on `src/components/demos/` (the page, the build running in the page with our controls, the URL parameters each build reads); their samples come through `worker/routes/demo-samples.ts` |
| `/demos/ai-accompaniment/` | `src/pages/demos/[aiDemo]/` (built only while the AI demo is switched on, see [the switch](#the-ai-accompaniment-demo-switch)), its script and MP3 encoder in `public/demos/ai-accompaniment/`, behind the Worker's login |
| `/blog/`, `/blog/<slug>/` | `src/content/blog/*.md` through `src/pages/blog/` (`_posts.ts`: order, addresses, dates) |
| `/feed/` | built by `src/pages/feed/index.xml.ts`, answered by `worker/routes/feed.ts` |
| `/<lang>/blog/<slug>/`, `/<lang>/feed/` | a translated post (`src/content/blog/<lang>/<slug>.md`, rules in `src/i18n/README.md`) through `src/pages/[locale]/blog/[slug].astro`; its language's feed, built by `src/pages/[locale]/feed/index.xml.ts`, answered by `worker/routes/feed.ts` |
| `/compare/` | `src/pages/compare/index.astro`, data in `src/data/compare.ts` |
| `/showcase/`, `/showcase/<entry>/` | `src/components/pages/Showcase.astro`, `src/pages/showcase/[slug].astro`, entries in `src/content/showcase/*.md` |
| `/sponsor/` | `src/components/pages/Sponsor.astro`, tiers in `src/data/sponsor-tiers.ts`, the wall in `src/components/SponsorWall.astro` |
| `/sponsor/logos/<file>` | the wall's logos as files of this site, `src/pages/sponsor/logos/[file].ts` |
| `/github-sponsor-sign-up/` and `/sent/` | `src/pages/github-sponsor-sign-up/` |
| `/custom-development/` and `/sent/` | `src/components/pages/CustomDevelopment.astro` and `CustomDevelopmentSent.astro` |
| `/about/`, `/community/` | `src/components/pages/About.astro`, `Community.astro` |
| `/newsletter/confirmed/`, `/<lang>/newsletter/confirmed/` | `src/components/pages/NewsletterConfirmed.astro`, words in `src/i18n/<lang>/newsletter.ts`: where the newsletter's confirm link lands ([Newsletter](#newsletter)) |
| `/wp-content/uploads/sites/2/<build>/` | the three demo builds of the old site, mirrored byte for byte into `public/wp-content/` (below) |
| `/media/…` | images and files of the exported posts, `public/media/` |
| `/funding.json` | `public/funding.json` ([fundingjson.org](https://fundingjson.org/) v1.0.0); the OSMD repository points at this address |

Blog posts: `src/content/blog/_release-post-guide.md` says how to write one, with
`_release-post-template.md`. Files starting with `_` never build.

### Everything else

| What | Where |
|---|---|
| Name, links, support email, `prelaunch` (off since the launch; on, every page is `noindex`) | `src/site.config.ts` |
| Colors, fonts, buttons, cards, prose | `src/styles/global.css` |
| Content collections and their schemas (pages, docs, blog, showcase) | `src/content.config.ts` |
| Languages, path helpers, which pages a language has | `src/i18n/locales.ts`, `src/i18n/pages.mjs` (what each page needs) |
| Every page's strings, per language | `src/i18n/<lang>/<page>.ts`; Markdown translations in `src/content/{docs,pages,showcase}/<lang>/` |
| Translation bookkeeping (todo, stale, stamp) | `scripts/i18n.mjs` |
| Rules and glossary for translators | `src/i18n/README.md` |
| Header (sticky, language menu, light/dark toggle), footer | `src/components/Header.astro`, `Footer.astro`, with the kit's `StickyHeader`, `LanguageMenu` and `ThemeToggle` |
| Layout, light and dark before the first paint, analytics loader | `src/layouts/Layout.astro` |
| "Hire the maintainers" block at the bottom of docs and demo pages | `src/components/HireUs.astro` |
| Code blocks with a Copy button | `src/components/CodeSample.astro`, files in `samples/` |
| Home page numbers and OSMD's version (GitHub and npm, at build time) | `src/data/stats.ts` |
| Sponsor count, wall and public names (GitHub Sponsors at build time, else the snapshot) | `src/data/sponsors.ts`, `src/data/sponsors-snapshot.json`, `src/data/sponsors-refresh.mjs` |
| Authors' names on blog posts (front matter keeps the WordPress user name; the site shows the real name) | `src/data/authors.ts`: add one line to `authorNames` for a new author; `tests/authors.test.mjs` fails on a user name that is neither there nor on the "not yet named" list |
| Public sponsors left off the sponsor page (a sponsor who asks us to, as the privacy policy offers; still counted) | `src/data/sponsors-hidden.json`: add their GitHub login, then build again |
| The live score with the sponsors' player | `src/components/ScoreDemo.astro`, `src/vendor/osmd-extended/`, `public/soundfonts/`, `public/scores/` |
| Old addresses: static rules | `public/_redirects` (generated) |
| Old addresses: short links by id, query archives, 410s | `worker/routes/legacy.ts`, `worker/routes/legacy-ids.json` (generated) |
| Response headers (security, caching, noindex on workers.dev) | `public/_headers` |
| The Worker: route table, then language redirect, then the build | `worker/index.ts`, one module per route in `worker/routes/`, the `Env` type in `worker/env.ts` |
| Contact form route | `worker/routes/contact.ts` (its comment lists every answer) on the kit's contact Worker |
| Sponsor sign-up route | `worker/routes/sponsor-signup.ts`, its table in `worker/sponsor-signups.sql` |
| AI accompaniment route | `worker/routes/ai-accompaniment.ts`, `ai-providers.ts`, `ai-models.ts`, its tables in `worker/ai-schema.sql` |
| URL inventories, decisions, redirect generator | `migration/inventory/` (its README) |
| WordPress export | `scripts/wp-export/`, its output's raw answers and reports in `migration/wp-export/` |
| Demo builds' manifests and mirror | `migration/demo-builds/` |
| Tests and whole-site checks | `tests/`, `scripts/` |

### Worker routes

Every request that isn't a build file (`run_worker_first` in `wrangler.jsonc`) goes to the first
route that matches, else to the language redirect, else to the build:

| Route | Module | What |
|---|---|---|
| `POST /api/contact` | `contact.ts` | the custom development form: Turnstile, a per-IP limit, every lead in D1 for 30 days (its IP address for a day: the hourly cron, [Stored leads and sponsor sign-ups](#stored-leads-and-sponsor-sign-ups)), mail through Postmark (`worker/mail.ts`). Fails closed: 503 until both of its secrets are set |
| `POST /api/newsletter` | `newsletter.ts` | the footer's newsletter sign-up, the kit's: the address to Tarvent, whose double opt-in mails the confirm link; JSON answers; 503 without `TARVENT_API_KEY`. The same module gives the hourly cron ([Newsletter](#newsletter)) |
| `GET /feed/`, `GET /<lang>/feed/` | `feed.ts` | the RSS file built to `/feed/index.xml` (a language's: `/<lang>/feed/index.xml`, its translated posts), as `application/rss+xml` |
| `POST /api/sponsor-signup` | `sponsor-signup.ts` | the sponsor sign-up: the contact form's guards, every sign-up in D1 for 30 days (its IP address only for the rate limit's 10 minutes: [Stored leads and sponsor sign-ups](#stored-leads-and-sponsor-sign-ups)), mail through Postmark. Fails closed the same way |
| `/api/sponsor-video/*`, `GET /blog/screencast-codebase-overview-typescript/` | `sponsor-video.ts` | the sponsor screencast: GitHub sign-in, one sponsor check, a signed 24-hour cookie, the video put into the post ([The sponsor screencast](#the-sponsor-screencast)); while `SPONSOR_VIDEO` isn't `on` it steps aside (`next`: every one of these addresses answers as without the route); 503 without its settings |
| `/demos/ai-accompaniment/*` | `ai-accompaniment.ts` | the AI accompaniment demo and its API, behind HTTP Basic, daily limits in D1; the site's 404 while `AI_DEMO` isn't `on`, 503 without its login secrets |
| `/um/*` | `um.ts` | Usermaven's script and events through this site, the kit's proxy (`createAnalyticsProxy`): three paths only, only for the workspace key `USERMAVEN_KEY`, `ANALYTICS_LIMIT` per visitor address, no cookie either way |
| `/demos/<page>/samples/*` | `demo-samples.ts` | GET and HEAD: the sample scores of the demos that run in their pages, read from their build's folder (the build's script fetches `samples/` next to the page) |
| old WordPress addresses | `legacy.ts` | `?p=`, `?page_id=`, query feeds and archives (301), and a plain 410 for `.php`, `/wp-admin/`, `/wp-json/` and the like |

The three demo builds under `/wp-content/uploads/sites/2/` bypass the Worker: they are files, and
no language redirect may move them.

## The old site's addresses

`migration/inventory/` records every address of the WordPress site that anyone still uses (pages,
posts, uploads, links from repositories and npm, feeds, short links) and what the new site does
with it. `decisions.mjs` holds the decisions. Media removed on purpose is in its `DROPPED_MEDIA`:
every old address of such a file (the original, its sized copies, the multisite spelling, its
attachment page) answers the site's own 404, never a redirect. From the decisions and the
inventories

```bash
npm run redirects:build                                   # writes public/_redirects and worker/routes/legacy-ids.json
node migration/inventory/build-redirects.mjs --check      # fails when either file is out of date (npm test runs it)
npm run build && npm run check:urls                       # every inventoried address through the local Worker
npm run check:urls -- --online                            # also the targets on other hosts
```

`check:urls` fails on a wrong target, a chain, or inventories that disagree with `decisions.mjs`;
it excuses only a page listed in `migration/inventory/waits-for.json` that isn't built yet. How to
rebuild the inventories is in `migration/inventory/README.md`.

## The WordPress export

`scripts/wp-export/` has its own `package.json`. It reads the public REST API (GET only, with a
pause between requests), writes the posts to `src/content/blog/`, the kept pages to
`src/content/pages/en/`, the files they use to `public/media/`, and its manifest and reports to
`migration/wp-export/`:

```bash
cd scripts/wp-export && npm ci
node export.mjs              # read WordPress, convert, download media
node export.mjs --offline    # convert again from migration/wp-export/raw/
node export.mjs --offline --no-media   # skip downloads too (leaves the media reports short: don't commit migration/wp-export/ after it)
node export.mjs --drafts     # also unpublished posts, to the git-ignored migration/wp-export/drafts/
```

A post whose front matter says `handEdited: true` is never overwritten. `--drafts` needs a
WordPress login in your own shell (`WP_USER`, `WP_APP_PASSWORD`); the script never prints or
writes them. `node migration/wp-export/compare-feed.mjs` compares the built feed with the live one
item by item.

## The demo builds

The sponsors, Jianpu and Music Braille demos are the old site's builds, served unchanged at their
old addresses. On `/demos/<name>/` the build's own script (`demo.min.js`, from its folder) runs in
the page with controls of ours (`src/components/demos/InPageDemo.astro`, the glue in
`in-page-demo.ts`): the page loads nothing from other hosts; a score with an instrument other than
piano loads its sounds from GitHub Pages, and Export MP3 loads its encoder from jsDelivr. Opened
full screen, at their own addresses, the builds still load style sheets, fonts, instrument sounds
and export helpers from other hosts (cdnjs, unpkg, jsDelivr, Google Fonts, GitHub Pages). The
privacy policy names both.

```bash
node migration/demo-builds/mirror.mjs                # fetch every file a build can load from the live site
node migration/demo-builds/mirror.mjs --verify-local # public/ against the manifests
node migration/demo-builds/mirror.mjs --verify       # and the manifests against the live site
npm run build && npm run check:demos                 # parity: everything the old demos could do
npm run check:demos -- --live                        # the same checks against the live site
npm run check:demos -- --only=braille --rows=export  # fewer builds, fewer rows
npm run check:demos -- --pages                       # the same rows against the demos in their pages
```

`check:demos` prints the parity checklist with a tick or a cross per row and build; a cross the
live site has too is marked and kept in `migration/demo-builds/live-crosses.json`
(`--live --write-baseline`), and only new crosses fail the run (`--strict` fails on all). It
needs the network, as the builds do.

## Design

The modernized OSMD design system, the same tokens osmd-wp.com runs with purple. `#FF6600` is a
graphic accent only (2.94:1 on white): the cursor, dots and strokes. Text, links and buttons use
`accent` `#B34700` (5.5:1). One filled accent per view: the page's main call to action; the
header's Sponsor button and the "hire the maintainers" block are outlined. Body type is 18 px on
phones and 20 px from tablets up.

Tables in prose never scroll unless they are written for it: a Markdown table's cells wrap so it
fits 320 px, and a table that has to scroll (many columns of numbers) is HTML with
`tabindex="0"` and a caption, so a keyboard can reach it (see `src/styles/global.css`).

## The showcase

Projects add themselves with a pull request (see `CONTRIBUTING.md`). The schema in
`src/content.config.ts` is the checklist the build enforces; the screenshot width is checked when
the entry's page builds. Maintainers set `featured` and `sponsor`. A project that goes offline
leaves the showcase: its entry and images are removed, and its page's address gets one 301 to
`/showcase/` in `migration/inventory/decisions.mjs`.

## Languages

Ten, as on musicxml.tools: English at the root, de, es, pt, fr, it, pl, zh, ja and ko under
`/<lang>/` with the English slugs. Which pages a language has is read from the files on disk
(`src/i18n/pages.mjs` writes `src/i18n/available.gen.ts`, git-ignored, on every dev, build, check
and test run, and before every bundling of the Worker through `build.command` in `wrangler.jsonc`,
so `wrangler dev` and `wrangler deploy` work on a fresh checkout and never ship an older table;
the pages, the Worker and the tests all read it). Every translatable page exists in all ten (AI
drafts, native review pending: each file says so in its first comment). A link from a
translated page to a page its language lacks goes to the English page. The language menu,
hreflang and the sitemap list only the languages a page has; on a page in English only, the
menu offers every language's home page instead (`src/components/Header.astro`). The blog, the legal pages, the API reference, `llms.txt` and the AI demo stay English; the
home page's "Recent updates" shows the posts' English titles.

The kit's language Worker (`createLanguageRedirect` in `worker/index.ts`, with the languages of
`src/i18n/locales.ts`) sends a visitor to their language: the `lang` cookie from the language
menu wins; without it only an English page moves, to the first language of the browser's list
that the site has; never for crawlers, same-site clicks, a page that doesn't exist in that
language, or off the site. `astro dev` has no Worker: `npm test` covers it, or `npx wrangler dev`
after a build.

Share cards: the kit draws every page's card in Poppins and Inter (`scripts/og-images.mjs`), from
`src/assets/fonts/poppins-latin-700.ttf` and `inter-latin-400.ttf` (SIL Open Font License 1.1,
`LICENSE.txt` beside them). `python3 scripts/make-card-fonts.py` makes those two from the original
Latin files in `scripts/card-fonts-base/` plus Fontsource's Latin Extended letters. `npm run
build` then draws the zh, ja and ko cards again (`scripts/share-cards.mjs`) in
`src/assets/fonts/cards/<lang>-title.ttf` and `-text.ttf`: Poppins and Inter with Noto Sans in that
language's glyph forms, cut down to the characters those cards say (370 KB for all six, SIL Open
Font License 1.1, `LICENSE.txt` beside them). After changing a zh, ja or ko title or description:
`npm run build`, `python3 scripts/make-cjk-card-fonts.py [zh|ja|ko]` (needs fontTools), `npm run build`;
`npm test` fails while a card has a character its fonts lack. `astro dev` still shows the kit's
Latin-only card at `/og/<lang>/….png`. `python3 scripts/make-cjk-card-fonts.py ja` writes only the
Japanese pair (likewise zh, ko); it downloads Noto Sans and its licence once into `CARD_FONT_CACHE`
(default `node_modules/.cache/card-fonts/`), and with a filled cache it runs offline:
`src/i18n/README.md`, "Card fonts", has the commands.

## Light and dark

The system setting, or the visitor's pick from the header toggle, as `data-theme` on `<html>`,
set before the first paint by the kit's `ThemeHead` in `Layout.astro`. Dark tokens are the OSMD
design system's dark palette. The live score follows along with OSMD's own dark mode (the kit's
`lib/score-scheme.js`). Bands and code blocks use `band` tokens that stay dark in both.

## OSMD Extended on this site

The live score plays through OSMD Extended, the sponsors' build, loaded from
`src/vendor/osmd-extended/` (its README says which release and how to update it). Its license
allows the minified build in a website and in a public repository; never commit its source. The
soundfonts are served from `public/soundfonts/`, so the page makes no third-party requests.

## Deploy (Cloudflare Workers)

Worker `opensheetmusicdisplay-org`, on the Custom Domain opensheetmusicdisplay.org (`routes` in
`wrangler.jsonc`; a deploy creates the apex's DNS record and certificate) and on its workers.dev
address (`workers_dev: true`, written out because with `routes` alone a deploy would turn it off;
`X-Robots-Tag: noindex` there). www answers 301 to the apex through a redirect rule in the
Cloudflare zone, not through the Worker.

**From CI.** With the repository variable `DEPLOY_FROM_CI` set to `on`, the `deploy` job of
`.github/workflows/ci.yml` puts every push to `main` live once `build`, `test`, `axe` and `layout`
are green. Any other value stops it (`gh variable set DEPLOY_FROM_CI --body off`). It makes a
production build and runs `scripts/deploy.mjs`:

1. it uploads the new version, which gets no traffic yet;
2. it compares the bindings with the live version's: the same database, the variables that live only
   on the Worker unchanged, no secret or binding lost (names in the log, never values);
3. it asks the new version for a few pages at its preview address;
4. it gives the version all the traffic, asks the live site the same, and goes back to the old
   version if the answers are wrong.

Anything unexpected before step 4 stops it, and the live site stays as it was. Three things to know:

- `routes`, `workers_dev` and `triggers` in `wrangler.jsonc` are not part of a version. After a change
  there: `npx wrangler triggers deploy`.
- A binding or variable taken away on purpose stops the job: deploy that one by hand.
- The weekly dependency update pushes to `main` without starting CI (GitHub starts no run for a push
  with a workflow's own token). It goes live with the next push, or with "Run workflow" on `main`.

It needs, in the repository's settings: the environment `production`, open to `main` only, with the
secret `CLOUDFLARE_API_TOKEN` (the PhonicScore account, permission "Workers Scripts: Edit" and
"D1: Read"), and the repository variables `CLOUDFLARE_ACCOUNT_ID` and `PUBLIC_TURNSTILE_SITE_KEY`.

**By hand.** Workers Builds is not connected, and must not be beside the job above. Build and deploy:
`PUBLIC_SITE_ENV=production`, `PUBLIC_USERMAVEN_KEY` (equal to `USERMAVEN_KEY` in
`wrangler.jsonc`) and `PUBLIC_TURNSTILE_SITE_KEY` set, then `npm run build` and
`npx wrangler deploy`. A build without them has no analytics and no forms (see the table).

The two Tarvent variables and the database's id are not in `wrangler.jsonc`: the variables live on
the Worker and `keep_vars` keeps them, and the `DB` binding is inherited from the deployed Worker
(the comments in `wrangler.jsonc`). So every deploy gets three checks:

1. Before: `npx wrangler deployments status` and `npx wrangler versions list`. The newest version
   in the list must be the one deployed at 100%, because kept variables and inherited bindings
   come from the newest uploaded version, while wrangler checks the deployed one.
2. During: the deploy's output must show `env.DB (inherited)`. A line with "Provisioning" or
   "Creating new D1" means stop: wrangler bound or created another database. Go back with
   `npx wrangler rollback <the version from step 1>`.
3. After: the new version's bindings, names and types only (it prints no value):
   ```sh
   npx wrangler versions view <id> --json | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{for(const b of JSON.parse(s).resources.bindings)console.log(b.name+":"+b.type)})'
   ```
   The list must be the one the old version gives, with `TARVENT_ACCOUNT_ID:plain_text`,
   `TARVENT_AUDIENCE_ID:plain_text`, `DB:d1` and every secret.

After any change made in the Cloudflare dashboard (a variable, a secret, a setting), the next
deploy from a terminal warns that the local configuration "differs from the remote configuration
of your Worker set via the Cloudflare Dashboard", lists the differences (the two Tarvent variables
and the database's id among them, because they are only on the Worker) and says "Uploading the
Worker will override the remote configuration with your local one." Then it asks "Would you like
to continue?". Yes is safe for these three: `keep_vars` keeps the variables and the binding is
inherited (a variable the file names does take the file's value). If you answer No, it asks
"Would you like to update the local config file with the remote values?": always answer No,
because Yes writes the two Tarvent ids and the database's id into `wrangler.jsonc`, a file of a
public repository. A deploy without a terminal (CI) continues without asking.

Every secret and variable the site expects, by name; no value belongs in this repository.

| Name | Kind, where it is set | What for | While it is missing |
|---|---|---|---|
| `PUBLIC_SITE_ENV` | build variable: Cloudflare build settings, `.env` locally | `production` turns on the analytics loader | no analytics |
| `PUBLIC_USERMAVEN_KEY` | build variable: Cloudflare build settings | the analytics key (public) | no analytics |
| `USERMAVEN_KEY` | Worker variable: `wrangler.jsonc` (set: the workspace's public key) | the Usermaven workspace key, public; must equal the build variable `PUBLIC_USERMAVEN_KEY` | every address under `/um/` answers 503 |
| `ANALYTICS_LIMIT` | rate-limit binding: `wrangler.jsonc` (60 per 60 s) | event requests under `/um/` per visitor address and minute, IPv6 by its /64 | no limit |
| `PUBLIC_TURNSTILE_SITE_KEY` | build variable: Cloudflare build settings; locally the test key `1x00000000000000000000AA` | Turnstile's public site key for the two forms and the newsletter sign-up | `/custom-development/` and `/github-sponsor-sign-up/` show the support address instead of a form, and the Worker refuses every newsletter sign-up |
| `GITHUB_SPONSORS_TOKEN` | build secret: Cloudflare build settings | a classic token of an organization owner (`read:org`, `read:user`) for the sponsor count and wall | the build uses the committed snapshot (`src/data/sponsors-snapshot.json`) |
| `OFF_SITE_NAMES` | GitHub Actions secret: `gh secret set OFF_SITE_NAMES < .off-site-names` (items separated by commas or line breaks, `#` comments); locally the same variable or the git-ignored `.off-site-names` | the list of names we keep off this site, for the tests `home-trusted` and `i18n-translations` ([the tests](#scripts-tests-and-checks)); in CI only the step that runs those two files gets it | CI fails on a push to `main` and on a pull request from a branch of this repository (that step sets `OFF_SITE_NAMES_REQUIRED=true`); elsewhere (a pull request from a fork, a clone without the list) those two tests skip |
| `GITHUB_TOKEN` | build variable: in CI the workflow's own token (`github.token`), nothing to set; optional locally and on Cloudflare | GitHub API requests for the home page's and `/compare/`'s numbers, sent to api.github.com only | unauthenticated requests (60 an hour per address); when GitHub refuses, those numbers fall back to the ones in `src/data/stats.ts` and `src/data/compare.ts` |
| `ASSETS` | Worker binding: `wrangler.jsonc` | the build, `dist/` | nothing is served |
| `DB` | Worker binding (D1): `wrangler.jsonc`, by the database's name only, without `database_id`: a deploy inherits the binding the deployed Worker has. That rests on wrangler's automatic provisioning (on by default in wrangler 4.166, marked experimental; Cloudflare's configuration page still calls `database_id` required). If a later wrangler refuses the binding, it stops before uploading; then put `database_id` back (`npx wrangler d1 info opensheetmusicdisplay_contact` prints it). On a new Worker create the database first, `npx wrangler d1 create opensheetmusicdisplay_contact --jurisdiction eu`: one the deploy creates gets no jurisdiction | `opensheetmusicdisplay_contact` (EU): the kit's `worker/schema.sql` (every lead the contact form takes, mailed or not, for 30 days, and its rate limit), `worker/sponsor-signups.sql` (every sponsor sign-up, for 30 days) and `worker/ai-schema.sql` (the AI demo's counts and jobs) | both forms and the AI demo answer 503 |
| `CONTACT_TO` | Worker variable: `wrangler.jsonc` | who gets the contact form's leads | `support@opensheetmusicdisplay.org` (the route's default) |
| `CONTACT_FROM` | Worker variable, not set | the sender of both forms' mail | `noreply@phonicscore.com`, the routes' default |
| `TURNSTILE_SECRET_KEY` | Worker secret: Cloudflare dashboard | the spam check of both forms | both forms answer 503 and take nothing |
| `POSTMARK_SERVER_TOKEN` | Worker secret: Cloudflare dashboard | both forms' mail to support, through Postmark's Email API (`worker/mail.ts`); the sender `noreply@phonicscore.com` must be a confirmed sender signature or on a verified domain in that Postmark account | both forms answer 503 and take nothing |
| `POSTMARK_MESSAGE_STREAM` | Worker variable, not set | the Postmark message stream both forms send through | `outbound`, Postmark's transactional stream |
| `TARVENT_API_KEY` | Worker secret: `npx wrangler secret put TARVENT_API_KEY` | the newsletter's Tarvent key "osmd site worker", for the audience "OSMD" only ([Newsletter](#newsletter)) | the sign-up answers 503 ("That didn't work"); the cron logs one line and changes nothing |
| `TARVENT_ACCOUNT_ID`, `TARVENT_AUDIENCE_ID` | Worker variables that live on the Worker (Settings, Variables and Secrets), not in `wrangler.jsonc`, whose `keep_vars` keeps them on every deploy; on a new Worker set there or with the first deploy's `--var NAME:value`; locally in `.dev.vars` | the Tarvent account and the audience "OSMD" | as without the key, and the Worker logs `newsletter: TARVENT_API_KEY or the Tarvent ids missing` |
| `NEWSLETTER_LIMIT` | rate-limit binding: `wrangler.jsonc` (5 per 60 s, namespace 3003) | newsletter sign-ups per visitor address and minute, IPv6 by its /64 | no limit |
| Cron Trigger | `wrangler.jsonc` `triggers` (`25 * * * *`) | the newsletter's hourly reminder and cleanup, and the cleanup of the contact form's leads and the sponsor sign-ups ([Stored leads and sponsor sign-ups](#stored-leads-and-sponsor-sign-ups)) | no reminder, unconfirmed sign-ups stay; leads keep their IP address and stay in D1, sponsor sign-ups stay too |
| `SPONSOR_VIDEO` | Worker variable: `wrangler.jsonc` (`off`) | the sponsor screencast's switch: on only when exactly `on` ([The sponsor screencast](#the-sponsor-screencast)) | the post shows one neutral line; `/api/sponsor-video/*` answers as an address no route knows |
| `GITHUB_OAUTH_CLIENT_ID`, `GITHUB_OAUTH_CLIENT_SECRET` | Worker secrets: `npx wrangler secret put …` | the production GitHub OAuth app (sign-in on opensheetmusicdisplay.org) | sign-in there answers 503; the box says it isn't available |
| `GITHUB_OAUTH_PREVIEW_CLIENT_ID`, `GITHUB_OAUTH_PREVIEW_CLIENT_SECRET` | Worker secrets | the preview GitHub OAuth app (sign-in on the workers.dev address) | the same, on workers.dev |
| `SPONSOR_VIDEO_COOKIE_KEY` | Worker secret | signs the sponsor cookie: 32+ random characters (`openssl rand -base64 48`); changing it signs everyone out | 503 |
| `SPONSOR_VIDEO_EMBED_URL` | Worker secret | the unlisted video's player address, `https://player.vimeo.com/video/<id>?h=<hash>` (the route adds `dnt=1`); anything but player.vimeo.com counts as unset | 503 |
| `SPONSOR_VIDEO_ALLOW` | Worker secret, optional | GitHub user ids (numbers, comma-separated) that pass without sponsoring: the team, people of a company that sponsors as an organization | only sponsors pass |
| `SPONSOR_VIDEO_LIMIT` | rate-limit binding: `wrangler.jsonc` (20 per 60 s, namespace 3006) | sign-in requests (login and callback) per visitor address and minute, IPv6 by its /64 | 503 (the gate doesn't run without it) |
| `AI_DEMO` | Worker variable: `wrangler.jsonc` (`off`) | the AI demo's switch: on only when exactly `on` ([the switch](#the-ai-accompaniment-demo-switch)) | every address under `/demos/ai-accompaniment/` is the site's 404 |
| `AI_DEMO_USER`, `AI_DEMO_PASSWORD` | Worker secrets: Cloudflare dashboard | the AI demo's login (a long random password) | everything under `/demos/ai-accompaniment/` answers 503 |
| `RUNWARE_API_KEY`, `MUREKA_API_KEY`, `KIE_API_KEY` | Worker secrets: Cloudflare dashboard | one key per AI service, sent only to that service's API | that service's models answer 503; the others work |
| `AI_DEMO_VISITOR_PER_DAY`, `AI_DEMO_TOTAL_PER_DAY` | Worker variables: `wrangler.jsonc` | generations per visitor and for the whole demo per day (UTC) | 3 and 20 |
| `AI_DEMO_LOGIN_FAILURES_PER_HOUR` | Worker variable: `wrangler.jsonc` | wrong logins per IP and hour before 429 (0 turns the guard off) | 10 |
| `AI_DEMO_MAX_UPLOAD_BYTES`, `AI_DEMO_PROVIDER_TIMEOUT_MS` | Worker variables: `wrangler.jsonc` | the largest MP3 a tester may send; how long to wait for a service | 6 MB; 45 seconds |

CI has one secret of its own, `OFF_SITE_NAMES` (above), read by one step; besides it, the workflow's token is the only one it uses. The tests and the
whole-site checks start the Worker with made-up test values (`tests/helpers/worker.mjs`), never
with a real secret.

Only for scripts, in your own shell, never in the repository: `WP_USER` and `WP_APP_PASSWORD`
(the export's `--drafts`), `WP_SITE` (the export against a local mock), `OSMD_EXTENDED` (the
mirror: a local checkout of the demos' source, read-only) and `MIRROR_BASE` (the mirror against
another host).

The contact form fails closed (`worker/routes/contact.ts`): until both of its secrets are set, a
POST to `/api/contact` gets a plain 503 that names support@opensheetmusicdisplay.org; a POST
without a Turnstile token goes back to `/custom-development/?error=turnstile`. Nothing is stored
or sent in either case. A lead is mailed only after it is stored: when the D1 insert fails, the
visitor gets a 500 (write to us instead) and nothing is mailed, so no lead is taken without a
stored copy. The AI demo, while switched on, fails closed the same way without its login.

### Stored leads and sponsor sign-ups

The contact form's leads don't stay in D1 for good. Once an hour the cron (`25 * * * *`, the
Worker's `scheduled`) runs the kit's `contactCleanup` (astro-kit README "Contact form cleanup"), as
on phonicscore.com: the IP address leaves every lead older than a day (the
rate limit looks back only ten minutes), and leads older than 30 days are deleted. The mail in the
support mailbox isn't touched. Each run writes one `contact-cleanup:` line with the counts to
Workers Logs (Worker → Observability, search "contact-cleanup"), never an address or a message.
The privacy policy states both periods: other periods go into `worker/index.ts` as
`contactCleanup(env, { ipAfterHours, deleteAfterDays })` and into the privacy policy together.
Tests: `tests/contact.test.mjs` (leads one hour, two days and 31 days old, one run of the cron).

Sponsor sign-ups go the same way. The same run calls `sponsorSignupCleanup`
(`worker/routes/sponsor-signup.ts`): the IP address leaves every sign-up older than ten minutes,
the window of the sign-up's rate limit (every request that reaches the database clears those too),
and sign-ups older than 30 days are deleted. One `sponsor-cleanup:` line per run, counts only.
Tests: `tests/sponsor-signup.test.mjs` (sign-ups five minutes, one hour and 31 days old).

### The sponsor screencast

The video of `/blog/screencast-codebase-overview-typescript/` is for GitHub sponsors of
`opensheetmusicdisplay` (it replaces the WordPress plugin "Authenticate Sponsorware Videos via
GitHub"). Code: `worker/routes/sponsor-video.ts`, whose header says every decision; tests:
`tests/sponsor-video.test.mjs` (GitHub mocked, made-up secrets).

How it works: the post has a box (`data-sponsor-video` in the post's Markdown) with one neutral
line. While the switch is on, the Worker fills it on the way out: *Sign in with GitHub* →
`/api/sponsor-video/login` (a random `state` in the cookie `__Host-osmd_sv_state`, 302 to GitHub,
no scope) → GitHub → `/api/sponsor-video/callback` (state compared in constant time, the code
swapped for a token, one GraphQL query `organization(login: "opensheetmusicdisplay") {
viewerIsSponsoring }` plus `viewer { databaseId }`, the token revoked) → back to the post with the
cookie `__Host-osmd_sponsor` (expiry and HMAC only, 24 hours), or with the message cookie
`__Host-osmd_sv_msg` (`not-sponsor`, `retry` or `cancelled`, 60 seconds, deleted by the page that
shows it; a cookie so the page address, which the visit statistics see, never carries the outcome).
The address is always the post's own. With a valid cookie the box holds the Vimeo player and a *Sign out* button (`POST
/api/sponsor-video/logout`). Any current sponsor passes, any tier, one-time ones while GitHub
counts them, plus the ids in `SPONSOR_VIDEO_ALLOW` (`mayWatch` in the route). No database; the
token is never stored. While on, the post answers `private, no-store`; every other page is
untouched (the route's `match` is three string comparisons). Off, the route calls `next` (the
language redirect, else the build: the `Next` type in `worker/env.ts`) for every address it matches,
so everything answers as before; on, the post too starts from `next`, asked as a plain GET.
The API answers over https only (308 or 403 on plain http; localhost excepted), and only to
navigations: a background request from a page elsewhere (`Sec-Fetch-Mode` other than `navigate`)
is refused before it counts against the rate limit.

The box carries the classes `um-no-capture` and `ph-no-capture`, which Usermaven's autocapture
honours (checked in its `lib.js`): clicks and submits inside it (sign in, sign out) are not
recorded, so the statistics can't tell a pass from a refusal. A callback without any state cookie
(a link from elsewhere) goes back to the post without a message and isn't counted; frames
(`Sec-Fetch-Dest` other than `document`) are refused like other background requests.

There is no build switch: the build is the same either way and never contains the video's address.

To switch it on:

1. Create two GitHub OAuth apps in the `opensheetmusicdisplay` organization (Settings → Developer
   settings → OAuth Apps), device flow off:
   - production: homepage `https://opensheetmusicdisplay.org`, callback
     `https://opensheetmusicdisplay.org/api/sponsor-video/callback`;
   - preview: homepage and callback on the Worker's workers.dev address,
     `https://opensheetmusicdisplay-org.<account>.workers.dev/api/sponsor-video/callback`. Version
     previews (`<version>-opensheetmusicdisplay-org…`) have no app and show "not available".
2. Set the Worker secrets (`npx wrangler secret put <NAME>`): `GITHUB_OAUTH_CLIENT_ID`,
   `GITHUB_OAUTH_CLIENT_SECRET`, `GITHUB_OAUTH_PREVIEW_CLIENT_ID`,
   `GITHUB_OAUTH_PREVIEW_CLIENT_SECRET`, `SPONSOR_VIDEO_COOKIE_KEY`, `SPONSOR_VIDEO_EMBED_URL`, and
   optionally `SPONSOR_VIDEO_ALLOW`. The rate limit `SPONSOR_VIDEO_LIMIT` is in `wrangler.jsonc`
   (namespace 3006: check it isn't used by another Worker of the account).
3. In `wrangler.jsonc`: `"SPONSOR_VIDEO": "on"`, and `"observability": { "enabled": true, "logs":
   { "invocation_logs": false } }` if the two-week 404 watch is over. While invocation logs are on,
   Workers Logs keep each request's address, so the callback's (spent) `code` and `state` too.
   Then deploy.
4. Check on the workers.dev address with a sponsoring account, a private sponsorship and a
   non-sponsoring account (below), then on the domain.

What only a real account can prove (the tests mock GitHub): that `viewerIsSponsoring` is `true`
for a **private** sponsorship with a token that has no scope, and for a one-time sponsorship. Each
sign-in leaves one line in Workers Logs (search "sponsor-video"): `sponsor`, `allowed`,
`not-sponsor`, `cancelled`, `bad-state`, or the failed GitHub step with its status, and for a
GraphQL error GitHub's error type; never a name, id, code or token. Two ways the no-scope
assumption can turn out wrong, and what to do:

- A private (or one-time) sponsor gets "doesn't sponsor OSMD", and the log says `not-sponsor`:
  GitHub answered `false` without a scope. Add `read:user` as the scope in `login()`
  (`authorize.searchParams.set('scope', 'read:user')`), deploy, sign in again.
- Every sign-in ends in "The check with GitHub didn't work", and the log says `github graphql
  errors INSUFFICIENT_SCOPES`: GitHub wants a scope for the question at all. Add `read:user`; if
  the line stays, `read:user read:org`. Change the privacy policy's "we ask GitHub for no extra
  permissions" to name what is asked.

Tests: `node --test tests/sponsor-video.test.mjs` after `npm run build`.

### The AI accompaniment demo switch

The AI accompaniment demo (`/demos/ai-accompaniment/`) is switched off: the code and its tests
stay, but it is not part of the site. Two switches, both off:

- `aiDemo` in `src/switches.mjs` (build): off, the page is not built (one page fewer) and
  `/demos/` doesn't list it. The page is `src/pages/demos/[aiDemo]/index.astro`, whose
  `getStaticPaths` gives its one address only while the switch is on. The whole-site checks
  (`scripts/site-server.mjs`) expect the page, and audit it behind a test login, only then; a
  build that has it while the switch is off fails them.
- `AI_DEMO` in `wrangler.jsonc` (Worker variable, `off`): unless it is exactly `on`, every address
  under `/demos/ai-accompaniment/` answers the site's ordinary 404 page, whatever secrets are set,
  before the route looks at a login, the database or a service. The demo's script and MP3 encoder
  are still copied into `dist/` from `public/`, but no address reaches them.

The sitemap and llms.txt leave the demo out either way (`astro.config.mjs`).

To switch it on again:

1. `aiDemo: true` in `src/switches.mjs`.
2. `"AI_DEMO": "on"` in `wrangler.jsonc`.
3. The Worker secrets `AI_DEMO_USER` and `AI_DEMO_PASSWORD` (a long random password), and the keys
   of the services it should use: `RUNWARE_API_KEY`, `MUREKA_API_KEY`, `KIE_API_KEY` (a service
   without its key answers 503, the others work). The tables of `worker/ai-schema.sql` are in the
   database already.
4. Put the privacy policy's text back into `src/content/pages/en/privacy-policy.md`, exactly as
   below: the section after "The sponsor sign-up", the two list items in their sections, and the
   one sentence. Check it is still true for the demo as it is then.

The section, after "The sponsor sign-up":

```markdown
## The AI accompaniment demo

The [AI accompaniment demo](/demos/ai-accompaniment/) is for invited testers and asks for the user name and password we gave them. Your MusicXML file never leaves your browser. What does, when you press Generate, is the MP3 rendered from it: it goes to our Worker on Cloudflare, with the model you picked and the piece's tempo, key and beats per bar. The Worker passes the request on to the one service your model belongs to, so the services see our Worker, not your IP address:

- **Runware** (ACE-Step models) gets the MP3 inside the request, a fixed style prompt, and the tempo, key and beats per bar.
- **Mureka** gets the MP3 as a file upload, a fixed style prompt and the kind of track (drums or instrumental).
- **kie.ai** (Suno models) gets the MP3, uploaded to kie.ai's file service, then a task with a fixed title, fixed style tags and the Suno model version.

Each service keeps the uploaded MP3 and the generated audio under its own terms.

To count your generations and wrong logins, the Worker uses your IP address, but stores it only as a keyed hash (HMAC) of the address and the day or hour, so the address can't be read back from the database. With it, the database (Cloudflare D1, in the EU) keeps a record of each generation: the model, its status and where the service put the result. Both are deleted once they are a week old. Your browser keeps the id of your last generation per score and model in its local storage, so that pressing Generate again plays that take instead of paying for a new one. Legal basis: our legitimate interest in letting invited testers try the demo and in keeping its costs in check (Art. 6(1)(f) GDPR).
```

Under "Who receives data", after the Helpwise item:

```markdown
- **Runware, Mureka and kie.ai**: the AI accompaniment demo's services, which get the MP3 and the settings described above, not your IP address.
```

Under "How long we keep data", after the contact form's session storage item:

```markdown
- The AI accompaniment demo's hashed addresses and generation records: one week. The id of your last generation, in your browser's local storage: until you delete it.
```

Under "What a page loads", "Every other page, the demo index included, loads nothing from these
hosts." becomes again "Every other page, the demo index and the AI accompaniment demo
included, loads nothing from these hosts."

The workers.dev address answers `X-Robots-Tag: noindex` (`public/_headers`) for good.

## Newsletter

Every footer starts with a newsletter sign-up: one email field and a button, in a featured card so
it stands out. It brings new OSMD releases and new projects in the showcase, and is the kit's (`NewsletterForm` and `worker/newsletter.ts`, astro-kit README "Newsletter"), set
up as on sawti.app, practicebird.com and musicxml.tools. The old site's MailerLite list had no
subscribers, so nothing was imported; `/newsletter/` still answers 301 to the community page's
newsletter card, which links down to the form.

- **The form** (`src/components/Footer.astro`, words `footer.newsletter.*` in every
  `src/i18n/<lang>/ui.ts`) posts to `/api/newsletter` (`worker/routes/newsletter.ts`), which adds the
  address to the Tarvent audience "OSMD" (its id is the Worker variable `TARVENT_AUDIENCE_ID`) with the page's language and the
  visitor's IPv4 address. The audience requires double opt-in, so Tarvent mails the confirm link.
  After the sign-up the field gives way to a notice: confirm with the link in the mail, look in the
  spam folder, from newsletter@email.opensheetmusicdisplay.org. A hidden `website` field catches
  bots; 5 sign-ups a minute per address (`NEWSLETTER_LIMIT`, rate-limit namespace 3003). Cloudflare
  Turnstile checks every sign-up: since astro-kit 1.24.0 the Worker secret `TURNSTILE_SECRET_KEY`
  switches the check on for the newsletter too, so the form needs `PUBLIC_TURNSTILE_SITE_KEY` in the
  build; without it the Worker refuses every sign-up. An address
  that is already there gets the same answer as a new one. Usermaven gets `newsletter_signup_sent`
  with the page's language.
- **The confirm mail** comes from "OpenSheetMusicDisplay" <newsletter@email.opensheetmusicdisplay.org>,
  reply-to support@phonicscore.com, set in Tarvent (sender, text, and the confirm action "redirect
  to URL" `https://opensheetmusicdisplay.org/newsletter/confirmed/`). The sending domain
  email.opensheetmusicdisplay.org is a CNAME `email` → `mx.shr2023.trvt.io` and the DKIM CNAMEs
  `k1/k2._domainkey.email` → `k1/k2.dkim.trvt.io`, all DNS only. Opens and clicks are counted through
  links.opensheetmusicdisplay.org (Tarvent branded link domain, CNAME → `custom.tvtrkr.io`); the
  privacy policy says so.
- **The confirmed page**: `/newsletter/confirmed/` in every language
  (`src/components/pages/NewsletterConfirmed.astro`, `src/i18n/<lang>/newsletter.ts`). Tarvent opens
  the English one and the language Worker sends each visitor to theirs. noindex, out of the
  sitemap and llms.txt, without the footer's sign-up.
- **The hourly cron** (`25 * * * *`, the Worker's `scheduled`): sign-ups of one hour, 24 to 25 hours
  ago, that are still unconfirmed get the confirm mail once more and the Tarvent tag `confirm
  reminder sent`; sign-ups still unconfirmed after 30 days are deleted. Each run writes a
  `doi-reminder:` and a `doi-cleanup:` line to Workers Logs (Worker → Observability, search
  "doi-"); no line holds an address. Locally, `DOI_REMINDER_DRY_RUN=1` in `.dev.vars` makes it log
  whom it would remind or delete and change nothing.
- **The key**: the Worker secret `TARVENT_API_KEY` is the Tarvent key "osmd site worker", audience
  "OSMD" only: Audiences → View, Contacts → Create, View, Update, Delete, Tags → Create, View. Keys
  are made in the Tarvent app (a new key starts with every right on: switch them all off first) and
  a key's rights never change. Set it with `npx wrangler secret put TARVENT_API_KEY`. Without it the
  form answers "That didn't work". The account and audience ids are the plain variables
  `TARVENT_ACCOUNT_ID` and `TARVENT_AUDIENCE_ID` on the Worker, not in `wrangler.jsonc` (the table above).
- **Privacy**: "The newsletter" in `/privacy-policy/`, plus Tarvent Inc. among the processors, the
  transfer to the USA and the 30 days.
- **Tests**: `tests/newsletter.test.mjs` (Tarvent mocked: the route, the cron's two lines, the
  confirmed page in every language, the footer form).

## Kit updates

```bash
npm update @phonicscore/astro-kit
npm run build && npm test
```

The weekly "Dependency update" workflow takes patches and minors when the site looks the same.
A site's own `public/_headers` replaces the kit's baseline, so a change to the kit's baseline has
to be copied there.

Add integrations to the kit, not to this site's `astro.config.mjs`, so every site gets them.

## Rights

The site's own code, text, pictures and translations are © PhonicScore, all rights reserved:
this repository grants no licence for them. What in it belongs to others, and on what terms it
is here, is listed in [NOTICE.md](NOTICE.md).
