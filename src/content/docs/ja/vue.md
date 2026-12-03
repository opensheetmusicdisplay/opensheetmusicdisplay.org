---
title: VueでOSMD
navTitle: Vue
seoTitle: "Vue 3でOSMD：楽譜コンポーネント"
description: OpenSheetMusicDisplayでMusicXMLを描画し、楽譜が変わったときやアンマウント時にdestroy()で後片付けするVue 3の単一ファイルコンポーネント。
sourceHash: bd0dced2f950
---

# VueでOSMD

1つの`watchEffect`が楽譜のライフサイクル全体を受け持ちます。要素に対してOSMDを作成し、読み込んで描画し、クリーンアップで破棄します。

<osmd-sample name="vue/ScoreView.vue"></osmd-sample>

ほかのコンポーネントと同じように使えます：`<ScoreView url="/scores/my-score.musicxml" />`。

`flush: 'post'`を指定すると、エフェクトはVueがコンポーネントの要素をページに入れた後に実行されます。`props.url`が変わるともう一度実行され、Vueはその前と、コンポーネントのアンマウント時にクリーンアップを呼び出します。[`useTemplateRef`](https://vuejs.org/api/composition-api-helpers.html#usetemplateref)にはVue 3.5以降が必要です。

インスタンスは、上の例のように普通の変数に入れておきます。コンポーネント内のほかのコードでも使う場合は、`ref`ではなく[`shallowRef`](https://vuejs.org/api/reactivity-advanced.html#shallowref)に入れてください。`ref`だと、楽譜のオブジェクト全体が深くリアクティブになってしまいます。

## destroy()がすること

`osmd.destroy()`はOSMD 3.0で追加されました。実行中の`load()`を中止し、読み込んだ楽譜を解放し、OSMDのリサイズ監視を外し、OSMDのページとカーソルを要素から取り除いて、インスタンスを終了します。私たちのCIでは、このコンポーネントをVue自身のコンパイラーでコンパイルし、楽譜を表示し、2つ目の楽譜に切り替えてからアンマウントし、作成したOSMDのインスタンスがすべて破棄され、ページにOSMDの要素が残っていないことを確認しています。

ファイルの読み込み中に`url`が変わると、ファイルが届く前にそのインスタンスが破棄されます。その`load()`は`AbortError`でrejectされ、`catch`がそれを見逃します。

## リサイズ

`autoResize`が有効なとき（デフォルト）、OSMD 3.0はResizeObserverで要素の幅を監視し、幅の変化が止まってから200ms後に楽譜をレイアウトし直します。スマートフォンのアドレスバーが出たり引っ込んだりするような高さの変化では、楽譜は再描画されません。要素が非表示のとき（オフになっている`v-show`、表示されていないタブ）の`render()`はスキップされ、要素に幅ができた時点で楽譜が描画されます。

## OSMD 2.3.1の場合

3.0より前には`destroy()`がありません。2.3.1では`dispose()`が最も近いものです。OSMDのリスナーは外しますが、描画は要素に残ります。
