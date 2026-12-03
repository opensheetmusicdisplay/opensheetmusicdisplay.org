---
title: "Performance Mode – WP Premium Feature Highlight"
seoTitle: "WP Premium's Performance Mode (2022)"
date: 2022-03-20T15:58:00Z
modified: 2024-07-04T20:19:17Z
author: "justin"
categories:
  - "Premium"
  - "WordPress"
tags: []
description: "Performance mode no longer exists in OSMD; we keep this post as it was written. It showed the faster rendering option in the WordPress plugin's Premium version."
image: "/media/20240204221518/OSMD-Performance-mode.png"
imageAlt: "Performance mode, next to a rocket"
wpId: 3726
guid: "https://opensheetmusicdisplay.org/?p=3726"
handEdited: true
---

**Note, November 27, 2026:** performance mode no longer exists in OSMD. We keep this post as it was written.

### Overview

“Performance Mode” was introduced exclusively for our Github sponsors and Premium WordPress users.

It uses a faster algorithm to render the music sheet, resulting in up to 3x less rendering time. This is especially noticeable in larger sheets, e.g.: Sheets with more instruments or parts, that are also longer than 8-10 A4 pages.\
The complexity of the sheet also has an effect; For example, in our testing, rendering the Brandenburg Concerto No. 2, Movement 1 full score takes ~20 seconds without performance mode. With it, we get down to 14 seconds.\
But rendering a sheet with less fugal note runs (though still long with a large number of instruments) such as Lee Actor’s “Prelude To A Tragedy”, we’ve been able to go from 15 seconds to 4.5.

### Usage

#### Block

Performance Mode is a cinch to use: Simply enable it via the Checkbox under “Premium Options” for the block:

<figure>
<a href="https://www.youtube.com/watch?v=KzdMs_zb7MA"><img src="/media/video-posters/KzdMs_zb7MA.jpg" alt="Enable Performance Mode - Block" loading="lazy" decoding="async"></a>
<figcaption><a href="https://www.youtube.com/watch?v=KzdMs_zb7MA">Watch on YouTube: Enable Performance Mode - Block</a></figcaption>
</figure>

#### Shortcode

You can also set the attribute ‘renderWithPerformanceMode’ to true for the shortcode:

<figure>
<a href="https://www.youtube.com/watch?v=yX6-YzWUgEI"><img src="/media/video-posters/yX6-YzWUgEI.jpg" alt="Enable Performance Mode - Shortcode" loading="lazy" decoding="async"></a>
<figcaption><a href="https://www.youtube.com/watch?v=yX6-YzWUgEI">Watch on YouTube: Enable Performance Mode - Shortcode</a></figcaption>
</figure>

### Comparison

Finally, here’s a brief comparison of the time it takes to render with and without performance mode, using a large piece:

<figure>
<a href="https://www.youtube.com/watch?v=VRJT98DjqVE"><img src="/media/video-posters/VRJT98DjqVE.jpg" alt="Performance Mode Demo - OSMD Premium Feature" loading="lazy" decoding="async"></a>
<figcaption><a href="https://www.youtube.com/watch?v=VRJT98DjqVE">Watch on YouTube: Performance Mode Demo - OSMD Premium Feature</a></figcaption>
</figure>

### Let’s stay in touch

Other than new upgrades and plugins we’re very busy with making new content and screencasts about OSMD and sheet music in general. Join our **[Discord channel](http://osmd.org/discord)** to meet other sheet music devs or showcase your projects. You can also [**become a sponsor**](http://osmd.org/sponsor) to get exclusive goodies and early releases to our builds like the audio player, or just try the **[OSMD demos](/demos/)**.
