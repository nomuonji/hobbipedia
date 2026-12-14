// National GSI tile URLs, confirmed 2026-12-14. No tiles cached or modified.
export const places=[{id:"tokyo",name:"東京駅・八重洲",lat:35.6812,lon:139.7671,hint:"駅東側の南北方向の水路・道路と線路を探す"},{id:"shibuya",name:"渋谷駅",lat:35.6595,lon:139.7005,hint:"駅北側の川と鉄道の位置を照らし合わせる"},{id:"osaka",name:"大阪城",lat:34.6873,lon:135.5262,hint:"濠の形、城郭周辺の街区、道路の変化を調べる"}];
export const eras=[{id:"ort_1928",label:"1928年頃（大阪のみ）",ext:"png",places:["osaka"]},{id:"ort_riku10",label:"1936–1942年頃",ext:"png"},{id:"ort_USA10",label:"1945–1950年",ext:"png"},{id:"ort_old10",label:"1961–1969年",ext:"png"},{id:"gazo1",label:"1974–1978年",ext:"jpg"},{id:"gazo2",label:"1979–1983年",ext:"jpg"},{id:"gazo3",label:"1984–1986年",ext:"jpg"},{id:"gazo4",label:"1987–1990年",ext:"jpg"},{id:"seamlessphoto",label:"全国最新写真（撮影年は地点別）",ext:"jpg"}];
export function tilesFor(place,era,z=16){
 if(!places.includes(place)||!eras.includes(era)||!Number.isInteger(z)||z<14||z>17||era.places&&!era.places.includes(place.id))throw Error("unsupported comparison");
 const n=2**z,rad=place.lat*Math.PI/180;
 const x=(place.lon+180)/360*n,y=(1-Math.asinh(Math.tan(rad))/Math.PI)/2*n;
 // 2x2 adjacent tiles nearest the given landmark; the same extent is used in each era.
 const left=Math.floor(x-.5),top=Math.floor(y-.5);
 return {urls:[0,1,2,3].map(i=>"https://cyberjapandata.gsi.go.jp/xyz/"+era.id+"/"+z+"/"+(left+i%2)+"/"+(top+Math.floor(i/2))+"."+era.ext),marker:{x:(x-left)*50,y:(y-top)*50},z};
}
