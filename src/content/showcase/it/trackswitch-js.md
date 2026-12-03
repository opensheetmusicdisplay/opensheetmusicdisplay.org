---
tagline: Un lettore web per la ricerca musicale che mette registrazioni, MIDI, spartiti e risultati di analisi su un’unica timeline allineata.
imageAlt: trackswitch con una registrazione del Lied di Schubert "Gefrorne Tränen". Lo spartito per voce e pianoforte è disegnato da OSMD con la prima battuta evidenziata in arancione, sopra la forma d’onda della registrazione.
sourceHash: 7d8da7e4f148
---

## Il progetto

trackswitch è un lettore audio per il web, creato per presentare risultati della ricerca musicale. Carica versioni correlate di un brano (registrazioni audio, MIDI, spartiti, risultati di analisi) e permette a chi ascolta di passare dall’una all’altra senza fermare la riproduzione. Registrazioni che stanno su timeline diverse possono essere allineate, così spostarsi in una porta ogni altra vista al punto corrispondente.

Viene dagli AudioLabs di Erlangen ed è stato presentato per la prima volta alla Web Audio Conference di Londra nel 2017. Il codice ha licenza MIT ed è su npm come `trackswitch`, e il sito ha un Player Builder che assembla un lettore a partire dai tuoi file.

## Come usa OSMD

La vista dello spartito disegna uno spartito MusicXML con OSMD. Durante la riproduzione, il cursore di OSMD evidenzia la battuta corrente e lo spartito scorre insieme alla registrazione; un clic su una battuta porta a quel passaggio. Lo screenshot è il tutorial Score Following del progetto stesso, con un’esecuzione dallo Schubert Winterreise Dataset.
