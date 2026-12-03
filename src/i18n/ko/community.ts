/** The community page in 한국어 (original: src/i18n/en/community.ts). AI draft, native review pending. */
import type en from '../en/community';

export default {
  "title": "커뮤니티",
  "seoTitle": "커뮤니티: Discord, GitHub, 사례",
  "description": "OpenSheetMusicDisplay로 개발하는 사람들이 모이는 곳: 질문은 Discord, 이슈와 pull request는 GitHub, 완성한 프로젝트는 사례 페이지로. 이 사이트의 번역도 함께합니다.",
  "kicker": "커뮤니티",
  "h1": "OSMD로 개발하는 사람들이 모이는 곳.",
  "lead": "질문, 잘못 렌더링되는 악보, 완성한 프로젝트, 이 사이트에서 내 언어로 더 잘 표현할 수 있는 문장: 각각 어디로 가져가면 되는지 여기 정리했습니다.",
  "contributors": {
    "other": "GitHub에서 {count}명이 OSMD에 코드를 기여했습니다."
  },
  "stars": {
    "other": "저장소는 스타 {count}개를 받았습니다."
  },
  "discord": {
    "h2": "Discord에서 질문하기",
    "text": "가장 빨리 답을 얻는 방법입니다. 저희나, 지난주에 같은 문제를 해결한 누군가가 답해 줍니다. MusicXML 일부와 렌더링할 때 쓰는 옵션을 함께 올려 주세요. 후원자에게는 전용 채널이 있습니다.",
    "cta": "Discord 참여하기"
  },
  "github": {
    "h2": "GitHub에서 함께 작업하기",
    "lead": "라이브러리와 이슈, pull request가 모두 하나의 공개 저장소에 있습니다.",
    "issues": {
      "title": "잘못 렌더링되는 악보 제보하기",
      "text": "MusicXML 파일과 스크린샷을 첨부해 이슈를 열어 주세요. 실제 파일이 어떤 설명보다 많은 것을 알려 줍니다.",
      "cta": "이슈 열기"
    },
    "discussions": {
      "title": "공개적으로 질문하기",
      "text": "GitHub Discussions에는 사용법 질문을 위한 Q&A 카테고리와, 만든 것을 보여 주는 \"Show and tell\" 카테고리가 있습니다. 그곳의 답변은 다음 사람도 검색해서 찾을 수 있습니다.",
      "cta": "Discussions로 가기"
    },
    "firstIssue": {
      "title": "무언가 고치기",
      "text": "\"good first issue\" 라벨이 붙은 이슈는 작고 설명이 잘 되어 있어서 코드를 처음 익히기에 좋습니다. 큰 작업을 시작하기 전에는 Discord에서 먼저 물어봐 주세요. 어디서 손대면 좋을지 알려 드리겠습니다.",
      "cta": "good first issue 보기"
    }
  },
  "showcase": {
    "h2": "만든 것을 보여 주세요",
    "text": "프로젝트를 사례에 추가하세요: Markdown 파일 하나와 스크린샷 하나를 pull request로 보내면 됩니다. 저희가 프로젝트를 직접 써 보고 pull request에서 답변드립니다.",
    "cta": "제출 방법",
    "browse": "사례 보기"
  },
  "translate": {
    "h2": "이 사이트 번역하기",
    "text": "이 사이트를 영어 외에 아홉 개 언어로 번역하고 있습니다. 번역은 AI 초안으로 시작했고, 언어마다 원어민의 검토가 필요합니다. 그중 하나가 여러분의 언어라면, 수정 사항을 담은 pull request가 그 언어를 쓰는 모든 독자에게 도움이 됩니다. 문자열은 언어별 폴더에 든 평범한 TypeScript 파일이며, 짧은 안내와 용어집이 함께 있습니다.",
    "cta": "번역 안내 읽기"
  },
  "sponsor": {
    "h2": "OSMD 후원하기",
    "text": "OSMD가 회사의 시간을 아껴 준다면, 후원이 OSMD의 유지 관리 비용이 됩니다. 후원자는 오디오 플레이어가 들어 있는 빌드인 OSMD Extended를 받습니다.",
    "cta": "OSMD 후원하기"
  },
  "newsletter": {
    "h2": "뉴스레터",
    "text": "OSMD 새 릴리스가 나오거나 사례에 새 프로젝트가 추가되면 이메일로 알려 드립니다. 구독 양식은 모든 페이지 하단에 있습니다.",
    "cta": "구독 양식으로 이동",
    "more": "새 릴리스 소식은 이렇게도 받아 보세요:",
    "watch": "GitHub에서: 저장소의 Watch를 누르고 Custom을 고른 뒤 Releases를 선택하세요.",
    "feed": "피드 리더에서: 릴리스 피드.",
    "discord": "Discord에서: 저희가 소식을 올리는 곳입니다."
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '71b5b2c5c5d1';
