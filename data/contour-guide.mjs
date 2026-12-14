export const contourGuide={
  "id": "contour-reading",
  "title": "地形図の等高線の読み方｜坂・谷・尾根を見分ける街の観察帖",
  "lead": "いつもの坂道は、地図ではどんな形に見えるのでしょう。路地のタツと一緒に、等高線から土地の起伏を読み解き、歩く前に地形を想像してみましょう。",
  "thesis": "等高線は同じ高さを結ぶ線。高さの間隔と横の距離を分け、線の形から尾根・谷を読み、断面図で確かめる。",
  "sections": [
    [
      "線の間隔を読む",
      "2万5千分1地形図では主曲線は10m、計曲線は50mごとです。平坦地には補助曲線も使われます。地図の縮尺・図式を先に確認し、線を数えるだけで標高を決めないようにします。"
    ],
    [
      "坂を断面で想像する",
      "同じ標高差なら線が密な斜面ほど急です。横の距離と高さの差を区別して、地図から平均勾配を求めてみます。途中に階段や段差があるかは地図だけでは確定できません。"
    ],
    [
      "谷と尾根を見分ける",
      "数字で高い方向を確認してから曲線の突き出しを見ると、谷と尾根を区別しやすくなります。谷は高い方へ、尾根は低い方へ張り出します。閉曲線も周囲の数字と照合します。"
    ],
    [
      "実際の町で確かめる",
      "国土地理院の沼田市の教材では、段丘の上に市街地があり、川沿いの低い土地に鉄道が通っています。陰影起伏図や断面図を併用すると、土地利用と地形の関係を考えられます。"
    ],
    [
      "散歩の前に記録する",
      "出発前に地図で気になる坂を二つ探し、予想と確認したことを別々に記録します。地図の勾配は歩道の状態や通行可否を保証しないので、現地で無理をしないようにします。"
    ]
  ],
  "cases": [
    [
      "坂を読む",
      "oldmaps",
      "walking"
    ],
    [
      "段丘を調べる",
      "local-history",
      "oldmaps"
    ],
    [
      "地形を写真に残す",
      "film-photo",
      "walking"
    ]
  ],
  "action": "地理院地図の断面図を作り、いつもの坂の高低差を調べる。",
  "ids": [
    "oldmaps",
    "walking",
    "local-history",
    "film-photo"
  ],
  "sourceIds": [
    "gsi-maps"
  ]
};
export const lessons=[
  {
    "id": "gentle",
    "title": "ゆるやかな坂",
    "distance": 250,
    "delta": 10,
    "answer": "4%",
    "detail": "水平距離250mで10m上がるため、平均勾配は4%。"
  },
  {
    "id": "steep",
    "title": "短い急坂",
    "distance": 50,
    "delta": 10,
    "answer": "20%",
    "detail": "同じ10mの高低差でも水平距離50mなら20%。"
  },
  {
    "id": "long",
    "title": "長い坂",
    "distance": 400,
    "delta": 20,
    "answer": "5%",
    "detail": "20m上がる長い坂でも平均勾配は5%。"
  }
];
export const sources=[
  [
    "国土地理院・主曲線",
    "https://www.gsi.go.jp/KIDS/map-sign-tizukigou-2022-syukyokusen.htm"
  ],
  [
    "国土地理院・計曲線",
    "https://www.gsi.go.jp/KIDS/map-sign-tizukigou-2022-keikyokusen.htm"
  ],
  [
    "国土地理院・地図のQ&A（Q3.3）",
    "https://www.gsi.go.jp/kohokocho/FAQ3.html"
  ],
  [
    "国土地理院・尾根と谷を読み解く",
    "https://www.gsi.go.jp/CHIRIKYOUIKU/one_tani.html"
  ],
  [
    "国土地理院・断面図の使い方",
    "https://maps.gsi.go.jp/help/intro/kinolist/4-danmen.html"
  ],
  [
    "国土地理院・土地の高さを知る",
    "https://maps.gsi.go.jp/help/intro/school/tochi.html"
  ],
  [
    "国土地理院・沼田市の事例",
    "https://maps.gsi.go.jp/help/intro/school/gis.html"
  ],
["沼田市・河岸段丘","https://www.city.numata.gunma.jp/kanko/dankyu/1001806.html"],
["2016年・河岸段丘地域における鉄道ルート・駅に関する考察","https://kyoai.repo.nii.ac.jp/record/157/files/2016-nakamaki.pdf#page=8"],
["国土地理院・沼田の陰影起伏図と標準地図","https://www.gsi.go.jp/bousaichiri/bousaichiri41003.html"]
];
