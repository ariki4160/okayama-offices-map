# 岡山県庁舎マップ

岡山県内27市町村（15市・10町・2村）の庁舎（市役所・町村役場）の所在地を地図上に表示し、詳細確認と経路の目安を確認できるWebアプリです。

## 機能
- 地図にピンを表示し、クリックで名称・読み・住所・電話・公式サイトを表示
- 名称・読みでの検索、10件ずつのページ送り
- 2地点間の直線距離と推定道路距離の表示、Googleマップへのリンク
- PC版（サイドバー付き）とモバイル版（タブ切り替え）の自動切り替え（画面幅768px以下）

## 技術構成
- React 18 + React Leaflet（地図: OpenStreetMap）
- バックエンドなし。データは `src/data/clients.js` に同梱した静的データ
- ホスティング: Cloudflare Pages（無料枠）

## 開発
```bash
npm install
npm start        # http://localhost:3000
npm run build    # build/ に出力
```

## データの更新
元データは `data/offices_source.csv` です。`src/data/clients.js` は生成物なので直接編集しません。

1. `data/offices_source.csv` を編集（`lat` と `lng` が空の行は、国土地理院の住所検索APIで座標を取得）
2. `python3 scripts/build_data.py` を実行して `src/data/clients.js` を再生成
3. 変更をコミットして `main` に push すると、Cloudflare Pages が自動でデプロイ

別の地域・用途で使う場合は、`src/config.js`（アプリ名・出典）と元データのCSVを差し替えます。

## デプロイ（Cloudflare Pages）
公開URL: https://okayama-offices-map.cue-lock.jp/ （`https://okayama-offices-map.pages.dev/` でも表示可）

GitHub リポジトリを Cloudflare Pages に連携します。`main` への push で自動デプロイされます。
| 項目 | 値 |
|---|---|
| 本番ブランチ | `main` |
| フレームワーク プリセット | なし（Create React App の選択肢がないため手入力）|
| ビルドコマンド | `npm run build` |
| ビルド出力ディレクトリ | `build` |
| Node.js | `.node-version`（22）で指定 |
独自ドメインは Pages の Custom domains に登録し、DNS 側で `okayama-offices-map` の CNAME を `okayama-offices-map.pages.dev` に向けています。
## データの出典
- 庁舎の住所・電話番号・公式サイト: 各市町村の公式サイト
- 緯度経度: [国土地理院 住所検索API](https://msearch.gsi.go.jp/address-search/AddressSearch)、一部は [OpenStreetMap](https://www.openstreetmap.org/copyright) の施設位置
- 地図: © OpenStreetMap contributors

庁舎の移転や電話番号の変更があり得るため、利用時は各市町村の公式サイトで最新情報を確認してください。

## ライセンス
ソースコードは [MIT License](LICENSE) です。庁舎データ（`data/offices_source.csv`、`src/data/clients.js`）は各市町村の公式サイトの公開情報と、上記の出典に基づきます。地図データは OpenStreetMap の利用条件（ODbL）に従います。
