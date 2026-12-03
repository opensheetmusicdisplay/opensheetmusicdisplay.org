/** The about page in français (original: src/i18n/en/about.ts). AI draft, native review pending. */
import type en from '../en/about';

export default {
  "title": "À propos",
  "seoTitle": "OSMD : équipe, histoire, licences",
  "description": "Qui fait OpenSheetMusicDisplay : PhonicScore à Vienne, qui crée des logiciels de partitions depuis 2012 et OSMD depuis 2016. L’équipe, netidee, les licences, le contact.",
  "kicker": "À propos",
  "h1": "Nous faisons OSMD à Vienne.",
  "lead": "OpenSheetMusicDisplay est développé par PhonicScore GmbH, une petite entreprise de logiciels musicaux. Nous avons construit notre premier lecteur de partitions en 2012 et lancé OSMD en 2016, pour que la prochaine personne qui crée une application de partitions n’ait pas à écrire un moteur de rendu MusicXML à partir de zéro.",
  "toc": {
    "label": "Sur cette page",
    "team": "Équipe",
    "history": "Histoire",
    "netidee": "netidee",
    "licenses": "Licences",
    "contact": "Contact"
  },
  "team": {
    "h2": "Qui le fait",
    "text": "Nous sommes basés à Vienne, et l’équipe de PhonicScore travaille depuis l’Autriche, l’Inde et les États-Unis. Quatre d’entre nous que vous croiserez probablement :",
    "people": {
      "simon": {
        "name": "Simon Schmid",
        "role": "Développeur principal et support aux développeurs, auteur de la plupart des commits d’OSMD."
      },
      "thomas": {
        "name": "Thomas Buchstätter",
        "role": "CEO de PhonicScore. La personne à qui parler pour sponsoriser OSMD ou pour du développement sur mesure."
      },
      "paul": {
        "name": "Paul Deny",
        "role": "Construit OSMD Native : des bibliothèques pour React Native, iOS (Swift) et Android (Kotlin et Compose), qui font partie de ce que reçoivent les sponsors."
      },
      "justin": {
        "name": "Justin Litten",
        "role": "Travaille sur l’écoute pour OSMD, bientôt disponible : elle entend ce que vous jouez et le compare à la partition que vous avez déjà."
      }
    },
    "github": "Profil GitHub",
    "contributors": "Plus toutes les personnes qui ont contribué au code sur GitHub : {contributors} à ce jour.",
    "contributorsLink": "Voir tous les contributeurs"
  },
  "history": {
    "h2": "Histoire",
    "items": [
      { "year": "2012", "text": "PhonicScore est fondée à Vienne et construit son premier lecteur de partitions." },
      { "year": "2016", "text": "Nous lançons OpenSheetMusicDisplay sur GitHub, avec un financement de netidee. Matthias Uiberacker conçoit son architecture. Il dessine les notes avec VexFlow, qu’OSMD embarque encore aujourd’hui sous forme de VexFlow 1.2.93 patché." },
      { "year": "2019", "text": "netidee finance le lecteur audio d’OSMD : la lecture avec un curseur qui suit la musique." },
      { "year": "2020", "text": "OSMD rejoint GitHub Sponsors en décembre. Les sponsors obtiennent un accès anticipé au lecteur audio." },
      { "year": "2021", "text": "OSMD for WordPress est mis en ligne sur WordPress.org : des partitions dans une page WordPress sans écrire de code." },
      { "year": "2025", "text": "netidee finance OSMD Braille, pour rendre les partitions dans le navigateur lisibles par les musiciens aveugles et malvoyants." },
      { "year": "2026", "text": "La sortie en notation musicale braille arrive dans OSMD public en juillet, gratuite sous BSD-3 comme le reste de la bibliothèque." }
    ]
  },
  "netidee": {
    "h2": "Le financement de netidee",
    "text": "netidee, le programme de financement de l’Internet Foundation Austria, finance des projets qui renforcent l’Internet ouvert en Autriche. Il a payé le lancement d’OSMD en 2016, le lecteur audio lors de son appel de 2019 et OSMD Braille lors de son appel de 2025. Sans cette première subvention, OSMD serait aujourd’hui un projet bien plus petit.",
    "post": "Notre article sur la subvention OSMD Braille",
    "audioPlayer": "Le projet du lecteur audio chez netidee (en allemand)",
    "braille": "Le projet OSMD Braille chez netidee (en allemand)"
  },
  "licenses": {
    "h2": "Licences",
    "lead": "En bref : OSMD est gratuit pour tout usage, y compris commercial et en code source fermé. OSMD Extended, la version des sponsors, n’est pas open source. Les détails :",
    "osmd": {
      "h3": "OpenSheetMusicDisplay : BSD-3-Clause",
      "text": "Copyright PhonicScore. Vous pouvez utiliser, modifier et distribuer OSMD dans n’importe quel produit. Conservez la mention de copyright et le texte de la licence avec le code source, reproduisez-les dans la documentation d’un binaire que vous distribuez, et n’utilisez pas notre nom pour promouvoir votre produit sans nous le demander d’abord.",
      "link": "Le fichier de licence"
    },
    "vexflow": {
      "h3": "VexFlow : MIT",
      "text": "OSMD dessine ses notes avec VexFlow 1.2.93 patché. VexFlow est sous licence MIT ; nos patchs se trouvent dans le dépôt d’OSMD.",
      "link": "La licence de VexFlow",
      "patches": "Nos patchs"
    },
    "extended": {
      "h3": "OSMD Extended : pour les sponsors",
      "text": "OSMD Extended, c’est OSMD public plus les ajouts de PhonicScore pour les sponsors, comme le lecteur audio. Il n’est pas open source. Les sponsors l’utilisent selon les conditions du fichier de licence du dépôt des sponsors, et son code source ne doit pas être transmis. Les conditions pour intégrer OSMD Extended dans un produit commercial sont convenues avec nous : écrivez à support@opensheetmusicdisplay.org. Les parties qui viennent d’OSMD public restent sous BSD-3. La partition en direct de ce site utilise cette version.",
      "link": "Ce que reçoivent les sponsors"
    },
    "sounds": {
      "h3": "Sons des instruments",
      "text": "Les échantillons de la partition en direct viennent de midi-js-soundfonts de Benjamin Gleitzman : le piano et le métronome de Musyng Kite (CC BY-SA 3.0), les percussions de FluidR3_GM de Frank Wen (CC BY 3.0).",
      "link": "Sources et licences des fichiers audio"
    },
    "fonts": {
      "h3": "Polices",
      "text": "Poppins pour les titres, Inter pour le texte et Anonymous Pro pour le code, toutes sous SIL Open Font License 1.1 et servies depuis ce site.",
      "link": "La SIL Open Font License"
    },
    "sponsorAccess": "Vous êtes sponsor et cherchez votre accès à OSMD Extended ? Il passe par GitHub :",
    "sponsorAccessLink": "comment fonctionne le sponsoring"
  },
  "contact": {
    "h2": "Contact",
    "items": {
      "usage": { "label": "Une question sur l’utilisation d’OSMD", "text": "Posez-la sur Discord ou dans GitHub Discussions, où la personne suivante trouvera aussi la réponse." },
      "bug": { "label": "Une partition mal affichée", "text": "Ouvrez un ticket sur GitHub et joignez le fichier MusicXML." },
      "business": { "label": "Sponsoring, licences, développement sur mesure, presse", "text": "Écrivez-nous, ou utilisez le formulaire de développement sur mesure." }
    },
    "discord": "Discord",
    "discussions": "GitHub Discussions",
    "issues": "Ouvrir un ticket",
    "form": "Le formulaire de développement sur mesure",
    "company": "PhonicScore GmbH, Vienne.",
    "imprint": "Informations sur la société dans les mentions légales"
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'e1b4c65906e6';
