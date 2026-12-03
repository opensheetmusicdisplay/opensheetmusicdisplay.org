/** The showcase index in 한국어 (original: src/i18n/en/showcase.ts). AI draft, native review pending. */
import type en from '../en/showcase';

export default {
  "title": "OSMD로 만든 프로젝트",
  "seoTitle": "OSMD로 만든 앱과 사이트",
  "description": "MusicXML 악보를 OpenSheetMusicDisplay(OSMD)로 보여 주는 음악 학습 앱, 연습 도구 등의 프로젝트. pull request로 여러분의 프로젝트도 추가하세요.",
  "kicker": "사례",
  "h1": "OSMD로 만든 프로젝트.",
  "lead": "OSMD로 악보를 보여 주는 앱과 사이트입니다. 프로젝트마다 이곳에 자체 페이지가 있어, 무엇을 하는지와 OSMD의 어떤 부분을 쓰는지 소개합니다. OSMD를 후원하는 프로젝트에는 배지가 붙고, 각 카테고리에서 맨 앞에 나옵니다.",
  "categories": {
    "learning": "학습",
    "practice": "연습",
    "publishing": "출판",
    "composition": "작곡",
    "research": "연구",
    "accessibility": "접근성",
    "tools": "도구"
  },
  "add": {
    "h2": "pull request로 여러분의 프로젝트를 추가하세요.",
    "text": "이 사이트의 저장소에 Markdown 파일 하나와 스크린샷 하나를 올리면 됩니다. 빌드가 항목을 검사하고, 저희가 프로젝트를 써 본 뒤 pull request에서 답변드립니다. 테스트하며 발견한 팁 한두 가지를 함께 드릴 때가 많습니다.",
    "steps": [
      "사이트 저장소의 showcase 폴더에 있는 템플릿 파일을 복사하세요.",
      "내용을 채우고, OSMD 악보가 보이는 스크린샷을 추가하세요.",
      "pull request를 여세요. GitHub 계정이 없으신가요? 저희에게 연락 주시면 대신 올려 드립니다."
    ],
    "cta": "제출 방법",
    "repo": "사이트 저장소"
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'fe711d334306';
