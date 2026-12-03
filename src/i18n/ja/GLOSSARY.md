# Japanese glossary (additions to src/i18n/README.md)

Terms chosen where the README's glossary is silent. One line each: English, chosen, rejected, why.
Wave 1's choices (プラン, スポンサー向けリポジトリ, 公開版OSMD, スポンサーシップ, 早期アクセス, 組み込み,
練習フィードバック, 営業日, 領収書) are in the wave 1 check sheet and are kept.

- patched VexFlow 1.2.93: パッチを当てたVexFlow 1.2.93 (rejected: 改変版VexFlow, which reads as a different product)
- the sponsors' build: スポンサー向けビルド (rejected: スポンサー版, which sounds like a separate edition)
- render (OSMD drawing a score): 描画する (rejected: レンダリングする in prose; kept レンダラー for "renderer" as a noun)
- lay out (again): レイアウトする / レイアウトし直す (rejected: 組版, which is print typesetting)
- line / system / page break: 行 / 段 / ページの区切り (rejected: 改行 alone, which is a text line break)
- staff: 譜表; staff notation: 五線譜 (rejected: 五線 alone)
- measure: 小節
- cursor: カーソル
- playback: 再生; audio player: オーディオプレーヤー (rejected: 音声プレーヤー)
- audio export: オーディオ書き出し; export (verb): 書き出す (rejected: エクスポート in prose; matches home.ts)
- live score (the score on the site): ライブ楽譜 (rejected: ライブスコア, which reads as a sports score)
- printed score (beside braille): 墨字の楽譜 (rejected: 印刷された楽譜; 墨字 is the term braille readers use)
- bar-over-bar (braille format): 小節並列 (rejected: バーオーバーバー; English kept in brackets on the demos page)
- facsimile mode: ファクシミリモード
- count-in: カウントイン (rejected: 予備拍)
- dynamics (playback): 強弱 (rejected: ダイナミクス)
- annotations: 注釈 (matches home.ts)
- Jianpu: 数字譜 in labels and running text, 数字譜（簡譜） where a page first names it (README glossary)
- transpose calculator: 移調の計算機 (rejected: 移調カルキュレーター)
- engraving rules (EngravingRules): 浄書ルール
- resize observer: リサイズ監視 (the API name ResizeObserver stays where the English names it)
- reject (a promise): rejectされる (rejected: 拒否される; developers keep the API word)
- throw: 例外を投げる
- headless: ヘッドレス
- bundler: バンドラー
- component / instance / effect / cleanup: コンポーネント / インスタンス / エフェクト / クリーンアップ
- mount / unmount: マウント / アンマウント
- hosted player / service: ホスティング型のプレーヤー / サービス (rejected: SaaS, not in the English)
- "None found" (comparison cells): 見つかりません (rejected: なし, which would say the feature is absent, a stronger claim)
- closed-source apps OK: クローズドソースのアプリでも可
- keep the notice: 著作権表示を残すこと
- attribution clause: 帰属表示の条項
- "or similar" (alphaTab's planned licence): か、それに類するもの
- scholarly edition: 学術版; early music: 古楽
- folk (ABC music): 民俗音楽 (rejected: フォーク, which the fork check reads as "fork" beside VexFlow)
- unique users a month: 月間のユニークユーザー数
- showcase entry facts: 制作 / 国 / 対応環境 / OSMDの用途 / ソースコード / 掲載開始
- "Built with OSMD" (entry title): {name}：OSMDで作られたもの (matches showcase.ts)
- project makers in showcase text: name as written plus さん (rejected: adding kanji for a romanized Japanese name; we don't know it)
- About / How it uses OSMD (showcase headings): 概要 / OSMDの使われ方
- sight reading: 初見演奏
- spaced repetition: 間隔反復
- lead sheet: リードシート; backing track: 伴奏トラック
- Advent: 待降節; liturgical season: 典礼暦の季節
- Mute {name} (WCAG label in name): ミュート（{name}）, so the button's word stays a separate token
- parameter count: パラメーター一覧（{count}個）, which reads for any number
- spam check: スパム対策のチェック
- honeypot field: この欄は空欄のままにしてください
- "(German)" / "(English)" after a link to a page in another language: （ドイツ語） / （英語）
