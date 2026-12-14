// Plum blossom woodcut. Keep the emblem and the cover on the same five-petal geometry.
const petals=Array.from({length:5},(_,i)=>`<ellipse cy="-10" rx="8.3" ry="10" transform="rotate(${72*i})"/>`).join("");
export const crest=`<svg aria-hidden="true" viewBox="-25 -25 50 50" class="crest"><circle r="25" fill="#883929"/><g fill="#fff4d7">${petals}</g><circle r="5" fill="#883929"/></svg>`;
const flowers=[[589,88,1],[565,114,.72],[541,78,.92],[502,102,.6],[482,132,.98],[435,124,.55],[412,151,.88],[381,163,.46],[453,54,.92],[422,42,.58],[347,137,.52],[521,213,.93],[552,193,.56],[564,233,.75],[499,257,.57],[586,275,.82],[476,233,.4],[319,115,.36],[398,76,.37],[372,59,.54],[303,96,.43],[345,174,.62],[392,38,.58],[469,24,.43],[453,208,.43],[515,318,.54],[565,143,.38],[478,276,.46],[535,141,.81],[489,85,.46]];
const stamens=Array.from({length:9},(_,i)=>`<g transform="rotate(${40*i})"><path d="M0 0V-9" stroke="#fff2bd"/><circle cy="-9" r="1.4" fill="#ffdb7c"/></g>`).join('');
const plum=flowers.map(([x,y,r],i)=>`<g transform="translate(${x} ${y}) scale(${r}) rotate(${i*27})"><g fill="${['#b43925','#de6541','#913126','#ce452c'][i%4]}">${petals}</g>${stamens}</g>`).join('');
const shore=Array.from({length:43},(_,i)=>`<path transform="translate(${i*15} ${324+8*Math.sin(i/3)}) scale(${.45+.35*Math.cos(i*24)})" d="M-13 3L-6 -12H-11L-4 -22H-7L0 -40L7 -22H4L11 -12H6L13 3Z"/>`).join('');
export const spring=`<div aria-hidden="true" class="spring"><svg viewBox="0 0 600 454" xmlns="http://www.w3.org/2000/svg">
<defs><linearGradient id="dawn" x2="0" y2="1"><stop stop-color="#87afae"/><stop offset=".38" stop-color="#f9e7bd"/><stop offset=".7" stop-color="#edbd88"/></linearGradient>
<linearGradient id="lake" x2="0" y2="1"><stop stop-color="#a9c5ba"/><stop offset="1" stop-color="#306574"/></linearGradient>
<pattern id="fibers" width="113" height="62" patternUnits="userSpaceOnUse"><path stroke="#4d412d" opacity=".085" d="M0 2h113M0 6h79m5 0h29M0 9h113M0 13h113M0 18h113M0 25h113M0 29h113M0 33h113M0 39h34m6 0h73M0 43h113M0 50h113M0 55h113M0 60h113"/></pattern></defs>
<path fill="url(#dawn)" d="M0 0h600v454H0z"/>
<circle cx="134" cy="141" r="68" fill="#de6842"/>
<path fill="#fff1cf" d="M0 98h93q5 3-3 5H0M0 111h168l-22 4H0M65 173h174l-18 4H65M360 204h175l-12 4H360"/>
<path fill="#648993" d="M-15 302Q125 273 252 140L263 139L271 142L286 141Q383 246 561 302Z"/>
<path fill="#2d586d" d="M278 145L322 188L311 186L370 239L353 234L416 273L360 252L299 204L310 222L272 180L274 195L253 224Z"/>
<path fill="#fff8df" d="M144 232Q192 205 252 140L263 139L271 142L286 141Q334 195 387 225L345 207L360 222L312 193L320 208L287 175L295 198L276 167L260 197L261 176L213 230L238 193L193 222L225 190Z"/>
<path d="M0 243L40 251L82 249L174 280L237 272L298 278L360 261L425 273L525 230L600 236V345H0Z" fill="#71918a"/>
<path fill="#426961" d="M0 271L43 266L123 290L171 294L258 321L325 306L364 309L488 271L600 267V347H0Z"/>
<path fill="#244d47" d="M0 315Q74 309 156 321T322 317T600 312V350H0Z"/>
<g fill="#244d47">${shore}</g>
<path fill="url(#lake)" d="M0 330H600V454H0Z"/>
<path fill="#f7deb0" d="M46 330H233L146 338H201L86 343L161 349L111 353L151 361L91 357L126 349L47 343L114 339Z"/>
<path stroke="#ffedc5" stroke-width="2" d="M0 335h70m150 7h87m42-6h160M402 360h140M9 371h140m80 19h90m-265 17h107m46 21h96M18 439h86m320-20h126"/>
<path fill="#263f3c" d="M308 391h108l-17 9h-75Z"/><path fill="#fff4d4" d="M368 308v78h-52Q340 370 368 308M373 333v53h26Z"/><path stroke="#544337" stroke-width="3" d="M370 303v90"/>
<path fill="#a1bdb4" d="M330 405h68l-36 7 20 6-43-3 25-5Z"/>
<g fill="none" stroke="#423b30" stroke-linecap="round">
<path stroke-width="25" d="M615 18L566 70L538 136L528 174L581 264L574 335L612 425"/>
<path stroke-width="12" d="M562 74L498 110L449 117L394 163L343 174M494 111L456 60L392 38M537 184L514 240L475 276"/>
<path stroke-width="5" d="M402 157L344 135L302 96M415 145L405 81L365 56M467 107L478 54L469 24M516 241L478 235L451 208M565 235L549 186L565 142M571 296L512 319"/>
<path stroke="#846448" stroke-width="4" d="M601 37L562 81L532 169L580 256L571 332M500 113L447 119L399 160"/></g>
${plum}
<g fill="#31504b"><path d="M0 453V409L46 427L68 420L155 454M419 454L490 425L532 427L600 393V454Z"/></g>
<path fill="url(#fibers)" d="M0 0h600v454H0Z"/>
</svg></div>`;
