import {findTrials,normalizePlan} from "./journey.mjs";
const app=document.querySelector("#trial-app");
if(app)try{
 const response=await fetch("/assets/hobbies.json");if(!response.ok)throw Error("data");
 const {hobbies,places,purposes,costs,sessions}=await response.json();
 const key="hobbipedia.trials.v1";
 let plan=[],persistent=true;
 try{plan=normalizePlan(JSON.parse(localStorage.getItem(key)||"[]"),hobbies);}catch{persistent=false;}
 const form=document.querySelector("#trial-form"),results=document.querySelector("#trial-results"),list=document.querySelector("#trial-plan"),status=document.querySelector("#trial-status"),feedback=document.querySelector("#plan-status");
 const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e;};
 const save=()=>{try{localStorage.setItem(key,JSON.stringify(plan));}catch{persistent=false;}const message=persistent?plan.length+"件の体験をこの端末に保存":"端末への保存が利用できません。この画面でのみ保持します。";if(feedback.textContent!==message)feedback.textContent=message;};
 const btn=(label,fn,cls="btn outline")=>{const e=el("button",label,cls);e.type="button";e.addEventListener("click",fn);return e;};
 const link=(h)=>{const a=el("a",h.name);a.href="/hobbies/"+h.id+"/";return a;};
 const change=(id,patch)=>{plan=plan.map(p=>p.id===id?{...p,...patch}:p);save();};
 function renderPlan(){
  list.replaceChildren();
  if(!plan.length){list.append(el("p","気になる候補を3件まで追加できます。","empty-plan"));save();return;}
  for(const [i,p] of plan.entries()){
   const h=hobbies.find(h=>h.id===p.id),card=el("article","","plan-card");
   card.append(el("p","TRIAL 0"+(i+1)+" / "+h.duration,"eyebrow"));
   const title=el("h3");title.append(link(h));card.append(title,el("p",h.trial,"plan-instruction"),el("p","準備： "+h.tools),el("p","確認： "+h.consider,"micro"));
   const done=el("label","","done-label"),box=el("input");box.type="checkbox";box.checked=p.done;box.addEventListener("change",()=>change(p.id,{done:box.checked}));done.append(box,document.createTextNode(" 体験した"));card.append(done);
   const label=el("label","試したあとの気持ち","plan-label"),select=el("select");for(const [v,t] of [["","まだ決めていない"],["again","もう一度やりたい"],["later","条件が整えば続けたい"],["stop","自分には合わなかった"]]){const option=el("option",t);option.value=v;select.append(option);}select.value=p.verdict;select.addEventListener("change",()=>change(p.id,{verdict:select.value}));label.append(select);card.append(label);
   const note=el("label","気づいたこと・次に確認すること（任意）","plan-label"),input=el("textarea");input.maxLength=500;input.rows=3;input.value=p.note;input.addEventListener("input",()=>change(p.id,{note:input.value}));note.append(input);card.append(note);
   card.append(btn("この体験を外す",()=>{plan=plan.filter(x=>x.id!==p.id);renderPlan();renderResults();},"plain-action"));list.append(card);
  }save();
 }
 function renderResults(){
  const criteria=Object.fromEntries(new FormData(form));
  const candidates=findTrials(hobbies,criteria);results.replaceChildren();
  status.textContent=candidates.length+"件の候補"+(candidates.length>6?"（最初の6件を表示）":"");
  if(!candidates.length){results.append(el("p","条件に合う趣味がありません。条件を一つずつ変更してください。","empty"));return;}
  for(const h of candidates.slice(0,6)){
   const c=el("article","","trial-result"),title=el("h3");title.append(link(h));c.append(el("p",h.duration+" / "+places[h.place],"eyebrow"),title,el("p",h.appeal),el("p",h.trial,"trial-instruction"));
   const why=el("p",["purpose","place","cost","session"].filter(k=>criteria[k]).map(k=>({purpose:purposes,place:places,cost:costs,session:sessions})[k][criteria[k]]).join(" / ")||"条件指定なし・異なる分野を優先","match-reason");c.append(why);
   const already=plan.some(p=>p.id===h.id);const add=btn(already?"追加済み":"体験リストに追加",()=>{if(plan.length<3&&!plan.some(p=>p.id===h.id)){plan.push({id:h.id,done:false,verdict:"",note:""});renderPlan();renderResults();feedback.focus();}});add.disabled=already||plan.length>=3;c.append(add);results.append(c);
  }
 }
 form.addEventListener("submit",e=>{e.preventDefault();renderResults();});
 form.addEventListener("reset",()=>requestAnimationFrame(renderResults));
 document.querySelector("#print-plan").addEventListener("click",()=>window.print());
 renderPlan();renderResults();
}catch{document.querySelector("#trial-status").textContent="読み込めませんでした。趣味図鑑からお探しください。";}
