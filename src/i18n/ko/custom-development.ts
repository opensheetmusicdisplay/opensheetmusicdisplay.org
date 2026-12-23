/**
 * The custom development page in 한국어 (original: src/i18n/en/custom-development.ts). AI draft,
 * native review pending. The form's option values stay English: they are what the form sends.
 */
import type en from '../en/custom-development';

export default {
  "seoTitle": "OSMD 팀의 맞춤 개발",
  "title": "맞춤 개발",
  "description": "OpenSheetMusicDisplay를 관리하는 팀이 OSMD가 아직 못 하는 것을 만듭니다: 기보 기능, 통합, 속도, 모바일 앱, 재생, 연습 피드백.",
  "kicker": "맞춤 개발",
  "h1": "OSMD는 저희가 관리합니다. OSMD가 아직 못 하는 일은 저희에게 맡기세요.",
  "lead": "저희에게 연락하는 기업은 대부분 이미 OSMD를 쓰다가 벽에 부딪힌 경우입니다: 까다로운 기보 사례, 너무 느리게 렌더링되는 악보, 아직 아무도 만들지 않은 기능. 저희는 빈에 있는 {company}입니다. 2016년부터 OSMD를 만들어 온 팀이고, OSMD를 기반으로 개발하는 것이 저희의 본업입니다.",
  "cta": "프로젝트에 대해 알려 주세요",
  "offers": {
    "h2": "기업을 위해 만드는 것",
    "items": [
      {
        "title": "OSMD에 없는 기능",
        "text": "제품에 필요한 기보 요소, 레이아웃 규칙, 내보내기 기능. OSMD 자체 코드 안에 만들고, 모두에게 도움이 되는 기능은 OSMD 본체에 들어가므로 패치한 사본을 따로 관리하실 필요가 없습니다."
      },
      {
        "title": "통합",
        "text": "React, Vue, Angular 앱이나 웹 컴포넌트 안의 OSMD, 또는 브라우저 없이 Node.js에서 이미지를 렌더링하는 서버의 OSMD. 귀사의 데이터, 레이아웃, 사용자의 기기에 맞춥니다."
      },
      {
        "title": "성능",
        "text": "실제 악보를 프로파일링하고 느린 부분을 고칩니다. 공개 OSMD의 최근 개선 사례: Firefox에서 테스트 악보의 음표 2,945개를 모두 숨겼다가 다시 표시하는 데 걸리는 시간이 5.2초에서 10밀리초로 줄었습니다({link})."
      },
      {
        "title": "모바일 앱",
        "text": "악보가 핵심인 iOS, Android 앱. 저희는 2015년부터 자체 앱을 출시해 왔고, 후원자용 빌드에 포함된 OSMD Native로 React Native, iOS, Android 프로젝트에서 OSMD를 쓸 수 있습니다."
      },
      {
        "title": "재생",
        "text": "후원자용 빌드인 OSMD Extended의 오디오 플레이어는 커서가 따라가는 동안 악보를 재생하고, WAV와 MP3로 내보냅니다. 귀사의 소리와 인터페이스에 맞게 조정해 드립니다."
      },
      {
        "title": "연습 피드백",
        "text": "누군가 연주하는 동안 소리를 듣고, 눈앞의 악보와 음 하나하나를 음높이와 타이밍으로 비교하는 앱. 연주를 기존 MusicXML과 비교할 뿐, 오디오로 악보를 만들지는 않습니다."
      }
    ],
    "linkLabel": "pull request #1879"
  },
  "cases": {
    "h2": "저희가 만든 네 가지 프로젝트",
    "intro": "저희가 네 고객사를 위해 만든 것은 아래와 같습니다.",
    "factsLabel": "숫자로 보기",
    "items": [
      {
        "label": "디지털 악보 서비스 OKTAV를 위해",
        "title": "AI 에이전트가 쓴, 피아노 카탈로그의 초보자용 버전",
        "text": "이 서비스는 피아노 곡을 하나하나 손으로 편곡하지 않고도 쉬운 버전을 만들고 싶어 했습니다. 저희는 MusicXML 악보를 읽고 한 마디씩 더 쉬운 악보를 써 내는 AI 에이전트를 만들었습니다. 멜로디는 그대로 두고, 화성은 원곡을 따르며, 조표가 적은 조, 잇단음표 없음, 한 손에 동시에 최대 세 음 같은 서비스의 초보자용 규칙을 지킵니다. 실행 중에 편집자가 개입할 수 있습니다. OSMD는 원곡과 쉬운 버전을 나란히 보여 주고 둘 다 재생합니다.",
        "facts": ["에이전트가 쓰는 MusicXML 도구 36개", "내보내기 전에 모든 결과가 통과하는 검사 11개", "자동 테스트 228개"]
      },
      {
        "label": "음악 교육 앱 MyGroove를 위해",
        "title": "학생의 연주에 대한 피드백, 여섯 가지 악기",
        "text": "학생이 악보에 맞춰 연주하면 앱이 어떤 음을 맞게 연주했는지 알려 줍니다. 그 뒤에 있는 인식 기술은 저희가 만들었습니다. 건반, 드럼, 베이스, 기타, 목소리, 타악기를 듣고, 들은 것을 악보와 음 하나하나 비교합니다. 드럼, 타악기, 기타는 저희가 직접 모델을 학습시켰고, 이후 플램도 추가했습니다.",
        "facts": ["악기 6가지", "드럼, 타악기, 기타용 자체 모델"]
      },
      {
        "label": "홍콩의 음악 회사 Parsons Music을 위해",
        "title": "같은 MusicXML에서 만드는 숫자보(简谱)",
        "text": "고객사는 오선보를 만드는 바로 그 MusicXML 파일에서 숫자 기보법인 숫자보(简谱)도 필요했습니다. 저희는 이를 OSMD에 만들어 넣었습니다: 음계의 도수는 숫자로, 옥타브는 점으로, 8분음표와 16분음표는 밑줄로, 조는 \"1 = C\"로 표시하고, 아티큘레이션은 숫자 위에 두며, 재생은 후원자용 오디오 플레이어가 맡습니다. OSMD Extended에 포함되어 있어서 모든 후원자도 쓸 수 있습니다.",
        "facts": ["2024년부터 OSMD Extended에 포함", "사보 검증용 테스트 악보 34개"]
      },
      {
        "label": "관악단을 위한 디지털 악보 서비스 MARSCHPAT을 위해",
        "title": "E-Ink 리더에 띄우는 관악단 파트보",
        "text": "MARSCHPAT은 악단의 악보를 관리하고, 단원 한 명 한 명에게 자기 파트보를 E-Ink 리더, 태블릿, 스마트폰으로 보여 줍니다. 저희는 2020년에 이를 위한 렌더링을 개발했습니다. 관악 음악에 맞춘 레이아웃, 그리고 MusicXML을 완성된 이미지로 만드는 기능입니다. 이미지는 크기가 다양한 E-Ink 리더와 스마트폰, 태블릿용으로, 파트마다 표시되는 화면에 맞춰 만들었습니다. 재생도 관악 음악에 맞춰 아티큘레이션과 음색을 조정했습니다. 지휘자와 단원이 준비하면서 곡을 들을 수 있도록 하기 위해서였습니다."
      }
    ]
  },
  "process": {
    "h2": "프로젝트 진행 방식",
    "steps": [
      {
        "title": "저희에게 연락하기",
        "text": "몇 줄이면 충분합니다: 무엇을 만드는지, OSMD의 어디가 부족한지, 일정. 영업일 기준 2일 안에 답변드립니다."
      },
      {
        "title": "개발자와 통화",
        "text": "영업팀이 아니라 OSMD를 직접 만드는 사람들과 이야기합니다. 귀사의 악보와 코드를 함께 살펴봅니다."
      },
      {
        "title": "서면으로 받는 범위와 견적",
        "text": "작업을 단계로 나누고 단계마다 결과물이 있어서, 어느 단계가 끝난 뒤에든 멈출 수 있습니다."
      }
    ]
  },
  "form": {
    "h2": "프로젝트에 대해 알려 주세요",
    "promise": "영업일 기준 2일 안에 이메일로 답변드립니다.",
    "orEmail": "이메일이 편하신가요? {email} 주소로 보내 주세요.",
    "closed": "양식은 아직 열리지 않았습니다. 열리기 전까지는 {email} 주소로 보내 주세요. 영업일 기준 2일 안에 답변드립니다.",
    "noscript": "이 양식은 스팸 확인을 위해 JavaScript가 필요합니다. JavaScript 없이 보내시려면 {email} 주소로 연락해 주세요.",
    "required": "\"선택\" 표시가 없는 항목은 모두 필수입니다.",
    "firstName": "이름",
    "lastName": "성",
    "email": "이메일",
    "confirmEmail": "이메일 다시 입력",
    "message": "무엇을 만들고 싶으신가요?",
    "messageHint": "제품이 하는 일, OSMD의 어디가 부족한지, 그것을 보여 주는 악보(링크도 괜찮습니다). 최대 5,000자.",
    "optional": "(선택)",
    "choose": "하나를 고르세요",
    "projectType": "프로젝트 유형",
    "projectTypes": [
      { "value": "feature", "label": "OSMD에 없는 기능" },
      { "value": "integration", "label": "저희 제품에 통합" },
      { "value": "performance", "label": "성능" },
      { "value": "mobile", "label": "모바일 앱" },
      { "value": "playback", "label": "재생 또는 오디오 내보내기" },
      { "value": "practice", "label": "연습 피드백" },
      { "value": "other", "label": "기타" }
    ],
    "timeline": "일정",
    "timelines": [
      { "value": "asap", "label": "가능한 한 빨리" },
      { "value": "quarter", "label": "3개월 이내" },
      { "value": "later", "label": "나중에" },
      { "value": "unsure", "label": "아직 정하지 않음" }
    ],
    "spamCheck": "스팸 확인(Cloudflare Turnstile)",
    "spamCheckFailed": "스팸 확인을 시작하지 못해 이 양식을 보낼 수 없습니다. 콘텐츠 차단기 때문일 수 있습니다: challenges.cloudflare.com을 허용하고 페이지를 새로 고치거나, {email} 주소로 보내 주세요.",
    "send": "보내기",
    "sendWaits": "위의 스팸 확인에 체크 표시가 나타나면 보내기를 누를 수 있습니다.",
    "privacy": "보내 주신 내용은 답변하는 데만 사용합니다. 자세한 내용은 {link}에서 확인하세요.",
    "privacyLink": "개인정보 처리방침",
    "restored": "입력하신 내용은 양식에 그대로 남아 있습니다.",
    "errors": {
      "turnstile": "전송되지 않았습니다: 스팸 확인이 아직 끝나지 않았습니다. 체크 표시가 나타날 때까지 기다린 뒤 보내기를 다시 누르세요.",
      "1": "전송되지 않았습니다: 필수 항목이 비어 있거나, 이메일 주소가 불완전해 보이거나, 메시지가 5,000자를 넘거나, 스팸 확인을 통과하지 못했습니다. 양식을 확인하고 다시 보내 주세요.",
      "mismatch": "전송되지 않았습니다: 두 이메일 주소가 다릅니다. 확인하고 다시 보내 주세요.",
      "rate": "전송되지 않았습니다: 지난 10분 동안 이 연결에서 메시지를 다섯 번 받았습니다. 10분 뒤에 다시 시도하시거나 {email} 주소로 보내 주세요."
    }
  },
  "sent": {
    "title": "메시지 전송 완료",
    "description": "프로젝트에 대한 메시지 감사합니다. 영업일 기준 2일 안에 이메일로 답변드립니다.",
    "h1": "감사합니다. 메시지를 받았습니다.",
    "text": "영업일 기준 2일 안에 이메일로 답변드립니다. 그동안 {link}을 둘러보세요.",
    "link": "다른 사람들이 OSMD로 만든 것"
  },
  "hireUs": {
    "h2": "OSMD가 더 많은 일을 해야 하나요? OSMD는 저희가 관리합니다.",
    "text": "저희는 OSMD를 만들어 온 팀입니다. 기업들은 OSMD에 없는 기능, 통합, 모바일 앱, 연습 피드백 개발을 저희에게 맡깁니다.",
    "cta": "필요한 것을 알려 주세요"
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '0a1df73f40c8';
