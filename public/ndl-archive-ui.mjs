import {accessRoute,researchTerms} from "./ndl-archive-logic.mjs";
const f=document.querySelector("#archive-route-form");
if(f){const t=document.querySelector("#archive-route-text"),l=document.querySelector("#archive-route-link");function update(){const [name,url,body]=accessRoute(f.elements.scope.value,f.elements.purpose.value);t.textContent=body;l.textContent=name;l.href=url;}f.addEventListener("change",update);update();}
const terms=document.querySelector("#archive-terms-form");
if(terms){const list=document.querySelector("#archive-terms-list"),status=document.querySelector("#archive-terms-count");terms.addEventListener("submit",e=>{e.preventDefault();const values=researchTerms(terms.elements.place.value,terms.elements.oldName.value,terms.elements.feature.value);list.replaceChildren(...values.map(v=>{const li=document.createElement("li");li.textContent=v;return li;}));status.textContent=values.length+"候補";});}
