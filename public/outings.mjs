const root=document.querySelector(".outings");
const shelf=root.querySelector(".today"), more=root.querySelector(".more-ideas");
const cards=[...shelf.children,...root.querySelector("#more-ideas").content.children];
const buttons=[...root.querySelectorAll("[aria-pressed]")];
const day=Math.floor((Date.now()+9*3600000)/86400000);
let active,start=0,pool=[];
function paint(){
 const shown=Array.from({length:Math.min(3,pool.length)},(_,i)=>pool[(start+i)%pool.length]);
 shelf.replaceChildren(...shown);
 const i=shown[0].dataset.host;
 const scene=root.querySelector(".spotlight");
 if(scene.dataset.host!==i){
  scene.replaceChildren(root.querySelector("#scene-"+i).content.cloneNode(true));
  scene.dataset.host=i;
 }
 for(const b of root.querySelectorAll("[data-person]"))b.classList.toggle("speaking",b.dataset.person===i);
 const status=root.querySelector(".outlook");
 status.textContent=active.dataset.person!==undefined?active.querySelector("strong").textContent+"の三つの楽しみ":((active.dataset.mood==="all"?"今日のおすすめ":active.textContent)+"　／　"+pool.length+"件中3件");
 more.textContent=pool.length>3?"別の楽しみを見る　↻":"おまかせに戻る　↩";
}
function choose(button){
 active=button;
 for(const b of buttons)b.setAttribute("aria-pressed",String(b===button));
 const {person,mood}=button.dataset;
 pool=cards.filter(c=>person!==undefined?c.dataset.host===person:mood==="all"||c.dataset.tags.split(" ").includes(mood));
 start=person!==undefined?0:(3*day+Math.floor(day/6))%pool.length;
 paint();
}
for(const b of buttons)b.onclick=()=>{
 choose(b);
 if(b.dataset.person!==undefined && root.querySelector(".spotlight").getBoundingClientRect().top<0)
  root.querySelector(".spotlight").scrollIntoView({block:"start"});
};
more.onclick=()=>{
 if(pool.length<=3)choose(root.querySelector("[data-mood=all]"));
 else{start=(start+3)%pool.length;paint();}
 const title=shelf.querySelector("h2");
 title.tabIndex=-1;title.focus({preventScroll:true});shelf.scrollIntoView({block:"start"});
};
choose(root.querySelector("[data-mood=all]"));
for(const el of root.querySelectorAll("[hidden]"))el.hidden=false;
