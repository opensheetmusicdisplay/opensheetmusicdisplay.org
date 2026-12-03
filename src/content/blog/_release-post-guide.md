# Writing a release post

A release post is one Markdown file in `src/content/blog/`. Merged to `main`, it is on the site at
`/blog/<slug>/`, on `/blog/` and in `/feed/`, which feed readers and the services that announce
new posts read. There is no WordPress step any more. This guide goes with `_release-post-template.md`.
Files starting with `_` never build.

## Steps

1. Copy `_release-post-template.md` to `src/content/blog/<slug>.md`. The slug is the address:
   lowercase, words joined by hyphens, version included, for example `osmd-3-1-0-released`. It
   never changes once the post is out.
2. Fill the front matter (the template says what each field is), then the body. Every
   placeholder is in double braces, `{{...}}`, so a forgotten one shows on the page;
   `grep -n '{{' src/content/blog/<slug>.md` must print nothing.
3. Put the images in `public/media/blog/<slug>/`: the featured image at 1200 x 630 px, the others
   at the size you want them shown at twice over (a 800 px wide figure from a 1600 px file). Give
   every `<img>` its `width`, `height` and an `alt` that says what the reader sees. The featured
   image shows on `/blog/` and at the top of the post, in smaller copies the build makes, so don't
   repeat it as the first image of the body. Nothing on the site moves on its own: for an animated
   GIF, also put its still frame next to it as `<name>-still.jpg`; the pages show that instead.
4. Run `npm run build` and look at `/blog/<slug>/` with `npm run dev`. With `draft: true` the
   post doesn't build; set it to `false` for that check.
5. Open a pull request with `draft: false`. Merging it publishes the post.

## The front matter

| Field | Rule |
|---|---|
| `title` | 50 to 60 characters, the version first. The headline on the page, on `/blog/` and in the feed. |
| `seoTitle` | The title in search results, at most 41 characters: the page adds " - OpenSheetMusicDisplay" (24) and search engines cut at about 65. Needed whenever `title` is longer than 41. |
| `date` | When the post goes out, in UTC (`2026-12-01T09:00:00Z`). The feed sorts by it. |
| `modified` | The same as `date` at first. Move it when you change the post later; the page then shows "Updated". |
| `author` | The handle used on the other posts. |
| `description` | 150 to 160 characters of plain text. Meta description, the line on `/blog/`, and the feed item's description. |
| `image`, `imageAlt` | The featured image under `/media/blog/<slug>/` and what it shows. `imageAlt` is required whenever `image` is set: the build stops without it. One short sentence saying what the picture shows; when the picture is mostly text, that text. It is read on the post page; on `/blog/` the picture is decorative, because the title next to it is the link. On wide screens the picture sits at the side of the post's first lines; `imageAbove: true` puts it above the text at full width, for a chart or screenshot whose detail needs the room. |
| `guid` | `https://opensheetmusicdisplay.org/blog/<slug>/`, set once and never changed. |
| `wpId` | Leave it out. Only the posts that came from WordPress have one. |
| `draft` | `true` until the pull request that publishes the post. |
| `handEdited` | Not needed: the WordPress export no longer runs for new posts. |

### Why `guid` is the address and never changes

The feed gives every item a `guid`, and feed readers and the services that announce new posts
recognize an item by it. A post whose guid changes looks like a new post to them: readers show
it again and it is announced a second time. The posts from WordPress keep the guids WordPress gave them
(`https://opensheetmusicdisplay.org/?p=4445`). A new post has no WordPress id, so its guid is its
own address, written into the front matter once. The feed takes the guid from the front matter,
not from the file name, so renaming the file later doesn't change it. Two posts can't share a
guid: the addresses are file names, and the WordPress guids all have a different form.

Old short links (`/?p=4445`) keep working for the WordPress posts. New posts get no short link;
their address is the link.

## The body

The voice and the structure, in short:

- **First line:** the version and the headline change, with a number if there is one. No
  introduction before it.
- **One `##` heading per feature**, in sentence case, named after what it does. Under it: what it
  does, the exact option or method name in backticks, a link to the issue or pull request, then a
  figure or a code block. A feature without proof stays out.
- **Images** as `<figure>` with `<img>` and `<figcaption>`, as in the template. Before and after
  images say which version is which.
- **Code** in fenced blocks with a language: `ts`, `js`, `css`, `xml`, `bash`. Keep them short
  and copy the names from the release, not from memory.
- **Changes you may notice:** anything an existing app has to adapt to, old and new names side by
  side.
- **Thanks to our contributors:** every GitHub handle that has a merged pull request in the
  release, linked to its profile, and a welcome for first-time contributors.
- **The full changelog:** the release on GitHub
  (`https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/releases/tag/X.Y.Z`) and
  `CHANGELOG.md`.
- **The close:** one call to action (sponsors when the release touches the sponsors' build,
  otherwise Discord) and where to ask.

## What the site never says

- Every claim about OSMD is backed by code: the pull request or file is linked in the post.
- Free in public OSMD: pedal marks, wavy lines, transposing by interval, Music Braille. In the
  sponsors' build (OSMD Extended): playback, audio export (WAV, MP3), Jianpu, annotations (early
  access), OSMD Native. Performance mode no longer exists.
- "Patched VexFlow 1.2.93", never "fork". No date for VexFlow 5.
- OSMD renders existing MusicXML; it never turns audio into sheet music.
- No em or en dashes: a colon, a comma or brackets.
- Contact address: support@opensheetmusicdisplay.org.
