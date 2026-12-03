/** The about page in 한국어 (original: src/i18n/en/about.ts). AI draft, native review pending. */
import type en from '../en/about';

export default {
  "title": "소개",
  "seoTitle": "OSMD 소개: 팀, 역사, 라이선스",
  "description": "OpenSheetMusicDisplay를 만드는 곳: 2012년부터 악보 소프트웨어를, 2016년부터 OSMD를 만들어 온 빈의 PhonicScore. 팀, netidee 지원, 라이선스, 연락처.",
  "kicker": "소개",
  "h1": "저희는 빈에서 OSMD를 만듭니다.",
  "lead": "OpenSheetMusicDisplay는 작은 음악 소프트웨어 회사인 PhonicScore GmbH가 만듭니다. 저희는 2012년에 첫 악보 리더를 만들었고, 2016년에 OSMD를 시작했습니다. 다음에 악보 앱을 만드는 사람이 MusicXML 렌더러를 처음부터 다시 작성하지 않아도 되도록 하기 위해서였습니다.",
  "toc": {
    "label": "이 페이지의 내용",
    "team": "팀",
    "history": "역사",
    "netidee": "netidee",
    "licenses": "라이선스",
    "contact": "연락처"
  },
  "team": {
    "h2": "만드는 사람들",
    "text": "저희는 빈에 있고, PhonicScore 팀은 오스트리아, 인도, 미국에서 일합니다. 만나게 될 가능성이 높은 네 사람은 다음과 같습니다:",
    "people": {
      "simon": {
        "name": "Simon Schmid",
        "role": "수석 개발자이자 개발자 지원 담당이며, OSMD 커밋의 대부분을 작성했습니다."
      },
      "thomas": {
        "name": "Thomas Buchstätter",
        "role": "PhonicScore의 CEO입니다. OSMD 후원이나 맞춤 개발에 대해 이야기할 사람입니다."
      },
      "paul": {
        "name": "Paul Deny",
        "role": "OSMD Native를 만듭니다: 후원자가 받는 것의 일부인 React Native, iOS(Swift), Android(Kotlin, Compose)용 라이브러리입니다."
      },
      "justin": {
        "name": "Justin Litten",
        "role": "곧 나올 OSMD의 듣기 기능을 개발합니다: 연주를 듣고, 이미 가지고 있는 악보와 비교합니다."
      }
    },
    "github": "GitHub 프로필",
    "contributors": "그리고 GitHub에서 코드를 기여한 모든 분들: 지금까지 {contributors}.",
    "contributorsLink": "모든 기여자 보기"
  },
  "history": {
    "h2": "역사",
    "items": [
      { "year": "2012", "text": "PhonicScore가 빈에서 설립되고 첫 악보 리더를 만듭니다." },
      { "year": "2016", "text": "netidee의 지원을 받아 GitHub에서 OpenSheetMusicDisplay를 시작합니다. Matthias Uiberacker가 아키텍처를 설계합니다. 음표는 VexFlow로 그리며, OSMD는 지금도 패치한 VexFlow 1.2.93을 함께 배포합니다." },
      { "year": "2019", "text": "netidee가 OSMD 오디오 플레이어를 지원합니다: 음악을 따라가는 커서가 있는 재생 기능입니다." },
      { "year": "2020", "text": "OSMD가 12월에 GitHub Sponsors에 합류합니다. 후원자는 오디오 플레이어를 먼저 써 볼 수 있습니다." },
      { "year": "2021", "text": "OSMD for WordPress가 WordPress.org에 공개됩니다: 코드를 작성하지 않고도 WordPress 페이지에 악보를 넣을 수 있습니다." },
      { "year": "2025", "text": "netidee가 OSMD Braille을 지원합니다. 시각장애인과 저시력 음악가가 브라우저에서 악보를 읽을 수 있도록 하기 위한 프로젝트입니다." },
      { "year": "2026", "text": "점자 악보 출력이 7월에 공개 OSMD에 포함됩니다. 라이브러리의 나머지 부분과 마찬가지로 BSD-3 라이선스로 무료입니다." }
    ]
  },
  "netidee": {
    "h2": "netidee의 지원",
    "text": "오스트리아 인터넷 재단의 지원 프로그램인 netidee는 오스트리아의 열린 인터넷을 강화하는 프로젝트를 지원합니다. netidee는 2016년 OSMD의 시작, 2019년 공모의 오디오 플레이어, 2025년 공모의 OSMD Braille에 자금을 지원했습니다. 그 첫 지원금이 없었다면 OSMD는 지금보다 훨씬 작은 프로젝트였을 것입니다.",
    "post": "OSMD Braille 지원금에 대한 저희 글",
    "audioPlayer": "netidee의 오디오 플레이어 프로젝트(독일어)",
    "braille": "netidee의 OSMD Braille 프로젝트(독일어)"
  },
  "licenses": {
    "h2": "라이선스",
    "lead": "요약하면: OSMD는 상용, 비공개 소스를 포함해 어떤 용도로든 무료입니다. 후원자용 빌드인 OSMD Extended는 오픈 소스가 아닙니다. 자세한 내용은 다음과 같습니다:",
    "osmd": {
      "h3": "OpenSheetMusicDisplay: BSD-3-Clause",
      "text": "Copyright PhonicScore. OSMD를 어떤 제품에서든 사용하고, 수정하고, 배포할 수 있습니다. 소스와 함께 저작권 고지와 라이선스 전문을 유지하고, 바이너리를 배포할 때는 그 문서에 이를 수록해야 하며, 사전에 저희에게 묻지 않고 저희 이름을 제품 홍보에 사용해서는 안 됩니다.",
      "link": "라이선스 파일"
    },
    "vexflow": {
      "h3": "VexFlow: MIT",
      "text": "OSMD는 패치한 VexFlow 1.2.93으로 음표를 그립니다. VexFlow는 MIT 라이선스이며, 저희 패치는 OSMD 저장소에 있습니다.",
      "link": "VexFlow의 라이선스",
      "patches": "저희 패치"
    },
    "extended": {
      "h3": "OSMD Extended: 후원자용",
      "text": "OSMD Extended는 공개 OSMD에 오디오 플레이어 같은 PhonicScore의 후원자용 추가 기능을 더한 것입니다. 오픈 소스가 아닙니다. 후원자는 후원자 저장소의 라이선스 파일에 있는 조건에 따라 사용하며, 소스를 다른 사람에게 넘겨서는 안 됩니다. OSMD Extended를 상용 제품에 넣어 배포하는 조건은 저희와 협의해 정합니다: support@opensheetmusicdisplay.org로 연락해 주세요. 공개 OSMD에서 온 부분은 계속 BSD-3 라이선스입니다. 이 사이트의 실시간 악보는 이 빌드로 동작합니다.",
      "link": "후원자가 받는 것"
    },
    "sounds": {
      "h3": "악기 소리",
      "text": "실시간 악보의 샘플은 Benjamin Gleitzman의 midi-js-soundfonts에서 가져왔습니다: 피아노와 메트로놈은 Musyng Kite(CC BY-SA 3.0), 타악기는 Frank Wen의 FluidR3_GM(CC BY 3.0)입니다.",
      "link": "소리 파일의 출처와 라이선스"
    },
    "fonts": {
      "h3": "글꼴",
      "text": "제목은 Poppins, 본문은 Inter, 코드는 Anonymous Pro를 쓰며, 모두 SIL Open Font License 1.1 라이선스이고 이 사이트에서 직접 제공합니다.",
      "link": "SIL Open Font License"
    },
    "sponsorAccess": "후원자로서 OSMD Extended 접근 권한을 찾고 계신가요? 접근 권한은 GitHub를 통해 받습니다:",
    "sponsorAccessLink": "후원 방식"
  },
  "contact": {
    "h2": "연락처",
    "items": {
      "usage": { "label": "OSMD 사용법에 대한 질문", "text": "Discord나 GitHub Discussions에서 물어보세요. 다음 사람도 그곳에서 답을 찾을 수 있습니다." },
      "bug": { "label": "잘못 렌더링되는 악보", "text": "GitHub 이슈를 열고 MusicXML 파일을 첨부해 주세요." },
      "business": { "label": "후원, 라이선스, 맞춤 개발, 언론", "text": "저희에게 메일을 보내시거나, 맞춤 개발 양식을 이용해 주세요." }
    },
    "discord": "Discord",
    "discussions": "GitHub Discussions",
    "issues": "이슈 열기",
    "form": "맞춤 개발 양식",
    "company": "PhonicScore GmbH, 빈.",
    "imprint": "법적 고지의 회사 정보"
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'e1b4c65906e6';
