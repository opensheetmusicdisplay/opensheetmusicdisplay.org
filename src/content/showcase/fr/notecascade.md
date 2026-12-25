---
tagline: "Travaillez le piano dans le navigateur : l’app attend la bonne note, avec partition ou notes qui tombent et clavier MIDI ou à l’écran."
imageAlt: "La vue « Notes » de NoteCascade avec le thème initial de Für Elise sur une seule ligne, les notes jouées en vert, un curseur rouge sur les deux notes suivantes et, en dessous, un clavier de piano qui montre les touches à enfoncer."
sourceHash: d887e39248d7
---

## À propos

NoteCascade est une application pour travailler le piano, qui fonctionne dans le navigateur. Vous ouvrez un morceau de sa bibliothèque ou votre propre fichier MIDI ou MusicXML, et l’application attend que vous appuyiez sur la bonne touche. Vous pouvez travailler une seule main, répéter les mesures de votre choix, changer le tempo ou jouer avec un métronome, qui signale les notes en avance, en retard et manquées.

Chaque morceau a deux vues : la partition et, pour les personnes qui ne lisent pas encore la musique, des notes qui tombent sur un clavier. L’application fonctionne avec un clavier MIDI dans Chrome ou Edge, avec les touches à l’écran ou avec les lettres d’un clavier d’ordinateur.

La bibliothèque et vos propres fichiers MIDI et MusicXML sont gratuits et s’ouvrent sans compte. Transformer en notes des photos et des pages PDF de partitions demande un compte et consomme des crédits.

## Comment OSMD y est utilisé

OSMD dessine la partition pendant que vous jouez. NoteCascade écrit chaque morceau en MusicXML, OSMD l’affiche sous forme de page ou d’une seule ligne horizontale, et le curseur d’OSMD se place sur les prochaines notes à jouer. Les notes jouées changent de couleur par l’intermédiaire des notes graphiques.

Au chargement d’un morceau, l’application fait parcourir une fois la partition au curseur d’OSMD et retient l’endroit où chaque note est dessinée. Quand le métronome est activé, la ligne défile sous un repère fixe, et NoteCascade déplace les notes affichées pour qu’une même durée occupe une même largeur.

## Travailler avec OSMD

Le curseur et son itérateur nous ont donné tout ce qu’il nous fallait pour relier les notes dessinées aux notes du morceau. Une option pour espacer les notes proportionnellement à leur durée aiderait les applications où la partition défile au rythme d’une horloge.
