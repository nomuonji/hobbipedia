import {matches} from "./filter.mjs";
export function findTrials(hobbies,criteria={}){
 const seen=new Set(),first=[],rest=[];
 for(const h of hobbies.filter(h=>matches(h,criteria))){if(seen.has(h.category))rest.push(h);else{seen.add(h.category);first.push(h);}}
 return [...first,...rest];
}
export function normalizePlan(raw,hobbies){
 const valid=new Set(hobbies.map(h=>h.id)),seen=new Set();
 if(!Array.isArray(raw))return [];
 return raw.filter(p=>p&&valid.has(p.id)&&!seen.has(p.id)&&seen.add(p.id)).slice(0,3).map(p=>({id:p.id,done:p.done===true,verdict:["again","later","stop"].includes(p.verdict)?p.verdict:"",note:typeof p.note==="string"?p.note.slice(0,500):""}));
}

export const secondTrial={
 watercolor:"一枚目と同じ果物を、今度は白い紙の部分を残して描きます。二枚を並べて、光が当たって見える場所を探しましょう。",
 calligraphy:"前回の一文字から一画だけ選び、速さを変えて三本。気に入った一本の速さで、もう一度その字を書きます。",
 pottery:"作った小皿を食卓に置き、何を載せたくなるか考えます。次の皿で変えたい深さや縁の形を横から描いてみましょう。",
 woodworking:"整えた端材を窓辺に置き、横から光を当てます。角の丸みが影の幅にどう表れるか、端から端まで見てみましょう。",
 kintsugi:"器の写真を紙に写し、継ぎ目だけを金色と黒の二通りで描きます。元の絵柄が映えるのはどちらでしょう。",
 bonsai:"同じ鉢を三方向から眺め、幹の曲がり方を一本の線で描きます。正面にしたい角度を選び、その理由を一言残します。",
 vegetables:"同じ位置から一週間後の苗を撮ります。新しい葉はどこから出たか、前の写真に印をつけます。",
 orchids:"候補の置き場所を朝と夕方に観察します。直射日光が届く時間を記録して、品種選びの相談に持っていきましょう。",
 birdwatching:"前と同じ場所で、今度はくちばしに注目。地面をつつく、枝を探るなど、動きを動詞で三つ書き留めます。",
 astronomy:"別の日の同じ時刻に、同じ場所から月を探します。見えなければ、その日の月の出と月の入りを調べます。",
 oldmaps:"旧道が曲がる一点を選び、川や寺、坂が近くにないか新旧の地図で探します。残った目印を一つ書き込みます。",
 "local-history":"前回の地名を別の年代の地図でも探しましょう。表記と範囲の違いを、資料名と年代を添えて記録します。",
 haiku:"前の句の形容詞を一つ消し、代わりに音や物の名前を置きます。声に出して、情景が浮かぶ方を残します。",
 classics:"前回引っかかった一節の現代語訳を二つ読み、訳者によって印象が変わる言葉を一つ拾います。",
 language:"前回の一文の主語や場所を自分の暮らしに合わせて一か所変え、原文と交互に声に出します。",
 guitar:"試奏で開放弦を一本選び、指が弦に触れる位置を少し変えます。明るい音と丸い音を聴き分けてみましょう。",
 choir:"見学先の練習曲を一曲聴き、主旋律の後ろで別の声が入る瞬間を探します。見学で聴きたい箇所を控えます。",
 "film-photo":"撮った写真を三枚選び、朝から夕方へ、遠景から近景へと並べ替えます。道の印象が変わる順番を探しましょう。",
 coffee:"前回好みだった分量で二度淹れます。冷め始めたときの香りを、身近な食べ物にたとえて一言ずつ残します。",
 soba:"体験で切った麺の幅に注目。揃った部分と太い部分で、食感にどんな差があったか言葉にします。",
 coins:"同じ額面の硬貨を二枚選び、光を斜めから当てます。意匠の高い部分と摩耗した部分を見比べます。",
 walking:"選んだ区間で、今も残る道標や屋号を一つ探します。帰宅後、地図に位置と読めた文字を記します。",
 shogi:"前回解けた一手詰めで、正解の駒を動かす前に、玉の逃げ道を一つずつ指して確かめます。",
 electronics:"組み立てたキットの電源を切り、説明書の図と現物を見比べ、電池からLEDまでの経路を紙に描きます。",
 volunteer:"候補を二つ並べ、家を出る時刻から帰宅までを予定表に書き込みます。無理なく参加できる方を選びます。"
};
