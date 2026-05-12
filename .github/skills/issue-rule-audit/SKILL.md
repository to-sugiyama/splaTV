---
name: issue-rule-audit
description: "Audit a Main Issue or Sub Issue against the issue operation rules. Use when reviewing labels, naming, knowledge-base structure, autogen usage, 1 issue 1 task compliance, agent instruction block placement, Copilot assignment, and branch or PR close linkage."
argument-hint: "Issue本文、タイトル、ラベル、親子関係"
---

# Issue Rule Audit

既存の Main Issue または Sub Issue が運用ルールに従っているかを監査し、不足点と修正案を返すためのスキル。レビュー時の確認漏れを減らし、親子構造の崩れを早めに検出する。

詳細なルールは [issue運用ルール](../../../方針/issue運用ルール.md) を正本として参照する。

## いつ使うか

- 作成済み Issue が運用ルールどおりか確認したいとき
- Copilot に渡す前に Sub Issue の本文構造を点検したいとき
- Main Issue に不要なアサインや実装詳細が混ざっていないか確認したいとき
- PR 作成前に Issue との連携情報が揃っているか見たいとき

## 監査対象

- Main Issue
- Sub Issue
- Main Issue と Sub Issue の親子関係

## 手順

1. まず監査対象が Main Issue か Sub Issue かを判定する。
2. タイトル、ラベル、本文、親子関係、Copilot アサイン方針、PR 連携情報を確認する。
3. Main Issue の場合は以下を確認する。
   - タイトルが [機能名] ... 形式か
   - knowledge-base ラベルがあるか
   - 背景・目的、設計方針、採用プロンプト、関連ドキュメント、Sub Issue 一覧があるか
   - Copilot をアサインしない前提が保たれているか
   - チャットログの保管先がコメント欄として扱われているか
4. Sub Issue の場合は以下を確認する。
   - タイトルが [要件定義] / [実装] / [テスト] / [ドキュメント] のいずれかで始まるか
   - 1 Issue 1タスクになっているか
   - 本文先頭がエージェント向け指示ブロックか
   - 目的、対象ファイル、実装手順、受け入れ基準があるか
   - autogen と種別ラベルが整合しているか
   - 親 Issue への参照が参考情報に分離されているか
5. PR 連携情報がある場合は、ブランチ名と Closes 記法がルールに沿っているか確認する。
6. 結果は「適合」「要修正」に分け、不足点ごとに修正案を示す。

## 出力形式

```markdown
判定: 要修正

## 指摘事項
1. タイトルが種別プレフィックスを満たしていない
2. エージェント向け指示ブロックが本文先頭にない
3. 受け入れ基準がなく、完了判定が曖昧

## 修正案
- タイトルを [実装] ユーザー認証 ログインAPIエンドポイント実装 に変更する
- 本文先頭に「⛳ エージェントへの指示」セクションを移動する
- 受け入れ基準を 2〜3 個のチェックボックスで明記する

## 良い点
- 親Issueへの参照は参考情報に分離されている
- implementation ラベルは妥当
```

## 判断ルール

- ルール違反が軽微でも、Copilot の入力品質に影響するなら要修正として扱う。
- Main Issue に実装手順や対象ファイルが前面に出ている場合は、Sub Issue への分離を提案する。
- Sub Issue に背景説明が長く続く場合は、Main Issue へ移す提案をする。

## 完了条件

- 監査対象の Issue 種別が明示されている
- ルールごとの適合・不適合が分かる
- 修正案がそのまま適用できる粒度で書かれている
- Main Issue と Sub Issue の責務分離が守られている

## 例

- 「この Issue が Main Issue として適切か監査して」
- 「Copilot に渡す前に、この Sub Issue のタイトル、ラベル、本文構造をチェックして」