import {fieldEditions} from "./field-editions.mjs";
import {features} from "../data/features.mjs";
import {resources} from "../data/resources.mjs";
import {hobbies} from "../data/hobbies.mjs";

import {cast,icon,stage,exchange,roster,bookshelf} from "./cast.mjs";
// Host, places to surface the idea, subject, image, title, first action, optional provider.
const items=[
 [0,"home hand","watercolor","watercolor","赤を使わず、赤い梨を描く","果物の明るい所を黄、影を青で描く。最後に赤を一筆だけ置くなら、どこにしますか。"],
 [1,"walk","oldmaps","walking","自宅が建つ前、ここには何が？","国土地理院の空中写真で、近くの駅を探す。線路を目印に、昔の自宅の辺りまで指で戻ってみよう。","gsi-maps","昔の空中写真を探す"],
 [2,"walk","birdwatching","birdwatching","雀の顔を、目を閉じて思い出す","目のほかに、黒い丸がもう一つ。近所で見かけたら、白い頬に注目してみてください。","wbsj-intro","野鳥の見方を知る"],
 [3,"home","coffee","coffee","同じ珈琲を、違う器で。","一度に淹れた珈琲を、薄いカップと厚い湯呑みに半分ずつ。ひと口目の香りを比べます。"],
 [4,"home hand","kintsugi","kintsugi","ひびを、金で描く","お気に入りの茶碗を紙に写し、縁から底まで一本の金色の線を引く。どちらを正面に飾りたい？"],
 [5,"night walk","astronomy","astronomy","今夜、月は見えるかな？","国立天文台の星図で場所と時刻を合わせて、月のある方角を確認。見えない時間も、別の時刻の星図と比べてみましょう。","naoj-sky","今日のほしぞらを開く"],
 [0,"walk hand","film-photo","film-photo","赤いものだけで、町を一周","郵便受け、錆びた柵、店のひさし。手持ちのカメラで三つ集めて、赤の濃さの順に並べてみる。"],
 [1,"walk","oldmaps","oldmaps","坂の上から、昔の海岸線を探す","海沿いの町で、海へ下る道が急に平らになる角を探す。古い地図の波打ち際と重なるでしょうか。","gsi-maps","地図と空中写真を開く"],
 [2,"walk","birdwatching","birdwalk","鳥の名前を知らないまま、探鳥会へ","双眼鏡を買う前に、近くの初心者向けの会を探してみる。集合場所と貸し出しの有無を先に確認。","wbsj-event","日本野鳥の会で探す"],
 [3,"home night","coins","coins","財布の中で一番の古株は？","同じ額面の硬貨を、年号を隠して古そうな順に並べる。いちばん擦れた一枚は、本当に最年長？","coins-museum","貨幣博物館をのぞく"],
 [4,"home hand","pottery","pottery","器を裏返すと、誰の仕事が見える？","食器棚から小鉢を三つ。底の輪の高さ、削り跡、釉薬が途切れたところを見比べてみる。","bunka","文化遺産オンラインで器を探す"],
 [5,"home night","classics","classics","寝る前に、百年前の短い夢を一つ","青空文庫で夏目漱石の『夢十夜』を開く。今夜は「第一夜」だけ。最後の一行から、冒頭に戻ってみる。","aozora","青空文庫で「第一夜」を読む","cards/000148/files/799_14972.html"],
 [0,"home hand","calligraphy","calligraphy","一本の線を、三つの速さで","筆ペンを右へすっと引く。次はゆっくり、最後は途中で一度休む。線のどこに時間が残るでしょう。","bunka","書の作品を探す"],
 [1,"home night","local-history","classics","最寄り駅の、昔の呼び名","国立国会図書館で地元の市町村名と「案内」を組み合わせて検索。古い旅案内の目次から馴染みの地名を探します。","ndl-digital","古い旅案内を探す"],
 [2,"home walk","birdwatching","birdsong","鳴き声で、朝の一番乗りを探す","窓を開けて、最初に聞こえた声を口まねしてみる。次の声は屋根の上から？　それとも植え込みから？","wbsj-intro","観察の手引きを見る"],
 [3,"home hand","bonsai","bonsai","小さな鉢に、山の稜線を探す","鉢植えを目の高さで眺めて、葉の輪郭だけを一筆で描く。少し横に回ると、どんな山になるでしょう。","bonsai-academy","盆栽の講座を調べる"],
 [4,"home hand","woodworking","coaster","小皿にぴったりの敷板を作る前に","厚紙を小皿よりひと回り大きく切る。丸、正方形、細長い長方形。食卓に並べて、余白を選びます。"],
 [5,"night","astronomy","stars","星座より先に、一番明るい光を探す","日が暮れたら、空の明るい点をひとつ選ぶ。今月の星空案内を開いて、見えている方角と比べよう。","naoj","国立天文台の今月の空へ"]
];
const filters=[["all","おまかせ"],["home","家で少し"],["walk","散歩のついで"],["hand","手仕事"],["night","今夜"]];
function card([who,tags,id,photo,title,body,source,action,sourcePath],i){
 const resource=resources.find(r=>r.id===source);
 const hobby=hobbies.find(h=>h.id===id);
 if(!hobby||!cast[who]||(source&&!resource?.hobbyIds.includes(id)))throw Error("Invalid outing "+title);
 return `<article data-host="${who}" data-tags="${tags}" data-index="${i}">
 <img width="412" height="412" src="/photos/${photo}.webp" alt="" loading="lazy">
 <div><div class="byline tone${who}"><a href="${cast[who].url}">${cast[who].name}</a> · ${hobby.name}</div><h2>${title}</h2><p>${body}</p>
 ${resource?`<a href="${sourcePath?new URL(sourcePath,resource.url).href:resource.url}" rel="noopener noreferrer">${action} ↗</a>`:""}
 ${id==="coins"?'<a href="/guides/showa-coin-catalog/">昭和の硬貨を見分ける図鑑 →</a>':""}${source==="gsi-maps"&&photo==="walking"?'<a href="/guides/historical-aerial-photos/">航空写真の読み方と実例 →</a>':""}<a href="/hobbies/${id}/">${hobby.name}の楽しみ方 →</a></div></article>`;
}
export const outings=`<section class="wrap outings" aria-label="今日のおすすめ">
 <div class="outing-head"><h1>今日は何しよう。</h1><a href="/people/">六人の部屋 →</a></div>
 <div class="spotlight"></div>
 <div class="people" hidden>${cast.map(c=>`<button data-person="${c.i}" aria-pressed="false">${icon(c.i)}<strong>${c.name}</strong><span>${c.interest}</span></button><template id="scene-${c.i}">${stage(c)}</template>`).join("")}</div>
 <div class="moods" hidden>${filters.map(([key,label])=>`<button data-mood="${key}" aria-pressed="${key==="all"}">${label}</button>`).join("")}</div>
 <p class="outlook" role="status">今日の三つの楽しみ</p>
 <div class="today">${items.slice(0,3).map(card).join("")}</div>
 <button class="more-ideas" hidden>別の楽しみを見る　↻</button>
 <template id="more-ideas">${items.slice(3).map((item,i)=>card(item,i+3)).join("")}</template>
 </section><script type="module" src="/assets/outings.mjs?v=cast1"></script>`;
export const rooms=`<section class="wrap rooms"><h1>六人の部屋</h1><p>気になる場所から、どうぞ。</p><div class="hall">${cast.map(c=>`<a class="tone${c.i}" href="${c.url}"><img src="/cast/${c.i}-s.webp" alt="${c.alt}" width="576" height="284" loading="lazy"><div><strong>${c.name}　／　${c.place}</strong><h2>${c.line}</h2></div></a>`).join("")}</div></section>`;
export function room(c){
 return `<article class="wrap room">${stage(c,true)}<section id="ideas"><h2>${c.name}の三つの楽しみ</h2><div class="today">${items.map((item,i)=>item[0]===c.i?card(item,i):"").join("")}</div></section>
 <section><h2>${c.place}の本棚</h2>${bookshelf(c)}</section>${Object.entries(fieldEditions).some(([,m])=>m.host===c.i)?`<section class="room-field-editions"><h2>今日の発見を、もう少し深く。</h2><div class="shelf">${Object.entries(fieldEditions).filter(([,m])=>m.host===c.i).map(([id,m])=>`<a href="/guides/${id}/"><strong>${features.find(g=>g.id===id).title} →</strong><p>${m.headline}</p></a>`).join("")}</div></section>`:""}${exchange(c)}${roster()}</article>`;
}
