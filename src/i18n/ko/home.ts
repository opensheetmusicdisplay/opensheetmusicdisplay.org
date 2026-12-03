/** The home page in 한국어 (original: src/i18n/en/home.ts). AI draft, native review pending. */
import type en from '../en/home';

export default {
  "seoTitle": "브라우저에서 MusicXML 악보 렌더링",
  "description": "OSMD는 MusicXML을 브라우저와 Node.js에서 악보로 렌더링하는 오픈 소스 TypeScript 라이브러리입니다. BSD-3 라이선스로 무료이며 2016년부터 빈에서 관리하고 있습니다.",
  "kicker": "오픈 소스 · MusicXML · TypeScript",
  "h1": "MusicXML에서 바로 웹 앱 속 악보로.",
  "lead": "OpenSheetMusicDisplay(OSMD)는 브라우저와 Node.js에서 MusicXML을 렌더링합니다. BSD-3 라이선스로 무료이고 VexFlow를 기반으로 하며, 2016년부터 빈에서 저희가 관리하고 있습니다. 이 페이지의 악보가 바로 실시간으로 동작하는 OSMD입니다. 확대·축소와 점자 변환은 무료이고, 재생을 누르면 후원자용 빌드인 OSMD Extended를 들을 수 있습니다.",
  "ctaStart": "시작하기",
  "ctaDemos": "데모 보기",
  "caption": "무치오 클레멘티, 소나티네 다장조 Op. 36 No. 1, 1악장.",
  "hero": {
    "version": "버전 {version}, {date} 출시",
    "star": "GitHub에서 스타 주기",
    "stars": { "other": "스타 {count}개" }
  },
  "stats": {
    "npm": "npm 다운로드(최근 30일)",
    "stars": "GitHub 스타",
    "contributors": "기여자",
    "sponsors": "GitHub 후원자",
    "version": "현재 버전",
    "released": "{date} 출시"
  },
  "trusted": {
    "h2": "OSMD를 신뢰하는 프로젝트",
    "own": "자체 프로젝트"
  },
  "start": {
    "kicker": "시작하기",
    "h2": "일곱 줄로 첫 악보를 띄우세요.",
    "text": "npm으로 설치하고, OSMD에 컨테이너와 MusicXML 파일을 지정한 뒤 렌더링하면 됩니다. React, Vue, Angular, Svelte는 물론 프레임워크 없이도 동작하며 TypeScript 타입이 포함되어 있습니다.",
    "guide": "가이드 읽기",
    "api": "API 레퍼런스",
    "terminal": "터미널"
  },
  "free": {
    "kicker": "무료 오픈 소스",
    "h2": "10년 동안 다듬어 온 까다로운 사보 사례들, 무료로 쓰세요.",
    "text": "이 목록의 기능은 모두 npm 패키지에 들어 있고 BSD-3 라이선스입니다. 각 카드에서 지금 바로 동작하는 모습을 볼 수 있습니다.",
    "items": {
      "render": {
        "title": "MusicXML을 악보로",
        "text": ".musicxml이나 압축된 .mxl을 불러오면 주어진 너비에 맞춰 다시 배치되는 SVG를 얻습니다. 브라우저에서, 또는 미리 보기와 인쇄용으로 Node.js에서 헤드리스로 동작합니다.",
        "link": "이 페이지 맨 위의 악보"
      },
      "braille": {
        "title": "점자 악보",
        "text": "같은 파일을 시각장애인을 위한 점자 악보로 바꿉니다. 공개 OSMD는 버전 2.1.1부터 지원합니다.",
        "link": "위 악보에서 점자 누르기"
      },
      "transpose": {
        "title": "음정 단위 조옮김",
        "text": "반음 단위로 조옮김하거나, 음정 단위로 조옮김해 새 조에 맞는 표기를 유지합니다. 온음 내리면 다장조의 A♯은 A♭이 아니라 G♯이 됩니다.",
        "link": "공개 데모에서 해 보기"
      },
      "pedals": {
        "title": "페달 기호",
        "text": "Ped. 기호와 페달 선, 둘을 함께 쓴 경우까지 지원하며, 단이 바뀌어도 이어지고 보표 아래의 빔과 겹치지 않습니다.",
        "link": "공개 데모에서 \"OSMD Function Test - Pedals\" 선택"
      },
      "wavy": {
        "title": "물결선",
        "text": "트릴 선이 앞의 꾸밈음이 아니라 주음에서 시작하고, 단이 바뀌어도 이어집니다.",
        "link": "공개 데모에서 \"OSMD Function Test - Ornaments\" 선택"
      },
      "cursor": {
        "title": "커서와 색상",
        "text": "악보를 음표 하나씩 따라가고, 코드나 파일에서 음표, 기둥, 음표 머리에 색을 입힙니다.",
        "link": "공개 데모의 \"Cursor controls\"에 있는 Show와 Next"
      }
    }
  },
  "sponsor": {
    "kicker": "후원자를 위한 기능",
    "h2": "후원자가 OSMD를 지키고, 더 많은 기능을 얻습니다.",
    "text": "OSMD가 무료인 것은 기업과 개발자들이 후원하기 때문입니다. 후원자는 아래 기능이 들어 있는 OSMD Extended와, 코드를 직접 작성하는 팀의 지원을 받습니다. 기업은 기업 라이선스를 선택할 수 있습니다. 요금은 연 단위로 청구되며 인보이스를 발행해 드립니다.",
    "cta": "후원 등급과 기업 라이선스",
    "items": {
      "playback": {
        "title": "재생",
        "text": "재생, 일시 정지, 템포, 메트로놈, 반복 재생, 파트별 볼륨을 조절하는 믹서를 지원하며 커서가 음악을 따라갑니다. 위에서 재생을 눌러 들어 보세요."
      },
      "export": {
        "title": "오디오 내보내기",
        "text": "악보를 WAV나 MP3로 저장합니다. 플레이어와 같은 소리로 브라우저에서 만듭니다."
      },
      "jianpu": {
        "title": "숫자보(简谱)",
        "text": "중국과 아시아 전역의 독자를 위한 숫자 기보법을 OSMD Extended의 별도 빌드로 제공합니다."
      },
      "annotations": {
        "title": "주석(얼리 액세스)",
        "text": "악보 위의 코멘트와 기호를 레이어로 묶어 파일로 저장하고 불러옵니다. 레이아웃이 바뀌어도 각 주석은 원래 박에 그대로 있습니다."
      },
      "native": {
        "title": "OSMD Native",
        "text": "React Native, iOS(Swift), Android(Kotlin) 앱에서 OSMD를 쓸 수 있습니다."
      }
    }
  },
  "showcase": {
    "kicker": "OSMD로 만든 프로젝트",
    "h2": "사람들이 OSMD로 만드는 것들.",
    "all": "모든 프로젝트",
    "noteBefore": "OSMD로 무언가를 만드셨나요?",
    "noteLink": "Pull request로 추가하세요",
    "noteAfter": ". 저희가 검토하고 테스트한 뒤, 공개 전에 개선 제안을 보내 드립니다."
  },
  "wall": {
    "kicker": "후원자",
    "h2": "OSMD를 이어가게 하는 후원자들.",
    "label": "로고가 있는 후원자",
    "link": "모든 후원자"
  },
  "custom": {
    "kicker": "맞춤 개발",
    "h2": "OSMD가 더 많은 일을 해야 하나요? OSMD는 저희가 관리합니다.",
    "text": "저희는 OSMD의 한계가 어디인지, 그리고 그것을 어떻게 넓히는지 알고 있습니다. 기업들은 맞춤 기능, 통합, 성능 개선, 모바일 앱, 재생 기능, 그리고 연주를 악보와 비교해 알려 주는 연습 피드백 개발을 저희에게 맡깁니다.",
    "cta": "프로젝트 상담하기"
  },
  "community": {
    "kicker": "커뮤니티",
    "h2": "질문과 답변, 그리고 다음 계획.",
    "discord": {
      "title": "Discord",
      "text": "팀과 다른 개발자에게 질문하고, 만든 것을 공유하고, 새 버전 소식을 가장 먼저 받아 보세요."
    },
    "github": {
      "title": "GitHub",
      "text": "잘못 표시되는 악보를 제보하고, 코드를 읽고, pull request를 보내세요."
    },
    "contribute": {
      "title": "기여하기",
      "text": "프로젝트를 사례에 추가하거나, 이 사이트를 번역하거나, 이슈를 해결해 주세요."
    },
    "updates": {
      "h3": "최근 소식",
      "all": "모든 글"
    }
  },
  "compare": {
    "kicker": "비교",
    "h2": "OSMD, VexFlow, Verovio, alphaTab, abcjs.",
    "link": "출처가 포함된 전체 비교",
    "text": "브라우저에서 악보를 그리는 오픈 소스 라이브러리는 다섯 가지가 있고, 각각 다른 작업을 위해 만들어졌습니다. 여기서는 가장 큰 차이만 보여 드립니다. 전체 비교에서는 각 항목을 해당 프로젝트의 공식 문서에 연결해 두었습니다.",
    "caption": "OSMD와 VexFlow, Verovio, alphaTab, abcjs 비교(요약)",
    "rows": {
      "input": "MusicXML 읽기",
      "layout": "파일에서 악보 전체를 자동 배치",
      "playback": "커서가 있는 오디오 재생",
      "braille": "점자 악보",
      "license": "라이선스"
    }
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'ffa6ccd109fb';
