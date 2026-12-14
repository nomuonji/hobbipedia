import test from "node:test";import assert from "node:assert/strict";import {coinRows as rows} from "../data/showa-coin-guide.mjs";import {renderCoinArticle,coinCsv,ledgerCsv} from "../scripts/showa-coin-article.mjs";test("official catalog preserves distinctions and complete valid coin scope",()=>{assert.equal(rows.length,15);assert.equal(new Set(rows.map(r=>r.id)).size,15);assert.equal(rows.filter(r=>r.status==="旧").length,9);assert.deepEqual(rows.filter(r=>r.value===5&&r.start<=1949&&(r.end??9999)>=1949).map(r=>r.hole),[false,true]);assert.ok(rows.filter(r=>r.value===100).every(r=>r.diameter===22.6&&r.weight===4.8));assert.equal(coinCsv.split("\r\n").length,17);assert.ok(ledgerCsv.includes("年銘"));assert.equal((renderCoinArticle().match(/data-coin="/g)||[]).length,15);assert.ok(renderCoinArticle().includes("架空の収集例"));});

import {matchCoin,examples} from "../scripts/coin-identification.mjs";
test("year exceptions distinguish documented zero production from type range",()=>{
const find=id=>rows.find(r=>r.id===id);
assert.equal(matchCoin(find("10-ridged"),{year:"1956"}),false);
assert.equal(matchCoin(find("10-ridged"),{year:"1957"}),true);
assert.equal(matchCoin(find("5-kaisho"),{year:"1954"}),false);
assert.equal(matchCoin(find("100-rice"),{year:"1962"}),false);
assert.equal(matchCoin(find("1-al"),{year:"1968"}),false);
assert.equal(matchCoin(find("50-current"),{year:"1989",era:"showa"}),false);
assert.equal(matchCoin(find("50-current"),{year:"1989",era:"heisei"}),true);
assert.equal(matchCoin(find("50-current"),{year:"1989"}),true);
assert.equal(matchCoin(find("50-current"),{year:"1967",era:"heisei"}),false);
assert.equal(examples.length,15);
});
test("all 30 photo sources are individually identified and gallery retains original links",()=>{
const urls=rows.flatMap(r=>[r.photoFront,r.photoBack]);assert.equal(new Set(urls).size,30);
assert.ok(urls.every(u=>u.startsWith("https://www.mof.go.jp/policy/currency/coin/general_coin/images/")));
const html=renderCoinArticle();for(const u of urls)assert.ok(html.includes('href="'+u+'"'));
assert.equal((html.match(/data-photo-coin="/g)||[]).length,15);
});
