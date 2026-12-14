export const moonGuide={
  "id": "moonrise-direction",
  "title": "月の出の方角は毎日違う？｜3都市の暦で月を探す観察帖",
  "lead": "いつもの屋根から月が出ると思ったら、今日は違う場所にいた。国立天文台の暦を手がかりに、月の出る方向を見比べてみましょう。",
  "thesis": "真東を基準に、同じ場所・同じ目印から月の出の方向を記録する。",
  "sections": [
    [
      "方位角を読む",
      "北を0度として東回りに角度を測ります。真東は90度で、それより小さい値は東より北寄りです。地図の上で東を探し、窓から見える屋根の位置と照らし合わせましょう。"
    ],
    [
      "一か月の変化を見る",
      "東京の2026年12月の計算値を使います。月が地平線から出る時刻と、建物や山を越えて実際に見える時刻は異なります。数字の差を観察で確認しましょう。"
    ],
    [
      "三都市を比較する",
      "札幌、東京、那覇の同じ日の数値を並べると、地域によって月の出の時刻や角度が違うことが分かります。観察地の緯度・経度に合った値を国立天文台で調べます。"
    ],
    [
      "月の形だけで決めない",
      "月の出る方向は月の赤緯と観察地に関係します。満月は太陽とほぼ反対側にあるため夕方ごろ昇りますが、いつも真東から出るわけではありません。正確な方向は暦で調べましょう。"
    ],
    [
      "一週間記録する",
      "安全な同じ場所から観察し、暦の値と実際の見え方を分けて記録します。雲で見えない日にも日付と天候を書き、次の日に比べる目印を一つ決めましょう。"
    ]
  ],
  "cases": [
    [
      "月を待つ",
      "astronomy",
      "walking"
    ],
    [
      "地図で東を探す",
      "oldmaps",
      "astronomy"
    ],
    [
      "写真と記録を残す",
      "film-photo",
      "astronomy"
    ]
  ],
  "action": "自分の地域の月の出を調べ、同じ場所から観察する。",
  "ids": [
    "astronomy",
    "walking",
    "oldmaps",
    "film-photo"
  ],
  "sourceIds": [
    "naoj",
    "naoj-sky"
  ]
};
export const cities=[{"name":"札幌","source":"https://eco.mtk.nao.ac.jp/koyomi/dni/2026/m0012.html","days":[{"day":1,"time":"23:34","angle":83.8},{"day":2,"time":null,"angle":null},{"day":3,"time":"0:44","angle":92.6},{"day":4,"time":"1:51","angle":101.1},{"day":5,"time":"2:58","angle":109.1},{"day":6,"time":"4:06","angle":116.2},{"day":7,"time":"5:12","angle":122.2},{"day":8,"time":"6:17","angle":126.7},{"day":9,"time":"7:17","angle":129.2},{"day":10,"time":"8:10","angle":129.6},{"day":11,"time":"8:54","angle":127.9},{"day":12,"time":"9:31","angle":124.3},{"day":13,"time":"10:01","angle":119.2},{"day":14,"time":"10:26","angle":113.1},{"day":15,"time":"10:47","angle":106.1},{"day":16,"time":"11:07","angle":98.5},{"day":17,"time":"11:26","angle":90.5},{"day":18,"time":"11:46","angle":82.3},{"day":19,"time":"12:08","angle":74},{"day":20,"time":"12:34","angle":66.1},{"day":21,"time":"13:07","angle":59.2},{"day":22,"time":"13:50","angle":53.9},{"day":23,"time":"14:47","angle":51.3},{"day":24,"time":"15:58","angle":52.1},{"day":25,"time":"17:19","angle":56.4},{"day":26,"time":"18:42","angle":63.3},{"day":27,"time":"20:03","angle":71.7},{"day":28,"time":"21:20","angle":80.7},{"day":29,"time":"22:32","angle":89.8},{"day":30,"time":"23:42","angle":98.6},{"day":31,"time":null,"angle":null}]},{"name":"東京","source":"https://eco.mtk.nao.ac.jp/koyomi/dni/2026/m1312.html","days":[{"day":1,"time":"23:45","angle":84.4},{"day":2,"time":null,"angle":null},{"day":3,"time":"0:49","angle":92.3},{"day":4,"time":"1:51","angle":99.9},{"day":5,"time":"2:52","angle":107},{"day":6,"time":"3:54","angle":113.3},{"day":7,"time":"4:56","angle":118.5},{"day":8,"time":"5:56","angle":122.4},{"day":9,"time":"6:54","angle":124.6},{"day":10,"time":"7:46","angle":125},{"day":11,"time":"8:33","angle":123.5},{"day":12,"time":"9:13","angle":120.5},{"day":13,"time":"9:47","angle":116.1},{"day":14,"time":"10:17","angle":110.6},{"day":15,"time":"10:43","angle":104.4},{"day":16,"time":"11:08","angle":97.6},{"day":17,"time":"11:32","angle":90.4},{"day":18,"time":"11:58","angle":82.9},{"day":19,"time":"12:25","angle":75.5},{"day":20,"time":"12:57","angle":68.5},{"day":21,"time":"13:36","angle":62.4},{"day":22,"time":"14:24","angle":57.8},{"day":23,"time":"15:24","angle":55.7},{"day":24,"time":"16:34","angle":56.5},{"day":25,"time":"17:51","angle":60.2},{"day":26,"time":"19:08","angle":66.2},{"day":27,"time":"20:23","angle":73.6},{"day":28,"time":"21:33","angle":81.7},{"day":29,"time":"22:39","angle":89.8},{"day":30,"time":"23:43","angle":97.7},{"day":31,"time":null,"angle":null}]},{"name":"那覇","source":"https://eco.mtk.nao.ac.jp/koyomi/dni/2026/m4812.html","days":[{"day":1,"time":null,"angle":null},{"day":2,"time":"0:40","angle":85.2},{"day":3,"time":"1:37","angle":92.3},{"day":4,"time":"2:33","angle":99.1},{"day":5,"time":"3:29","angle":105.5},{"day":6,"time":"4:25","angle":111.1},{"day":7,"time":"5:22","angle":115.7},{"day":8,"time":"6:19","angle":119},{"day":9,"time":"7:14","angle":120.9},{"day":10,"time":"8:07","angle":121.2},{"day":11,"time":"8:54","angle":119.9},{"day":12,"time":"9:37","angle":117.2},{"day":13,"time":"10:16","angle":113.3},{"day":14,"time":"10:50","angle":108.4},{"day":15,"time":"11:22","angle":102.8},{"day":16,"time":"11:52","angle":96.6},{"day":17,"time":"12:21","angle":90},{"day":18,"time":"12:52","angle":83.3},{"day":19,"time":"13:26","angle":76.6},{"day":20,"time":"14:04","angle":70.3},{"day":21,"time":"14:48","angle":64.9},{"day":22,"time":"15:41","angle":60.9},{"day":23,"time":"16:44","angle":59.2},{"day":24,"time":"17:53","angle":60},{"day":25,"time":"19:06","angle":63.4},{"day":26,"time":"20:18","angle":68.8},{"day":27,"time":"21:26","angle":75.4},{"day":28,"time":"22:30","angle":82.7},{"day":29,"time":"23:30","angle":90},{"day":30,"time":null,"angle":null},{"day":31,"time":"0:27","angle":97.1}]}];
