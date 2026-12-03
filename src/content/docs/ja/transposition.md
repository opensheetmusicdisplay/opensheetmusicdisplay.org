---
title: 移調
navTitle: 移調
seoTitle: "ブラウザでMusicXMLを移調"
description: OpenSheetMusicDisplayで楽譜を半音単位で移調します。楽譜全体でも1つの楽器だけでも可能で、音程による計算機を使えば新しい調に合った表記になります。
sourceHash: 705c0ab87c5a
---

# 移調

OSMDは、読み込んだ楽譜を指定した半音数だけ移調します。まず移調の計算機が必要で、ないと`Transpose`は何もしません。描画済みの楽譜から始めます（[はじめに](/docs/)を参照）：

<osmd-sample name="transposition/transpose.js"></osmd-sample>

変更は`render()`で反映されます。楽譜を読み込み直したり、`updateGraphic()`を呼んだりする必要はありません。負の数を指定すると下がります。

`IntervalTransposeCalculator`（[プルリクエスト1770](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1770)）は音程で移調するので、音符は新しい調に合った表記になります。ハ長調のA♯は、変ロ長調ではA♭ではなくG♯になります。以前からある`TransposeCalculator`も引き続き使えます。どちらも公開版OSMDの一部で、BSD-3ライセンスです。

## 1つの楽器だけ

<osmd-sample name="transposition/instrument.js"></osmd-sample>

楽器の`Transpose`は、楽譜全体の移調に上乗せされます。上の例で3半音上げ、ここで2半音下げると、音階の最初の音のCはD♭として描画されます。大きな楽譜の1つのパートに使います。たとえば、実音より全音高く記譜するB♭クラリネット（`Transpose = 2`）です。

## 1ページに複数の楽譜

OSMD 3.0では、インスタンスごとに計算機を持ちます（[プルリクエスト2002](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2002)）。2.3.1までは、計算機はページ上のすべてのOSMDで共有されていて、1つの楽譜に設定するとほかの楽譜にも設定されていました。
