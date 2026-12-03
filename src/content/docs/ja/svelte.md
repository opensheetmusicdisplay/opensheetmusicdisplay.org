---
title: SvelteでOSMD
navTitle: Svelte
seoTitle: "Svelte 5でOSMD：楽譜コンポーネント"
description: $effectの中でOpenSheetMusicDisplayを使ってMusicXMLを描画し、楽譜の変更時やコンポーネントの破棄時にdestroy()で後片付けするSvelte 5のコンポーネント。
sourceHash: 5b5d673f0573
---

# SvelteでOSMD

Svelte 5の`$effect`はOSMDとよく合います。要素に対してOSMDを作成し、読み込んで描画し、OSMDを破棄する関数を返します。

<osmd-sample name="svelte/ScoreView.svelte"></osmd-sample>

ほかのコンポーネントと同じように使えます：`<ScoreView url="/scores/my-score.musicxml" />`。

[`$effect`](https://svelte.dev/docs/svelte/$effect)はコンポーネントがページに入ってから実行されるので、その時点で`container`はバインドされています。`url`が変わるともう一度実行され、エフェクトが返した関数はその前と、コンポーネントが破棄されるときに実行されます。エフェクトはサーバーサイドレンダリング中には実行されないので、SvelteKitでもOSMDはブラウザでだけ動きます。

## destroy()がすること

`osmd.destroy()`はOSMD 3.0で追加されました。実行中の`load()`を中止し、読み込んだ楽譜を解放し、OSMDのリサイズ監視を外し、OSMDのページとカーソルを要素から取り除いて、インスタンスを終了します。私たちのCIでは、このコンポーネントをSvelte自身のコンパイラーでコンパイルし、楽譜を表示し、2つ目の楽譜に切り替えてからアンマウントし、作成したOSMDのインスタンスがすべて破棄され、ページにOSMDの要素が残っていないことを確認しています。

ファイルの読み込み中に`url`が変わると、ファイルが届く前にそのインスタンスが破棄されます。その`load()`は`AbortError`でrejectされ、`catch`がそれを見逃します。

## リサイズ

`autoResize`が有効なとき（デフォルト）、OSMD 3.0はResizeObserverで要素の幅を監視し、幅の変化が止まってから200ms後に楽譜をレイアウトし直します。スマートフォンのアドレスバーが出たり引っ込んだりするような高さの変化では、楽譜は再描画されません。要素が非表示のとき（表示されていないタブ、`display: none`）の`render()`はスキップされ、要素に幅ができた時点で楽譜が描画されます。

## OSMD 2.3.1の場合

3.0より前には`destroy()`がありません。2.3.1では`dispose()`が最も近いものです。OSMDのリスナーは外しますが、描画は要素に残ります。
