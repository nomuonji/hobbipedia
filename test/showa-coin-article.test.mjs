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

import {mintageRecords,mintageIds,columnTotals,mintageFor,mintageCsv} from "../scripts/coin-mintage.mjs";
test("Mint R6 table matches every printed row total and all 15 official column totals",()=>{assert.equal(mintageRecords.length,79);assert.equal(mintageIds.length,15);assert.equal(new Set(mintageRecords.map(r=>r.year+":"+r.era)).size,79);for(const r of mintageRecords){assert.equal(r.v.length,15);assert.equal(r.v.reduce((a,n)=>a+(n??0),0),r.total,r.year+":"+r.era);}assert.deepEqual(mintageIds.map((_,i)=>mintageRecords.reduce((a,r)=>a+(r.v[i]??0),0)),columnTotals);assert.equal(columnTotals.reduce((a,n)=>a+n,0),129534916);assert.equal(mintageCsv.split("\r\n").length,81);assert.equal(mintageFor("5-diet",1954)[0].thousands,null);assert.equal(mintageFor("5-kaisho",1954)[0].thousands,0);assert.equal(mintageFor("500-clad",2021)[0].thousands,170222);assert.equal(mintageFor("50-current",1989,"showa")[0].thousands,0);assert.equal(mintageFor("50-current",1989,"heisei")[0].thousands,245000);assert.ok(renderCoinArticle().includes("coin-mintage-1948-2024.csv"));});
test("year lookup covers both era transitions and all documented mintage",()=>{for(const r of mintageRecords)for(const [i,id] of mintageIds.entries()){assert.equal(matchCoin(rows.find(x=>x.id===id),{year:String(r.year),era:r.era}),r.v[i]>0,r.year+":"+r.era+":"+id);}assert.equal(matchCoin(rows.find(x=>x.id==="500-clad"),{year:"2025"}),true);});
