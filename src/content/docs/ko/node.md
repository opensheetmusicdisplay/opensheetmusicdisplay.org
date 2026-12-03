---
title: Node.js에서 렌더링하기
navTitle: Node.js, 브라우저 없이
seoTitle: "Node.js에서 MusicXML을 SVG·PNG로"
description: OpenSheetMusicDisplay, jsdom, @napi-rs/canvas로 서버나 빌드 단계에서 브라우저 없이 MusicXML 악보를 SVG나 PNG로 렌더링합니다.
sourceHash: d9ded2c85189
---

# Node.js에서 렌더링하기

OSMD는 DOM 안에 그리는데, Node.js에서는 [jsdom](https://github.com/jsdom/jsdom)이 DOM을 제공합니다. SVG라면 그것으로 충분하고, PNG라면 jsdom이 [@napi-rs/canvas](https://github.com/Brooooooklyn/canvas)로 캔버스를 그립니다. 브라우저도 Puppeteer도 필요 없습니다:

<osmd-sample name="node/install.sh"></osmd-sample>

<osmd-sample name="node/render.mjs"></osmd-sample>

`node render.mjs my-score.musicxml my-score.svg`는 SVG를, `… my-score.png`는 PNG를 씁니다. 저희 CI는 변경이 있을 때마다 이 스크립트를 두 방식 모두로 실행합니다.

## 스크립트가 해야 할 일

- **패키지를 통째로 import합니다.** npm 패키지는 CommonJS 빌드이므로 Node.js에서는 `import { OpenSheetMusicDisplay } from 'opensheetmusicdisplay'`가 실패합니다: 기본 내보내기를 받아 거기서 `OpenSheetMusicDisplay`를 읽으세요. 번들러는 이름 있는 import를 알아서 처리합니다.
- **OSMD에 브라우저의 이름들을 줍니다.** OSMD는 `window`, `document`, `DOMParser`, `Node`를 전역에서 찾습니다. 시각적 회귀 테스트용 테스트 악보를 렌더링하는 OSMD 자체 이미지 생성기는 몇 가지를 더 설정합니다([`generateImages_browserless.mjs`](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/Util/generateImages_browserless.mjs)).
- **요소에 너비를 줍니다.** jsdom은 아무것도 배치하지 않으므로 모든 요소의 너비가 0픽셀입니다. OSMD 3.0은 너비가 없는 요소로의 `render()`를 건너뛰고, 2.3.1은 줄마다 마디를 하나씩 넣었습니다. `offsetWidth`가 악보를 배치할 너비(픽셀)입니다.
- **`autoResize`는 꺼 둡니다.** 크기를 바꿀 창이 없습니다.

@napi-rs/canvas가 없으면 jsdom의 `<canvas>`는 평범한 요소일 뿐이어서 PNG는 실패하고, SVG는 여전히 동작합니다. OSMD의 이미지 생성기는 jsdom 31과 함께 이것으로 옮겼고([pull request 1981](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1981)), 이제 PNG가 브라우저와 똑같이 렌더링됩니다.

`pageFormat`을 설정하면([옵션](/docs/options/) 참고) 악보가 여러 페이지가 됩니다: 페이지마다 `<svg>`나 `<canvas>`가 하나씩, 순서대로 생깁니다.
