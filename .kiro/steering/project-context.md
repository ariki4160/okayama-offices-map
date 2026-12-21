---
inclusion: always
---

# 岡山県庁舎マップ - プロジェクトコンテキスト

## 概要
- 岡山県内27市町村の庁舎の所在地を地図に表示する、汎用クライアントマップアプリ
- 元は別リポジトリの業務用アプリ。本リポジトリは履歴を引き継がない新規リポジトリ（業務データを含めない）
- GitHub: ariki4160（個人アカウント）。公開リポジトリ

## 技術
- React 18 + React Leaflet + OpenStreetMap
- バックエンドなし。データは `src/data/clients.js` に同梱
- ホスティング: Cloudflare Pages（無料枠）。運用コストを掛けない方針

## データ
- 元データ: `data/offices_source.csv`
- `src/data/clients.js` は `python3 scripts/build_data.py` で生成する。直接編集しない
- アプリ名・出典: `src/config.js`

## 開発方針
- 最小限のコード実装。バックエンドや有料サービスを足さない（足す場合は先に費用を確認）
- 業務用のデータ、会社のAWS・GitHubアカウントの情報をコミットしない

## 運用メモ
- 開発はKiroで行う。応答・コミットメッセージ・ドキュメントは日本語
- Git の committer は ariki4160（このリポジトリの local config に設定済み）
- 秘密情報をログやコミットに出さない
- 作業記録・引き継ぎは doc/ に記録する
  - 作業記録: doc/YYYY-MM-DD_作業記録.md
  - 引き継ぎ: doc/handover.md（作業の最後に更新する）
