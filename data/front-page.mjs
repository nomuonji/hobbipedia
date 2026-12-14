// Home navigation is maintained separately from the renderer.
export const featuredStories=[
 {id:"after-retirement",art:"oldmaps",eyebrow:"01 / LIFE DESIGN",title:"定年後の一週間を、どう過ごすか。"},
 {id:"lifelong",art:"bonsai",eyebrow:"02 / LONG HORIZON",title:"60歳から、10年かけて極める。"},
 {id:"small-budget",art:"haiku",eyebrow:"03 / SMALL BEGINNINGS",title:"お金をかけずに、まず試す。"}
];
export const libraryEntries=[
 ["/equipment/","道具図鑑","買う前に、選び方を知る。","astronomy"],
 ["/techniques/","技法図鑑","小さな練習から深める。","watercolor"],
 ["/resources/","学びの資料室","提供元の資料で確かめる。","oldmaps"],
 ["/experiences/","学びと体験","教室・体験の入口を探す。","pottery"],
 ["/roadmaps/","趣味の道標","長期の楽しみを考える。","bonsai"],
 ["/calendar/","趣味の歳時記","季節をきっかけに始める。","birdwatching"]
];
export function validateFrontPage(hobbies,guides){
 const ids=new Set(hobbies.map(h=>h.id)),articles=new Set(guides.map(g=>g.id));
 for(const s of featuredStories){if(!articles.has(s.id)||!ids.has(s.art))throw Error("Invalid featured story reference: "+s.id+" / "+s.art);}
 for(const [url,,,art] of libraryEntries){if(!ids.has(art))throw Error("Invalid library illustration: "+url+" / "+art);}
 if(new Set(libraryEntries.map(x=>x[0])).size!==libraryEntries.length)throw Error("Duplicate library destination");
}
