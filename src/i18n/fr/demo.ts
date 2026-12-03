/** The frame of the demo pages in français (original: src/i18n/en/demo.ts). AI draft, native review pending. */
import type en from '../en/demo';
import { forms } from '../format.ts';

export default {
  "kicker": "Démos",
  "free": "Gratuit",
  "openFullScreen": "Ouvrir en plein écran",
  "getExtended": "Obtenir OSMD Extended",
  "goodToKnow": "Bon à savoir",
  "params": {
    "h2": "Un lien vers votre propre partition",
    "text": "Les paramètres de l’adresse de cette page sont transmis à la démo. Placez l’adresse du fichier entre <code>openUrl=</code> et <code>&amp;endUrl</code> ; son serveur doit autoriser la requête depuis ce site (CORS).",
    "all": forms({
      "one": "{count} paramètre",
      "other": "Les {count} paramètres"
    }),
    "list": {
      "openUrl": "un fichier MusicXML à charger : son adresse, puis &endUrl",
      "zoom": "entre 0.1 et 5, 1 correspond à 100 %",
      "darkMode": "mode sombre activé (n’importe quelle valeur)",
      "compactMode": "1 : la mise en page compacte",
      "backendType": "svg (par défaut) ou canvas",
      "pageFormat": "un format de page comme A4_P ou Letter_L ; Endless par défaut",
      "pageWidth": "avec pageHeight : votre propre format de page",
      "pageHeight": "avec pageWidth : votre propre format de page",
      "pageBackgroundColor": "une couleur hexadécimale sans le #",
      "singleHorizontalStaffline": "1 : toutes les mesures sur une seule ligne",
      "horizontalScrolling": "1 : défilement horizontal",
      "measureRangeStart": "la première mesure à dessiner",
      "measureRangeEnd": "la dernière mesure à dessiner",
      "embedded": "mode intégré, pour les quatre paramètres show…Control",
      "showControls": "0 : pas de commandes (intégré)",
      "showZoomControl": "0 : pas de boutons de zoom (intégré)",
      "showPageFormatControl": "0 : pas de menu de format de page (intégré)",
      "showExportPdfControl": "0 : pas de bouton PDF (intégré)",
      "showHeader": "0 : pas de barre de titre",
      "showVersionHeader": "0 : pas de ligne de version",
      "overflow": "hidden, auto, scroll ou visible : comment la page défile",
      "debugControls": "0 : pas de commandes de débogage",
      "braille": "1 : démarrer avec la partition en notation musicale braille affichée",
      "dynamics": "1 : afficher les réglages de nuances de la lecture"
    }
  },
  "controls": {
    "sample": "Exemple",
    "openFile": "Ouvrir un fichier…",
    "zoom": "Zoom",
    "zoomOut": "Dézoomer",
    "zoomIn": "Zoomer",
    "staffNotation": "Notation sur portée",
    "darkScore": "Partition sombre",
    "playback": "Lecture",
    "loading": "Chargement de la démo…",
    "noscript": "La démo a besoin de JavaScript, qui est désactivé dans ce navigateur. Une fois JavaScript activé, la démo fonctionne aussi sur sa propre page :",
    "cursor": {
      "summary": "Curseur",
      "show": "Afficher",
      "hide": "Masquer",
      "previous": "Précédent",
      "next": "Suivant",
      "reset": "Réinitialiser",
      "follow": "Suivre le curseur",
      "incremental": "Rendu progressif (chargement au défilement)",
      "hint": "Quand la partition a le focus, les flèches gauche et droite déplacent le curseur."
    },
    "page": {
      "summary": "Page et export",
      "size": "Format de page",
      "pdf": "Créer un PDF",
      "wav": "Exporter en WAV",
      "mp3": "Exporter en MP3"
    },
    "pageSizes": {
      "endless": "Sans fin",
      "a3p": "A3 portrait",
      "a3l": "A3 paysage",
      "a4p": "A4 portrait",
      "a4l": "A4 paysage",
      "a5p": "A5 portrait",
      "a5l": "A5 paysage",
      "letterP": "Letter portrait",
      "letterL": "Letter paysage"
    },
    "transpose": {
      "summary": "Transposer",
      "semitones": "Demi-tons",
      "button": "Transposer",
      "interval": "Garder l’orthographe des notes (transposer par intervalle)"
    },
    "countIn": {
      "summary": "Décompte",
      "before": "Décompte avant la lecture",
      "metronome": "Volume du métronome",
      "cursor": "Afficher le curseur de position de lecture pendant le décompte"
    },
    "dynamics": {
      "summary": "Nuances (lecture)",
      "play": "Jouer les nuances du XML",
      "perNote": "Privilégier les nuances par note",
      "normalize": "Normaliser les nuances",
      "perceptual": "Nuances perceptives (dB)"
    },
    "loop": {
      "summary": "Boucle de lecture",
      "measures": "Mesures",
      "from": "De",
      "to": "à",
      "times": "Fois",
      "pause": "Pause (s)",
      "ramp": "Rampe de tempo (BPM)",
      "start": "Début",
      "end": "Fin",
      "step": "Pas",
      "set": "Définir la boucle",
      "clear": "Effacer la boucle",
      "countIn": "Décompte avant chaque répétition",
      "alternate": "Alterner les nuances du XML activées et désactivées à chaque répétition"
    },
    "annotations": {
      "summary": "Annotations (accès anticipé)",
      "start": "Mode annotations",
      "stop": "Arrêter les annotations"
    },
    "braille": {
      "summary": "Notation musicale braille",
      "show": "Afficher la notation musicale braille (sous la partition)",
      "printed": "Afficher la partition imprimée (au-dessus du braille)",
      "lyrics": "Paroles en braille",
      "facsimile": "Mode fac-similé",
      "barOverBar": "Mesure sur mesure (clavier)",
      "ensemble": "Ensemble (abréviations des instruments)"
    },
    "debug": {
      "summary": "Débogage",
      "boxes": "Cadres de délimitation",
      "rerender": "Refaire le rendu",
      "clear": "Effacer"
    },
    "boxes": {
      "none": "Aucun",
      "all": "Tous",
      "VexFlowMeasure": "Mesures",
      "VexFlowGraphicalNote": "Notes graphiques",
      "VexFlowVoiceEntry": "Entrées de voix",
      "VexFlowStaffEntry": "Entrées de portée",
      "GraphicalLabel": "Étiquettes",
      "VexFlowStaffLine": "Lignes de portée",
      "SystemLine": "Barres de système",
      "StaffLineActivitySymbol": "Symboles d’activité",
      "VexFlowContinuousDynamicExpression": "Expressions de nuance"
    }
  },
  "client": {
    "score": "Partition : les flèches gauche et droite déplacent le curseur",
    "braille": "Notation musicale braille",
    "volume": "Volume",
    "play": "Lecture",
    "pause": "Pause",
    "mute": "Rendre {name} muet",
    "muteButton": "Muet",
    "colour": "Couleur",
    "layers": "Calques",
    "unfinished": "La démo n’a pas fini de se charger. Rechargez la page, ou ouvrez-la en plein écran.",
    "failed": "La démo n’a pas pu être chargée. Rechargez la page, ou ouvrez-la en plein écran."
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '11b4536d6b76';
