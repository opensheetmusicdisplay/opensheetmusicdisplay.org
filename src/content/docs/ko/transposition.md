---
title: 조옮김
navTitle: 조옮김
seoTitle: "브라우저에서 MusicXML 조옮김"
description: OpenSheetMusicDisplay로 악보를 반음 단위로 조옮김합니다. 악보 전체나 악기 하나만 바꿀 수 있고, 음정 계산기는 새 조에 맞게 음표를 표기합니다.
sourceHash: 705c0ab87c5a
---

# 조옮김

OSMD는 불러온 악보를 반음 단위로 조옮김합니다. 먼저 조옮김 계산기가 있어야 하며, 없으면 `Transpose`는 아무것도 하지 않습니다. 렌더링된 악보에서 시작합니다([시작하기](/docs/) 참고):

<osmd-sample name="transposition/transpose.js"></osmd-sample>

`render()`가 변경을 반영합니다: 악보를 다시 불러오거나 `updateGraphic()`을 호출할 필요가 없습니다. 음수는 아래로 옮깁니다.

`IntervalTransposeCalculator`([pull request 1770](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1770))는 음정 단위로 조옮김하므로, 음표가 새 조에 맞게 표기됩니다: 다장조의 A♯은 내림나장조에서 A♭이 아니라 G♯이 됩니다. 예전의 `TransposeCalculator`도 그대로 있습니다. 둘 다 공개 OSMD의 일부이며 BSD-3 라이선스입니다.

## 악기 하나만

<osmd-sample name="transposition/instrument.js"></osmd-sample>

악기의 `Transpose`는 악보의 조옮김에 더해집니다: 위에서 3반음 올리고 여기서 2반음 내리면, 음계의 첫 음인 C는 D♭으로 그려집니다. 큰 악보의 한 파트에 쓰세요. 예를 들어 실음보다 온음 높게 기보하는 B♭ 클라리넷(`Transpose = 2`)이 있습니다.

## 한 페이지에 악보 여러 개

OSMD 3.0에서는 인스턴스마다 자체 계산기를 가집니다([pull request 2002](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2002)). 2.3.1까지는 페이지의 모든 OSMD가 계산기를 공유했습니다: 한 악보에 설정하면 다른 악보에도 설정되었습니다.
