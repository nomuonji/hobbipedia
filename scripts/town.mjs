const views={
 oldmaps:["道が曲がる理由を探す","橋と寺を目印に、昔と今を切り替えます。水路の形はどこに残っていますか。","橋の北側を見てください。今の道が斜めに折れる場所は、昔の水路の曲がり角と重なります。水路に沿って道ができたのか、別の理由があるのか。この二枚だけでは決まりません。"],
 "local-history":["橋の名前は何を伝えるか","二枚に共通する橋の名前を探します。昔の地図には、名前に関係しそうな建物が一つあります。","昔の図には蔵、今の図には広場があります。蔵があったことと、蔵にちなんで橋が名づけられたことは別の主張です。橋の命名時の記録があれば、何を確かめたいですか。"],
 birdwatching:["一羽の移動を記録する","今の図で鳥を一羽探してください。次に「観察のあと」を選び、どこからどこへ移ったか、地名を使って伝えます。","記録例「蔵前橋の西、川の中の石から、橋の東の岸へ」。二枚から読み取れるのは位置の変化まで。魚を狙ったのか、物音に驚いたのかは想像の欄に分けます。"],
 haiku:["動いたものを一句にする","今の図から「観察のあと」に切り替えてみます。二枚の間で、何がなくなり、何が現れましたか。","作例「冬の川　鳥の去りたる　石ひとつ」。鳥の行き先を追わず、残った石を句の最後に置きました。最後の五音を「波の輪よ」に替えると、視線はどこへ移るでしょう。"]
};
function map(old,after){
 const houses=[[19,35],[68,36],[22,91],[269,131],[312,130],[74,277],[125,284],[278,282]];
 return `<svg viewBox="0 0 360 330" role="img" aria-label="${old?'昔。寺の南の水路が斜めに折れ、橋の西には蔵がある。':'今。寺の南で道が斜めに折れ、橋の西は広場。'}${after?'鳥は橋の東岸に移った。':old?'':'鳥は橋の西の石の上。'}">
 <path fill="${old?'#ecdbb7':'#e4e7cd'}" d="M0 0H360V330H0z"/>
 <path stroke="#b0b988" stroke-width="28" stroke-dasharray="3 3" d="M0 151h76M200 302h54M130 24h97"/>
 <path stroke="#fff9e9" stroke-width="13" fill="none" d="M0 84H360M0 269H360M229 0V97L180 145V330M99 0V118"/>
 ${old?'<path d="M211 0V91L162 139V214" stroke="#558e99" stroke-width="10" fill="none"/>':''}
 <path fill="#77a8ae" d="M0 182Q82 211 177 196T360 208V262Q275 228 181 247T0 233Z"/>
 <path fill="none" stroke="#d7e6d8" stroke-width="2" d="M0 195q40 13 77 13m-56 16 52 5m145-23q50-10 120 9m-106 17q42-4 88 8"/>
 ${houses.map(([x,y])=>`<g transform="translate(${x} ${y})"><path fill="#bd7454" d="M0 0h27v21H0z"/><path stroke="#814734" fill="none" d="M0 0l6 10h15l6-10M0 21l6-11m15 0 6 11"/></g>`).join('')}
 <path fill="#45584c" d="M253 30h55l9 23h-73zM257 21h47v7h-47z"/>
 <path fill="#af7047" stroke="#613f2f" stroke-width="3" d="M166 187h28v69h-28z"/>
 <path stroke="#e0b78a" stroke-width="22" stroke-dasharray="2 6" d="M180 190v64"/>
 <g fill="#233c32" font-size="16" font-weight="bold"><text x="318" y="50">寺</text><text x="201" y="180">蔵前橋</text><text x="110" y="173">${old?'蔵':'広場'}</text><text x="18" y="313">北 ↑</text></g>
 ${old?'<path fill="#69594b" d="M110 119h33v33h-33z"/>':'<circle cx="126" cy="132" r="19" fill="#b8c894"/>'}
 <ellipse cx="104" cy="232" rx="21" ry="9" fill="#566363"/>
 ${after?'<ellipse cx="105" cy="230" rx="33" ry="16" fill="none" stroke="white"/>':''}
 ${old?'':`<g transform="translate(${after?'285 201':'104 223'})"><path d="M-17 -3Q-8 -21 5 -17L9 -24L16 -22L25 -18L15 -16Q12 3 -8 -4L-21 0Z" fill="#153c38"/><circle cx="12" cy="-20" r="1.6" fill="white"/><path stroke="#243e38" stroke-width="2" d="M-2 -5V1M3 -5V1"/></g>`}
 </svg>`;
}
export function town(id){
 if(!views[id])return "";
 const [title,prompt,answer]=views[id],birds=["haiku","birdwatching"].includes(id);
 const pair=birds?["今の図","観察のあと"]:["昔の図","今の図"];
 return `<section id="town"><p class="eyebrow">小さな町の観察室　／　架空の地図</p><h2>${title}</h2><p>${prompt}</p>
 <div class="town"><fieldset><legend>図を切り替える</legend>${pair.map((v,i)=>`<label><input type="radio" name="scene" ${i?'':'checked'}> ${v}</label>`).join('')}</fieldset>
 ${map(!birds,false)}${map(false,birds)}</div>
 <details><summary>観察例を読む</summary><p>${answer}</p></details>
 <nav aria-label="同じ町を別の趣味で見る">同じ町を別の趣味で見る${Object.keys(views).filter(k=>k!==id).map(k=>`<a href="/hobbies/${k}/#town">${({oldmaps:"古地図散歩","local-history":"郷土史研究",birdwatching:"野鳥観察",haiku:"俳句"})[k]} →</a>`).join('')}</nav></section>`;
}
