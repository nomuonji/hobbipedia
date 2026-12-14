import {matchCoin} from "./coin-identification.mjs";
const form=document.querySelector("#coin-filter");
if(form){
 const rows=[...document.querySelectorAll("#coin-table tbody tr")],photos=[...document.querySelectorAll("[data-photo-coin]")],status=document.querySelector("#coin-count");
 function filter(){
  const params=Object.fromEntries(new FormData(form));const shown=new Set();
  for(const row of rows){const d=row.dataset;const ok=matchCoin({...d,id:d.coin},params);row.hidden=!ok;if(ok)shown.add(d.coin);}
  for(const card of photos)card.hidden=!shown.has(card.dataset.photoCoin);
  status.textContent=shown.size+"種類を表示しています。"+(shown.size?"":" 対象範囲外、年銘の読み違い、製造枚数0の可能性を確認してください。");
 }
 form.addEventListener("submit",e=>{e.preventDefault();filter()});
 form.addEventListener("reset",()=>{for(const r of [...rows,...photos])r.hidden=false;status.textContent=rows.length+"種類を表示しています。";});
 for(const detail of document.querySelectorAll(".coin-photo-detail")){
  detail.addEventListener("toggle",()=>{if(!detail.open||detail.dataset.loaded)return;detail.dataset.loaded="true";
   for(const link of detail.querySelectorAll("[data-photo]")){const img=document.createElement("img");img.src=link.dataset.photo;img.alt=link.closest("article").querySelector("h3").textContent+"・"+link.dataset.side;img.width=144;img.height=144;img.referrerPolicy="no-referrer";img.addEventListener("error",()=>img.remove(),{once:true});link.prepend(img);}
  });
 }
}
