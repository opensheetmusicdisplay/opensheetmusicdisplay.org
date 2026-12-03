/** The Jianpu demo in español (original: src/i18n/en/demo-jianpu.ts). AI draft, native review pending. */
import type en from '../en/demo-jianpu';

export default {
  "title": "Demo de jianpu",
  "seoTitle": "Demo de jianpu: notación numérica",
  "description": "Notación numérica jianpu dibujada desde MusicXML por OSMD Extended, la versión de OpenSheetMusicDisplay para patrocinadores, con reproducción y cambio al pentagrama.",
  "heading": "Demo de jianpu",
  "demoLabel": "Demo de jianpu: OSMD Extended con jianpu y reproducción",
  "intro": [
    "Jianpu, la notación numérica, dibujado a partir del mismo MusicXML que la notación en pentagrama. <em>Notación en pentagrama</em> en la demo cambia de una a otra. Pulsa <em>Reproducción</em> y luego el botón redondo de reproducir para escucharlo.",
    "El jianpu y la reproducción son OSMD Extended, la versión que reciben nuestros patrocinadores."
  ],
  "notes": [
    "Los ejemplos llamados <code>test_jianpu_…</code> son nuestros archivos de prueba de jianpu.",
    "<em>Reproducción</em> abre el reproductor: tempo, metrónomo y el volumen de cada instrumento.",
    "Todo lo demás es igual que en la <a href=\"{sponsorsDemo}\">demo para patrocinadores</a>: cuenta previa, bucles, exportación a WAV y MP3, PDF, musicografía braille."
  ]
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '82d1690bf86d';
