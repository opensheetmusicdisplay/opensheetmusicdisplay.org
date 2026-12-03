/** The about page in 日本語 (original: src/i18n/en/about.ts). AI draft, native review pending. */
import type en from '../en/about';

export default {
  "title": "私たちについて",
  "seoTitle": "OSMDについて：チーム、歴史、ライセンス",
  "description": "OpenSheetMusicDisplayを作るのは、ウィーンのPhonicScoreです。2012年から楽譜ソフトウェアを、2016年からOSMDを開発しています。チーム、netideeの助成、ライセンス、連絡先。",
  "kicker": "私たちについて",
  "h1": "OSMDはウィーンで作っています。",
  "lead": "OpenSheetMusicDisplayを作っているのは、音楽ソフトウェアの小さな会社PhonicScore GmbHです。2012年に最初の楽譜リーダーを作り、2016年にOSMDを始めました。次に楽譜アプリを作る人が、MusicXMLのレンダラーを一から書かなくて済むようにするためです。",
  "toc": {
    "label": "このページの内容",
    "team": "チーム",
    "history": "歴史",
    "netidee": "netidee",
    "licenses": "ライセンス",
    "contact": "連絡先"
  },
  "team": {
    "h2": "作っている人たち",
    "text": "拠点はウィーンで、PhonicScoreのチームはオーストリア、インド、アメリカから働いています。皆さんがやり取りすることになりそうな4人を紹介します：",
    "people": {
      "simon": {
        "name": "Simon Schmid",
        "role": "リード開発者で、開発者サポートも担当しています。OSMDのコミットの大半は彼によるものです。"
      },
      "thomas": {
        "name": "Thomas Buchstätter",
        "role": "PhonicScoreのCEOです。OSMDのスポンサーシップや受託開発については、彼にご相談ください。"
      },
      "paul": {
        "name": "Paul Deny",
        "role": "OSMD Nativeを開発しています。React Native、iOS（Swift）、Android（KotlinとCompose）向けのライブラリで、スポンサーが受けられるものの一つです。"
      },
      "justin": {
        "name": "Justin Litten",
        "role": "近日公開予定の、OSMDのリスニング機能を担当しています。あなたの演奏を聴き取り、すでに手元にある楽譜と比べる機能です。"
      }
    },
    "github": "GitHubプロフィール",
    "contributors": "さらに、GitHubでコードを提供してくれたすべての人たち。これまでに{contributors}人です。",
    "contributorsLink": "すべてのコントリビューターを見る"
  },
  "history": {
    "h2": "歴史",
    "items": [
      { "year": "2012", "text": "PhonicScoreがウィーンで設立され、最初の楽譜リーダーを作ります。" },
      { "year": "2016", "text": "netideeの助成を受けて、GitHubでOpenSheetMusicDisplayを始めます。アーキテクチャを設計したのはMatthias Uiberackerです。音符の描画にはVexFlowを使い、OSMDは今もパッチを当てたVexFlow 1.2.93として同梱しています。" },
      { "year": "2019", "text": "netideeがOSMDのオーディオプレーヤーに助成します。音楽に合わせてカーソルが進む再生機能です。" },
      { "year": "2020", "text": "12月、OSMDがGitHub Sponsorsに参加します。スポンサーはオーディオプレーヤーに早期アクセスできるようになります。" },
      { "year": "2021", "text": "OSMD for WordPressがWordPress.orgで公開されます。コードを書かずに、WordPressのページに楽譜を載せられます。" },
      { "year": "2025", "text": "netideeがOSMD Brailleに助成します。目の見えない音楽家や見えにくい音楽家が、ブラウザで楽譜を読めるようにするためのプロジェクトです。" },
      { "year": "2026", "text": "7月、点字楽譜の出力が公開版OSMDに入ります。ライブラリのほかの部分と同じく、BSD-3ライセンスで無料です。" }
    ]
  },
  "netidee": {
    "h2": "netideeの助成",
    "text": "netideeは、オーストリア・インターネット財団の助成プログラムで、オーストリアのオープンなインターネットを強くするプロジェクトに助成しています。2016年にはOSMDの立ち上げを、2019年の公募ではオーディオプレーヤーを、2025年の公募ではOSMD Brailleを支援してくれました。最初の助成がなければ、OSMDは今よりずっと小さなプロジェクトだったはずです。",
    "post": "OSMD Brailleの助成についての記事（英語）",
    "audioPlayer": "netideeのオーディオプレーヤープロジェクト（ドイツ語）",
    "braille": "netideeのOSMD Brailleプロジェクト（ドイツ語）"
  },
  "licenses": {
    "h2": "ライセンス",
    "lead": "要点だけ言うと、OSMDは商用でもクローズドソースでも、どんな用途にも無料で使えます。スポンサー向けのビルドであるOSMD Extendedは、オープンソースではありません。詳細は以下のとおりです：",
    "osmd": {
      "h3": "OpenSheetMusicDisplay：BSD-3-Clause",
      "text": "著作権はPhonicScoreにあります。OSMDは、どんな製品でも使用、改変、配布できます。ソースコードには著作権表示とライセンス文を残し、バイナリを配布する場合はそのドキュメントにも記載してください。また、事前に私たちの許可を得ずに、私たちの名前を製品の宣伝に使わないでください。",
      "link": "ライセンスファイル"
    },
    "vexflow": {
      "h3": "VexFlow：MIT",
      "text": "OSMDは、パッチを当てたVexFlow 1.2.93で音符を描画します。VexFlowはMITライセンスで、私たちのパッチはOSMDのリポジトリにあります。",
      "link": "VexFlowのライセンス",
      "patches": "私たちのパッチ"
    },
    "extended": {
      "h3": "OSMD Extended：スポンサー向け",
      "text": "OSMD Extendedは、公開版OSMDに、オーディオプレーヤーなどPhonicScoreがスポンサー向けに加えた機能を足したものです。オープンソースではありません。スポンサーは、スポンサー向けリポジトリのライセンスファイルにある条件のもとで使用でき、そのソースコードを他者に渡すことはできません。OSMD Extendedを商用製品に組み込んでリリースする条件は、私たちとの取り決めによります。support@opensheetmusicdisplay.orgまでご連絡ください。公開版OSMDに由来する部分は、引き続きBSD-3ライセンスです。このサイトのライブ楽譜は、このビルドで動いています。",
      "link": "スポンサーが受けられるもの"
    },
    "sounds": {
      "h3": "楽器の音",
      "text": "ライブ楽譜のサンプル音源は、Benjamin Gleitzmanによるmidi-js-soundfontsのものです。ピアノとメトロノームはMusyng Kite（CC BY-SA 3.0）、打楽器はFrank WenによるFluidR3_GM（CC BY 3.0）です。",
      "link": "音源ファイルの出典とライセンス"
    },
    "fonts": {
      "h3": "フォント",
      "text": "見出しにPoppins、本文にInter、コードにAnonymous Proを使っています。いずれもSIL Open Font License 1.1のフォントで、このサイトから配信しています。",
      "link": "SIL Open Font License"
    },
    "sponsorAccess": "スポンサーとして、OSMD Extendedへのアクセス方法をお探しですか？　アクセスはGitHub経由です：",
    "sponsorAccessLink": "スポンサーシップの仕組み"
  },
  "contact": {
    "h2": "連絡先",
    "items": {
      "usage": { "label": "OSMDの使い方についての質問", "text": "DiscordかGitHub Discussionsで質問してください。次に同じ疑問を持った人も答えを見つけられます。" },
      "bug": { "label": "正しく表示されない楽譜", "text": "GitHubでissueを作成し、MusicXMLファイルを添付してください。" },
      "business": { "label": "スポンサーシップ、ライセンス、受託開発、取材", "text": "メールでご連絡いただくか、受託開発のフォームをお使いください。" }
    },
    "discord": "Discord",
    "discussions": "GitHub Discussions",
    "issues": "issueを作成する",
    "form": "受託開発のフォーム",
    "company": "PhonicScore GmbH、ウィーン。",
    "imprint": "会社の詳細は運営者情報に"
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'e1b4c65906e6';
