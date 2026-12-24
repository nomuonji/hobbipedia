import {readdir,readFile,stat} from "node:fs/promises";
import {join,resolve,relative} from "node:path";
import assert from "node:assert/strict";
import {clusters} from "../data/editorial-plan.mjs";
import {verifiedSitemapLastmod} from "./seo.mjs";
const root=resolve("dist"),origin=(process.env.SITE_URL||"").replace(/\/$/,"");
async function walk(dir){const entries=await readdir(dir,{withFileTypes:true});return(await Promise.all(entries.map(e=>e.isDirectory()?walk(join(dir,e.name)):[join(dir,e.name)]))).flat();}
const files=(await walk(root)).filter(p=>p.endsWith(".html"));
const pages=new Map(await Promise.all(files.map(async file=>["/"+relative(root,file).replace(/index\.html$/,""),await readFile(file,"utf8")])));
const manifest=JSON.parse(await readFile("reports/page-manifest.json","utf8"));
assert.equal(pages.size,manifest.length);assert.equal(new Set(manifest.map(p=>p.path)).size,manifest.length);
const titles=new Set(),descs=new Set(),indexed=[];
for(const p of manifest){
 const html=pages.get(p.path);assert.ok(html,p.path);
 assert.match(html,/<html lang="ja">/);assert.equal((html.match(/<h1[ >]/g)||[]).length,1,p.path);assert.match(html,/<main\b[^>]*\bid="main"[^>]*>/);
 assert.ok(p.title&&p.description);assert.ok(!titles.has(p.title),"duplicate title "+p.title);titles.add(p.title);
 if(p.indexed){assert.ok(origin);assert.ok(!descs.has(p.description),"duplicate indexed description "+p.path);descs.add(p.description);indexed.push(origin+p.path);}
 assert.ok(html.includes('<meta name="robots" content="'+(p.indexed?"index,follow":"noindex,follow")+'">'),p.path);
 if(origin){assert.ok(html.includes('<link rel="canonical" href="'+origin+p.path+'">'),p.path);}else{assert.ok(!html.includes('rel="canonical"'));assert.ok(!p.indexed);}
 for(const m of html.matchAll(/(?:href|src)="(\/[^"#?]*)(?:[?#][^"]*)?"/g)){
 const target=join(root,m[1]);const s=await stat(target).catch(()=>null);assert.ok(s,p.path+": "+m[1]);if(s.isDirectory())assert.ok(await stat(join(target,"index.html")).catch(()=>null));
 }
 for(const m of html.matchAll(/href="#([^"]+)"/g)){assert.ok(html.includes('id="'+m[1]+'"'),p.path+" fragment "+m[1]);}
 const jsonld=[...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1]));
 assert.equal(jsonld.length>0,p.indexed,p.path);
 for(const j of jsonld.filter(j=>j["@type"]==="BreadcrumbList"))for(const item of j.itemListElement)assert.ok(pages.has(item.item.slice(origin.length)),item.item);
}
if(origin){
 const sitemap=await readFile(join(root,"sitemap.xml"),"utf8");
 assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]).sort(),indexed.sort());
 const rows=[...sitemap.matchAll(/<url><loc>(.*?)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?<\/url>/g)];
 assert.equal(rows.length,indexed.length,"sitemap rows");
 const actual=rows.filter(m=>m[2]).map(m=>[m[1],m[2]]).sort();
 const expected=manifest.filter(p=>p.indexed).map(p=>[origin+p.path,verifiedSitemapLastmod(p.path,pages.get(p.path),origin)]).filter(([,day])=>day).sort();
 assert.deepEqual(actual,expected,"only exact verified versions have lastmod");
 console.log("Verified sitemap lastmod:",JSON.stringify(actual),"undated:",rows.length-actual.length);
}
else assert.ok(!(await stat(join(root,"sitemap.xml")).catch(()=>null)));
const queryOwners=new Map();
for(const c of clusters){assert.equal(pages.has(c.url),c.status!=="planned",c.id);for(const q of c.queries){assert.ok(!queryOwners.has(q),q+" duplicate cluster");queryOwners.set(q,c.url);}for(const url of c.links)assert.ok(pages.has(url.split("?")[0]),c.id+" "+url);}
const search=JSON.parse(await readFile(join(root,"assets/search.json"),"utf8"));
assert.equal(new Set(search.map(x=>x.url)).size,search.length);
for(const x of search)assert.ok(pages.has(x.url),x.url);
console.log("Verified",pages.size,"pages,",indexed.length,"indexable,",search.length,"search records and",clusters.length,"editorial clusters");

const catalog=JSON.parse(await readFile("dist/assets/hobbies.json","utf8"));
const exercises=new Set();
for(const h of catalog.hobbies){
 const page=pages.get("/hobbies/"+h.id+"/");
 const heading=page.match(/<section id="fieldnote">.*?<h2>([^<]+)<\/h2>/)?.[1];
 assert.ok(heading&&!exercises.has(heading),h.id+" missing or repeated exercise");
 exercises.add(heading);
}
for(const html of pages.values())for(const [,path] of html.matchAll(/href="([^"]+)#town"/g)){
 assert.ok(pages.get(path)?.includes('id="town"'),"Broken map link "+path);
}

const coffeePage=pages.get("/equipment/coffee-dripper/");assert.ok(coffeePage);assert.match(coffeePage,/id="coffee-choice"/);for(const code of ["VDR-01-T","SSD-200-B","SSD-360-B"])assert.ok(coffeePage.includes(code));assert.match(coffeePage,/杯数と実用容量は同じ指標ではありません/);assert.ok(!coffeePage.includes('class="commercial-panel"'));for(const [path,html] of pages)if(path!=="/equipment/coffee-dripper/")assert.ok(!html.includes('id="coffee-choice"'),path);
