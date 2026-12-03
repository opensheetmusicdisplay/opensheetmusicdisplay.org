---
title: 옵션
navTitle: 옵션
seoTitle: "OSMD 옵션: 레이아웃, 페이지, 훅"
description: OpenSheetMusicDisplay의 옵션을 생성할 때나 나중에 setOptions()로 설정합니다. 페이지 형식과 간결한 레이아웃부터 다크 모드, OSMD 3.0의 onRender 훅까지.
sourceHash: 7697486dd0ac
---

# 옵션

생성자의 두 번째 인수로 옵션을 받습니다. 대부분은 악보를 배치하고 그리는 방식을 바꿉니다:

<osmd-sample name="options/options.js"></osmd-sample>

`drawingParameters`는 프리셋을 고릅니다: `default`, `compact`, `compacttight`(여백이 더 작은 compact) 외에 몇 가지가 더 있습니다. `pageFormat`은 `A3_P`, `A4_P`, `A5_P`, `A6_P`, `Letter_P`를 받으며, 각각 가로 방향은 `_L`입니다. 기본값인 `Endless`는 음악 길이만큼 긴 페이지 하나입니다. SVG 백엔드에서는 페이지마다 `<svg>` 요소가 하나씩입니다.

전체 목록은 [API 레퍼런스](https://opensheetmusicdisplay.github.io/classdoc/interfaces/IOSMDOptions.html)의 `IOSMDOptions`에 있으며, 옵션마다 기본값이 적혀 있습니다.

## 나중에 옵션 바꾸기

<osmd-sample name="options/set-options.js"></osmd-sample>

`setOptions()`는 생성자와 같은 객체를 받고, 넘긴 것만 바꿉니다. 다음 `render()`에서 반영됩니다. 몇몇 옵션은 `load()` 전에 설정해야만 동작하는데, `renderSingleHorizontalStaffline`(악보 전체를 한 줄에)과 기본 음표 머리 색상이 그렇습니다: API 레퍼런스의 설명에 그렇게 적혀 있습니다.

## 렌더링할 때마다 무언가 하기

<osmd-sample name="options/on-render.js"></osmd-sample>

렌더링하면 SVG 요소가 교체되므로, 직접 추가한 색상과 이벤트 리스너는 그 뒤에 사라집니다. 직접 `render()`를 호출했다면 언제 그런지 알 수 있지만, OSMD는 스스로 렌더링하기도 합니다: `autoResize`로 너비가 바뀔 때, 그리고 악보를 나눠서 그리는 동안입니다. OSMD 3.0에서 새로 생긴 `onRender`는 그 모든 렌더링 뒤에 실행됩니다. `{ incremental, done }`을 받는데, 일부만 그렸는지와 이제 악보 전체를 그렸는지를 알려 줍니다.

## 사보 규칙

더 세밀하게 조정하려면 `osmd.EngravingRules`에 레이아웃이 쓰는 수치(`PageLeftMargin` 등)가 OSMD 단위(확대 비율 1에서 10픽셀)로 들어 있습니다. OSMD 3.0은 아무 효과가 없던 규칙 64개를 없앴습니다([pull request 2015](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2015)): 코드에서 그중 하나를 설정하고 있다면 업데이트 후 TypeScript가 알려 줍니다.
