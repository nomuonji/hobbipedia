# Hobbipedia｜余暇図鑑
50代からの趣味の発見・比較・入門を支える日本語メディア。ログイン不要。
## 開発
Node.js 22以上。依存パッケージなし。
- npm run build : dist/ を静的生成
- npm test : データ・生成ページ・リンク・フィルターの検査
- npm run preview : http://localhost:4173
Cloudflare Pages: build command npm run build / output dist / Node 22。
本番URL確定後に環境変数 SITE_URL を設定すること。未設定のビルドは noindex で、canonical / sitemap を生成しない。
編集方針と拡張計画は docs/architecture.md。

## アクセス解析
本番の Cloudflare Pages production 環境に、対象 GA4 Web ストリームから発行された `GA4_MEASUREMENT_ID` を設定する。未設定ならタグなし。本番の正規ホスト以外、GPC有効時は送信しない。GA4側の拡張計測は無効にし、検索語・体験記録を収集しない。IDは他サイトと共用しない。設定後は同じ本番ビルドでタグと実際の受信を確認する。
