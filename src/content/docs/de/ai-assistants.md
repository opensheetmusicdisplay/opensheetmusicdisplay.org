---
title: OSMD und Coding-Assistenten
navTitle: Coding-Assistenten
seoTitle: "OSMD mit Claude Code, Cursor und Copilot"
description: "Ein Snippet für die AGENTS.md deines Projekts: So schreiben Claude Code, Cursor, Copilot und andere Coding-Assistenten Code für OSMD 3.0. Dazu llms.txt und Context7."
sourceHash: fca77be1bb31
---

# OSMD und Coding-Assistenten

Ein Coding-Assistent schreibt OSMD-Code aus dem, was er im Training gelesen hat, und das wurde für OSMD 1.x und 2.x geschrieben: 3.0 ist neu. Also ruft er `dispose()` auf, wo 3.0 `destroy()` hat, setzt eine Transposition, die ohne Calculator nichts tut, oder greift zu einer Wiedergabe-API, die das öffentliche OSMD nicht hat. Ein paar Kilobyte in deinem Repository beheben das meiste davon.

## Ein Snippet für AGENTS.md

[agents-snippet.md](/agents-snippet.md) enthält etwa 6 KB Hinweise für die `AGENTS.md` deines Projekts (oder `CLAUDE.md`, oder die Regeldatei deines Editors): laden und darstellen, das Komponentenmuster mit `destroy()`, die Fallstricke aus diesen Anleitungen und den [FAQ](/docs/faq/), wo die Doku liegt und was kostenlos ist und was nicht. Häng es im Ordner deines Projekts mit `curl -sL https://opensheetmusicdisplay.org/agents-snippet.md >> AGENTS.md` an, oder öffne es und kopier, was du brauchst.

Jeder Codeblock darin ist eine Datei aus den Beispielen, die unsere CI gegen das veröffentlichte Paket laufen lässt, dieselben Dateien, die diese Anleitungen zeigen. Das Snippet wird aus ihnen gebaut, also hol es nach einem OSMD-Release neu.

Warum eine Datei in deinem Repository: Der Assistent liest sie jedes Mal, ein Tool oder ein Skill wird dagegen nur aufgerufen, wenn der Assistent daran denkt. In [der Auswertung von Vercel](https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals) eines Agenten mit neuen Next.js-APIs bestand ein 8 KB großer Doku-Index in `AGENTS.md` jede Aufgabe; ein Skill bestand 53 %, genauso viel wie ganz ohne Doku.

## Wenn generierter Code nicht funktioniert

Prüf zuerst diese Punkte; das Snippet enthält jeden davon.

- `render()` aufgerufen, bevor `load()` fertig war. `load()` ist asynchron.
- `osmd.zoom` kleingeschrieben, oder ein neuer `Zoom` ohne ein `render()` danach.
- `osmd.Sheet.Transpose` gesetzt ohne `osmd.TransposeCalculator`: Es passiert nichts.
- Eine Komponente, die nie `destroy()` aufruft: Die alte Instanz behält ihre geladene Partitur und ihren Resize-Observer.
- In Node.js ein benannter Import aus dem Paket: Es ist ein CommonJS-Build, siehe [Darstellen in Node.js](/docs/node/).

## llms.txt und Context7

[llms.txt](/llms.txt) listet jede Seite dieser Website mit ihrer Beschreibung auf, für Assistenten, die danach suchen. Wenn dein Assistent den MCP-Server von [Context7](https://context7.com/) hat, findet er OSMD dort als `/opensheetmusicdisplay/opensheetmusicdisplay`, gelesen aus dem Branch `develop` des Repositorys.

## Kostenlos und OSMD Extended

Alles im Snippet läuft mit dem öffentlichen OSMD, kostenlos unter BSD-3. Der Audio-Player, der Audio-Export, Jianpu und OSMD Native gehören zu OSMD Extended, dem [Sponsoren-Build](/sponsor/), und das Snippet sagt das dem Assistenten.
