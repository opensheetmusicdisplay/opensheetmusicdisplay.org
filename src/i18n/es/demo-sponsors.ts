/** The sponsors demo in español (original: src/i18n/en/demo-sponsors.ts). AI draft, native review pending. */
import type en from '../en/demo-sponsors';

export default {
  "title": "Demo para patrocinadores",
  "seoTitle": "Demo OSMD Extended: reproducir y exportar",
  "description": "OSMD Extended, la versión de OSMD para patrocinadores, en vivo: MusicXML con reproducción, tempo, metrónomo, mezclador, bucles, cuenta previa y exportación a WAV o MP3.",
  "heading": "Demo para patrocinadores",
  "demoLabel": "Demo para patrocinadores: OSMD Extended con reproducción",
  "intro": [
    "OSMD Extended, la versión que reciben nuestros patrocinadores, con los controles de la página de pruebas con la que lo desarrollamos. Pulsa <em>Reproducción</em> y luego el botón redondo de reproducir para escucharlo.",
    "La reproducción, la exportación a WAV y MP3 y las anotaciones (acceso anticipado) son OSMD Extended; el resto es gratis en el OSMD público."
  ],
  "notes": [
    "<em>Reproducción</em> abre el reproductor: tempo, metrónomo y el volumen de cada instrumento.",
    "La cuenta previa, los bucles y la exportación a WAV y MP3 están en los ajustes junto a la partitura (encima de ella en un teléfono). Los ajustes de dinámica de la reproducción aparecen con <code>dynamics=1</code> en la dirección.",
    "Carga tu propio MusicXML con <em>Abrir archivo…</em>, o suelta el archivo sobre la demo."
  ]
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '5d05d749b24b';
