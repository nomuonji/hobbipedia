import {grade} from "./contour-logic.mjs";
const form=document.querySelector("#contour-grade");
if(form){const out=document.querySelector("#contour-result");form.addEventListener("submit",e=>{e.preventDefault();if(!form.checkValidity())return;const v=grade(Number(form.elements.delta.value),Number(form.elements.distance.value));out.textContent="平均勾配："+v.toFixed(1)+"%（"+(v>0?"上り":v<0?"下り":"標高差なし")+"）";});}
