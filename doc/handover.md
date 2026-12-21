# 引き継ぎ（最終更新: 2026-12-07）

## 現在の状態
- アプリのコードとデータ（27庁舎）は作成済みで、`npm run build` は成功する
- 未実施: GitHub への公開リポジトリ作成と push、Cloudflare Pages の連携、ブラウザでの表示確認
- 作業ディレクトリ: `/home/ariki/src/site/okayama-offices-map`

## 次にやること
1. `ariki4160` で GitHub にログイン（`gh auth login`）し、公開リポジトリ `okayama-offices-map` を作成して push
   - このマシンの `gh` は会社のアカウントでログイン済み（`gh auth status` で確認）。誤って会社のアカウントに作らないこと
2. Cloudflare アカウント（個人）で Pages を作成し、リポジトリを連携（設定値は README の「デプロイ」）
3. `npm start` で地図・検索・経路・モバイル表示を確認
4. 津山市役所の電話番号を公式サイトで確認し、`data/offices_source.csv` に追記
5. 必要ならライセンス（LICENSE）を追加

## 注意点
- `src/data/clients.js` は生成物。直接編集せず、`data/offices_source.csv` を直して `python3 scripts/build_data.py` を実行
- 会社の情報（業務用のデータ、会社のAWS・GitHubアカウントの情報）を、このリポジトリに入れない
- 座標の出典は行ごとに `coord_source` 列に記録している
- 庁舎の移転や電話番号の変更は、各市町村の公式サイトで再確認する
