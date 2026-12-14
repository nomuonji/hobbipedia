export const coinGuide = {
  "id": "showa-coin-catalog",
  "title": "昭和の硬貨一覧｜昔のお金15種類を実物写真・年銘・穴で見分ける",
  "lead": "引き出しから出てきた穴のない5円玉、鳳凰の100円玉。古い硬貨を値段だけで見るのではなく、手元の一枚から戦後の貨幣史をたどるための実用図鑑です。",
  "thesis": "額面、穴、図柄、年銘の順に確認すると、戦後の通常貨幣15種類を絞り込める。重量は最後の補助情報に使う。",
  "sections": [
    [
      "最初の一枚を見分ける",
      "硬貨の額面、穴の有無、主な図柄を観察し、年銘を読み取ります。同じ直径・重さでも異なる種類があるため、色や重さだけで識別せず、公式写真と照合してください。 例えば昭和24年の5円玉には二種類あるため、年銘から一種類に決めつけないことが大切です。"
    ],
    [
      "昭和の硬貨と現在の硬貨を比べる",
      "財務省の通常貨幣一覧に載る15種類を対象にします。戦前の貨幣、銭・厘、記念貨幣は範囲外です。現在も使えるかという点と、市場での収集価値は別々に考えます。"
    ],
    [
      "5円・50円の穴の変化",
      "戦後の5円貨幣には穴のない国会議事堂の型と、穴がある稲穂の型があります。50円にも穴のないニッケル貨幣があり、現在の白銅貨とは直径と重さが違います。 旧型50円貨は穴の有無に加え、菊花の向きと裏面の意匠を確認します。"
    ],
    [
      "ギザ十と銀の100円",
      "10円は縁にギザがある型とない型を比較します。100円の鳳凰・稲穂・桜は直径と重さが同じです。年銘と意匠が識別の鍵になることを確かめます。 昭和31年のギザ十は造幣局の製造枚数表では0枚であり、期間と実際の製造年を区別します。"
    ],
    [
      "収集は記録から始める",
      "硬貨の表裏と縁を観察し、出典、種類、年銘、状態を記録します。無理に汚れを落とさず、摩耗や汚れのある個体では規格値からの差だけで真贋を判定しません。"
    ]
  ],
  "cases": [
    [
      "手元から調べる",
      "coins",
      "local-history"
    ],
    [
      "写真に残す",
      "film-photo",
      "coins"
    ],
    [
      "時代背景を読む",
      "local-history",
      "classics"
    ]
  ],
  "action": "財布や家に残る硬貨を一枚選び、公式の図柄と照らして記録する。",
  "ids": [
    "coins",
    "local-history",
    "film-photo",
    "classics"
  ],
  "sourceIds": [
    "bunka"
  ]
};
export const coinRows = [
  {
    "id": "1-al",
    "value": 1,
    "material": "アルミニウム",
    "start": 1955,
    "end": null,
    "diameter": 20,
    "weight": 1,
    "hole": false,
    "design": "若木",
    "status": "現行",
    "source": "https://www.mof.go.jp/policy/currency/coin/general_coin/list.htm",
    "photoFront": "https://www.mof.go.jp/policy/currency/coin/general_coin/images/1.jpg",
    "photoBack": "https://www.mof.go.jp/policy/currency/coin/general_coin/images/1_reverse.jpg",
    "visualNote": "若木と1の数字"
  },
  {
    "id": "5-diet",
    "value": 5,
    "material": "黄銅",
    "start": 1948,
    "end": 1949,
    "diameter": 22,
    "weight": 4,
    "hole": false,
    "design": "国会議事堂",
    "status": "旧",
    "source": "https://www.mof.go.jp/policy/currency/coin/general_coin/list.htm",
    "photoFront": "https://www.mof.go.jp/policy/currency/coin/general_coin/images/5_no_holed.jpg",
    "photoBack": "https://www.mof.go.jp/policy/currency/coin/general_coin/images/5_no_holed_reverse.jpg",
    "visualNote": "議事堂と鳩・梅花。裏に日本國"
  },
  {
    "id": "5-kaisho",
    "value": 5,
    "material": "黄銅",
    "start": 1949,
    "end": 1958,
    "diameter": 22,
    "weight": 3.75,
    "hole": true,
    "design": "稲穂・楷書体",
    "status": "旧",
    "source": "https://www.mof.go.jp/policy/currency/coin/general_coin/list.htm",
    "photoFront": "https://www.mof.go.jp/policy/currency/coin/general_coin/images/5_kaisho.jpg",
    "photoBack": "https://www.mof.go.jp/policy/currency/coin/general_coin/images/5_kaisho_reverse.jpg",
    "visualNote": "稲穂と穴、裏に日本國の字体"
  },
  {
    "id": "5-current",
    "value": 5,
    "material": "黄銅",
    "start": 1959,
    "end": null,
    "diameter": 22,
    "weight": 3.75,
    "hole": true,
    "design": "稲穂・字体変更後",
    "status": "現行",
    "source": "https://www.mof.go.jp/policy/currency/coin/general_coin/list.htm",
    "photoFront": "https://www.mof.go.jp/policy/currency/coin/general_coin/images/5.jpg",
    "photoBack": "https://www.mof.go.jp/policy/currency/coin/general_coin/images/5_reverse.jpg",
    "visualNote": "稲穂と穴、裏に日本国の字体"
  },
  {
    "id": "10-ridged",
    "value": 10,
    "material": "青銅",
    "start": 1951,
    "end": 1958,
    "diameter": 23.5,
    "weight": 4.5,
    "hole": false,
    "design": "鳳凰堂・縁にギザ",
    "status": "旧",
    "source": "https://www.mof.go.jp/policy/currency/coin/general_coin/list.htm",
    "photoFront": "https://www.mof.go.jp/policy/currency/coin/general_coin/images/10_milled_edge.jpg",
    "photoBack": "https://www.mof.go.jp/policy/currency/coin/general_coin/images/10_milled_edge_reverse.jpg",
    "visualNote": "平等院鳳凰堂。縁のギザは実物の側面で確認"
  },
  {
    "id": "10-current",
    "value": 10,
    "material": "青銅",
    "start": 1959,
    "end": null,
    "diameter": 23.5,
    "weight": 4.5,
    "hole": false,
    "design": "鳳凰堂・縁にギザなし",
    "status": "現行",
    "source": "https://www.mof.go.jp/policy/currency/coin/general_coin/list.htm",
    "photoFront": "https://www.mof.go.jp/policy/currency/coin/general_coin/images/10.jpg",
    "photoBack": "https://www.mof.go.jp/policy/currency/coin/general_coin/images/10_reverse.jpg",
    "visualNote": "平等院鳳凰堂。縁にギザなし"
  },
  {
    "id": "50-solid",
    "value": 50,
    "material": "ニッケル",
    "start": 1955,
    "end": 1958,
    "diameter": 25,
    "weight": 5.5,
    "hole": false,
    "design": "菊・穴なし",
    "status": "旧",
    "source": "https://www.mof.go.jp/policy/currency/coin/general_coin/list.htm",
    "photoFront": "https://www.mof.go.jp/policy/currency/coin/general_coin/images/50_nickel_solid.jpg",
    "photoBack": "https://www.mof.go.jp/policy/currency/coin/general_coin/images/50_nickel_solid_reverse.jpg",
    "visualNote": "菊花、裏に分銅と50"
  },
  {
    "id": "50-nickel",
    "value": 50,
    "material": "ニッケル",
    "start": 1959,
    "end": 1966,
    "diameter": 25,
    "weight": 5,
    "hole": true,
    "design": "真上から見た菊",
    "status": "旧",
    "source": "https://www.mof.go.jp/policy/currency/coin/general_coin/list.htm",
    "photoFront": "https://www.mof.go.jp/policy/currency/coin/general_coin/images/50_holed.jpg",
    "photoBack": "https://www.mof.go.jp/policy/currency/coin/general_coin/images/50_holed_reverse.jpg",
    "visualNote": "穴と真上から見た菊"
  },
  {
    "id": "50-current",
    "value": 50,
    "material": "白銅",
    "start": 1967,
    "end": null,
    "diameter": 21,
    "weight": 4,
    "hole": true,
    "design": "菊",
    "status": "現行",
    "source": "https://www.mof.go.jp/policy/currency/coin/general_coin/list.htm",
    "photoFront": "https://www.mof.go.jp/policy/currency/coin/general_coin/images/50.jpg",
    "photoBack": "https://www.mof.go.jp/policy/currency/coin/general_coin/images/50_reverse.jpg",
    "visualNote": "穴と菊花。直径21mm"
  },
  {
    "id": "100-phoenix",
    "value": 100,
    "material": "銀",
    "start": 1957,
    "end": 1958,
    "diameter": 22.6,
    "weight": 4.8,
    "hole": false,
    "design": "鳳凰",
    "status": "旧",
    "source": "https://www.mof.go.jp/policy/currency/coin/general_coin/list.htm",
    "photoFront": "https://www.mof.go.jp/policy/currency/coin/general_coin/images/100_phoenix.jpg",
    "photoBack": "https://www.mof.go.jp/policy/currency/coin/general_coin/images/100_phoenix_reverse.jpg",
    "visualNote": "鳳凰、裏に日章と桜花"
  },
  {
    "id": "100-rice",
    "value": 100,
    "material": "銀",
    "start": 1959,
    "end": 1966,
    "diameter": 22.6,
    "weight": 4.8,
    "hole": false,
    "design": "稲穂",
    "status": "旧",
    "source": "https://www.mof.go.jp/policy/currency/coin/general_coin/list.htm",
    "photoFront": "https://www.mof.go.jp/policy/currency/coin/general_coin/images/100_rice.jpg",
    "photoBack": "https://www.mof.go.jp/policy/currency/coin/general_coin/images/100_rice_reverse.jpg",
    "visualNote": "稲穂、裏に分銅と100"
  },
  {
    "id": "100-current",
    "value": 100,
    "material": "白銅",
    "start": 1967,
    "end": null,
    "diameter": 22.6,
    "weight": 4.8,
    "hole": false,
    "design": "桜",
    "status": "現行",
    "source": "https://www.mof.go.jp/policy/currency/coin/general_coin/list.htm",
    "photoFront": "https://www.mof.go.jp/policy/currency/coin/general_coin/images/100.jpg",
    "photoBack": "https://www.mof.go.jp/policy/currency/coin/general_coin/images/100_reverse.jpg",
    "visualNote": "桜花、裏に100"
  },
  {
    "id": "500-cupronickel",
    "value": 500,
    "material": "白銅",
    "start": 1982,
    "end": 1999,
    "diameter": 26.5,
    "weight": 7.2,
    "hole": false,
    "design": "桐",
    "status": "旧",
    "source": "https://www.mof.go.jp/policy/currency/coin/general_coin/list.htm",
    "photoFront": "https://www.mof.go.jp/policy/currency/coin/general_coin/images/500cupronickel.jpg",
    "photoBack": "https://www.mof.go.jp/policy/currency/coin/general_coin/images/500cupronickel_reverse.jpg",
    "visualNote": "桐、裏に竹・橘と500"
  },
  {
    "id": "500-brass",
    "value": 500,
    "material": "ニッケル黄銅",
    "start": 2000,
    "end": 2021,
    "diameter": 26.5,
    "weight": 7,
    "hole": false,
    "design": "桐",
    "status": "旧",
    "source": "https://www.mof.go.jp/policy/currency/coin/general_coin/list.htm",
    "photoFront": "https://www.mof.go.jp/policy/currency/coin/general_coin/images/500.jpg",
    "photoBack": "https://www.mof.go.jp/policy/currency/coin/general_coin/images/500_reverse.jpg",
    "visualNote": "桐、裏に竹・橘と500"
  },
  {
    "id": "500-clad",
    "value": 500,
    "material": "バイカラー・クラッド",
    "start": 2021,
    "end": null,
    "diameter": 26.5,
    "weight": 7.1,
    "hole": false,
    "design": "桐・二色構造",
    "status": "現行",
    "source": "https://www.mof.go.jp/policy/currency/coin/general_coin/list.htm",
    "photoFront": "https://www.mof.go.jp/policy/currency/coin/general_coin/images/500_bicolorclad_obverse_1001.jpg",
    "photoBack": "https://www.mof.go.jp/policy/currency/coin/general_coin/images/500_bicolorclad_reverse_1001.jpg",
    "visualNote": "桐、裏に竹・橘と500。二色構造"
  }
];
