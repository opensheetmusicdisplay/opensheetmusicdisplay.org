---
title: OSMDについて開発者からよくある質問
seoTitle: "OSMD FAQ：速度、VexFlow、制限、React"
description: "OSMDの描画速度、パッチを当てたVexFlow 1.2.93を使う理由、まだできないこと、アップロードされたファイル、ReactとVue、移調、ズーム、音声や動画との同期。"
sourceHash: 1d71420a7ba8
---

# 開発者からよくある質問

OSMDを保守しているチームが答えています。OSMD 3.0向けに書き、2026年11月21日にリリース済みの3.0.0で確認しました。2.xで動作が異なる場合は、回答の中でそう書いています。知りたい質問がありませんか？　[Discord](https://discord.gg/Vmj8qSuWau)で聞いてください。

## OSMDの描画はどれくらい速いですか？

<!-- speed-table:start (measured with benchmarks/run.mjs; the rows come from `node run.mjs --summary <results file> --html`) -->

2026年11月21日に、npmのOSMD 3.0.0を使い、Apple M3 Pro（12コア、36 GB、macOS 27、電源接続）搭載のMacBook Pro上のGoogle Chrome 158（ヘッドレス）で計測しました。ページはA4縦、幅1000 px。読み込みはファイルをダウンロード済みの状態での`load()`、描画は`render()`です。ブラウザのセッションを5回新しく開き、それぞれでウォームアップを2回行ってから、各楽譜を10回計測しました。各セルはその50回の中央値（ミリ秒）で、括弧内は最速と最遅の値です。

<!-- An HTML table, not Markdown: on a phone it scrolls inside itself, and tabindex lets a keyboard scroll it. -->
<table tabindex="0">
<caption class="sr-only">4つの楽譜の読み込みと描画の時間。OSMD 3.0.0、Apple M3 Pro上のChrome 158、2026年11月21日計測</caption>
<thead>
<tr><th>楽譜</th><th align="right">小節数</th><th align="right">ページ数</th><th align="right">読み込み（ms）</th><th align="right">描画（ms）</th><th align="right">合計（ms）</th></tr>
</thead>
<tbody>
<tr><td><a href="https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/data/MuzioClementi_SonatinaOpus36No1_Part1.xml">クレメンティ、ソナチネ 作品36-1、第1楽章</a></td><td align="right">38</td><td align="right">2</td><td align="right">9（7〜13）</td><td align="right">19（13〜23）</td><td align="right">28（21〜33）</td></tr>
<tr><td><a href="https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/data/Dichterliebe01.xml">シューマン、詩人の恋 第1曲</a></td><td align="right">27</td><td align="right">3</td><td align="right">16（13〜20）</td><td align="right">24（19〜30）</td><td align="right">41（33〜47）</td></tr>
<tr><td><a href="https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/data/ScottJoplin_The_Entertainer.xml">ジョプリン、ジ・エンターテイナー</a></td><td align="right">92</td><td align="right">6</td><td align="right">34（30〜43）</td><td align="right">38（32〜43）</td><td align="right">73（65〜83）</td></tr>
<tr><td><a href="https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/data/ActorPreludeSample.xml">Lee Actor、Prelude to a Tragedy（オーケストラ、22パート）</a></td><td align="right">41</td><td align="right">24</td><td align="right">77（70〜88）</td><td align="right">149（139〜193）</td><td align="right">226（210〜267）</td></tr>
</tbody>
</table>

楽譜はOSMDのリポジトリにあるテスト用ファイルで、Actorの前奏曲はその中で最も大きなものです。ページを開いて最初の楽譜は、ChromeがOSMDのコードをコンパイルする間、時間が長くかかります。クレメンティのソナチネでは、読み込みと描画の合計が28ミリ秒ではなく約90ミリ秒です。ウォームアップで除いているのはその分です。同じ方法で計測したOSMD 2.3.1は、描画ではこれらの中央値との差が1ミリ秒以内で、読み込みには8〜11%長くかかります。この数値はこのノートパソコンでのものです。[計測用のスクリプトとすべての計測結果](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay.org/tree/main/benchmarks)はこのサイトのリポジトリにあるので、ご自分のマシンでも計測できます。

<!-- speed-table:end -->

スマートフォンはもっと遅く、以前の私たちの計測では2〜3倍の時間がかかりました。OSMD 2.0からは、記号どうしの衝突を防ぐスカイラインをcanvasから読み戻すのではなく幾何学的に計算するようになり、楽譜によって異なりますが、描画は平均で1.8倍、最大で4倍速くなりました。

長い楽譜では、すぐに何かを表示しましょう。`renderNext()`は次のひとまとまりの小節を描画し、どこまで進んだかを返します。`enableIncrementalRenderingOnScroll()`はユーザーのスクロール中にそれを呼び出します。オプションの`drawFromMeasureNumber`と`drawUpToMeasureNumber`を使えば、指定した範囲の小節だけを描画します。

## OSMDはなぜパッチを当てたVexFlow 1.2.93で描画するのですか？

OSMDにとって、新しいバージョンはまだ描画が良くなっておらず、移行のコストが大きいからです。

VexFlow 4と5には、音符の間隔を広く取る新しいフォーマッターが入っています。私たちのテストでは、多くの楽譜でそれを使うと見た目が悪くなり、場所も多く取るので、段もページも増えます。VexFlow 5はまた、ページが実行時に読み込む音楽フォント（BravuraなどのSMuFLフォント）で記号を描画します。どのSMuFLフォントでも使えるのは本当の利点ですが、最初の音符を描画する前にフォントがそろっている必要があります。VexFlow 1.2.93は、記号をアウトラインとしてコードの中に持っています（Gonvilleフォントで、私たちは今もこれがいちばん好きです）。

そして、私たちのパッチがあります。OSMD 3.0.0は、VexFlow 1.2.93のソースファイルのうち39個に変更を加えています（`src/VexFlowPatch`。OSMDをビルドする前にVexFlowのソースに上書きコピーします）。移行するには、その変更をすべて移植する必要があります。VexFlow 4上のブランチを見ると、それがどれほどの作業かがわかります：[プルリクエスト#1139](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1139)。

そのため、パッチを当てた1.2.93を使い続け、見つけた問題はそこで直しています。新しいVexFlowがOSMDにはっきりした利点をもたらすようになったら、もう一度検討します。

目にするかもしれない数字が一つあります。VexFlowの週あたりのnpmダウンロードの多くは、バージョン1.2.93です。これは、どのVexFlowが選ばれているかをほとんど示していません。2.3.1までは、OSMDをインストールするたびに依存パッケージとしてVexFlow 1.2.93も取得されていたからです。VexFlowは以前からずっとOSMDのビルドに含まれていて、3.0からは一緒にインストールされなくなりました（[プルリクエスト#2025](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2025)）。

## OSMDがまだできないことは何ですか？

一般的なMusicXMLはほぼすべて描画できます。2026年11月21日時点で足りないもの：

- 打楽器の特殊な符頭の一部（[issue #1588](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues/1588)、[READMEの制限事項](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay#limitations)にも記載）。
- ペダル記号は線も記号も描画しますが、ソステヌートペダルはまだ読み込みません。また、OSMD Extendedのオーディオプレーヤーはペダルを再生しません。

OSMDはレンダラーで、エディターではありません。コードで要素を非表示にしたり、色を付けたり、飛ばしたりはできますが、音符を移動したり追加したりはできません。波線、2つの音符間のトレモロ、譜表をまたぐスラーはOSMD 2.0で入りました。正しく描画されない楽譜を見つけましたか？　[issueを作成](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues)して、ファイルを添付してください。

## ユーザーがアップロードしたファイルを読み込めますか？

はい。ただし、信頼できないものとして扱ってください。`load()`は、URL、文字列、`Document`、`Blob`（`<input type="file">`から得られる`File`もその一つです）を受け取り、ファイルを読めないときはそのPromiseが`Error`でrejectされます。不正なXML（パーサーが示す行と列付き）、MusicXMLではないファイル、壊れた`.mxl`などです。XMLとしては正しくてもMusicXMLとして壊れているファイルは、`load()`を通り抜けて`render()`で例外を投げることがあります。両方をキャッチしてください：

```js
try {
  await osmd.load(file);
  osmd.render();
} catch (error) {
  showError(`We can't show this file: ${error.message}`);
}
```

悪意のあるファイルに対するOSMDの防御は、2つだけです。ページのフリーズ（`<duration>`や`<divisions>`に何百桁もある数値）と、メモリ不足（`<staves>`、`<staff-lines>`、`<tremolo>`の巨大な値）です。どちらも3.0で入りました（[プルリクエスト#2008](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2008)、[#2009](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2009)）。2.xでは、`load()`の一部のエラーがrejectではなく例外として投げられていました（[#1990](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1990)）。

## React、Vueなどのシングルページアプリで、OSMDはどう使いますか？

コンテナごとにインスタンスを1つ作り、コンポーネントがなくなるときに`osmd.destroy()`を呼びます。実行中の`load()`を中止し、楽譜を解放し、OSMDのリスナーと独自の要素を取り除き、コンテナのそれ以外の部分には手を付けません：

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

Vueでは、Vueのガイドと同じように、OSMDを作るエフェクトのクリーンアップで`osmd.destroy()`を呼びます。Vueはコンポーネントのアンマウント時にもこのクリーンアップを実行するので、`onUnmounted`は不要です。`destroy()`の後、そのインスタンスは使えなくなります。楽譜をもう一度表示するには、新しいインスタンスを作ってください。`autoResize`（デフォルトで有効）では、OSMD 3.0はウィンドウではなくコンテナの幅が変わったときだけ描画し直します。高さだけが変わっても、楽譜は再描画されません。`render()`は非表示のコンテナをスキップします。

`destroy()`は3.0で追加されました（[プルリクエスト#1992](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1992)）。2.xでは、`osmd.clear()`と`osmd.dispose()`を呼んでから、コンテナを自分で空にしてください。

## 楽譜を移調できますか？

はい、公開版OSMDでできます。移調の計算機を設定し、次に半音数を設定して、描画します：

```js
import { OpenSheetMusicDisplay, IntervalTransposeCalculator } from "opensheetmusicdisplay";

osmd.TransposeCalculator = new IntervalTransposeCalculator();
osmd.Sheet.Transpose = 3; // up a minor third
osmd.render();
```

`IntervalTransposeCalculator`は、MuseScoreの「半音階的に移調」のように、すべての音符を同じ音程だけ動かすので、調の外の音もその役割を保ちます。デフォルトの`TransposeCalculator`は半音を数えるだけで、各音符を新しい調号に合わせて表記します。ハ長調のA#を全音下の変ロ長調に移調すると、G#ではなくAbになります。3.0では、OSMDのインスタンスごとに計算機を持ちます。2.xでは、1つの計算機をページ上のすべてのインスタンスで共有していました（[プルリクエスト#2002](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2002)）。

## ズームはどうしますか？

```js
osmd.Zoom = 0.8; // 80 %
osmd.render();
```

大文字のZで始まる`Zoom`を設定し、続けて`render()`を呼びます。OSMDは楽譜をレイアウトし直すので、ズームを小さくすると1行に入る小節が増えます。3.0では、別の楽譜を読み込んでもズームはそのままです。2.3.1までは、`load()`がズームを1に戻していました。

## 赤や緑など、フィードバック用に音符に色を付けられますか？

はい。すぐに変えたい場合は、音符のSVG要素を直接変更します。`osmd.cursor.GNotesUnderCursor()`がカーソルの下の音符を返し、それぞれの`getSVGGElement()`がその描画を返します。やり方はWikiページ[Exploring the Demo](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/wiki/Exploring-the-Demo)にあります。楽譜全体に色を付けるには、オプションの`coloringMode`、`defaultColorNotehead`、`colorStemsLikeNoteheads`を設定してから描画します。カーソルは楽譜を1音ずつたどるので、今どの音符かは常にわかります。

仮想キーボードの鍵盤を光らせる機能は組み込まれていません。最初のプロジェクトにちょうどよい題材ですし、[受託開発](/custom-development/)でお引き受けすることもできます。

## 自前の音声、動画、MIDIとOSMDを同期できますか？

そのままではできませんが、必要なものはOSMDがそろえています。カーソルのイテレーターは、楽譜のどこにいて、テンポがいくつかを知っています：`osmd.cursor.Iterator.CurrentEnrolledTimestamp`（全音符単位、繰り返しを展開した値）と`CurrentBpm`です。プレーヤーの時計が次の音符を過ぎるたびに、`osmd.cursor.next()`でカーソルを動かしてください。[stringsync](https://github.com/stringsync/stringsync)は、古いOSMDでこの方法を使って音声と動画を同期していました。

[スポンサー向けビルド](/sponsor/)のOSMD Extendedには、カーソルが音楽に合わせて進むオーディオプレーヤーがあります。音声と動画の同期が組み込みで必要なら、alphaTabにはその機能があります：[OSMDの比較](/compare/)をご覧ください。MIDIキーボードやマイクの音を聴き取り、演奏を楽譜と比べる機能は、[受託開発](/custom-development/)になります。

## ライブラリではなく、ホスティング型のプレーヤーは？

FlatとSoundsliceは、楽譜表示をサービスとして販売しています。そのプレーヤーをページに埋め込み、楽譜は相手のプラットフォームに置かれ、毎月プレーヤーを開くユーザーの数に応じて料金を払います。何も自分で作らずに、再生や、Soundsliceなら動画と同期した楽譜が手に入ります。

OSMDのようなライブラリは、あなたのアプリの中で、あなた自身のファイルを使って動き、必要ならオフラインでも動きます。そのコードはすべて読んで変更できます。プレーヤーはその周りに自分で作ります。どちらが合うかは、楽譜があなたの製品の一機能なのか、製品そのものなのかによります。各サービスとその料金は[OSMDの比較](/compare/)に載っています。

## オーディオプレーヤーにはどれくらいメモリが必要ですか？

音源は楽譜の楽器ごとにメモリを使うので、ページを開いたときではなく、ユーザーが再生を押したときに読み込んでください。

## オーディオプレーヤーの音源エンジンを差し替えられますか？

OSMD Extendedではできます。`IAudioPlayer`インターフェース（`playSound`、`stopSound`、`loadSoundFont`など）を実装し、`PlaybackManager`のコンストラクターに渡してください。デフォルトのプレーヤーはSoundFontのサンプルを使います。

## 繰り返し、D.C.、D.S.、コーダに対応していますか？

はい。レイアウトではこれらを描画し、OSMD Extendedのオーディオプレーヤーは繰り返しとジャンプを順番どおりに再生し、カーソルもそれに従います。

## 楽譜を1本の長い行として、またはページとして表示できますか？

1行の場合：楽譜を読み込む前に、オプション`renderSingleHorizontalStaffline: true`を渡します。OSMDは1行の幅を最大32,767ピクセル（`EngravingRules.SheetMaximumWidth`、Canvasのサイズ上限）に抑えるので、非常に長い楽譜は2行目に続きます。

ページの場合：オプション`pageFormat`を、たとえば`"A4_P"`や`"Letter_L"`に設定します。OSMDはページを縦に積み重ねます。2ページを横に並べて表示するには、それぞれのSVGを自分で配置してください。

## 読み込んだ後、描画する前に楽譜を変更できますか？

はい。`IAfterSheetReadingModule`を実装したモジュールは、読み込みの後、描画の前に楽譜を受け取ります。それ以外のほとんどの変更は、オプション（`IOSMDOptions`）と`EngravingRules`で行います。

## 2.xから3.0にアップグレードすると、何が変わりますか？

3.0がメジャーバージョンなのはAPIの変更があるためで、レイアウトを中心に31件のバグ修正も含まれています。ほとんどのアプリは変更なしでアップデートできます。変更が必要になりうるのは次の点です：

- 効果のなかった64個の`EngravingRules`（`BeamWidth`や`StemMinLength`など）が削除されました。それらを設定している行を削除してください（[プルリクエスト#2015](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2015)）。
- 移調の計算機、記号のファクトリー、強弱の音量表は、ページ全体ではなく各インスタンスに属するようになりました（[#2002](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2002)、[#2006](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2006)）。
- OSMDは「OSMD」という名前の独自のロガーでログを出力します。`setLogLevel()`は、loglevelのルートロガーを変更したり、`localStorage`に書き込んだりしなくなりました（[#2003](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2003)）。
- OSMDは`Array.prototype`に`last()`、`contains()`、`clear()`を追加しなくなりました（[#2001](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2001)）。
- 非推奨のメンバーが削除されました。WebGLのスカイラインのオプションもその一つです（[#2005](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2005)）。
- OSMDをインストールしても、`vexflow`と`loglevel`はインストールされなくなりました。どちらももともとOSMDのビルドに含まれています。アプリ自身がどちらかをimportしている場合は、自分の`package.json`に追加してください（[#2025](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2025)）。
- 別の`load()`、`clear()`、`dispose()`に置き換えられた`load()`は、解決せずに`AbortError`でrejectされるので、その`.then(() => osmd.render())`は実行されません（[#1992](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1992)）。
- XMLの文字列やドキュメントのエラーは、例外として投げられるのではなく`load()`のPromiseをrejectし、メッセージも新しくなりました（[#1990](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1990)）。
- `load()`と`clear()`は、`osmd.Zoom`を1に戻さずそのまま保ちます（[#1999](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1999)）。
- `render()`はコンテナからOSMD自身のページだけを取り除くので、コンテナ内のあなた自身の要素は残ります。`autoResize`では、OSMDはウィンドウの幅だけでなくコンテナの幅に追従します（[#1992](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1992)）。
- 新機能：`destroy()`とオプション`onRender`（[#1992](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1992)）。

[3.0.0のリリースノート](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/releases/tag/3.0.0)に、すべての破壊的変更とバグ修正が載っています。

## 商用のクローズドソースのアプリでOSMDを使えますか？

はい。OSMDはBSD-3-Clauseです。どこで使ってもよく、ライセンス表示を残してください。スポンサー向けビルドのOSMD Extendedには独自の条件があり、[スポンサーのページ](/sponsor/)で説明しています。

## MusicXMLとMEI、どちらを使うべきですか？

MusicXMLは、記譜ソフトどうしがやり取りする形式です。MuseScore、Finale、Sibelius、Doricoはどれも書き出せます。MEI（Music Encoding Initiativeによる）は、学術版のために作られたXML形式で、出典、異稿、校訂上の判断を記録できます。MusicXMLにはそのための要素がありません。

OSMDはMusicXMLと圧縮された`.mxl`を読み込みます。ソースがMEIやHumdrumなら、Verovioのほうが合っています。VerovioはMusicXMLも読み込めます。[OSMDの比較](/compare/)をご覧ください。
