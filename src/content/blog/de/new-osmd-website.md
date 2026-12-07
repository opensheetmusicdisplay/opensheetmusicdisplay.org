---
title: "Neue OSMD-Website: weg von WordPress und öffentlich auf GitHub"
seoTitle: "Neue OSMD-Website: öffentlich auf GitHub"
description: "Warum wir WordPress verlassen haben und was die neue OSMD-Website, öffentlich auf GitHub, bringt: Doku für OSMD 3.0, zehn Sprachen und einen Showcase per Pull Request."
imageAlt: "Die neue OSMD-Startseite: die Überschrift „Sheet music for your web app, straight from MusicXML.“ neben der Sonatine von Clementi, live von OSMD dargestellt."
sourceHash: e61cb3815a8d
---

Die OSMD-Website ist neu. Die alte lief jahrelang auf WordPress: Der älteste Beitrag in diesem Blog stammt vom März 2016, und im Juli 2021 bekam die Website ein neues Design.

WordPress war uns nicht mehr schnell genug. Also haben wir eine neue Website aus statischen Seiten mit Astro gebaut und die Demos und 39 Blogbeiträge mitgenommen, unter den Adressen, die du kennst.

Dann sind wir einen Schritt weitergegangen und haben die Website selbst öffentlich gemacht. Jede Seite, jede Anleitung und die Tests, die sie prüfen, liegen in [einem Repository auf GitHub](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay.org), für alle lesbar. Das macht es leicht, mitzumachen. Etwas mit OSMD gebaut? Zeig es uns: Dein Projekt kommt mit einem Pull Request in den Showcase. Einen Fehler gefunden oder eine Übersetzung, die schief klingt? Schick eine Korrektur auf demselben Weg.

Und das ist sonst noch neu.

## Doku, geschrieben für OSMD 3.0

[OSMD 3.0.0](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/releases/tag/3.0.0) ist seit dem 21. November auf npm, und die [Doku](/docs/) zieht mit. Sie beginnt mit einer ersten Partitur und gibt dir dann eine Komponente für React, Vue, Angular und Svelte, den Cursor, die Optionen, das Transponieren, das Darstellen in Node.js ohne Browser und ein Snippet für die `AGENTS.md` deines Coding-Assistenten. Wo sich 2.3.1 anders verhält, sagt es die Seite. Du machst ein Update? Die [FAQ](/docs/faq/#what-changes-when-i-upgrade-from-2x-to-30) listen auf, was in deinem Code eine Änderung brauchen kann.

Jedes Codebeispiel in den Anleitungen ist eine Datei, die unsere CI gegen das Paket opensheetmusicdisplay laufen lässt, so wie es auf npm liegt. Am 3. Dezember liefen alle 23 Checks gegen 3.0.0 erfolgreich durch, und wenn ein Release ein Beispiel kaputt macht, wird der nächste Lauf rot.

## Eine Live-Partitur auf der Startseite

Die Startseite zeigt jetzt OSMD selbst: eine Sonatine von Clementi, live dargestellt, die du zoomen und in Braille-Notenschrift umwandeln kannst. Dass Abspielen eine Sponsor-Funktion ist, steht direkt neben dem Button: Die Wiedergabe steckt in OSMD Extended, unserem Build für Sponsor:innen, und das npm-Paket hat sie nicht. Wir möchten, dass du das erfährst, bevor du installierst.

Die vier Demos teilen sich jetzt eine Seite, [Demos](/demos/): die [Sponsoren-Demo](/demos/sponsors-ts-demo/), die [Jianpu-Demo](/demos/jianpu-demo/), die [Demo Braille-Notenschrift](/demos/braille/) und die [öffentliche Demo](https://opensheetmusicdisplay.github.io/demo/) auf GitHub Pages. Alte Links zu ihnen, in READMEs und Forenthreads, funktionieren weiter. Ebenso `/feed/` für deinen Feedreader.

## OSMD im Vergleich, mit einer Quelle in jeder Zelle

Wir werden immer wieder gefragt, welche Bibliothek man nehmen soll. Die Seite [OSMD im Vergleich](/compare/) stellt OSMD in 13 Zeilen neben VexFlow, Verovio, alphaTab und abcjs: Eingabeformate, Layout, Wiedergabe, Braille-Notenschrift, Lizenz, Darstellung ohne Browser, Tabulatur, Jianpu (Ziffernnotation) und mehr.

Wir pflegen eine der fünf, du hast also allen Grund, misstrauisch zu sein. Darum verlinkt jede Zelle die Dokumentation oder den Code des jeweiligen Projekts, und darum sagt die Seite offen, wo andere vorne liegen: alphaTab zeichnet Jianpu und spielt ab, beides kostenlos, abcjs spielt kostenlos ab, und in OSMD gehört beides zum Build für Sponsor:innen. Wenn du eine der anderen vier pflegst und eine Zelle falsch ist, schreib uns, und wir korrigieren sie innerhalb einer Woche.

## Zehn Sprachen, Doku inklusive

Die Website gibt es auf Englisch, Deutsch, Spanisch, Portugiesisch, Französisch, Italienisch, Polnisch, Chinesisch, Japanisch und Koreanisch: die Doku und die FAQ, den Vergleich, die Demos, den Showcase, „Über uns“ und die Seiten zu Sponsoring, Auftragsentwicklung und Community. Die rechtlichen Seiten bleiben auf Englisch, genauso wie der größte Teil des Blogs. Jede Übersetzung hält fest, aus welcher englischen Fassung sie entstanden ist, und unsere Tests schlagen fehl, wenn das Englische ohne sie weiterzieht.

Die Übersetzungen haben als KI-Entwürfe begonnen. Wenn eine davon in deiner Sprache ist und ein Satz schief klingt, erklärt die [Community-Seite](/community/), wie du eine Korrektur schickst.

## Was noch fehlt

Für die Firmenlizenz auf der Sponsoren-Seite gibt es noch keinen Online-Kauf; bis er startet, schicken wir auf Anfrage eine Rechnung. Und die Sponsorenwand wartet auf ihr erstes Logo. Logos gibt es ab der Stufe Music Developer.

## Zeig uns, was du gebaut hast

Wenn deine App oder Website Noten mit OSMD darstellt, würden wir sie gern im [Showcase](/showcase/) sehen. Heute listet er zwölf Projekte, gruppiert nach Lernen, Üben und Forschung. Forschung hat bisher einen Eintrag, Komposition und Barrierefreiheit keinen. Genau da würden wir am liebsten von dir hören.

[So trägst du deins ein](/showcase/submit/): eine Markdown-Datei, ein Screenshot und dein Logo, eingereicht als Pull Request. Der Build prüft die Felder, und wir probieren dein Projekt aus und antworten im Pull Request, oft mit ein, zwei Tipps aus dem Test. Du bekommst eine Seite mit einem Link zu deinem Projekt. Kein GitHub-Konto? Schreib an support@opensheetmusicdisplay.org, dann tragen wir es für dich ein.

Wir hoffen, die neue Website gefällt dir 🙂
