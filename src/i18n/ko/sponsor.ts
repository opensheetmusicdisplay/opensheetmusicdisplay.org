/** The sponsor page in 한국어 (original: src/i18n/en/sponsor.ts). AI draft, native review pending. */
import type en from '../en/sponsor';

export default {
  "seoTitle": "OSMD 후원하고 OSMD Extended 받기",
  "description": "후원자는 OpenSheetMusicDisplay를 지원하고 OSMD Extended(재생, 오디오 내보내기, 숫자보, 주석, OSMD Native)를 받습니다. 기업은 연간 라이선스를 인보이스로 구매합니다.",
  "hero": {
    "kicker": "OSMD 후원",
    "h1": "OSMD를 무료로 지키고, 무료가 아닌 기능도 받으세요.",
    "sponsors": {
      "other": "OSMD가 무료인 건 지금 GitHub에서 기업과 개발자의 후원 {count}건이 이어지고 있기 때문입니다."
    },
    "lead": "후원 하나하나가 개발비가 됩니다. 월 {price_enthusiast}부터는 이 페이지의 악보를 재생하는 빌드인 OSMD Extended도 받을 수 있습니다.",
    "ctaSponsor": "GitHub에서 후원하기",
    "ctaLicense": "기업 라이선스",
    "caption": "무치오 클레멘티, 소나티네 다장조 Op. 36 No. 1. 재생을 누르면 OSMD Extended를 들을 수 있습니다."
  },
  "features": {
    "kicker": "OSMD Extended",
    "h2": "후원자가 받는 것",
    "intro": "OSMD Extended는 공개 OSMD에 아래 기능을 더한 빌드입니다. GitHub의 후원자 저장소에서 제공되며, 공개 OSMD용으로 작성한 코드가 수정 없이 그대로 동작합니다.",
    "items": [
      {
        "title": "재생",
        "text": "위의 악보가 바로 이 기능으로 재생됩니다. 재생, 일시 정지, 템포, 메트로놈을 지원하고 커서가 음악을 따라갑니다. 소리는 재생을 누를 때 불러오며, 그 전에는 불러오지 않습니다.",
        "note": "위에서 해 보세요"
      },
      {
        "title": "오디오 내보내기(WAV, MP3)",
        "text": "악보의 재생을 브라우저에서 WAV나 MP3 파일로 만듭니다. 악기 소리는 플레이어와 같습니다. MP3 인코더는 누군가 내보내기를 할 때만 불러옵니다.",
        "note": ""
      },
      {
        "title": "숫자보(简谱)",
        "text": "같은 MusicXML 파일로 만드는 숫자 기보법이며, 재생도 됩니다. 후원자 저장소의 별도 브랜치에 있습니다.",
        "note": ""
      },
      {
        "title": "주석",
        "text": "악보 위에 코멘트와 기호를 얹고, 레이어 단위로 XML 파일에 저장하고 불러옵니다. 메뉴에서 추가하고 편집할 수 있습니다.",
        "note": "얼리 액세스"
      },
      {
        "title": "OSMD Native",
        "text": "네이티브 앱에서 쓰는 OSMD: React Native, iOS(Swift), Android(Kotlin, Compose)용 라이브러리입니다.",
        "note": ""
      }
    ],
    "free": "공개 OSMD에서 누구나 무료로 쓸 수 있는 기능: 페달 기호, 물결선, 음정 단위 조옮김, 점자 악보(위 악보의 점자 버튼)."
  },
  "tiers": {
    "h2": "후원 등급",
    "note": "월 단위, 미국 달러, GitHub Sponsors를 통한 결제입니다. 각 등급에는 앞 등급의 혜택이 모두 포함됩니다. {date} 기준 GitHub에 올라 있는 내용입니다.",
    "perMonth": "/월",
    "cta": "GitHub에서 등급 고르기",
    "signupBefore": "이미 후원하고 계신가요?",
    "signupLink": "여기서 등록하시면",
    "signupAfter": " 저장소와 Discord의 후원자 채널에 추가해 드립니다.",
    "enthusiast": {
      "name": "Music Enthusiast",
      "forWhom": "개인 개발자",
      "perks": [
        "OSMD Extended: 재생, 오디오 내보내기(WAV, MP3), 숫자보(简谱), 주석(얼리 액세스), OSMD Native(React Native, iOS, Android)",
        "이슈를 등록할 수 있는 GitHub의 후원자 저장소",
        "Discord의 후원자 채널",
        "원하시면 이 웹사이트에 이름 게재",
        "OSMD 티셔츠, 스티커, 빈에서 보내는 엽서"
      ]
    },
    "generous": {
      "name": "Generous Enthusiast",
      "forWhom": "더 많이 후원하고 싶은 개발자",
      "perks": ["원하시면 이 웹사이트에 아낌없는 후원자로 이름 게재"]
    },
    "developer": {
      "name": "Music Developer",
      "forWhom": "OSMD로 제품을 개발하는 소규모 팀",
      "perks": ["Discord의 개발자 채팅", "이 웹사이트에 링크가 걸린 로고 게재"]
    },
    "business": {
      "name": "Business / Agency",
      "forWhom": "저희 개발자의 직접 지원이 필요한 기업과 에이전시",
      "perks": [
        "저희 개발자의 화상 통화 지원, 월 1.5시간",
        "Discord의 전용 비공개 지원 채널",
        "귀사 버그 수정의 우선 처리",
        "이 웹사이트에 링크가 걸린 큰 로고 게재"
      ]
    },
    "maestro": {
      "name": "Maestro",
      "forWhom": "OSMD를 기반으로 개발하는 기업",
      "perks": ["화상 통화 지원, 월 3시간(쓰지 않은 시간은 다음 달로 이월되지 않음)", "OSMD 로드맵 열람, 그리고 우선순위에 의견을 낼 기회"]
    },
    "fund": {
      "name": "Developer Fund",
      "forWhom": "OSMD가 함께 성장해야 하는 기업",
      "perks": ["귀사 프로젝트에 필요한 작업에 전념하는 개발 시간", "저희 개발자의 정기적인 1:1 지원"]
    }
  },
  "license": {
    "kicker": "기업용",
    "h2": "OSMD Extended 라이선스",
    "text": "기업은 OSMD Extended를 라이선스로 구매합니다. 요금은 연 단위로 청구되며 인보이스를 발행해 드립니다. 받는 것은 후원 등급에 포함된 것과 같은 OSMD Extended입니다.",
    "button": "결제 페이지 준비 중",
    "until": "결제 페이지가 열리기 전까지는 요청하시면 인보이스를 보내 드립니다:"
  },
  "wall": {
    "h2": "후원자",
    "count": {
      "other": "현재 GitHub에서 후원 {count}건이 OSMD를 지원하고 있습니다."
    },
    "text": "Music Developer 등급부터는 이 페이지에 후원자의 로고가 링크와 함께 실리고, Business / Agency 등급부터는 큰 로고로 실립니다.",
    "label": "로고가 있는 후원자",
    "empty": "Music Developer 등급(월 {price_developer})부터 후원자의 로고가 링크와 함께 여기에 실립니다.",
    "asOf": "{date}에 GitHub Sponsors에서 읽어 온 정보입니다."
  },
  "names": {
    "h3": "공개 후원자",
    "intro": "GitHub에서 OSMD를 공개로 후원하는 모든 후원자를 등급과 관계없이 싣습니다. 이름을 누르면 GitHub 프로필로 이동합니다."
  },
  "custom": {
    "h2": "후원 등급으로는 부족한가요?",
    "text": "OSMD에 아직 없는 기능, 또는 정해진 날짜까지 필요한 통합: 범위를 확정하고 서면 견적을 드린 뒤, 하나의 프로젝트로 만들어 드립니다.",
    "cta": "맞춤 개발"
  },
  "faq": {
    "h2": "기업이 자주 묻는 질문",
    "items": [
      {
        "q": "후원자는 무엇을 받나요?",
        "a": "월 {price_enthusiast}부터: GitHub 후원자 저장소의 OSMD Extended와 Discord의 후원자 채널. 상위 등급에서는 개발자 채팅, 화상 통화 지원 시간, 버그 우선 처리, 이 페이지의 로고 게재가 더해집니다.",
        "link": "",
        "linkText": ""
      },
      {
        "q": "OSMD Extended를 저희 제품에 넣어 배포해도 되나요?",
        "a": "후원하면 후원자 저장소와 그 빌드에 접근할 수 있습니다. OSMD Extended를 상용 제품에 넣어 배포하는 조건은 저희와 협의해 정합니다. {email} 주소로 연락해 주세요.",
        "link": "",
        "linkText": ""
      },
      {
        "q": "인보이스로 결제할 수 있나요?",
        "a": "GitHub Sponsors에서는 GitHub가 요금을 청구하고 영수증을 보냅니다. 인보이스가 필요하면 기업 라이선스를 선택하세요. 결제 페이지가 열리기 전까지는 {email} 주소로 연락하시면 인보이스를 보내 드립니다.",
        "link": "",
        "linkText": ""
      },
      {
        "q": "어떻게 해지하나요?",
        "a": "후원은 GitHub의 후원 설정에서 언제든지 해지할 수 있습니다. 기업 라이선스는 {email} 주소로 연락해 주세요.",
        "link": "",
        "linkText": ""
      },
      {
        "q": "후원이나 라이선스가 끝나면 어떻게 되나요?",
        "a": "후원이나 라이선스가 끝나면 접근 권한도 끝납니다: 후원자 저장소, 그 업데이트, Discord의 후원자 채널. GitHub에서 해지한 후원은 다음 결제일까지 유지되고 그때 끝납니다.",
        "link": "https://docs.github.com/ko/billing/how-tos/pay-third-parties/cancel-sponsorship",
        "linkText": "GitHub 문서: 후원 해지"
      },
      {
        "q": "후원자는 버그를 어디에 제보하나요?",
        "a": "첫 등급부터 GitHub 후원자 저장소에 이슈로 등록하시면 됩니다. 답변도 그곳에서 드립니다. 공개 OSMD의 버그는 공개 이슈 트래커에 올려 주세요.",
        "link": "https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues",
        "linkText": "공개 OSMD 이슈"
      },
      {
        "q": "후원한 뒤 접근 권한은 어떻게 받나요?",
        "a": "짧은 등록 양식에 GitHub 사용자 이름, Discord 사용자 이름, 이메일 주소를 적어 주세요. 저희가 저장소와 후원자 채널에 추가해 드립니다.",
        "link": "/github-sponsor-sign-up/",
        "linkText": "후원자 등록"
      }
    ]
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '8731b5c35cf2';
