import test from "node:test";
import assert from "node:assert/strict";
import {cast,voices} from "../scripts/cast.mjs";
import {hobbies} from "../data/hobbies.mjs";
test("every hobby has a unique line and every host can be reached by following the conversations",()=>{
 assert.deepEqual(Object.keys(voices).sort(),hobbies.map(h=>h.id).sort());
 assert.equal(new Set(Object.values(voices).map(([,text])=>text)).size,hobbies.length);
 const seen=new Set();
 let current=cast[0];
 while(!seen.has(current)){
  assert.ok(Object.values(voices).some(([i])=>i===current.i));
  seen.add(current);
  current=cast[current.friend];
 }
 assert.equal(current,cast[0]);
 assert.equal(seen.size,6);
});

import {reading,guideVoice} from "../scripts/cast.mjs";
import {fieldEditions,fieldOpening,fieldCard} from "../scripts/field-editions.mjs";
import {features} from "../data/features.mjs";
test("field editions use their assigned host, a unique meaningful subject illustration and a real article",()=>{
 const visuals=[];
 for(const [id,m] of Object.entries(fieldEditions)){
  const g=features.find(x=>x.id===id);assert.ok(g,id);
  assert.equal(reading[id][0],m.host);
  const html=fieldOpening(g,guideVoice);
  assert.match(html,/<svg[^>]*role="img"[^>]*aria-label="[^"]+"/);
  assert.ok(html.includes('href="'+cast[m.host].url+'"'));
  assert.ok(html.includes('href="'+(m.href||('#'+m.anchor))+'"'));
  if(m.showHostInLead){assert.ok(html.includes('/cast/'+m.host+'-icon.webp'));assert.ok(html.includes(m.hostName));}
  assert.ok(html.includes("実物の再現ではありません"));
  assert.equal((html.match(/<h1>/g)||[]).length,1);
  const card=fieldCard(g,cast);
  assert.ok(card.includes(cast[m.host].name));
  visuals.push(card.match(/<svg[\s\S]*?<\/svg>/)[0]);
 }
 assert.equal(new Set(visuals).size,visuals.length);
});
