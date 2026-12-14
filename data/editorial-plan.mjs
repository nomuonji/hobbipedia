// Search intent plan: observed demand and editorial hypotheses remain separate.
export const clusters=[
{ id:"retirement",url:"/guides/after-retirement/",title:"定年後・老後の趣味",intent:"生活の変化に合わせた趣味の選び方",queries:["老後 趣味","定年後 趣味","老後 趣味 女性","老後 趣味 男性","老後 趣味 ランキング"],angle:"順位を捏造せず、毎日の時間・交流・費用・試し方で比較する。",status:"draft",links:["/start/","/compare/","/guides/lifelong/"],evidenceNeeded:"検索結果の競合調査、生活上の制約と趣味の個別出典"},
{ id:"fifties",url:"/guides/in-your-50s/",title:"50代からの趣味",intent:"現役の仕事や家庭と両立できる趣味",queries:["50代 趣味"],angle:"短時間で始め、数年後に作品・記録・技能が残る趣味を選ぶ。",status:"draft",links:["/discover/?session=short","/start/"],evidenceNeeded:"検索結果の競合調査、両立条件の根拠"},
{ id:"sixties",url:"/guides/in-your-60s/",title:"60代からの趣味",intent:"退職前後に生活の軸を作る",queries:["60代 趣味"],angle:"時間の増加だけでなく、外出・体験・維持費・自宅環境から考える。",status:"draft",links:["/start/","/compare/"],evidenceNeeded:"年齢別の検索意図と競合差分"},
{ id:"seventies",url:"/guides/in-your-70s/",title:"70代からの趣味",intent:"暮らしの変化に応じて続けられる趣味",queries:["70代 趣味"],angle:"年齢による一律の適性判定を避け、活動場所と準備の負担を比較する。",status:"draft",links:["/discover/","/start/"],evidenceNeeded:"対象の検索意図、アクセシビリティと実際の参加条件"},
{ id:"classes",url:"/experiences/",title:"大人の習い事",intent:"教室・体験を選ぶ",queries:["60代 習い事","70代 習い事"],angle:"会費のほか材料費、移動、振替、道具の貸出、体験後の契約条件を確認。",status:"draft",links:["/equipment/","/start/"],evidenceNeeded:"実在する教室の参加条件・公式資料・更新日"},
{ id:"budget",url:"/guides/small-budget/",title:"費用を抑える趣味",intent:"初期費用と継続費用を抑えたい",queries:["老後 趣味 お金がかからない"],angle:"購入不要の試し方と継続費用を分ける。無料と断定しない。",status:"draft",links:["/equipment/","/discover/?cost=low"],evidenceNeeded:"実際の費用資料、地域差"},
{ id:"solo",url:"/guides/solo/",title:"一人で楽しむ趣味",intent:"他人と予定を合わせずに楽しみたい",queries:["60代 趣味 一人","定年後 趣味 一人"],angle:"一人で完結する試し方と任意の交流機会を分ける。",status:"draft",links:["/start/","/discover/"],evidenceNeeded:"検索需要、個別趣味の参加条件"},
{ id:"lifelong",url:"/guides/lifelong/",title:"10年かけて深める趣味",intent:"作品や技術を人生後半に積み上げたい",queries:["60歳から10年かけて極める趣味","老後 作品が残る趣味"],angle:"記録・作品・知識の蓄積を比較し、上達保証をしない。",status:"draft",links:["/roadmaps/","/techniques/"],evidenceNeeded:"検索需要、具体的な学習経路"},
{id:"historical-aerial-photos",url:"/guides/historical-aerial-photos/",title:"昔の航空写真・昭和の街",intent:"昔の航空写真を探し同地点の変化を比較する",queries:["昔の航空写真","昭和の航空写真","地理院地図 昔の写真","古地図 現在 比較"],angle:"年代別の収録仕様、公式比較3事例、独自CSV調査カードを一体化。",status:"draft",links:["/hobbies/oldmaps/","/hobbies/local-history/","/hobbies/walking/"],evidenceNeeded:"東京駅・渋谷駅の画像目視済。星置駅は2024年公式資料の説明・画像記述確認。模式図3点、記入見本、ライブタイル疎通レポートを追加。原画像・実ブラウザ・競合差分の検収後にindex可否判断。"}
];
export const plannedPaths=new Set(clusters.filter(c=>c.status==="planned").map(c=>c.url));
