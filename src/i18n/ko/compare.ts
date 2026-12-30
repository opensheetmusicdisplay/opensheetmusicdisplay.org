/** The comparison in 한국어 (original: src/i18n/en/compare.ts). AI draft, native review pending. */
import type en from '../en/compare';

export default {
  "title": "OSMD 비교",
  "seoTitle": "OSMD와 VexFlow, Verovio, alphaTab, abcjs",
  "description": "OpenSheetMusicDisplay와 VexFlow, Verovio, alphaTab, abcjs 비교: 형식, 레이아웃, 재생, 점자, 라이선스, 언제 무엇을 고를지. 모든 칸에 출처 링크가 있습니다.",
  "kicker": "OSMD 비교",
  "h1": "브라우저에서 악보를 그리는 라이브러리는 다섯 가지입니다. 어느 것이 맞을까요?",
  "lead": "OSMD, VexFlow, Verovio, alphaTab, abcjs는 서로 다른 문제를 풉니다. 저희는 그중 하나를 관리하고 있으므로, 아래의 모든 칸은 해당 프로젝트의 공식 문서나 코드에 연결되어 있습니다. 틀렸거나 오래된 내용을 발견하셨나요? {email} 주소로 알려 주시면 일주일 안에 고칩니다.",
  "table": {
    "caption": "OSMD와 VexFlow, Verovio, alphaTab, abcjs 비교",
    "criterion": "항목",
    "source": "출처",
    "sourceLabel": "{library}, {row}의 출처",
    "checked": "({date} 확인)",
    "note": "다른 날짜가 표시된 칸을 제외하고 모든 칸은 {date}에 {versions} 기준으로 확인했습니다. 다운로드: npm, {start}부터 {end}까지; 스타: GitHub, {asOf}에 읽음. \"찾지 못함\"은 프로젝트 문서에도, 기본 브랜치의 코드 검색에도 없다는 뜻입니다(GitHub 코드 검색은 로그인이 필요합니다). 모든 칸을 분기마다 다시 확인합니다."
  },
  "rows": {
    "input": {
      "label": "입력 형식",
      "cells": {
        "osmd": "MusicXML, 압축된 .mxl",
        "vexflow": "파일 가져오기 없음: JavaScript API나 EasyScore 텍스트로 음표를 직접 작성하며, 문서에 따르면 EasyScore는 MusicXML 가져오기를 추가하지 않습니다",
        "verovio": "MEI(기본 형식), .mxl을 포함한 MusicXML, Humdrum, ABC, Plaine & Easie, CMME, MuseData, EsAC",
        "alphatab": "Guitar Pro 3~8, .mxl을 포함한 MusicXML, Capella .capx, alphaTex 텍스트",
        "abcjs": "ABC 텍스트만"
      }
    },
    "layout": {
      "label": "악보 전체 자동 배치",
      "cells": {
        "osmd": "줄, 단, 페이지 나눔을 자동으로 처리하고, 크기가 바뀌면 악보를 다시 배치합니다(autoResize, 기본값 켜짐)",
        "vexflow": "보표와 마디를 코드로 직접 만듭니다. 5.1부터는 선택 기능인 Sheet가 직접 만든 마디를 정해진 너비의 줄로 나눠 배치합니다",
        "verovio": "페이지와 단 나눔 자동(옵션 breaks, 기본값 \"auto\"); 크기나 확대·축소가 바뀐 뒤에는 redoLayout()을 호출합니다",
        "alphatab": "페이지, 가로, 양피지(parchment) 레이아웃; 컨테이너 너비가 바뀌면 다시 배치합니다",
        "abcjs": "ABC 소스의 줄 나눔을 따르거나, wrap으로 자동 나눔; 반응형: \"resize\"가 너비에 맞춥니다"
      }
    },
    "playback": {
      "label": "커서가 있는 오디오 재생",
      "cells": {
        "osmd": "후원자용 빌드(OSMD Extended)에 포함, GitHub Sponsors의 {price_enthusiast} 등급부터. 공개 OSMD에는 시각적 커서 API가 있고 오디오는 없습니다.",
        "vexflow": "찾지 못함",
        "verovio": "내장 기능 없음; 직접 만드는 플레이어를 위해 MIDI와 timemap을 출력합니다",
        "alphatab": "무료 내장: SoundFont 신시사이저, 박 단위 커서, 반복 재생, 직접 준비한 오디오나 비디오와 동기화",
        "abcjs": "무료 내장: 신시사이저와 커서 콜백"
      }
    },
    "braille": {
      "label": "점자 악보",
      "cells": {
        "osmd": "예, 2.1.1부터 공개 버전에 포함: BANA Music Braille Code 2015, Unicode 출력",
        "vexflow": "찾지 못함",
        "verovio": "찾지 못함",
        "alphatab": "찾지 못함",
        "abcjs": "찾지 못함"
      }
    },
    "license": {
      "label": "라이선스",
      "cells": {
        "osmd": "BSD-3-Clause: 비공개 소스 앱 가능, 고지 유지",
        "vexflow": "MIT: 비공개 소스 앱 가능, 고지 유지",
        "verovio": "LGPL-3.0-only: Verovio를 교체 가능한 별도 라이브러리로 쓰면 비공개 소스 앱 가능; Verovio를 수정한 부분은 공개",
        "alphatab": "MPL-2.0: 비공개 소스 앱 가능, 수정한 alphaTab 파일은 공개 상태로 유지. 렌더링된 악보에는 작은 \"♪ alphaTab.net\" 표시가 붙으며 프로젝트는 이를 보이게 유지해 달라고 요청합니다. 또한 저작자 표시 조항이 있는 라이선스(CPAL-1.0 또는 비슷한 라이선스)로 옮길 계획입니다.",
        "abcjs": "MIT: 비공개 소스 앱 가능, 고지 유지"
      }
    },
    "output": {
      "label": "출력",
      "cells": {
        "osmd": "브라우저에서 SVG(기본값) 또는 Canvas; 서버에서 SVG 또는 PNG; 점자 악보는 Unicode 텍스트로",
        "vexflow": "SVG, Canvas; Node에서 PNG 또는 PDF; 5.1부터 기호를 패스로 바꿔 글꼴이 필요 없는 SVG 내보내기",
        "verovio": "SVG, MIDI, MEI, Humdrum, Plaine & Easie, JSON timemap",
        "alphatab": "SVG, Canvas, PNG(alphaSkia); Guitar Pro 7 이상, alphaTex, MIDI, 오디오로 내보내기",
        "abcjs": "SVG, MIDI 파일, WAV"
      }
    },
    "runtime": {
      "label": "언어와 런타임",
      "cells": {
        "osmd": "TypeScript와 JavaScript; 패치한 VexFlow 1.2.93으로 그림",
        "vexflow": "TypeScript와 JavaScript, 브라우저와 Node",
        "verovio": "C++20; WebAssembly를 통한 JavaScript; Python, Java, Swift, Go 바인딩; 명령줄",
        "alphatab": "하나의 TypeScript 코어를 .NET과 Android용 Kotlin으로도 컴파일",
        "abcjs": "JavaScript"
      }
    },
    "headless": {
      "label": "서버에서 헤드리스로",
      "cells": {
        "osmd": "jsdom을 쓰는 Node: SVG, 또는 @napi-rs/canvas로 PNG",
        "vexflow": "jsdom과 node-canvas를 쓰는 Node(PNG, PDF)",
        "verovio": "Node(WebAssembly), Python, C++, 명령줄",
        "alphatab": "Node(SVG; alphaSkia로 PNG); Skia를 통해 .NET과 Android",
        "abcjs": "문서화되지 않음; FAQ는 서버 렌더링 앱에서 클라이언트 쪽에서 실행하라고 안내합니다"
      }
    },
    "tabs": {
      "label": "기타 타브 악보",
      "cells": {
        "osmd": "예, MusicXML에서",
        "vexflow": "예(TabStave, TabNote)",
        "verovio": "예: 기타와 류트 타브 악보(프랑스식, 이탈리아식), MEI 5.1과 MusicXML에서",
        "alphatab": "예, 핵심 기능: 기타, 베이스, 드럼 타브",
        "abcjs": "예, 음표에서 생성: 기타(E A D G B E), 바이올린과 만돌린(G D A E)"
      }
    },
    "jianpu": {
      "label": "숫자보(简谱)",
      "cells": {
        "osmd": "후원자용 빌드에만 포함",
        "vexflow": "찾지 못함",
        "verovio": "찾지 못함",
        "alphatab": "예, 무료(showNumbered, 1.4부터)",
        "abcjs": "찾지 못함"
      }
    },
    "editing": {
      "label": "편집",
      "cells": {
        "osmd": "아니요, 렌더러입니다; 색상과 표시 여부는 코드로 바꿀 수 있습니다",
        "vexflow": "아니요: 그리기 API이며, 문서에 따르면 EasyScore는 편집 가능한 악보 모델을 추가하지 않습니다",
        "verovio": "실험적인 편집기 API와 편집기 프로토타입",
        "alphatab": "편집 UI 없음; 코드로 데이터 모델을 바꾸거나 alphaTex 텍스트를 편집",
        "abcjs": "예, ABC 텍스트로: 실시간 렌더링이 되는 내장 편집기; 음표를 드래그할 수 있습니다"
      }
    },
    "maintainer": {
      "label": "관리 주체",
      "cells": {
        "osmd": "빈의 음악 기술 회사 PhonicScore; GitHub Sponsors",
        "vexflow": "Ron Yeh와 Rodrigo Vilar; 2010년 Mohit Muthanna Cheppudira가 만듦",
        "verovio": "스위스 국립과학재단의 지원을 받는 연구 인프라인 RISM Digital Center",
        "alphatab": "Daniel Kuschny가 본업과 병행하며 대부분 혼자 관리; alphaTab은 대가나 기부를 받지 않습니다",
        "abcjs": "Paul Rosen과 Gregory Dyke; GitHub Sponsors"
      }
    }
  },
  "downloads": {
    "label": "주간 npm 다운로드 · GitHub 스타",
    "vexflow": "{downloads} · {stars}(vexflow/vexflow; 원래 저장소 0xfe/vexflow는 {original})"
  },
  "findingsH2": "눈에 띄는 점",
  "findings": [
    "다섯 가지 중 점자 악보를 출력하는 것은 OSMD뿐입니다. 2.1.1부터 공개 OSMD에 무료로 들어 있습니다.",
    "alphaTab은 숫자보 그리기와 재생이 모두 무료이고, abcjs도 재생은 무료입니다. OSMD에서는 둘 다 후원자용 빌드에 들어 있습니다.",
    "OSMD는 VexFlow 5가 아니라 패치한 VexFlow 1.2.93으로 그립니다. 그 이유는 아래 첫 번째 질문에 있습니다.",
    "VexFlow의 npm 다운로드 수로는 사람들이 어느 VexFlow 버전을 고르는지 알 수 없습니다: 2.3.1까지는 OSMD를 설치할 때마다 VexFlow 1.2.93이 의존성으로 함께 설치되었으므로, 그 다운로드 중 상당수는 OSMD 자체에서 나온 것입니다. VexFlow는 처음부터 늘 OSMD 빌드 안에 들어 있었고, 3.0부터는 더 이상 함께 설치되지 않습니다."
  ],
  "bestFitH2": "언제 무엇을 고를까",
  "bestFit": {
    "osmd": "MusicXML이 있고, 브라우저나 서버에서 자동으로 배치하고 싶고, 점자 악보가 필요하며, BSD-3 라이선스를 원할 때. 재생, 숫자보, React Native, iOS, Android용 OSMD Native는 후원자용 빌드에 들어 있습니다.",
    "vexflow": "코드로 기보를 생성하고 모든 요소를 직접 배치하고 싶을 때.",
    "verovio": "소스가 MEI나 Humdrum이거나, Python이나 C++ 파이프라인이 필요하거나, 학술판이나 고음악 악보를 출판할 때.",
    "alphatab": "Guitar Pro 파일과 타브 악보를 다루거나, 무료 내장 재생이나 숫자보가 필요하거나, 네이티브 .NET 또는 Android 앱을 만들고, 이 프로젝트가 요청하는 표시가 앱에 어울릴 때.",
    "abcjs": "음악이 ABC 텍스트로 되어 있고(민속 음악, 전통 곡, 노래책) 사용자가 직접 입력할 때."
  },
  "questionsH2": "질문",
  "questions": [
    {
      "q": "OSMD는 왜 패치한 VexFlow 1.2.93으로 그리나요?",
      "a": "새 VexFlow는 음표 간격을 더 넓게 잡습니다: 저희 테스트에서 많은 악보가 더 보기 나빠지고 자리도 더 차지했습니다. VexFlow 5는 실행 중에 음악 글꼴을 불러와야 하고 OSMD에는 아직 뚜렷한 이점이 없는 반면, 옮기려면 저희 변경 사항을 VexFlow의 파일 39개에 이식해야 합니다. 그래서 패치한 1.2.93을 계속 씁니다. <a href=\"{faq}#why-does-osmd-draw-with-a-patched-vexflow-1293\">자세한 답변</a>."
    },
    {
      "q": "MusicXML인가요, MEI인가요?",
      "a": "MuseScore, Finale, Sibelius, Dorico를 비롯해 대부분의 기보 프로그램은 MusicXML을 내보냅니다. MEI는 주로 학술판에 쓰입니다: 소스가 MEI라면 Verovio를 고르세요. <a href=\"{faq}#musicxml-or-mei\">자세한 답변</a>."
    },
    {
      "q": "라이브러리 대신 호스팅 플레이어는 어떤가요?",
      "a": "Flat과 Soundslice는 서비스입니다: 그들의 플레이어를 임베드하고, 악보는 그들의 플랫폼에 있으며, 사용자 수에 따라 요금을 냅니다. 라이브러리는 귀사의 앱 안에서 귀사의 파일로 동작하고, 코드를 읽고 수정할 수 있습니다. <a href=\"{faq}#a-hosted-player-instead-of-a-library\">자세한 답변</a>."
    },
    {
      "q": "오디오, 비디오와 동기화할 수 있나요?",
      "a": "alphaTab에는 내장되어 있습니다. OSMD에서는 OSMD가 악보에서 읽은 타임스탬프와 템포를 이용해, 직접 만든 플레이어의 시계에 맞춰 커서를 움직입니다. 후원자용 빌드인 OSMD Extended에는 자체 오디오 플레이어가 있습니다. <a href=\"{faq}#can-i-sync-osmd-with-my-own-audio-video-or-midi\">자세한 답변</a>."
    }
  ],
  "faqMore": "더 많은 내용은 {link}에 있습니다.",
  "faqLink": "개발자 FAQ",
  "servicesH2": "라이브러리가 아닌 호스팅 서비스",
  "servicesLead": "라이브러리를 배포하기보다 호스팅 플레이어를 임베드하고 싶다면, 다음 서비스들이 악보용 호스팅 플레이어를 판매합니다. 악보와 사용자는 그들의 플랫폼에 있게 됩니다.",
  "services": {
    "flat": "임베드해서 쓰는 호스팅 뷰어 겸 편집기로, 월간 고유 사용자 수에 따라 요금이 청구됩니다. Flat에 저장된 악보를 위한 무료 REST API, 그리고 PDF와 사진을 MusicXML이나 MIDI로 바꾸는 OMR이 있습니다.",
    "soundslice": "비디오와 동기화된 악보를 보여 주는 호스팅 플레이어로, 교육 사이트에 월간 고유 사용자 수 기준으로 라이선스됩니다(처음 200명까지 월 $100, 이후 1명당 50센트, 2026-11-21 기준)."
  },
  "maintainersH2": "관리자 여러분: 틀린 곳을 알려 주세요",
  "maintainers": "VexFlow, Verovio, alphaTab, abcjs를 관리하시는데 틀렸거나 오래된 칸이 있다면 {email} 주소로 알려 주세요. 알려 주신 출처를 바탕으로 일주일 안에 고칩니다."
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'c857a9b45350';
