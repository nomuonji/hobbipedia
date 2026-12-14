import {chromium} from "playwright";
import {createRequire} from "node:module";
import {spawn} from "node:child_process";
import {writeFile} from "node:fs/promises";
const require=createRequire(import.meta.url);
const origin="http://127.0.0.1:4173";
const server=spawn(process.execPath,["scripts/preview.mjs"],{stdio:"inherit"});
let browser;const report=[];
try{
 for(let i=0;i<60;i++){try{if((await fetch(origin)).ok)break;}catch{}await new Promise(r=>setTimeout(r,100));}
 browser=await chromium.launch({headless:true});
 const routes=["/people/","/people/fumi/","/people/tatsu/","/people/chiyo/","/people/mame/","/people/sumi/","/people/rui/","/guides/leaf-colours/","/hobbies/kintsugi/","/hobbies/oldmaps/","/hobbies/haiku/","/","/hobbies/","/hobbies/bonsai/","/discover/","/start/","/compare/","/search/","/equipment/binoculars/","/techniques/bird-field-mark/","/resources/","/guides/after-retirement/","/guides/in-your-60s/","/guides/in-your-70s/","/guides/historical-aerial-photos/","/guides/showa-coin-catalog/","/guides/moonrise-direction/","/guides/ndl-digital-archive/","/guides/contour-reading/","/guides/life-story-template/","/guides/life-story-template/workbook/","/guides/bird-observation-log/","/guides/bird-observation-log/workbook/","/equipment/","/techniques/"];
 for(const width of [390,1440]){
  const page=await browser.newPage({viewport:{width,height:900}});
  await page.addInitScript(()=>localStorage.setItem("hobbipedia.compare.v1",JSON.stringify(["bonsai","haiku"])));
  for(const route of routes){
   await page.goto(origin+route);
   if(route==="/compare/")await page.waitForSelector("#comparison table");
   if(route==="/start/")await page.waitForSelector(".trial-result");
   await page.addScriptTag({path:require.resolve("axe-core/axe.min.js")});
   const result=await page.evaluate(()=>axe.run(document,{runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa"]}}));
   report.push({route,width,passes:result.passes.length,violations:result.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})),manual:result.incomplete.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))});
  }await page.close();
 }
 const violations=report.flatMap(r=>r.violations.map(v=>({route:r.route,width:r.width,id:v.id,nodes:v.nodes})));
 console.log("Accessibility checks:",report.length,"views,",violations.length,"rule violations");
 if(violations.length){console.error(JSON.stringify(violations,null,2));process.exitCode=1;}
}finally{await writeFile("reports/accessibility.json",JSON.stringify(report,null,2));if(browser)await browser.close();server.kill();}
