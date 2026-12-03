/** The sponsors demo in 简体中文 (original: src/i18n/en/demo-sponsors.ts). AI draft, native review pending. */
import type en from '../en/demo-sponsors';

export default {
  "title": "赞助者演示",
  "seoTitle": "OSMD Extended 演示：播放与导出",
  "description": "OSMD Extended，即 OpenSheetMusicDisplay 的赞助者版本，在线运行：MusicXML 的播放、速度、节拍器、混音器、循环、预备拍，以及 WAV 或 MP3 导出。",
  "heading": "赞助者演示",
  "demoLabel": "赞助者演示：带播放功能的 OSMD Extended",
  "intro": [
    "OSMD Extended，即我们的赞助者获得的版本，配上我们开发它时所用测试页面的控件。点击<em>播放</em>，再点击圆形的播放按钮，即可试听。",
    "播放、WAV 和 MP3 导出以及批注（抢先体验）属于 OSMD Extended；其余功能在公开版 OSMD 中免费提供。"
  ],
  "notes": [
    "<em>播放</em>会打开播放器：速度、节拍器以及每件乐器的音量。",
    "预备拍、循环、WAV 和 MP3 导出位于乐谱旁边的设置中（在手机上位于乐谱上方）。在地址中加上 <code>dynamics=1</code>，就会显示播放力度设置。",
    "用<em>打开文件…</em>加载你自己的 MusicXML，或者把文件拖放到演示上。"
  ]
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '5d05d749b24b';
