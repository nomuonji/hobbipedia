// Local-only worksheet. CSV formula-like cells are prefixed to prevent spreadsheet execution.
export function csvCell(value){let s=String(value??"");if(/^[\s\uFEFF]*[=+\-@]/.test(s)||/^[\t\r\n]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';}
export const headers=["年代・年齢","出来事","資料・記憶の根拠","確かさ","覚えている場面","共有範囲"];
export function makeCsv(rows,columns=headers){return "\ufeff"+[columns,...rows].map(r=>r.map(csvCell).join(",")).join("\r\n")+"\r\n";}
export const sceneHeaders=["年代・場所","手がかり","確かめた事実","覚えていること","未確認のこと","今の気持ち","共有範囲"];
export function sceneText(v){return [v.when&&"【年代・場所】 "+v.when,v.clue&&"【手がかり】 "+v.clue,v.fact&&"【確かめた事実】 "+v.fact,v.memory&&"【覚えていること】 "+v.memory,v.unknown&&"【未確認のこと】 "+v.unknown,v.today&&"【今の気持ち】 "+v.today,v.share&&"【共有範囲】 "+v.share].filter(Boolean).join("\n\n");}
