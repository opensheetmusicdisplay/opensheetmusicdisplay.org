# French glossary (fr)

Terms chosen where the glossary in `src/i18n/README.md` is silent, one line each: English, the
French used on the site, and the alternative rejected (with why). Waves 1 and 2. AI draft, native
review pending.

Typography: vous; a no-break space (U+00A0) before : ; ! ? and %, inside « », and as the thousands
separator (32 767), in prose only, never in code, links or addresses; the curly apostrophe ’.
YAML values with a no-break space before a colon are quoted.

## The site and the project

| English | French | Rejected |
|---|---|---|
| repository | dépôt | référentiel (heavier, rarer among developers) |
| issue | ticket | issue (anglicism), problème (too vague) |
| pull request | pull request (feminine) | demande de tirage (nobody says it) |
| build (the sponsors' build) | version des sponsors in prose; build for npm/CommonJS/browser builds | compilation (nobody says it) |
| sponsorship / to sponsor | sponsoring, sponsoriser | parrainage, mécénat (mécénat has a tax meaning in France) |
| channel (Discord) | salon | canal (Discord's French UI says salon) |
| tiers | niveaux | paliers |
| checkout | paiement en ligne | checkout |
| working days | jours ouvrés | jours ouvrables (in France this includes Saturday) |
| video call | visioconférence | appel vidéo |
| email | e-mail, adresse e-mail | courriel (Quebec usage) |
| newsletter | newsletter | lettre d’information (rarer on developer sites) |
| spam check | vérification anti-spam | contrôle anti-robot |
| (optional) | (facultatif) | (optionnel) |
| sign-up | inscription | enregistrement |
| support inbox | boîte de support | boîte de réception du support (long) |
| imprint | mentions légales | impressum |
| How OSMD compares (title) | OSMD face aux autres; nav and links: le comparatif | Comment OSMD se compare (calque) |
| None found (comparison cell) | Rien trouvé | Aucun trouvé, Introuvable (sounds like a missing page) |
| closed-source apps OK | applications en code source fermé autorisées | apps propriétaires OK (propriétaire says something about the licence, not the code) |
| keep the notice | conservez la mention | gardez l’avis (calque) |
| credit (alphaTab's) | mention | crédit (reads as money) |
| attribution clause | clause d’attribution | clause de paternité (legal jargon) |
| bindings | bindings | liaisons (means slurs here) |
| runtime | environnement d’exécution | runtime |
| headless | sans navigateur; « rendu sans navigateur » as a showcase use | headless (opaque) |
| scholarly editions | éditions savantes | éditions scientifiques (reads as science editions) |
| early music | musique ancienne | musique baroque (narrower) |
| hosted player | lecteur hébergé | player |
| viewer (Flat) | visionneuse | lecteur (clashes with player) |
| ship (OSMD under BSD-3) | distribuer | livrer |
| ship (OSMD Extended in a product) | intégrer dans un produit | distribuer (would read as permission to redistribute) |
| ships (VexFlow inside OSMD; a project's OSMD version) | embarque | livre |
| passed on (source code) | transmis | partagé |
| patches / patched VexFlow 1.2.93 | patchs / VexFlow 1.2.93 patché | correctifs (bug fixes only); never « fork » |
| grant | subvention | bourse |
| call (netidee) | appel | appel à projets (longer) |
| listening (OSMD, coming soon) | l’écoute | reconnaissance (says more than the English) |
| sound samples | échantillons | samples |
| app | application in prose; app only where a tagline or description must stay short | app everywhere (too casual in running text) |
| uses OSMD's transposition / cursor | utilise la transposition d’OSMD, le curseur d’OSMD | transpose avec la transposition (repeats the verb), repose sur (heavier) |

## Demos

| English | French | Rejected |
|---|---|---|
| Sample (menu) | Exemple | Échantillon (means a sound sample here) |
| Page size | Format de page | Taille de page |
| Endless | Sans fin | Infini |
| portrait / landscape | portrait / paysage | vertical / horizontal |
| Count-in | Décompte | Compte à rebours (a timer) |
| Dynamics | Nuances | Dynamique (the audio-engineering sense) |
| Tempo ramp | Rampe de tempo | Accélération progressive (says only one direction) |
| Bounding boxes | Cadres de délimitation | Boîtes englobantes (geometry jargon) |
| Debug | Débogage | Debug |
| Re-render | Refaire le rendu | Re-rendre |
| Bar-over-bar | Mesure sur mesure | Barre sur barre (calque) |
| Facsimile mode | Mode fac-similé | Mode facsimilé |
| Mute (mixer button) / Mute {name} | Muet / Rendre {name} muet (the name contains the button's word, WCAG 2.5.3) | Couper le son (too long on the button) |
| Layers | Calques | Couches |
| Staff notation | Notation sur portée | Notation classique (vague) |
| Open full screen | Ouvrir en plein écran | Plein écran |
| Good to know | Bon à savoir | À savoir |
| The {count} parameter / All {count} parameters | {count} paramètre / Les {count} paramètres (one covers 0 and 1, no zero form) | Le paramètre (no number) |

## Guides

| English | French | Rejected |
|---|---|---|
| Start (docs group) | Démarrer | Début |
| Getting started | Premiers pas | Bien démarrer, Prise en main |
| Questions developers ask | Questions des développeurs | Questions fréquentes (loses "developers") |
| render (verb) | afficher; rendu for the noun, and for server-side work (« Rendu dans Node.js », « fait le rendu ») where nothing is shown on a screen | rendre (ambiguous) |
| renderer | moteur de rendu | afficheur |
| lay out | mettre en page, refaire la mise en page | disposer |
| bundler | bundler | empaqueteur (nobody says it) |
| package (npm) | paquet | package |
| promise (JS) | promesse | Promise (MDN's French says promesse) |
| cleanup (effect) | fonction de nettoyage | cleanup |
| listeners | écouteurs (d’événements) | listeners |
| mount / unmount | monter / démonter | instancier |
| standalone component | composant standalone | composant autonome (the Angular community keeps standalone) |
| single-file component | composant monofichier | SFC |
| server-side rendering | rendu côté serveur | SSR alone |
| timestamp (cursor) | instant | horodatage (reads as a date stamp) |
| scientific pitch notation | notation scientifique des hauteurs | notation anglo-saxonne (another system) |
| middle C | do central | do 3 (octave numbering differs by country) |
| concert pitch | sons réels | hauteur réelle |
| spelled / spelling (notes) | orthographié, orthographe | écrit (loses the enharmonic sense) |
| transpose calculator | calculateur de transposition | calculatrice (a device) |
| preset | préréglage | preset |
| backend, hook | backend, hook | moteur de rendu, crochet |
| snippet | extrait | snippet |
| skill (AI agent) | une skill | compétence (unclear as a product term) |
| coding assistant | assistant de code | assistant de programmation |
| KB | Ko | KB |
| formatter (VexFlow) | formateur | outil de mise en forme |
| skylines | skylines (OSMD's term and option name) | lignes d’horizon |
| throw (an error) | lever | lancer |
| single-page app | application monopage | SPA in prose |
| symbol factory | fabrique de symboles | usine |
| logger | logger | journaliseur |
| breaking change | changement incompatible | rupture de compatibilité |
| release notes | notes de version | journal des modifications |
| whole notes | rondes | notes entières |
| repeats played out | reprises déroulées | reprises dépliées |
| harness (benchmark) | banc d’essai | harnais |
| warm-up rounds | tours d’échauffement | itérations de chauffe |
| untrusted / hostile files | fichiers non fiables / malveillants | non sûrs / hostiles |
| entry (showcase) | fiche | entrée |
| dashes (file name) | traits d’union | tirets (can mean the dashes the site bans) |

## Showcase

| English | French | Rejected |
|---|---|---|
| About / How it uses OSMD | À propos / Comment OSMD y est utilisé | Comment il utilise OSMD (il clashes with l’app) |
| Made by / From / Runs on / Uses OSMD for / Source / Listed since | Réalisé par / Pays / Fonctionne sur / Utilise OSMD pour / Code source / Dans la vitrine depuis | Origine, Listé depuis |
| Closed source | Code source fermé | Propriétaire |
| desktop | ordinateur | desktop, bureau |
| rendering / coloring (uses) | affichage / coloration | rendu / coloriage |
| sight reading | déchiffrage | lecture à vue |
| flash card | carte de révision | carte mémoire (an SD card), flashcard |
| first and second endings | cases de première et deuxième fois | première et deuxième fins |
| pickup measure | anacrouse | mesure incomplète |
| backing track | piste d’accompagnement | backing track |
| take (recording) | prise | enregistrement |
| optical music recognition | reconnaissance optique de partitions | ROM, OMR alone |
| tutors / teacher | professeurs | tuteurs (school-support tutoring in France) |
| horn (jazz) | instrument à vent | cor (in jazz "horn" means any wind instrument) |
| lead sheet, setlist | lead sheet, setlist | grille (chords only) |
| Swan Lake | Le Lac des cygnes | Swan Lake |
| Für Elise | Für Elise (the screenshot shows that title) | La Lettre à Élise |
