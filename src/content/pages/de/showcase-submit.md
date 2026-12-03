---
title: Trag dein Projekt im Showcase ein
seoTitle: "Projekt eintragen: Gebaut mit OSMD"
description: So trägst du deine App, Website oder dein Forschungsprojekt mit einem Pull Request im Showcase von OpenSheetMusicDisplay ein, was wir prüfen und was du bekommst.
sourceHash: f3b1f6b62006
---

# Trag dein Projekt ein

Der Showcase liegt im Repository dieser Website auf GitHub. Dein Eintrag ist eine Markdown-Datei, ein Screenshot und dein Logo, eingereicht als Pull Request. Wir lesen ihn, probieren dein Projekt aus und antworten im Pull Request.

## Was du brauchst

- Ein Projekt, das **online und öffentlich** ist: eine Website, eine App in einem Store oder ein Repository, das andere laufen lassen können.
- **OSMD sichtbar im Einsatz**: einen Screenshot, auf dem die Noten von OSMD zu sehen sind, mindestens 1000 px breit. Er kommt auf die Seite deines Projekts.
- **Dein Logo**, für deine Karte im Showcase und auf der Startseite: SVG oder PNG mit mindestens 192 px Höhe, gut lesbar auf weißem Hintergrund. Ohne Logo zeigt die Karte nur den Namen und die Beschreibung deines Projekts.
- Ein GitHub-Konto. Kein Konto? Schreib an [support@opensheetmusicdisplay.org](mailto:support@opensheetmusicdisplay.org), dann tragen wir es für dich ein.

## Drei Schritte

1. Kopier im Repository `src/content/showcase/_template.md` nach `src/content/showcase/your-project.md` (Kleinbuchstaben, Bindestriche).
2. Füll die Felder aus, schreib ein paar Absätze und leg deinen Screenshot und dein Logo in `src/assets/showcase/`.
3. Öffne den Pull Request. Der Build prüft jedes Feld und die Bildgröße; ein roter Check sagt dir, was du korrigieren musst.

Das alles geht auch im Browser: Der Button „Add file“ von GitHub legt die Datei in deinem eigenen Fork an und bietet dir an, den Pull Request zu öffnen.

## Was wir prüfen

- Es läuft, und es nutzt OSMD so, wie der Eintrag sagt.
- Der Text beschreibt das Projekt, statt es zu verkaufen, und behauptet nichts über OSMD, was der Code nicht belegt.
- Nichts darin braucht ein Login, um verstanden zu werden.

## Was du bekommst

- Eine Seite unter `opensheetmusicdisplay.org/showcase/your-project/` mit einem Link zu deinem Projekt.
- Ein kurzes Review vom OSMD-Team: Tipps zu Layout-Optionen, Performance oder Barrierefreiheit, die uns beim Testen aufgefallen sind.
- Einen Beitrag über dein Projekt auf unseren Kanälen, wenn du einen möchtest.

Projekte, die OSMD sponsern, tragen ein Sponsor-Badge und stehen in ihrer Kategorie zuerst. Wir prüfen die Links; ein Projekt, das offline geht, kommt aus dem Showcase heraus.
