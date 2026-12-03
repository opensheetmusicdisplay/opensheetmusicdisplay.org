---
title: AngularでOSMD
navTitle: Angular
seoTitle: "AngularでOSMD：楽譜コンポーネント"
description: シグナル入力を持つAngularのスタンドアロンコンポーネント。OpenSheetMusicDisplayでMusicXMLを描画し、楽譜の変更時やコンポーネントの破棄時にdestroy()を呼びます。
sourceHash: c236eb80a193
---

# AngularでOSMD

シグナル入力を持つスタンドアロンコンポーネントです。`afterRenderEffect`が、ビューができた時点でOSMDを作成し、読み込んで描画し、クリーンアップで破棄します。

<osmd-sample name="angular/score-view.component.ts"></osmd-sample>

使う側のコンポーネントの`imports`に`ScoreView`を追加し、次のように書きます：`<score-view url="/scores/my-score.musicxml" />`。

[`afterRenderEffect`](https://angular.dev/api/core/afterRenderEffect)はAngularがビューを描画した後に実行されるので、`#container`要素はすでにあります。`url()`が変わるともう一度実行され、`onCleanup`に渡した関数はその前と、コンポーネントが破棄されるときに実行されます。after-renderのエフェクトはサーバーサイドレンダリング中には実行されないので、OSMDはブラウザでだけ動きます。

## destroy()がすること

`osmd.destroy()`はOSMD 3.0で追加されました。実行中の`load()`を中止し、読み込んだ楽譜を解放し、OSMDのリサイズ監視を外し、OSMDのページとカーソルを要素から取り除いて、インスタンスを終了します。私たちのCIでは、このコンポーネントをAngular自身のコンパイラーで事前コンパイルし（strictモード、テンプレートの厳格なチェック付き）、楽譜を表示し、2つ目の楽譜に切り替えてからコンポーネントを破棄し、作成したOSMDのインスタンスがすべて破棄され、ページにOSMDの要素が残っていないことを確認しています。

ファイルの読み込み中に`url`が変わると、ファイルが届く前にそのインスタンスが破棄されます。その`load()`は`AbortError`でrejectされ、`catch`がそれを見逃します。

## リサイズ

`autoResize`が有効なとき（デフォルト）、OSMD 3.0はResizeObserverで要素の幅を監視し、幅の変化が止まってから200ms後に楽譜をレイアウトし直します。スマートフォンのアドレスバーが出たり引っ込んだりするような高さの変化では、楽譜は再描画されません。要素が非表示のとき（表示されていないタブ、`display: none`）の`render()`はスキップされ、要素に幅ができた時点で楽譜が描画されます。

## OSMD 2.3.1の場合

3.0より前には`destroy()`がありません。2.3.1では`dispose()`が最も近いものです。OSMDのリスナーは外しますが、描画は要素に残ります。
