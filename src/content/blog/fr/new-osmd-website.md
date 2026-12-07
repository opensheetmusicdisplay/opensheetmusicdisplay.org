---
title: "Nouveau site d’OSMD : sans WordPress et public sur GitHub"
seoTitle: "Nouveau site d’OSMD : public sur GitHub"
description: "Pourquoi avoir quitté WordPress et ce qu’apporte le nouveau site d’OSMD : site public sur GitHub, doc pour OSMD 3.0, dix langues, vitrine à rejoindre par pull request."
imageAlt: "La nouvelle page d’accueil d’OSMD : le titre « Sheet music for your web app, straight from MusicXML. » à côté de la sonatine de Clementi, affichée en direct par OSMD."
sourceHash: e61cb3815a8d
---

OSMD a un nouveau site. L’ancien a tourné sous WordPress pendant des années : le plus ancien article de ce
blog date de mars 2016, et le site a fait peau neuve en juillet 2021.

WordPress n’était plus assez rapide pour nous. Nous avons donc construit un nouveau site, en pages
statiques générées avec Astro, et repris les démos et 39 articles du blog, aux adresses que vous
connaissez.

Puis nous sommes allés un cran plus loin et avons rendu public le site lui-même. Chaque page, chaque
guide et les tests qui les vérifient se trouvent dans [un seul dépôt sur GitHub](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay.org),
que tout le monde peut lire. Il devient donc facile de participer. Vous avez créé quelque chose avec
OSMD ? Montrez-le-nous : votre projet peut rejoindre la vitrine avec une seule pull request. Vous avez
trouvé une erreur, ou une traduction qui sonne faux ? Envoyez une correction de la même façon.

Voici les autres nouveautés.

## Une documentation écrite pour OSMD 3.0

[OSMD 3.0.0](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/releases/tag/3.0.0)
est sur npm depuis le 21 novembre, et la [documentation](/docs/) suit cette version. Elle commence par
une première partition, puis vous donne un composant pour React, Vue, Angular et Svelte, le curseur,
les options, la transposition, le rendu dans Node.js sans navigateur, et un extrait pour
l’`AGENTS.md` de votre assistant de code. Là où la 2.3.1 se comporte autrement, la page le précise.
Vous faites la mise à jour ? La [FAQ](/docs/faq/#what-changes-when-i-upgrade-from-2x-to-30) liste ce
qui peut demander une modification dans votre code.

Chaque exemple de code des guides est un fichier que notre CI exécute avec le paquet
opensheetmusicdisplay tel qu’il est sur npm. Le 3 décembre, les 23 vérifications ont toutes réussi
avec la 3.0.0, et si une version casse un exemple, la prochaine exécution passe au rouge.

## Une partition en direct sur la page d’accueil

La page d’accueil montre désormais OSMD lui-même : une sonatine de Clementi, affichée en direct, que
vous pouvez zoomer et passer en notation musicale braille. Juste à côté du bouton Lecture, une mention
indique qu’il s’agit d’une fonction pour les sponsors : la lecture est dans OSMD Extended, la version
de nos sponsors, et le paquet npm ne l’a pas. Nous préférons que vous le sachiez avant d’installer.

Les quatre démos sont désormais réunies sur une seule page, [Démos](/demos/) : la
[démo des sponsors](/demos/sponsors-ts-demo/), la [démo jianpu](/demos/jianpu-demo/), la
[démo de notation musicale braille](/demos/braille/) et la
[démo publique](https://opensheetmusicdisplay.github.io/demo/) sur GitHub Pages. Les anciens liens
vers elles, dans les README et les fils de forum, fonctionnent toujours. C’est aussi le cas de
`/feed/` pour votre lecteur de flux.

## OSMD face aux autres, avec une source dans chaque case

On nous demande sans cesse quelle bibliothèque choisir. La page [OSMD face aux autres](/compare/)
place OSMD à côté de VexFlow, Verovio, alphaTab et abcjs sur 13 lignes : formats d’entrée, mise en
page, lecture, notation musicale braille, licence, rendu sans navigateur, tablatures, jianpu
(notation chiffrée) et plus encore.

Nous maintenons l’une des cinq, vous avez donc toutes les raisons de vous méfier. C’est pourquoi
chaque case renvoie à la documentation ou au code du projet lui-même, et pourquoi la page dit
clairement où les autres sont en avance : alphaTab dessine le jianpu et joue les partitions
gratuitement, abcjs les joue gratuitement, et dans OSMD, les deux sont dans la version des sponsors.
Si vous maintenez l’une des quatre autres et qu’une case est fausse, écrivez-nous et nous la
corrigeons sous une semaine.

## Dix langues, documentation comprise

Le site est en anglais, allemand, espagnol, portugais, français, italien, polonais, chinois, japonais
et coréen : la documentation et la FAQ, le comparatif, les démos, la vitrine, la page À propos, ainsi
que les pages Sponsoriser, Développement sur mesure et Communauté. Les pages légales restent en
anglais, et la plus grande partie du blog aussi. Chaque traduction indique la version anglaise à
partir de laquelle elle a été faite, et nos tests échouent quand l’anglais évolue sans elle.

Les traductions ont commencé comme des brouillons générés par IA. Si l’une d’elles est dans votre
langue et qu’une phrase sonne faux, la [page Communauté](/community/) explique comment envoyer une
correction.

## Ce qui manque encore

La licence entreprise de la page Sponsoriser n’a pas encore de paiement en ligne ; en attendant son
ouverture, nous envoyons une facture sur demande. Et le mur des sponsors attend son premier logo. Les
logos y figurent à partir du niveau Music Developer.

## Montrez-nous ce que vous avez construit

Si votre application ou votre site affiche des partitions avec OSMD, nous aimerions beaucoup le voir
dans la [vitrine](/showcase/). Elle compte aujourd’hui douze projets, classés en apprentissage,
entraînement et recherche. La recherche n’a pour l’instant qu’une fiche, la composition et
l’accessibilité aucune. C’est là que nous aimerions le plus avoir de vos nouvelles.

[Voici comment ajouter le vôtre](/showcase/submit/) : un fichier Markdown, une capture d’écran et
votre logo, envoyés sous forme de pull request. Le build vérifie les champs, et nous essayons votre
projet et répondons dans la pull request, souvent avec un conseil ou deux issus de nos tests. Vous
obtenez une page avec un lien vers votre projet. Pas de compte GitHub ? Écrivez à
support@opensheetmusicdisplay.org et nous la créons pour vous.

Nous espérons que le nouveau site vous plaira 🙂
