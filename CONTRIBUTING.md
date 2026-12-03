# Contributing to opensheetmusicdisplay.org

This repository is the website. For the library itself, go to
[opensheetmusicdisplay/opensheetmusicdisplay](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay).

## Add your project to the showcase

1. Copy `src/content/showcase/_template.md` to `src/content/showcase/<your-project>.md`
   (lowercase letters, digits and dashes).
2. Fill in every field. The comments in the template list the allowed values.
3. Add two images to `src/assets/showcase/`:
   - **A screenshot** where OSMD's sheet music is visible, at least 1000 px wide (PNG or JPEG,
     under 1 MB). It is the picture on your project's own page and what shows us OSMD at work.
     (Entries we add ourselves for verified projects may come without `image` and `imageAlt`
     when the sheet music is behind a login; a submission always has the screenshot.)
   - **Your logo**: the picture on your card on `/showcase/` and the home page. SVG, or PNG at
     least 192 px high; square or wide both work. It is shown whole, 96 px high, on a white plate
     in light and dark mode, so it has to read on white (a transparent or white background).
     Without a logo, your card shows the greyed-out OSMD mark in its place.
4. Write two or three short paragraphs under "About" and "How it uses OSMD". Describe, don't
   sell; no claims about OSMD the code doesn't back up.
5. Open a pull request with the "Showcase" checklist.

You can do it all in the browser: on GitHub, open `src/content/showcase/`, choose **Add file →
Create new file**, paste the template, then **Add file → Upload files** for the images. GitHub
creates the fork and the branch for you.

The build checks the fields. A maintainer then tries your project and answers in the pull
request, often with suggestions (layout options, performance, accessibility). Please leave
`featured` and `sponsor` out: maintainers set them.

By sending an entry, you allow PhonicScore to show its text and pictures on
opensheetmusicdisplay.org and to keep them in this repository. They stay yours, and we take an
entry out when you ask.

## Fix or translate a page

Every page's words are in files of their own: strings in `src/i18n/<lang>/<page>.ts`, guides in
`src/content/docs/<lang>/`, the FAQ and other pages in `src/content/pages/<lang>/`, showcase entries
in `src/content/showcase/<lang>/`, always at the English file names. A translation only adds files
under its language's folders; a page appears in a language once all its files are there.
`npm run i18n:todo -- <lang>` lists what a language still lacks, and `src/i18n/README.md` has the
rules, the glossary and the checks a translation must pass. After updating a translation from a
changed English file: `npm run i18n:stamp -- <file>`. Small fixes: open a pull request. New
languages: open an issue first, so we can agree on the glossary and a second native speaker for
review.

A fix or a translation you send in a pull request has to be your own work. By sending it, you
give PhonicScore the free and lasting right to use, change and publish it on
opensheetmusicdisplay.org and in this repository, where it becomes part of the site's own text
and code under the terms in `NOTICE.md`.

## Run the site locally

```bash
npm ci
npm run dev
```
