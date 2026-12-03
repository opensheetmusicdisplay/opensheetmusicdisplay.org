---
title: OSMDをはじめる
navTitle: はじめに
seoTitle: "はじめに：JavaScriptでMusicXML"
description: npmからOpenSheetMusicDisplayをインストールし、MusicXMLを読み込んで、ブラウザで楽譜として描画します。バンドラーの有無は問いません。コードはすべてCIで動作を確認しています。
sourceHash: 03cba66ce99d
---

# はじめに

OSMDはMusicXMLファイルを読み込み、ページ上の要素の中にSVGの楽譜として描画します。インストールして、要素を渡し、読み込んで描画する。最初の楽譜に必要なのはそれだけです。

## インストール

<osmd-sample name="getting-started/install.sh"></osmd-sample>

## 最初の楽譜

ページには、OSMDが描画するための要素が必要です。Viteなどのバンドラーを使う場合：

<osmd-sample name="getting-started/index.html"></osmd-sample>

次に、MusicXMLファイルを読み込んで描画します：

<osmd-sample name="getting-started/score.js"></osmd-sample>

`load()`は、URL、MusicXMLの文字列、XMLドキュメント、`Blob`のいずれかを受け取ります。ファイル形式は`.musicxml`、`.xml`、圧縮された`.mxl`です。ファイルを読めないときは、理由を示すエラーでPromiseがrejectされます。ファイルはWebサーバーから読み込んでください。ほとんどのブラウザでは、`file://`で開いたページはほかのファイルをリクエストできません。

`render()`は、要素の幅に合わせて楽譜をレイアウトします。デフォルトで有効な`autoResize`により、その幅が変わるとOSMDはレイアウトし直します。OSMD 3.0では要素そのものを監視するので、サイドバーが開いたときやタブが表示されたときにも反応します。2.3.1まではウィンドウのサイズ変更を監視していました。

## バンドラーを使わない場合

パッケージには、`window.opensheetmusicdisplay`を定義するブラウザ向けビルド`build/opensheetmusicdisplay.min.js`も含まれています：

<osmd-sample name="getting-started/no-bundler.html"></osmd-sample>

多くの人が使うサイトでは、アドレスでバージョンを固定する（`opensheetmusicdisplay@{osmd.latest}`）か、ファイルを自分で配信してください。

## ズーム

<osmd-sample name="getting-started/zoom.js"></osmd-sample>

大文字のZで始まる`Zoom`は音符の大きさを変え、`render()`が楽譜をレイアウトし直します。0.8にすると、各行に1.25倍の音楽が入るので、画像が小さくなるのではなく、1行あたりの小節が増えます。3.0では、別の楽譜を読み込んでもズームはそのままです。2.3.1までは、`load()`がズームを1に戻していました。

## 次に読むもの

- [React](/docs/react/)、[Vue](/docs/vue/)、[Angular](/docs/angular/)、[Svelte](/docs/svelte/)向けの楽譜コンポーネント。
- [カーソル](/docs/cursor/)、[オプション](/docs/options/)、[移調](/docs/transposition/)、ブラウザを使わない[Node.jsでの描画](/docs/node/)。
- OSMDのソースから生成した[APIリファレンス](https://opensheetmusicdisplay.github.io/classdoc/)。
- [開発者からのよくある質問](/docs/faq/)：速度、VexFlowのバージョン、まだ描画できないもの。
- 行き詰まったら、[Discord](https://discord.gg/Vmj8qSuWau)で質問するか、MusicXMLファイルを添付して[issueを作成](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues)してください。
