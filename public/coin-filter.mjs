const form=document.querySelector("#coin-filter");
if(form){const rows=[...document.querySelectorAll("#coin-table tbody tr")],status=document.querySelector("#coin-count");
function filter(){const {value,hole,year}=Object.fromEntries(new FormData(form));let count=0;for(const row of rows){const d=row.dataset;const ok=(!value||d.value===value)&&(!hole||d.hole===hole)&&(!year||(Number(year)>=Number(d.start)&&Number(year)<=Number(d.end)));row.hidden=!ok;if(ok)count++;}status.textContent=count+"種類を表示しています。"+(count?"":" 対象範囲外または条件の読み違いを確認してください。");}
form.addEventListener("submit",e=>{e.preventDefault();filter()});form.addEventListener("reset",()=>{for(const r of rows)r.hidden=false;status.textContent="15種類を表示しています。"});}
