/** The sponsors demo in polski (original: src/i18n/en/demo-sponsors.ts). AI draft, native review pending. */
import type en from '../en/demo-sponsors';

export default {
  "title": "Demo dla sponsorów",
  "seoTitle": "Demo OSMD Extended: odtwarzanie i eksport",
  "description": "OSMD Extended, wersja OpenSheetMusicDisplay dla sponsorów, na żywo: MusicXML z odtwarzaniem, tempem, metronomem, mikserem, pętlami, odliczaniem i eksportem WAV lub MP3.",
  "heading": "Demo dla sponsorów",
  "demoLabel": "Demo dla sponsorów: OSMD Extended z odtwarzaniem",
  "intro": [
    "OSMD Extended, wersja, którą dostają nasi sponsorzy, z elementami sterującymi strony testowej, na której je rozwijamy. Naciśnij <em>Odtwarzanie</em>, a potem okrągły przycisk odtwarzania, aby posłuchać.",
    "Odtwarzanie, eksport WAV i MP3 oraz adnotacje (wczesny dostęp) to OSMD Extended; reszta jest za darmo w publicznym OSMD."
  ],
  "notes": [
    "<em>Odtwarzanie</em> otwiera odtwarzacz: tempo, metronom i głośność każdego instrumentu.",
    "Odliczanie, pętle oraz eksport WAV i MP3 są w ustawieniach obok partytury (na telefonie nad nią). Ustawienia dynamiki odtwarzania pojawiają się po dodaniu <code>dynamics=1</code> do adresu.",
    "Wczytaj własny plik MusicXML przyciskiem <em>Otwórz plik…</em> albo upuść plik na demo."
  ]
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '5d05d749b24b';
