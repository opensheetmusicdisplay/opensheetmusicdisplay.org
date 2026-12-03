/** The Music Braille demo in 한국어 (original: src/i18n/en/demo-braille.ts). AI draft, native review pending. */
import type en from '../en/demo-braille';

export default {
  "title": "점자 악보 데모",
  "seoTitle": "점자 악보 데모: MusicXML을 점자로",
  "description": "어떤 MusicXML 파일이든 점자 악보로 보여 줍니다. 위에는 인쇄 악보가, 아래에는 모든 점자 기호를 설명하는 표가 있습니다. 공개 OpenSheetMusicDisplay에서 무료.",
  "heading": "점자 악보 데모",
  "demoLabel": "점자 악보 데모",
  "intro": [
    "어떤 MusicXML 파일이든 인쇄 악보 아래에 점자 악보로 보여 주고, 모든 점자 기호를 말로 설명하는 표가 함께 있습니다. 공개 OSMD에서 무료입니다."
  ],
  "notes": [
    "점자 옵션은 데모 설정의 <em>점자 악보</em> 아래에 있습니다: 인쇄 악보 표시 여부, 점자 가사, 팩시밀리 모드, 건반 음악용 마디 대 마디(bar-over-bar), 악기 약어가 들어간 합주 악보.",
    "<em>파일 열기…</em>로 내 MusicXML을 불러오세요.",
    "<a href=\"{guide}\">점자 악보 사용자 가이드</a>(영어)에서 각 형식과 그 형식이 누구를 위한 것인지 설명합니다."
  ]
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '4f121988b3c3';
