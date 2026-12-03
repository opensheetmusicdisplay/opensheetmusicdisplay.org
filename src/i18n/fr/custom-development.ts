/**
 * The custom development page, its thank-you page and the "hire us" block in français
 * (original: src/i18n/en/custom-development.ts). AI draft, native review pending.
 * The form's option values stay English: they are what the form sends.
 */
import type en from '../en/custom-development';

export default {
  "seoTitle": "Développement sur mesure : l’équipe OSMD",
  "title": "Développement sur mesure",
  "description": "L’équipe qui maintient OpenSheetMusicDisplay développe ce qu’OSMD ne fait pas encore : notation, intégrations, vitesse, apps mobiles, lecture, retour d’entraînement.",
  "kicker": "Développement sur mesure",
  "h1": "Nous maintenons OSMD. Confiez-nous ce qu’il ne sait pas encore faire.",
  "lead": "La plupart des entreprises qui nous écrivent utilisent déjà OSMD et se sont heurtées à une limite : un cas particulier de notation, une partition qui s’affiche trop lentement, une fonction que personne n’a encore développée. Nous sommes {company} à Vienne, l’équipe derrière OSMD depuis 2016, et construire sur OSMD, c’est notre travail de tous les jours.",
  "cta": "Parlez-nous de votre projet",
  "offers": {
    "h2": "Ce que nous développons pour les entreprises",
    "items": [
      {
        "title": "Les fonctions qui manquent à OSMD",
        "text": "Un élément de notation, une règle de mise en page, un export dont votre produit a besoin. Nous le développons dans le code même d’OSMD, et quand cela sert à tous, il entre dans OSMD lui-même : vous n’avez pas de copie modifiée à maintenir."
      },
      {
        "title": "Intégrations",
        "text": "OSMD dans votre application React, Vue ou Angular, dans un web component, ou sur un serveur qui génère des images avec Node.js, sans navigateur. Nous l’adaptons à vos données, à votre mise en page et aux appareils de vos utilisateurs."
      },
      {
        "title": "Performances",
        "text": "Nous profilons vos vraies partitions et corrigeons ce qui est lent. Une correction récente dans OSMD public : dans Firefox, masquer puis réafficher les 2 945 notes d’une partition de test prenait 5,2 secondes, et ne prend plus que 10 millisecondes ({link})."
      },
      {
        "title": "Applications mobiles",
        "text": "Des applications iOS et Android centrées sur la partition. Nous publions les nôtres depuis 2015, et OSMD Native, qui fait partie de la version des sponsors, apporte OSMD aux projets React Native, iOS et Android."
      },
      {
        "title": "Lecture",
        "text": "Le lecteur audio d’OSMD Extended, la version des sponsors, joue la partition pendant qu’un curseur la suit, et exporte en WAV et en MP3. Nous l’adaptons à vos sons et à votre interface."
      },
      {
        "title": "Retour d’entraînement",
        "text": "Une application qui écoute pendant que quelqu’un joue et vérifie chaque note par rapport à la partition qu’il a sous les yeux : hauteur et rythme. Elle compare le jeu à un fichier MusicXML existant ; elle ne crée pas de partition à partir de l’audio."
      }
    ],
    "linkLabel": "pull request #1879"
  },
  "cases": {
    "h2": "Quatre projets que nous avons réalisés",
    "intro": "Voici ce que nous avons construit pour quatre de nos clients.",
    "factsLabel": "En chiffres",
    "items": [
      {
        "label": "Pour OKTAV, un service de partitions numériques",
        "title": "Des versions pour débutants d’un catalogue de piano, écrites par un agent IA",
        "text": "Le service voulait des versions plus faciles de ses morceaux de piano sans arranger chacun à la main. Nous avons construit un agent IA qui lit une partition MusicXML et en écrit une plus simple, mesure par mesure : la mélodie reste, l’harmonie suit l’original, et les règles du service pour les morceaux de débutants sont respectées, par exemple des tonalités avec peu d’altérations, pas de n-olets et au plus trois notes à la fois par main. Un rédacteur peut intervenir en cours de traitement. OSMD affiche l’original et la version simplifiée côte à côte et joue les deux.",
        "facts": ["36 outils MusicXML avec lesquels l’agent travaille", "11 contrôles que chaque résultat passe avant l’export", "228 tests automatisés"]
      },
      {
        "label": "Pour MyGroove, une application d’apprentissage musical",
        "title": "Un retour sur ce que jouent les élèves, sur six instruments",
        "text": "Les élèves jouent en suivant la partition, et l’application leur indique quelles notes ils ont bien jouées. Depuis 2022, nous développons la reconnaissance qui est derrière : elle écoute clavier, batterie, basse, guitare, voix et percussions, et compare ce qu’elle entend à la partition, note par note. Pour la batterie, les percussions et la guitare, nous avons entraîné nos propres modèles, et en 2025 nous avons ajouté les flas.",
        "facts": ["6 instruments", "Depuis 2022", "Nos propres modèles pour la batterie, les percussions et la guitare"]
      },
      {
        "label": "Pour Parsons Music, une entreprise musicale de Hong Kong",
        "title": "Le jianpu à partir du même MusicXML",
        "text": "Le client avait besoin du jianpu, la notation chiffrée, à partir des mêmes fichiers MusicXML qui lui donnent la notation sur portée. Nous l’avons intégré à OSMD : des chiffres pour les degrés de la gamme, des points pour l’octave, des soulignements pour les croches et les doubles croches, la tonalité notée « 1 = C », les articulations au-dessus des chiffres, et la lecture par le lecteur audio des sponsors. Il fait partie d’OSMD Extended, donc chaque sponsor l’a aussi.",
        "facts": ["Dans OSMD Extended depuis 2024", "34 partitions de test pour sa gravure"]
      },
      {
        "label": "Pour MARSCHPAT, des partitions numériques pour orchestres d’harmonie",
        "title": "Des parties d’harmonie sur liseuses E-Ink",
        "text": "MARSCHPAT gère les partitions d’un orchestre et affiche à chaque musicien sa partie sur une liseuse E-Ink, une tablette ou un téléphone. En 2020, nous avons construit le rendu pour ce système : une mise en page adaptée à la musique d’harmonie, et du MusicXML transformé en images finales pour des liseuses E-Ink de différentes tailles et pour téléphones et tablettes, chaque partie ajustée à l’écran qui l’affichait. Nous avons aussi adapté la lecture à la musique d’harmonie, à ses articulations et à ses sons, pour que chef et musiciens puissent écouter une pièce pendant qu’ils la préparaient."
      }
    ]
  },
  "process": {
    "h2": "Le déroulement d’un projet",
    "steps": [
      {
        "title": "Vous nous écrivez",
        "text": "Quelques lignes suffisent : ce que vous développez, là où OSMD ne suffit pas, votre calendrier. Nous répondons sous deux jours ouvrés."
      },
      {
        "title": "Un appel avec les développeurs",
        "text": "Vous parlez aux personnes qui écrivent OSMD, pas à une équipe commerciale. Nous examinons ensemble vos partitions et votre code."
      },
      {
        "title": "Un périmètre et une estimation, par écrit",
        "text": "Découpés en étapes, chacune avec son propre résultat, pour que vous puissiez vous arrêter après n’importe laquelle."
      }
    ]
  },
  "form": {
    "h2": "Parlez-nous de votre projet",
    "promise": "Nous répondons sous deux jours ouvrés, par e-mail.",
    "orEmail": "Vous préférez l’e-mail ? Écrivez à {email}.",
    "closed": "Le formulaire n’est pas encore ouvert. En attendant, écrivez à {email} : nous répondons sous deux jours ouvrés.",
    "noscript": "Ce formulaire a besoin de JavaScript pour sa vérification anti-spam. Sans JavaScript, écrivez à {email}.",
    "required": "Tous les champs sont obligatoires, sauf ceux marqués « facultatif ».",
    "firstName": "Prénom",
    "lastName": "Nom",
    "email": "E-mail",
    "confirmEmail": "E-mail (confirmation)",
    "message": "Que voulez-vous construire ?",
    "messageHint": "Ce que fait votre produit, là où OSMD ne suffit pas, une partition qui le montre (un lien suffit). Jusqu’à 5 000 caractères.",
    "optional": "(facultatif)",
    "choose": "Choisissez une option",
    "projectType": "Type de projet",
    "projectTypes": [
      { "value": "feature", "label": "Une fonction qui manque à OSMD" },
      { "value": "integration", "label": "Intégration dans notre produit" },
      { "value": "performance", "label": "Performances" },
      { "value": "mobile", "label": "Une application mobile" },
      { "value": "playback", "label": "Lecture ou export audio" },
      { "value": "practice", "label": "Retour d’entraînement" },
      { "value": "other", "label": "Autre chose" }
    ],
    "timeline": "Calendrier",
    "timelines": [
      { "value": "asap", "label": "Dès que possible" },
      { "value": "quarter", "label": "D’ici trois mois" },
      { "value": "later", "label": "Plus tard" },
      { "value": "unsure", "label": "Pas encore décidé" }
    ],
    "spamCheck": "Vérification anti-spam (Cloudflare Turnstile)",
    "spamCheckFailed": "La vérification anti-spam n’a pas pu démarrer, ce formulaire ne peut donc pas être envoyé. Un bloqueur de contenu peut en être la cause : autorisez challenges.cloudflare.com et rechargez la page, ou écrivez à {email}.",
    "send": "Envoyer",
    "sendWaits": "Le bouton Envoyer fonctionne dès que la vérification anti-spam ci-dessus affiche une coche.",
    "privacy": "Nous utilisons ce que vous envoyez uniquement pour vous répondre. Plus de détails dans la {link}.",
    "privacyLink": "politique de confidentialité",
    "restored": "Ce que vous avez saisi est toujours dans le formulaire.",
    "errors": {
      "turnstile": "Rien n’a été envoyé : la vérification anti-spam n’était pas terminée. Attendez qu’elle affiche une coche, puis appuyez de nouveau sur Envoyer.",
      "1": "Rien n’a été envoyé : un champ obligatoire était vide, l’adresse e-mail semble incomplète, le message dépasse 5 000 caractères, ou la vérification anti-spam a refusé l’envoi. Vérifiez le formulaire et renvoyez-le.",
      "mismatch": "Rien n’a été envoyé : les deux adresses e-mail sont différentes. Vérifiez-les et renvoyez le formulaire.",
      "rate": "Rien n’a été envoyé : nous avons reçu cinq messages depuis votre connexion au cours des dix dernières minutes. Réessayez dans dix minutes, ou écrivez à {email}."
    }
  },
  "sent": {
    "title": "Message envoyé",
    "description": "Merci pour votre message sur votre projet. Nous répondons sous deux jours ouvrés, par e-mail.",
    "h1": "Merci, nous avons bien reçu votre message.",
    "text": "Nous répondons sous deux jours ouvrés, par e-mail. En attendant, découvrez {link}.",
    "link": "ce que d’autres ont créé avec OSMD"
  },
  "hireUs": {
    "h2": "OSMD doit en faire plus ? C’est nous qui le maintenons.",
    "text": "Nous sommes l’équipe derrière OSMD. Des entreprises nous confient les fonctions qui manquent à OSMD, des intégrations, des applications mobiles et du retour d’entraînement.",
    "cta": "Dites-nous ce dont vous avez besoin"
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '0448874283b7';
