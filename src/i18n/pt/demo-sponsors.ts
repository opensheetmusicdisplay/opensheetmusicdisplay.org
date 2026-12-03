/** The sponsors demo in português (Brasil) (original: src/i18n/en/demo-sponsors.ts). AI draft, native review pending. */
import type en from '../en/demo-sponsors';

export default {
  "title": "Demo para patrocinadores",
  "seoTitle": "Demo do OSMD Extended: reprodução",
  "description": "OSMD Extended, versão do OpenSheetMusicDisplay para patrocinadores: MusicXML ao vivo com reprodução, andamento, metrônomo, mixer, loops, contagem e exportação WAV ou MP3.",
  "heading": "Demo para patrocinadores",
  "demoLabel": "Demo para patrocinadores: OSMD Extended com reprodução",
  "intro": [
    "O OSMD Extended, a versão que nossos patrocinadores recebem, com os controles da página de testes que usamos para desenvolvê-lo. Clique em <em>Reprodução</em> e depois no botão redondo de tocar para ouvir.",
    "Reprodução, exportação em WAV e MP3 e anotações (acesso antecipado) são do OSMD Extended; o resto é grátis no OSMD público."
  ],
  "notes": [
    "<em>Reprodução</em> abre o player: andamento, metrônomo e o volume de cada instrumento.",
    "Contagem inicial, loops e exportação em WAV e MP3 ficam nas configurações ao lado da partitura (acima dela no celular). As configurações de dinâmica da reprodução aparecem com <code>dynamics=1</code> no endereço.",
    "Carregue o seu próprio MusicXML com <em>Abrir arquivo…</em> ou solte o arquivo sobre a demo."
  ]
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '5d05d749b24b';
