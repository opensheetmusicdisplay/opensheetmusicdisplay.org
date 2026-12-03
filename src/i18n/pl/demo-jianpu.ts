/** The Jianpu demo in polski (original: src/i18n/en/demo-jianpu.ts). AI draft, native review pending. */
import type en from '../en/demo-jianpu';

export default {
  "title": "Demo jianpu",
  "seoTitle": "Demo jianpu: zapis cyfrowy",
  "description": "Jianpu (zapis cyfrowy) rysowany z MusicXML przez OSMD Extended, wersję OpenSheetMusicDisplay dla sponsorów, z odtwarzaniem i przełącznikiem z powrotem na pięciolinię.",
  "heading": "Demo jianpu",
  "demoLabel": "Demo jianpu: OSMD Extended z jianpu i odtwarzaniem",
  "intro": [
    "Jianpu, czyli zapis cyfrowy, rysowany z tego samego pliku MusicXML co zapis na pięciolinii. <em>Zapis na pięciolinii</em> w demo przełącza jeden zapis na drugi. Naciśnij <em>Odtwarzanie</em>, a potem okrągły przycisk odtwarzania, aby posłuchać.",
    "Jianpu i odtwarzanie to OSMD Extended, wersja, którą dostają nasi sponsorzy."
  ],
  "notes": [
    "Przykłady o nazwach <code>test_jianpu_…</code> to nasze pliki testowe jianpu.",
    "<em>Odtwarzanie</em> otwiera odtwarzacz: tempo, metronom i głośność każdego instrumentu.",
    "Cała reszta jest taka sama jak w <a href=\"{sponsorsDemo}\">demo dla sponsorów</a>: odliczanie, pętle, eksport WAV i MP3, PDF, brajlowski zapis nutowy."
  ]
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '82d1690bf86d';
