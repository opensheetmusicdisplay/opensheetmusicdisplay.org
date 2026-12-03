/** The home page in français (original: src/i18n/en/home.ts). AI draft, native review pending. */
import type en from '../en/home';

export default {
  "seoTitle": "Partitions MusicXML dans le navigateur",
  "description": "OSMD, la bibliothèque open source en TypeScript qui affiche des partitions MusicXML dans le navigateur et sous Node.js. Gratuite (BSD-3), maintenue à Vienne depuis 2016.",
  "kicker": "Open source · MusicXML · TypeScript",
  "h1": "Des partitions pour votre application web, directement depuis MusicXML.",
  "lead": "OpenSheetMusicDisplay (OSMD) affiche du MusicXML dans le navigateur et dans Node.js. Il est gratuit sous licence BSD-3, repose sur VexFlow, et nous le maintenons à Vienne depuis 2016. La partition de cette page, c’est OSMD en direct : zoomez et passez-la en braille gratuitement, ou appuyez sur Lecture pour entendre OSMD Extended, la version que reçoivent nos sponsors.",
  "ctaStart": "Commencer",
  "ctaDemos": "Voir les démos",
  "caption": "Muzio Clementi, Sonatine en do majeur, op. 36 n° 1, premier mouvement.",
  "hero": {
    "version": "Version {version}, publiée le {date}",
    "star": "Mettre une étoile sur GitHub",
    "stars": { "one": "{count} étoile", "other": "{count} étoiles" }
  },
  "stats": {
    "npm": "téléchargements npm, 30 derniers jours",
    "stars": "étoiles sur GitHub",
    "contributors": "contributeurs",
    "sponsors": "sponsors sur GitHub",
    "version": "version actuelle",
    "released": "publiée le {date}"
  },
  "trusted": {
    "h2": "Ils font confiance à OSMD",
    "own": "Nos propres projets"
  },
  "start": {
    "kicker": "Commencer",
    "h2": "Votre première partition en sept lignes.",
    "text": "Installez depuis npm, donnez à OSMD un conteneur et un fichier MusicXML, affichez. Cela fonctionne avec React, Vue, Angular, Svelte ou sans framework, et les types TypeScript sont inclus.",
    "guide": "Lire le guide",
    "api": "Référence de l’API",
    "terminal": "terminal"
  },
  "free": {
    "kicker": "Gratuit et open source",
    "h2": "Dix ans de cas particuliers de gravure, gratuits pour vous.",
    "text": "Tout ce qui figure dans cette liste est dans le paquet npm, sous BSD-3. Chaque carte mène à un endroit où vous pouvez déjà le voir fonctionner.",
    "items": {
      "render": {
        "title": "Du MusicXML à la partition",
        "text": "Chargez du .musicxml ou du .mxl compressé et obtenez un SVG qui s’adapte à la largeur disponible. Dans le navigateur, ou sans navigateur dans Node.js pour les aperçus et l’impression.",
        "link": "La partition en haut de cette page"
      },
      "braille": {
        "title": "Notation musicale braille",
        "text": "Convertissez le même fichier en notation musicale braille pour les personnes aveugles ou malvoyantes. OSMD public le fait depuis la version 2.1.1.",
        "link": "Appuyez sur Braille dans la partition ci-dessus"
      },
      "transpose": {
        "title": "Transposer par intervalle",
        "text": "Transposez par demi-tons, ou par intervalle pour que l’orthographe suive la nouvelle tonalité : un ton plus bas, un la♯ en do majeur devient un sol♯, pas un la♭.",
        "link": "Essayez-le dans la démo publique"
      },
      "pedals": {
        "title": "Indications de pédale",
        "text": "Signes Ped., lignes de pédale et les deux ensemble, prolongés au-delà des changements de système et à l’écart des ligatures sous la portée.",
        "link": "Choisissez « OSMD Function Test - Pedals » dans la démo publique"
      },
      "wavy": {
        "title": "Lignes ondulées",
        "text": "Des lignes de trille qui partent de la note principale, pas d’une note d’agrément qui la précède, et se poursuivent au-delà des changements de système.",
        "link": "Choisissez « OSMD Function Test - Ornaments » dans la démo publique"
      },
      "cursor": {
        "title": "Curseur et couleurs",
        "text": "Parcourez la partition note par note, et coloriez notes, hampes et têtes de notes depuis votre code ou depuis le fichier.",
        "link": "Show et Next sous « Cursor controls » dans la démo publique"
      }
    }
  },
  "sponsor": {
    "kicker": "Pour les sponsors",
    "h2": "Les sponsors font vivre OSMD, et en obtiennent davantage.",
    "text": "OSMD est gratuit parce que des entreprises et des développeurs le sponsorisent. Les sponsors reçoivent OSMD Extended, notre version avec les fonctions ci-dessous, et le support des personnes qui écrivent le code. Les entreprises peuvent choisir une licence entreprise, facturée à l’année, avec une facture.",
    "cta": "Niveaux de sponsoring et licence entreprise",
    "items": {
      "playback": {
        "title": "Lecture",
        "text": "Lecture, pause, tempo, métronome, boucles et un mixeur avec un volume par partie, avec le curseur qui suit la musique. Appuyez sur Lecture ci-dessus pour l’entendre."
      },
      "export": {
        "title": "Export audio",
        "text": "Enregistrez une partition en WAV ou en MP3, générée dans le navigateur avec les mêmes sons que le lecteur."
      },
      "jianpu": {
        "title": "Jianpu",
        "text": "La notation chiffrée pour les lecteurs en Chine et dans toute l’Asie, dans une version d’OSMD Extended qui lui est propre."
      },
      "annotations": {
        "title": "Annotations (accès anticipé)",
        "text": "Des commentaires et des symboles sur la partition, en calques que vous enregistrez et chargez comme fichiers. Chacun reste accroché à son temps dans la mesure quand la mise en page change."
      },
      "native": {
        "title": "OSMD Native",
        "text": "OSMD dans les apps React Native, iOS (Swift) et Android (Kotlin)."
      }
    }
  },
  "showcase": {
    "kicker": "Créé avec OSMD",
    "h2": "Ce que l’on construit avec OSMD.",
    "all": "Tous les projets",
    "noteBefore": "Vous avez créé quelque chose avec OSMD ?",
    "noteLink": "Ajoutez-le par pull request",
    "noteAfter": " : nous l’examinons, le testons et vous envoyons des suggestions avant la mise en ligne."
  },
  "wall": {
    "kicker": "Sponsors",
    "h2": "Les sponsors qui font vivre OSMD.",
    "label": "Sponsors avec logo",
    "link": "Tous les sponsors"
  },
  "custom": {
    "kicker": "Développement sur mesure",
    "h2": "OSMD doit en faire plus ? C’est nous qui le maintenons.",
    "text": "Nous savons où sont les limites d’OSMD et comment les repousser. Des entreprises nous confient des fonctions sur mesure, des intégrations, de l’optimisation des performances, des applications mobiles, la lecture audio et un retour d’entraînement qui compare ce que joue un musicien à la partition.",
    "cta": "Parlez-nous de votre projet"
  },
  "community": {
    "kicker": "Communauté",
    "h2": "Questions, réponses et prochaines étapes.",
    "discord": {
      "title": "Discord",
      "text": "Posez vos questions à l’équipe et aux autres développeurs, montrez ce que vous construisez, découvrez les nouvelles versions en premier."
    },
    "github": {
      "title": "GitHub",
      "text": "Signalez une partition mal affichée, lisez le code, envoyez une pull request."
    },
    "contribute": {
      "title": "Contribuer",
      "text": "Ajoutez votre projet à la vitrine, traduisez ce site ou corrigez un ticket."
    },
    "updates": {
      "h3": "Dernières nouvelles",
      "all": "Tous les articles"
    }
  },
  "compare": {
    "kicker": "Comparatif",
    "h2": "OSMD, VexFlow, Verovio, alphaTab, abcjs.",
    "link": "Comparatif complet avec sources",
    "text": "Cinq bibliothèques open source affichent des partitions dans le navigateur, chacune pour un autre usage. Voici les plus grandes différences ; le comparatif complet relie chaque case à la documentation du projet.",
    "caption": "OSMD comparé à VexFlow, Verovio, alphaTab et abcjs, version courte",
    "rows": {
      "input": "Lit le MusicXML",
      "layout": "Met en page toute une partition à partir d’un fichier",
      "playback": "Lecture audio avec curseur",
      "braille": "Notation musicale braille",
      "license": "Licence"
    }
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'ffa6ccd109fb';
