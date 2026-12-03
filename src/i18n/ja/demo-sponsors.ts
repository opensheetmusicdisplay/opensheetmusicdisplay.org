/** The sponsors demo in 日本語 (original: src/i18n/en/demo-sponsors.ts). AI draft, native review pending. */
import type en from '../en/demo-sponsors';

export default {
  "title": "スポンサー向けデモ",
  "seoTitle": "OSMD Extendedデモ：再生と書き出し",
  "description": "OpenSheetMusicDisplayのスポンサー向けビルドOSMD Extendedのライブデモ：MusicXMLの再生、テンポ、メトロノーム、ミキサー、ループ、カウントイン、WAVやMP3の書き出し。",
  "heading": "スポンサー向けデモ",
  "demoLabel": "スポンサー向けデモ：再生付きのOSMD Extended",
  "intro": [
    "スポンサー向けのビルドであるOSMD Extendedを、私たちが開発に使っているテストページの操作部とともにお見せします。<em>再生</em>を押してから、丸い再生ボタンを押すと音が聴けます。",
    "再生、WAVとMP3の書き出し、注釈（早期アクセス）はOSMD Extendedの機能です。それ以外は公開版OSMDで無料で使えます。"
  ],
  "notes": [
    "<em>再生</em>を押すとプレーヤーが開きます：テンポ、メトロノーム、楽器ごとの音量。",
    "カウントイン、ループ、WAVとMP3の書き出しは、楽譜の横（スマートフォンでは楽譜の上）の設定にあります。再生の強弱の設定は、アドレスに<code>dynamics=1</code>を付けると表示されます。",
    "自分のMusicXMLは<em>ファイルを開く…</em>で読み込むか、デモにファイルをドロップしてください。"
  ]
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '5d05d749b24b';
