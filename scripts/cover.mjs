// A layered pine engraving. Generate the needle silhouettes once at build time.
function pad(x,y,w,angle){
 const points=Array.from({length:124},(_,i)=>{
  const a=i*Math.PI/62,r=1+.09*Math.sin(a*9)+.05*Math.cos(a*21)+(i%2)*.08;
  return Math.round(100*r*Math.cos(a))+","+Math.round((i<62?22:42)*r*Math.sin(a));
 }).join(" ");
 return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${w/100})"><polygon points="${points}" fill="#163e38"/><polygon points="${points}" transform="translate(-6 -11) scale(.94 .84)" fill="#326050"/><path fill="#638064" d="M-96 -15Q-80 -42 -54 -36Q-40 -57 -12 -44Q8 -58 36 -40Q72 -41 88 -16Q66 -32 42 -28Q10 -40 -11 -30Q-29 -35 -46 -26Q-69 -32 -96 -15"/><path d="M-78 -7q33 -13 65 -5m-28 9q49 -15 96 -8M-42 -23q33 -11 69 -3" fill="none" stroke="#adad78" stroke-width="1.6"/></g>`;
}
export const heroPlate=`<div class="editorial-plate" aria-hidden="true"><svg viewBox="0 0 600 500" xmlns="http://www.w3.org/2000/svg">
<defs>
<linearGradient id="sky" x2="0" y2="1"><stop stop-color="#d3dacc"/><stop offset=".56" stop-color="#f8e7c1"/></linearGradient>
<pattern id="grain" width="113" height="73" patternUnits="userSpaceOnUse"><path d="M0 3h113M0 12h85m4 0h24M0 17h113M0 23h60m9 0h44M0 31h113M0 34h113M0 39h113M0 45h113M0 52h113M0 59h113M0 67h113M0 70h113" stroke="#352f1d" stroke-opacity=".08"/></pattern></defs>
<path fill="url(#sky)" d="M0 0h600v500H0z"/><circle cx="443" cy="145" r="93" fill="#db754c"/>
<path d="M0 243L120 197L222 266L391 254L505 209L600 178V500H0" fill="#babea1"/>
<path d="M0 274Q80 227 196 285T418 284L600 220V500H0" fill="#889f8c"/>
<path d="M0 317H600V500H0" fill="#d3d4b7"/><path stroke="#faf0c8" stroke-width="3" d="M0 323h196m155 1h249M425 333h73m-94 7h57m-92 9h115M22 345h140m-80 11h138m226 0h99"/>
<path fill="#4a6a5d" d="M0 303Q62 309 154 368L0 383M600 301Q538 309 485 348L600 340"/>
<path fill="#dbbe8c" d="M0 390L600 376V500H0"/><ellipse cx="318" cy="437" rx="189" ry="14" fill="#a18560"/>
<g stroke="#473526" fill="none" stroke-linecap="round"><path stroke-width="14" d="M302 268Q220 235 155 253M286 314Q368 253 455 265M323 211Q392 163 430 189M323 178L201 150"/><path stroke-width="8" d="M246 249L207 213M379 266L405 229M317 145L381 108M261 164L239 111"/></g>
<path fill="#473526" d="M197 381Q282 356 259 306Q232 264 293 230Q346 198 303 154Q281 115 325 72Q308 131 338 158Q382 213 314 259Q279 282 314 318Q333 360 391 380Z"/>
<path fill="#966841" d="M230 375Q301 349 270 298Q254 266 308 231Q348 207 318 165Q371 201 302 250Q263 277 297 320Q315 362 349 374L303 365L272 377L279 357Z"/>
<path fill="#58643b" d="M160 386Q209 349 244 366Q279 346 316 367Q340 352 369 368Q411 359 432 386"/>
${[[204,153,98,8],[406,179,86,-4],[246,112,69,-8],[363,118,68,7],[315,77,84,-6],[152,254,97,-10],[209,213,73,-10],[445,269,99,10],[395,234,61,8]].map(p=>pad(...p)).join("")}
<path fill="#603829" d="M144 379H449L424 430H406V440H381V430H214V440H189V430H170Z"/><path fill="#a45639" d="M160 393H433L417 424H176Z"/><path fill="#bd754b" d="M143 378H450V388H143Z"/><path fill="url(#grain)" d="M0 0h600v500H0z"/>
<g fill="#243d33" font-family="serif" font-size="13" letter-spacing="3"><text x="24" y="34">PL. 01</text><text x="24" y="478">PINUS</text><text x="476" y="478">BONSAI</text></g></svg></div>`;
