// NDL public service guidance; not an automated determination of access or rights.
export const routes={
 public:{read:["画像を開く","https://dl.ndl.go.jp/","登録せず閲覧可能。画像の公開区分は個別に確認。"],save:["ダウンロード条件を確認","https://www.ndl.go.jp/landmarks/about/","印刷不可などの例外を確認し、資料画面の保存機能を使う。"],publish:["権利区分を確認","https://www.ndl.go.jp/use/reproduction","閲覧可能だけでは転載可とは限らない。保護期間満了・許諾・裁定を確認。"]},
 transmission:{read:["本登録または参加図書館","https://www.ndl.go.jp/use/digital_transmission_individuals","国内在住の本登録利用者は規約同意後にログイン。利用できない場合は図書館送信の参加館を確認。"],save:["個人送信の印刷手順へ","https://www.ndl.go.jp/use/digital_transmission_individuals","印刷可能な範囲で印刷用PDFを作る。画像ファイルの自由な保存とは区別。"],publish:["転載前に権利を確認","https://www.ndl.go.jp/use/reproduction","送信対象は転載許諾を意味しない。原則として権利者の許諾などが必要。"]},
 onsite:{read:["来館または他館の所蔵を確認","https://ndlsearch.ndl.go.jp/","国会図書館で閲覧するか、紙の資料が近くの図書館にないか探す。"],save:["遠隔複写の条件を確認","https://ndlsearch.ndl.go.jp/rnavi/plan/fulltext_copy","本文検索で分かるコマ番号・目次を指定して申込可能な場合がある。費用・条件は公式案内を確認。"],publish:["転載前に権利を確認","https://www.ndl.go.jp/use/reproduction","館内限定の資料でも著作権の扱いは個別に確認。"]},
 unknown:{read:["共有欄の公開範囲を確認","https://dl.ndl.go.jp/ja/help.html","検索結果と画像閲覧画面の公開範囲を確認してから進む。"],save:["公開範囲と保存機能を確認","https://dl.ndl.go.jp/ja/help.html","条件不明のまま保存可能とは判断しない。"],publish:["権利区分を確認","https://www.ndl.go.jp/use/reproduction","公開範囲と権利区分が不明なら転載を保留する。"]}
};
export function accessRoute(scope,purpose){return routes[scope]?.[purpose]??routes.unknown.read;}
export function researchTerms(place,oldName,feature){const a=[place,oldName].map(x=>String(x??"").trim()).filter(Boolean),b=String(feature??"").trim();return [...new Set(a.flatMap(x=>[x,...(b?[x+" "+b]:[]),x+" 写真帖",x+" 名所図会"]))];}
