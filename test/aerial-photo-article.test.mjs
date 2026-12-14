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
