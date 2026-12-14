import {searchLibrary} from "./search.mjs";
const form=document.querySelector("#library-search");
if(form){const status=document.querySelector("#library-status"),target=document.querySelector("#library-results");try{
const r=await fetch("/assets/search.json");if(!r.ok)throw Error("index");const entries=await r.json();
const params=new URLSearchParams(location.search);form.elements.q.value=params.get("q")||"";form.elements.type.value=params.get("type")||"";
function render(){const q=form.elements.q.value.trim(),type=form.elements.type.value;const matches=searchLibrary(entries,q,type);target.replaceChildren();status.textContent=q||type?matches.length+"件の検索結果":"キーワードを入力してください。";const params=new URLSearchParams();if(q)params.set("q",q);if(type)params.set("type",type);history.replaceState(null,"",location.pathname+(params.size?"?"+params:""));for(const item of matches){const a=document.createElement("a");a.href=item.url;a.className="search-result";const meta=document.createElement("span");meta.className="eyebrow";meta.textContent=item.type;const h=document.createElement("h2");h.textContent=item.title;const p=document.createElement("p");p.textContent=item.description;a.append(meta,h,p);target.append(a);}}
form.addEventListener("submit",e=>{e.preventDefault();render();});form.elements.type.addEventListener("change",render);render();
}catch{status.textContent="検索データを読み込めませんでした。趣味図鑑をご利用ください。";}}
