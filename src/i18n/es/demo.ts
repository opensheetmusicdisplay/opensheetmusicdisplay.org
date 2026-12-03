/** The frame of the demo pages in español (original: src/i18n/en/demo.ts). AI draft, native review pending. */
import type en from '../en/demo';
import { forms } from '../format.ts';

export default {
  "kicker": "Demos",
  "free": "Gratis",
  "openFullScreen": "Abrir en pantalla completa",
  "getExtended": "Obtener OSMD Extended",
  "goodToKnow": "Conviene saber",
  "params": {
    "h2": "Enlaza tu propia partitura",
    "text": "Los parámetros de la dirección de esta página pasan a la demo. Pon la dirección del archivo entre <code>openUrl=</code> y <code>&amp;endUrl</code>; su servidor tiene que permitir la solicitud desde este sitio (CORS).",
    "all": forms({
      "one": "{count} parámetro",
      "other": "Los {count} parámetros"
    }),
    "list": {
      "openUrl": "un archivo MusicXML para cargar: su dirección, y luego &endUrl",
      "zoom": "entre 0.1 y 5, 1 es el 100 %",
      "darkMode": "modo oscuro activado (cualquier valor)",
      "compactMode": "1: la maquetación compacta",
      "backendType": "svg (por defecto) o canvas",
      "pageFormat": "un tamaño de página como A4_P o Letter_L; Endless por defecto",
      "pageWidth": "con pageHeight: tu propio tamaño de página",
      "pageHeight": "con pageWidth: tu propio tamaño de página",
      "pageBackgroundColor": "un color hexadecimal sin el #",
      "singleHorizontalStaffline": "1: todos los compases en una sola línea",
      "horizontalScrolling": "1: desplazamiento horizontal",
      "measureRangeStart": "el primer compás que se dibuja",
      "measureRangeEnd": "el último compás que se dibuja",
      "embedded": "modo incrustado, para los cuatro parámetros show…Control",
      "showControls": "0: sin controles (incrustado)",
      "showZoomControl": "0: sin botones de zoom (incrustado)",
      "showPageFormatControl": "0: sin menú de tamaño de página (incrustado)",
      "showExportPdfControl": "0: sin botón de PDF (incrustado)",
      "showHeader": "0: sin barra de título",
      "showVersionHeader": "0: sin línea de versión",
      "overflow": "hidden, auto, scroll o visible: cómo se desplaza la página",
      "debugControls": "0: sin controles de depuración",
      "braille": "1: empezar con la partitura en musicografía braille visible",
      "dynamics": "1: mostrar los ajustes de dinámica de la reproducción"
    }
  },
  "controls": {
    "sample": "Ejemplo",
    "openFile": "Abrir archivo…",
    "zoom": "Zoom",
    "zoomOut": "Alejar",
    "zoomIn": "Acercar",
    "staffNotation": "Notación en pentagrama",
    "darkScore": "Partitura oscura",
    "playback": "Reproducción",
    "loading": "Cargando la demo…",
    "noscript": "La demo necesita JavaScript, que está desactivado en este navegador. Con JavaScript activado, la demo también funciona en su propia página:",
    "cursor": {
      "summary": "Cursor",
      "show": "Mostrar",
      "hide": "Ocultar",
      "previous": "Anterior",
      "next": "Siguiente",
      "reset": "Reiniciar",
      "follow": "Seguir el cursor",
      "incremental": "Renderizado incremental (carga al desplazarse)",
      "hint": "Con el foco en la partitura, las flechas izquierda y derecha mueven el cursor."
    },
    "page": {
      "summary": "Página y exportación",
      "size": "Tamaño de página",
      "pdf": "Crear PDF",
      "wav": "Exportar WAV",
      "mp3": "Exportar MP3"
    },
    "pageSizes": {
      "endless": "Continuo",
      "a3p": "A3 vertical",
      "a3l": "A3 horizontal",
      "a4p": "A4 vertical",
      "a4l": "A4 horizontal",
      "a5p": "A5 vertical",
      "a5l": "A5 horizontal",
      "letterP": "Carta vertical",
      "letterL": "Carta horizontal"
    },
    "transpose": {
      "summary": "Transportar",
      "semitones": "Semitonos",
      "button": "Transportar",
      "interval": "Conservar la escritura de las notas (transportar por intervalo)"
    },
    "countIn": {
      "summary": "Cuenta previa",
      "before": "Cuenta previa antes de reproducir",
      "metronome": "Volumen del metrónomo",
      "cursor": "Mostrar el cursor de la posición de reproducción durante la cuenta previa"
    },
    "dynamics": {
      "summary": "Dinámica (reproducción)",
      "play": "Reproducir la dinámica del XML",
      "perNote": "Preferir la dinámica por nota",
      "normalize": "Normalizar la dinámica",
      "perceptual": "Dinámica perceptual (dB)"
    },
    "loop": {
      "summary": "Bucle de reproducción",
      "measures": "Compases",
      "from": "Del",
      "to": "al",
      "times": "Veces",
      "pause": "Pausa (s)",
      "ramp": "Rampa de tempo (BPM)",
      "start": "Inicio",
      "end": "Fin",
      "step": "Paso",
      "set": "Fijar el bucle",
      "clear": "Quitar el bucle",
      "countIn": "Cuenta previa antes de cada repetición",
      "alternate": "Alternar la dinámica del XML entre activada y desactivada en cada repetición"
    },
    "annotations": {
      "summary": "Anotaciones (acceso anticipado)",
      "start": "Modo de anotaciones",
      "stop": "Terminar las anotaciones"
    },
    "braille": {
      "summary": "Musicografía braille",
      "show": "Mostrar la musicografía braille (debajo de la partitura)",
      "printed": "Mostrar la partitura impresa (encima del braille)",
      "lyrics": "Letra en braille",
      "facsimile": "Modo facsímil",
      "barOverBar": "Compás sobre compás (teclado)",
      "ensemble": "Conjunto (abreviaturas de instrumentos)"
    },
    "debug": {
      "summary": "Depuración",
      "boxes": "Cajas delimitadoras",
      "rerender": "Volver a dibujar",
      "clear": "Borrar"
    },
    "boxes": {
      "none": "Ninguna",
      "all": "Todas",
      "VexFlowMeasure": "Compases",
      "VexFlowGraphicalNote": "Notas gráficas",
      "VexFlowVoiceEntry": "Entradas de voz",
      "VexFlowStaffEntry": "Entradas de pentagrama",
      "GraphicalLabel": "Etiquetas",
      "VexFlowStaffLine": "Pentagramas",
      "SystemLine": "Líneas de sistema",
      "StaffLineActivitySymbol": "Símbolos de actividad",
      "VexFlowContinuousDynamicExpression": "Expresiones de dinámica"
    }
  },
  "client": {
    "score": "Partitura: las flechas izquierda y derecha mueven el cursor",
    "braille": "Musicografía braille",
    "volume": "Volumen",
    "play": "Reproducir",
    "pause": "Pausar",
    "mute": "Silenciar {name}",
    "muteButton": "Silenciar",
    "colour": "Color",
    "layers": "Capas",
    "unfinished": "La demo no terminó de cargarse. Recarga la página o ábrela en pantalla completa.",
    "failed": "No se pudo cargar la demo. Recarga la página o ábrela en pantalla completa."
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '11b4536d6b76';
