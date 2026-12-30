---
title: Les questions des développeurs sur OSMD
seoTitle: "FAQ : vitesse, VexFlow, limites, React"
description: "Vitesse de rendu d’OSMD, pourquoi un VexFlow 1.2.93 patché, ce qu’il ne fait pas encore, fichiers envoyés, React et Vue, transposition, zoom, synchro audio et vidéo."
sourceHash: 1d71420a7ba8
---

# Les questions des développeurs

Réponses de l’équipe qui maintient OSMD. Rédigé pour OSMD 3.0 et vérifié le 21 novembre 2026 avec la version 3.0.0 publiée ; là où la 2.x se comporte autrement, la réponse le précise. Une question manque ? Posez-la sur [Discord](https://discord.gg/Vmj8qSuWau).

## À quelle vitesse OSMD affiche-t-il une partition ?

<!-- speed-table:start (measured with benchmarks/run.mjs; the rows come from `node run.mjs --summary <results file> --html`) -->

Mesuré le 21 novembre 2026 avec OSMD 3.0.0 depuis npm, dans Google Chrome 158 (headless) sur un MacBook Pro avec Apple M3 Pro (12 cœurs, 36 Go, macOS 27, sur secteur). Pages A4 portrait de 1 000 px de large. La lecture, c’est `load()` avec le fichier déjà téléchargé ; le rendu, c’est `render()`. Cinq sessions de navigateur neuves, chacune avec deux tours d’échauffement puis dix tours mesurés de chaque partition : chaque case est la médiane de ces 50 exécutions en millisecondes, avec l’exécution la plus rapide et la plus lente entre parenthèses.

<!-- An HTML table, not Markdown: on a phone it scrolls inside itself, and tabindex lets a keyboard scroll it. -->
<table tabindex="0">
<caption class="sr-only">Temps de lecture et de rendu de quatre partitions, OSMD 3.0.0, Chrome 158 sur un Apple M3 Pro, mesurés le 21 novembre 2026</caption>
<thead>
<tr><th>Partition</th><th align="right">Mesures</th><th align="right">Pages</th><th align="right">Lecture, ms</th><th align="right">Rendu, ms</th><th align="right">Total, ms</th></tr>
</thead>
<tbody>
<tr><td><a href="https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/data/MuzioClementi_SonatinaOpus36No1_Part1.xml">Clementi, Sonatine op. 36 n° 1, premier mouvement</a></td><td align="right">38</td><td align="right">2</td><td align="right">9 (7 à 13)</td><td align="right">19 (13 à 23)</td><td align="right">28 (21 à 33)</td></tr>
<tr><td><a href="https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/data/Dichterliebe01.xml">Schumann, Dichterliebe n° 1</a></td><td align="right">27</td><td align="right">3</td><td align="right">16 (13 à 20)</td><td align="right">24 (19 à 30)</td><td align="right">41 (33 à 47)</td></tr>
<tr><td><a href="https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/data/ScottJoplin_The_Entertainer.xml">Joplin, The Entertainer</a></td><td align="right">92</td><td align="right">6</td><td align="right">34 (30 à 43)</td><td align="right">38 (32 à 43)</td><td align="right">73 (65 à 83)</td></tr>
<tr><td><a href="https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/data/ActorPreludeSample.xml">Lee Actor, Prelude to a Tragedy (orchestre, 22 parties)</a></td><td align="right">41</td><td align="right">24</td><td align="right">77 (70 à 88)</td><td align="right">149 (139 à 193)</td><td align="right">226 (210 à 267)</td></tr>
</tbody>
</table>

Les partitions sont des fichiers de test du dépôt d’OSMD ; le prélude d’Actor est le plus gros d’entre eux. La première partition après l’ouverture de la page prend plus de temps, pendant que Chrome compile le code d’OSMD : environ 90 ms au lieu de 28 ms pour la sonatine de Clementi, lecture et rendu réunis. C’est ce que les tours d’échauffement laissent de côté. OSMD 2.3.1, mesuré de la même façon, affiche à une milliseconde près aussi vite que ces médianes et met 8 à 11 % plus longtemps pour la lecture. Ces temps valent pour cet ordinateur portable ; le [banc d’essai et chaque exécution](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay.org/tree/main/benchmarks) se trouvent dans le dépôt de ce site, vous pouvez donc mesurer sur votre propre machine.

<!-- speed-table:end -->

Les téléphones sont plus lents : deux à trois fois plus de temps dans nos mesures précédentes. Depuis OSMD 2.0, les skylines qui empêchent les symboles de se chevaucher sont calculées géométriquement au lieu d’être relues depuis un canvas, ce qui a rendu l’affichage 1,8 fois plus rapide en moyenne, et jusqu’à 4 fois selon la partition.

Pour les longues partitions, affichez quelque chose tout de suite : `renderNext()` dessine le lot de mesures suivant et indique jusqu’où il est allé, `enableIncrementalRenderingOnScroll()` l’appelle pendant que l’utilisateur fait défiler la page, et les options `drawFromMeasureNumber` et `drawUpToMeasureNumber` ne dessinent qu’une plage de mesures.

## Pourquoi OSMD dessine-t-il avec un VexFlow 1.2.93 patché ?

Parce que, pour OSMD, les versions plus récentes ne dessinent pas encore mieux, et en changer coûte cher.

VexFlow 4 et 5 apportent un nouveau formateur qui espace davantage les notes. Dans nos tests, beaucoup de partitions sont moins belles avec lui et prennent plus de place, ce qui veut dire plus de systèmes et plus de pages. VexFlow 5 dessine aussi ses symboles avec une police musicale que la page charge à l’exécution, Bravura ou une autre police SMuFL. N’importe quelle police SMuFL fonctionne, un vrai avantage, mais la police doit être là avant que la première note soit dessinée. VexFlow 1.2.93 contient ses symboles sous forme de contours dans son code (la police Gonville, qui reste notre préférée).

Il y a ensuite nos patchs. OSMD 3.0.0 modifie 39 des fichiers source de VexFlow 1.2.93 (`src/VexFlowPatch`, copiés par-dessus les sources de VexFlow avant la compilation d’OSMD), et changer de version voudrait dire porter chacune de ces modifications. Une branche sur VexFlow 4 montre jusqu’où cela va : [pull request #1139](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1139).

Nous restons donc sur notre 1.2.93 patché et corrigeons ce que nous y trouvons. Nous regarderons à nouveau quand un VexFlow plus récent apportera à OSMD un gain net.

Un chiffre que vous croiserez peut-être : nombre des téléchargements npm hebdomadaires de VexFlow portent sur la version 1.2.93. Cela dit peu de choses sur la version de VexFlow que les gens choisissent, car jusqu’à la 2.3.1, chaque installation d’OSMD tirait VexFlow 1.2.93 comme dépendance. VexFlow a toujours été inclus dans le build d’OSMD ; depuis la 3.0, il n’est plus installé avec lui ([pull request #2025](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2025)).

## Que ne fait pas encore OSMD ?

Presque tout le MusicXML courant s’affiche. Ce qui manque, au 21 novembre 2026 :

- Certaines têtes de notes spéciales pour percussions ([ticket #1588](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues/1588), aussi dans les [limitations du README](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay#limitations)).
- Les indications de pédale s’affichent, lignes comme signes, mais la pédale de sostenuto n’est pas encore lue, et le lecteur audio d’OSMD Extended ne joue pas les pédales.

OSMD est un moteur de rendu, pas un éditeur : vous pouvez masquer, colorer ou ignorer des éléments dans le code, mais pas déplacer ni ajouter des notes. Les lignes ondulées, les trémolos entre deux notes et les liaisons d’une portée à l’autre sont arrivés avec OSMD 2.0. Vous avez trouvé une partition mal affichée ? [Ouvrez un ticket](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues) et joignez le fichier.

## Puis-je charger des fichiers envoyés par mes utilisateurs ?

Oui, mais traitez-les comme des fichiers non fiables. `load()` accepte une URL, une chaîne, un `Document` ou un `Blob` (un `File` issu d’un `<input type="file">` en est un), et sa promesse est rejetée avec une `Error` quand le fichier ne peut pas être lu : XML mal formé (avec la ligne et la colonne indiquées par le parseur), fichier qui n’est pas du MusicXML, `.mxl` endommagé. Un fichier en XML valide mais en MusicXML défectueux peut quand même passer `load()` et faire lever une exception à `render()`. Interceptez les deux :

```js
try {
  await osmd.load(file);
  osmd.render();
} catch (error) {
  showError(`We can't show this file: ${error.message}`);
}
```

Les protections d’OSMD contre les fichiers malveillants ne couvrent que deux choses : le blocage de la page (des nombres de plusieurs centaines de chiffres dans un `<duration>` ou un `<divisions>`) et l’épuisement de la mémoire (une valeur énorme dans `<staves>`, `<staff-lines>` ou `<tremolo>`). Les deux sont arrivées avec la 3.0 ([pull request #2008](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2008), [#2009](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2009)) ; en 2.x, certaines erreurs de `load()` étaient levées au lieu d’être rejetées ([#1990](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1990)).

## Comment utiliser OSMD dans React, Vue ou une autre application monopage ?

Créez une instance par conteneur, et appelez `osmd.destroy()` quand le composant disparaît. Cette méthode interrompt un `load()` encore en cours, libère la partition, retire les écouteurs d’OSMD et ses propres éléments, et ne touche pas au reste du conteneur :

```js
// React
useEffect(() => {
  const osmd = new OpenSheetMusicDisplay(containerRef.current);
  osmd.load(url).then(() => osmd.render()).catch((error) => {
    if (error.name !== "AbortError") { // destroy() aborted the load: not an error
      console.error(error);
    }
  });
  return () => osmd.destroy();
}, [url]);
```

Dans Vue, appelez `osmd.destroy()` dans le nettoyage de l’effet qui crée OSMD, comme le fait le guide Vue : Vue exécute aussi ce nettoyage quand le composant est démonté, donc `onUnmounted` n’est pas nécessaire. Après `destroy()`, l’instance a fini de servir : créez-en une nouvelle pour afficher à nouveau une partition. Avec `autoResize` (activé par défaut), OSMD 3.0 ne refait le rendu que lorsque la largeur du conteneur change, pas celle de la fenêtre : un changement de hauteur seul ne redessine pas la partition. `render()` ignore un conteneur masqué.

`destroy()` est nouveau dans la 3.0 ([pull request #1992](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1992)). En 2.x, appelez `osmd.clear()` et `osmd.dispose()`, puis videz vous-même le conteneur.

## Puis-je transposer une partition ?

Oui, dans OSMD public. Définissez un calculateur de transposition, puis le nombre de demi-tons, puis lancez le rendu :

```js
import { OpenSheetMusicDisplay, IntervalTransposeCalculator } from "opensheetmusicdisplay";

osmd.TransposeCalculator = new IntervalTransposeCalculator();
osmd.Sheet.Transpose = 3; // up a minor third
osmd.render();
```

`IntervalTransposeCalculator` déplace chaque note du même intervalle, comme « Transposer chromatiquement » dans MuseScore, si bien qu’une note étrangère à la tonalité garde sa fonction. Le `TransposeCalculator` par défaut ne compte que les demi-tons et orthographie chaque note selon la nouvelle armure : un la♯ en do majeur, transposé d’un ton vers le bas en si♭ majeur, devient un la♭ au lieu d’un sol♯. En 3.0, chaque instance d’OSMD a son propre calculateur ; en 2.x, un seul calculateur était partagé par toutes les instances de la page ([pull request #2002](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2002)).

## Comment zoomer ?

```js
osmd.Zoom = 0.8; // 80 %
osmd.render();
```

`Zoom` avec un Z majuscule, suivi de `render()` : OSMD remet la partition en page, si bien qu’un zoom plus petit fait tenir plus de mesures sur une ligne. En 3.0, le zoom est conservé quand vous chargez une autre partition ; jusqu’à la 2.3.1, `load()` le remettait à 1.

## Puis-je colorer des notes pour donner un retour, en rouge et vert par exemple ?

Oui. Pour des changements instantanés, modifiez directement l’élément SVG d’une note : `osmd.cursor.GNotesUnderCursor()` donne les notes sous le curseur, et le `getSVGGElement()` de chacune donne son dessin. La page du wiki [Exploring the Demo](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/wiki/Exploring-the-Demo) montre comment faire. Pour colorer toute la partition, utilisez les options `coloringMode`, `defaultColorNotehead` et `colorStemsLikeNoteheads`, puis lancez le rendu. Le curseur parcourt la partition note par note, vous savez donc toujours quelles notes sont en cours.

Allumer les touches d’un clavier virtuel n’est pas intégré ; c’est un bon premier projet, ou un travail de [développement sur mesure](/custom-development/).

## Puis-je synchroniser OSMD avec mon propre audio, ma vidéo ou du MIDI ?

Pas directement, mais OSMD vous donne ce qu’il faut. L’itérateur du curseur sait où il se trouve dans la partition et à quel tempo : `osmd.cursor.Iterator.CurrentEnrolledTimestamp` (en rondes, reprises déroulées) et `CurrentBpm`. Avancez le curseur avec `osmd.cursor.next()` chaque fois que l’horloge de votre lecteur dépasse la note suivante. [stringsync](https://github.com/stringsync/stringsync) synchronisait ainsi audio et vidéo avec une version plus ancienne d’OSMD.

OSMD Extended, la [version des sponsors](/sponsor/), a un lecteur audio dont le curseur suit la musique. Si vous avez besoin d’une synchronisation audio et vidéo intégrée, alphaTab la propose : voir [le comparatif d’OSMD](/compare/). Écouter un clavier MIDI ou un microphone et comparer ce qui est joué avec la partition relève du [développement sur mesure](/custom-development/).

## Un lecteur hébergé plutôt qu’une bibliothèque ?

Flat et Soundslice vendent la partition sous forme de service. Vous intégrez leur lecteur dans votre page, vos partitions sont hébergées sur leur plateforme, et vous payez selon le nombre d’utilisateurs qui l’ouvrent chaque mois. Vous obtenez la lecture et, avec Soundslice, une notation synchronisée avec la vidéo, sans rien en construire vous-même.

Une bibliothèque comme OSMD tourne dans votre application, sur vos propres fichiers, hors ligne si vous le voulez, et vous pouvez en lire et en modifier chaque ligne. C’est vous qui construisez le lecteur autour. Le bon choix dépend d’une question : la partition est-elle une fonction de votre produit, ou le produit lui-même ? Les services et leurs prix figurent dans [le comparatif d’OSMD](/compare/).

## De combien de mémoire le lecteur audio a-t-il besoin ?

Les sons coûtent de la mémoire pour chaque instrument de la partition : chargez-les donc quand l’utilisateur appuie sur Lecture, pas à l’ouverture de la page.

## Puis-je remplacer le moteur sonore du lecteur audio ?

Dans OSMD Extended, oui : implémentez l’interface `IAudioPlayer` (`playSound`, `stopSound`, `loadSoundFont` et quelques autres) et passez votre implémentation au constructeur du `PlaybackManager`. Le lecteur par défaut utilise des échantillons SoundFont.

## OSMD gère-t-il les reprises, D.C., D.S. et coda ?

Oui. La mise en page les dessine, et le lecteur audio d’OSMD Extended joue les reprises et les sauts dans l’ordre, avec le curseur qui suit.

## Puis-je afficher la partition sur une seule ligne sans fin, ou en pages ?

Une seule ligne : passez l’option `renderSingleHorizontalStaffline: true` avant de charger la partition. OSMD limite une ligne à 32 767 pixels de large (`EngravingRules.SheetMaximumWidth`, la taille maximale d’un Canvas), si bien qu’une partition très longue continue sur une deuxième ligne.

En pages : définissez l’option `pageFormat`, par exemple `"A4_P"` ou `"Letter_L"`. OSMD empile les pages verticalement ; pour en afficher deux côte à côte, placez vous-même leurs SVG.

## Puis-je modifier une partition après sa lecture, avant son dessin ?

Oui : un module qui implémente `IAfterSheetReadingModule` reçoit la partition après la lecture et avant le rendu. La plupart des autres modifications passent par les options (`IOSMDOptions`) et par `EngravingRules`.

## Qu’est-ce qui change quand je passe de la 2.x à la 3.0 ?

La 3.0 est une version majeure à cause de changements d’API ; elle apporte aussi 31 corrections de bugs, dont beaucoup dans la mise en page. La plupart des applications se mettent à jour sans modification. Ce qui peut en demander une :

- 64 `EngravingRules` qui n’avaient aucun effet ont disparu, par exemple `BeamWidth` et `StemMinLength` : supprimez les lignes qui les définissent ([pull request #2015](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2015)).
- Le calculateur de transposition, la fabrique de symboles et la table des volumes de nuances appartiennent à chaque instance au lieu de toute la page ([#2002](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2002), [#2006](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2006)).
- OSMD journalise via son propre logger, nommé « OSMD » : `setLogLevel()` ne modifie plus le logger racine de loglevel et n’écrit plus dans `localStorage` ([#2003](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2003)).
- OSMD n’ajoute plus `last()`, `contains()` et `clear()` à `Array.prototype` ([#2001](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2001)).
- Les membres obsolètes sont supprimés, dont les options de skyline WebGL ([#2005](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2005)).
- Installer OSMD n’installe plus `vexflow` ni `loglevel`, qui sont de toute façon inclus dans son build : si votre application importe elle-même l’un d’eux, ajoutez-le à votre propre `package.json` ([#2025](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2025)).
- Un `load()` remplacé par un autre `load()`, par `clear()` ou par `dispose()` est rejeté avec une `AbortError` au lieu d’être résolu, si bien que son `.then(() => osmd.render())` ne s’exécute pas ([#1992](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1992)).
- Les erreurs pour une chaîne ou un document XML rejettent la promesse de `load()` au lieu d’être levées, avec de nouveaux messages ([#1990](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1990)).
- `load()` et `clear()` conservent `osmd.Zoom` au lieu de le remettre à 1 ([#1999](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1999)).
- `render()` ne retire du conteneur que les pages d’OSMD, vos propres éléments y restent donc ; avec `autoResize`, OSMD suit la largeur du conteneur, et pas seulement celle de la fenêtre ([#1992](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1992)).
- Nouveau : `destroy()` et l’option `onRender` ([#1992](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1992)).

Les [notes de version de la 3.0.0](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/releases/tag/3.0.0) listent chaque changement incompatible et les corrections de bugs.

## Puis-je utiliser OSMD dans une application commerciale à code fermé ?

Oui. OSMD est sous licence BSD-3-Clause : utilisez-le partout, conservez la mention de licence. OSMD Extended, la version des sponsors, a ses propres conditions, expliquées sur la [page Sponsoriser](/sponsor/).

## MusicXML ou MEI ?

MusicXML est le format qu’échangent les logiciels de notation : MuseScore, Finale, Sibelius et Dorico l’exportent tous. MEI (de la Music Encoding Initiative) est un format XML conçu pour les éditions savantes : il peut consigner les sources, les variantes et les décisions éditoriales, pour lesquelles MusicXML n’a pas d’éléments.

OSMD lit le MusicXML et le `.mxl` compressé. Si vos sources sont en MEI ou en Humdrum, Verovio convient mieux ; il lit aussi le MusicXML. Voir [le comparatif d’OSMD](/compare/).
