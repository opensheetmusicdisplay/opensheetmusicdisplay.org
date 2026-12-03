/** The showcase index in 日本語 (original: src/i18n/en/showcase.ts). AI draft, native review pending. */
import type en from '../en/showcase';

export default {
  "title": "OSMDで作られたもの",
  "seoTitle": "OSMDで作られたアプリとサイト",
  "description": "OpenSheetMusicDisplay（OSMD）でMusicXMLの楽譜を表示している音楽学習アプリ、練習ツールなどのプロジェクト。あなたのプロジェクトも、プルリクエストで追加できます。",
  "kicker": "導入事例",
  "h1": "OSMDで作られたもの。",
  "lead": "OSMDで楽譜を表示しているアプリやサイトです。それぞれに専用のページがあり、何をするものか、OSMDのどの部分を使っているかを紹介しています。OSMDのスポンサーになっているプロジェクトにはバッジが付き、各カテゴリの先頭に表示されます。",
  "categories": {
    "learning": "学習",
    "practice": "練習",
    "publishing": "出版",
    "composition": "作曲",
    "research": "研究",
    "accessibility": "アクセシビリティ",
    "tools": "ツール"
  },
  "add": {
    "h2": "プルリクエストで追加しましょう。",
    "text": "このサイトのリポジトリに、Markdownファイル1つとスクリーンショットを追加するだけです。ビルドが各項目をチェックし、私たちがプロジェクトを試してプルリクエストで返信します。試してみて気づいたアドバイスを添えることもよくあります。",
    "steps": [
      "サイトのリポジトリのshowcaseフォルダーにある、テンプレートファイルをコピーします。",
      "内容を記入し、OSMDの楽譜が見えるスクリーンショットを追加します。",
      "プルリクエストを作成します。GitHubアカウントがない場合はご連絡ください。代わりに作成します。"
    ],
    "cta": "追加の方法",
    "repo": "サイトのリポジトリ"
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'fe711d334306';
