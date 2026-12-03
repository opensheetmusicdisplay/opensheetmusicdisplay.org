---
title: Ajoutez votre projet à la vitrine
seoTitle: "Ajouter un projet à « Créé avec OSMD »"
description: "Inscrire votre app, votre site ou votre projet de recherche dans la vitrine d’OpenSheetMusicDisplay par une pull request : ce que nous vérifions, ce que vous obtenez."
sourceHash: f3b1f6b62006
---

# Ajoutez votre projet

La vitrine se trouve dans le dépôt de ce site sur GitHub. Votre fiche, c’est un fichier Markdown, une capture d’écran et votre logo, envoyés sous forme de pull request. Nous la lisons, essayons votre projet et répondons dans la pull request.

## Ce qu’il vous faut

- Un projet **en ligne et public** : un site web, une application dans une boutique d’applications, ou un dépôt que l’on peut exécuter.
- **OSMD visiblement à l’œuvre** : une capture d’écran où l’on voit la partition affichée par OSMD, d’au moins 1 000 px de large. Elle figure sur la page de votre projet.
- **Votre logo**, pour votre carte dans la vitrine et sur la page d’accueil : en SVG, ou en PNG d’au moins 192 px de haut, lisible sur fond blanc. Sans logo, la carte n’affiche que le nom et la description de votre projet.
- Un compte GitHub. Pas de compte ? Écrivez à [support@opensheetmusicdisplay.org](mailto:support@opensheetmusicdisplay.org) et nous l’ajoutons pour vous.

## Trois étapes

1. Dans le dépôt, copiez `src/content/showcase/_template.md` vers `src/content/showcase/your-project.md` (en minuscules, avec des traits d’union).
2. Remplissez les champs, écrivez quelques paragraphes, et placez votre capture d’écran et votre logo dans `src/assets/showcase/`.
3. Ouvrez la pull request. Le build vérifie chaque champ et la taille de l’image ; un contrôle en rouge vous indique ce qu’il faut corriger.

Vous pouvez tout faire dans le navigateur : le bouton « Add file » de GitHub crée le fichier dans votre propre fork et propose d’ouvrir la pull request.

## Ce que nous vérifions

- Le projet fonctionne, et il utilise OSMD comme la fiche le dit.
- Le texte décrit le projet, sans argumentaire de vente, et n’affirme rien sur OSMD que le code ne confirme pas.
- Rien dans la fiche ne demande de se connecter pour être compris.

## Ce que vous obtenez

- Une page à l’adresse `opensheetmusicdisplay.org/showcase/your-project/` avec un lien vers votre projet.
- Un court retour de l’équipe OSMD : options de mise en page, conseils de performance ou d’accessibilité repérés pendant nos tests.
- Une publication consacrée à votre projet sur nos canaux, si vous le souhaitez.

Les projets qui sponsorisent OSMD portent un badge Sponsor et apparaissent en premier dans leur catégorie. Nous vérifions les liens ; un projet qui n’est plus en ligne est retiré de la vitrine.
