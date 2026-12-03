# URL inventories and the redirect map

Not shipped: nothing here is copied into `dist/`. It records every address of the old WordPress
site that anyone still uses and what the new site does with it.

| File | What | Made by |
|---|---|---|
| `urls.json` | pages, posts and other addresses: the 2026-11-01 URL inventory, the WordPress REST lists, Search Console (16 months, yes/no here) | `build.mjs` |
| `uploads.json` | paths under `wp-content/uploads`: media library, what posts reference, Search Console, outside links, the three demo builds | `build.mjs` |
| `external-links.json` | links to the site from repositories, the wiki, npm, WordPress.org and internal notes | `collect-external.mjs`, `build.mjs` |
| `technical.json` | feeds, sitemaps, archives, `?p=` short links, post feeds, attachment pages, upper-case spellings, login, REST, XML-RPC, `robots.txt`, funding manifest | `build.mjs` |
| `attachment-pages.json` | the attachment page of each image on the old site and the image it pointed at | `build.mjs` |
| `decisions.mjs`, `expectations.mjs` | every target decision, and the expected answer worked out per entry | by hand |
| `waits-for.json` | pages not built yet; `check:urls` excuses only a missing page named here | by hand |
| `build-redirects.mjs` | writes `public/_redirects` and `worker/routes/legacy-ids.json` | `npm run redirects:build` |
| `private.config.example.json` | the shape of `private.config.json` (git-ignored): extra repositories, notes folders, the internal URL inventory | |

Every entry has `sources` and `decision` (`keep`, `file`, `redirect`, `media`, `gone`, `none`). The
sources are categories only ("public repository <name>", "private repository", "internal note",
"Search Console", "WordPress REST"): which private repository or note an address was found in, and
the Search Console numbers, are kept out of this repository (`build.mjs --private-out`).
`liveToday` is what the live site answered when `probe-live.mjs` ran.

Rebuilding (`$SCRATCH` is a folder outside the repository; copy `private.config.example.json` to
`private.config.json` first):

```bash
node migration/inventory/fetch-wp.mjs $SCRATCH/wp                         # WordPress REST, read-only, 1.5 s between requests
node migration/inventory/collect-external.mjs $SCRATCH/clones $SCRATCH/external-raw.json   # gh must be signed in
# export the pages of the Search Console property, 16 months, as $SCRATCH/search-console.csv (page, clicks, impressions)
node migration/inventory/build.mjs --wp $SCRATCH/wp --external $SCRATCH/external-raw.json \
     --search-console $SCRATCH/search-console.csv --range 2025-07-20..2026-11-20 --private-out $PRIVATE_DIR
node migration/inventory/probe-live.mjs                                   # the live site, before the cutover only
npm run redirects:build
```

`npm run check:urls` (after `npm run build`) sends every inventoried address through the local Worker
and fails when `decisions.mjs` and the inventories disagree. `npm test` checks every rule of
`public/_redirects`, the Worker route and the checker itself.
