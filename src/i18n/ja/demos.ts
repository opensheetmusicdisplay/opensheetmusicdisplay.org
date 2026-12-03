/** The demos overview in 日本語 (original: src/i18n/en/demos.ts). AI draft, native review pending. */
import type en from '../en/demos';

export default {
  "title": "デモ",
  "seoTitle": "デモ：MusicXMLを描画、再生、点字に",
  "description": "OpenSheetMusicDisplayのライブデモ：公開版のライブラリ、再生とオーディオ書き出し付きのOSMD Extended、数字譜（簡譜）、点字楽譜。",
  "kicker": "デモ",
  "h1": "インストールする前に試せます。",
  "lead": "どのデモも、あなたのブラウザで実際のMusicXMLを使ってOSMDを動かします。コードを書かずに自分のファイルを開きたいですか？　それには{tools}があります。",
  "caption": "ムツィオ・クレメンティ、ソナチネ ハ長調 作品36-1。",
  "listH2": "4つのデモ",
  "listLead": "<strong>無料</strong>は公開版OSMDです。<strong>OSMD Extended</strong>はスポンサー向けのビルドです：{sponsor}。",
  "sponsorLink": "入手方法",
  "free": "無料",
  "githubPages": "（GitHub Pages）",
  "extendedLabel": "OSMD Extended：",
  "freeLabel": "無料：",
  "demos": {
    "public": {
      "title": "公開デモ",
      "text": "npmにあるままの公開版OSMDです。",
      "free": "サンプルや自分のファイル、拡大・縮小、ページサイズ、ダークモード、カーソル、移調（音程による移調も）、PDF書き出し、点字楽譜、デバッグ用のボックス。"
    },
    "sponsors": {
      "title": "スポンサー向けデモ",
      "text": "公開デモに加えて、OSMD Extendedが追加するすべての機能。このデモは音が聴けます。",
      "extended": "テンポ、メトロノーム、ミキサー、カウントイン、ループ、強弱付きの再生。WAVとMP3の書き出し。注釈（早期アクセス）。",
      "free": "公開デモのすべて。"
    },
    "jianpu": {
      "title": "数字譜デモ",
      "text": "数字譜（簡譜）と五線譜を切り替えられるスポンサー向けデモです。",
      "extended": "数字譜、再生付き。"
    },
    "braille": {
      "title": "点字楽譜デモ",
      "text": "どのMusicXMLファイルも点字楽譜にし、すべての点字記号を説明する表を付けます。",
      "free": "歌詞付き、ファクシミリ、小節並列（bar-over-bar）、アンサンブルの各形式の点字楽譜。"
    }
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'be5805fc05b9';
