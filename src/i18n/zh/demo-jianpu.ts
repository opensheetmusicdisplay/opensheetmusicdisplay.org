/** The Jianpu demo in 简体中文 (original: src/i18n/en/demo-jianpu.ts). AI draft, native review pending. */
import type en from '../en/demo-jianpu';

export default {
  "title": "简谱演示",
  "seoTitle": "简谱演示：数字记谱法",
  "description": "由 OSMD Extended（OpenSheetMusicDisplay 的赞助者版本）从 MusicXML 绘制的简谱，即数字记谱法，可播放，并可切换回五线谱。",
  "heading": "简谱演示",
  "demoLabel": "简谱演示：带简谱和播放功能的 OSMD Extended",
  "intro": [
    "简谱，即数字记谱法，由与五线谱相同的 MusicXML 绘制。演示中的<em>五线谱</em>开关可以在两者之间切换。点击<em>播放</em>，再点击圆形的播放按钮，即可试听。",
    "简谱和播放属于 OSMD Extended，即我们的赞助者获得的版本。"
  ],
  "notes": [
    "名为 <code>test_jianpu_…</code> 的示例是我们的简谱测试文件。",
    "<em>播放</em>会打开播放器：速度、节拍器以及每件乐器的音量。",
    "其他一切都与<a href=\"{sponsorsDemo}\">赞助者演示</a>相同：预备拍、循环、WAV 和 MP3 导出、PDF、盲文乐谱。"
  ]
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '82d1690bf86d';
