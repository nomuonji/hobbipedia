// 入門の観察・練習テーマ。危険な技能の手順や専門指導の代替は掲載しない。
export const techniques=[
["water-control","水分量とにじみ","watercolor","同じ色で紙と水の量の違いを観察する。","紙が乾いた後の色と境界を比較。"],
["brush-pressure","筆圧と線","calligraphy","同じ文字の線の太さと止め方を見比べる。","線の入り・止め・余白を記録。"],
["hand-building","手びねり","pottery","教室で土を手で成形する体験。","講師の指示に従い厚みや形の違いを観察。"],
["surface-finish","木の表面仕上げ","woodworking","端材で表面の変化を比べる。","木目方向と手触り、粉じん対策を確認。"],
["repair-observation","器の欠けと接合面","kintsugi","欠け方と素材に応じて修復条件が異なることを学ぶ。","材料の説明と用途適合性を確認。"],
["tree-observation","樹形の観察","bonsai","同じ角度で写真を残し、枝や葉の変化を観察する。","樹種に適した管理を専門店などで確認。"],
["sunlight-log","日照と栽培記録","vegetables orchids","設置場所の光や植物の変化を記録する。","季節・品種に応じた栽培条件を確認。"],
["bird-field-mark","野鳥の識別点","birdwatching","距離を保って色・形・行動を記録する。","図鑑と比較し、分からない種は断定しない。"],
["sky-log","月と時刻の記録","astronomy","月の見える時刻・位置・形を記録する。","夜間の安全を確保し、太陽を光学機器で見ない。"],
["map-overlay","新旧地図の比較","oldmaps local-history walking","作成年・凡例を確認し、地名と道路の変化を比較。","出典を残し、現地の通行状況は別に確認。"],
["seasonal-language","季語と推敲","haiku","一つの季語を調べ、句の言葉を見直す。","原句と推敲後を並べて記録。"],
["reading-notes","注釈と読書ノート","classics language","疑問点を一つ選び、辞書や注釈で確認。","原文・訳・自分の解釈を区別する。"],
["music-phrasing","短い旋律の練習","guitar choir","無理のない短いフレーズを選び、音とリズムを確認。","姿勢や発声に負担があれば休む。"],
["photo-composition","構図と光","film-photo","同じ題材の視点と時間帯の違いを考える。","撮影許可と被写体への配慮を優先。"],
["brew-notes","抽出の比較","coffee","同じ器具で一つの条件を変えて味を比べる。","条件と感想を記録し、熱湯の安全に注意。"],
["dough-observation","そば生地の観察","soba","体験教室で生地の状態と工程の関係を学ぶ。","アレルギーと衛生管理を先に確認。"],
["cataloguing","収集品の分類","coins","発行年や意匠など確認可能な特徴を記録。","出典のない真贋・価値の判断を避ける。"],
["position-review","対局の振り返り","shogi","局面を一つ選び、候補の手と理由を比較。","結果だけでなく判断の過程を記録。"],
["circuit-diagram","回路図の読み方","electronics","低電圧入門教材で記号と接続関係を確認。","教材の指定電源と安全上の注意を守る。"],
["activity-reflection","地域活動の振り返り","volunteer","参加後に役割・時間・負担を振り返る。","他の参加者の個人情報を記録・公開しない。"]
].map(([id,name,ids,focus,check])=>({id,name,hobbyIds:ids.split(" "),focus,check}));
export const techniquesFor=id=>techniques.filter(t=>t.hobbyIds.includes(id));
