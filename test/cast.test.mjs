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
