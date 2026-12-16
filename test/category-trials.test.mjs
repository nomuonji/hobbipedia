import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {trials} from "../scripts/category-trials.mjs";
import {categories,hobbies} from "../data/hobbies.mjs";

const page=id=>readFile("dist/categories/"+id+"/index.html","utf8");

test("only three existing fields replace their repeated category directory",async()=>{
 const evidence={
  collect:["mame","showa-coin-catalog","www.mof.go.jp","昭和34〜41年","25mm"],
  nature:["chiyo","bird-observation-log","feederwatch.org","最多で4羽","声の主"],
  culture:["tatsu","historical-aerial-photos","www.gsi.go.jp","暗渠","www.city.shibuya.tokyo.jp"]
 };
 assert.deepEqual(Object.keys(trials).sort(),Object.keys(evidence).sort());
 for(const {id} of categories){
  const html=await page(id);
  const fields=hobbies.filter(h=>h.category===id);
  assert.equal((html.match(/data-compare="/g)||[]).length,fields.length);
  for(const h of fields)assert.ok(html.includes('data-compare="'+h.id+'"'));
  if(!evidence[id]){
   assert.ok(html.includes('class="category-grid"'));
   assert.ok(!html.includes("category-trials.css"));
   continue;
  }
  assert.ok(!html.includes('class="category-grid"'));
  assert.match(html,/<svg[^>]*role="img" aria-label="[^"]+"/);
  assert.ok(html.includes("category-trials.css"));
  const [person,guide,...terms]=evidence[id];
  for(const s of ['href="/people/'+person+'/"','href="/guides/'+guide+'/"','href="/hobbies/"',...terms]) assert.ok(html.includes(s),id+" "+s);
 }
});

test("the relative coin sizes, count sequence and diagram limits survive rendering",async()=>{
 const coins=await page("collect"),birds=await page("nature"),water=await page("culture");
 const radii=[...coins.matchAll(/<circle r="([\d.]+)" fill="#(?:8c5628|3f5a56|394e49)"/g)].map(m=>Number(m[1]));
 assert.deepEqual(radii.map(r=>r*22/radii[0]),[22,21,25]);
 assert.match(coins,/実寸ではありません/);
 assert.deepEqual([...birds.matchAll(/<dd>(\d+)羽<\/dd>/g)].map(m=>Number(m[1])),[3,2,4]);
 assert.equal((birds.match(/<path fill="#5f3b27"/g)||[]).length,9);
 assert.match(water,/実際の形や位置を再現したものではありません/);
});
