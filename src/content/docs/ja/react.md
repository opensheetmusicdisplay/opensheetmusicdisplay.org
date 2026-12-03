---
title: ReactでOSMD
navTitle: React
seoTitle: "ReactでOSMD：楽譜コンポーネント"
description: OpenSheetMusicDisplayでMusicXMLを描画し、destroy()で後片付けするReactコンポーネント。楽譜やページを切り替えても何も残りません。StrictModeでテスト済み。
sourceHash: f9df6d917bb9
---

# ReactでOSMD

すべては1つのエフェクトで済みます。要素に対してOSMDを作成し、読み込んで描画し、クリーンアップで破棄します。

<osmd-sample name="react/ScoreView.jsx"></osmd-sample>

ほかのコンポーネントと同じように使えます：`<ScoreView url="/scores/my-score.musicxml" />`。`url`が変わると、Reactはまずクリーンアップを実行して古いインスタンスを破棄し、それから新しいインスタンスでエフェクトをもう一度実行します。

## destroy()がすること

`osmd.destroy()`はOSMD 3.0で追加された、コンポーネントのためのメソッドです。実行中の`load()`を中止し、読み込んだ楽譜を解放し、OSMDのリサイズ監視を外し、OSMDのページとカーソルを要素から取り除いて、インスタンスを終了します。要素の中にあるあなた自身のものはそのまま残ります。私たちのCIでは、このコンポーネントをStrictModeでマウントし、2つ目の楽譜に切り替えてからアンマウントし、作成したOSMDのインスタンスがすべて破棄され、ページにOSMDの要素が残っていないことを確認しています。

## StrictModeとcatch

開発時のStrictModeは、すべてのエフェクトを2回実行します：マウント、クリーンアップ、マウント。最初のインスタンスはファイルが届く前に破棄されるので、その`load()`は`AbortError`でrejectされ、`catch`がそれを見逃します。ファイルの読み込み中に`url`が変わった場合も同じ結果になります。OSMD 2.3.1までは、2回目のマウントで同じ要素に楽譜が2つ残ることがありました。3.0の`render()`は、前のインスタンスがそこに残したページを取り除きます。

## リサイズ

`autoResize`が有効なとき（デフォルト）、OSMD 3.0はResizeObserverで要素の幅を監視し、幅の変化が止まってから200ms後に楽譜をレイアウトし直します。見るのは幅だけなので、スマートフォンのアドレスバーが出たり引っ込んだりしても楽譜は再描画されません。要素が非表示のとき（表示されていないタブ、`display: none`）の`render()`はスキップされ、要素に幅ができた時点で楽譜が描画されます。

## Next.js

このコンポーネントはフックを使うので、App Routerではファイルの先頭に[`'use client'`](https://nextjs.org/docs/app/api-reference/directives/use-client)が必要です。エフェクトはサーバーでは実行されず、サーバーでOSMDをimportしても問題ありません。OSMDがDOMに触れるのは、インスタンスを作成したときだけです。

## OSMD 2.3.1の場合

3.0より前には`destroy()`がありません。2.3.1では`dispose()`が最も近いものです。OSMDのリスナーは外しますが、描画は要素に残ります。
