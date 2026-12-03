---
title: "OpenSheetMusicDisplay Preview: this is going to happen over the next months"
seoTitle: "OpenSheetMusicDisplay preview (2016)"
date: 2016-03-12T11:23:07Z
modified: 2024-07-04T20:19:23Z
author: "bukaznik"
categories:
  - "Developers"
  - "Engine"
tags: []
description: "MusicXML is the most popular file format to store, archive, publish and share sheet music on the internet."
image: "/media/20240204221603/les_bouquinistes.jpg"
imageAlt: "Old printed sheet music pages clipped to a bookseller’s stall, priced at 15 and 16 euros"
wpId: 619
guid: "http://osmd.osmd.cloud/2016/03/12/opensheetmusicdisplay-preview/"
handEdited: true
---

MusicXML is the most popular file format to store, archive, publish and share sheet music on the internet. It is open-source and supported worldwide by hundreds of applications.

Here is a process visualization of how to make MusicXML files appear as digital sheet music on your screen:

<img src="/media/20240204221558/osmd_process.svg" alt="OpenSheetMusicDisplay JavaScript Engine Process Visualisation" loading="lazy" decoding="async">

We have already developed native Android and iOS apps (PhonicScore lite, please see our [website](http://phonicscore.com/) for more info)in the past for reading and displaying MusicXML with C# and Xamarin.

For our new web app PracticeBird.com we want to build on existing music rendering web technologies. This is where VexFlow comes into play. We love VexFlow, it has just one downside: there is no working MusicXML parser. Thus we decided to build one and open it to the public.

Moreover, we extend the parser’s functionalities and name the whole project ‘Open Sheet Music Display’ – the first open-source sheet music rendering engine that can display your Music XML files on your web page!

The version will read and display sheet music to any screen size. lt will be ready in May.

Later releases will include responsive line breaks, zooming, display of titles and overlays eg. a moving cursor bar when playing audio.

Since we value open source software and community, we will release OpenSheetMusicDisplay under MIT license.

See the timeline for more information on major development steps.

Links:

Please sign up for our newsletter here:\
Follow us on github here: [https://github.com/opensheetmusicdisplay\
](https://github.com/opensheetmusicdisplay)PhonicScore Apps: [http://phonicscore.com](http://phonicscore.com/)
