/** The frame of a showcase entry's page in 한국어 (original: src/i18n/en/showcase-entry.ts). AI draft, native review pending. */
import type en from '../en/showcase-entry';

export default {
  "title": "{name}, OSMD로 만든 프로젝트",
  "facts": {
    "maker": "만든 곳",
    "country": "국가",
    "platforms": "지원 플랫폼",
    "uses": "OSMD 사용 기능",
    "source": "소스",
    "added": "등록일"
  },
  "source": {
    "open": "오픈 소스",
    "public": "공개, 라이선스 없음",
    "closed": "비공개 소스"
  },
  "platforms": {
    "web": "웹",
    "ios": "iOS",
    "android": "Android",
    "desktop": "데스크톱",
    "node": "Node.js"
  },
  "uses": {
    "rendering": "렌더링",
    "cursor": "커서",
    "coloring": "색상 입히기",
    "transposition": "조옮김",
    "braille": "점자 악보",
    "headless": "헤드리스",
    "playback": "재생",
    "jianpu": "숫자보",
    "native": "OSMD Native",
    "annotations": "주석"
  },
  "visit": "{name} 방문하기",
  "outdated": "본인의 프로젝트인데 오래된 내용이 있나요? {pr}. 또는 {email} 주소로 알려 주세요.",
  "pr": "pull request를 보내 주세요"
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'b4d512740b14';
