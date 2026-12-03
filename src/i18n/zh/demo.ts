/** The frame of the demo pages in 简体中文 (original: src/i18n/en/demo.ts). AI draft, native review pending. */
import type en from '../en/demo';
import { forms } from '../format.ts';

export default {
  "kicker": "演示",
  "free": "免费",
  "openFullScreen": "全屏打开",
  "getExtended": "获取 OSMD Extended",
  "goodToKnow": "须知",
  "params": {
    "h2": "链接到你自己的乐谱",
    "text": "本页地址中的参数会传给演示。把文件的地址放在 <code>openUrl=</code> 和 <code>&amp;endUrl</code> 之间；文件所在的服务器必须允许来自本网站的请求（CORS）。",
    "all": forms({
      "other": "全部 {count} 个参数"
    }),
    "list": {
      "openUrl": "要加载的 MusicXML 文件：先写它的地址，再写 &endUrl",
      "zoom": "0.1 到 5 之间，1 即 100%",
      "darkMode": "开启深色模式（任意值）",
      "compactMode": "1：紧凑布局",
      "backendType": "svg（默认）或 canvas",
      "pageFormat": "页面尺寸，例如 A4_P 或 Letter_L；默认为 Endless",
      "pageWidth": "与 pageHeight 一起：自定义页面尺寸",
      "pageHeight": "与 pageWidth 一起：自定义页面尺寸",
      "pageBackgroundColor": "不带 # 的十六进制颜色",
      "singleHorizontalStaffline": "1：所有小节排在一行",
      "horizontalScrolling": "1：横向滚动",
      "measureRangeStart": "要绘制的第一个小节",
      "measureRangeEnd": "要绘制的最后一个小节",
      "embedded": "嵌入模式，配合四个 show…Control 参数使用",
      "showControls": "0：不显示控件（嵌入模式）",
      "showZoomControl": "0：不显示缩放按钮（嵌入模式）",
      "showPageFormatControl": "0：不显示页面尺寸菜单（嵌入模式）",
      "showExportPdfControl": "0：不显示 PDF 按钮（嵌入模式）",
      "showHeader": "0：不显示标题栏",
      "showVersionHeader": "0：不显示版本行",
      "overflow": "hidden、auto、scroll 或 visible：页面如何滚动",
      "debugControls": "0：不显示调试控件",
      "braille": "1：一开始就显示盲文乐谱",
      "dynamics": "1：显示播放力度设置"
    }
  },
  "controls": {
    "sample": "示例",
    "openFile": "打开文件…",
    "zoom": "缩放",
    "zoomOut": "缩小",
    "zoomIn": "放大",
    "staffNotation": "五线谱",
    "darkScore": "深色乐谱",
    "playback": "播放",
    "loading": "正在加载演示…",
    "noscript": "本演示需要 JavaScript，而此浏览器中它已关闭。开启后，演示也可以在它自己的页面上运行：",
    "cursor": {
      "summary": "光标",
      "show": "显示",
      "hide": "隐藏",
      "previous": "上一个",
      "next": "下一个",
      "reset": "重置",
      "follow": "跟随光标",
      "incremental": "增量渲染（滚动时加载）",
      "hint": "乐谱获得焦点时，用左右方向键移动光标。"
    },
    "page": {
      "summary": "页面与导出",
      "size": "页面尺寸",
      "pdf": "生成 PDF",
      "wav": "导出 WAV",
      "mp3": "导出 MP3"
    },
    "pageSizes": {
      "endless": "无限长",
      "a3p": "A3 纵向",
      "a3l": "A3 横向",
      "a4p": "A4 纵向",
      "a4l": "A4 横向",
      "a5p": "A5 纵向",
      "a5l": "A5 横向",
      "letterP": "Letter 纵向",
      "letterL": "Letter 横向"
    },
    "transpose": {
      "summary": "移调",
      "semitones": "半音数",
      "button": "移调",
      "interval": "保留音符拼写（按音程移调）"
    },
    "countIn": {
      "summary": "预备拍",
      "before": "播放前加预备拍",
      "metronome": "节拍器音量",
      "cursor": "预备拍期间显示播放位置光标"
    },
    "dynamics": {
      "summary": "力度（播放）",
      "play": "播放 XML 中的力度",
      "perNote": "优先使用逐音符力度",
      "normalize": "力度归一化",
      "perceptual": "感知力度（dB）"
    },
    "loop": {
      "summary": "循环播放",
      "measures": "小节",
      "from": "从",
      "to": "到",
      "times": "次数",
      "pause": "暂停（秒）",
      "ramp": "速度递增（BPM）",
      "start": "开始",
      "end": "结束",
      "step": "步长",
      "set": "设置循环",
      "clear": "清除循环",
      "countIn": "每次重复前加预备拍",
      "alternate": "每次重复时交替开启和关闭 XML 力度"
    },
    "annotations": {
      "summary": "批注（抢先体验）",
      "start": "批注模式",
      "stop": "停止批注"
    },
    "braille": {
      "summary": "盲文乐谱",
      "show": "显示盲文乐谱（在乐谱下方）",
      "printed": "显示印刷乐谱（在盲文上方）",
      "lyrics": "盲文歌词",
      "facsimile": "仿真模式（facsimile）",
      "barOverBar": "小节对齐（bar-over-bar，键盘乐器）",
      "ensemble": "合奏（乐器缩写）"
    },
    "debug": {
      "summary": "调试",
      "boxes": "边界框",
      "rerender": "重新渲染",
      "clear": "清除"
    },
    "boxes": {
      "none": "无",
      "all": "全部",
      "VexFlowMeasure": "小节",
      "VexFlowGraphicalNote": "图形音符",
      "VexFlowVoiceEntry": "声部条目",
      "VexFlowStaffEntry": "谱表条目",
      "GraphicalLabel": "标签",
      "VexFlowStaffLine": "谱表行",
      "SystemLine": "系统小节线",
      "StaffLineActivitySymbol": "活动符号",
      "VexFlowContinuousDynamicExpression": "力度记号"
    }
  },
  "client": {
    "score": "乐谱：用左右方向键移动光标",
    "braille": "盲文乐谱",
    "volume": "音量",
    "play": "播放",
    "pause": "暂停",
    "mute": "静音 {name}",
    "muteButton": "静音",
    "colour": "颜色",
    "layers": "图层",
    "unfinished": "演示没有加载完成。请重新加载页面，或全屏打开。",
    "failed": "无法加载演示。请重新加载页面，或全屏打开。"
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '11b4536d6b76';
