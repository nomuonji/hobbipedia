// CSV values are quoted and spreadsheet-formula prefixes are neutralized.
export function csvCell(value){let s=String(value??"");if(/^[\s\uFEFF]*[=+\-@]/.test(s)||/^[\t\r\n]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';}
export function makeCsv(rows,columns){return "\ufeff"+[columns,...rows].map(r=>r.map(csvCell).join(",")).join("\r\n")+"\r\n";}
export const headers=["年代・年齢","自分の出来事","世の中・町の出来事","一緒にいた人","資料・手がかり","確かさ","思い出した場面・今の考え","共有範囲"];
export const photoHeaders=["写真番号","撮影時期の目安","場所","写っている人","裏書き・資料","思い出したこと","未確認のこと","共有範囲"];
export const sceneHeaders=["年代・場所","手がかり","確かめた事実","覚えていること","未確認のこと","今の気持ち","共有範囲"];
export const interviewHeaders=["テーマ","質問","聞いたこと","共有してよい範囲"];
export const printTimelineHeaders=["年代","自分の出来事","世の中・町の手がかり","資料・一緒にいた人","思い出したこと・未確認"];
export const printPhotoHeaders=["写真番号・年代","場所・写っている人","裏書き・資料","思い出したこと","未確認のこと","共有範囲"];
export function sceneText(v){return [v.when&&"【年代・場所】 "+v.when,v.clue&&"【手がかり】 "+v.clue,v.fact&&"【確かめた事実】 "+v.fact,v.memory&&"【覚えていること】 "+v.memory,v.unknown&&"【未確認のこと】 "+v.unknown,v.today&&"【今の気持ち】 "+v.today,v.share&&"【共有範囲】 "+v.share].filter(Boolean).join("\n\n");}
