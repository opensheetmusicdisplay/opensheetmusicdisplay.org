---
title: Privacy policy
seoTitle: "Privacy policy of the OSMD website"
description: "How PhonicScore GmbH handles personal data on opensheetmusicdisplay.org: cookieless statistics, a language cookie, the sponsor screencast and the forms."
locale: en
permalink: /privacy-policy/
translationKey: privacy-policy
---

# Privacy policy

Last updated: December 29, 2026.

This policy explains what happens to personal data when you visit opensheetmusicdisplay.org, write to us, sign up as a sponsor, sign in to watch the sponsor screencast or sign up for the newsletter.

## Who is responsible

The controller is **PhonicScore GmbH**, Assmayergasse 26/3, 1120 Vienna, Austria. For anything about your data, write to [support@opensheetmusicdisplay.org](mailto:support@opensheetmusicdisplay.org).

## What a page loads

Every file a page needs comes from opensheetmusicdisplay.org itself: the page, its fonts, the OSMD library, the sample score, and the instrument sounds the demo plays once you press Play. No page loads fonts, scripts, videos or buttons from Google, GitHub, Discord or any other service. There are three exceptions: the spam check on our forms, three demo pages, and the video of the sponsor screencast once a sponsor has signed in, all described below. The site shows no advertising and has no user accounts or comments.

**The three demo pages.** The [sponsors demo](/demos/sponsors-ts-demo/), the [Jianpu demo](/demos/jianpu-demo/) and the [Music Braille demo](/demos/braille/) run demo builds we made for the earlier version of this site, right in the page. Opening one of these pages loads nothing from other hosts: the piano, woodblock and percussion sounds come from this site. Two things you can do in the sponsors and Jianpu demos load files from other hosts:

- a score with another instrument (a voice or a violin, say) loads that instrument's sounds from gleitz.github.io (GitHub Pages) when the score loads;
- *Export MP3* loads an MP3 encoder from cdn.jsdelivr.net.

The Music Braille demo loads nothing from other hosts. *Open full screen* opens a build on its own page, as the earlier site showed it. There it loads style sheets from cdnjs.cloudflare.com (Cloudflare), unpkg.com and cdn.jsdelivr.net, and fonts from Google Fonts (fonts.googleapis.com and fonts.gstatic.com), as soon as it opens; the instrument sounds from gleitz.github.io when it loads a score; and a script for the PDF from cdnjs.cloudflare.com, or an MP3 encoder from cdn.jsdelivr.net, when you export. The Music Braille build on its own page loads only the style sheets from cdnjs.cloudflare.com and the fonts from Google Fonts.

Each of these hosts receives, with every request, your IP address, your browser's identification and the address of our site (not of the page), and handles them under its own privacy policy, for example [Google's](https://policies.google.com/privacy), [Cloudflare's](https://www.cloudflare.com/privacypolicy/), [jsDelivr's](https://www.jsdelivr.com/terms/privacy-policy-jsdelivr-net) and [GitHub's](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement). Some of them are in the USA. Legal basis: our legitimate interest in showing what OSMD can do (Art. 6(1)(f) GDPR). Every other page, the demo index included, loads nothing from these hosts.

## Visiting the site

- **Hosting.** The site is served by Cloudflare. To deliver a page and protect the site from attacks, Cloudflare processes your IP address, the time, the address you requested, the page you came from and details of your browser. Legal basis: our legitimate interest in a working, secure website (Art. 6(1)(f) GDPR).
- **Visit statistics.** We count visits with Usermaven, without cookies, to see which pages are read and where the site needs work. Your browser sends the address and title of the page, the page you came from, the time and your time zone, your screen and window size, your browser's language and identification (user agent), clicks on links, buttons and form fields and the sending of a form (with the text of what you clicked, never what you type into a field), how far down the page you scrolled (at 25, 50, 75 and 90 percent, and when you leave the page) and when you leave it. The site also counts eight things by name, each with the language of the page: the first press of Play in the live score on a page (with the score's file name), copying a code sample (with the sample's file name), a click on a link to GitHub Sponsors (and whether it was in the header, the page or the footer), the thank-you page of a form (which form), a click on a link to the guide for adding a project to the showcase (and from which page), a visit to the comparison page, a switch to another language in the language menu (to which language), and a sign-up with the newsletter form (never the address you typed). Your browser sends all of this to opensheetmusicdisplay.org under `/um/`, never to Usermaven directly; our server passes it on to Usermaven with your IP address. If your browser sends the Global Privacy Control signal, our server passes none of it on to Usermaven. The site does not read the older Do Not Track setting. Usermaven shortens the IP address before processing it, uses it to work out your approximate location, and tells visits apart by an identifier formed from the shortened address and your browser details, so we see neither who you are nor what you do on other sites. The script sets no cookie and keeps nothing in your browser's storage. Legal basis: our legitimate interest in knowing how the site is used (Art. 6(1)(f) GDPR). You can object at any time (Art. 21 GDPR).
- **Language.** When you arrive at an English page from outside the site (a link elsewhere, a bookmark, the address bar), our server reads the languages your browser asks for and opens the page in the first one we offer; it doesn't store them. If you pick a language in the language menu, your browser keeps that choice in a cookie named `lang` (for example `lang=de`) for one year, so the site opens in that language next time. The cookie holds only the language code, isn't used to recognize you, and is the only cookie our site sets apart from the three of the sponsor screencast's sign-in (see "The sponsor screencast"). You can delete it in your browser at any time. It needs no consent because it is strictly necessary for the choice you made (§ 165 (3) TKG 2021).
- **Light or dark mode.** If you switch between light and dark with the button at the top of the page, your browser keeps that choice ("light" or "dark") in its local storage on your device, so the next page opens the same way. It is never sent to us. Switch back to your system's setting and the entry is removed; you can also delete it in your browser's settings. It needs no consent either (§ 165 (3) TKG 2021).

## The contact form

The form on [custom development](/custom-development/) asks for your first and last name, your email address (twice, to catch typos) and your message, and, if you like, the kind of project and your timeline. If the address you opened our site with carries UTM tags (such as `utm_source=github`, which tell us which link brought you), the form sends them along. When you send it, we store all of this, the language of the page, the time and your browser's identification (user agent) in a database run for us by Cloudflare (Cloudflare D1, in the EU), and your IP address for one day, to accept at most five messages from one address in ten minutes; after that day the address is removed from the stored message. After 30 days we delete the stored message from this database.

We send your name, email address, message, project type, timeline, the UTM tags and the page's language by email, through Postmark, to our support mailbox, which is hosted by Google Workspace; we read and answer it in our helpdesk, Helpwise. The database keeps the message even when that email fails, so no message gets lost.

Your browser keeps two things in its session storage, on your device only, so nothing gets lost on the way: when you press Send, a copy of what you typed, which it puts back if the form comes back with an error, and which the thank-you page deletes; and the UTM tags of the address, so they still reach the form if you look at other pages first. Your browser deletes both when you close the tab.

Before the form is sent, Cloudflare Turnstile checks that a person is sending it. For this check your browser loads Turnstile from challenges.cloudflare.com, and our server asks Cloudflare whether the check passed, passing on your IP address. Turnstile also places an entry in your browser's storage ("cf.turnstile.u"). It disappears at the latest when you clear your browser data. Cloudflare uses what it collects only to tell people from bots; its [Turnstile privacy addendum](https://www.cloudflare.com/turnstile-privacy-policy/) says what that is. A hidden field catches automated messages as well.

Legal basis: steps you asked for before a possible contract (Art. 6(1)(b) GDPR), and our legitimate interest in answering and in keeping spam out (Art. 6(1)(f) GDPR).

## The sponsor sign-up

If you sponsor OSMD on GitHub Sponsors, the [sponsor sign-up form](/github-sponsor-sign-up/) asks for your GitHub username, your email address and, if you like, your Discord username. We store them with the time and your IP address in a Cloudflare D1 database in the EU, and send them (without the IP address) to our support mailbox by email through Postmark, so we can add you to the sponsors' repository on GitHub and to the sponsor channel on Discord, and write to you about your access. Adding you means giving your username to GitHub or Discord, where you already have an account. The stored IP address serves only to accept at most five sign-ups from one address in ten minutes; within the hour after those ten minutes it is removed from the record. After 30 days we delete the sign-up from this database.

The sign-up uses the same spam check as the contact form: Cloudflare Turnstile. Your browser loads it from challenges.cloudflare.com only once you start using the form, and our server asks Cloudflare whether the check passed, passing on your IP address. Turnstile also places an entry in your browser's storage ("cf.turnstile.u"). It disappears at the latest when you clear your browser data. Without a passed check we take no sign-up. A hidden field catches automated sign-ups as well.

Legal basis: providing what your sponsorship includes (Art. 6(1)(b) GDPR), and our legitimate interest in keeping spam out (Art. 6(1)(f) GDPR).

## The sponsor screencast

The video of one screencast, [Codebase overview](/blog/screencast-codebase-overview-typescript/), is for OSMD's sponsors on GitHub. If you press *Sign in with GitHub* there, your browser goes to GitHub, where you sign in (if you aren't signed in already) and allow our app; we ask GitHub for no extra permissions. GitHub sends you back to us with a one-time code, which our server exchanges with GitHub for a short-lived key. With that key our server asks GitHub one question: does this account sponsor OSMD right now, and what is its GitHub user number (we need the number only to let in the few accounts we add by hand, such as our team). Then our server asks GitHub to revoke the key. We store neither the key nor your GitHub name or number. What came of the check is kept only as one word (such as "sponsor" or "not-sponsor") in our server's log at Cloudflare, without your name or number, for at most seven days; the address of the page you land on stays the same whatever the answer, so the address our visit statistics see doesn't carry it, and clicks inside the screencast's box (signing in, signing out) are left out of the visit statistics. Signing in happens on GitHub's site, under [GitHub's privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

Our site sets three cookies for this, all strictly necessary for the sign-in you asked for, so they need no consent (§ 165 (3) TKG 2021):

- `__Host-osmd_sv_state`, while you sign in: a random value that ties GitHub's answer to your browser, so no one else can complete a sign-in for you. It lasts ten minutes at most and is deleted as soon as GitHub sends you back.
- `__Host-osmd_sponsor`, if the check passed: the time it runs out and a signature, nothing about you. It lasts 24 hours; *Sign out* below the video deletes it sooner.
- `__Host-osmd_sv_msg`, if the check didn't pass or didn't work: which message the page should show (not a sponsor, didn't work, or cancelled at GitHub). It lasts 60 seconds at most and is deleted as soon as the page has shown the message.

To accept at most 20 sign-in requests a minute from one address, our server has Cloudflare count them by your IP address; we don't store it.

Only after the check passed does the page load the video player from player.vimeo.com (Vimeo.com, Inc., USA). Vimeo then receives your IP address, your browser's details and the address of our site, and handles them under [its own privacy policy](https://vimeo.com/privacy). We load the player with Vimeo's "do not track" setting (`dnt=1`), which tells it to set no cookies and collect no viewing statistics. Until you have signed in and the check has passed, nothing on the page loads from GitHub or Vimeo.

Legal basis: providing what your sponsorship includes (Art. 6(1)(b) GDPR), and our legitimate interest in keeping the sign-in from being abused (Art. 6(1)(f) GDPR).

## The newsletter

The newsletter tells you when there is a new OSMD release or a new project in the showcase. If you enter your email address in the form at the bottom of a page, our server passes it to Tarvent with the page's language, your IP address and the time. Tarvent then emails you a link, from newsletter<!-- -->@email.opensheetmusicdisplay.org. Only when you click it are you subscribed, and Tarvent records the time and IP address of the click as proof of your consent. If you don't click it, Tarvent sends you the same link once more a day later; after that you get no mail from us, and 30 days after the sign-up we delete your address. A hidden field catches automated sign-ups, and our server uses your IP address to accept at most five sign-ups a minute from one address.

The newsletter form uses the same spam check as the contact form: Cloudflare Turnstile. Your browser loads it from challenges.cloudflare.com only once you start using the form, and our server asks Cloudflare whether the check passed, passing on your IP address. Without a passed check we sign nobody up. Legal basis for this check: our legitimate interest in keeping strangers from signing up other people's addresses (Art. 6(1)(f) GDPR).

Each newsletter counts whether it was opened, through a small image in the email, and which of its links were clicked, through links that pass Tarvent on their way (at links.opensheetmusicdisplay.org), so we see which topics are of use. Legal basis for the newsletter and these counts: your consent (Art. 6(1)(a) GDPR). You can withdraw it at any time with the unsubscribe link in every newsletter or by writing to [support@opensheetmusicdisplay.org](mailto:support@opensheetmusicdisplay.org); this doesn't affect what happened before.

## Links to GitHub, Discord and other sites

Many links lead to other sites: the OSMD repository and GitHub Sponsors on GitHub, the OSMD community on Discord, the package on npm. Nothing from them loads on our pages. When you follow a link, your browser tells the other site only that you came from opensheetmusicdisplay.org, not from which page, and that site's own privacy policy applies, for example [GitHub's](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) and [Discord's](https://discord.com/privacy). Sponsoring through GitHub Sponsors is between you and GitHub; GitHub tells us who sponsors and with which tier. If your sponsorship is public on GitHub, the [sponsor page](/sponsor/) shows your name from your GitHub profile (or your username) with a link to that profile, and from the Music Developer tier up your logo (your GitHub profile picture) with a link to the website on your GitHub profile, or to the profile. A private sponsorship is only counted, never named. We read this from GitHub when we build the site; make your sponsorship private on GitHub, or write to us, and your name and logo leave the page with our next update. Legal basis: providing what your sponsorship includes (Art. 6(1)(b) GDPR).

## Writing to us by email

When you write to [support@opensheetmusicdisplay.org](mailto:support@opensheetmusicdisplay.org), your email reaches the same mailbox and helpdesk as the form. We use your message and contact details to answer. Legal basis: our legitimate interest in answering, or steps towards a contract you asked for (Art. 6(1)(f) or (b) GDPR).

## Who receives data

- **Cloudflare, Inc.**, USA: hosting and delivery of this site, the form's database and the spam check, as our processor.
- **Usermaven Inc.**, Lewes, Delaware, USA: visit statistics, as our processor. Usermaven keeps the data in EU data centers.
- **AC PM LLC** (Postmark, part of ActiveCampaign), Chicago, USA: sends the forms' emails to us, as our processor. Postmark keeps its data in a data center near Chicago and on Amazon Web Services, not in the EU.
- **Google Ireland Limited**, Ireland: hosts our support mailbox (Google Workspace), as our processor.
- **SaaS Labs US, Inc.** (Helpwise), USA: the helpdesk in which we read and answer support mail, as our processor.
- **Tarvent Inc.**, Castle Rock, Colorado, USA: keeps the newsletter's addresses and sends the newsletter, as our processor.
- **GitHub, Inc.**, USA: the sign-in and the sponsor check for the sponsor screencast, under its own responsibility.
- **Vimeo.com, Inc.**, USA: the sponsor screencast's video player, for sponsors who signed in, under its own responsibility.
- **The hosts the three demo pages load from** (described under "What a page loads"): your IP address and browser details with each request, under their own responsibility.
- **Our tax advisers, auditors and lawyers, and authorities**, where the law requires.

We do not sell personal data.

## Transfers outside the EU

Cloudflare may process data in the USA, and Usermaven Inc., AC PM LLC, SaaS Labs US, Inc. and Tarvent Inc. are US companies; Usermaven keeps the statistics in EU data centers. Transfers to the USA rest on the EU-US Data Privacy Framework where the company is certified under it, and otherwise on the EU Standard Contractual Clauses.

GitHub, Inc. and Vimeo.com, Inc., which the sponsor screencast's sign-in and video reach, are US companies too, each responsible for what it receives.

## How long we keep data

- Messages from the contact form, in the form's database, with the language of the page, the time and your browser's identification: 30 days.
- The IP address stored with a message: one day.
- Sponsor sign-ups, in their database: 30 days.
- The IP address stored with a sign-up: ten minutes, then it is removed within the hour.
- Emails, including the email copy of a form message or sign-up, in our support mailbox and helpdesk: as long as we need them to deal with your request.
- The contact form's copy of what you typed, in your browser's session storage: until the thank-you page, or until you close the tab. The UTM tags there: until you close the tab.
- Cloudflare's request data: as briefly as Cloudflare needs it to deliver and protect the site.
- Visit statistics: as long as our Usermaven account is active.
- Newsletter: your address and the proof of your consent until you unsubscribe. After that Tarvent keeps the address marked as unsubscribed, so that you get no more newsletters. A sign-up you never confirm: 30 days.
- The `lang` cookie: one year from your last pick in the language menu, unless you delete it sooner.
- Your light or dark choice: until you switch back or delete it.
- The sponsor screencast's cookies: `__Host-osmd_sv_state` ten minutes at most, `__Host-osmd_sponsor` 24 hours unless you sign out sooner, `__Host-osmd_sv_msg` 60 seconds at most. The GitHub key: never stored; our server asks GitHub to revoke it right after the one question. The outcome of a check, as one word in our server's log: at most seven days.

## Your rights

Under the GDPR you have the right of access (Art. 15), rectification (Art. 16), erasure (Art. 17), restriction of processing (Art. 18), data portability (Art. 20) and objection (Art. 21). Write to [support@opensheetmusicdisplay.org](mailto:support@opensheetmusicdisplay.org); we answer within one month. You can also complain to a data protection authority. In Austria that is the Österreichische Datenschutzbehörde, Barichgasse 40-42, 1030 Vienna, [dsb.gv.at](https://www.dsb.gv.at).

## Changes

We update this policy when the site or the law changes. The date at the top shows the current version.
