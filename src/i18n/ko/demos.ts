/** The demos overview in 한국어 (original: src/i18n/en/demos.ts). AI draft, native review pending. */
import type en from '../en/demos';

export default {
  "title": "데모",
  "seoTitle": "데모: MusicXML 렌더링, 재생, 점자",
  "description": "OpenSheetMusicDisplay 실시간 데모: 공개 라이브러리, 재생과 오디오 내보내기가 있는 OSMD Extended, 숫자보, 점자 악보.",
  "kicker": "데모",
  "h1": "설치하기 전에 먼저 써 보세요.",
  "lead": "모든 데모는 실제 MusicXML로 브라우저에서 OSMD를 실행합니다. 코드를 작성하지 않고 내 파일을 열어 보고 싶으신가요? 그럴 때 쓰는 것이 {tools}입니다.",
  "caption": "무치오 클레멘티, 소나티네 다장조 Op. 36 No. 1.",
  "listH2": "네 가지 데모",
  "listLead": "<strong>무료</strong>는 공개 OSMD입니다. <strong>OSMD Extended</strong>는 후원자가 받는 빌드입니다: {sponsor}.",
  "sponsorLink": "받는 방법",
  "free": "무료",
  "githubPages": "(GitHub Pages)",
  "extendedLabel": "OSMD Extended: ",
  "freeLabel": "무료: ",
  "demos": {
    "public": {
      "title": "공개 데모",
      "text": "npm에 있는 그대로의 공개 OSMD입니다.",
      "free": "샘플 또는 내 파일, 확대·축소, 페이지 크기, 다크 모드, 커서, 조옮김(음정 단위 포함), PDF 내보내기, 점자 악보, 디버그 상자."
    },
    "sponsors": {
      "title": "후원자 데모",
      "text": "공개 데모에 OSMD Extended가 더하는 모든 기능입니다. 이 데모는 소리를 들을 수 있습니다.",
      "extended": "템포, 메트로놈, 믹서, 예비 박, 반복 재생, 셈여림을 지원하는 재생; WAV와 MP3 내보내기; 주석(얼리 액세스).",
      "free": "공개 데모의 모든 기능."
    },
    "jianpu": {
      "title": "숫자보 데모",
      "text": "숫자보(简谱)와 오선보를 전환할 수 있는 후원자 데모입니다.",
      "extended": "숫자보, 재생 포함."
    },
    "braille": {
      "title": "점자 악보 데모",
      "text": "어떤 MusicXML 파일이든 점자 악보로 보여 주고, 모든 기호를 설명하는 표가 함께 있습니다.",
      "free": "가사, 팩시밀리, 마디 대 마디(bar-over-bar), 합주 형식을 지원하는 점자 악보."
    }
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'be5805fc05b9';
