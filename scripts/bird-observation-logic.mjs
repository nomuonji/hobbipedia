export function csvCell(value){let s=String(value??"");if(/^[\s\uFEFF]*[=+\-@]/.test(s)||/^[\t\r\n]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';}
export function makeCsv(rows,columns){return "\ufeff"+[columns,...rows].map(r=>r.map(csvCell).join(",")).join("\r\n")+"\r\n";}
export const headers=["観察日","時刻","場所・範囲","天候","環境","鳥の名前","識別の確かさ","同時に確認した数","観察方法","行動","声の特徴","写真・記録番号","備考","共有範囲"];
export const soundHeaders=["観察日","時刻","場所・方向","天候・風","聞こえた音の高さ","リズム・繰り返し","聞こえた回数","姿を確認したか","種名の確かさ","録音・メモ番号"];
export const printHeaders=["観察日・時刻","場所・環境","鳥の名前・確かさ","数・観察方法","行動・声・気づき"];
export const checklistHeaders=["投稿前の確認","確認内容","確認済み"];
export function observationText(v){return [["観察日",v.date],["時刻",v.time],["場所・範囲",v.place],["天候",v.weather],["環境",v.habitat],["鳥の名前",v.species],["識別の確かさ",v.confidence],["同時に確認した数",v.count],["観察方法",v.method],["行動",v.behavior],["声の特徴",v.voice],["写真・記録番号",v.evidence],["備考",v.memo],["共有範囲",v.share]].filter(x=>String(x[1]??"").trim()).map(x=>"【"+x[0]+"】 "+String(x[1]).trim()).join("\n\n");}
