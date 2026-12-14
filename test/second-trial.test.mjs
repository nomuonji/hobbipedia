import test from "node:test";
import assert from "node:assert/strict";
import {hobbies} from "../data/hobbies.mjs";
import {secondTrial} from "../scripts/journey.mjs";
test("Every trial has a distinct follow-up after a positive verdict",()=>{
 assert.deepEqual(Object.keys(secondTrial).sort(),hobbies.map(h=>h.id).sort());
 assert.equal(new Set(Object.values(secondTrial)).size,hobbies.length);
 for(const h of hobbies)assert.notEqual(secondTrial[h.id],h.trial);
});
