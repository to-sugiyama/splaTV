---
name: issue-sub-task
description: "Create or refine a Sub Issue for Copilot execution. Use when you need a child issue, autogen label, 1 issue 1 task enforcement, type prefixes like [実装] or [テスト], agent-only instruction block, acceptance criteria, branch naming, and PR close linkage."
argument-hint: "親Issue、タスク内容、対象ファイル、受け入れ基準"
---

# Issue Sub Task

Sub Issue をエージェント実行単位として作成または分割するためのスキル。1 Issue 1タスクを守りながら、Copilot が先頭の指示ブロックだけを見て作業できる本文へ整形する。

詳細なルールは [issue運用ルール](../../../方針/issue運用ルール.md) を正本として参照する。

## いつ使うか

- Main Issue から実行可能な子タスクを切り出したいとき
- 既存の Sub Issue が広すぎるため、1 Issue 1タスクに分割したいとき
- Copilot に渡すための本文を整形したいとき
- ブランチ名や PR の Closes 記法まで含めて準備したいとき

## このスキルが扱う範囲

- Sub Issue の種別判定
- タイトル案
- 本文ドラフト
- 推奨ラベル
- Copilot アサイン前提の確認
- ブランチ名と PR タイトルの下書き

## 手順

1. 親となる Main Issue を確認する。
2. タスクが単一目的かを判定する。複数目的なら先に分割案を出す。
3. 以下のいずれか 1 つの種別を選ぶ。
   - [要件定義]
   - [実装]
   - [テスト]
   - [ドキュメント]
4. タイトルを [種別] 機能名 具体的なタスク名 の形式で作る。
5. 本文の先頭に、必ず「⛳ エージェントへの指示（この欄のみ参照してください）」を置く。
6. 先頭ブロックには以下だけを書く。
   - 目的
   - 対象ファイル
   - 実装手順
   - 受け入れ基準
7. Main Issue へのリンクやチャットログの参照先は、参考情報として後段に分離する。
8. ラベルは autogen を基本とし、必要に応じて implementation または docs を付ける。
9. ブランチ名は feature/#{issue番号}-{kebab-case-title} 形式で提案する。
10. PR 本文には Closes #{issue番号} を入れる前提でタイトル案と本文メモを添える。

## 出力テンプレート

```markdown
タイトル: [実装] ユーザー認証 ログインAPIエンドポイント実装
ラベル: autogen, implementation
推奨ブランチ名: feature/#34-login-api-endpoint

## ⛳ エージェントへの指示（この欄のみ参照してください）

### 目的
- 

### 対象ファイル
- src/auth/login.ts

### 実装手順
1. 
2. 

### 受け入れ基準
- [ ] 

---
## 参考情報（エージェントは参照不要）
- 親Issue: #12
- チャットログ・設計経緯は #12 のコメント欄を参照

PR タイトル案: [実装] ユーザー認証 ログインAPIエンドポイント実装 (#34)
PR 本文メモ: Closes #34
```

## 判断ルール

- 複数ファイルを触っても目的が 1 つなら 1 Issue として扱ってよい。
- 要件定義と実装、実装とテストのように完了条件が異なる作業は分ける。
- 受け入れ基準が曖昧なら、Issue を閉じる条件が分かる粒度まで具体化してから出力する。
- Main Issue の背景や設計経緯を本文先頭へ持ち込まない。

## 完了条件

- タイトルに種別プレフィックスがある
- 1 Issue 1タスクが守られている
- 本文先頭がエージェント向け指示ブロックになっている
- 受け入れ基準で完了判定ができる
- autogen と種別ラベルが整合している
- ブランチ名と PR のクローズ記法が提案されている

## 例

- 「親 Issue #12 から、ログイン API 実装だけを切り出す Sub Issue を作って」
- 「この子 Issue は広すぎるので、Copilot に渡せる粒度へ分割して」