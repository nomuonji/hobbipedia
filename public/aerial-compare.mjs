import {places,eras,tilesFor} from "./aerial-tiles.mjs";
const form=document.querySelector("#aerial-comparison");
if(form){
 const loc=form.elements.location,old=form.elements.old,newer=form.elements.newer,status=form.querySelector("[role=status]"),panel=form.querySelector(".aerial-views");
 let revision=0;
 function options(){
  const place=places.find(p=>p.id===loc.value);
  for(const s of [old,newer]){const prior=s.value;s.replaceChildren(...eras.filter(e=>!e.places||e.places.includes(place.id)).map(e=>new Option(e.label,e.id)));s.value=[...s.options].some(o=>o.value===prior)?prior:s===old?"ort_riku10":"seamlessphoto";}
  form.querySelector(".aerial-hint").textContent=place.hint;
 }
 loc.addEventListener("change",options);options();
 for(const s of [loc,old,newer])s.addEventListener("change",()=>{revision++;panel.replaceChildren();status.textContent="条件を変更しました。新旧の写真を表示してください。";});
 form.addEventListener("submit",e=>{
  e.preventDefault();const current=++revision,place=places.find(p=>p.id===loc.value),selected=[old,newer].map(s=>eras.find(e=>e.id===s.value));
  if(selected[0]===selected[1]){panel.replaceChildren();status.textContent="異なる年代を選んでください。";return;}
  panel.replaceChildren();status.textContent="国土地理院から写真を読み込んでいます。";let loaded=0,failed=0;
  for(const era of selected){
   const fig=document.createElement("figure"),cap=document.createElement("figcaption"),grid=document.createElement("div"),result=tilesFor(place,era);
   cap.textContent=era.label;grid.className="aerial-tile-grid";grid.setAttribute("role","img");grid.setAttribute("aria-label",place.name+"・"+era.label+"の航空写真。4枚の地理院タイル。");
   for(const url of result.urls){
    const cell=document.createElement("div"),img=document.createElement("img");img.alt="";img.width=256;img.height=256;img.referrerPolicy="no-referrer";
    const finish=ok=>{if(current!==revision)return;if(ok)loaded++;else{failed++;img.remove();cell.textContent="画像なし";cell.classList.add("missing-tile");}if(loaded+failed===8)status.textContent=failed?failed+"枚の画像を取得できませんでした。収録範囲外・通信エラーの可能性があります。公式地図でも確認できます。":"8枚の地理院タイルを表示しました。赤い印は比較地点です。";};
    img.addEventListener("load",()=>finish(true),{once:true});img.addEventListener("error",()=>finish(false),{once:true});cell.append(img);grid.append(cell);img.src=url;
   }
   const marker=document.createElement("span");marker.className="aerial-marker";marker.style.left=result.marker.x+"%";marker.style.top=result.marker.y+"%";marker.setAttribute("aria-hidden","true");grid.append(marker);
   fig.append(cap,grid);panel.append(fig);
  }
 });
}
