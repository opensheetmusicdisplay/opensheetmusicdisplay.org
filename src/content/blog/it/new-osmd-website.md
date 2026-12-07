---
title: "Nuovo sito di OSMD: via da WordPress e pubblico su GitHub"
seoTitle: "Nuovo sito di OSMD: pubblico su GitHub"
description: "Perché abbiamo lasciato WordPress e cosa porta il nuovo sito di OSMD: il sito pubblico su GitHub, guide per OSMD 3.0, dieci lingue e progetti aggiunti via pull request."
imageAlt: "La nuova home page di OSMD: il titolo “Sheet music for your web app, straight from MusicXML.” accanto alla sonatina di Clementi, disegnata dal vivo da OSMD."
sourceHash: e61cb3815a8d
---

Il sito di OSMD è nuovo. Per anni quello vecchio girava su WordPress: l’articolo più vecchio di questo
blog è del marzo 2016, e nel luglio 2021 il sito ha avuto una nuova veste grafica.

WordPress non era più abbastanza veloce per noi. Così abbiamo costruito un nuovo sito, fatto di pagine
statiche generate con Astro, e abbiamo portato con noi le demo e 39 articoli del blog, agli indirizzi
che conosci.

Poi abbiamo fatto un passo in più e abbiamo reso pubblico il sito stesso. Ogni pagina, ogni guida e i
test che le controllano sono in [un unico repository su GitHub](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay.org),
che chiunque può leggere. Così partecipare è facile. Hai costruito qualcosa con OSMD? Faccelo vedere:
il tuo progetto può entrare nella pagina Progetti con una sola pull request. Hai trovato un errore, o
una traduzione che suona strana? Manda una correzione allo stesso modo.

Ecco cos’altro c’è di nuovo.

## Documentazione scritta per OSMD 3.0

[OSMD 3.0.0](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/releases/tag/3.0.0)
è su npm dal 21 novembre, e la [documentazione](/docs/) segue questa versione. Comincia con un primo
spartito, poi ti dà un componente per React, Vue, Angular e Svelte, il cursore, le opzioni, il
trasporto, il rendering in Node.js senza browser e uno snippet per l’`AGENTS.md` del tuo assistente
di programmazione. Dove la 2.3.1 si comporta diversamente, la pagina lo dice. Stai aggiornando? Le
[domande frequenti](/docs/faq/#what-changes-when-i-upgrade-from-2x-to-30) elencano cosa potrebbe
richiedere una modifica nel tuo codice.

Ogni esempio di codice nelle guide è un file che la nostra CI esegue sul pacchetto
opensheetmusicdisplay così com’è su npm. Il 3 dicembre tutti e 23 i controlli sono passati con la
3.0.0, e se una nuova versione rompe un esempio, la prossima esecuzione diventa rossa.

## Uno spartito dal vivo nella home page

La home page ora mostra OSMD stesso: una sonatina di Clementi, disegnata dal vivo, che puoi
ingrandire e trasformare in notazione musicale braille. Proprio accanto al pulsante Riproduci, la
riproduzione è indicata come funzione per gli sponsor: è in OSMD Extended, la versione per i nostri
sponsor, e il pacchetto npm non ce l’ha. Preferiamo che tu lo sappia prima di installare.

Le quattro demo ora stanno su una sola pagina, [Demo](/demos/): la
[demo per gli sponsor](/demos/sponsors-ts-demo/), la [demo jianpu](/demos/jianpu-demo/), la
[demo di notazione musicale braille](/demos/braille/) e la
[demo pubblica](https://opensheetmusicdisplay.github.io/demo/) su GitHub Pages. I vecchi link alle
demo, nei README e nelle discussioni dei forum, continuano a funzionare. Lo stesso vale per `/feed/`
nel tuo lettore di feed.

## OSMD a confronto, con una fonte in ogni cella

Ci chiedono di continuo quale libreria scegliere. La pagina [OSMD a confronto](/compare/) mette OSMD
accanto a VexFlow, Verovio, alphaTab e abcjs su 13 righe: formati di input, impaginazione,
riproduzione, notazione musicale braille, licenza, rendering headless, intavolature, jianpu
(notazione numerica) e altro.

Una delle cinque la manteniamo noi, quindi hai tutti i motivi per diffidare. Per questo ogni cella
rimanda alla documentazione o al codice del progetto stesso, e per questo la pagina dice chiaramente
dove gli altri sono più avanti: alphaTab disegna il jianpu e riproduce gli spartiti gratis, abcjs li
riproduce gratis, e in OSMD entrambe le cose sono nella versione per gli sponsor. Se mantieni una
delle altre quattro e una cella è sbagliata, scrivici e la correggiamo entro una settimana.

## Dieci lingue, documentazione compresa

Il sito è in inglese, tedesco, spagnolo, portoghese, francese, italiano, polacco, cinese, giapponese
e coreano: la documentazione e le domande frequenti, il confronto, le demo, le pagine Progetti e Chi
siamo, e quelle per gli sponsor, sullo sviluppo su misura e sulla community. Le pagine legali restano
in inglese, e così la maggior parte del blog. Ogni traduzione registra da quale versione inglese è
stata fatta, e i nostri test falliscono quando l’inglese va avanti e la traduzione no.

Le traduzioni sono nate come bozze scritte con l’AI. Se una di queste è la tua lingua e una frase
suona strana, la [pagina della community](/community/) spiega come inviare una correzione.

## Cosa manca ancora

La licenza aziendale sulla pagina per gli sponsor non ha ancora l’acquisto online; finché non è
disponibile, inviamo una fattura su richiesta. E il muro degli sponsor aspetta il suo primo logo. I
loghi partono dal livello Music Developer.

## Mostraci cosa hai costruito

Se la tua app o il tuo sito disegna spartiti con OSMD, ci piacerebbe molto vederlo nella
[pagina Progetti](/showcase/). Oggi elenca dodici progetti, divisi tra apprendimento, studio e
ricerca. Per ora la ricerca ha un solo progetto, la composizione e l’accessibilità nessuno. È lì che
ci farebbe più piacere avere tue notizie.

[Ecco come aggiungere il tuo](/showcase/submit/): un file Markdown, uno screenshot e il tuo logo,
inviati come pull request. La build controlla i campi, e noi proviamo il tuo progetto e rispondiamo
nella pull request, spesso con un consiglio o due nati dai nostri test. Ottieni una pagina con un
link al tuo progetto. Non hai un account GitHub? Scrivi a support@opensheetmusicdisplay.org e la
apriamo noi per te.

Speriamo che il nuovo sito ti piaccia 🙂
