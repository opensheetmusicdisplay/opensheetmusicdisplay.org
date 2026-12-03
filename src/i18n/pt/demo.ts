/** The frame of the demo pages in português (Brasil) (original: src/i18n/en/demo.ts). AI draft, native review pending. */
import type en from '../en/demo';
import { forms } from '../format.ts';

export default {
  "kicker": "Demos",
  "free": "Grátis",
  "openFullScreen": "Abrir em tela cheia",
  "getExtended": "Obter o OSMD Extended",
  "goodToKnow": "Bom saber",
  "params": {
    "h2": "Link para a sua própria partitura",
    "text": "Os parâmetros no endereço desta página vão para a demo. Coloque o endereço do arquivo entre <code>openUrl=</code> e <code>&amp;endUrl</code>; o servidor dele precisa permitir a requisição vinda deste site (CORS).",
    "all": forms({
      "zero": "{count} parâmetros",
      "one": "{count} parâmetro",
      "other": "Todos os {count} parâmetros"
    }),
    "list": {
      "openUrl": "um arquivo MusicXML para carregar: o endereço dele, depois &endUrl",
      "zoom": "entre 0.1 e 5, 1 é 100%",
      "darkMode": "modo escuro ativado (qualquer valor)",
      "compactMode": "1: o layout compacto",
      "backendType": "svg (o padrão) ou canvas",
      "pageFormat": "um tamanho de página como A4_P ou Letter_L; Endless por padrão",
      "pageWidth": "com pageHeight: o seu próprio tamanho de página",
      "pageHeight": "com pageWidth: o seu próprio tamanho de página",
      "pageBackgroundColor": "uma cor hexadecimal sem o #",
      "singleHorizontalStaffline": "1: todos os compassos em uma linha",
      "horizontalScrolling": "1: rolar para os lados",
      "measureRangeStart": "o primeiro compasso a desenhar",
      "measureRangeEnd": "o último compasso a desenhar",
      "embedded": "modo incorporado, para os quatro parâmetros show…Control",
      "showControls": "0: sem controles (incorporado)",
      "showZoomControl": "0: sem botões de zoom (incorporado)",
      "showPageFormatControl": "0: sem menu de tamanho de página (incorporado)",
      "showExportPdfControl": "0: sem botão de PDF (incorporado)",
      "showHeader": "0: sem barra de título",
      "showVersionHeader": "0: sem linha de versão",
      "overflow": "hidden, auto, scroll ou visible: como a página rola",
      "debugControls": "0: sem controles de depuração",
      "braille": "1: começar com a partitura em musicografia braille visível",
      "dynamics": "1: mostrar as configurações de dinâmica da reprodução"
    }
  },
  "controls": {
    "sample": "Exemplo",
    "openFile": "Abrir arquivo…",
    "zoom": "Zoom",
    "zoomOut": "Diminuir zoom",
    "zoomIn": "Aumentar zoom",
    "staffNotation": "Notação em pauta",
    "darkScore": "Partitura escura",
    "playback": "Reprodução",
    "loading": "Carregando a demo…",
    "noscript": "A demo precisa de JavaScript, que está desativado neste navegador. Com ele ativado, a demo também roda em uma página própria:",
    "cursor": {
      "summary": "Cursor",
      "show": "Mostrar",
      "hide": "Ocultar",
      "previous": "Anterior",
      "next": "Próximo",
      "reset": "Reiniciar",
      "follow": "Seguir o cursor",
      "incremental": "Renderização incremental (carrega ao rolar)",
      "hint": "Com a partitura em foco, as setas para a esquerda e para a direita movem o cursor."
    },
    "page": {
      "summary": "Página e exportação",
      "size": "Tamanho da página",
      "pdf": "Criar PDF",
      "wav": "Exportar WAV",
      "mp3": "Exportar MP3"
    },
    "pageSizes": {
      "endless": "Contínua",
      "a3p": "A3 retrato",
      "a3l": "A3 paisagem",
      "a4p": "A4 retrato",
      "a4l": "A4 paisagem",
      "a5p": "A5 retrato",
      "a5l": "A5 paisagem",
      "letterP": "Carta retrato",
      "letterL": "Carta paisagem"
    },
    "transpose": {
      "summary": "Transpor",
      "semitones": "Semitons",
      "button": "Transpor",
      "interval": "Manter a grafia das notas (transpor por intervalo)"
    },
    "countIn": {
      "summary": "Contagem inicial",
      "before": "Contagem antes da reprodução",
      "metronome": "Volume do metrônomo",
      "cursor": "Mostrar o cursor da posição de reprodução durante a contagem"
    },
    "dynamics": {
      "summary": "Dinâmica (reprodução)",
      "play": "Tocar a dinâmica do XML",
      "perNote": "Preferir dinâmica por nota",
      "normalize": "Normalizar a dinâmica",
      "perceptual": "Dinâmica perceptual (dB)"
    },
    "loop": {
      "summary": "Loop de reprodução",
      "measures": "Compassos",
      "from": "De",
      "to": "até",
      "times": "Vezes",
      "pause": "Pausa (s)",
      "ramp": "Aceleração do andamento (BPM)",
      "start": "Início",
      "end": "Fim",
      "step": "Passo",
      "set": "Definir loop",
      "clear": "Remover loop",
      "countIn": "Contagem antes de cada repetição",
      "alternate": "Alternar a dinâmica do XML entre ligada e desligada a cada repetição"
    },
    "annotations": {
      "summary": "Anotações (acesso antecipado)",
      "start": "Modo de anotações",
      "stop": "Sair das anotações"
    },
    "braille": {
      "summary": "Musicografia braille",
      "show": "Mostrar a musicografia braille (abaixo da partitura)",
      "printed": "Mostrar a partitura impressa (acima do braille)",
      "lyrics": "Letra em braille",
      "facsimile": "Modo fac-símile",
      "barOverBar": "Compasso sobre compasso (teclado)",
      "ensemble": "Conjunto (abreviações dos instrumentos)"
    },
    "debug": {
      "summary": "Depuração",
      "boxes": "Caixas delimitadoras",
      "rerender": "Renderizar de novo",
      "clear": "Limpar"
    },
    "boxes": {
      "none": "Nenhuma",
      "all": "Todas",
      "VexFlowMeasure": "Compassos",
      "VexFlowGraphicalNote": "Notas gráficas",
      "VexFlowVoiceEntry": "Entradas de voz",
      "VexFlowStaffEntry": "Entradas de pauta",
      "GraphicalLabel": "Rótulos",
      "VexFlowStaffLine": "Linhas de pauta",
      "SystemLine": "Linhas de sistema",
      "StaffLineActivitySymbol": "Símbolos de atividade",
      "VexFlowContinuousDynamicExpression": "Expressões de dinâmica"
    }
  },
  "client": {
    "score": "Partitura: as setas para a esquerda e para a direita movem o cursor",
    "braille": "Musicografia braille",
    "volume": "Volume",
    "play": "Tocar",
    "pause": "Pausar",
    "mute": "Silenciar {name}",
    "muteButton": "Silenciar",
    "colour": "Cor",
    "layers": "Camadas",
    "unfinished": "A demo não terminou de carregar. Recarregue a página ou abra em tela cheia.",
    "failed": "Não foi possível carregar a demo. Recarregue a página ou abra em tela cheia."
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '11b4536d6b76';
