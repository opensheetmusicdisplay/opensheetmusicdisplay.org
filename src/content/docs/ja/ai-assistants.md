---
title: OSMDとコーディングアシスタント
navTitle: コーディングアシスタント
seoTitle: "Claude Code、Cursor、CopilotでOSMD"
description: Claude Code、Cursor、Copilotなどのコーディングアシスタントに、OSMD 3.0のコードの書き方を伝える、プロジェクトのAGENTS.md用のスニペット。llms.txtとContext7も。
sourceHash: fca77be1bb31
---

# OSMDとコーディングアシスタント

コーディングアシスタントは、学習時に読んだものをもとにOSMDのコードを書きます。その多くはOSMD 1.xと2.x向けに書かれたもので、3.0は新しいバージョンです。そのため、3.0には`destroy()`があるのに`dispose()`を呼んだり、計算機なしでは何も起きない移調を設定したり、公開版OSMDにはない再生APIを使おうとしたりします。リポジトリに数キロバイトのファイルを置くだけで、その大半は防げます。

## AGENTS.md用のスニペット

[agents-snippet.md](/agents-snippet.md)には、プロジェクトの`AGENTS.md`（または`CLAUDE.md`、エディターのルールファイル）向けのメモが約6 KB入っています。読み込みと描画、`destroy()`を使うコンポーネントのパターン、これらのガイドと[FAQ](/docs/faq/)にある落とし穴、ドキュメントの場所、何が無料で何がそうでないか。プロジェクトのフォルダーで`curl -sL https://opensheetmusicdisplay.org/agents-snippet.md >> AGENTS.md`を実行して追記するか、ファイルを開いて必要な部分をコピーしてください。

その中のコードブロックはすべて、私たちのCIが公開済みのパッケージに対して実行しているサンプルのファイルで、これらのガイドに載っているものと同じです。スニペットはそこから生成されるので、OSMDのリリース後にはもう一度取得してください。

なぜリポジトリのファイルなのか。アシスタントはファイルを毎回読みますが、ツールやスキルはアシスタントが思いついたときにしか呼ばれません。新しいNext.jsのAPIでエージェントを試した[Vercelの評価](https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals)では、`AGENTS.md`に置いた8 KBのドキュメント索引はすべてのタスクに合格し、スキルの合格率は53%で、ドキュメントがまったくない場合と同じでした。

## 生成されたコードが動かないとき

まずこれらを確認してください。どれもスニペットに入っています。

- `load()`が解決する前に`render()`を呼んでいる。`load()`は非同期です。
- `osmd.zoom`と小文字で書いている。または、新しい`Zoom`を設定した後に`render()`を呼んでいない。
- `osmd.TransposeCalculator`なしで`osmd.Sheet.Transpose`を設定している。何も起きません。
- コンポーネントが`destroy()`を呼んでいない。古いインスタンスが、読み込んだ楽譜とリサイズ監視を持ち続けます。
- Node.jsで、パッケージから名前付きimportをしている。CommonJSのビルドです。[Node.jsでの描画](/docs/node/)を参照してください。

## llms.txtとContext7

[llms.txt](/llms.txt)は、このサイトのすべてのページを説明付きで一覧にしたもので、それを探すアシスタントのためのファイルです。お使いのアシスタントに[Context7](https://context7.com/)のMCPサーバーがあれば、OSMDは`/opensheetmusicdisplay/opensheetmusicdisplay`として登録されていて、リポジトリの`develop`ブランチから読み込まれます。

## 無料版とOSMD Extended

スニペットの内容はすべて公開版OSMDで動き、BSD-3ライセンスで無料です。オーディオプレーヤー、オーディオ書き出し、数字譜、OSMD Nativeは、[スポンサー向けビルド](/sponsor/)であるOSMD Extendedの機能で、スニペットもアシスタントにそう伝えます。
