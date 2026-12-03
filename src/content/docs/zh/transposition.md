---
title: 移调
navTitle: 移调
seoTitle: "在浏览器中为 MusicXML 移调"
description: 用 OpenSheetMusicDisplay 按半音为乐谱移调，可针对整份乐谱，或者单件乐器，还可以使用音程计算器，让音符的拼写适应新的调。
sourceHash: 705c0ab87c5a
---

# 移调

OSMD 可以把已加载的乐谱移调若干个半音。它首先需要一个移调计算器；没有计算器，`Transpose` 什么也不做。从一份已渲染的乐谱开始（见[入门](/docs/)）：

<osmd-sample name="transposition/transpose.js"></osmd-sample>

`render()` 会应用这个改变：不需要重新加载乐谱，也不需要调用 `updateGraphic()`。负数表示向下移调。

`IntervalTransposeCalculator`（[pull request 1770](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1770)）按音程移调，因此音符的拼写会适应新调：C 大调中的升 A 在降 B 大调中会变成升 G，而不是降 A。较早的 `TransposeCalculator` 仍然可用。两者都属于公开版 OSMD，采用它的 BSD-3 许可证。

## 单件乐器

<osmd-sample name="transposition/instrument.js"></osmd-sample>

乐器的 `Transpose` 会叠加在乐谱的移调之上：经过上面的上移 3 个半音和这里的下移 2 个半音之后，音阶的第一个音 C 会被画成降 D。它可以用于较大乐谱中的某一个声部，例如记谱比实际音高高一个全音的降 B 调单簧管（`Transpose = 2`）。

## 同一页面上的多份乐谱

在 OSMD 3.0 中，每个实例都有自己的计算器（[pull request 2002](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2002)）。在 2.3.1 及之前的版本中，页面上所有 OSMD 共用同一个计算器：给一份乐谱设置计算器，其他乐谱也会被一并设置。
