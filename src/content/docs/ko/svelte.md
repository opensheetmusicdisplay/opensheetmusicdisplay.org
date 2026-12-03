---
title: Svelte에서 OSMD 쓰기
navTitle: Svelte
seoTitle: "Svelte 5에서 OSMD: 악보 컴포넌트"
description: $effect 안에서 OpenSheetMusicDisplay로 MusicXML을 렌더링하고, 악보가 바뀌거나 컴포넌트가 사라질 때 destroy()로 정리하는 Svelte 5 컴포넌트.
sourceHash: 5b5d673f0573
---

# Svelte에서 OSMD 쓰기

Svelte 5의 `$effect`는 OSMD와 잘 맞습니다: 요소에 OSMD를 만들고, 불러와 렌더링하고, OSMD를 제거하는 함수를 반환합니다.

<osmd-sample name="svelte/ScoreView.svelte"></osmd-sample>

다른 컴포넌트처럼 쓰면 됩니다: `<ScoreView url="/scores/my-score.musicxml" />`.

[`$effect`](https://svelte.dev/docs/svelte/$effect)는 컴포넌트가 페이지에 들어간 뒤 실행되므로, 그때는 `container`가 이미 바인딩되어 있습니다. `url`이 바뀌면 다시 실행되며, 이펙트가 반환한 함수는 그 전과 컴포넌트가 제거될 때 실행됩니다. 이펙트는 서버 사이드 렌더링 중에는 실행되지 않으므로, SvelteKit에서 OSMD는 브라우저에서만 실행됩니다.

## destroy()가 하는 일

`osmd.destroy()`는 OSMD 3.0에서 새로 생겼습니다. 아직 진행 중인 `load()`를 중단하고, 불러온 악보를 해제하고, OSMD의 리사이즈 옵저버를 제거하고, OSMD의 페이지와 커서를 요소에서 빼낸 뒤 인스턴스를 종료합니다. 저희 CI는 이 컴포넌트를 Svelte 자체 컴파일러로 컴파일해 악보를 표시하고, 두 번째 악보로 바꾼 뒤 언마운트한 다음, 만든 모든 OSMD 인스턴스가 제거되었고 페이지에 OSMD 요소가 하나도 남지 않았는지 확인합니다.

파일을 불러오는 중에 `url`이 바뀌면 파일이 도착하기 전에 그 인스턴스가 제거됩니다: 그 `load()`는 `AbortError`로 거부되고, `catch`가 이를 그냥 넘깁니다.

## 크기 조정

`autoResize`가 켜져 있으면(기본값) OSMD 3.0은 ResizeObserver로 요소의 너비를 지켜보다가, 너비 변화가 멈추고 200 ms가 지나면 악보를 다시 배치합니다. 휴대폰의 주소 표시줄이 나타났다 사라지는 것 같은 높이 변화로는 악보를 다시 그리지 않습니다. 요소가 숨겨져 있을 때(표시되지 않은 탭, `display: none`) 호출한 `render()`는 건너뛰고, 요소에 너비가 생기면 그때 악보를 그립니다.

## OSMD 2.3.1에서는

3.0 이전에는 `destroy()`가 없습니다. 2.3.1에서는 `dispose()`가 가장 가깝습니다: OSMD의 리스너는 제거하지만, 요소 안의 그림은 남겨 둡니다.
