// Official or provider-operated sources. Per-row checkedAt; no claim of current availability or partnership.
export const resources=[
["gsi-maps","地図・空中写真閲覧サービス","国土地理院","https://service.gsi.go.jp/map-photos/app/","資料","oldmaps local-history walking","過去と現在の地図・空中写真を探す。","作成年・撮影年を確認し、同じ地点の変化を比べる。閲覧と複製利用の条件は別に確認。"],
["ndl-digital","国立国会図書館デジタルコレクション","国立国会図書館","https://dl.ndl.go.jp/","資料","local-history classics oldmaps","所蔵デジタル資料を探す。","書名・著者・地域名から検索し、各資料の公開範囲と利用条件を確認する。"],
["bunka","文化遺産オンライン","文化庁","https://online.bunka.go.jp/","鑑賞・資料","local-history pottery calligraphy coins","各地の文化遺産や収蔵品の情報を探す。","時代・地域・作品名から調べ、実物の鑑賞や資料の出典確認につなげる。"],
["aozora","青空文庫","青空文庫","https://www.aozora.gr.jp/","読書","classics haiku","公開作品を作家名・作品名から探す。","短い作品から読み、収録ファイルの利用規準も確認する。"],
["naoj","ほしぞら情報","国立天文台","https://www.nao.ac.jp/astro/sky/","観察","astronomy","季節ごとの天文現象を調べる。","観察日や地域の条件を確認し、安全に観察できる場所を選ぶ。"],
["naoj-sky","今日のほしぞら","国立天文台暦計算室","https://eco.mtk.nao.ac.jp/cgi-bin/koyomi/skymap.cgi","観察","astronomy","観察する日時と地点の星空を確認する。","日時・地点の設定を確認してから月や星を探す。"],
["wbsj-intro","バードウォッチング入門","日本野鳥の会","https://www.wbsj.org/activity/spread-and-education/bbw/","入門","birdwatching","身近な野鳥の観察を始めるための案内。","観察対象とマナーを確認し、近所で見かける鳥から始める。"],
["wbsj-event","初心者向けバードウォッチング","日本野鳥の会","https://www.wbsj.org/activity/event/beginners-event/","体験","birdwatching","初心者向け観察会の案内。","最新の開催日・参加条件・費用を主催者ページで確認する。"],
["coins-museum","貨幣博物館","日本銀行金融研究所","https://www.imes.boj.or.jp/cm/","鑑賞・資料","coins local-history","貨幣の歴史や展示について調べる。","発行時代や意匠の背景を知る。所蔵品の鑑賞と市場価格の判断は区別する。"],
["shogi-basics","将棋とは？","日本将棋連盟","https://www.shogi.or.jp/knowledge/about/","入門","shogi","将棋の基本を学ぶ公式案内。","駒の動きと基本ルールから確認する。"],
["shogi-school","将棋教室","日本将棋連盟","https://www.shogi.or.jp/school/","体験","shogi","教室・講座の情報を探す。","対象年齢・開催地・参加条件を個別に確認する。"],
["bonsai-academy","さいたま国際盆栽アカデミー","大宮盆栽美術館","https://www.bonsai-art-museum.jp/ja/academy/","体験","bonsai","盆栽を体系的に学ぶ公的な学習プログラムの案内。","目的・カリキュラムを読み、新着情報から募集の有無・日程を確認する。"],
["maff-seeds","種苗法に関する一般的な質問","農林水産省","https://www.maff.go.jp/j/kanbo/tizai/brand/syubyo_top/faq.html","利用条件","vegetables orchids","種苗の増殖・譲渡などに関する公式FAQ。","栽培の技術指導とは別の資料。登録品種の取扱いなど、必要な条件を確認する。"],
["philocoffea-brew","粕谷哲の4:6メソッド","PHILOCOFFEA","https://philocoffea.com/pages/how-to-brew","入門","coffee","湯量と注ぐ回数を変えて味を調整する抽出方法の公式解説。豆・器具も販売する運営元の資料。","まず手持ちの対応器具で基本の淹れ方を試す。好みの味に近づくかを確かめてから道具を検討。","2026-12-16","provider_commercial"],
["life-coffee-tools","暮らしと珈琲道具展","暮らしと珈琲","https://lifecoffee.base.shop/","比較・体験","coffee","ミルなどの比較動画と店舗での試用案内。運営元自身が器具を販売している。","動画で音・大きさ・扱い方を見比べる。購入前の試し挽きは店舗の案内を確認し、販売元の評価と独立した評価を区別する。","2026-12-16","provider_commercial"],
["yamaha-classical-guitar-posture","クラシックギターの構え方","ヤマハ","https://www.yamaha.com/ja/musical_instrument_guide/classical_guitar/play/","入門","guitar","座る位置、足台、両手の使い方のメーカーによる解説。楽器販売元の資料。","試奏時に、楽器を支えるために肩や手首に無理な力が入らないかを確認する。","2026-12-16","provider_commercial"],
["yamaha-classical-guitar-selection","クラシックギターの選び方","ヤマハ","https://www.yamaha.com/ja/musical_instrument_guide/classical_guitar/selection/","比較","guitar","ネックの形や手に持った感触、楽器店での選び方のメーカー解説。楽器販売元の資料。","同じ短いフレーズで何本か試奏し、音色だけでなく左手の感触や構えやすさを比べる。まだ弾けなければ店員に相談する。","2026-12-16","provider_commercial"]
].map(([id,name,provider,url,type,ids,description,next,checkedAt="2026-12-14",relationship="independent"])=>({id,name,provider,url,type,hobbyIds:ids.split(" "),description,next,checkedAt,relationship}));
export const resourcesFor=id=>resources.filter(r=>r.hobbyIds.includes(id));
