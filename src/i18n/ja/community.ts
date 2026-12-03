/** The community page in 日本語 (original: src/i18n/en/community.ts). AI draft, native review pending. */
import type en from '../en/community';

export default {
  "title": "コミュニティ",
  "seoTitle": "コミュニティ：Discord、GitHub、導入事例",
  "description": "OSMDで開発する人たちが集まる場所。質問はDiscordで、issueとプルリクエストはGitHubで。完成したプロジェクトは導入事例に載せられ、このサイトの翻訳にも参加できます。",
  "kicker": "コミュニティ",
  "h1": "OSMDで開発する人たちが集まる場所。",
  "lead": "質問、表示がおかしい楽譜、完成したプロジェクト、自分の言語ならもっとうまく言えるこのサイトの一文。それぞれの行き先を、ここで案内します。",
  "contributors": {
    "other": "GitHubでは{count}人がOSMDにコードを提供しています。"
  },
  "stars": {
    "other": "リポジトリのスター数は{count}です。"
  },
  "discord": {
    "h2": "Discordで質問する",
    "text": "答えにたどり着く一番の近道です。私たちから、あるいは先週同じ問題を解決した誰かから答えが返ってきます。MusicXMLの該当部分と、描画に使っているオプションを添えてください。スポンサーには専用のチャンネルがあります。",
    "cta": "Discordに参加する"
  },
  "github": {
    "h2": "GitHubで一緒に開発する",
    "lead": "ライブラリとそのissue、プルリクエストは、1つの公開リポジトリにまとまっています。",
    "issues": {
      "title": "表示がおかしい楽譜を報告する",
      "text": "MusicXMLファイルとスクリーンショットを添えて、issueを作成してください。どんな説明よりも、実際のファイルの方が多くのことを教えてくれます。",
      "cta": "issueを作成する"
    },
    "discussions": {
      "title": "オープンな場で質問する",
      "text": "GitHub Discussionsには、使い方の質問のための「Q&A」カテゴリと、作ったものを紹介する「Show and tell」カテゴリがあります。そこでの回答は検索できるので、次に同じ疑問を持った人の役にも立ちます。",
      "cta": "Discussionsへ"
    },
    "firstIssue": {
      "title": "何かを直す",
      "text": "「good first issue」ラベルの付いたissueは小さく、説明も丁寧なので、コードに入っていく入り口に向いています。大きなことを始める前には、Discordで相談してください。どこに手を入れればよいかをお伝えします。",
      "cta": "good first issueの一覧"
    }
  },
  "showcase": {
    "h2": "作ったものを紹介する",
    "text": "プロジェクトを導入事例に追加しましょう。プルリクエストに、Markdownファイル1つとスクリーンショットを入れるだけです。私たちがプロジェクトを試し、プルリクエストで返信します。",
    "cta": "追加の方法",
    "browse": "導入事例を見る"
  },
  "translate": {
    "h2": "このサイトを翻訳する",
    "text": "このサイトを、英語のほかに9つの言語に翻訳しています。翻訳はAIによる下書きから始まっていて、どの言語もネイティブスピーカーによる確認が必要です。そのなかにあなたの言語があれば、修正のプルリクエストが、その言語を話すすべての読者の助けになります。文字列はシンプルなTypeScriptファイルで、言語ごとにフォルダーがあり、短いガイドと用語集も用意しています。",
    "cta": "翻訳ガイドを読む"
  },
  "sponsor": {
    "h2": "OSMDのスポンサーになる",
    "text": "OSMDのおかげで会社の時間が節約できているなら、スポンサーシップがその保守を支えます。スポンサーは、オーディオプレーヤーを備えたビルド、OSMD Extendedを使えます。",
    "cta": "OSMDのスポンサーになる"
  },
  "newsletter": {
    "h2": "ニュースレター",
    "text": "OSMDの新しいリリースや、導入事例に新しいプロジェクトが加わったときに、メールでお知らせします。登録フォームは各ページのいちばん下にあります。",
    "cta": "登録フォームへ",
    "more": "新しいリリースは、次の方法でも知ることができます。",
    "watch": "GitHubで、リポジトリの「Watch」から「Custom」を選び、「Releases」にチェックを入れる。",
    "feed": "フィードリーダーで、リリースのフィードを購読する。",
    "discord": "お知らせを投稿しているDiscordで確認する。"
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '71b5b2c5c5d1';
