# Issue運用ルール

> 最終更新: 2026-05-11

## 目的

エージェントとのやり取りを効率的に管理し、設計判断と実装タスクを後から辿れる状態に保つために、GitHub Issue の運用ルールを定義する。

Issue には主に以下の情報を残す。

- タスクの内容
- コーディングエージェントに渡す指示書
- Copilot Chat とのやり取りのログ
- 設計判断と採用したプロンプト

## 基本原則

Main Issue（親）をナレッジの起点とし、背景、設計判断、採用したプロンプト、関連ドキュメント、チャットログを一元的に残す。Copilot coding agent には Sub Issue のみをアサインし、Main Issue は人間が管理する。

## ルール

### 1. Main Issue（親）はナレッジハブとして扱う

各機能・改修テーマごとに 1 つの Main Issue を作成し、以下を本文に記載する。

- 背景・目的
- 採用した設計方針・プロンプト
- 関連ドキュメントへのリンク
- Sub Issue の一覧

運用ルールは以下のとおり。

- Copilot は Main Issue にアサインしない
- Copilot Chat とのやり取りは Main Issue のコメント欄に追記する
- Main Issue は全 Sub Issue が完了した時点で担当者が手動または Actions でクローズする

### 2. Sub Issue（子）はエージェント実行単位とする

Main Issue 配下には、1 Sub Issue = 1 タスクを原則として Sub Issue を作成する。完了判定が曖昧になる複数目的のタスクを 1 つの Issue に混在させない。

Sub Issue の種別は以下を基本とする。

| 種別 | 説明 | Copilot アサイン |
| --- | --- | --- |
| [要件定義] | docs/requirements.md などの仕様書生成 | する |
| [実装] | 機能実装・バグ修正など | する |
| [テスト] | テストコード生成・追加 | する |
| [ドキュメント] | README・プロンプトアーカイブ更新 | する |

### 3. 1 Issue 1タスクを徹底する

1 つの Issue に複数の目的や変更対象を含めない。実装中に追加タスクが発生した場合は、その場で新しい Sub Issue を作成し、元の Issue と相互にリンクする。

判断基準は「この Issue と対応 PR を読めば、変更の意図と経緯が完全に分かるか」とする。

### 4. ラベル管理

| ラベル名 | 付与対象 | 意味 |
| --- | --- | --- |
| knowledge-base | Main Issue | ナレッジハブ・チャットログ記録用 |
| autogen | Sub Issue | Copilot coding agent が処理するタスク |
| ai-generated | Copilot が作成した Issue / PR | AI 生成コンテンツの識別 |
| implementation | 実装系 Sub Issue | 機能実装・バグ修正 |
| docs | ドキュメント系 Sub Issue | ドキュメント・仕様書生成 |
| epic | 大規模機能の Main Issue | 複数 Sprint をまたぐ大機能 |

### 5. 命名規則

```text
# Main Issue
[機能名] 機能の概要タイトル
例: [ユーザー認証] ログイン・ログアウト機能の追加

# Sub Issue
[要件定義] ユーザー認証 仕様書生成
[実装] ユーザー認証 ログインAPIエンドポイント実装
[実装] ユーザー認証 フロントエンドログイン画面実装
[テスト] ユーザー認証 認証ロジックのユニットテスト追加
[ドキュメント] ユーザー認証 採用プロンプトアーカイブ更新
```

### 6. Sub Issue の本文フォーマット

Copilot がコンテキスト過多で混乱しないよう、Sub Issue 本文の先頭に「エージェントへの指示」を置き、この欄のみを参照するよう明示する。Main Issue への参照は参考情報にとどめる。

```markdown
## ⛳ エージェントへの指示（この欄のみ参照してください）

### 目的
<!-- 何を実装・生成するかを1〜2文で -->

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
```

### 7. ブランチ・PR連携

- ブランチ名は feature/#{issue番号}-{kebab-case-title} に統一する
- PR タイトルには対応する Sub Issue 番号を含める
- PR 本文には Closes #{issue番号} を記載して自動クローズを有効化する
- Main Issue は全 Sub Issue が Close された時点で担当者がクローズする

## 完成イメージ

```text
#10 [ユーザー認証] ログイン・ログアウト機能の追加  ← Main Issue (knowledge-base)
      │  本文: 背景・設計方針・採用プロンプト
      │  コメント: Copilot Chatとのやり取り（随時追記）
      │
      ├── #11 [要件定義] ユーザー認証 仕様書生成         (autogen)
      ├── #12 [実装] ユーザー認証 ログインAPIエンドポイント実装        (autogen, implementation)
      ├── #13 [実装] ユーザー認証 フロントエンドログイン画面実装       (autogen, implementation)
      ├── #14 [テスト] ユーザー認証 認証ロジックのユニットテスト追加   (autogen, implementation)
      └── #15 [ドキュメント] ユーザー認証 採用プロンプトアーカイブ更新 (docs)
```

## Issue テンプレート

GitHub 上で Issue を起票する際は、`.github/ISSUE_TEMPLATE/` 配下の Issue Forms を使う。

- Main Issue は `main-issue.yml` を使う
- Sub Issue は目的に応じて `sub-requirements.yml`、`sub-implementation.yml`、`sub-test.yml`、`sub-docs.yml` を使う
- blank issue は使わず、必ず定義済みフォームから起票する

GitHub Issue Forms の仕様上、Sub Issue 本文は先頭の入力欄を `⛳ エージェントへの指示` として使い、親 Issue 番号や参考情報は後段の項目で補う。

## 運用時の確認ポイント

- Main Issue がナレッジハブとして十分な背景、判断、リンクを持っているか
- Copilot が Main Issue ではなく Sub Issue にのみアサインされているか
- Sub Issue が 1 Issue 1タスクを守っているか
- ラベルと命名規則が本文の目的と一致しているか
- PR に対応 Issue 番号とクローズ条件が含まれているか
