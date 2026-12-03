/** The Jianpu demo in 日本語 (original: src/i18n/en/demo-jianpu.ts). AI draft, native review pending. */
import type en from '../en/demo-jianpu';

export default {
  "title": "数字譜デモ",
  "seoTitle": "数字譜（簡譜）のデモ",
  "description": "OpenSheetMusicDisplayのスポンサー向けビルドOSMD Extendedが、MusicXMLから描画する数字譜（簡譜）。再生付きで、五線譜にも切り替えられます。",
  "heading": "数字譜デモ",
  "demoLabel": "数字譜デモ：数字譜と再生付きのOSMD Extended",
  "intro": [
    "数字譜（簡譜）を、五線譜と同じMusicXMLから描画します。デモの<em>五線譜</em>で、一方からもう一方に切り替わります。<em>再生</em>を押してから、丸い再生ボタンを押すと音が聴けます。",
    "数字譜と再生は、スポンサー向けのビルドであるOSMD Extendedの機能です。"
  ],
  "notes": [
    "<code>test_jianpu_…</code>という名前のサンプルは、私たちの数字譜のテスト用ファイルです。",
    "<em>再生</em>を押すとプレーヤーが開きます：テンポ、メトロノーム、楽器ごとの音量。",
    "それ以外は<a href=\"{sponsorsDemo}\">スポンサー向けデモ</a>と同じです：カウントイン、ループ、WAVとMP3の書き出し、PDF、点字楽譜。"
  ]
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '82d1690bf86d';
