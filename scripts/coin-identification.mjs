// Japan Mint, year-inscribed coin production (through 2023), pp.1–2.
// A zero means the source's thousand-coin rounded figure is zero; it is not a counterfeit judgment.
export const mintageSource="https://www.mint.go.jp/media/2024/02/nenmeibetsu_r5.pdf";
export const exceptions={"5-kaisho":[1954,1955,1956],"10-ridged":[1956],"100-rice":[1962],"1-al":[1968]};
const eras={showa:[1926,1989],heisei:[1989,2019],reiwa:[2019,9999]};
export function matchCoin(r,{value="",hole="",year="",era=""}={}){
 const y=year===""?null:Number(year);
 if(value!==""&&Number(value)!==Number(r.value))return false;
 if(hole!==""&&String(r.hole)!==String(hole))return false;
 if(y!==null&&(!Number.isInteger(y)||y<1948||y<Number(r.start)||y>Number(r.end??9999)))return false;
 if(y!==null&&era&&(!eras[era]||y<eras[era][0]||y>eras[era][1]))return false;
 if(y!==null&&(exceptions[r.id]??[]).includes(y))return false;
 if(y===1989&&era==="showa"&&["50-current","100-current"].includes(r.id))return false;
 return true;
}
export const examples=[
{year:"昭和24年（1949）",id:"5-diet",thousands:179692,note:"同年に穴なし・穴ありの両方"},
{year:"昭和24年（1949）",id:"5-kaisho",thousands:111896,note:"同年に穴なし・穴ありの両方"},
{year:"昭和29年（1954）",id:"5-kaisho",thousands:0,note:"楷書体5円の製造枚数は0"},
{year:"昭和30年（1955）",id:"5-kaisho",thousands:0,note:"同上"},
{year:"昭和31年（1956）",id:"5-kaisho",thousands:0,note:"同上"},
{year:"昭和31年（1956）",id:"10-ridged",thousands:0,note:"ギザ十の期間内でも製造枚数0"},
{year:"昭和32年（1957）",id:"10-ridged",thousands:50000,note:"ギザありの製造再開"},
{year:"昭和33年（1958）",id:"10-ridged",thousands:25000,note:"ギザありの最終年"},
{year:"昭和34年（1959）",id:"10-current",thousands:62400,note:"ギザなしの型へ"},
{year:"昭和37年（1962）",id:"100-rice",thousands:0,note:"稲穂100円の製造枚数0"},
{year:"昭和43年（1968）",id:"1-al",thousands:0,note:"1円の製造枚数0"},
{year:"昭和64年（1989）",id:"50-current",thousands:0,note:"同じ1989年でも平成元年と別"},
{year:"平成元年（1989）",id:"50-current",thousands:245000,note:"平成元年銘は製造あり"},
{year:"昭和64年（1989）",id:"100-current",thousands:0,note:"同じ1989年でも平成元年と別"},
{year:"平成元年（1989）",id:"100-current",thousands:369000,note:"平成元年銘は製造あり"}];
