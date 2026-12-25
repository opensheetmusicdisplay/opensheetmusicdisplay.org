---
tagline: "Studio del pianoforte nel browser: l’app aspetta la nota giusta, con spartito o note che cadono e tastiera MIDI o sullo schermo."
imageAlt: La vista “Notes” di NoteCascade con il tema iniziale di Per Elisa su una sola riga, le note suonate in verde, un cursore rosso sulle due note successive e, sotto, una tastiera di pianoforte che mostra quali tasti premere.
sourceHash: d887e39248d7
---

## Il progetto

NoteCascade è un’app di studio per il pianoforte che funziona nel browser. Apri un brano della sua libreria o un tuo file MIDI o MusicXML, e l’app aspetta finché non premi il tasto giusto. Puoi studiare una mano sola, ripetere le battute che scegli, cambiare il tempo o suonare con un metronomo, che segnala le note in anticipo, in ritardo e mancate.

Ogni brano ha due viste: lo spartito e, per chi non legge ancora la musica, note che cadono su una tastiera. L’app funziona con una tastiera MIDI in Chrome o Edge, con i tasti sullo schermo o con le lettere della tastiera di un computer.

La libreria e i tuoi file MIDI e MusicXML sono gratuiti e si aprono senza account. Trasformare foto e pagine PDF di spartiti in note richiede un account e consuma crediti.

## Come usa OSMD

OSMD disegna lo spartito mentre suoni. NoteCascade scrive ogni brano in MusicXML, OSMD lo disegna come pagina o come un’unica riga orizzontale, e il cursore di OSMD sta sulle prossime note da suonare. Le note suonate cambiano colore attraverso le note grafiche.

Quando si carica un brano, l’app fa percorrere una volta lo spartito al cursore di OSMD e ricorda dove è disegnata ogni nota. Con il metronomo attivo, la riga scorre sotto un indicatore fisso, e NoteCascade sposta le note disegnate in modo che la stessa durata occupi la stessa larghezza.

## Lavorare con OSMD

Il cursore e il suo iteratore ci hanno dato tutto ciò che ci serviva per collegare le note disegnate alle note del brano. Un’opzione per spaziare le note in proporzione alla durata aiuterebbe le app in cui lo spartito scorre seguendo un clock.
