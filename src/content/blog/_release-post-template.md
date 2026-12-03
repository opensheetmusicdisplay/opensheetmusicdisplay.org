---
# Release post template. Copy this file to src/content/blog/{{slug}}.md and replace every {{...}}.
# The file name is the address: /blog/{{slug}}/. Read _release-post-guide.md first.
# Files starting with "_" never build, so this template never reaches the site or the feed.

# 50 to 60 characters, version first, then the headline feature.
title: "OSMD {{version}}: {{headline feature in plain words}}"
# The title in search results, at most 41 characters (the page adds " - OpenSheetMusicDisplay").
seoTitle: "OSMD {{version}}: {{shorter headline}}"

# First published, in UTC. The feed sorts by it and shows it as pubDate.
date: 2026-12-01T09:00:00Z
# The same as date when the post first goes out; move it when the post changes later.
modified: 2026-12-01T09:00:00Z

# The author's handle as on the other posts: sschmid, bukaznik, justin, marin, dontneeda.
author: "sschmid"

categories:
  - "Announcement"
  - "New Release"
  - "Typescript"
tags: []

# 150 to 160 characters, plain text, no Markdown. It is the meta description, the text under
# the title on /blog/ and the item's description in /feed/, which the social media zap reads.
description: "OSMD {{version}} {{does what, for whom}}: {{feature}}, {{feature}} and {{number}} fixes."

# The featured image: 1200 x 630 px, PNG or JPG, in public/media/blog/{{slug}}/.
image: "/media/blog/{{slug}}/featured.png"
imageAlt: "{{what the image shows, in one sentence}}"

# The feed's item id. Set it once, to the post's address, and never change it again, even if
# the title or the file name changes later: the zaps recognize a post by it.
# No wpId: WordPress assigned those, and a new post has none.
guid: "https://opensheetmusicdisplay.org/blog/{{slug}}/"

# true keeps the post out of the build and the feed. Set it to false in the pull request that
# publishes the post.
draft: true
---

OpenSheetMusicDisplay (OSMD) {{version}} is out: {{the one or two headline changes, with a number if there is one}}. {{One sentence on who notices it first.}}

## {{First feature, named in sentence case}}

{{Two to four short paragraphs: what it does, then the proof. Name the option, method or class exactly, and link the issue or pull request: ([#1234](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1234)).}}

<figure>
<img src="/media/blog/{{slug}}/{{feature}}.png" alt="{{what the reader sees: the score, and what changed}}" width="1600" height="800" loading="lazy" decoding="async">
<figcaption>{{one line on what the image shows; for before and after, which side is which version}}</figcaption>
</figure>

```ts
// The smallest code that shows the feature; every name exactly as in the release.
const osmd = new OpenSheetMusicDisplay("score", {
  someNewOption: true,
});
await osmd.load(url);
osmd.render();
```

## {{Second feature}}

{{Same shape. Leave a feature out rather than describe it without proof.}}

## Changes you may notice

{{Behavior or output that changes for existing apps: renamed classes or ids, options with a new default, removed APIs. Give the old and the new name next to each other.}}

```css
/* {{previous version}} */
.old-class { display: none; }

/* {{version}} */
.osmd-new-class { display: none; }
```

## Thanks to our contributors

Thanks to [@{{handle}}](https://github.com/{{handle}}) and [@{{handle}}](https://github.com/{{handle}}) for their pull requests, and a warm welcome to [@{{handle}}](https://github.com/{{handle}}) on their first contribution!

## Get it

`npm install opensheetmusicdisplay@{{version}}`. Every change is in the [release notes on GitHub](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/releases/tag/{{version}}) and the [changelog](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/develop/CHANGELOG.md).

{{One closing line: the sponsors' build if the release touches it ([GitHub Sponsors](/sponsor/)), otherwise Discord.}} Questions or a score that renders strangely? Ask on [Discord](https://discord.gg/Vmj8qSuWau) or [open an issue](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues) with the MusicXML file attached.
