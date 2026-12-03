/** The home page in 日本語 (original: src/i18n/en/home.ts). AI draft, native review pending. */
import type en from '../en/home';

export default {
  "seoTitle": "ブラウザでMusicXML楽譜を表示",
  "description": "OSMDは、MusicXMLをブラウザとNode.jsで楽譜として描画するオープンソースのTypeScriptライブラリです。BSD-3ライセンスで無料、2016年からウィーンで開発・保守しています。",
  "kicker": "オープンソース · MusicXML · TypeScript",
  "h1": "MusicXMLから、そのままWebアプリに楽譜を。",
  "lead": "OpenSheetMusicDisplay（OSMD）は、MusicXMLをブラウザとNode.jsで描画します。BSD-3ライセンスで無料、VexFlowをベースに、2016年からウィーンで私たちが開発・保守しています。このページの楽譜は、実際に動いているOSMDです。拡大・縮小と点字への変換は無料で、再生を押すとスポンサー向けのOSMD Extendedが聴けます。",
  "ctaStart": "はじめる",
  "ctaDemos": "デモを見る",
  "caption": "ムツィオ・クレメンティ、ソナチネ ハ長調 作品36-1、第1楽章",
  "hero": {
    "version": "バージョン{version}（{date}リリース）",
    "star": "GitHubでスターを付ける",
    "stars": { "other": "{count}スター" }
  },
  "stats": {
    "npm": "npmダウンロード数（直近30日）",
    "stars": "GitHubのスター数",
    "contributors": "コントリビューター",
    "sponsors": "GitHubのスポンサー",
    "version": "最新バージョン",
    "released": "{date}リリース"
  },
  "trusted": {
    "h2": "OSMDを信頼するプロジェクト",
    "own": "私たちのプロジェクト"
  },
  "start": {
    "kicker": "はじめる",
    "h2": "7行で最初の楽譜を表示。",
    "text": "npmからインストールし、OSMDにコンテナとMusicXMLファイルを渡して描画するだけです。React、Vue、Angular、Svelteでも、フレームワークなしでも動き、TypeScriptの型定義も含まれています。",
    "guide": "ガイドを読む",
    "api": "APIリファレンス",
    "terminal": "ターミナル"
  },
  "free": {
    "kicker": "無料・オープンソース",
    "h2": "10年分の浄書の難題への答えを、無料で。",
    "text": "このリストの機能はすべてnpmパッケージに含まれ、BSD-3ライセンスで使えます。各カードから、いま実際に動いているところを見られます。",
    "items": {
      "render": {
        "title": "MusicXMLから楽譜へ",
        "text": ".musicxmlや圧縮された.mxlを読み込むと、使える幅に合わせてレイアウトし直すSVGが得られます。ブラウザでも、プレビューや印刷向けにNode.jsでヘッドレスでも動きます。",
        "link": "このページ上部の楽譜"
      },
      "braille": {
        "title": "点字楽譜",
        "text": "同じファイルを、目の見えない方や見えにくい方のための点字楽譜に変換できます。公開版OSMDではバージョン2.1.1から使えます。",
        "link": "上の楽譜で点字を押す"
      },
      "transpose": {
        "title": "音程による移調",
        "text": "半音単位で移調するほか、音程で移調して新しい調に合った表記にできます。全音下げると、ハ長調のA♯はA♭ではなくG♯になります。",
        "link": "公開デモで試す"
      },
      "pedals": {
        "title": "ペダル記号",
        "text": "Ped.記号、ペダル線、その組み合わせに対応します。段をまたいでも続き、譜表の下の連桁とも重なりません。",
        "link": "公開デモで「OSMD Function Test - Pedals」を選ぶ"
      },
      "wavy": {
        "title": "波線",
        "text": "トリルの線は、前の装飾音ではなく主音から始まり、段をまたいでも続きます。",
        "link": "公開デモで「OSMD Function Test - Ornaments」を選ぶ"
      },
      "cursor": {
        "title": "カーソルと色",
        "text": "楽譜を1音ずつたどり、音符、符幹、符頭の色をコードやファイルから変えられます。",
        "link": "公開デモの「Cursor controls」にあるShowとNext"
      }
    }
  },
  "sponsor": {
    "kicker": "スポンサー向け",
    "h2": "スポンサーがOSMDを支え、さらに多くの機能を手にします。",
    "text": "OSMDが無料なのは、企業や開発者がスポンサーになっているからです。スポンサーは、以下の機能を備えたOSMD Extendedと、コードを書いている開発者によるサポートを受けられます。企業は企業ライセンスを選べます。請求は年に1回で、請求書を発行します。",
    "cta": "スポンサープランと企業ライセンス",
    "items": {
      "playback": {
        "title": "再生",
        "text": "再生、一時停止、テンポ、メトロノーム、ループ、パートごとに音量を調整できるミキサー。カーソルが音楽に合わせて進みます。上の再生を押して聴いてみてください。"
      },
      "export": {
        "title": "オーディオ書き出し",
        "text": "楽譜をWAVやMP3として保存できます。プレーヤーと同じ音色で、ブラウザ内で書き出します。"
      },
      "jianpu": {
        "title": "数字譜（簡譜）",
        "text": "中国やアジア各地の読者向けの数字譜を、OSMD Extendedの専用ビルドで提供します。"
      },
      "annotations": {
        "title": "注釈（早期アクセス）",
        "text": "楽譜上のコメントや記号をレイヤーにまとめ、ファイルとして保存・読み込みできます。レイアウトが変わっても、各注釈は元の拍に留まります。"
      },
      "native": {
        "title": "OSMD Native",
        "text": "React Native、iOS（Swift）、Android（Kotlin）のアプリでOSMDを使えます。"
      }
    }
  },
  "showcase": {
    "kicker": "OSMDで作られたもの",
    "h2": "OSMDを使って作られているもの。",
    "all": "すべてのプロジェクト",
    "noteBefore": "OSMDで何か作りましたか？",
    "noteLink": "プルリクエストで追加",
    "noteAfter": "してください。私たちが確認・テストし、公開前に改善の提案をお送りします。"
  },
  "wall": {
    "kicker": "スポンサー",
    "h2": "OSMDを支えるスポンサーの皆さん。",
    "label": "ロゴ掲載のスポンサー",
    "link": "すべてのスポンサー"
  },
  "custom": {
    "kicker": "受託開発",
    "h2": "OSMDにもっと機能が必要ですか？　OSMDは私たちが保守しています。",
    "text": "OSMDの限界がどこにあり、どう広げればよいかを私たちは知っています。企業からは、独自機能、組み込み、パフォーマンス改善、モバイルアプリ、再生機能、そして演奏を楽譜と照らし合わせる練習フィードバックの開発を依頼されています。",
    "cta": "プロジェクトについて相談する"
  },
  "community": {
    "kicker": "コミュニティ",
    "h2": "質問、回答、そしてこれから。",
    "discord": {
      "title": "Discord",
      "text": "チームや他の開発者に質問し、作ったものを共有し、新しいリリースをいち早く知ることができます。"
    },
    "github": {
      "title": "GitHub",
      "text": "表示がおかしい楽譜を報告したり、コードを読んだり、プルリクエストを送ったりできます。"
    },
    "contribute": {
      "title": "貢献する",
      "text": "プロジェクトを導入事例に追加したり、このサイトを翻訳したり、issueを解決したりできます。"
    },
    "updates": {
      "h3": "最新情報",
      "all": "すべての記事"
    }
  },
  "compare": {
    "kicker": "比較",
    "h2": "OSMD、VexFlow、Verovio、alphaTab、abcjs。",
    "link": "出典付きの詳しい比較",
    "text": "ブラウザで楽譜を描画するオープンソースのライブラリは5つあり、それぞれ目的が異なります。ここでは大きな違いだけを示します。詳しい比較では、各項目をそのプロジェクト自身のドキュメントにリンクしています。",
    "caption": "OSMDとVexFlow、Verovio、alphaTab、abcjsの比較（簡易版）",
    "rows": {
      "input": "MusicXMLの読み込み",
      "layout": "ファイルから楽譜全体を自動レイアウト",
      "playback": "カーソル付きの音声再生",
      "braille": "点字楽譜",
      "license": "ライセンス"
    }
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'ffa6ccd109fb';
