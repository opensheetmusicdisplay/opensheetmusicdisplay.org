/** The Jianpu demo in português (Brasil) (original: src/i18n/en/demo-jianpu.ts). AI draft, native review pending. */
import type en from '../en/demo-jianpu';

export default {
  "title": "Demo de jianpu",
  "seoTitle": "Demo de jianpu: notação numérica",
  "description": "Notação numérica jianpu desenhada a partir de MusicXML pelo OSMD Extended, a versão do OpenSheetMusicDisplay para patrocinadores, com reprodução e volta à pauta.",
  "heading": "Demo de jianpu",
  "demoLabel": "Demo de jianpu: OSMD Extended com jianpu e reprodução",
  "intro": [
    "Jianpu, a notação numérica, desenhada a partir do mesmo MusicXML que a notação em pauta. <em>Notação em pauta</em>, na demo, alterna entre uma e outra. Clique em <em>Reprodução</em> e depois no botão redondo de tocar para ouvir.",
    "Jianpu e reprodução são do OSMD Extended, a versão que nossos patrocinadores recebem."
  ],
  "notes": [
    "Os exemplos chamados <code>test_jianpu_…</code> são os nossos arquivos de teste de jianpu.",
    "<em>Reprodução</em> abre o player: andamento, metrônomo e o volume de cada instrumento.",
    "Todo o resto é igual à <a href=\"{sponsorsDemo}\">demo para patrocinadores</a>: contagem inicial, loops, exportação em WAV e MP3, PDF, musicografia braille."
  ]
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '82d1690bf86d';
