/** The sponsor page in français (original: src/i18n/en/sponsor.ts). AI draft, native review pending. */
import type en from '../en/sponsor';

export default {
  "seoTitle": "Sponsorisez OSMD, recevez OSMD Extended",
  "description": "Financez OpenSheetMusicDisplay et recevez OSMD Extended : lecture, export audio, jianpu, annotations, OSMD Native. Entreprises : licence annuelle sur facture.",
  "hero": {
    "kicker": "Sponsoriser OSMD",
    "h1": "Gardez OSMD gratuit, et recevez ce qui ne l’est pas.",
    "sponsors": {
      "one": "OSMD est gratuit parce que {count} entreprise ou développeur le sponsorise en ce moment sur GitHub.",
      "other": "OSMD est gratuit parce que {count} entreprises et développeurs le sponsorisent en ce moment sur GitHub."
    },
    "lead": "Chaque sponsoring finance le développement. À partir de {price_enthusiast} par mois, il vous donne aussi OSMD Extended, la version qui joue la partition de cette page.",
    "ctaSponsor": "Sponsoriser sur GitHub",
    "ctaLicense": "Licence pour les entreprises",
    "caption": "Muzio Clementi, Sonatine en do majeur, op. 36 n° 1. Appuyez sur Lecture pour entendre OSMD Extended."
  },
  "features": {
    "kicker": "OSMD Extended",
    "h2": "Ce que reçoivent les sponsors",
    "intro": "OSMD Extended, c’est OSMD public avec en plus les éléments ci-dessous. Il vient du dépôt des sponsors sur GitHub, et le code écrit pour OSMD public y fonctionne sans modification.",
    "items": [
      {
        "title": "Lecture",
        "text": "La partition ci-dessus est jouée par ce lecteur : lecture, pause, tempo et métronome, avec un curseur qui suit la musique. Les sons se chargent quand vous appuyez sur Lecture, pas avant.",
        "note": "À essayer ci-dessus"
      },
      {
        "title": "Export audio (WAV, MP3)",
        "text": "Transformez la lecture d’une partition en fichier WAV ou MP3 dans le navigateur, avec les instruments du lecteur. L’encodeur MP3 ne se charge que lorsque quelqu’un exporte.",
        "note": ""
      },
      {
        "title": "Jianpu",
        "text": "Le jianpu (notation chiffrée) à partir du même fichier MusicXML, avec lecture. Il se trouve sur une branche à part du dépôt des sponsors.",
        "note": ""
      },
      {
        "title": "Annotations",
        "text": "Des commentaires et des symboles par-dessus la partition, en calques que vous enregistrez et chargez comme fichiers XML, avec un menu pour les ajouter et les modifier.",
        "note": "Accès anticipé"
      },
      {
        "title": "OSMD Native",
        "text": "OSMD dans les applications natives : des bibliothèques pour React Native, iOS (Swift) et Android (Kotlin et Compose).",
        "note": ""
      }
    ],
    "free": "Gratuit pour tous dans OSMD public : indications de pédale, lignes ondulées, transposition par intervalle et notation musicale braille (le bouton Braille sur la partition ci-dessus)."
  },
  "tiers": {
    "h2": "Niveaux",
    "note": "Par mois, en dollars US, via GitHub Sponsors. Chaque niveau comprend ceux qui le précèdent. Tels qu’affichés sur GitHub le {date}.",
    "perMonth": "/ mois",
    "cta": "Choisir un niveau sur GitHub",
    "signupBefore": "Vous êtes déjà sponsor ?",
    "signupLink": "Inscrivez-vous ici",
    "signupAfter": " pour que nous vous ajoutions au dépôt et au salon des sponsors sur Discord.",
    "enthusiast": {
      "name": "Music Enthusiast",
      "forWhom": "Développeurs à titre individuel",
      "perks": [
        "OSMD Extended : lecture, export audio (WAV, MP3), jianpu, annotations (accès anticipé) et OSMD Native (React Native, iOS, Android)",
        "Le dépôt des sponsors sur GitHub, où vous ouvrez vos tickets",
        "Le salon des sponsors sur Discord",
        "Votre nom sur ce site, si vous le souhaitez",
        "Un t-shirt OSMD, des autocollants et une carte postale de Vienne"
      ]
    },
    "generous": {
      "name": "Generous Enthusiast",
      "forWhom": "Développeurs qui veulent donner davantage",
      "perks": ["Votre nom parmi les soutiens généreux sur ce site, si vous le souhaitez"]
    },
    "developer": {
      "name": "Music Developer",
      "forWhom": "Petites équipes qui créent un produit avec OSMD",
      "perks": ["Le salon des développeurs sur Discord", "Votre logo, avec un lien, sur ce site"]
    },
    "business": {
      "name": "Business / Agency",
      "forWhom": "Entreprises et agences qui veulent un support direct de nos développeurs",
      "perks": [
        "1,5 heure de support par mois avec nos développeurs, en visioconférence",
        "Votre propre salon de support privé sur Discord",
        "Priorité pour la correction de vos bugs",
        "Un grand logo avec un lien sur ce site"
      ]
    },
    "maestro": {
      "name": "Maestro",
      "forWhom": "Entreprises qui développent sur OSMD",
      "perks": ["3 heures de support par mois en visioconférence (les heures non utilisées ne sont pas reportées)", "Un regard sur la feuille de route d’OSMD, et voix au chapitre sur ses priorités"]
    },
    "fund": {
      "name": "Developer Fund",
      "forWhom": "Entreprises qui ont besoin qu’OSMD grandisse avec elles",
      "perks": ["Du temps de développement consacré à ce dont vos projets ont besoin", "Un support individuel régulier par nos développeurs"]
    }
  },
  "license": {
    "kicker": "Pour les entreprises",
    "h2": "La licence OSMD Extended",
    "text": "Les entreprises achètent OSMD Extended sous forme de licence, facturée à l’année, avec une facture. Vous recevez le même OSMD Extended que celui compris dans les niveaux.",
    "button": "Paiement en ligne à venir",
    "until": "En attendant l’ouverture du paiement en ligne, nous envoyons une facture sur demande :"
  },
  "wall": {
    "h2": "Nos sponsors",
    "count": {
      "one": "{count} sponsor soutient OSMD sur GitHub aujourd’hui.",
      "other": "{count} sponsors soutiennent OSMD sur GitHub aujourd’hui."
    },
    "text": "À partir du niveau Music Developer, le logo d’un sponsor figure sur cette page avec un lien ; à partir de Business / Agency, en grand.",
    "label": "Sponsors avec logo",
    "empty": "Les sponsors à partir du niveau Music Developer ({price_developer} par mois) ont ici leur logo avec un lien.",
    "asOf": "Données lues sur GitHub Sponsors le {date}."
  },
  "names": {
    "h3": "Sponsors publics",
    "intro": "Chaque sponsor public d’OSMD sur GitHub, quel que soit le niveau, avec un lien vers son profil GitHub."
  },
  "custom": {
    "h2": "Besoin de plus qu’un niveau ?",
    "text": "Une fonction qu’OSMD n’a pas encore, ou une intégration dont vous avez besoin pour une date précise : nous nous en chargeons pour vous sous forme de projet, avec un périmètre fixe et une estimation écrite.",
    "cta": "Développement sur mesure"
  },
  "faq": {
    "h2": "Les questions des entreprises",
    "items": [
      {
        "q": "Que reçoivent les sponsors ?",
        "a": "À partir de {price_enthusiast} par mois : OSMD Extended dans le dépôt des sponsors sur GitHub, et le salon des sponsors sur Discord. Les niveaux supérieurs ajoutent le salon des développeurs, des heures de support en visioconférence, la priorité pour vos bugs et votre logo sur cette page.",
        "link": "",
        "linkText": ""
      },
      {
        "q": "Pouvons-nous intégrer OSMD Extended dans notre produit ?",
        "a": "Un sponsoring vous donne accès au dépôt des sponsors et à ses builds. Les conditions pour intégrer OSMD Extended dans un produit commercial sont convenues avec nous : écrivez à {email}.",
        "link": "",
        "linkText": ""
      },
      {
        "q": "Pouvons-nous payer sur facture ?",
        "a": "Sur GitHub Sponsors, c’est GitHub qui vous facture et vous envoie les reçus. Pour une facture, prenez la licence entreprise : en attendant l’ouverture de son paiement en ligne, écrivez à {email} et nous vous en envoyons une.",
        "link": "",
        "linkText": ""
      },
      {
        "q": "Comment résilier ?",
        "a": "Un sponsoring se résilie sur GitHub, à tout moment, dans les paramètres de votre sponsoring. Pour la licence entreprise, écrivez à {email}.",
        "link": "",
        "linkText": ""
      },
      {
        "q": "Que se passe-t-il quand un sponsoring ou une licence prend fin ?",
        "a": "L’accès prend fin quand le sponsoring ou la licence prend fin : le dépôt des sponsors, ses mises à jour et les salons des sponsors sur Discord. Un sponsoring résilié sur GitHub reste actif jusqu’à votre prochaine date de facturation et prend fin à ce moment-là.",
        "link": "https://docs.github.com/fr/billing/how-tos/pay-third-parties/cancel-sponsorship",
        "linkText": "Résilier un sponsoring, dans la documentation de GitHub"
      },
      {
        "q": "Où les sponsors signalent-ils les bugs ?",
        "a": "Sous forme de tickets dans le dépôt des sponsors sur GitHub, dès le premier niveau. Nous y répondons. Les bugs d’OSMD public vont dans son suivi de tickets public.",
        "link": "https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues",
        "linkText": "Tickets d’OSMD public"
      },
      {
        "q": "Comment obtenir l’accès après avoir sponsorisé ?",
        "a": "Remplissez le court formulaire d’inscription avec votre nom d’utilisateur GitHub, votre nom d’utilisateur Discord et une adresse e-mail. Nous vous ajoutons au dépôt et au salon des sponsors.",
        "link": "/github-sponsor-sign-up/",
        "linkText": "Inscription des sponsors"
      }
    ]
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '8731b5c35cf2';
