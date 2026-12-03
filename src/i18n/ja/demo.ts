/** The frame of the demo pages in 日本語 (original: src/i18n/en/demo.ts). AI draft, native review pending. */
import type en from '../en/demo';
import { forms } from '../format.ts';

export default {
  "kicker": "デモ",
  "free": "無料",
  "openFullScreen": "全画面で開く",
  "getExtended": "OSMD Extendedを入手",
  "goodToKnow": "知っておくと便利なこと",
  "params": {
    "h2": "自分の楽譜へのリンク",
    "text": "このページのアドレスに付けたパラメーターは、デモに渡されます。ファイルのアドレスを<code>openUrl=</code>と<code>&amp;endUrl</code>の間に入れてください。そのファイルのサーバーが、このサイトからのリクエストを許可している必要があります（CORS）。",
    "all": forms({
      "other": "パラメーター一覧（{count}個）"
    }),
    "list": {
      "openUrl": "読み込むMusicXMLファイル：そのアドレスの後に&endUrl",
      "zoom": "0.1から5の間、1が100%",
      "darkMode": "ダークモードを有効にする（値は任意）",
      "compactMode": "1：コンパクトなレイアウト",
      "backendType": "svg（デフォルト）またはcanvas",
      "pageFormat": "A4_PやLetter_Lなどのページサイズ。デフォルトはEndless",
      "pageWidth": "pageHeightと組み合わせて：独自のページサイズ",
      "pageHeight": "pageWidthと組み合わせて：独自のページサイズ",
      "pageBackgroundColor": "#を付けない16進数の色",
      "singleHorizontalStaffline": "1：すべての小節を1行に",
      "horizontalScrolling": "1：横にスクロール",
      "measureRangeStart": "描画する最初の小節",
      "measureRangeEnd": "描画する最後の小節",
      "embedded": "埋め込みモード。4つのshow…Controlパラメーター用",
      "showControls": "0：操作部なし（埋め込み）",
      "showZoomControl": "0：ズームボタンなし（埋め込み）",
      "showPageFormatControl": "0：ページサイズのメニューなし（埋め込み）",
      "showExportPdfControl": "0：PDFボタンなし（埋め込み）",
      "showHeader": "0：タイトルバーなし",
      "showVersionHeader": "0：バージョンの行なし",
      "overflow": "hidden、auto、scroll、visibleのいずれか：ページのスクロールのしかた",
      "debugControls": "0：デバッグ用の操作部なし",
      "braille": "1：最初から点字楽譜を表示",
      "dynamics": "1：再生の強弱の設定を表示"
    }
  },
  "controls": {
    "sample": "サンプル",
    "openFile": "ファイルを開く…",
    "zoom": "ズーム",
    "zoomOut": "縮小",
    "zoomIn": "拡大",
    "staffNotation": "五線譜",
    "darkScore": "楽譜をダーク表示",
    "playback": "再生",
    "loading": "デモを読み込んでいます…",
    "noscript": "このデモにはJavaScriptが必要ですが、このブラウザでは無効になっています。有効にすれば、デモは専用のページでも動きます：",
    "cursor": {
      "summary": "カーソル",
      "show": "表示",
      "hide": "非表示",
      "previous": "前へ",
      "next": "次へ",
      "reset": "リセット",
      "follow": "カーソルを追う",
      "incremental": "段階的な描画（スクロールで読み込み）",
      "hint": "楽譜にフォーカスがあるとき、左右の矢印キーでカーソルを動かせます。"
    },
    "page": {
      "summary": "ページと書き出し",
      "size": "ページサイズ",
      "pdf": "PDFを作成",
      "wav": "WAVを書き出す",
      "mp3": "MP3を書き出す"
    },
    "pageSizes": {
      "endless": "エンドレス",
      "a3p": "A3（縦）",
      "a3l": "A3（横）",
      "a4p": "A4（縦）",
      "a4l": "A4（横）",
      "a5p": "A5（縦）",
      "a5l": "A5（横）",
      "letterP": "レター（縦）",
      "letterL": "レター（横）"
    },
    "transpose": {
      "summary": "移調",
      "semitones": "半音",
      "button": "移調",
      "interval": "音名の表記を保つ（音程で移調）"
    },
    "countIn": {
      "summary": "カウントイン",
      "before": "再生前のカウントイン",
      "metronome": "メトロノームの音量",
      "cursor": "カウントイン中に再生位置のカーソルを表示"
    },
    "dynamics": {
      "summary": "強弱（再生）",
      "play": "XMLの強弱を再生",
      "perNote": "音符ごとの強弱を優先",
      "normalize": "強弱を正規化",
      "perceptual": "知覚に合わせた強弱（dB）"
    },
    "loop": {
      "summary": "ループ再生",
      "measures": "小節",
      "from": "最初",
      "to": "最後",
      "times": "回数",
      "pause": "休止（秒）",
      "ramp": "テンポの段階的変化（BPM）",
      "start": "開始",
      "end": "終了",
      "step": "ステップ",
      "set": "ループを設定",
      "clear": "ループを解除",
      "countIn": "繰り返しのたびにカウントイン",
      "alternate": "繰り返しごとにXMLの強弱のオンとオフを切り替える"
    },
    "annotations": {
      "summary": "注釈（早期アクセス）",
      "start": "注釈モード",
      "stop": "注釈を終了"
    },
    "braille": {
      "summary": "点字楽譜",
      "show": "点字楽譜を表示（楽譜の下）",
      "printed": "墨字の楽譜を表示（点字の上）",
      "lyrics": "点字の歌詞",
      "facsimile": "ファクシミリモード",
      "barOverBar": "小節並列（鍵盤楽器）",
      "ensemble": "アンサンブル（楽器名の略記）"
    },
    "debug": {
      "summary": "デバッグ",
      "boxes": "バウンディングボックス",
      "rerender": "再描画",
      "clear": "クリア"
    },
    "boxes": {
      "none": "なし",
      "all": "すべて",
      "VexFlowMeasure": "小節",
      "VexFlowGraphicalNote": "描画された音符",
      "VexFlowVoiceEntry": "声部エントリー",
      "VexFlowStaffEntry": "譜表エントリー",
      "GraphicalLabel": "ラベル",
      "VexFlowStaffLine": "譜表の行",
      "SystemLine": "段の線",
      "StaffLineActivitySymbol": "アクティビティ記号",
      "VexFlowContinuousDynamicExpression": "強弱表現"
    }
  },
  "client": {
    "score": "楽譜：左右の矢印キーでカーソルを動かせます",
    "braille": "点字楽譜",
    "volume": "音量",
    "play": "再生",
    "pause": "一時停止",
    "mute": "ミュート（{name}）",
    "muteButton": "ミュート",
    "colour": "色",
    "layers": "レイヤー",
    "unfinished": "デモの読み込みが完了しませんでした。ページを再読み込みするか、全画面で開いてください。",
    "failed": "デモを読み込めませんでした。ページを再読み込みするか、全画面で開いてください。"
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '11b4536d6b76';
