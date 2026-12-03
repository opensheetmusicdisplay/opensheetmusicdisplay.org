---
tagline: "Jouez un morceau à partir de sa partition avec un seul doigt : chaque touche fait sonner la note ou l’accord suivant d’un fichier MusicXML."
imageAlt: "EasyPlay28 avec sa partition d’exemple affichée par OSMD : le choral à quatre voix de Bach « Aus meines Herzens Grunde ». Un curseur vert marque l’accord joué par la dernière touche pressée ; au-dessus de la partition, des réglages pour le fichier, l’accordage, l’affichage, le volume et le zoom."
sourceHash: 8e29947a632f
---

## À propos

EasyPlay28 vous permet de jouer une partition sans savoir où se trouvent les notes. Chargez un fichier MusicXML, ou gardez le choral de Bach ouvert au démarrage, puis appuyez sur n’importe quelle touche ou touchez la partition : chaque pression fait sonner la note ou l’accord suivant, qui résonne jusqu’à ce que vous relâchiez. Vous jouez le rythme, la partition fournit les hauteurs. Les flèches permettent de reculer et d’avancer, et des réglages couvrent l’accordage, le volume, le zoom, l’affichage en pages ou horizontal et le saut vers n’importe quelle mesure.

Michael Chu l’a créé dans une série numérotée d’expériences EasyPlay. Son code source est public sur GitHub, sans licence. Il fonctionne dans le navigateur.

## Comment OSMD y est utilisé

OSMD affiche la partition, et le curseur d’OSMD pilote le jeu : chaque pression de touche avance le curseur jusqu’à l’accord suivant, lit les notes qu’il recouvre et transmet leurs hauteurs au propre générateur de sons d’EasyPlay. La page embarque une version de développement d’OSMD 1.7.4.
