---
tagline: "Les violonistes voient quelle corde et quel doigt utiliser en lisant une partition sur iPhone ou iPad."
imageAlt: "La Berceuse de Brahms sur iPad, avec le nom des cordes et les chiffres de doigté sous les notes. La note E4 sélectionnée est indiquée comme premier doigt sur la corde de ré."
sourceHash: b1510414a40b
---

## À propos

Violin Spark aide les violonistes à relier les notes de la portée aux positions des doigts sur l’instrument. Touchez une note pour voir à la fois sa hauteur, la corde et le doigt. Sur la capture d’écran iPad de la *Berceuse de Brahms*, la note E4 mise en évidence se joue avec le premier doigt sur la corde de ré. Dans l’App Store, l’application s’appelle *Violin Fingering: Sheet Music*.

## Comment OSMD y est utilisé

OpenSheetMusicDisplay 2.1.2 grave les partitions MusicXML en SVG. Après chaque mise en page, Violin Spark lit `AbsolutePosition.x` sur chaque note graphique. Il utilise cette coordonnée pour centrer la corde et le doigt sous la tête de note dans un calque SVG séparé, et les limites des portées d’OSMD pour tenir les étiquettes à l’écart de la notation. Les étiquettes restent alignées quand on zoome ou qu’une mesure passe à la ligne suivante.

L’application conserve les doigtés écrits dans le MusicXML et propose une corde et un doigt pour les notes sans doigté dans l’étendue du violon qu’elle prend en charge. Vous pouvez afficher ou masquer les étiquettes dans [l’extrait annoté de *Scarborough Fair*](https://a442.org/#osmd).
