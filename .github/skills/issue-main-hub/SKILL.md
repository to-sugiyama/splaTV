---
name: issue-main-hub
description: "Create or update a Main Issue knowledge-base hub for a feature or change theme. Use when you need a parent issue, knowledge-base label, Copilot chat log hub, design decisions, prompts, related document links, and sub issue planning without assigning Copilot to the parent."
argument-hint: "機能テーマ、背景、目的、関連ドキュメント"
---

# Issue Main Hub

Main Issue をナレッジハブとして作成または更新するためのスキル。機能や改修テーマの背景、目的、設計判断、採用したプロンプト、関連ドキュメントを 1 つの親 Issue に集約し、以後の Sub Issue と PR を辿れる状態を作る。

詳細なルールは [issue運用ルール](../../../方針/issue運用ルール.md) を正本として参照する。

## いつ使うか

- 新しい機能テーマや改修テーマを開始するとき
- Copilot Chat のログや最終設計判断を 1 つの親 Issue にまとめたいとき
- Sub Issue を切る前に、背景と目的を明文化したいとき
- 既存 Main Issue に設計判断や採用プロンプトを追記したいとき

## このスキルが扱う範囲

- Main Issue のタイトル案
- Main Issue の本文ドラフト
- 推奨ラベル
- コメント欄へ残すべき情報の整理
- 次に切るべき Sub Issue の候補整理

扱わない範囲:

- 実装用の Sub Issue 本文作成
- Copilot へのアサイン判断を Main Issue に適用すること
- PR 本文の作成

## 手順

1. まず対象が Main Issue を新規作成すべきテーマか確認する。
2. 既存 Main Issue がある場合は、その Issue を更新対象として扱い、重複作成しない。
3. 以下の情報を集める。
   - 背景・目的
   - 採用した設計方針
   - 採用したプロンプトまたは指示文
   - 関連ドキュメントへのリンク
   - 想定される Sub Issue の一覧
4. タイトルを [機能名] 機能の概要タイトル 形式で作る。
5. 本文には少なくとも以下の見出しを含める。
   - 背景・目的
   - 採用した設計方針・プロンプト
   - 関連ドキュメント
   - Sub Issue 一覧
   - 運用メモ
6. ラベルは knowledge-base を必須とし、複数 Sprint をまたぐ場合のみ epic を追加する。
7. Main Issue に Copilot をアサインしないことを明記する。
8. Copilot Chat のやり取りは本文ではなくコメント欄へ追記する前提で整理する。
9. 出力時は、次に切るべき Sub Issue 候補も合わせて提案する。

## 出力テンプレート

```markdown
タイトル: [機能名] 機能の概要タイトル
ラベル: knowledge-base

## 背景・目的
- 

## 採用した設計方針・プロンプト
- 設計方針:
- 採用プロンプト:

## 関連ドキュメント
- 

## Sub Issue 一覧
- [ ] [要件定義] ...
- [ ] [実装] ...
- [ ] [テスト] ...
- [ ] [ドキュメント] ...

## 運用メモ
- Copilot はこの Main Issue にアサインしない
- チャットログ・設計経緯はコメント欄に追記する
- すべての Sub Issue 完了後に人間がクローズする
```

## 判断ルール

- 実装指示や受け入れ基準が主目的なら、このスキルではなく Sub Issue 用のスキルを使う。
- Main Issue に複数機能が混ざる場合は、機能テーマごとに分割する。
- 詳細仕様が未整理でも、背景と目的があるなら Main Issue を先に作ってよい。

## 完了条件

- Main Issue の本文だけで背景と目的が分かる
- 設計判断と採用プロンプトが追跡できる
- 関連ドキュメントの参照先がある
- Sub Issue 候補が列挙されている
- Copilot をアサインしない前提が崩れていない

## 例

- 「ユーザー認証機能の Main Issue を作りたい。背景、採用した認証方式、関連設計資料を整理して」
- 「既存の親 Issue に、最終的に採用したプロンプトと Sub Issue 一覧を追加して」