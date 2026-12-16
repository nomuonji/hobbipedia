// Original observation diagrams for three existing category entrances.
// The labels below each picture remain text and give the complete exercise without JS.
import {guideVoice} from "./cast.mjs";

const coins = [
  {label:"5円", diameter:22, fill:"#d69f42", edge:"#8c5628"},
  {label:"今の50円", diameter:21, fill:"#bcc7c5", edge:"#3f5a56"},
  {label:"旧50円", diameter:25, fill:"#8ca09d", edge:"#394e49"}
];

function rims() {
  // All three outer diameters share a single scale and baseline. No currency art.
  return coins.map(({diameter,fill,edge},i)=>{
    const r=diameter*2.25;
    return `<g transform="translate(${66+i*132} ${134-r})">
      <circle r="${r}" fill="${edge}"/><circle r="${r-2}" fill="${fill}"/>
      <circle r="${r-7}" fill="none" stroke="${edge}" stroke-dasharray="1 4" stroke-width="2"/>
      <path d="M${-r+4} 0H${r-4}" stroke="#2b3630" stroke-width="2"/>
      <path d="M${-r+10} -4l-6 4 6 4M${r-10} -4l6 4-6 4" fill="none" stroke="#2b3630" stroke-width="2"/>
    </g>`;
  }).join("")+'<path d="M4 135H392" stroke="#655239" stroke-width="2"/>';
}

function branch(x,spots){
  const bird=`<path fill="#5f3b27" d="M-14 0l-12 6 11-15c2-7 9-10 15-10 4-12 19-9 19 2l7 3-8 3C16 5 1 8-14 0Z"/>
    <path fill="#fcf3df" d="M-8 0q11 1 11-13 4-8 12-3 2 14-11 18Z"/>
    <path fill="#bc7845" d="M-18 0Q-10-22 4-14Q-3-4-18 0Z"/>
    <circle cx="12" cy="-20" r="2" fill="#fcf3df"/><circle cx="10" cy="-11" r="2.5" fill="#37271e"/>
    <path d="M-3 3v5M4 3v5" stroke="#46341f" stroke-width="2"/>`;
  return `<g transform="translate(${x} 0)">
    <rect x="2" y="3" width="128" height="133" rx="12" fill="#dceade"/>
    <path d="M3 56Q35 53 64 56T129 56M3 109Q35 107 68 109T129 109" stroke="#584731" stroke-width="4"/>
    <path d="M8 56L20 35M120 109l-10-20" stroke="#584731" stroke-width="2"/>
    <path d="M13 46Q1 37 6 29Q18 32 13 46M113 93Q112 78 126 82Q124 91 113 93" fill="#56844e"/>
    ${spots.map(([x,y,dir])=>`<g transform="translate(${x} ${y}) scale(${dir} 1)">${bird}</g>`).join("")}
  </g>`;
}

const waterSection=`
  <rect x="2" y="5" width="188" height="137" rx="9" fill="#deebec"/>
  <rect x="206" y="5" width="188" height="137" rx="9" fill="#deebec"/>
  <path d="M2 76h50l10 38h67l11-38h50v66H2ZM206 76h188v66H206Z" fill="#c9aa79"/>
  <path d="M2 75h50l10 39h67l11-39h50M206 75h188" stroke="#463c35" stroke-width="4" fill="none"/>
  <path d="M16 73V41h26v32M149 73V29h30v44M222 73V33h35v40M341 73V46h33v27" fill="#93634d"/>
  <path d="M21 52h15m-15 10h15M155 40h18m-18 12h18m-18 11h18M229 44h21m-21 12h21M348 56h19m-19 9h19" stroke="#fff9d1" stroke-width="5"/>
  <path d="M54 88q10-3 21 0t21 0t21 0t19 0l-8 24H63Z" fill="#226d8a"/>
  <path d="M253 125V90h95v35Z" fill="#fffdf0" stroke="#3c4340" stroke-width="5"/>
  <path d="M256 105q11-3 22 0t22 0t22 0t23 0v17h-89Z" fill="#226d8a"/>
  <path d="M72 99h17m5 5h21m160 10h18m9 0h24" stroke="#e8f6fa" stroke-width="3"/>`;

export const trials={
  collect:{
    title:"収集・鑑賞｜5円玉と50円玉、大きいのはどっち？",
    question:"5円玉と50円玉、<span>大きいのはどっち？</span>",
    description:"財布から、穴のある硬貨を2枚。直径を見比べるのに、ものさしは要りません。",
    picture:rims(),
    alt:"下のふちをそろえた直径の比較。小さい順に今の50円、5円、旧50円。",
    labels:coins.map(c=>[c.label,c.diameter+"mm"]),
    caption:"直径の比を示す模式図。画面上の大きさは実寸ではありません。",
    lead:"いまの5円玉のほうが1mm大きい。",
    body:`<p>5円玉の上に50円玉を重ねて、手前のふちをぴったり合わせます。向こう側に金色の細い三日月が出たら、それが直径の差です。</p>
      <p>上の50円玉のほうが大きかったら、年号を見てください。昭和34〜41年の穴あき50円玉は直径25mm。昭和42年からは21mmです。</p>`,
    credit:'<a href="https://www.mof.go.jp/policy/currency/coin/general_coin/list.htm">財務省の写真と寸法で確かめる</a>',
    proceed:'<a href="/guides/showa-coin-catalog/">穴のない50円玉も見てみる →</a>'
  },
  nature:{
    title:"自然観察｜野鳥を数えるとき、同じ鳥を二度足さないコツ",
    question:"枝のスズメ、全部で9羽？",
    description:"同じ枝を3回見たら、3羽、2羽、4羽。野鳥観察のノートにどんな一行を残すか、絵で試してみましょう。",
    picture:branch(0,[[34,48,1],[95,48,-1],[70,101,1]])+
      branch(132,[[95,48,-1],[31,101,-1]])+
      branch(264,[[34,48,1],[95,48,1],[31,101,1],[93,101,-1]]),
    alt:"同じ枝にいるスズメの練習図。8時に3羽、8時5分に2羽、8時10分に4羽。",
    labels:[["8:00","3羽"],["8:05","2羽"],["8:10","4羽"]],
    caption:"同じ場所を5分おきに眺めたときの例。実際の観察記録ではありません。",
    lead:"同時に見えたのは、最多で4羽。",
    body:`<p>8時の3羽も、8時5分の2羽も、最後の4羽に混じっていたかもしれません。「9羽来た」とは書かず、一度にいちばん多く見えた時刻と数を残します。</p>
      <p class="trial-note">朝のメモ例<br>8時10分、池のほとり。<br>枝にスズメが4羽。茂みからも声がした。</p>
      <p>声の主が別の鳥だとわからなければ、数に足さず、聞こえた場所を書きます。</p>`,
    credit:'数え方の参考：<a href="https://feederwatch.org/detailed-instructions/">Project FeederWatch の観察方法（英語）</a>',
    proceed:'<a href="/guides/bird-observation-log/">鳥の姿と声を記録するノートを開く →</a>'
  },
  culture:{
    title:"歴史・文化｜昔の航空写真に写る渋谷川はどこへ？",
    question:"写真から消えた川は、どこへ？",
    description:"渋谷駅の北側。1936年ごろの航空写真に見えた川が、2009年には見当たりません。空の上から、今度は地面の下へ。",
    picture:waterSection,
    alt:"地面を横から切った説明図。左は地上に水面が見える川、右は地面の下に流れを通す暗渠。",
    labels:[["上から見える","地上の川"],["地面の下を流れる","暗渠（あんきょ）"]],
    caption:"水の通り道を横から見た模式図。渋谷川の実際の形や位置を再現したものではありません。",
    lead:"水面が見えないだけでは、川を埋めたとは言えません。",
    body:`<p><a href="https://www.gsi.go.jp/common/000187374.pdf#page=1">国土地理院の新旧写真（PDF）</a>の下段で、左右の赤い楕円を見比べてみてください。写真でわかるのは、水面が見えなくなったことまでです。</p>
      <p><a href="https://www.city.shibuya.tokyo.jp/kankyo/shuhen-machizukuri/koremade-torikumi/shibuya_public03.html">渋谷区の解説</a>を開くと、川の通り道を東へ移し、地下に通す工事が進んだとあります。昔の川の線が、そのまま今の地下に続くわけでもないのです。</p>
      <p>自分の町なら、メモを二つに。「写真で見えたもの」と「町の資料でわかったこと」。後ろの欄は、わかるまで空けておきます。</p>`,
    credit:"",
    proceed:'<a href="/guides/historical-aerial-photos/">自分の町の航空写真を探す →</a>'
  }
};

export function categoryTrial(c){
  const t=trials[c.id];
  if(!t)return "";
  const cells=t.labels.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
  return `<article class="wrap category-trial">
    <p class="eyebrow">FIELD ${c.no}　／　${c.name}</p>
    <h1>${t.question}</h1>
    <p class="trial-open">${t.description}</p>
    <div class="trial-pair">
      <figure>
        <svg viewBox="0 0 396 148" role="img" aria-label="${t.alt}">${t.picture}</svg>
        <dl class="trial-labels">${cells}</dl>
        <figcaption>${t.caption}</figcaption>
      </figure>
      <div class="trial-copy">
        <p class="trial-lead">${t.lead}</p>
        ${t.body}
        ${t.credit?'<p class="trial-credit">'+t.credit+'</p>':""}
        <p class="trial-route">${t.proceed}</p>
      </div>
    </div>
    ${guideVoice("field-"+c.id)}
  </article>`;
}
