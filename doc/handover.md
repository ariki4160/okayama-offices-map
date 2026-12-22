# 引き継ぎ（最終更新: 2026-12-22）

## 現在の状態
- アプリのコードとデータ（27庁舎）は作成済みで、`npm run build` は成功する
- GitHub: https://github.com/ariki4160/okayama-offices-map（公開）に push 済み
- 公開URL: https://okayama-offices-map.cue-lock.jp/ （Cloudflare Pages。`main` への push で自動デプロイ。`https://okayama-offices-map.pages.dev/` でも表示可）
- 独自ドメイン: バリュードメインの `cue-lock.jp` に CNAME（`okayama-offices-map` → `okayama-offices-map.pages.dev`）を設定。ネームサーバーは移管していない
- 旧 Workers（`*.workers.dev`）は削除済み。`wrangler.jsonc` も削除
- ライセンス: MIT（LICENSE、著作権表示は ariki4160）
- 公開URLへのアクセスは確認済み（独自ドメイン含む）。地図・検索・モバイル表示の詳細確認は未実施
- 作業ディレクトリ: `/home/ariki/src/site/okayama-offices-map`

## 次にやること
1. 公開URLで、地図・検索・経路・モバイル表示を確認（初期ズーム11で県全体が収まるか、中心座標の調整が要るかも見る）
2. 津山市役所の電話番号を公式サイトで確認し、`data/offices_source.csv` に追記

## 注意点
- `src/data/clients.js` は生成物。直接編集せず、`data/offices_source.csv` を直して `python3 scripts/build_data.py` を実行
- 会社の情報（業務用のデータ、会社のAWS・GitHubアカウントの情報）を、このリポジトリに入れない
- 座標の出典は行ごとに `coord_source` 列に記録している
- 庁舎の移転や電話番号の変更は、各市町村の公式サイトで再確認する

## ビルドの注意点
- `package-lock.json` は **npm 10** で生成する（Cloudflare は npm 10.9.2）。npm 11 で作ると `npm ci` が失敗する
  - 再生成: `rm -rf node_modules package-lock.json && npx -y npm@10.9.2 install`
- `typescript` は 4系に固定している（`react-scripts` 5 の想定範囲。7系が入ると `npm ci` が失敗する）
- Node は `.node-version`（22）で指定している

## GitHub の操作（このマシンは会社のアカウントと併用）
- 既定の `gh` は会社のアカウントでログインしている。個人用は設定フォルダを分けてある
  - 確認: `GH_CONFIG_DIR=~/.config/gh-personal gh auth status`
  - push: `git -c credential.helper= -c "credential.helper=!GH_CONFIG_DIR=$HOME/.config/gh-personal gh auth git-credential" push`
- 通常の `git push` は会社のアカウントの認証を使うため、権限エラーになる
