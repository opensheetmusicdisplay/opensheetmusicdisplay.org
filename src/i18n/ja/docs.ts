/** The frame of the guides in 日本語 (original: src/i18n/en/docs.ts). AI draft, native review pending. */
import type en from '../en/docs';

export default {
  "groups": {
    "start": "はじめに",
    "frameworks": "フレームワーク",
    "guides": "ガイド"
  },
  "allGuides": "すべてのガイド",
  "navLabel": "ガイド",
  "more": "その他",
  "faq": "開発者からのよくある質問",
  "api": "APIリファレンス",
  "kicker": "ドキュメント · OSMD 3.0",
  "before3": "OSMD 3.0向けに書いていますが、3.0はまだnpmで公開されていません。「OSMD 3.0」と記したコードには新しいリリースが必要です。それ以外は{tested}でも動きます。",
  "next": "次へ："
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'cc7954da9d05';
