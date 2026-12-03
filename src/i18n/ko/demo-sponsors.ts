/** The sponsors demo in 한국어 (original: src/i18n/en/demo-sponsors.ts). AI draft, native review pending. */
import type en from '../en/demo-sponsors';

export default {
  "title": "후원자 데모",
  "seoTitle": "OSMD Extended 데모: 재생과 내보내기",
  "description": "후원자용 OpenSheetMusicDisplay 빌드인 OSMD Extended를 실시간으로: 재생, 템포, 메트로놈, 믹서, 반복 재생, 예비 박, WAV·MP3 내보내기.",
  "heading": "후원자 데모",
  "demoLabel": "후원자 데모: 재생이 되는 OSMD Extended",
  "intro": [
    "후원자가 받는 빌드인 OSMD Extended를, 저희가 개발할 때 쓰는 테스트 페이지의 컨트롤과 함께 보여 드립니다. <em>재생</em>을 누른 뒤 둥근 재생 버튼을 누르면 들을 수 있습니다.",
    "재생, WAV와 MP3 내보내기, 주석(얼리 액세스)은 OSMD Extended 기능이고, 나머지는 공개 OSMD에서 무료입니다."
  ],
  "notes": [
    "<em>재생</em>을 누르면 플레이어가 열립니다: 템포, 메트로놈, 악기별 음량.",
    "예비 박, 반복 재생, WAV와 MP3 내보내기는 악보 옆(휴대폰에서는 악보 위)의 설정에 있습니다. 재생 셈여림 설정은 주소에 <code>dynamics=1</code>을 붙이면 나타납니다.",
    "<em>파일 열기…</em>로 내 MusicXML을 불러오거나, 파일을 데모 위에 끌어다 놓으세요."
  ]
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '5d05d749b24b';
