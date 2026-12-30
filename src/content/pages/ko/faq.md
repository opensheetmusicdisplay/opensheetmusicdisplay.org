---
title: 개발자가 OSMD에 대해 자주 묻는 질문
seoTitle: "OSMD FAQ: 속도, VexFlow, 한계, React"
description: "OSMD의 렌더링 속도, 패치한 VexFlow 1.2.93을 쓰는 이유, 아직 못 하는 것, 업로드 파일, React와 Vue, 조옮김, 확대·축소, 오디오·비디오 동기화."
sourceHash: 1d71420a7ba8
---

# 개발자가 자주 묻는 질문

OSMD를 관리하는 팀이 답합니다. OSMD 3.0 기준으로 작성했고 2026년 11월 21일에 배포된 3.0.0으로 확인했습니다. 2.x의 동작이 다른 경우에는 답변에 적어 두었습니다. 찾는 질문이 없나요? [Discord](https://discord.gg/Vmj8qSuWau)에서 물어보세요.

## OSMD는 얼마나 빨리 렌더링하나요?

<!-- speed-table:start (measured with benchmarks/run.mjs; the rows come from `node run.mjs --summary <results file> --html`) -->

2026년 11월 21일, npm의 OSMD 3.0.0으로, Apple M3 Pro(12코어, 36 GB, macOS 27, 전원 연결)를 탑재한 MacBook Pro의 Google Chrome 158(헤드리스)에서 측정했습니다. 너비 1000 px의 A4 세로 페이지입니다. 읽기는 파일을 이미 내려받은 상태에서의 `load()`, 렌더링은 `render()`입니다. 새 브라우저 세션 다섯 개에서, 세션마다 워밍업 2회 뒤 모든 악보를 10회씩 측정했습니다: 각 칸은 그 50회 실행의 중앙값(밀리초)이고, 괄호 안은 가장 빠른 실행과 가장 느린 실행입니다.

<!-- An HTML table, not Markdown: on a phone it scrolls inside itself, and tabindex lets a keyboard scroll it. -->
<table tabindex="0">
<caption class="sr-only">악보 네 개의 읽기와 렌더링 시간, OSMD 3.0.0, Apple M3 Pro의 Chrome 158, 2026년 11월 21일 측정</caption>
<thead>
<tr><th>악보</th><th align="right">마디</th><th align="right">페이지</th><th align="right">읽기, ms</th><th align="right">렌더링, ms</th><th align="right">합계, ms</th></tr>
</thead>
<tbody>
<tr><td><a href="https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/data/MuzioClementi_SonatinaOpus36No1_Part1.xml">클레멘티, 소나티네 Op. 36 No. 1, 1악장</a></td><td align="right">38</td><td align="right">2</td><td align="right">9 (7~13)</td><td align="right">19 (13~23)</td><td align="right">28 (21~33)</td></tr>
<tr><td><a href="https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/data/Dichterliebe01.xml">슈만, 시인의 사랑 No. 1</a></td><td align="right">27</td><td align="right">3</td><td align="right">16 (13~20)</td><td align="right">24 (19~30)</td><td align="right">41 (33~47)</td></tr>
<tr><td><a href="https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/data/ScottJoplin_The_Entertainer.xml">조플린, The Entertainer</a></td><td align="right">92</td><td align="right">6</td><td align="right">34 (30~43)</td><td align="right">38 (32~43)</td><td align="right">73 (65~83)</td></tr>
<tr><td><a href="https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/data/ActorPreludeSample.xml">Lee Actor, Prelude to a Tragedy(관현악, 22개 파트)</a></td><td align="right">41</td><td align="right">24</td><td align="right">77 (70~88)</td><td align="right">149 (139~193)</td><td align="right">226 (210~267)</td></tr>
</tbody>
</table>

악보는 OSMD 저장소의 테스트 파일이며, Actor의 전주곡이 그중 가장 큽니다. 페이지를 연 뒤 첫 악보는 Chrome이 OSMD 코드를 컴파일하는 동안 더 오래 걸립니다: 클레멘티 소나티네의 경우 읽기와 렌더링을 합쳐 28밀리초가 아니라 약 90밀리초입니다. 워밍업 실행은 바로 그 시간을 빼기 위한 것입니다. 같은 방식으로 측정한 OSMD 2.3.1은 렌더링이 이 중앙값과 1밀리초 이내로 같고, 읽기는 8~11% 더 걸립니다. 이 수치는 이 노트북 기준입니다. [측정 도구와 모든 실행 결과](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay.org/tree/main/benchmarks)가 이 사이트의 저장소에 있으므로, 직접 자신의 컴퓨터에서 측정할 수 있습니다.

<!-- speed-table:end -->

휴대폰은 더 느립니다: 저희가 이전에 측정했을 때 두세 배 걸렸습니다. OSMD 2.0부터는 기호끼리 겹치지 않게 하는 스카이라인을 캔버스에서 다시 읽어 오지 않고 기하학적으로 계산하며, 이 덕분에 렌더링이 평균 1.8배, 악보에 따라 최대 4배 빨라졌습니다.

긴 악보라면 무언가를 바로 보여 주세요: `renderNext()`는 다음 마디 묶음을 그리고 어디까지 그렸는지 돌려주며, `enableIncrementalRenderingOnScroll()`은 사용자가 스크롤하는 동안 이를 호출하고, `drawFromMeasureNumber`와 `drawUpToMeasureNumber` 옵션은 일정 범위의 마디만 그립니다.

## OSMD는 왜 패치한 VexFlow 1.2.93으로 그리나요?

OSMD에는 새 버전이 아직 더 잘 그리지 못하고, 옮기는 데 비용이 많이 들기 때문입니다.

VexFlow 4와 5에는 음표 간격을 더 넓게 잡는 새 포매터가 들어 있습니다. 저희 테스트에서 많은 악보가 이 포매터로 더 보기 나빠지고 자리도 더 차지했습니다. 즉 단과 페이지가 늘어납니다. VexFlow 5는 또 페이지가 실행 중에 불러오는 음악 글꼴(Bravura나 다른 SMuFL 글꼴)로 기호를 그립니다. 어떤 SMuFL 글꼴이든 쓸 수 있다는 것은 분명한 장점이지만, 첫 음표를 그리기 전에 글꼴이 준비되어 있어야 합니다. VexFlow 1.2.93은 기호를 윤곽선으로 코드 안에 담고 있습니다(저희가 지금도 가장 좋아하는 Gonville 글꼴).

그리고 저희 패치가 있습니다. OSMD 3.0.0은 VexFlow 1.2.93의 소스 파일 39개를 바꾸며(`src/VexFlowPatch`, OSMD를 빌드하기 전에 VexFlow 소스 위에 복사됩니다), 옮기려면 그 변경을 하나하나 모두 이식해야 합니다. VexFlow 4로 옮기려던 브랜치가 그 작업이 얼마나 큰지 보여 줍니다: [pull request #1139](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1139).

그래서 저희는 패치한 1.2.93을 계속 쓰면서 거기서 발견한 문제를 고칩니다. 새 VexFlow가 OSMD에 뚜렷한 이점을 주게 되면 다시 검토하겠습니다.

마주칠 수 있는 숫자 하나: VexFlow의 주간 npm 다운로드 중 상당수는 1.2.93 버전입니다. 이 숫자로는 사람들이 어느 VexFlow를 고르는지 거의 알 수 없습니다. 2.3.1까지는 OSMD를 설치할 때마다 VexFlow 1.2.93이 의존성으로 함께 설치되었기 때문입니다. VexFlow는 처음부터 늘 OSMD 빌드 안에 들어 있었고, 3.0부터는 더 이상 함께 설치되지 않습니다([pull request #2025](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2025)).

## OSMD가 아직 못 하는 것은 무엇인가요?

흔히 쓰는 MusicXML은 거의 모두 렌더링됩니다. 2026년 11월 21일 기준으로 빠진 것:

- 일부 특수 타악기 음표 머리([issue #1588](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues/1588), [README의 한계 항목](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay#limitations)에도 있음).
- 페달 기호는 선과 기호 모두 렌더링되지만, 소스테누토 페달은 아직 읽지 않으며, OSMD Extended의 오디오 플레이어는 페달을 재생하지 않습니다.

OSMD는 편집기가 아니라 렌더러입니다: 코드로 요소를 숨기거나, 색을 입히거나, 건너뛸 수는 있지만, 음표를 옮기거나 추가할 수는 없습니다. 물결선, 두 음 사이의 트레몰로, 보표를 넘나드는 이음줄은 OSMD 2.0에서 추가되었습니다. 잘못 렌더링되는 악보를 발견하셨나요? [이슈를 열고](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues) 파일을 첨부해 주세요.

## 사용자가 업로드한 파일을 불러올 수 있나요?

네, 하지만 신뢰할 수 없는 파일로 다루세요. `load()`는 URL, 문자열, `Document` 또는 `Blob`(`<input type="file">`의 `File`도 여기에 해당)을 받으며, 파일을 읽을 수 없으면 프로미스가 `Error`로 거부됩니다: 형식이 잘못된 XML(파서가 알려 주는 줄과 열 포함), MusicXML이 아닌 파일, 손상된 `.mxl`. XML로서는 올바르지만 MusicXML로서는 깨진 파일은 `load()`를 통과한 뒤 `render()`에서 예외를 던질 수 있습니다. 둘 다 잡으세요:

```js
try {
  await osmd.load(file);
  osmd.render();
} catch (error) {
  showError(`We can't show this file: ${error.message}`);
}
```

악의적인 파일에 대한 OSMD의 방어는 두 가지만 다룹니다: 페이지가 멈추는 경우(`<duration>`이나 `<divisions>`에 수백 자리 숫자)와 메모리가 바닥나는 경우(거대한 `<staves>`, `<staff-lines>`, `<tremolo>` 값)입니다. 둘 다 3.0에서 추가되었습니다([pull request #2008](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2008), [#2009](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2009)). 2.x에서는 `load()`의 일부 오류가 거부되지 않고 예외로 던져졌습니다([#1990](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1990)).

## React, Vue 같은 싱글 페이지 앱에서는 OSMD를 어떻게 쓰나요?

컨테이너마다 인스턴스를 하나씩 만들고, 컴포넌트가 사라질 때 `osmd.destroy()`를 호출하세요. 아직 진행 중인 `load()`를 중단하고, 악보를 해제하고, OSMD의 리스너와 자체 요소를 제거하며, 컨테이너의 나머지는 건드리지 않습니다:

```js
// React
useEffect(() => {
  const osmd = new OpenSheetMusicDisplay(containerRef.current);
  osmd.load(url).then(() => osmd.render()).catch((error) => {
    if (error.name !== "AbortError") { // destroy() aborted the load: not an error
      console.error(error);
    }
  });
  return () => osmd.destroy();
}, [url]);
```

Vue에서는 Vue 가이드처럼 OSMD를 만드는 이펙트의 정리(cleanup) 함수에서 `osmd.destroy()`를 호출하세요. Vue는 컴포넌트가 언마운트될 때도 그 정리 함수를 실행하므로 `onUnmounted`는 필요 없습니다. `destroy()` 뒤에는 그 인스턴스를 더 쓸 수 없습니다: 악보를 다시 보여 주려면 새 인스턴스를 만드세요. `autoResize`(기본값 켜짐)를 쓰면 OSMD 3.0은 창이 아니라 컨테이너의 너비가 바뀔 때만 다시 렌더링합니다: 높이만 바뀌어서는 악보를 다시 그리지 않습니다. `render()`는 숨겨진 컨테이너를 건너뜁니다.

`destroy()`는 3.0에서 새로 생겼습니다([pull request #1992](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1992)). 2.x에서는 `osmd.clear()`와 `osmd.dispose()`를 호출한 뒤 컨테이너를 직접 비우세요.

## 악보를 조옮김할 수 있나요?

네, 공개 OSMD에서 됩니다. 조옮김 계산기를 설정하고, 반음 수를 정한 뒤, 렌더링하세요:

```js
import { OpenSheetMusicDisplay, IntervalTransposeCalculator } from "opensheetmusicdisplay";

osmd.TransposeCalculator = new IntervalTransposeCalculator();
osmd.Sheet.Transpose = 3; // up a minor third
osmd.render();
```

`IntervalTransposeCalculator`는 MuseScore의 "반음계적 조옮김(transpose chromatically)"처럼 모든 음을 같은 음정만큼 옮기므로, 조에 속하지 않는 음도 제 기능을 유지합니다. 기본 `TransposeCalculator`는 반음 수만 세고 각 음을 새 조표에 따라 표기합니다: 다장조의 A#을 온음 내려 내림나장조로 옮기면 G#이 아니라 Ab이 됩니다. 3.0에서는 OSMD 인스턴스마다 자체 계산기를 가집니다. 2.x에서는 페이지의 모든 인스턴스가 계산기 하나를 공유했습니다([pull request #2002](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2002)).

## 확대·축소는 어떻게 하나요?

```js
osmd.Zoom = 0.8; // 80 %
osmd.render();
```

대문자 Z로 시작하는 `Zoom`을 설정하고 `render()`를 호출하세요: OSMD가 악보를 다시 배치하므로, 확대 비율을 줄이면 한 줄에 더 많은 마디가 들어갑니다. 3.0에서는 다른 악보를 불러와도 확대 비율이 유지됩니다. 2.3.1까지는 `load()`가 1로 되돌렸습니다.

## 피드백을 위해 음표에 빨간색, 초록색 같은 색을 입힐 수 있나요?

네. 즉시 바꾸려면 음표의 SVG 요소를 직접 바꾸세요: `osmd.cursor.GNotesUnderCursor()`는 커서 아래의 음표를, 각 음표의 `getSVGGElement()`는 그 그림을 돌려줍니다. 위키 페이지 [Exploring the Demo](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/wiki/Exploring-the-Demo)에 방법이 나와 있습니다. 악보 전체에 색을 입히려면 `coloringMode`, `defaultColorNotehead`, `colorStemsLikeNoteheads` 옵션을 쓰고 렌더링하세요. 커서가 악보를 음표 하나씩 따라가므로, 지금 어느 음표인지 항상 알 수 있습니다.

가상 건반의 건반에 불을 켜는 기능은 내장되어 있지 않습니다. 첫 프로젝트로 좋은 주제이거나, [맞춤 개발](/custom-development/)로 맡길 만한 일입니다.

## OSMD를 직접 준비한 오디오, 비디오, MIDI와 동기화할 수 있나요?

기본으로 제공하지는 않지만, 필요한 것은 OSMD가 줍니다. 커서의 이터레이터는 악보의 어디에 있는지와 템포를 압니다: `osmd.cursor.Iterator.CurrentEnrolledTimestamp`(온음표 단위, 반복을 펼친 상태)와 `CurrentBpm`. 플레이어의 시계가 다음 음표를 지날 때마다 `osmd.cursor.next()`로 커서를 움직이세요. [stringsync](https://github.com/stringsync/stringsync)는 예전 OSMD로 이렇게 오디오와 비디오를 동기화했습니다.

[후원자용 빌드](/sponsor/)인 OSMD Extended에는 커서가 음악을 따라가는 오디오 플레이어가 있습니다. 오디오, 비디오 동기화가 내장된 것이 필요하다면 alphaTab에 있습니다: [OSMD 비교](/compare/)를 보세요. MIDI 건반이나 마이크로 연주를 듣고 악보와 비교하는 것은 [맞춤 개발](/custom-development/)입니다.

## 라이브러리 대신 호스팅 플레이어는 어떤가요?

Flat과 Soundslice는 악보를 서비스로 판매합니다. 그들의 플레이어를 페이지에 임베드하고, 악보는 그들의 플랫폼에 있으며, 매달 플레이어를 여는 사용자 수에 따라 요금을 냅니다. 직접 만들지 않아도 재생 기능을, Soundslice라면 비디오와 동기화된 악보까지 얻습니다.

OSMD 같은 라이브러리는 앱 안에서 직접 가진 파일로, 원한다면 오프라인으로도 동작하며, 코드를 한 줄 한 줄 모두 읽고 수정할 수 있습니다. 플레이어는 직접 그 위에 만듭니다. 어느 쪽이 맞는지는 악보가 제품의 한 기능인지, 아니면 제품 그 자체인지에 달려 있습니다. 서비스와 가격은 [OSMD 비교](/compare/)에 있습니다.

## 오디오 플레이어에는 메모리가 얼마나 필요한가요?

소리는 악보에 있는 악기마다 메모리를 차지하므로, 페이지를 열 때가 아니라 사용자가 재생을 누를 때 불러오세요.

## 오디오 플레이어의 사운드 엔진을 바꿀 수 있나요?

OSMD Extended에서는 됩니다: `IAudioPlayer` 인터페이스(`playSound`, `stopSound`, `loadSoundFont` 외 몇 가지)를 구현해 `PlaybackManager`의 생성자에 넘기세요. 기본 플레이어는 SoundFont 샘플을 씁니다.

## OSMD는 도돌이표, D.C., D.S., 코다를 처리하나요?

네. 레이아웃이 이를 그리고, OSMD Extended의 오디오 플레이어는 도돌이와 점프를 순서대로 재생하며 커서가 따라갑니다.

## 악보를 끝없는 한 줄이나 페이지로 보여 줄 수 있나요?

한 줄: 악보를 불러오기 전에 `renderSingleHorizontalStaffline: true` 옵션을 넘기세요. OSMD는 한 줄을 최대 32,767픽셀 너비로 유지하므로(`EngravingRules.SheetMaximumWidth`, Canvas 크기 제한), 아주 긴 악보는 두 번째 줄로 이어집니다.

페이지: `pageFormat` 옵션을 설정하세요. 예를 들면 `"A4_P"`나 `"Letter_L"`입니다. OSMD는 페이지를 세로로 쌓습니다. 두 페이지를 나란히 보여 주려면 SVG를 직접 배치하세요.

## 악보를 읽은 뒤 그리기 전에 바꿀 수 있나요?

네: `IAfterSheetReadingModule`을 구현한 모듈은 읽기가 끝난 뒤, 렌더링하기 전에 악보를 받습니다. 그 밖의 변경은 대부분 옵션(`IOSMDOptions`)과 `EngravingRules`로 합니다.

## 2.x에서 3.0으로 업그레이드하면 무엇이 바뀌나요?

3.0은 API 변경 때문에 메이저 버전이며, 버그 수정 31개도 함께 들어 있고 그중 다수는 레이아웃에 관한 것입니다. 대부분의 앱은 아무것도 바꾸지 않고 업데이트됩니다. 바꿔야 할 수도 있는 것:

- 아무 효과가 없던 `EngravingRules` 64개가 없어졌습니다. 예를 들면 `BeamWidth`와 `StemMinLength`입니다: 이를 설정하는 줄을 지우세요([pull request #2015](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2015)).
- 조옮김 계산기, 기호 팩토리, 셈여림 음량 표는 페이지 전체가 아니라 인스턴스마다 따로 있습니다([#2002](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2002), [#2006](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2006)).
- OSMD는 "OSMD"라는 이름의 자체 로거로 로그를 남깁니다: `setLogLevel()`은 더 이상 loglevel의 루트 로거를 바꾸거나 `localStorage`에 쓰지 않습니다([#2003](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2003)).
- OSMD는 더 이상 `Array.prototype`에 `last()`, `contains()`, `clear()`를 추가하지 않습니다([#2001](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2001)).
- WebGL 스카이라인 옵션을 비롯해 지원 중단된 멤버가 제거되었습니다([#2005](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2005)).
- OSMD를 설치해도 `vexflow`와 `loglevel`은 더 이상 설치되지 않습니다. 둘 다 어차피 OSMD 빌드 안에 들어 있습니다: 앱에서 둘 중 하나를 직접 import한다면 자신의 `package.json`에 추가하세요([#2025](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2025)).
- 다른 `load()`, `clear()`, `dispose()`로 대체된 `load()`는 완료되지 않고 `AbortError`로 거부되므로, 그 `.then(() => osmd.render())`는 실행되지 않습니다([#1992](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1992)).
- XML 문자열이나 문서에 대한 오류는 예외로 던져지지 않고 `load()`의 프로미스를 거부하며, 메시지도 새로워졌습니다([#1990](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1990)).
- `load()`와 `clear()`는 `osmd.Zoom`을 1로 되돌리지 않고 유지합니다([#1999](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1999)).
- `render()`는 컨테이너에서 OSMD 자신의 페이지만 지우므로, 그 안에 직접 넣은 요소는 남습니다. `autoResize`를 쓰면 OSMD는 창뿐 아니라 컨테이너의 너비를 따릅니다([#1992](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1992)).
- 새 기능: `destroy()`와 `onRender` 옵션([#1992](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1992)).

[3.0.0 릴리스 노트](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/releases/tag/3.0.0)에 모든 호환성이 깨지는 변경과 버그 수정이 나와 있습니다.

## 상용, 비공개 소스 앱에서 OSMD를 쓸 수 있나요?

네. OSMD는 BSD-3-Clause입니다: 어디서든 쓸 수 있고, 라이선스 고지만 유지하면 됩니다. 후원자용 빌드인 OSMD Extended에는 별도의 조건이 있으며, [후원 페이지](/sponsor/)에 설명되어 있습니다.

## MusicXML인가요, MEI인가요?

MusicXML은 기보 프로그램끼리 주고받는 형식입니다: MuseScore, Finale, Sibelius, Dorico 모두 MusicXML을 내보냅니다. MEI(Music Encoding Initiative에서 만든 형식)는 학술판을 위한 XML 형식입니다: 원전, 이본, 편집상의 결정을 기록할 수 있는데, MusicXML에는 이를 위한 요소가 없습니다.

OSMD는 MusicXML과 압축된 `.mxl`을 읽습니다. 소스가 MEI나 Humdrum이라면 Verovio가 더 잘 맞습니다. Verovio는 MusicXML도 읽습니다. [OSMD 비교](/compare/)를 보세요.
