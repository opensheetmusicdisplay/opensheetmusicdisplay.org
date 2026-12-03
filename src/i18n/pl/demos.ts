/** The demos overview in polski (original: src/i18n/en/demos.ts). AI draft, native review pending. */
import type en from '../en/demos';

export default {
  "title": "Demo",
  "seoTitle": "Demo: renderowanie, odtwarzanie, brajl",
  "description": "Demo OpenSheetMusicDisplay na żywo: publiczna biblioteka, OSMD Extended z odtwarzaniem i eksportem audio, jianpu (zapis cyfrowy) i brajlowski zapis nutowy.",
  "kicker": "Demo",
  "h1": "Wypróbuj, zanim zainstalujesz.",
  "lead": "Każde demo uruchamia OSMD w twojej przeglądarce na prawdziwych plikach MusicXML. Chcesz otworzyć własny plik bez pisania kodu? Do tego służy {tools}.",
  "caption": "Muzio Clementi, Sonatina C-dur op. 36 nr 1.",
  "listH2": "Cztery demo",
  "listLead": "<strong>Za darmo</strong> to publiczne OSMD. <strong>OSMD Extended</strong> to wersja, którą dostają nasi sponsorzy: {sponsor}.",
  "sponsorLink": "jak ją zdobyć",
  "free": "Za darmo",
  "githubPages": "(GitHub Pages)",
  "extendedLabel": "OSMD Extended: ",
  "freeLabel": "Za darmo: ",
  "demos": {
    "public": {
      "title": "Demo publiczne",
      "text": "Publiczne OSMD, takie jak w npm.",
      "free": "przykłady albo własny plik, powiększenie, rozmiary stron, tryb ciemny, kursor, transpozycja (także o interwał), eksport do PDF, brajlowski zapis nutowy, ramki debugowania."
    },
    "sponsors": {
      "title": "Demo dla sponsorów",
      "text": "Wszystko, co dodaje OSMD Extended, na bazie demo publicznego. To demo można usłyszeć.",
      "extended": "odtwarzanie z tempem, metronomem, mikserem, odliczaniem, pętlami i dynamiką; eksport WAV i MP3; adnotacje (wczesny dostęp).",
      "free": "wszystko z demo publicznego."
    },
    "jianpu": {
      "title": "Demo jianpu",
      "text": "Demo dla sponsorów z przełącznikiem między jianpu (zapisem cyfrowym) a zapisem na pięciolinii.",
      "extended": "jianpu z odtwarzaniem."
    },
    "braille": {
      "title": "Demo zapisu brajlowskiego",
      "text": "Dowolny plik MusicXML jako brajlowski zapis nutowy, z tabelą, która objaśnia każdy znak.",
      "free": "brajlowski zapis nutowy z tekstem utworu, tryb faksymile, formaty „takt nad taktem” i zespołowy."
    }
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'be5805fc05b9';
