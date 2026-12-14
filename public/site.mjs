import {matches,compareIds} from "./filter.mjs";
const key="hobbipedia.compare.v1";
let selected=[];
try{const raw=JSON.parse(localStorage.getItem(key)||"[]");if(Array.isArray(raw))selected=raw.filter(x=>typeof x==="string").slice(0,3);}catch{}
let data;
async function load(){if(!data){const response=await fetch("/assets/hobbies.json");if(!response.ok)throw Error("data unavailable");data=await response.json();}return data;}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(selected));}catch{}};
function sync(){document.querySelectorAll("[data-compare]").forEach(el=>{el.checked=selected.includes(el.dataset.compare);el.disabled=selected.length>=3&&!el.checked;});let dock=document.querySelector("#compare-dock");if(!dock){dock=document.createElement("div");dock.id="compare-dock";const a=document.createElement("a");a.href="/compare/";dock.append(a);document.body.append(dock);}dock.hidden=selected.length===0||location.pathname==="/compare/";dock.firstChild.textContent="比較する（"+selected.length+" / 3） →";}
document.querySelectorAll("[data-compare]").forEach(el=>el.addEventListener("change",()=>{if(el.checked&&selected.length<3)selected.push(el.dataset.compare);else if(!el.checked)selected=selected.filter(x=>x!==el.dataset.compare);save();sync();}));sync();
const filters=document.querySelector("#filters");
if(filters){try{const {hobbies}=await load();const params=new URLSearchParams(location.search);for(const input of filters.elements)if(input.name&&params.has(input.name))input.value=params.get(input.name);function update(){const criteria=Object.fromEntries(new FormData(filters));const ids=new Set(hobbies.filter(h=>matches(h,criteria)).map(h=>h.id));document.querySelectorAll("[data-hobby]").forEach(e=>e.hidden=!ids.has(e.dataset.hobby));document.querySelector("#result-count").textContent=ids.size+"件の趣味";document.querySelector("#empty").hidden=ids.size>0;const p=new URLSearchParams(Object.entries(criteria).filter(([,v])=>v));history.replaceState(null,"",location.pathname+(p.size?"?"+p:""));}filters.addEventListener("input",update);filters.addEventListener("reset",()=>requestAnimationFrame(update));filters.addEventListener("submit",e=>e.preventDefault());update();}catch{document.querySelector("#result-count").textContent="検索データを読み込めませんでした。全件を表示しています。";}}
const compare=document.querySelector("#compare-form");
if(compare){try{const {hobbies,costs,places,purposes,spaces,sessions}=await load();const inputs=[...compare.querySelectorAll("select")];selected=compareIds(selected,hobbies);function render(){inputs.forEach((s,i)=>{s.value=selected[i]||"";for(const o of s.options)o.disabled=o.value!==s.value&&selected.includes(o.value);});const target=document.querySelector("#comparison");target.replaceChildren();document.querySelector("#compare-status").textContent=selected.length?selected.length+"件を比較中":"趣味を選択してください。";if(!selected.length)return;const hs=selected.map(id=>hobbies.find(h=>h.id===id));const table=document.createElement("table");const caption=table.createCaption();caption.textContent="趣味の比較（編集上の目安）";const head=table.createTHead().insertRow();const add=(tr,tag,value,scope)=>{const cell=document.createElement(tag);cell.textContent=value;if(scope)cell.scope=scope;tr.append(cell);return cell;};add(head,"th","比較項目","col");for(const h of hs){const th=add(head,"th","","col");const a=document.createElement("a");a.href="/hobbies/"+h.id+"/";a.textContent=h.name;th.append(a);}const rows=[["準備の負担",h=>costs[h.cost]],["活動場所",h=>places[h.place]],["楽しみ方",h=>h.purposes.map(p=>purposes[p]).join("・")],["必要な場所",h=>spaces[h.space]],["試す時間",h=>h.duration],["続ける費用",h=>h.ongoing],["負担",h=>h.burden],["道具",h=>h.tools],["買う前の体験",h=>h.trial],["先に買わないもの・注意",h=>h.avoid],["最初の一歩",h=>h.first],["長期の楽しみ",h=>h.long],["確認事項",h=>h.consider]];const body=table.createTBody();for(const [label,fn] of rows){const tr=body.insertRow();add(tr,"th",label,"row");hs.forEach(h=>add(tr,"td",fn(h)));}const actions=document.createElement("div");
actions.className="actions";
for(const h of hs){
 const tryLink=document.createElement("a");
 tryLink.className="btn outline";
 tryLink.href="/start/?try="+h.id+"#trial-status";
 tryLink.textContent=h.name+"を試す →";
 actions.append(tryLink);
}
target.append(actions,table);}
compare.addEventListener("change",()=>{selected=compareIds(inputs.map(s=>s.value).filter(Boolean),hobbies);save();render();});document.querySelector("#clear-compare").addEventListener("click",()=>{selected=[];save();render();});render();}catch{document.querySelector("#compare-status").textContent="比較データを読み込めませんでした。";}}

const jump=document.querySelector("#filter-jump");if(jump)jump.addEventListener("click",()=>{const result=document.querySelector("#result-count");result.focus({preventScroll:true});document.querySelector(".finder-results").scrollIntoView({block:"start"});});

const menu=document.querySelector(".menu-toggle");
if(menu){
 const header=menu.closest("header");
 function toggle(open){
  header.classList.toggle("expanded",open);
  menu.setAttribute("aria-expanded",String(open));
  menu.textContent=open?"閉じる ×":"メニュー ＋";
 }
 menu.hidden=false;
 header.classList.add("compact");
 menu.onclick=()=>toggle(!header.classList.contains("expanded"));
 header.addEventListener("keydown",event=>{
  if(event.key==="Escape"&&header.classList.contains("expanded")){toggle(false);menu.focus();}
 });
}

const resize=document.querySelector(".size-switch");
if(resize){
 const preference="hobbipedia.large";
 function setSize(on){
  document.documentElement.classList.toggle("large-print",on);
  resize.setAttribute("aria-pressed",String(on));
  resize.textContent=on?"標準に戻す":"文字を大きく";
 }
 try{setSize(localStorage.getItem(preference)==="1");}catch{}
 resize.hidden=false;
 resize.onclick=()=>{
  const on=resize.getAttribute("aria-pressed")!=="true";
  setSize(on);
  try{localStorage.setItem(preference,on?"1":"0");}catch{}
 };
}
