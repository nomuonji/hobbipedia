import {createHash} from "node:crypto";
export function breadcrumbs(path,labels){
 const parts=path.split("/").filter(Boolean);
 if(!parts.length||path==="/404.html")return [];
 const result=[{url:"/",name:"ホーム"}];
 let url="/";for(const part of parts){url+=part+"/";if(labels[url])result.push({url,name:labels[url]});}
 return result;
}
export function schemaFor(path,title,description,origin,crumbs,indexed){
 if(!origin||!indexed)return [];
 const base={"@context":"https://schema.org"};
 const out=[{...base,"@type":"WebPage","@id":origin+path+"#page",url:origin+path,name:title,description,inLanguage:"ja",isPartOf:{"@id":origin+"/#website"}}];
 if(path==="/")out.push({...base,"@type":"WebSite","@id":origin+"/#website",url:origin+"/",name:"余暇図鑑",alternateName:"Hobbipedia",inLanguage:"ja"});
 if(crumbs.length>1)out.push({...base,"@type":"BreadcrumbList",itemListElement:crumbs.map((c,i)=>({"@type":"ListItem",position:i+1,name:c.name,item:origin+c.url}))});
 return out;
}
export function safeJson(value){return JSON.stringify(value).replace(/</g,"\\u003c");}

// Only exact, substantively revised category versions from merged PR #12 (2026-12-16).
// Production requires the public full HTML SHA. The existing CI fixture origin uses the
// same version's full HTML with only generated head origin and analytics normalized.
const sitemapLastmodProof = {
 "/categories/collect/": { date: "2026-12-16", raw: "4b8df8dc28e1811ad90fc78977dbdae2f47e0921e17360d398bcecb69010d1bd", normalized: "55d29f02ed04185b075d9057966095d8f1ab2054a2bb6ad6068528f28b35af0f" },
 "/categories/nature/": { date: "2026-12-16", raw: "298fc29ba03ee5b14fb4993d5698af066cb7d5891f2a2d310677811e9cab8f8f", normalized: "58d3e5971725e0d7bdc4717563a905023df7e1369ac85b019bda01d6df681a19" },
 "/categories/culture/": { date: "2026-12-16", raw: "29e6a56ed026e92e96a7e5d54a0c76f81a042615469844a5e231c08140737d59", normalized: "9de861717d84731c9cc3fc7511eb3d31f717a812662eae44162cf7049fd3a489" },
};
const sha256=text=>createHash("sha256").update(text).digest("hex");
export function verifiedSitemapLastmod(path,html,origin){
 const proof=sitemapLastmodProof[path];
 if(!proof||!origin||!html.includes('<meta name="robots" content="index,follow">')||!html.includes('<link rel="canonical" href="'+origin+path+'">'))return null;
 if(origin==="https://hobbipedia.antonbase.com")return sha256(html)===proof.raw?proof.date:null;
 if(origin!=="https://example.invalid")return null;
 // layout's origin-dependent canonical, structured data and OGP are in head;
 // analyticsMarkup is empty on non-production hosts. Preserve every body byte.
 const end=html.indexOf("</head>");
 if(end<0)return null;
 const normalized=html.slice(0,end).split(origin).join("https://origin.invalid")+html.slice(end);
 return sha256(normalized)===proof.normalized?proof.date:null;
}
