const line='stroke="#354b40" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"';
const ink="#354b40",clay="#b8795e",cream="#f2e7cd",green="#7c9678",gold="#d4b57a";
const p=(d,fill="none")=>'<path d="'+d+'" fill="'+fill+'" '+line+'/>';
const circle=(cx,cy,r,fill)=>'<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="'+fill+'" '+line+'/>';
const rect=(x,y,w,h,fill,rx=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+fill+'" '+line+'/>';
const ellipse=(cx,cy,rx,ry,fill)=>'<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" '+line+'/>';
const plates={
watercolor:[p("M62 45l244 8-13 151-244-14Z",cream),p("M83 153q43-60 77-25t64-42l38 65Z",green),circle(209,94,23,gold),p("M316 27l9 5-52 152-8 9-1-13Z",clay)],
calligraphy:[rect(93,30,176,182,cream),p("M151 63q36 3 76-6m-43 2-18 65m-40 21q48-17 106-13m-75-29 46 67",ink),p("M304 40l12 4-34 129-13 15 1-21Z",clay),rect(43,158,43,35,ink,3)],
pottery:[ellipse(200,185,128,24,"#c9bfa1"),p("M139 56q-27 54-11 81l31 48h82l31-48q16-27-11-81Z",clay),ellipse(200,56,61,18,cream),p("M132 116q68 24 136 0M146 155q54 20 108 0")],
woodworking:[p("M62 99l218-46 62 63-217 48Z",gold),p("M125 164v39l217-48v-39M62 99v39l63 65"),p("M96 108l182-37m-160 57 181-39"),p("M70 50h143l-27 31H70Z",green),rect(47,43,42,22,clay,7)],
kintsugi:[ellipse(200,191,118,19,"#d1c6a9"),p("M79 80q10 100 121 106 111-6 121-106Z",green),ellipse(200,80,121,29,cream),p("M157 80l25 31-12 24 43 23 9 26M182 111l40-13 23-19","none"),'<path d="M157 80l25 31-12 24 43 23 9 26M182 111l40-13 23-19" stroke="#c79b43" stroke-width="5" fill="none"/>'],
bonsai:[p("M190 178q40-49 18-98m-10 47-70-36m79 10 60-42m-59 87 80-12","none"),ellipse(126,83,62,27,green),ellipse(223,51,64,31,ink),ellipse(281,125,54,24,green),p("M114 172h172l-21 39H135Z",clay)],
vegetables:[p("M89 128h222l-24 75H113Z",clay),p("M137 128v-69m59 69V44m61 84V69"),ellipse(120,64,24,15,green),ellipse(156,83,26,16,green),ellipse(177,44,28,15,green),ellipse(216,72,28,16,green),ellipse(272,66,27,16,green),circle(135,104,15,clay),circle(252,108,13,clay)],
orchids:[p("M200 166q-18-91 62-119m-62 99-58-40m60 31 66-36"),ellipse(164,151,58,12,green),ellipse(230,153,53,12,green),...[ [260,43],[282,80],[238,80] ].flatMap(([x,y])=>[ellipse(x-17,y,20,12,cream),ellipse(x+17,y,20,12,cream),ellipse(x,y-14,12,20,cream),circle(x,y,8,clay)]),p("M148 169h104l-15 44h-74Z",gold)],
birdwatching:[p("M54 186q142-44 292 0"),p("M106 142q66-63 118-18l40-46 28 9-22 23q-9 60-83 51Z",green),p("M137 144l62-32 17 34Z",gold),circle(276,88,3,ink),p("M183 163v20m17-20v20")],
astronomy:[circle(275,67,39,gold),p("M274 30a39 39 0 0 0 0 78q-27-40 0-78",cream),p("M106 83l121 49-14 30-120-52Z",green),ellipse(99,97,13,17,cream),p("M160 145l-57 63m57-63 64 63m-64-63v63"),...[[53,44],[180,38],[332,130]].map(([x,y])=>p("M"+(x-7)+" "+y+"h14m-7-7v14"))],
oldmaps:[p("M44 47l98 18 111-25 103 25v133l-103-20-111 22-98-18Z",cream),p("M142 65v135m111-160v138M62 87l80 55 111-48 88 34M68 171l80-81 104 67 83-61"),circle(234,115,30,gold),p("M234 88l8 27-8 27-8-27Z",clay)],
"local-history":[rect(60,38,126,164,cream),rect(188,53,144,149,"#d9caa9"),p("M78 69h86m-86 20h86m-86 20h66m-66 20h86m-86 20h54M203 70h114m-114 20h114"),p("M208 159v-31l52-31 53 31v31Z",green),rect(247,131,27,28,cream)],
haiku:[rect(72,33,184,176,cream),p("M105 60v111m30-111v111m30-111v111m30-111v111m30-111v111"),p("M111 67v42m30-28v59m30-68v32m30 25v34m30-79v54"),p("M302 38l10 4-42 140-8 10-2-17Z",clay),p("M278 202h59")],
classics:[p("M47 59q87-27 153 18 66-45 153-18v132q-83-17-153 17-70-34-153-17Z",cream),p("M200 77v131m-131-119 102 14m-102 15 102 12m-102 15 102 12m63-54 99-15m-99 42 99-15m-99 42 99-15"),p("M263 53v75l14-12 14 12V47",clay)],
language:[rect(64,64,178,134,cream,3),p("M83 89h138m-138 23h106m-106 23h138m-138 23h90"),rect(258,49,76,139,green,12),rect(269,64,54,95,cream,4),p("M281 111l9-12 10 24 10-14"),circle(296,173,4,ink)],
guitar:[p("M194 103q-55-26-68 25-54 16-30 64 38 42 91 5 49-4 40-55l-9-19 66-79-15-13Z",clay),circle(163,150,24,ink),p("M136 191l145-151m-140 156L286 45"),p("M270 31l15 13 17-16-16-13Z",gold)],
choir:[p("M63 177q0-53 48-53t48 53m12 0q0-53 48-53t48 53m12 0q0-53 35-53t35 53",green),circle(111,93,26,cream),circle(219,93,26,cream),circle(314,93,26,cream),p("M140 44v27m0-27 29-9v27m76-34v27m0-27 24 7v27"),circle(135,72,7,ink),circle(164,63,7,ink)],
"film-photo":[rect(57,76,286,120,ink,10),p("M91 76l16-24h77l19 24",gold),circle(199,136,52,cream),circle(199,136,36,green),circle(199,136,20,ink),rect(274,91,44,16,cream,2),p("M73 169h47m158 0h48")],
coffee:[ellipse(191,199,115,17,"#d0c3a4"),p("M108 87h166l-18 84q-13 24-65 24t-65-24Z",cream),ellipse(191,87,83,20,"#77523d"),p("M274 107q64-8 41 38-13 19-56 13"),p("M168 57q-16-15 3-32m41 32q-16-15 3-32")],
soba:[rect(54,55,290,139,gold,3),ellipse(172,129,84,45,cream),p("M90 110q84 30 167 0M93 121q81 31 160 0M97 132q77 32 152 0M104 143q70 31 138 0"),p("M271 64l28 7-43 111-28-7Z",ink),p("M285 63l10-25 13 5-9 28Z",clay)],
coins:[circle(126,97,57,gold),circle(126,97,43,"none"),rect(114,85,24,24,"none"),circle(253,145,62,"#b9c4b8"),circle(253,145,47,"none"),rect(240,132,26,26,"none"),p("M104 61h44m-44 72h44m125-33h-40m0 93h40")],
walking:[p("M0 169L105 48l73 86 80-94 142 129Z",green),p("M0 180q145-21 400 0v60H0Z","#a0ac8e"),p("M191 240q-57-39 41-83","none"),p("M86 91l19-43 26 31m102 5 25-44 27 28",cream),p("M311 98v90m-15-65h30")],
shogi:[rect(88,29,224,181,gold,4),...Array.from({length:8},(_,i)=>p("M"+(101+i*28)+" 36v166M94 "+(43+i*22)+"h212")),p("M125 56l15-9 15 9v30h-30Z",cream),p("M233 132l15-9 15 9v30h-30Z",cream),p("M184 100l15-9 15 9v30h-30Z",cream)],
electronics:[rect(63,46,274,150,green,6),rect(95,77,73,56,ink,3),rect(236,91,60,35,cream,3),...Array.from({length:4},(_,i)=>p("M95 "+(83+i*13)+"H77m91 0h19")),p("M187 96h36v56h57m-93-30h23v39h-86v-28"),circle(280,153,12,clay),circle(85,178,5,gold)],
volunteer:[circle(113,79,28,cream),circle(200,64,28,cream),circle(287,79,28,cream),p("M65 184v-31q0-42 48-42t48 42v31Z",green),p("M152 184v-42q0-45 48-45t48 45v42Z",clay),p("M239 184v-31q0-42 48-42t48 42v31Z",gold),p("M114 184h173")]
};
export const plateIds=Object.keys(plates);
export function renderPlate(id){return plates[id]?.join("")??"";}
