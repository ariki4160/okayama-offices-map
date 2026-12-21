# 引き継ぎ（最終更新: 2026-12-07）

## 現在の状態
- アプリのコードとデータ（27庁舎）は作成済みで、`npm run build` は成功する
- GitHub: https://github.com/ariki4160/okayama-offices-map（公開）に push 済み
- 未実施: Cloudflare Pages の連携、ブラウザでの表示確認
- 作業ディレクトリ: `/home/ariki/src/site/okayama-offices-map`

## 次にやること
1. Cloudflare アカウント（個人）で Pages を作成し、リポジトリを連携（設定値は README の「デプロイ」）
2. `npm start` で地図・検索・経路・モバイル表示を確認
3. 津山市役所の電話番号を公式サイトで確認し、`data/offices_source.csv` に追記
4. 必要ならライセンス（LICENSE）を追加

## 注意点
- `src/data/clients.js` は生成物。直接編集せず、`data/offices_source.csv` を直して `python3 scripts/build_data.py` を実行
- 会社の情報（業務用のデータ、会社のAWS・GitHubアカウントの情報）を、このリポジトリに入れない
- 座標の出典は行ごとに `coord_source` 列に記録している
- 庁舎の移転や電話番号の変更は、各市町村の公式サイトで再確認する

## GitHub の操作（このマシンは会社のアカウントと併用）
- 既定の `gh` は会社のアカウントでログインしている。個人用は設定フォルダを分けてある
  - 確認: `GH_CONFIG_DIR=~/.config/gh-personal gh auth status`
  - push: `git -c credential.helper= -c "credential.helper=!GH_CONFIG_DIR=$HOME/.config/gh-personal gh auth git-credential" push`
- 通常の `git push` は会社のアカウントの認証を使うため、権限エラーになる
