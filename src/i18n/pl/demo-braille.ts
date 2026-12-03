/** The Music Braille demo in polski (original: src/i18n/en/demo-braille.ts). AI draft, native review pending. */
import type en from '../en/demo-braille';

export default {
  "title": "Demo zapisu brajlowskiego",
  "seoTitle": "Demo brajla: z MusicXML na brajl",
  "description": "Dowolny plik MusicXML jako brajlowski zapis nutowy, z drukowaną partyturą nad nim i tabelą, która objaśnia każdy znak. Za darmo w publicznym OpenSheetMusicDisplay.",
  "heading": "Demo zapisu brajlowskiego",
  "demoLabel": "Demo zapisu brajlowskiego",
  "intro": [
    "Dowolny plik MusicXML jako brajlowski zapis nutowy, pod drukowaną partyturą, z tabelą, która słowami objaśnia każdy znak brajlowski. Za darmo w publicznym OSMD."
  ],
  "notes": [
    "Opcje brajla są w ustawieniach demo, w sekcji <em>Brajlowski zapis nutowy</em>: drukowana partytura włączona lub wyłączona, tekst utworu w brajlu, tryb faksymile, takt nad taktem dla muzyki na instrumenty klawiszowe, partytury zespołowe ze skrótami nazw instrumentów.",
    "Wczytaj własny plik MusicXML przyciskiem <em>Otwórz plik…</em>.",
    "<a href=\"{guide}\">Przewodnik po brajlowskim zapisie nutowym</a> (po angielsku) objaśnia formaty i to, dla kogo są."
  ]
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '4f121988b3c3';
