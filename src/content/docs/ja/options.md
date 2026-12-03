---
title: オプション
navTitle: オプション
seoTitle: "OSMDの設定：レイアウト、ページ、フック"
description: OpenSheetMusicDisplayのオプションは、作成時にも、後からsetOptions()でも設定できます。ページ形式やコンパクトなレイアウトから、ダークモード、OSMD 3.0のonRenderフックまで。
sourceHash: 7697486dd0ac
---

# オプション

コンストラクターの第2引数でオプションを渡します。ほとんどのオプションは、楽譜のレイアウトと描画のしかたを変えます：

<osmd-sample name="options/options.js"></osmd-sample>

`drawingParameters`はプリセットを選びます：`default`、`compact`、`compacttight`（余白を小さくしたcompact）など。`pageFormat`には`A3_P`、`A4_P`、`A5_P`、`A6_P`、`Letter_P`を指定でき、それぞれ横向きの`_L`もあります。デフォルトの`Endless`は、音楽の長さに合わせた1枚のページです。SVGバックエンドでは、1ページが1つの`<svg>`要素になります。

すべてのオプションは、[APIリファレンス](https://opensheetmusicdisplay.github.io/classdoc/interfaces/IOSMDOptions.html)の`IOSMDOptions`に、それぞれのデフォルト値とともに載っています。

## 後からオプションを変える

<osmd-sample name="options/set-options.js"></osmd-sample>

`setOptions()`はコンストラクターと同じオブジェクトを受け取り、渡した項目だけを変更します。変更は次の`render()`で反映されます。いくつかのオプションは`load()`の前に設定したときだけ効きます。楽譜全体を1行に並べる`renderSingleHorizontalStaffline`や、符頭のデフォルトの色などです。APIリファレンスの各オプションの説明にそう書かれています。

## 描画のたびに何かを実行する

<osmd-sample name="options/on-render.js"></osmd-sample>

描画するとSVG要素が置き換わるので、追加した色やイベントリスナーはその後なくなります。自分で`render()`を呼んだ後ならいつそうなるかわかりますが、OSMDは自分でも描画します。`autoResize`で幅が変わったときと、楽譜を何回かに分けて描画するときです。OSMD 3.0で追加された`onRender`は、そのすべての描画の後に実行されます。受け取るのは`{ incremental, done }`で、分割した一部を描画したかどうかと、楽譜全体の描画が終わったかどうかを示します。

## 浄書ルール

もっと細かく制御するには、`osmd.EngravingRules`を使います。`PageLeftMargin`など、レイアウトが使う数値がOSMDの単位（ズーム1で10ピクセル）で入っています。OSMD 3.0では、効果のなかった64個のルールを削除しました（[プルリクエスト2015](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2015)）。コードでそのどれかを設定している場合は、アップデート後にTypeScriptが知らせてくれます。
