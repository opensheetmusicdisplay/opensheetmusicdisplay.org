---
title: OSMD 시작하기
navTitle: 시작하기
seoTitle: "시작하기: JavaScript에서 MusicXML"
description: npm으로 OpenSheetMusicDisplay를 설치하고 MusicXML 파일을 불러와 브라우저에서 악보로 렌더링합니다. 번들러는 없어도 됩니다. 모든 코드 블록은 저희 CI에서 실행됩니다.
sourceHash: 03cba66ce99d
---

# 시작하기

OSMD는 MusicXML 파일을 읽어 페이지의 요소 안에 SVG 악보로 그립니다. 설치하고, 요소를 지정하고, 불러와서 렌더링하면 됩니다: 첫 악보에 필요한 것은 이것이 전부입니다.

## 설치

<osmd-sample name="getting-started/install.sh"></osmd-sample>

## 첫 악보

페이지에는 OSMD가 그릴 요소가 있어야 합니다. Vite 같은 번들러를 쓴다면:

<osmd-sample name="getting-started/index.html"></osmd-sample>

그다음 MusicXML 파일을 불러와 렌더링합니다:

<osmd-sample name="getting-started/score.js"></osmd-sample>

`load()`는 URL, MusicXML 문자열, XML 문서 또는 `Blob`을 받으며, `.musicxml`, `.xml`, 압축된 `.mxl` 파일을 읽습니다. 파일을 읽을 수 없으면 프로미스가 이유를 알려 주는 오류와 함께 거부됩니다. 파일은 웹 서버에서 불러오세요: 대부분의 브라우저는 `file://`로 연 페이지가 다른 파일을 요청하지 못하게 합니다.

`render()`는 요소의 너비에 맞춰 악보를 배치합니다. 기본값으로 켜져 있는 `autoResize`를 쓰면, 그 너비가 바뀔 때 OSMD가 악보를 다시 배치합니다. OSMD 3.0에서는 요소 자체를 지켜보므로 사이드바가 열리거나 탭이 표시되는 경우도 포함됩니다. 2.3.1까지는 창의 크기 변화를 감지했습니다.

## 번들러 없이

패키지에는 `window.opensheetmusicdisplay`를 정의하는 브라우저용 빌드 `build/opensheetmusicdisplay.min.js`도 들어 있습니다:

<osmd-sample name="getting-started/no-bundler.html"></osmd-sample>

사람들이 의지하는 사이트라면 주소에 버전을 고정하거나(`opensheetmusicdisplay@{osmd.latest}`) 파일을 직접 제공하세요.

## 확대·축소

<osmd-sample name="getting-started/zoom.js"></osmd-sample>

대문자 Z로 시작하는 `Zoom`은 음표의 크기를 바꾸고, `render()`는 악보를 다시 배치합니다: 0.8이면 줄마다 1.25배의 음악이 들어갈 공간이 생기므로, 그림이 작아지는 것이 아니라 한 줄의 마디 수가 늘어납니다. 3.0에서는 다른 악보를 불러와도 확대 비율이 유지됩니다. 2.3.1까지는 `load()`가 1로 되돌렸습니다.

## 다음 단계

- [React](/docs/react/), [Vue](/docs/vue/), [Angular](/docs/angular/), [Svelte](/docs/svelte/)용 악보 컴포넌트.
- [커서](/docs/cursor/), [옵션](/docs/options/), [조옮김](/docs/transposition/), 그리고 브라우저 없이 [Node.js에서 렌더링](/docs/node/)하기.
- OSMD 소스에서 생성한 [API 레퍼런스](https://opensheetmusicdisplay.github.io/classdoc/).
- [개발자가 자주 묻는 질문](/docs/faq/): 속도, VexFlow 버전, 아직 렌더링되지 않는 것.
- 막히셨나요? [Discord](https://discord.gg/Vmj8qSuWau)에서 물어보시거나, MusicXML 파일을 첨부해 [이슈를 열어 주세요](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues).
