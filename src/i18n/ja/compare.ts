/** The comparison in 日本語 (original: src/i18n/en/compare.ts). AI draft, native review pending. */
import type en from '../en/compare';

export default {
  "title": "OSMDの比較",
  "seoTitle": "OSMDとVexFlow、Verovio、alphaTab、abcjs",
  "description": "OpenSheetMusicDisplayをVexFlow、Verovio、alphaTab、abcjsと比較：形式、レイアウト、再生、点字、ライセンス、選び方。各セルに出典へのリンク付き。",
  "kicker": "OSMDの比較",
  "h1": "ブラウザで楽譜を描画するライブラリは5つ。どれが合っていますか？",
  "lead": "OSMD、VexFlow、Verovio、alphaTab、abcjsは、それぞれ別の問題を解決します。私たちはそのうちの一つを保守しているので、下の表の各セルはそのプロジェクト自身のドキュメントかコードにリンクしています。間違いや古い情報を見つけましたか？　{email}までお知らせいただければ、1週間以内に修正します。",
  "table": {
    "caption": "OSMDとVexFlow、Verovio、alphaTab、abcjsの比較",
    "criterion": "項目",
    "source": "出典",
    "sourceLabel": "{library}の出典：{row}",
    "checked": "（{date}に確認）",
    "note": "ほかの日付が示されていない限り、各セルは{date}に{versions}で確認しました。ダウンロード数：npm、{start}から{end}まで。スター数：GitHub、{asOf}時点。「見つかりません」は、そのプロジェクトのドキュメントにも、デフォルトブランチのコード検索にも何もなかったという意味です（GitHubのコード検索にはサインインが必要です）。各セルは四半期ごとに確認し直しています。"
  },
  "rows": {
    "input": {
      "label": "入力形式",
      "cells": {
        "osmd": "MusicXML、圧縮された.mxl",
        "vexflow": "ファイルの読み込みなし：音符はJavaScript APIかEasyScoreのテキストで書きます。ドキュメントには、EasyScoreでMusicXMLを読み込めるようになるわけではないとあります",
        "verovio": "MEI（ネイティブ）、MusicXML（.mxlを含む）、Humdrum、ABC、Plaine & Easie、CMME、MuseData、EsAC",
        "alphatab": "Guitar Pro 3〜8、MusicXML（.mxlを含む）、Capella .capx、alphaTexテキスト",
        "abcjs": "ABCテキストのみ"
      }
    },
    "layout": {
      "label": "楽譜全体のレイアウト",
      "cells": {
        "osmd": "行、段、ページの区切りは自動。サイズが変わるとレイアウトし直します（autoResize、デフォルトで有効）",
        "vexflow": "譜表と小節はコードで組み立てます。5.1からは、オプションのSheetが、組み立てた小節を決まった幅の行に折り返します",
        "verovio": "ページと段の区切りは自動（オプションbreaks、デフォルトは\"auto\"）。サイズやズームを変えたらredoLayout()を呼び出します",
        "alphatab": "ページ、横一列、parchmentの各レイアウト。コンテナの幅が変わるとレイアウトし直します",
        "abcjs": "改行はABCソースに従うか、wrapで自動。レスポンシブ対応：\"resize\"で幅に合わせます"
      }
    },
    "playback": {
      "label": "カーソル付きの音声再生",
      "cells": {
        "osmd": "スポンサー向けビルド（OSMD Extended）で、GitHub Sponsorsの{price_enthusiast}のプランから。公開版OSMDには視覚的なカーソルAPIがありますが、音声はありません。",
        "vexflow": "見つかりません",
        "verovio": "組み込みはなし。自前のプレーヤー向けにMIDIとタイムマップを出力します",
        "alphatab": "無料で組み込み済み：SoundFontシンセ、拍のカーソル、ループ、自前の音声や動画との同期",
        "abcjs": "無料で組み込み済み：シンセとカーソルのコールバック"
      }
    },
    "braille": {
      "label": "点字楽譜",
      "cells": {
        "osmd": "あり。2.1.1から公開版で：BANA Music Braille Code 2015、Unicode出力",
        "vexflow": "見つかりません",
        "verovio": "見つかりません",
        "alphatab": "見つかりません",
        "abcjs": "見つかりません"
      }
    },
    "license": {
      "label": "ライセンス",
      "cells": {
        "osmd": "BSD-3-Clause：クローズドソースのアプリでも可、著作権表示を残すこと",
        "vexflow": "MIT：クローズドソースのアプリでも可、著作権表示を残すこと",
        "verovio": "LGPL-3.0-only：Verovioを独立した差し替え可能なライブラリとして使えば、クローズドソースのアプリでも可。Verovioに加えた変更は共有します",
        "alphatab": "MPL-2.0：クローズドソースのアプリでも可、変更したalphaTabのファイルはオープンのまま。描画した楽譜には小さな「♪ alphaTab.net」のクレジットが入り、プロジェクトはこれを見える状態で残すよう求めています。また、帰属表示の条項があるライセンス（CPAL-1.0か、それに類するもの）への移行を予定しています。",
        "abcjs": "MIT：クローズドソースのアプリでも可、著作権表示を残すこと"
      }
    },
    "output": {
      "label": "出力",
      "cells": {
        "osmd": "ブラウザではSVG（デフォルト）かCanvas、サーバーではSVGかPNG、点字楽譜はUnicodeテキスト",
        "vexflow": "SVG、Canvas。NodeではPNGかPDF。5.1からは、記号をパスにしたSVGの書き出しにも対応し、フォントが要りません",
        "verovio": "SVG、MIDI、MEI、Humdrum、Plaine & Easie、JSONタイムマップ",
        "alphatab": "SVG、Canvas、PNG（alphaSkia）。Guitar Pro 7以降、alphaTex、MIDI、音声への書き出し",
        "abcjs": "SVG、MIDIファイル、WAV"
      }
    },
    "runtime": {
      "label": "言語と実行環境",
      "cells": {
        "osmd": "TypeScriptとJavaScript。描画にはパッチを当てたVexFlow 1.2.93を使います",
        "vexflow": "TypeScriptとJavaScript、ブラウザとNode",
        "verovio": "C++20。WebAssembly経由でJavaScript。Python、Java、Swift、Goのバインディング。コマンドライン",
        "alphatab": "TypeScriptのコアが一つで、.NET向けとAndroid向けのKotlinにもコンパイルされます",
        "abcjs": "JavaScript"
      }
    },
    "headless": {
      "label": "ヘッドレス（サーバー上）",
      "cells": {
        "osmd": "Nodeとjsdom：SVG、または@napi-rs/canvasでPNG",
        "vexflow": "Nodeとjsdom、node-canvas（PNG、PDF）",
        "verovio": "Node（WebAssembly）、Python、C++、コマンドライン",
        "alphatab": "Node（SVG、alphaSkia経由でPNG）。.NETとAndroidはSkia経由",
        "abcjs": "ドキュメントに記載なし。FAQには、サーバーで描画するアプリではクライアント側で実行するようにとあります"
      }
    },
    "tabs": {
      "label": "ギターのタブ譜",
      "cells": {
        "osmd": "あり、MusicXMLから",
        "vexflow": "あり（TabStave、TabNote）",
        "verovio": "あり：ギターとリュートのタブ譜（フランス式、イタリア式）、MEI 5.1とMusicXMLから",
        "alphatab": "あり、中心となる機能：ギター、ベース、ドラムのタブ譜",
        "abcjs": "あり、音符から生成：ギター（E A D G B E）、バイオリンとマンドリン（G D A E）"
      }
    },
    "jianpu": {
      "label": "数字譜（簡譜）",
      "cells": {
        "osmd": "スポンサー向けビルドのみ",
        "vexflow": "見つかりません",
        "verovio": "見つかりません",
        "alphatab": "あり、無料（showNumbered、1.4から）",
        "abcjs": "見つかりません"
      }
    },
    "editing": {
      "label": "編集",
      "cells": {
        "osmd": "なし、レンダラーです。色や表示・非表示はコードで変更できます",
        "vexflow": "なし：描画APIです。ドキュメントには、EasyScoreで編集可能な楽譜モデルが加わるわけではないとあります",
        "verovio": "実験的なエディターAPIと、エディターのプロトタイプ",
        "alphatab": "編集UIはなし。コードでデータモデルを変更するか、alphaTexのテキストを編集します",
        "abcjs": "あり、ABCテキストとして：ライブ描画付きのエディターを内蔵し、音符をドラッグできます"
      }
    },
    "maintainer": {
      "label": "保守",
      "cells": {
        "osmd": "PhonicScore（ウィーンのミュージックテック企業）、GitHub Sponsors",
        "vexflow": "Ron YehとRodrigo Vilar。2010年にMohit Muthanna Cheppudiraが作成",
        "verovio": "RISM Digital Center（スイス国立科学財団が資金を出す研究インフラ）",
        "alphatab": "Daniel Kuschny。フルタイムの仕事のかたわら、ほぼ一人で。alphaTabは支払いも寄付も受け取っていません",
        "abcjs": "Paul RosenとGregory Dyke、GitHub Sponsors"
      }
    }
  },
  "downloads": {
    "label": "週あたりのnpmダウンロード数 · GitHubのスター数",
    "vexflow": "{downloads} · {stars}（vexflow/vexflow。元の0xfe/vexflowは{original}）"
  },
  "findingsH2": "目立つ点",
  "findings": [
    "5つのうち、点字楽譜を出力できるのはOSMDだけです。2.1.1から公開版OSMDに入っていて、無料です。",
    "alphaTabは数字譜の描画と再生をどちらも無料で提供し、abcjsも再生を無料で提供しています。OSMDでは、どちらもスポンサー向けビルドに含まれます。",
    "OSMDはVexFlow 5ではなく、パッチを当てたVexFlow 1.2.93で描画します。理由は下の最初の質問にあります。",
    "VexFlowのnpmダウンロード数は、どのバージョンのVexFlowが選ばれているかの目安にはなりません。2.3.1までは、OSMDをインストールするたびに依存パッケージとしてVexFlow 1.2.93も取得されていたので、ダウンロードの多くはOSMDによるものです。VexFlowは以前からずっとOSMDのビルドに含まれていて、3.0からは一緒にインストールされなくなりました。"
  ],
  "bestFitH2": "どれを選ぶか",
  "bestFit": {
    "osmd": "MusicXMLがあり、ブラウザやサーバーで自動的にレイアウトしたい、点字楽譜も必要、BSD-3で使いたい場合。再生、数字譜、React Native・iOS・Android向けのOSMD Nativeは、スポンサー向けビルドに含まれます。",
    "vexflow": "記譜をコードで生成し、すべての要素を自分で配置したい場合。",
    "verovio": "ソースがMEIやHumdrumの場合、PythonやC++のパイプラインが必要な場合、学術版や古楽の楽譜を出版する場合。",
    "alphatab": "Guitar Proのファイルやタブ譜を扱う、無料の組み込み再生や数字譜が欲しい、ネイティブの.NETやAndroidアプリを作る、そして求められるクレジット表示がアプリに合う場合。",
    "abcjs": "音楽がABCテキストとして存在し（民俗音楽、伝承曲、歌集）、ユーザーがそれを入力する場合。"
  },
  "questionsH2": "質問",
  "questions": [
    {
      "q": "OSMDはなぜパッチを当てたVexFlow 1.2.93で描画するのですか？",
      "a": "新しいVexFlowは音符の間隔を広く取ります。私たちのテストでは、多くの楽譜で見た目が悪くなり、場所も多く取りました。VexFlow 5は実行時に音楽フォントの読み込みも必要で、今のところOSMDにとってはっきりした利点がありません。一方で移行するには、私たちの変更をVexFlowの39個のファイルに移植する必要があります。そのため、パッチを当てた1.2.93を使い続けています。<a href=\"{faq}#why-does-osmd-draw-with-a-patched-vexflow-1293\">詳しい答え</a>。"
    },
    {
      "q": "MusicXMLとMEI、どちらを使うべきですか？",
      "a": "MuseScore、Finale、Sibelius、Doricoなど、ほとんどの記譜ソフトはMusicXMLを書き出せます。MEIは主に学術版で使われます。ソースがMEIなら、Verovioを選んでください。<a href=\"{faq}#musicxml-or-mei\">詳しい答え</a>。"
    },
    {
      "q": "ライブラリではなく、ホスティング型のプレーヤーは？",
      "a": "FlatとSoundsliceはサービスです。そのプレーヤーを埋め込み、楽譜は相手のプラットフォームに置かれ、ユーザー数に応じて料金を払います。ライブラリはあなたのアプリの中で、あなたのファイルを使って動き、そのコードを読んだり変更したりできます。<a href=\"{faq}#a-hosted-player-instead-of-a-library\">詳しい答え</a>。"
    },
    {
      "q": "音声や動画との同期は？",
      "a": "alphaTabには組み込まれています。OSMDでは、OSMDが楽譜から読み取るタイムスタンプとテンポを使い、自前のプレーヤーの時計に合わせてカーソルを動かします。スポンサー向けビルドのOSMD Extendedには、独自のオーディオプレーヤーがあります。<a href=\"{faq}#can-i-sync-osmd-with-my-own-audio-video-or-midi\">詳しい答え</a>。"
    }
  ],
  "faqMore": "詳しくは{link}をご覧ください。",
  "faqLink": "開発者向けFAQ",
  "servicesH2": "ライブラリではなく、ホスティング型のサービス",
  "servicesLead": "ライブラリを組み込むより、ホスティング型のプレーヤーを埋め込みたい場合は、以下のサービスが楽譜用のホスティング型プレーヤーを販売しています。楽譜もユーザーも、相手のプラットフォーム上に置かれます。",
  "services": {
    "flat": "埋め込んで使うホスティング型のビューアー兼エディターで、月間のユニークユーザー数に応じて課金されます。Flatに保存した楽譜向けの無料REST APIと、PDFや写真をMusicXMLやMIDIに変換するOMRもあります。",
    "soundslice": "楽譜と動画を同期させるホスティング型のプレーヤーで、教育サイト向けに月間のユニークユーザー数でライセンスされます（2026年11月21日時点で、最初の200人まで月額$100、それ以降は1人につき50セント）。"
  },
  "maintainersH2": "保守している方へ：間違いを教えてください",
  "maintainers": "VexFlow、Verovio、alphaTab、abcjsを保守していて、間違っているセルや古くなったセルを見つけたら、{email}までご連絡ください。教えていただいた出典をもとに、1週間以内に修正します。"
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'c857a9b45350';
