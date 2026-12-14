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
