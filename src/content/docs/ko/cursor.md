---
title: 커서
navTitle: 커서
seoTitle: "OSMD 커서: 악보를 한 걸음씩"
description: OpenSheetMusicDisplay의 커서를 표시하고, 음표 하나씩 움직이고, 커서 아래의 음표를 읽고, 앱이 기대하는 음 이름으로 악보 전체를 훑어 봅니다.
sourceHash: 1fecd109ad90
---

# 커서

커서는 악보의 한 위치를 표시합니다: 하나의 타임스탬프와, 모든 파트에서 그 시점에 시작하는 모든 음표와 쉼표입니다. 누군가 연주하는 동안 연습 앱이 움직이는 것도, 플레이어가 따라가는 것도 이 커서입니다. 렌더링된 악보에서 시작하세요([시작하기](/docs/) 참고):

<osmd-sample name="cursor/cursor.js"></osmd-sample>

`show()`는 현재 위치에 커서를 그리고, `next()`와 `previous()`는 타임스탬프 하나만큼 움직이고, `reset()`은 처음으로 되돌리고, `hide()`는 페이지에서 지웁니다. `NotesUnderCursor()`는 현재 위치의 음표를 쉼표까지 포함해 돌려주며, 쉼표는 `isRest()`로 구별합니다.

OSMD는 옥타브를 과학적 음높이 표기법보다 3 낮게 셉니다: 가운데 도는 옥타브 1입니다. `Pitch.ToStringShort(3)`이 3을 더해 주므로, 대부분의 다른 소프트웨어가 쓰는 이름(가운데 도는 `C4`)을 얻습니다.

## 악보 전체 훑기

<osmd-sample name="cursor/walk.js"></osmd-sample>

`cursor.Iterator`는 커서가 어디 있는지 압니다: 마지막 타임스탬프를 지나면 `EndReached`, `CurrentMeasureIndex`는 0부터 셉니다. 두 마디짜리 다장조 음계라면 `1 C4`부터 `2 C5`까지 출력합니다.

## 따라 스크롤하기

`followCursor` 옵션은 커서가 움직일 때마다 페이지를 스크롤해 커서를 화면 가운데에 둡니다. 커서가 아직 보이는 동안에도 그렇습니다. 커서가 움직이는 동안 사람들이 직접 스크롤하는 페이지(플레이어, 휴대폰의 연습 화면)에서는 음표마다 페이지를 다시 끌어당깁니다. 그런 곳에서는 끄고, 커서가 화면을 벗어날 때만 직접 스크롤하세요: `osmd.cursor.cursorElement`가 커서의 이미지 요소이며, `getBoundingClientRect()`로 위치를 잴 수 있습니다.

## 커서 여러 개

`cursorsOptions` 옵션은 커서마다 항목 하나씩인 목록을 받습니다. 각 항목에는 `type`(0: 음표, 1: 음표 왼쪽의 가는 선, 3: 마디 전체, 그 밖에도 있음), `color`, `alpha`, 그리고 `followCursor`가 그 커서를 따라갈지 여부가 들어갑니다. `osmd.cursors`에 모두 들어 있고, `osmd.cursor`는 첫 번째 커서입니다.
