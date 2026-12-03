---
title: React에서 OSMD 쓰기
navTitle: React
seoTitle: "React에서 OSMD: 악보 컴포넌트"
description: OpenSheetMusicDisplay로 MusicXML을 렌더링하고 destroy()로 정리하는 React 컴포넌트. 악보나 페이지를 바꿔도 아무것도 남지 않습니다. StrictMode에서 테스트했습니다.
sourceHash: f9df6d917bb9
---

# React에서 OSMD 쓰기

이펙트 하나로 충분합니다: 요소에 OSMD를 만들고, 불러와 렌더링하고, 정리(cleanup) 함수에서 제거합니다.

<osmd-sample name="react/ScoreView.jsx"></osmd-sample>

다른 컴포넌트처럼 쓰면 됩니다: `<ScoreView url="/scores/my-score.musicxml" />`. `url`이 바뀌면 React는 먼저 정리 함수를 실행해 이전 인스턴스를 제거하고, 그다음 새 인스턴스로 이펙트를 다시 실행합니다.

## destroy()가 하는 일

`osmd.destroy()`는 OSMD 3.0에서 새로 생긴, 컴포넌트를 위한 메서드입니다. 아직 진행 중인 `load()`를 중단하고, 불러온 악보를 해제하고, OSMD의 리사이즈 옵저버를 제거하고, OSMD의 페이지와 커서를 요소에서 빼낸 뒤 인스턴스를 종료합니다. 요소 안에 직접 넣은 것은 그대로 남습니다. 저희 CI는 이 컴포넌트를 StrictMode에서 마운트하고, 두 번째 악보로 바꾼 뒤 언마운트한 다음, 만든 모든 OSMD 인스턴스가 제거되었고 페이지에 OSMD 요소가 하나도 남지 않았는지 확인합니다.

## StrictMode와 catch

개발 모드에서 StrictMode는 모든 이펙트를 두 번 실행합니다: 마운트, 정리, 마운트. 첫 번째 인스턴스는 파일이 도착하기 전에 제거되므로 그 `load()`는 `AbortError`로 거부되고, `catch`가 이를 그냥 넘깁니다. 파일을 불러오는 중에 `url`이 바뀌어도 같은 식으로 끝납니다. OSMD 2.3.1까지는 두 번째 마운트가 같은 요소에 악보 두 개를 남길 수 있었습니다. 3.0의 `render()`는 이전 인스턴스가 남긴 페이지를 지웁니다.

## 크기 조정

`autoResize`가 켜져 있으면(기본값) OSMD 3.0은 ResizeObserver로 요소의 너비를 지켜보다가, 너비 변화가 멈추고 200 ms가 지나면 악보를 다시 배치합니다. 너비만 따지므로 휴대폰의 주소 표시줄이 나타났다 사라져도 악보를 다시 그리지 않습니다. 요소가 숨겨져 있을 때(표시되지 않은 탭, `display: none`) 호출한 `render()`는 건너뛰고, 요소에 너비가 생기면 그때 악보를 그립니다.

## Next.js

이 컴포넌트는 훅을 쓰므로, App Router에서는 파일 맨 위에 [`'use client'`](https://nextjs.org/docs/app/api-reference/directives/use-client)가 필요합니다. 이펙트는 서버에서 실행되지 않으며, 서버에서 OSMD를 import해도 안전합니다: OSMD는 인스턴스를 만들 때만 DOM에 접근합니다.

## OSMD 2.3.1에서는

3.0 이전에는 `destroy()`가 없습니다. 2.3.1에서는 `dispose()`가 가장 가깝습니다: OSMD의 리스너는 제거하지만, 요소 안의 그림은 남겨 둡니다.
