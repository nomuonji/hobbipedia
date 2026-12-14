export const story={
 id:"leaf-colours",type:"読みもの",title:"一本の木から、何色拾えるか。",
 description:"いつもの桜の下で落ち葉を集めて、自分だけの色見本を作る。紙一枚から始める、ひと月の観察。",
 keywords:"落ち葉 紅葉 散歩 桜 色見本 観察 水彩画",url:"/guides/leaf-colours/"
};
const selections=[
 ["kintsugi","金継ぎ","ひびを、金で描く","金色の継ぎ目が走る白い茶碗"],
 ["oldmaps","古地図散歩","坂道の先の海","瓦屋根の間から海が見える石段"],
 ["birdwatching","野鳥観察","雀の顔を覚える","手すりにとまる雀の頬の黒い斑点"],
 ["watercolor","水彩画","洋梨に、赤を重ねる","赤い洋梨の水彩と絵具箱"]
];
export const photos=new Map(selections.map(([id,,,alt])=>[id,alt]));
const coverImage='<img class="leaf-photo" width="912" height="608" fetchpriority="high" src="/photos/leaves.webp" alt="緑、黄、朱、えび茶へと、色の順に落ち葉を広げる手">';
export const cover=`<section class="hero wrap issue">
 <a class="issue-link" href="${story.url}">
  <div class="issue-copy"><p>巻頭特集　色を集める</p>
  <h1><span>一本の木から、</span><span>何色拾えるか。</span></h1>
  <p class="standfirst">近所の桜に、ひと月通ってみる。</p>
  <span class="read-story">特集を読む　↗</span></div>${coverImage}
 </a></section>
 <section class="wrap picks"><div class="pick-head"><h2>今日の寄り道</h2><a href="/hobbies/">趣味一覧へ →</a></div>
 <div class="pick-grid">${selections.slice(0,3).map(([id,name,title])=>`<a href="/hobbies/${id}/"><img loading="lazy" src="/photos/${id}.webp" width="621" height="621" alt=""><span>${name}</span><h3>${title}</h3></a>`).join('')}</div>
 <div class="routes"><a href="/discover/">条件から趣味を探す →</a><a href="/hobbies/oldmaps/#town">絵地図で遊ぶ →</a></div></section>`;
export const essay=`<article class="wrap folio">
 <p class="eyebrow">巻頭特集　／　色を集める</p><h1>${story.title}</h1>
 <p class="lead">桜の木を一本、花のない季節に待ち合わせ場所にしてみる。持ち物は白い紙と、鉛筆を一本。</p>
 ${coverImage}
 <div class="prose">
 <h2>一枚目は、いちばん地味な葉を。</h2>
 <p>赤い葉を探しに行くと、足元の茶色がみんな同じに見えてくる。そこで、最初の一枚だけは茶色に決めておく。次に、その葉よりほんの少し赤いものを探す。二枚を白い紙に置いたら、今度は二枚の間に入りそうな色を探す。</p>
 <p>三枚目がなかなか決まらない。片方に寄せると赤く、もう一方に寄せると黄色く見える。その迷った一枚を、今日の真ん中にする。</p>
 <h2>色の名前を、台所で探す。</h2>
 <p>木の下で、葉を拾える場所なら五枚ほど並べてみよう。持ち帰れない場所なら、落ちている葉をそのまま撮って、家で写真を並べる。枝についた葉はそのままに。</p>
 <p>「薄い茶」「濃い茶」と書いてみて、翌週の自分に伝わりそうになければ、台所にあるものの名前を借りる。たとえば、こんな具合に。</p>
 <ol class="samples">${[["#787535","抹茶の粉"],["#c59a35","からし"],["#cc622b","干し柿"],["#983729","小豆の皮"],["#54322d","焦げたカラメル"]].map(([color,label])=>`<li><i style="background:${color}"></i>${label}</li>`).join('')}</ol>
 <p class="micro">名付け方の一例。色見本は画面上で作ったイメージです。</p>
 <h2>同じ木に、あと三度。</h2>
 <p>紙を四つに折って、一週間に一列ずつ使う。写真なら同じ向き、同じ時間帯で。違う木の葉が混じりそうなら、拾った場所も小さく描いておく。風の強い日の一列にだけ、違う形が混じるかもしれない。</p>
 <p>葉が一枚もなかった日は、空欄に日付だけを入れる。それがこの木の冬の始まりか、掃除の直後だったか。来週、もう一度通りたくなる理由ができた。</p>
 <figure><img loading="lazy" src="/photos/watercolor.webp" width="621" height="621" alt="絵具箱と洋梨の水彩画"><figcaption>次は絵具で。気に入った一色を、紙の端で作ってみる。</figcaption></figure>
 <a class="btn primary" href="/hobbies/watercolor/">水彩画の始め方へ →</a>
 <p class="micro">表紙と挿絵には生成画像を使用しています。</p></div></article>`;

const openings={
 kintsugi:"茶碗の縁から底まで、金の線を指で追うつもりで眺めます。正面からは稲妻に見えた一本が、器を少し回すと山の稜線に見えてくる。手元の器の写真に線を描き足して、どの角度から見た線を残したいか決めてみましょう。",
 oldmaps:"海へ下る坂道を、昔の地図の上でもう一度歩きます。今は海が見えるだけの曲がり角が、かつての波打ち際だったら？　古い図に描かれた海岸線と今の道が交わる場所を一つ探して、次の散歩の折り返し地点にします。",
 birdwatching:"目を閉じて、雀の横顔を描いてみてください。黒い点はいくつありましたか。上の絵を見直すと、目の少し下、白い頬にも墨を置いたような丸があります。今度は頬の丸から描き始めると、二枚目はどれくらい雀に近づくでしょう。",
 watercolor:"洋梨のいちばん赤いところに、指先ほどの紙片を当てます。残った色だけを眺めると、黄や緑が意外に広い。まずその色を薄く置き、乾いてから赤を重ねてみてください。二色の境目をどこに残すかで、果実の丸みが変わります。"
};
export function opening(id){
 const entry=selections.find(s=>s[0]===id);
 return entry?`<section class="opening"><h2>${entry[2]}</h2><p>${openings[id]}</p></section>`:"";
}
