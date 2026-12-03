---
tagline: "Un lecteur web pour la recherche musicale : enregistrements, MIDI, partitions et résultats d’analyse sur une même ligne de temps alignée."
imageAlt: "trackswitch avec un enregistrement du lied de Schubert « Gefrorne Tränen ». La partition pour voix et piano est affichée par OSMD, la première mesure surlignée en orange, au-dessus de la forme d’onde de l’enregistrement."
sourceHash: 7d8da7e4f148
---

## À propos

trackswitch est un lecteur audio pour le web, conçu pour présenter des résultats de recherche musicale. Il charge différentes versions liées d’une même œuvre (enregistrements audio, MIDI, partitions, résultats d’analyse) et permet aux auditeurs de passer de l’une à l’autre sans interrompre la lecture. Des enregistrements qui suivent des lignes de temps différentes peuvent être alignés : se déplacer dans l’un amène toutes les autres vues à l’endroit correspondant.

Il vient d’AudioLabs Erlangen et a été présenté pour la première fois à la Web Audio Conference de Londres en 2017. Le code est sous licence MIT et disponible sur npm sous le nom `trackswitch`, et le site propose un Player Builder qui assemble un lecteur à partir de vos propres fichiers.

## Comment OSMD y est utilisé

La vue partition affiche une partition MusicXML avec OSMD. Pendant la lecture, le curseur d’OSMD surligne la mesure en cours et la partition défile avec l’enregistrement ; un clic sur une mesure amène la lecture à ce passage. La capture d’écran est le tutoriel Score Following du projet, avec une interprétation tirée du Schubert Winterreise Dataset.
