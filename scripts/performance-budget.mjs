import {readFile,readdir} from "node:fs/promises";
import {join} from "node:path";
import {gzipSync} from "node:zlib";
import assert from "node:assert/strict";
const root="dist";
const gzip=async file=>gzipSync(await readFile(file)).length;
const assets=await readdir(join(root,"assets"));
const sizes={};for(const name of assets) sizes[name]=await gzip(join(root,"assets",name));
const pages=["/","/discover/","/start/","/search/","/compare/","/hobbies/bonsai/","/resources/","/equipment/","/guides/after-retirement/","/guides/historical-aerial-photos/","/guides/showa-coin-catalog/","/guides/moonrise-direction/","/guides/ndl-digital-archive/","/guides/contour-reading/","/guides/life-story-template/","/guides/life-story-template/workbook/","/guides/bird-observation-log/","/guides/bird-observation-log/workbook/","/equipment/binoculars/"];
const common=["site.css","site.mjs","filter.mjs"];
const rows=[];
for(const route of pages){
 const file=join(root,route,"index.html");
 const html=await gzip(file);
 const extras=route==="/guides/bird-observation-log/"||route==="/guides/bird-observation-log/workbook/"?["bird-observation-ui.mjs","bird-observation-logic.mjs","field-guides.css"]:route==="/guides/life-story-template/"||route==="/guides/life-story-template/workbook/"?["life-story-ui.mjs","life-story-logic.mjs","field-guides.css"]:route==="/guides/contour-reading/"?["contour-ui.mjs","contour-logic.mjs"]:route==="/guides/ndl-digital-archive/"?["ndl-archive-ui.mjs","ndl-archive-logic.mjs"]:route==="/guides/moonrise-direction/"?["moonrise-ui.mjs","moonrise-data.mjs","moonrise-observation.mjs"]:route==="/guides/showa-coin-catalog/"?["coin-filter.mjs","coin-identification.mjs","coin-mintage.mjs"]:route==="/guides/historical-aerial-photos/"?["aerial-compare.mjs","aerial-tiles.mjs"]:route==="/search/"?["search-ui.mjs","search.mjs","search.json"]:route==="/start/"?["journey-ui.mjs","journey.mjs","hobbies.json"]:["/discover/","/compare/"].includes(route)?["hobbies.json"]:[];
 const fieldIcon=route==="/guides/life-story-template/"?await gzip(join(root,"cast","3-icon.webp")):route==="/guides/bird-observation-log/"?await gzip(join(root,"cast","2-icon.webp")):route==="/guides/contour-reading/"?await gzip(join(root,"cast","1-icon.webp")):route==="/guides/ndl-digital-archive/"?await gzip(join(root,"cast","1-icon.webp")):route==="/guides/moonrise-direction/"?await gzip(join(root,"cast","5-icon.webp")):route==="/guides/historical-aerial-photos/"?await gzip(join(root,"cast","1-icon.webp")):route==="/guides/showa-coin-catalog/"?await gzip(join(root,"cast","3-icon.webp")):0;
 const transferred=html+fieldIcon+(route==="/"?sizes["outings.mjs"]+Math.max(...await Promise.all(Array.from({length:6},(_,i)=>gzip(join(root,"cast",i+"-s.webp")))))+(await Promise.all(Array.from({length:6},(_,i)=>gzip(join(root,"cast",i+"-icon.webp"))))).reduce((a,b)=>a+b,0):0)+[...new Set([...common,...extras])].reduce((n,a)=>n+(sizes[a]??0),0);
 assert.ok(html<=60*1024,route+" HTML budget "+html);
 assert.ok(transferred<=100*1024,route+" total gzip budget "+transferred);
 rows.push({route,htmlGzipBytes:html,estimatedInitialGzipBytes:transferred});
}
assert.ok(sizes["site.css"]<=16*1024,"CSS budget");
assert.ok(sizes["site.mjs"]<=12*1024,"common JavaScript budget");
const {writeFile}=await import("node:fs/promises");
await writeFile("reports/performance-budget.json",JSON.stringify({method:"gzip estimate, not field Core Web Vitals",budgets:{html:61440,total:102400,css:16384,commonJs:12288},assets:sizes,pages:rows},null,2));
console.log("Gzip budgets passed",JSON.stringify(rows));
