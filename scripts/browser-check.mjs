import { chromium } from "playwright";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import {mkdir} from "node:fs/promises";
const origin="http://127.0.0.1:4173";
const server=spawn(process.execPath,["scripts/preview.mjs"],{stdio:"inherit"});
let browser;
try{
 for(let i=0;i<50;i++){try{if((await fetch(origin)).ok)break;}catch{}await new Promise(r=>setTimeout(r,100));}
 browser=await chromium.launch({headless:true});
 await mkdir("qa-screenshots",{recursive:true});
 for(const width of [320,390,768,1440]){
  const page=await browser.newPage({viewport:{width,height:900}});
  const errors=[];page.on("pageerror",e=>errors.push(e.message));
  // Keep external-image fixtures active from the first navigation; lazy decoding is checked separately.
  await page.route(/^https:\/\/dl\.ndl\.go\.jp\/api\/iiif\//,r=>r.fulfill({contentType:"image/svg+xml",body:'<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="200" height="200" fill="gray"/></svg>'}));

  for(const path of ["/","/hobbies/","/hobbies/bonsai/","/discover/","/start/","/search/","/resources/","/guides/in-your-60s/","/guides/in-your-70s/","/guides/historical-aerial-photos/","/guides/showa-coin-catalog/","/guides/moonrise-direction/","/guides/ndl-digital-archive/","/guides/contour-reading/","/compare/","/equipment/","/equipment/binoculars/","/techniques/","/techniques/bird-field-mark/","/calendar/"]){
   const res=await page.goto(origin+path);assert.equal(res.status(),200,path);
   assert.ok(await page.locator("h1").isVisible(),path);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,width+" "+path+" horizontal overflow");
   if(path==="/"){assert.equal(await page.locator(".home-directory a").count(),13);assert.equal(await page.locator(".home-features a").count(),3);assert.equal(await page.locator(".home-library > a").count(),6);assert.ok(await page.evaluate(()=>document.documentElement.scrollHeight<(innerWidth<=680?6500:5600)),width+" home excessive length");assert.equal(await page.locator(".today article").count(),3);
    assert.equal(await page.locator(".people button").count(),6);
    for(const button of await page.locator(".people button,.moods button").all()){
     await button.click();
     const person=await button.getAttribute("data-person"), mood=await button.getAttribute("data-mood");
     if(person!==null){
      const scene=page.locator(".spotlight");
      assert.equal(await scene.getAttribute("data-host"),person);
      assert.ok((await scene.locator("a").innerText()).includes(await button.locator("strong").innerText()));
      await scene.locator("img").evaluate(img=>img.decode());
     }
     const rows=await page.locator(".today article").evaluateAll(els=>els.map(e=>e.dataset));
     assert.equal(new Set(rows.map(r=>r.index)).size,3);
     assert.ok(rows.every(r=>person!==null?r.host===person:mood==="all"||r.tags.split(" ").includes(mood)));
    }
    await page.locator("[data-mood=all]").click();
    const before=await page.locator(".today h2").allTextContents();
    await page.locator(".more-ideas").click();
    assert.ok((await page.locator(".today h2").allTextContents()).every(t=>!before.includes(t)));
   }
   const ids=await page.locator("[id]").evaluateAll(nodes=>nodes.map(n=>n.id));assert.equal(new Set(ids).size,ids.length,path+" duplicate IDs");
  }
  await page.goto(origin+"/people/");
  const rooms=await page.locator(".hall a").evaluateAll(links=>links.map(a=>a.pathname));
  assert.equal(new Set(rooms).size,6);
  for(const path of rooms){
   await page.goto(origin+path);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),path+" "+width);
   await page.locator(".scene img").evaluate(img=>img.decode());
   assert.equal(new Set(await page.locator(".today img").evaluateAll(els=>els.map(i=>i.src))).size,3);
   const next=await page.locator(".exchange a").getAttribute("href");
   assert.ok(rooms.includes(next)&&next!==path);
  }
  for(const [article,host] of [["historical-aerial-photos","tatsu"],["showa-coin-catalog","mame"],["moonrise-direction","rui"],["ndl-digital-archive","tatsu"],["contour-reading","tatsu"]]){
   const url="/guides/"+article+"/";
   await page.goto(origin+url);
   assert.equal(await page.locator(".field-opening svg[role=img]").count(),1);
   assert.ok(await page.locator(".field-opening svg").isVisible());
   assert.ok(await page.locator('.guide-voice a[href="/people/'+host+'/"]').isVisible());
   assert.ok(await page.locator(".guide-voice img").evaluate(img=>img.complete&&img.naturalWidth>0));
   if(width===390||width===1440)await page.screenshot({path:"qa-screenshots/field-edition-"+article+"-"+width+".png",fullPage:false});
   await page.locator('.guide-voice a[href="/people/'+host+'/"]').click();
   assert.equal(new URL(page.url()).pathname,"/people/"+host+"/");
   assert.ok(await page.locator('.room-field-editions a[href="'+url+'"]').isVisible());
  }
  await page.goto(origin+"/guides/");
  assert.equal(await page.locator(".field-guide-card svg").count(),5);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));

  await page.goto(origin+"/guides/contour-reading/");
  assert.equal(await page.locator(".contour-real-pair img[alt]").count(),2);
  const gradeForm=page.locator("#contour-grade");
  await gradeForm.locator('[name="distance"]').fill("50");
  await gradeForm.getByRole("button",{name:"平均勾配を確認"}).click();
  assert.match(await gradeForm.getByRole("status").innerText(),/20.0%（上り）/);
  await gradeForm.locator('[name="delta"]').fill("-10");
  await gradeForm.getByRole("button",{name:"平均勾配を確認"}).click();
  assert.match(await gradeForm.getByRole("status").innerText(),/-20.0%（下り）/);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  if(width===390||width===1440)await page.screenshot({path:"qa-screenshots/contour-reading-"+width+".png",fullPage:true});
  await page.goto(origin+"/guides/ndl-digital-archive/");
  assert.equal(await page.locator(".archive-specimen").count(),5);
  const ndl=page.locator("#archive-route-form");
  await ndl.locator('[name="scope"]').selectOption("onsite");
  await ndl.locator('[name="purpose"]').selectOption("save");
  assert.match(await ndl.getByRole("status").innerText(),/遠隔複写/);
  assert.equal(await ndl.locator("#archive-route-link").getAttribute("href"),"https://ndlsearch.ndl.go.jp/rnavi/plan/fulltext_copy");
  await ndl.locator('[name="scope"]').selectOption("transmission");
  assert.match(await ndl.getByRole("status").innerText(),/印刷用PDF/);
  const terms=page.locator("#archive-terms-form");
  await terms.locator('[name="place"]').fill("熊谷");
  await terms.locator('[name="oldName"]').fill("熊谷");
  await terms.locator('[name="feature"]').fill("駅");
  await terms.getByRole("button",{name:"検索語候補を作る"}).click();
  assert.equal(await terms.locator("li").count(),4);
  assert.match(await terms.locator("ul").innerText(),/熊谷 駅/);

  assert.equal(await page.locator(".archive-specimen img[alt]").count(),5);
  await page.locator(".archive-specimen img").evaluateAll(imgs=>imgs.forEach(img=>img.loading="eager"));
  await page.waitForFunction(()=>[...document.querySelectorAll(".archive-specimen img")].every(img=>img.complete&&img.naturalWidth>0));
  for(const item of await page.locator(".archive-specimen img").all())await item.evaluate(img=>img.decode());
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  if(width===390||width===1440)await page.screenshot({path:"qa-screenshots/ndl-archive-"+width+".png",fullPage:true});

  await page.goto(origin+"/guides/moonrise-direction/");
  const mf=page.locator("#moon-form");await mf.locator('[name="day"]').selectOption("2");
  assert.match(await page.locator("#moon-result").innerText(),/月の出なし/);
  assert.ok(await page.locator("#moon-bearing").isHidden());
  await mf.locator('[name="city"]').selectOption("2");
  assert.match(await page.locator("#moon-result").innerText(),/0:40、85.2/);
  assert.ok(await page.locator("#moon-bearing").isVisible());
  await mf.locator('[name="day"]').selectOption("23");
  assert.match(await page.locator("#moon-result").innerText(),/16:44、59.2/);
  const planner=page.locator("#moon-landmark-form");
  await planner.locator('[name="target"]').fill("85");
  await planner.getByRole("button",{name:"目印と比較する"}).click();
  assert.match(await planner.getByRole("status").innerText(),/正面の木.*北寄り5.0/);
  assert.equal(await planner.locator("#moon-landmark-marks rect").count(),2);
  await planner.locator('[name="angle1"]').fill("");
  await planner.locator('[name="angle2"]').fill("");
  await planner.getByRole("button",{name:"目印と比較する"}).click();
  assert.match(await planner.getByRole("status").innerText(),/目印の名前と角度/);
  if(width===390||width===1440)await page.screenshot({path:"qa-screenshots/moon-observation-"+width+".png",fullPage:true});

  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.goto(origin+"/guides/showa-coin-catalog/");
  const cf=page.locator("#coin-filter");
  await cf.locator('[name="value"]').selectOption("5");
  await cf.locator('[name="year"]').fill("1949");
  await cf.getByRole("button",{name:"候補を絞り込む"}).click();
  assert.equal(await page.locator("#coin-table tbody tr:visible").count(),2);
  await cf.locator('[name="hole"]').selectOption("false");
  await cf.getByRole("button",{name:"候補を絞り込む"}).click();
  assert.equal(await page.locator("#coin-table tbody tr:visible").count(),1);
  assert.equal(await page.locator("#coin-table tbody tr:visible").getAttribute("data-coin"),"5-diet");
  assert.match(await page.locator("#coin-table tbody tr:visible .coin-year-result").innerText(),/179,692/);
  assert.equal(await page.locator("[data-photo-coin]:visible").count(),1);
  await page.route("https://www.mof.go.jp/policy/currency/coin/general_coin/images/**",r=>r.fulfill({contentType:"image/svg+xml",body:'<svg xmlns="http://www.w3.org/2000/svg" width="144" height="144"><rect width="144" height="144" fill="gray"/></svg>'}));
  await page.locator("[data-photo-coin]:visible summary").click();
  await page.waitForFunction(()=>Array.from(document.querySelectorAll("[data-photo-coin]:not([hidden]) img")).length===2&&Array.from(document.querySelectorAll("[data-photo-coin]:not([hidden]) img")).every(x=>x.complete&&x.naturalWidth>0));
  await page.unroute("https://www.mof.go.jp/policy/currency/coin/general_coin/images/**");
  await cf.locator('[name="value"]').selectOption("10");
  await cf.locator('[name="year"]').fill("1956");
  await cf.getByRole("button",{name:"候補を絞り込む"}).click();
  assert.equal(await page.locator("#coin-table tbody tr:visible").count(),0);
  await cf.locator('[name="value"]').selectOption("50");
  await cf.locator('[name="hole"]').selectOption("true");
  await cf.locator('[name="year"]').fill("1989");
  await cf.locator('[name="era"]').selectOption("showa");
  await cf.getByRole("button",{name:"候補を絞り込む"}).click();
  assert.equal(await page.locator("#coin-table tbody tr:visible").count(),0);
  await cf.locator('[name="era"]').selectOption("heisei");
  await cf.getByRole("button",{name:"候補を絞り込む"}).click();
  assert.equal(await page.locator("#coin-table tbody tr:visible").count(),1);
  await cf.getByRole("button",{name:"全種類に戻す"}).click();
  assert.equal(await page.locator("#coin-table tbody tr:visible").count(),15);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  if(width===390||width===1440)await page.screenshot({path:"qa-screenshots/coin-catalog-"+width+".png",fullPage:true});
  await page.goto(origin+"/guides/historical-aerial-photos/");
  const compare=page.locator("#aerial-comparison");
  assert.equal(await compare.locator("img").count(),0);
  // Deterministic fixture: exercise load and failure without hammering GSI.
  await page.route("https://cyberjapandata.gsi.go.jp/xyz/**",r=>r.request().url().includes("ort_riku10")?r.fulfill({status:404,body:"missing"}):r.fulfill({contentType:"image/svg+xml",body:'<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><rect width="256" height="256" fill="gray"/></svg>'}));
  await compare.getByRole("button",{name:"新旧の写真を表示"}).click();
  await compare.getByRole("status").getByText(/4枚の画像を取得できません/).waitFor();
  assert.equal(await compare.locator(".missing-tile").count(),4);
  assert.equal(await compare.locator("img").count(),4);
  await compare.locator('[name="location"]').selectOption("osaka");
  await compare.locator('[name="old"]').selectOption("ort_1928");
  await compare.getByRole("button",{name:"新旧の写真を表示"}).click();
  await compare.getByRole("status").getByText(/8枚の地理院タイル/).waitFor();
  assert.equal(await compare.locator("img").count(),8);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  if(width===390||width===1440)await page.screenshot({path:"qa-screenshots/aerial-comparison-"+width+".png",fullPage:true});
  await page.unroute("https://cyberjapandata.gsi.go.jp/xyz/**");
  await page.goto(origin+"/hobbies/bonsai/");
  const paragraph=page.locator("#fieldnote p").last();
  const size=()=>paragraph.evaluate(p=>parseFloat(getComputedStyle(p).fontSize));
  const normal=await size();
  await page.locator(".size-switch").click();
  assert.ok(await size()>=normal*1.15);
  for(const path of ["/","/hobbies/","/guides/after-retirement/","/guides/historical-aerial-photos/","/guides/showa-coin-catalog/","/start/","/hobbies/bonsai/"]){
   await page.goto(origin+path);
   await page.waitForSelector('.size-switch[aria-pressed="true"]');
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),width+" large text overflow "+path);
  }
  await page.locator(".size-switch").click();
  assert.equal(await size(),normal);
  await page.goto(origin+"/");
  await page.locator(".issue-link").click();
  assert.equal(new URL(page.url()).pathname,"/guides/leaf-colours/");
  assert.equal(await page.locator(".folio .leaf-photo").evaluate(img=>img.naturalWidth>0),true);
  await page.locator(".folio a.btn").click();
  assert.ok(await page.locator(".opening").isVisible());
  assert.equal(await page.locator(".detail-hero img").evaluate(img=>img.naturalWidth>0),true);
  await page.goto(origin+"/hobbies/oldmaps/#town");
  const town=page.locator("#town");
  assert.ok(await town.getByRole("img",{name:/昔。/}).isVisible());
  await town.getByLabel("今の図").check();
  assert.equal(await town.getByRole("img").count(),1);
  assert.ok(await town.getByRole("img",{name:/今。/}).isVisible());
  await town.getByText("野鳥観察 →").click();
  await town.getByLabel("観察のあと").check();
  assert.ok(await town.getByRole("img",{name:/東岸/}).isVisible());
  await town.locator("summary").click();
  assert.ok(await town.locator("details p").isVisible());
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.goto(origin+"/hobbies/oldmaps/");
  assert.ok(await page.locator('#resources a[href="https://service.gsi.go.jp/map-photos/app/"]').isVisible());
  await page.goto(origin+"/");
  await page.keyboard.press("Tab");assert.equal(await page.evaluate(()=>document.activeElement.className),"skip");
  await page.keyboard.press("Enter");assert.equal(await page.evaluate(()=>document.activeElement.id),"main");
  await page.goto(origin+"/hobbies/birdwatching/");
  await page.locator('#equipment a[href="/equipment/binoculars/"]').click();
  assert.equal(new URL(page.url()).pathname,"/equipment/binoculars/");assert.ok(await page.getByRole("heading",{name:"買う前に、選び方を決める"}).isVisible());assert.equal(await page.locator(".commercial-panel").count(),0);
  assert.ok(await page.locator('a.cardlink[href="/hobbies/astronomy/"]').isVisible());
  await page.locator('a.cardlink[href="/hobbies/birdwatching/"]').click();
  await page.locator('#equipment a[href="/techniques/bird-field-mark/"]').click();
  assert.equal(new URL(page.url()).pathname,"/techniques/bird-field-mark/");
  await page.goto(origin+"/search/?q="+encodeURIComponent("双眼鏡"));
  await page.waitForFunction(()=>document.querySelectorAll(".search-result").length>0);
  assert.equal(await page.locator(".search-result").first().getAttribute("href"),"/equipment/binoculars/");
  await page.locator('#library-search select[name="type"]').selectOption("趣味");
  assert.ok(await page.locator('.search-result[href="/hobbies/birdwatching/"]').isVisible());
  assert.equal(await page.locator('.search-result[href="/equipment/binoculars/"]').count(),0);
  if(width===390){
   await page.goto(origin+"/");
   await page.locator(".menu-toggle").click();
   assert.ok(await page.locator("#secondary").isVisible());
   await page.keyboard.press("Escape");
   assert.ok(await page.locator("#primary").isHidden());
   await page.goto(origin+"/hobbies/shogi/");
   await page.locator(".trial-box a").click();
   await page.waitForSelector(".trial-result");
   assert.equal(await page.locator(".trial-result h3").first().innerText(),"将棋");
   const more=page.locator("#trial-results + button");
   for(let i=0;i<5&&await more.isVisible();i++)await more.click();
   const ids=await page.locator(".trial-result h3 a").evaluateAll(as=>as.map(a=>a.pathname));
   const {hobbies}=await (await page.request.get(origin+"/assets/hobbies.json")).json();
   assert.deepEqual(ids.sort(),hobbies.map(h=>"/hobbies/"+h.id+"/").sort());
  }
  await page.goto(origin+"/start/");
  await page.locator('#trial-form select[name="purpose"]').selectOption("create");
  await page.locator('#trial-form select[name="place"]').selectOption("home");
  await page.locator('#trial-form button[type="submit"]').click();
  await page.waitForFunction(()=>document.querySelectorAll(".trial-result").length>0);
  await page.locator(".trial-result").first().getByRole("button",{name:"体験リストに追加"}).click();
  await page.locator(".plan-card input[type=checkbox]").check();
  await page.locator(".plan-card select").selectOption("again");
  assert.equal(await page.locator(".plan-card textarea").count(),0);
  await page.reload();
  await page.waitForSelector(".plan-card select");
  assert.match(await page.locator(".plan-card .trial-instruction").innerText(),/^次に試すこと　.{10}/);
  assert.ok(await page.locator(".plan-card input[type=checkbox]").isChecked());
  assert.equal(await page.locator(".plan-card select").inputValue(),"again");
  await page.locator(".plan-card").getByRole("button",{name:"この体験を外す"}).click();
  assert.equal(await page.locator(".plan-card").count(),0);
  await page.goto(origin+"/discover/?purpose=explore");
  if(width<=680){await page.locator("#filter-jump").click();assert.equal(await page.evaluate(()=>document.activeElement.id),"result-count");}
  await page.waitForFunction(()=>document.querySelector("#result-count").textContent!=="25件の趣味");
  assert.equal(await page.locator('select[name="purpose"]').inputValue(),"explore");
  await page.locator('input[name="q"]').fill("古地図");
  await page.waitForFunction(()=>document.querySelector("#result-count").textContent==="1件の趣味");
  assert.equal(await page.locator("[data-hobby]:visible").count(),1);
  await page.locator('input[name="q"]').fill("zzz-no-match");
  await page.waitForFunction(()=>!document.querySelector("#empty").hidden);
  await page.locator('button[type="reset"]').click();
  await page.waitForFunction(()=>document.querySelector("#result-count").textContent==="25件の趣味");
  await page.locator('select[name="space"]').selectOption("garden");
  await page.waitForFunction(()=>document.querySelector("#result-count").textContent==="2件の趣味");
  assert.ok(await page.locator('[data-hobby="bonsai"]').isVisible());
  assert.ok(!(await page.locator('[data-hobby="haiku"]').isVisible()));
  await page.locator('select[name="session"]').selectOption("long");
  await page.waitForFunction(()=>!document.querySelector("#empty").hidden);
  await page.locator('button[type="reset"]').click();
  await page.waitForFunction(()=>document.querySelector("#result-count").textContent==="25件の趣味");
  for(const id of ["bonsai","haiku","coffee"])await page.locator('[data-compare="'+id+'"]').check();
  assert.ok(await page.locator('[data-compare="guitar"]').isDisabled());
  await page.locator("#compare-dock a").click();
  await page.waitForFunction(()=>document.querySelector("#compare-status").textContent==="3件を比較中");
  assert.equal(await page.locator("#comparison thead th").count(),4);assert.ok(await page.getByRole("rowheader",{name:"買う前の体験"}).isVisible());
  await page.reload();await page.waitForFunction(()=>document.querySelector("#compare-status").textContent==="3件を比較中");
  await page.locator("#clear-compare").click();
  assert.equal(await page.locator("#comparison table").count(),0);
  for(const path of ["/","/discover/","/start/","/hobbies/bonsai/","/guides/after-retirement/","/equipment/binoculars/"]){await page.goto(origin+path);await page.screenshot({path:"qa-screenshots/"+width+"-"+(path==="/"?"home":path.split("/").filter(Boolean).join("-"))+".png",fullPage:true});}
  assert.deepEqual(errors,[],width+" browser errors");
  await page.close();
 }
 console.log("Browser checks passed at 320, 390, 768 and 1440px");
}finally{if(browser)await browser.close();server.kill();}
