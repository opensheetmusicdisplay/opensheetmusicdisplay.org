---
title: Add your project to the showcase
seoTitle: "Add your project to Built with OSMD"
description: How to list your app, site or research project in the OpenSheetMusicDisplay showcase with one pull request, what we check, and what you get.
locale: en
permalink: /showcase/submit/
translationKey: showcase-submit
---

# Add your project

The showcase lives in this site's repository on GitHub. Your entry is one Markdown file, a screenshot and your logo, sent as a pull request. We read it, try your project, and answer within the pull request.

## What you need

- A project that is **live and public**: a website, an app in a store, or a repository people can run.
- **OSMD visibly at work**: a screenshot where OSMD's sheet music is on screen, at least 1000 px wide. It goes on your project's page.
- **Your logo**, for your card in the showcase and on the home page: SVG, or PNG at least 192 px high, that reads on a white background. Without one, the card shows your project's name and description only.
- A GitHub account. No account? Write to [support@opensheetmusicdisplay.org](mailto:support@opensheetmusicdisplay.org) and we add it for you.

## Three steps

1. In the repository, copy `src/content/showcase/_template.md` to `src/content/showcase/your-project.md` (lowercase, dashes).
2. Fill in the fields, write a few paragraphs, and put your screenshot and your logo in `src/assets/showcase/`.
3. Open the pull request. The build checks every field and the image size; a red check tells you what to fix.

You can do all of this in the browser: GitHub's "Add file" button creates the file in your own fork and offers to open the pull request.

## What we check

- It runs, and it uses OSMD the way the entry says.
- The text describes the project, not a sales pitch, and makes no claim about OSMD the code doesn't back up.
- Nothing in it needs a login to understand.

## What you get

- A page at `opensheetmusicdisplay.org/showcase/your-project/` with a link to your project.
- A short review from the OSMD team: layout options, performance or accessibility tips we spotted while testing.
- A post about your project on our channels, if you'd like one.

Projects that sponsor OSMD carry a Sponsor badge and come first in their category. We check the links; a project that goes offline comes off the showcase.
