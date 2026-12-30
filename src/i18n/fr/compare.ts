/** The comparison in français (original: src/i18n/en/compare.ts). AI draft, native review pending. */
import type en from '../en/compare';

export default {
  "title": "OSMD face aux autres",
  "seoTitle": "OSMD ou VexFlow, Verovio, alphaTab, abcjs",
  "description": "OpenSheetMusicDisplay comparé à VexFlow, Verovio, alphaTab et abcjs : formats, mise en page, lecture, braille, licence, quand choisir lequel. Chaque case cite sa source.",
  "kicker": "OSMD face aux autres",
  "h1": "Cinq bibliothèques dessinent des partitions dans le navigateur. Quelle est la bonne ?",
  "lead": "OSMD, VexFlow, Verovio, alphaTab et abcjs résolvent des problèmes différents. Nous maintenons l’une d’elles, c’est pourquoi chaque case ci-dessous renvoie à la documentation ou au code du projet concerné. Vous avez repéré une erreur ou une information dépassée ? Écrivez à {email} et nous la corrigeons sous une semaine.",
  "table": {
    "caption": "OSMD comparé à VexFlow, Verovio, alphaTab et abcjs",
    "criterion": "Critère",
    "source": "source",
    "sourceLabel": "Source pour {library}, {row}",
    "checked": "(vérifié le {date})",
    "note": "Chaque case vérifiée le {date} sur {versions}, sauf si elle indique une autre date. Téléchargements : npm, du {start} au {end} ; étoiles : GitHub, relevées le {asOf}. « Rien trouvé » signifie : rien dans la documentation du projet ni dans une recherche de code sur sa branche par défaut (GitHub demande de se connecter pour la recherche de code). Nous revérifions chaque case tous les trimestres."
  },
  "rows": {
    "input": {
      "label": "Formats d’entrée",
      "cells": {
        "osmd": "MusicXML, .mxl compressé",
        "vexflow": "Pas d’import de fichier : vous écrivez les notes avec son API JavaScript ou en texte EasyScore, et sa documentation précise qu’EasyScore n’ajoute pas d’import MusicXML",
        "verovio": "MEI (natif), MusicXML y compris .mxl, Humdrum, ABC, Plaine & Easie, CMME, MuseData, EsAC",
        "alphatab": "Guitar Pro 3 à 8, MusicXML y compris .mxl, Capella .capx, texte alphaTex",
        "abcjs": "Texte ABC uniquement"
      }
    },
    "layout": {
      "label": "Met en page toute une partition",
      "cells": {
        "osmd": "Sauts de ligne, de système et de page automatiques ; refait la mise en page au redimensionnement (autoResize, activé par défaut)",
        "vexflow": "Vous construisez portées et mesures dans le code. Depuis la 5.1, un Sheet optionnel répartit les mesures que vous avez construites en lignes d’une largeur donnée",
        "verovio": "Sauts de page et de système automatiques (option breaks, \"auto\" par défaut) ; appelez redoLayout() après un changement de taille ou de zoom",
        "alphatab": "Mises en page page, horizontale et parchemin ; se réorganise quand la largeur de son conteneur change",
        "abcjs": "Sauts de ligne tirés de la source ABC, ou automatiques avec wrap ; adaptatif : \"resize\" s’ajuste à la largeur"
      }
    },
    "playback": {
      "label": "Lecture audio avec curseur",
      "cells": {
        "osmd": "Dans la version des sponsors (OSMD Extended), à partir du niveau GitHub Sponsors à {price_enthusiast}. OSMD public a une API de curseur visuel, sans audio.",
        "vexflow": "Rien trouvé",
        "verovio": "Rien d’intégré ; produit du MIDI et une timemap pour votre propre lecteur",
        "alphatab": "Gratuite et intégrée : synthétiseur SoundFont, curseur par temps, boucles, synchronisation avec votre propre audio ou vidéo",
        "abcjs": "Gratuite et intégrée : synthétiseur et callbacks de curseur"
      }
    },
    "braille": {
      "label": "Notation musicale braille",
      "cells": {
        "osmd": "Oui, dans OSMD public depuis la 2.1.1 : BANA Music Braille Code 2015, sortie en Unicode",
        "vexflow": "Rien trouvé",
        "verovio": "Rien trouvé",
        "alphatab": "Rien trouvé",
        "abcjs": "Rien trouvé"
      }
    },
    "license": {
      "label": "Licence",
      "cells": {
        "osmd": "BSD-3-Clause : applications en code source fermé autorisées, conservez la mention",
        "vexflow": "MIT : applications en code source fermé autorisées, conservez la mention",
        "verovio": "LGPL-3.0-only : applications en code source fermé autorisées avec Verovio en bibliothèque séparée et remplaçable ; les modifications de Verovio sont partagées",
        "alphatab": "MPL-2.0 : applications en code source fermé autorisées, les fichiers d’alphaTab modifiés restent ouverts. Les partitions affichées portent une petite mention « ♪ alphaTab.net » que le projet demande de laisser visible, et il prévoit de passer à une licence avec une clause d’attribution (CPAL-1.0 ou similaire).",
        "abcjs": "MIT : applications en code source fermé autorisées, conservez la mention"
      }
    },
    "output": {
      "label": "Sortie",
      "cells": {
        "osmd": "SVG (par défaut) ou Canvas dans le navigateur ; SVG ou PNG sur un serveur ; notation musicale braille en texte Unicode",
        "vexflow": "SVG, Canvas ; PNG ou PDF sous Node ; depuis la 5.1, un export SVG avec les symboles en tracés, sans besoin de polices",
        "verovio": "SVG, MIDI, MEI, Humdrum, Plaine & Easie, timemap JSON",
        "alphatab": "SVG, Canvas, PNG (alphaSkia) ; exporte en Guitar Pro 7+, alphaTex, MIDI et audio",
        "abcjs": "SVG, fichier MIDI, WAV"
      }
    },
    "runtime": {
      "label": "Langage et environnement d’exécution",
      "cells": {
        "osmd": "TypeScript et JavaScript ; dessine avec un VexFlow 1.2.93 patché",
        "vexflow": "TypeScript et JavaScript, navigateur et Node",
        "verovio": "C++20 ; JavaScript via WebAssembly ; bindings Python, Java, Swift et Go ; ligne de commande",
        "alphatab": "Un seul cœur TypeScript, compilé aussi pour .NET et en Kotlin pour Android",
        "abcjs": "JavaScript"
      }
    },
    "headless": {
      "label": "Sans navigateur, sur un serveur",
      "cells": {
        "osmd": "Node avec jsdom : SVG, ou PNG avec @napi-rs/canvas",
        "vexflow": "Node avec jsdom et node-canvas (PNG, PDF)",
        "verovio": "Node (WebAssembly), Python, C++, ligne de commande",
        "alphatab": "Node (SVG ; PNG via alphaSkia) ; .NET et Android via Skia",
        "abcjs": "Non documenté ; la FAQ indique de l’exécuter côté client dans les applications rendues sur le serveur"
      }
    },
    "tabs": {
      "label": "Tablature de guitare",
      "cells": {
        "osmd": "Oui, à partir de MusicXML",
        "vexflow": "Oui (TabStave, TabNote)",
        "verovio": "Oui : tablature de guitare et de luth (française, italienne), à partir de MEI 5.1 et de MusicXML",
        "alphatab": "Oui, une fonction centrale : tablatures de guitare, de basse et de batterie",
        "abcjs": "Oui, générée à partir des notes : guitare (E A D G B E), violon et mandoline (G D A E)"
      }
    },
    "jianpu": {
      "label": "Jianpu (notation chiffrée)",
      "cells": {
        "osmd": "Uniquement dans la version des sponsors",
        "vexflow": "Rien trouvé",
        "verovio": "Rien trouvé",
        "alphatab": "Oui, gratuit (showNumbered, depuis la 1.4)",
        "abcjs": "Rien trouvé"
      }
    },
    "editing": {
      "label": "Édition",
      "cells": {
        "osmd": "Non, c’est un moteur de rendu ; les couleurs et la visibilité peuvent être modifiées dans le code",
        "vexflow": "Non : une API de dessin ; sa documentation précise qu’EasyScore n’ajoute pas de modèle de partition modifiable",
        "verovio": "API d’édition expérimentale et un prototype d’éditeur",
        "alphatab": "Pas d’interface d’édition ; modifiez le modèle de données dans le code, ou éditez le texte alphaTex",
        "abcjs": "Oui, en texte ABC : un éditeur intégré avec rendu en direct ; les notes peuvent être déplacées en les faisant glisser"
      }
    },
    "maintainer": {
      "label": "Maintenu par",
      "cells": {
        "osmd": "PhonicScore, une entreprise de technologie musicale à Vienne ; GitHub Sponsors",
        "vexflow": "Ron Yeh et Rodrigo Vilar ; créé par Mohit Muthanna Cheppudira en 2010",
        "verovio": "RISM Digital Center, une infrastructure de recherche financée par le Fonds national suisse de la recherche scientifique",
        "alphatab": "Daniel Kuschny, surtout seul, en plus d’un emploi à plein temps ; alphaTab n’accepte ni paiement ni dons",
        "abcjs": "Paul Rosen et Gregory Dyke ; GitHub Sponsors"
      }
    }
  },
  "downloads": {
    "label": "Téléchargements npm par semaine · étoiles GitHub",
    "vexflow": "{downloads} · {stars} (vexflow/vexflow ; l’original 0xfe/vexflow en a {original})"
  },
  "findingsH2": "Ce qui ressort",
  "findings": [
    "Parmi les cinq, seul OSMD produit de la notation musicale braille. C’est dans OSMD public, gratuitement, depuis la 2.1.1.",
    "alphaTab affiche le jianpu et fait la lecture, les deux gratuitement, et abcjs fait la lecture gratuitement. Dans OSMD, les deux sont dans la version des sponsors.",
    "OSMD dessine avec un VexFlow 1.2.93 patché, pas avec VexFlow 5. La première question ci-dessous explique pourquoi.",
    "Les téléchargements npm de VexFlow ne disent pas quelle version de VexFlow les gens choisissent : jusqu’à la 2.3.1, chaque installation d’OSMD tirait VexFlow 1.2.93 comme dépendance, si bien que beaucoup de ces téléchargements viennent d’OSMD lui-même. VexFlow a toujours été inclus dans le build d’OSMD ; depuis la 3.0, il n’est plus installé avec lui."
  ],
  "bestFitH2": "Quand choisir lequel",
  "bestFit": {
    "osmd": "Vous avez du MusicXML et voulez une mise en page automatique, dans le navigateur ou sur un serveur, avec la notation musicale braille, sous BSD-3. La lecture, le jianpu et OSMD Native pour React Native, iOS et Android viennent avec la version des sponsors.",
    "vexflow": "Vous générez de la notation dans le code et voulez placer chaque élément vous-même.",
    "verovio": "Vos sources sont en MEI ou en Humdrum, vous avez besoin de chaînes de traitement en Python ou en C++, ou vous publiez des éditions savantes et de musique ancienne.",
    "alphatab": "Vous travaillez avec des fichiers Guitar Pro et des tablatures, voulez une lecture intégrée gratuite ou le jianpu, ou construisez des applications natives .NET ou Android, et la mention qu’il demande convient à votre application.",
    "abcjs": "Votre musique existe sous forme de texte ABC (folk, airs traditionnels, recueils de chansons) et vos utilisateurs la saisissent."
  },
  "questionsH2": "Questions",
  "questions": [
    {
      "q": "Pourquoi OSMD dessine-t-il avec un VexFlow 1.2.93 patché ?",
      "a": "Les versions plus récentes de VexFlow espacent davantage les notes : dans nos tests, beaucoup de partitions sont moins belles et prennent plus de place. VexFlow 5 a aussi besoin d’une police musicale chargée à l’exécution et n’apporte pas encore de gain net pour OSMD, alors qu’un passage à cette version obligerait à porter nos modifications dans 39 de ses fichiers. Nous restons donc sur notre 1.2.93 patché. <a href=\"{faq}#why-does-osmd-draw-with-a-patched-vexflow-1293\">La réponse détaillée</a>."
    },
    {
      "q": "MusicXML ou MEI ?",
      "a": "La plupart des logiciels de notation exportent en MusicXML, parmi eux MuseScore, Finale, Sibelius et Dorico. MEI sert surtout aux éditions savantes : avec des sources MEI, choisissez Verovio. <a href=\"{faq}#musicxml-or-mei\">La réponse détaillée</a>."
    },
    {
      "q": "Un lecteur hébergé plutôt qu’une bibliothèque ?",
      "a": "Flat et Soundslice sont des services : vous intégrez leur lecteur, vos partitions sont stockées sur leur plateforme et vous payez par utilisateur. Une bibliothèque tourne dans votre application, sur vos fichiers, et vous pouvez lire et modifier son code. <a href=\"{faq}#a-hosted-player-instead-of-a-library\">La réponse détaillée</a>."
    },
    {
      "q": "Synchronisation audio et vidéo ?",
      "a": "Intégrée à alphaTab. Avec OSMD, vous déplacez le curseur d’après l’horloge de votre propre lecteur, à l’aide des instants et du tempo qu’OSMD lit dans la partition ; OSMD Extended, la version des sponsors, a son propre lecteur audio. <a href=\"{faq}#can-i-sync-osmd-with-my-own-audio-video-or-midi\">La réponse détaillée</a>."
    }
  ],
  "faqMore": "Plus de détails dans la {link}.",
  "faqLink": "FAQ des développeurs",
  "servicesH2": "Des services hébergés, pas des bibliothèques",
  "servicesLead": "Si vous préférez intégrer un lecteur hébergé plutôt que livrer une bibliothèque, ces services vendent un lecteur de partitions hébergé. Vos partitions et vos utilisateurs sont sur leur plateforme.",
  "services": {
    "flat": "Une visionneuse et un éditeur hébergés que vous intégrez, facturés au nombre d’utilisateurs uniques par mois ; une API REST gratuite pour les partitions stockées sur Flat ; et une reconnaissance optique (OMR) qui transforme des PDF et des photos en MusicXML ou en MIDI.",
    "soundslice": "Un lecteur hébergé avec une notation synchronisée à la vidéo, proposé sous licence aux sites éducatifs selon le nombre d’utilisateurs uniques par mois (100 $US par mois pour les 200 premiers, 50 cents pour chacun au-delà, au 21 novembre 2026)."
  },
  "maintainersH2": "Mainteneurs : dites-nous où nous nous trompons",
  "maintainers": "Si vous maintenez VexFlow, Verovio, alphaTab ou abcjs et qu’une case est fausse ou dépassée, écrivez à {email}. Nous la corrigeons sous une semaine, avec la source que vous nous indiquez."
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'c857a9b45350';
