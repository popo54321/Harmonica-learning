// The train picture for each harmonica, drawn as SVG.
const N=n=>[...Array(n).keys()],R=(x,y,w,h,f,r=0,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`,C=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`,P=(d,f,e='')=>`<path d="${d}" fill="${f}" ${e}/>`,S=(d,s,w,e='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" ${e}/>`;
const G=(id,...s)=>`<linearGradient id="${id}" x2="0" y2="1">${s.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const T=(x,y,t,f,s=22)=>`<text x="${x}" y="${y}" fill="${f}" font-size="${s}" text-anchor="middle" font-family="Rokkitt,Georgia,serif" font-weight="800">${t}</text>`;
const wheel=(x,y,r,a,b)=>C(x,y,r,a)+C(x,y,r*.62,b)+C(x,y,r*.22,a);
const spoke=(x,y,r,a,b)=>C(x,y,r,a)+C(x,y,r*.8,b)+N(4).map(i=>S(`M${x-r*.8*Math.cos(i*.785)} ${y-r*.8*Math.sin(i*.785)}L${x+r*.8*Math.cos(i*.785)} ${y+r*.8*Math.sin(i*.785)}`,a,r*.13)).join('')+C(x,y,r*.25,a);
const svg=(label,body)=>`<svg viewBox="0 0 800 430" role="img" aria-label="${label}">${body}</svg>`;

// ---- 1. Two railways: a country steam train and a night bullet train
const d1=()=>svg('A small green steam train pulling a wooden carriage with ten open windows past rice fields',
`<defs>${G('a1',[0,'#ffe9b8'],[.6,'#ffd08a'],[1,'#f7a86c'])}${G('a2',[0,'#fdf6e6'],[.5,'#d9cdb4'],[1,'#a89878'])}${G('a3',[0,'#3e8f5c'],[.45,'#2a7049'],[1,'#174a31'])}</defs>${R(0,0,800,430,'url(#a1)')}${C(610,120,58,'#fff6da')}
${P('M0 236q70-90 150-66 60-70 140-10 80-60 170 10 90-80 180-14 70-50 160 20v260H0z','#8fb58a')}${P('M0 262q160-56 330-16t470-22v220H0z','#5f9a63')}
${N(5).map(i=>P(`M0 ${330+i*22}q200-${14-i*2} 400 0t400 0v30H0z`,['#a9c85a','#8db84c','#74a544','#5c923c','#467e35'][i])).join('')}
${N(9).map(i=>S(`M${20+i*95} 318v112`,'#6b4226',11)+S(`M${20+i*95} 322l95 100M${115+i*95} 322l-95 100`,'#8a5a35',5)).join('')}${R(0,312,800,14,'#6b4226')}${R(0,306,800,6,'#3b3a36')}
<g fill="#fffaf0">${C(96,96,17,'#fffaf0')}${C(134,72,25,'#fffaf0')}${C(186,56,32,'#fffaf0')}${C(248,52,23,'#fffaf0')}${C(298,58,13,'#fffaf0')}</g>
${P('M84 178l-8-44h34l-8 44z','#22372c')}${R(72,126,42,10,'#d9a53a',4)}
${R(62,176,130,64,'url(#a3)',26)}${[104,136].map(x=>R(x,176,7,64,'#d9a53a')).join('')}${P('M136 176v-8a15 15 0 0 1 30 0v8z','#d9a53a')}
${R(182,140,64,120,'#2a7049',4)}${R(192,156,44,40,'#fff0c2',4)}${P('M172 142q42-26 84 0v6h-84z','#b5402a')}${R(66,240,180,20,'#b5402a')}${P('M66 246l-34 56h42z','#b5402a')}${S('M46 286h22M54 272h16','#7c2718',4)}${C(62,206,13,'#d9a53a')}${C(62,206,8,'#fffbe0')}
${wheel(88,288,18,'#22372c','#d9a53a')}${spoke(138,277,29,'#22372c','#d9543a')}${spoke(204,277,29,'#22372c','#d9543a')}${S('M138 284h66','#e9e2cf',7)}${R(246,268,30,8,'#22372c')}
${P('M264 158q8-34 44-34h432q36 0 44 34z','url(#a2)')}${R(258,154,532,10,'#7c4a28',4)}${R(270,164,508,100,'#a4622f',4)}${N(20).map(i=>R(270+i*25.4,226,1.6,38,'#7c4a28')).join('')}${R(270,218,508,8,'#e6b04a')}
${N(10).map(i=>R(280+i*49.4,170,43,48,'#4a2712',6)+R(283+i*49.4,173,37,45,'#ffe3a1',4)+T(301.5+i*49.4,205,i+1,'#6b3a18',26)).join('')}
${R(264,262,520,12,'#5a3118')}${[318,372,676,730].map(x=>wheel(x,288,18,'#22372c','#c9b58d')).join('')}`);

const b1=(s,x0,c,lit)=>N(14).map(i=>{const h=60+((i*s)%7)*19,w=40+((i*s)%3)*10,x=x0+i*62;return R(x,300-h,w,h+40,c)+N(Math.floor(h/18)).map(r=>N(3).map(k=>((i*3+r*5+k*s)%4)?'':R(x+7+k*12,300-h+9+r*18,6,8,lit)).join('')).join('')}).join('');
const c1=()=>svg('A long white bullet train with twelve windows and a red slide button on its nose, crossing a city at night',
`<defs>${G('b1',[0,'#0d1440'],[.6,'#33307a'],[1,'#7a4b98'])}${G('b2',[0,'#ffffff'],[.55,'#e3e9f7'],[1,'#8e9cc8'])}</defs>${R(0,0,800,430,'url(#b1)')}${N(38).map(i=>C((i*137)%800,(i*53)%150,(i%3)*.6+.9,'#fff')).join('')}${P('M664 38a36 36 0 1 1-34 48a34 34 0 0 0 34-48z','#fdf1cf')}
${b1(5,-20,'#262560','#8a7fc8')}${b1(3,-46,'#17173f','#ffcf6b')}
${R(0,336,800,26,'#c4cbe4')}${R(0,336,800,5,'#eef1fb')}${R(0,356,800,8,'#8a93b8')}${N(4).map(i=>P(`M${60+i*220} 364h70l-14 22v44h-42v-44z`,'#9aa3c6')).join('')}${R(0,364,800,66,'#0e0f33',0,'opacity=".28"')}
${S('M0 150h250M40 172h120M0 128h90','#ffffff',4,'opacity=".35"')}
${P('M-10 196H560C660 196 716 246 756 292q14 26-14 34H-10z','url(#b2)')}${P('M-10 272H738q12 12 16 22H-10z','#2447c5')}${P('M-10 300H757q-1 10-10 14H-10z','#e0452f')}
${P('M600 212q56 12 92 52h-74q-18 0-18-18z','#151a4a')}${S('M618 222q34 10 56 34','#7d92e0',5)}
${N(12).map(i=>R(14+i*47.5,212,39,48,'#151a4a',12)+R(17+i*47.5,215,33,42,'#ffe08a',10)+T(33.5+i*47.5,245,i+1,'#25307a',24)).join('')}
${R(0,322,730,12,'#3a4270',6)}${R(748,290,30,16,'#c3cbe2',3)}${R(772,280,18,36,'#e0452f',8)}${P('M700 300l34 0','#fff')}${P('M722 280h22l8 10h-26z','#fff6c8')}`);

export const TRAIN={d:d1(),c:c1()};
