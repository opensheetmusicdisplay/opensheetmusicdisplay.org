---
title: Node.jsでの描画
navTitle: Node.js（ブラウザなし）
seoTitle: "Node.jsでMusicXMLをSVGやPNGに"
description: OpenSheetMusicDisplay、jsdom、@napi-rs/canvasを使い、ブラウザなしで、サーバーやビルド工程でMusicXMLの楽譜をSVGやPNGに描画します。
sourceHash: d9ded2c85189
---

# Node.jsでの描画

OSMDはDOMに描画します。Node.jsでは[jsdom](https://github.com/jsdom/jsdom)がDOMを用意してくれます。SVGならそれで十分です。PNGの場合は、jsdomがcanvasの描画に[@napi-rs/canvas](https://github.com/Brooooooklyn/canvas)を使います。ブラウザもPuppeteerも要りません：

<osmd-sample name="node/install.sh"></osmd-sample>

<osmd-sample name="node/render.mjs"></osmd-sample>

`node render.mjs my-score.musicxml my-score.svg`でSVGを、`… my-score.png`でPNGを書き出します。私たちのCIは、変更のたびにこのスクリプトを両方の形式で実行しています。

## スクリプトがすべきこと

- **パッケージ全体をimportする**。npmパッケージはCommonJSのビルドなので、Node.jsでは`import { OpenSheetMusicDisplay } from 'opensheetmusicdisplay'`は失敗します。デフォルトエクスポートを受け取り、そこから`OpenSheetMusicDisplay`を取り出してください。バンドラーを使う場合は、名前付きimportをバンドラーが処理してくれます。
- **ブラウザの名前をOSMDに渡す**。OSMDは`window`、`document`、`DOMParser`、`Node`をグローバルとして探します。ビジュアルリグレッションテスト用にテスト楽譜を描画するOSMD自身の画像生成スクリプトは、さらにいくつか設定しています（[`generateImages_browserless.mjs`](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/Util/generateImages_browserless.mjs)）。
- **要素に幅を与える**。jsdomはレイアウトを何もしないので、どの要素も幅が0ピクセルになります。OSMD 3.0は幅のない要素への`render()`をスキップし、2.3.1は1行に1小節ずつ並べていました。`offsetWidth`が、楽譜をレイアウトする幅（ピクセル）になります。
- **`autoResize`はオフのままにする**。サイズが変わるウィンドウがありません。

@napi-rs/canvasがないと、jsdomの`<canvas>`はただの要素になり、PNGは失敗します。SVGは引き続き動きます。OSMDの画像生成スクリプトはjsdom 31でこれに移行し（[プルリクエスト1981](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1981)）、PNGがブラウザと同じように描画されるようになりました。

`pageFormat`を設定すると（[オプション](/docs/options/)を参照）、楽譜は複数ページになり、ページごとに`<svg>`か`<canvas>`が1つずつ、順番に並びます。
