export const fullMoonSource="https://eco.mtk.nao.ac.jp/koyomi/yoko/2026/rekiyou263.html";
export const seasonal=[
  {
    "season": "春",
    "date": "2026-03-03",
    "full": "20:38",
    "rise": "17:28",
    "angle": 81.4,
    "source": "https://eco.mtk.nao.ac.jp/koyomi/dni/2026/m1303.html"
  },
  {
    "season": "夏",
    "date": "2026-06-30",
    "full": "08:57",
    "rise": "19:33",
    "angle": 123.6,
    "source": "https://eco.mtk.nao.ac.jp/koyomi/dni/2026/m1306.html"
  },
  {
    "season": "秋",
    "date": "2026-09-27",
    "full": "01:49",
    "rise": "17:35",
    "angle": 80.1,
    "source": "https://eco.mtk.nao.ac.jp/koyomi/dni/2026/m1309.html"
  },
  {
    "season": "冬",
    "date": "2026-12-24",
    "full": "10:28",
    "rise": "16:34",
    "angle": 56.5,
    "source": "https://eco.mtk.nao.ac.jp/koyomi/dni/2026/m1312.html"
  }
];
export function bearingPoint(angle,cx=150,cy=135,r=102){if(!Number.isFinite(angle)||angle<0||angle>=360)throw RangeError("bearing");const a=angle*Math.PI/180;return {x:cx+r*Math.sin(a),y:cy-r*Math.cos(a)};}
export function relativeEast(angle){if(!Number.isFinite(angle)||angle<0||angle>180)throw RangeError("east horizon");const d=Math.round((angle-90)*10)/10;return d===0?"真東":Math.abs(d).toFixed(1)+"° "+(d<0?"北寄り":"南寄り");}
export function closestLandmark(target,points){if(!Number.isFinite(target)||target<0||target>180)throw RangeError("target");const valid=points.filter(p=>p.label.trim()&&Number.isFinite(p.angle)&&p.angle>=0&&p.angle<=180);if(!valid.length)return null;return valid.map(p=>({...p,difference:Math.round((target-p.angle)*10)/10})).sort((a,b)=>Math.abs(a.difference)-Math.abs(b.difference))[0];}
