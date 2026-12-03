/** The sponsor page in 日本語 (original: src/i18n/en/sponsor.ts). AI draft, native review pending. */
import type en from '../en/sponsor';

export default {
  "seoTitle": "スポンサーになってOSMD Extendedを入手",
  "description": "スポンサーはOSMDの開発を支え、OSMD Extended（再生、オーディオ書き出し、数字譜、注釈、OSMD Native）を使えます。企業向けには、請求書を発行する年間ライセンスがあります。",
  "hero": {
    "kicker": "OSMDのスポンサーになる",
    "h1": "OSMDを無料のまま支えて、無料版にない機能も手に入れる。",
    "sponsors": {
      "other": "OSMDが無料なのは、いまGitHubで企業や開発者による{count}件のスポンサーシップに支えられているからです。"
    },
    "lead": "どのスポンサーシップも開発を支えています。月額{price_enthusiast}からは、このページの楽譜を再生しているビルド、OSMD Extendedも使えます。",
    "ctaSponsor": "GitHubでスポンサーになる",
    "ctaLicense": "企業向けライセンス",
    "caption": "ムツィオ・クレメンティ、ソナチネ ハ長調 作品36-1。再生を押すと、OSMD Extendedの音を聴けます。"
  },
  "features": {
    "kicker": "OSMD Extended",
    "h2": "スポンサーが受けられるもの",
    "intro": "OSMD Extendedは、公開版OSMDに以下の機能を加えたものです。GitHubのスポンサー向けリポジトリから入手でき、公開版OSMD向けに書いたコードはそのまま動きます。",
    "items": [
      {
        "title": "再生",
        "text": "上の楽譜はこの機能で再生しています。再生、一時停止、テンポ、メトロノームに対応し、カーソルが音楽に合わせて進みます。音源は、再生を押したときに初めて読み込まれます。",
        "note": "上で試せます"
      },
      {
        "title": "オーディオ書き出し（WAV、MP3）",
        "text": "楽譜の再生音を、プレーヤーと同じ楽器の音で、ブラウザ内でWAVまたはMP3ファイルに書き出します。MP3エンコーダーは、書き出すときにだけ読み込まれます。",
        "note": ""
      },
      {
        "title": "数字譜（簡譜）",
        "text": "同じMusicXMLファイルから数字譜を表示し、再生もできます。スポンサー向けリポジトリの専用ブランチにあります。",
        "note": ""
      },
      {
        "title": "注釈",
        "text": "楽譜の上に重ねるコメントや記号です。レイヤーごとにXMLファイルとして保存・読み込みができ、追加や編集のためのメニューもあります。",
        "note": "早期アクセス"
      },
      {
        "title": "OSMD Native",
        "text": "ネイティブアプリでOSMDを使うためのライブラリです。React Native、iOS（Swift）、Android（KotlinとCompose）に対応しています。",
        "note": ""
      }
    ],
    "free": "ペダル記号、波線、音程による移調、点字楽譜（上の楽譜の「点字」ボタン）は、公開版OSMDで誰でも無料で使えます。"
  },
  "tiers": {
    "h2": "プラン",
    "note": "GitHub Sponsorsでの月額料金（米ドル）です。各プランには、それより下のプランの内容がすべて含まれます。{date}時点のGitHubの情報です。",
    "perMonth": "/月",
    "cta": "GitHubでプランを選ぶ",
    "signupBefore": "すでにスポンサーですか？",
    "signupLink": "こちらから登録",
    "signupAfter": "してください。リポジトリとDiscordのスポンサーチャンネルに追加します。",
    "enthusiast": {
      "name": "Music Enthusiast",
      "forWhom": "個人の開発者",
      "perks": [
        "OSMD Extended：再生、オーディオ書き出し（WAV、MP3）、数字譜、注釈（早期アクセス）、OSMD Native（React Native、iOS、Android）",
        "issueを報告できる、GitHubのスポンサー向けリポジトリ",
        "Discordのスポンサーチャンネル",
        "ご希望があれば、このサイトにお名前を掲載",
        "OSMDのTシャツ、ステッカー、ウィーンからのポストカード"
      ]
    },
    "generous": {
      "name": "Generous Enthusiast",
      "forWhom": "もっと支援したい開発者",
      "perks": ["ご希望があれば、手厚い支援者としてこのサイトにお名前を掲載"]
    },
    "developer": {
      "name": "Music Developer",
      "forWhom": "OSMDで製品を開発する小規模チーム",
      "perks": ["Discordの開発者チャット", "このサイトにリンク付きでロゴを掲載"]
    },
    "business": {
      "name": "Business / Agency",
      "forWhom": "開発者から直接サポートを受けたい企業や制作会社",
      "perks": [
        "開発者によるビデオ通話でのサポート（月1.5時間）",
        "Discordの専用プライベートサポートチャンネル",
        "報告したバグの修正を優先",
        "このサイトにリンク付きの大きなロゴを掲載"
      ]
    },
    "maestro": {
      "name": "Maestro",
      "forWhom": "OSMDを基盤に開発する企業",
      "perks": ["ビデオ通話でのサポート（月3時間、使わなかった時間は翌月に繰り越されません）", "OSMDのロードマップの閲覧と、優先順位への発言権"]
    },
    "fund": {
      "name": "Developer Fund",
      "forWhom": "OSMDにも自社と一緒に成長してほしい企業",
      "perks": ["プロジェクトに必要なことのために割り当てる開発時間", "開発者による定期的な1対1のサポート"]
    }
  },
  "license": {
    "kicker": "企業向け",
    "h2": "OSMD\u00a0Extendedライセンス",
    "text": "企業はOSMD Extendedをライセンスとして購入できます。請求は年に1回で、請求書を発行します。内容は、スポンサープランに含まれるOSMD Extendedと同じです。",
    "button": "購入ページは近日公開",
    "until": "購入ページの公開までは、ご依頼があれば請求書をお送りします。連絡先："
  },
  "wall": {
    "h2": "OSMDのスポンサー",
    "count": {
      "other": "現在、GitHubでのスポンサー数は{count}です。"
    },
    "text": "Music Developerプラン以上のスポンサーはリンク付きのロゴを、Business / Agencyプラン以上は大きなロゴを、このページに掲載しています。",
    "label": "ロゴを掲載しているスポンサー",
    "empty": "Music Developerプラン（月額{price_developer}）以上のスポンサーは、ここにリンク付きのロゴが掲載されます。",
    "asOf": "{date}時点のGitHub Sponsorsの情報です。"
  },
  "names": {
    "h3": "公開スポンサー",
    "intro": "GitHubで公開設定にしているOSMDのスポンサー全員を、プランを問わず掲載しています。名前からGitHubのプロフィールに移動できます。"
  },
  "custom": {
    "h2": "プラン以上のものが必要ですか？",
    "text": "OSMDにまだない機能や、期日までに必要な組み込みがあれば、プロジェクトとして私たちが開発します。作業範囲を確定し、見積もりは書面でお出しします。",
    "cta": "受託開発"
  },
  "faq": {
    "h2": "企業からよくある質問",
    "items": [
      {
        "q": "スポンサーは何を受けられますか？",
        "a": "月額{price_enthusiast}から、GitHubのスポンサー向けリポジトリにあるOSMD Extendedと、Discordのスポンサーチャンネルを利用できます。上位のプランでは、開発者チャット、ビデオ通話でのサポート時間、報告したバグの優先対応、このページへのロゴ掲載が加わります。",
        "link": "",
        "linkText": ""
      },
      {
        "q": "OSMD Extendedを自社の製品に組み込んでリリースしてもよいですか？",
        "a": "スポンサーシップでは、スポンサー向けリポジトリとそのビルドにアクセスできます。OSMD Extendedを商用製品に組み込んでリリースする条件は、私たちとの取り決めによります。{email}までご連絡ください。",
        "link": "",
        "linkText": ""
      },
      {
        "q": "請求書払いはできますか？",
        "a": "GitHub Sponsorsでは、GitHubが請求し、領収書を送ります。請求書が必要な場合は、企業向けライセンスをお選びください。購入ページが開くまでは、{email}までご連絡いただければ請求書をお送りします。",
        "link": "",
        "linkText": ""
      },
      {
        "q": "解約するには？",
        "a": "スポンサーシップは、GitHubのスポンサーシップ設定からいつでも解約できます。企業向けライセンスの場合は、{email}までご連絡ください。",
        "link": "",
        "linkText": ""
      },
      {
        "q": "スポンサーシップやライセンスが終了すると、どうなりますか？",
        "a": "スポンサーシップやライセンスが終了すると、アクセスも終了します。対象は、スポンサー向けリポジトリとその更新、Discordのスポンサーチャンネルです。GitHubで解約したスポンサーシップは、次回の請求日まで有効で、その時点で終了します。",
        "link": "https://docs.github.com/ja/billing/how-tos/pay-third-parties/cancel-sponsorship",
        "linkText": "GitHubドキュメント：スポンサーシップのキャンセル"
      },
      {
        "q": "スポンサーはどこでバグを報告しますか？",
        "a": "最初のプランから、GitHubのスポンサー向けリポジトリにissueとして報告できます。回答もそこで行います。公開版OSMDのバグは、公開のissueトラッカーへお願いします。",
        "link": "https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues",
        "linkText": "公開版OSMDのissue"
      },
      {
        "q": "スポンサーになった後、どうすればアクセスできますか？",
        "a": "短い登録フォームに、GitHubのユーザー名、Discordのユーザー名、メールアドレスを入力してください。リポジトリとスポンサーチャンネルに追加します。",
        "link": "/github-sponsor-sign-up/",
        "linkText": "スポンサー登録"
      }
    ]
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '8731b5c35cf2';
