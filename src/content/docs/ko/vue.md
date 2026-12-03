---
title: Vue에서 OSMD 쓰기
navTitle: Vue
seoTitle: "Vue 3에서 OSMD: 악보 컴포넌트"
description: OpenSheetMusicDisplay로 MusicXML을 렌더링하고, 악보가 바뀌거나 컴포넌트가 언마운트될 때 destroy()로 정리하는 Vue 3 단일 파일 컴포넌트.
sourceHash: bd0dced2f950
---

# Vue에서 OSMD 쓰기

`watchEffect` 하나가 악보의 생애 전체를 맡습니다: 요소에 OSMD를 만들고, 불러와 렌더링하고, 정리(cleanup) 함수에서 제거합니다.

<osmd-sample name="vue/ScoreView.vue"></osmd-sample>

다른 컴포넌트처럼 쓰면 됩니다: `<ScoreView url="/scores/my-score.musicxml" />`.

`flush: 'post'`를 쓰면 이펙트는 Vue가 컴포넌트의 요소를 페이지에 넣은 뒤에 실행됩니다. `props.url`이 바뀌면 다시 실행되며, Vue는 그 전에 정리 함수를 호출하고 컴포넌트가 언마운트될 때 한 번 더 호출합니다. [`useTemplateRef`](https://vuejs.org/api/composition-api-helpers.html#usetemplateref)는 Vue 3.5 이상이 필요합니다.

인스턴스는 위처럼 평범한 변수에 두세요. 컴포넌트의 다른 코드에서 필요하다면 `ref`가 아니라 [`shallowRef`](https://vuejs.org/api/reactivity-advanced.html#shallowref)에 넣으세요: `ref`는 악보 객체 전체를 깊은 반응형으로 만듭니다.

## destroy()가 하는 일

`osmd.destroy()`는 OSMD 3.0에서 새로 생겼습니다. 아직 진행 중인 `load()`를 중단하고, 불러온 악보를 해제하고, OSMD의 리사이즈 옵저버를 제거하고, OSMD의 페이지와 커서를 요소에서 빼낸 뒤 인스턴스를 종료합니다. 저희 CI는 이 컴포넌트를 Vue 자체 컴파일러로 컴파일해 악보를 표시하고, 두 번째 악보로 바꾼 뒤 언마운트한 다음, 만든 모든 OSMD 인스턴스가 제거되었고 페이지에 OSMD 요소가 하나도 남지 않았는지 확인합니다.

파일을 불러오는 중에 `url`이 바뀌면 파일이 도착하기 전에 그 인스턴스가 제거됩니다: 그 `load()`는 `AbortError`로 거부되고, `catch`가 이를 그냥 넘깁니다.

## 크기 조정

`autoResize`가 켜져 있으면(기본값) OSMD 3.0은 ResizeObserver로 요소의 너비를 지켜보다가, 너비 변화가 멈추고 200 ms가 지나면 악보를 다시 배치합니다. 휴대폰의 주소 표시줄이 나타났다 사라지는 것 같은 높이 변화로는 악보를 다시 그리지 않습니다. 요소가 숨겨져 있을 때(꺼진 `v-show`, 표시되지 않은 탭) 호출한 `render()`는 건너뛰고, 요소에 너비가 생기면 그때 악보를 그립니다.

## OSMD 2.3.1에서는

3.0 이전에는 `destroy()`가 없습니다. 2.3.1에서는 `dispose()`가 가장 가깝습니다: OSMD의 리스너는 제거하지만, 요소 안의 그림은 남겨 둡니다.
