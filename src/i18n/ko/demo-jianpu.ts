/** The Jianpu demo in 한국어 (original: src/i18n/en/demo-jianpu.ts). AI draft, native review pending. */
import type en from '../en/demo-jianpu';

export default {
  "title": "숫자보 데모",
  "seoTitle": "숫자보 데모: 숫자 기보법",
  "description": "후원자용 OpenSheetMusicDisplay 빌드인 OSMD Extended가 MusicXML로 그리는 숫자 기보법인 숫자보. 재생할 수 있고 오선보로 다시 전환할 수 있습니다.",
  "heading": "숫자보 데모",
  "demoLabel": "숫자보 데모: 숫자보와 재생이 되는 OSMD Extended",
  "intro": [
    "숫자 기보법인 숫자보(简谱)를 오선보와 같은 MusicXML로 그립니다. 데모의 <em>오선보</em>로 둘을 서로 전환합니다. <em>재생</em>을 누른 뒤 둥근 재생 버튼을 누르면 들을 수 있습니다.",
    "숫자보와 재생은 후원자가 받는 빌드인 OSMD Extended 기능입니다."
  ],
  "notes": [
    "<code>test_jianpu_…</code>라는 이름의 샘플은 저희의 숫자보 테스트 파일입니다.",
    "<em>재생</em>을 누르면 플레이어가 열립니다: 템포, 메트로놈, 악기별 음량.",
    "나머지는 모두 <a href=\"{sponsorsDemo}\">후원자 데모</a>와 같습니다: 예비 박, 반복 재생, WAV와 MP3 내보내기, PDF, 점자 악보."
  ]
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '82d1690bf86d';
