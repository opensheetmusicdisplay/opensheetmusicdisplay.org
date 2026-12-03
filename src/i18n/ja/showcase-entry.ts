/** The frame of a showcase entry's page in 日本語 (original: src/i18n/en/showcase-entry.ts). AI draft, native review pending. */
import type en from '../en/showcase-entry';

export default {
  "title": "{name}：OSMDで作られたもの",
  "facts": {
    "maker": "制作",
    "country": "国",
    "platforms": "対応環境",
    "uses": "OSMDの用途",
    "source": "ソースコード",
    "added": "掲載開始"
  },
  "source": {
    "open": "オープンソース",
    "public": "公開、ライセンスなし",
    "closed": "クローズドソース"
  },
  "platforms": {
    "web": "Web",
    "ios": "iOS",
    "android": "Android",
    "desktop": "デスクトップ",
    "node": "Node.js"
  },
  "uses": {
    "rendering": "描画",
    "cursor": "カーソル",
    "coloring": "色付け",
    "transposition": "移調",
    "braille": "点字楽譜",
    "headless": "ヘッドレス",
    "playback": "再生",
    "jianpu": "数字譜",
    "native": "OSMD Native",
    "annotations": "注釈"
  },
  "visit": "{name}のサイトへ",
  "outdated": "あなたのプロジェクトで、古くなっている情報がありますか？　{pr}か、{email}までご連絡ください。",
  "pr": "プルリクエストを送る"
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'b4d512740b14';
