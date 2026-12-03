/** The community page in français (original: src/i18n/en/community.ts). AI draft, native review pending. */
import type en from '../en/community';

export default {
  "title": "Communauté",
  "seoTitle": "Communauté : Discord, GitHub, vitrine",
  "description": "Où se retrouvent ceux qui construisent avec OpenSheetMusicDisplay : Discord pour les questions, GitHub pour les tickets et pull requests, la vitrine, les traductions.",
  "kicker": "Communauté",
  "h1": "Là où se retrouvent ceux qui construisent avec OSMD.",
  "lead": "Une question, une partition mal affichée, un projet terminé, une phrase de ce site que vous diriez mieux dans votre langue : voici où les apporter.",
  "contributors": {
    "one": "{count} personne a contribué au code d’OSMD sur GitHub.",
    "other": "{count} personnes ont contribué au code d’OSMD sur GitHub."
  },
  "stars": {
    "one": "Le dépôt compte {count} étoile.",
    "other": "Le dépôt compte {count} étoiles."
  },
  "discord": {
    "h2": "Posez vos questions sur Discord",
    "text": "Le moyen le plus rapide d’obtenir une réponse, de notre part ou de quelqu’un qui a résolu le même problème la semaine dernière. Apportez l’extrait MusicXML et les options d’affichage que vous utilisez. Les sponsors ont leur propre salon.",
    "cta": "Rejoindre le Discord"
  },
  "github": {
    "h2": "Travaillez avec nous sur GitHub",
    "lead": "La bibliothèque, ses tickets et ses pull requests se trouvent dans un seul dépôt public.",
    "issues": {
      "title": "Signaler une partition mal affichée",
      "text": "Ouvrez un ticket avec le fichier MusicXML et une capture d’écran. Un vrai fichier nous en apprend plus que n’importe quelle description.",
      "cta": "Ouvrir un ticket"
    },
    "discussions": {
      "title": "Poser une question en public",
      "text": "GitHub Discussions a une catégorie Q&A pour les questions d’utilisation et « Show and tell » pour ce que vous avez construit. Les réponses y restent faciles à retrouver pour la personne suivante.",
      "cta": "Aller aux Discussions"
    },
    "firstIssue": {
      "title": "Corriger quelque chose",
      "text": "Les tickets étiquetés « good first issue » sont petits et bien décrits : une bonne porte d’entrée dans le code. Demandez sur Discord avant de vous lancer dans quelque chose de gros, pour que nous puissions vous orienter au bon endroit.",
      "cta": "Tickets pour débuter"
    }
  },
  "showcase": {
    "h2": "Montrez ce que vous avez construit",
    "text": "Ajoutez votre projet à la vitrine : un fichier Markdown et une capture d’écran dans une pull request. Nous essayons votre projet et répondons dans la pull request.",
    "cta": "Proposer un projet",
    "browse": "Voir la vitrine"
  },
  "translate": {
    "h2": "Traduisez ce site",
    "text": "Nous traduisons ce site dans neuf langues en plus de l’anglais. Les traductions ont commencé comme des brouillons générés par IA, et chacune doit être relue par une personne de langue maternelle. Si l’une d’elles est votre langue, une pull request avec des corrections aide tous les lecteurs qui la parlent. Les textes sont de simples fichiers TypeScript, un dossier par langue, avec un court guide et un glossaire.",
    "cta": "Lire le guide de traduction"
  },
  "sponsor": {
    "h2": "Sponsoriser OSMD",
    "text": "Si OSMD fait gagner du temps à votre entreprise, le sponsoring finance sa maintenance. Les sponsors reçoivent OSMD Extended, la version avec le lecteur audio.",
    "cta": "Sponsoriser OSMD"
  },
  "newsletter": {
    "h2": "Newsletter",
    "text": "Un e-mail à chaque nouvelle version d’OSMD et à chaque nouveau projet dans la Vitrine. Le formulaire d’inscription se trouve en bas de chaque page.",
    "cta": "Aller au formulaire",
    "more": "Autres façons d’être informé des nouvelles versions :",
    "watch": "Sur GitHub : Watch sur le dépôt, choisissez Custom, puis Releases.",
    "feed": "Dans votre lecteur de flux : le flux des versions.",
    "discord": "Sur Discord, où nous publions les nouvelles."
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '71b5b2c5c5d1';
