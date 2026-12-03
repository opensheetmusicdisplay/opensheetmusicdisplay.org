/** The Music Braille demo in 日本語 (original: src/i18n/en/demo-braille.ts). AI draft, native review pending. */
import type en from '../en/demo-braille';

export default {
  "title": "点字楽譜デモ",
  "seoTitle": "点字楽譜デモ：MusicXMLを点字に",
  "description": "どのMusicXMLファイルも点字楽譜に。上に墨字の楽譜、さらにすべての点字記号を説明する表も表示します。公開版OpenSheetMusicDisplayで無料です。",
  "heading": "点字楽譜デモ",
  "demoLabel": "点字楽譜デモ",
  "intro": [
    "どのMusicXMLファイルも、墨字の楽譜の下に点字楽譜として表示し、すべての点字記号を言葉で説明する表を付けます。公開版OSMDで無料です。"
  ],
  "notes": [
    "点字のオプションは、デモの設定の<em>点字楽譜</em>にあります：墨字の楽譜の表示・非表示、点字の歌詞、ファクシミリモード、鍵盤楽器の曲向けの小節並列、楽器名の略記付きのアンサンブル楽譜。",
    "自分のMusicXMLは<em>ファイルを開く…</em>で読み込めます。",
    "<a href=\"{guide}\">点字楽譜のユーザーガイド</a>（英語）では、各形式とその対象を説明しています。"
  ]
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '4f121988b3c3';
