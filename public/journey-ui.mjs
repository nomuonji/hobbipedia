import {secondTrial,findTrials,normalizePlan} from "./journey.mjs";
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
 let limit=6;
 const requested=new URLSearchParams(location.search).get("try");
 const more=btn("",()=>{
  const firstNew=limit;
  limit+=6;
  renderResults();
  results.children[firstNew]?.focus();
 });
 results.after(more);
 function renderPlan(){
  list.replaceChildren();
  if(!plan.length){list.append(el("p","気になる候補を3件まで追加できます。","empty-plan"));save();return;}
  for(const [i,p] of plan.entries()){
   const h=hobbies.find(h=>h.id===p.id),card=el("article","","plan-card");
   card.append(el("p","TRIAL 0"+(i+1)+" / "+h.duration,"eyebrow"));
   const title=el("h3");title.append(link(h));card.append(title,el("p",h.trial,"plan-instruction"),el("p","準備： "+h.tools),el("p","確認： "+h.consider,"micro"));
   const done=el("label","","done-label"),box=el("input");box.type="checkbox";box.checked=p.done;box.addEventListener("change",()=>change(p.id,{done:box.checked}));done.append(box,document.createTextNode(" 体験した"));card.append(done);
   const label=el("label","試したあとの気持ち","plan-label"),select=el("select");for(const [v,t] of [["","まだ決めていない"],["again","もう一度やりたい"],["later","条件が整えば続けたい"],["stop","自分には合わなかった"]]){const option=el("option",t);option.value=v;select.append(option);}select.value=p.verdict;select.addEventListener("change",()=>change(p.id,{verdict:select.value}));label.append(select);card.append(label);
   const next=el("p","","trial-instruction");
   function suggest(){
    next.hidden=!select.value;
    next.textContent=select.value==="again"?"次に試すこと　"+secondTrial[h.id]:
     select.value==="later"?"続ける前に確認　"+h.burden:select.value==="stop"?h.alternative:"";
   }
   select.addEventListener("change",suggest);suggest();card.append(next);
   const note=el("label","気づいたこと・次に確認すること（任意）","plan-label"),input=el("textarea");input.maxLength=500;input.rows=3;input.value=p.note;input.addEventListener("input",()=>change(p.id,{note:input.value}));note.append(input);card.append(note);
   card.append(btn("この体験を外す",()=>{plan=plan.filter(x=>x.id!==p.id);renderPlan();renderResults();},"plain-action"));list.append(card);
  }save();
 }
 function renderResults(){
  const criteria=Object.fromEntries(new FormData(form));
  const candidates=findTrials(hobbies,criteria);results.replaceChildren();
  const index=candidates.findIndex(h=>h.id===requested);
  if(index>0)candidates.unshift(...candidates.splice(index,1));
  const count=Math.min(limit,candidates.length);
  status.textContent=candidates.length+"件中 "+count+"件を表示"+(plan.length===3?"（リストは満杯です。入れ替えるにはリストから1件外してください）":"");
  more.hidden=count===candidates.length;
  more.textContent="次の"+Math.min(6,candidates.length-count)+"件を見る ↓";
  if(!count){
   const empty=el("div","","empty");
   empty.append(el("p","該当する趣味がありません。条件を一つ外すと、次の候補があります。"));
   for(const [key,value] of Object.entries(criteria)){
    if(!value)continue;
    const n=findTrials(hobbies,{...criteria,[key]:""}).length;
    const field=form.elements.namedItem(key);
    if(n)empty.append(btn("「"+field.selectedOptions[0].text+"」を外す（"+n+"件）",()=>{
     field.value="";form.requestSubmit();
    }));
   }
   if(!empty.querySelector("button"))empty.firstChild.textContent="この組み合わせに合う趣味はありません。条件を選び直してください。";
   empty.append(btn("全件を見る",()=>form.reset()));
   results.append(empty);return;
  }
  for(const h of candidates.slice(0,count)){
   const c=el("article","","trial-result"),title=el("h3");title.append(link(h));c.append(el("p",h.duration+" / "+places[h.place],"eyebrow"),title,el("p",h.appeal),el("p",h.trial,"trial-instruction"));
   c.tabIndex=-1;
   const why=el("p",["purpose","place","cost","session"].filter(k=>criteria[k]).map(k=>({purpose:purposes,place:places,cost:costs,session:sessions})[k][criteria[k]]).join(" / ")||"条件指定なし・異なる分野を優先","match-reason");c.append(why);
   const already=plan.some(p=>p.id===h.id);const add=btn(already?"追加済み":"体験リストに追加",()=>{if(plan.length<3&&!plan.some(p=>p.id===h.id)){plan.push({id:h.id,done:false,verdict:"",note:""});renderPlan();renderResults();feedback.focus();}});add.disabled=already||plan.length>=3;c.append(add);results.append(c);
  }
 }
 form.addEventListener("submit",e=>{e.preventDefault();limit=6;renderResults();status.focus();});
 form.addEventListener("reset",()=>requestAnimationFrame(()=>{limit=6;renderResults();status.focus();}));
 document.querySelector("#print-plan").addEventListener("click",()=>window.print());
 renderPlan();renderResults();
 if(location.hash==="#trial-status")status.focus();
}catch{document.querySelector("#trial-status").textContent="読み込めませんでした。趣味図鑑からお探しください。";}
