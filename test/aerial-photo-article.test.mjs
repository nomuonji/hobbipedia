import test from "node:test";
import assert from "node:assert/strict";
import {aerialPhotoGuide as g} from "../data/aerial-photo-guide.mjs";
import {renderAerialArticle,worksheetCsv} from "../scripts/aerial-photo-article.mjs";
test("evidence article preserves dated cases, source limits and actual worksheet",()=>{
assert.equal(g.layers.length,10);
assert.equal(g.caseStudies.length,3);
assert.equal(g.caseStudies.filter(c=>c.sourceLabel.includes("目視確認")).length,2);
assert.ok(g.caseStudies[2].sourceLabel.includes("未実施"));
assert.ok(g.caseStudies.every(c=>c.source.startsWith("https://www.gsi.go.jp/")&&c.observation&&c.question&&c.method));
const html=renderAerialArticle();
for(const id of ["quick","years","cases","reading","notes","problems","sources"])assert.ok(html.includes('id="'+id+'"'));
for(const c of g.caseStudies)assert.ok(html.includes(c.place));
assert.ok(html.includes('href="/assets/aerial-photo-research.csv" download'));
assert.ok(worksheetCsv.startsWith("\ufeff"));
assert.equal(worksheetCsv.split("\r\n")[0].split(",").length,10);
assert.equal(worksheetCsv.split("\r\n")[1].split(",").length,10);
assert.ok(html.includes("現地訪問・利用者インタビューは実施していません"));
});

import {places,eras,tilesFor} from "../scripts/aerial-tiles.mjs";
test("comparison requests the identical geographic extent in both eras and restricts 1928 coverage",()=>{
 const a=tilesFor(places[0],eras[1]),b=tilesFor(places[0],eras.at(-1));
 assert.equal(a.urls.length,4);assert.equal(new Set(a.urls).size,4);
 assert.deepEqual(a.urls.map(u=>u.match(/\/16\/\d+\/\d+/)[0]),b.urls.map(u=>u.match(/\/16\/\d+\/\d+/)[0]));
 assert.deepEqual(a.marker,b.marker);assert.ok(a.marker.x>=0&&a.marker.x<=100&&a.marker.y>=0&&a.marker.y<=100);
 assert.throws(()=>tilesFor(places[0],eras[0]));
 assert.ok(tilesFor(places[2],eras[0]).urls.every(u=>u.includes("/ort_1928/")));
 assert.ok(renderAerialArticle().includes('id="aerial-comparison"'));
});

test("conceptual diagrams and completed sample are distinguishable from actual observations",()=>{
 const html=renderAerialArticle();
 assert.equal((html.match(/class="aerial-diagram"/g)||[]).length,3);
 assert.equal((html.match(/実際の地図・写真・縮尺ではありません/g)||[]).length,3);
 assert.ok(html.includes("記入見本：東京駅東側の外濠"));
 assert.ok(html.includes("まだ分からないこと"));
});

test("each case has independent historical corroboration and a limit, not just a photo interpretation",()=>{const html=renderAerialArticle();for(const c of g.caseStudies){assert.match(c.history.url,/^https:\/\/www\.city\./);assert.ok(c.history.fact&&c.history.limit&&html.includes(c.history.date)&&html.includes(c.history.url));}assert.ok(html.includes("1976年は星置駅開業前"));assert.ok(html.includes("決定年を完了年とは扱わない"));});
