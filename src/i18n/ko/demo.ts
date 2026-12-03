/** The frame of the demo pages in 한국어 (original: src/i18n/en/demo.ts). AI draft, native review pending. */
import type en from '../en/demo';
import { forms } from '../format.ts';

export default {
  "kicker": "데모",
  "free": "무료",
  "openFullScreen": "전체 화면으로 열기",
  "getExtended": "OSMD Extended 받기",
  "goodToKnow": "알아 두면 좋은 점",
  "params": {
    "h2": "내 악보로 링크하기",
    "text": "이 페이지 주소에 붙인 매개변수는 데모로 전달됩니다. 파일 주소를 <code>openUrl=</code>와 <code>&amp;endUrl</code> 사이에 넣으세요. 파일이 있는 서버가 이 사이트의 요청을 허용해야 합니다(CORS).",
    "all": forms({
      "other": "매개변수 {count}개 전체"
    }),
    "list": {
      "openUrl": "불러올 MusicXML 파일: 그 주소, 그다음 &endUrl",
      "zoom": "0.1에서 5 사이, 1은 100%",
      "darkMode": "다크 모드 켜기(아무 값이나)",
      "compactMode": "1: 간결한 레이아웃",
      "backendType": "svg(기본값) 또는 canvas",
      "pageFormat": "A4_P나 Letter_L 같은 페이지 크기; 기본값은 Endless",
      "pageWidth": "pageHeight와 함께: 직접 정하는 페이지 크기",
      "pageHeight": "pageWidth와 함께: 직접 정하는 페이지 크기",
      "pageBackgroundColor": "# 없는 16진수 색상",
      "singleHorizontalStaffline": "1: 모든 마디를 한 줄에",
      "horizontalScrolling": "1: 가로로 스크롤",
      "measureRangeStart": "그릴 첫 마디",
      "measureRangeEnd": "그릴 마지막 마디",
      "embedded": "임베드 모드, 네 가지 show…Control 매개변수용",
      "showControls": "0: 컨트롤 없음(임베드)",
      "showZoomControl": "0: 확대·축소 버튼 없음(임베드)",
      "showPageFormatControl": "0: 페이지 크기 메뉴 없음(임베드)",
      "showExportPdfControl": "0: PDF 버튼 없음(임베드)",
      "showHeader": "0: 제목 표시줄 없음",
      "showVersionHeader": "0: 버전 줄 없음",
      "overflow": "hidden, auto, scroll, visible: 페이지 스크롤 방식",
      "debugControls": "0: 디버그 컨트롤 없음",
      "braille": "1: 점자 악보를 표시한 상태로 시작",
      "dynamics": "1: 재생 셈여림 설정 표시"
    }
  },
  "controls": {
    "sample": "샘플",
    "openFile": "파일 열기…",
    "zoom": "확대·축소",
    "zoomOut": "축소",
    "zoomIn": "확대",
    "staffNotation": "오선보",
    "darkScore": "어두운 악보",
    "playback": "재생",
    "loading": "데모를 불러오는 중…",
    "noscript": "데모에는 JavaScript가 필요한데, 이 브라우저에서는 꺼져 있습니다. JavaScript를 켜면 데모를 별도 페이지에서도 실행할 수 있습니다:",
    "cursor": {
      "summary": "커서",
      "show": "표시",
      "hide": "숨기기",
      "previous": "이전",
      "next": "다음",
      "reset": "처음으로",
      "follow": "커서 따라가기",
      "incremental": "점진적 렌더링(스크롤할 때 불러오기)",
      "hint": "악보에 포커스가 있을 때 왼쪽, 오른쪽 화살표 키로 커서를 움직입니다."
    },
    "page": {
      "summary": "페이지와 내보내기",
      "size": "페이지 크기",
      "pdf": "PDF 만들기",
      "wav": "WAV 내보내기",
      "mp3": "MP3 내보내기"
    },
    "pageSizes": {
      "endless": "무한",
      "a3p": "A3 세로",
      "a3l": "A3 가로",
      "a4p": "A4 세로",
      "a4l": "A4 가로",
      "a5p": "A5 세로",
      "a5l": "A5 가로",
      "letterP": "Letter 세로",
      "letterL": "Letter 가로"
    },
    "transpose": {
      "summary": "조옮김",
      "semitones": "반음",
      "button": "조옮김",
      "interval": "음표 표기 유지(음정 단위 조옮김)"
    },
    "countIn": {
      "summary": "예비 박",
      "before": "재생 전 예비 박",
      "metronome": "메트로놈 음량",
      "cursor": "예비 박 동안 재생 위치 커서 표시"
    },
    "dynamics": {
      "summary": "셈여림(재생)",
      "play": "XML 셈여림 재생",
      "perNote": "음표별 셈여림 우선",
      "normalize": "셈여림 정규화",
      "perceptual": "지각적 셈여림(dB)"
    },
    "loop": {
      "summary": "반복 재생",
      "measures": "마디",
      "from": "시작",
      "to": "끝",
      "times": "횟수",
      "pause": "쉼(초)",
      "ramp": "템포 변화(BPM)",
      "start": "시작",
      "end": "끝",
      "step": "단계",
      "set": "반복 설정",
      "clear": "반복 해제",
      "countIn": "반복할 때마다 예비 박",
      "alternate": "반복할 때마다 XML 셈여림을 번갈아 켜고 끄기"
    },
    "annotations": {
      "summary": "주석(얼리 액세스)",
      "start": "주석 모드",
      "stop": "주석 끝내기"
    },
    "braille": {
      "summary": "점자 악보",
      "show": "점자 악보 표시(악보 아래)",
      "printed": "인쇄 악보 표시(점자 위)",
      "lyrics": "점자 가사",
      "facsimile": "팩시밀리 모드",
      "barOverBar": "마디 대 마디(건반 악기)",
      "ensemble": "합주(악기 약어)"
    },
    "debug": {
      "summary": "디버그",
      "boxes": "경계 상자",
      "rerender": "다시 렌더링",
      "clear": "지우기"
    },
    "boxes": {
      "none": "없음",
      "all": "모두",
      "VexFlowMeasure": "마디",
      "VexFlowGraphicalNote": "그래픽 음표",
      "VexFlowVoiceEntry": "성부 항목",
      "VexFlowStaffEntry": "보표 항목",
      "GraphicalLabel": "레이블",
      "VexFlowStaffLine": "보표 줄",
      "SystemLine": "단 세로줄",
      "StaffLineActivitySymbol": "활동 기호",
      "VexFlowContinuousDynamicExpression": "셈여림 표현"
    }
  },
  "client": {
    "score": "악보: 왼쪽, 오른쪽 화살표 키로 커서를 움직입니다",
    "braille": "점자 악보",
    "volume": "음량",
    "play": "재생",
    "pause": "일시 정지",
    "mute": "{name} 음소거",
    "muteButton": "음소거",
    "colour": "색상",
    "layers": "레이어",
    "unfinished": "데모를 끝까지 불러오지 못했습니다. 페이지를 새로 고치거나 전체 화면으로 열어 보세요.",
    "failed": "데모를 불러올 수 없습니다. 페이지를 새로 고치거나 전체 화면으로 열어 보세요."
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '11b4536d6b76';
