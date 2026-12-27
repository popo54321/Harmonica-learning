// Draws the three pairs of train pictures. Run: node design/trains.mjs > design/trains.html
import {readFileSync} from 'node:fs';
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

// ---- 2. The harmonica itself on wheels: a street tram and a sea express
const house=(x,w,h,c,r,i)=>R(x,304-h,w,h,c)+P(i%2?`M${x-5} ${304-h}h${w+10}l-12-22H${x+7}z`:`M${x} ${304-h}v-14h${w*.25}v-14h${w*.5}v14h${w*.25}v14z`,r)+N(2).map(a=>N(Math.floor((h-44)/40)).map(b=>R(x+w*(.16+a*.42),304-h+14+b*40,w*.26,26,'#fff3d6',b?0:9)).join('')).join('')+R(x+6,264,w-12,40,'#7b3b3a')+P(`M${x} 258h${w}v12l-${w/8} 8-${w/8}-8-${w/8} 8-${w/8}-8-${w/8} 8-${w/8}-8-${w/8} 8-${w/8}-8z`,r);
const d2=()=>svg('A chrome diatonic harmonica as a short street tram, its ten square holes as windows, passing old shophouses',
`<defs>${G('c1',[0,'#7fd0cf'],[1,'#fdebc4'])}${G('c2',[0,'#ffffff'],[.3,'#c9d3d6'],[.62,'#8fa1a7'],[.78,'#e9ddcc'],[1,'#6d8188'])}</defs>${R(0,0,800,430,'url(#c1)')}
${[[0,110,190,'#f2a08a','#c9543f'],[112,96,226,'#f7cf77','#3d8580'],[210,120,176,'#8ec5b4','#b5533c'],[332,100,214,'#f5b48d','#3a6f86'],[434,118,186,'#efd9a4','#c9543f'],[554,104,230,'#e88f7c','#3d8580'],[660,146,188,'#a5cfc0','#b5533c']].map((a,i)=>house(...a,i)).join('')}
${R(0,304,800,126,'#5b5560')}${R(0,304,800,16,'#cdbfae')}${N(12).map(i=>R(i*72-10,392,40,6,'#f0dfae',3)).join('')}${R(0,356,800,5,'#2c2a33')}${R(0,366,800,4,'#8b8592')}
${S('M0 66q400 26 800 0','#2c3a42',3)}${S('M470 144L396 80','#2c3a42',6)}${R(380,74,32,8,'#2c3a42',4)}${R(446,138,60,14,'#2c3a42',4)}
${P('M150 206q6-56 66-56h368q60 0 66 56z','url(#c2)')}${S('M214 166h372','#fff',7,'opacity=".9"')}${C(180,196,7,'#5b6c72')}${C(620,196,7,'#5b6c72')}
${P('M130 204h540a16 16 0 0 1 16 16v54a16 16 0 0 1-16 16H130a16 16 0 0 1-16-16v-54a16 16 0 0 1 16-16z','#c9402b')}${R(114,240,572,6,'#8f2919')}
${N(10).map(i=>R(142+i*52.4,212,45,70,'#2b1512',4)+R(146+i*52.4,216,37,62,i%2?'#ffd982':'#ffe6a8',2)+T(164.5+i*52.4,257,i+1,'#6b2417',28)).join('')}
${P('M150 290h500q-8 46-62 46H212q-54 0-62-46z','url(#c2)')}
${R(92,254,24,12,'#2c3a42',4)}${R(684,254,24,12,'#2c3a42',4)}${C(124,228,11,'#fff6cf')}${C(676,228,11,'#ff9c84')}
${[232,300,500,568].map(x=>wheel(x,338,22,'#26242b','#a9b6ba')).join('')}`);
const c2=()=>svg('A chromatic harmonica as a gold and burgundy express, twelve round holes as portholes and the slide button at the front, crossing the sea by moonlight',
`<defs>${G('e1',[0,'#081a33'],[.55,'#1f4a72'],[1,'#e39a7f'])}${G('e2',[0,'#b98a35'],[.2,'#fbe7ac'],[.5,'#d9ab4f'],[1,'#7d5418'])}${G('e3',[0,'#8e2142'],[1,'#4c0d25'])}${G('e4',[0,'#2b5f83'],[1,'#0a2340'])}</defs>${R(0,0,800,276,'url(#e1)')}${N(30).map(i=>C((i*151)%800,(i*37)%120,(i%3)*.6+.9,'#fff')).join('')}${C(176,96,46,'#fff0cf')}
${P('M560 276q50-64 96-34 40-52 90 0 30-16 60 10v24z','#15324f')}${R(0,270,800,160,'url(#e4)')}${N(16).map(i=>R(176-((i*29)%56)-10,280+i*9,44+((i*31)%50),4,'#ffe3b0',2,'opacity=".75"')).join('')}
${N(5).map(i=>P(`M${-60+i*190} 330h191v100h-27a69 69 0 0 0-138 0h-26z`,'#d8c3a2')+S(`M${-22+i*190} 420a57 60 0 0 1 114 0`,'#a78d6b',5)).join('')}${R(0,320,800,14,'#efe0c4')}${R(0,316,800,5,'#4a3a35')}
${P('M30 204q0-66 70-66h496q70 0 94 66z','url(#e3)')}${S('M96 152h506','#e8a6b4',5,'opacity=".7"')}${S('M60 186h596','#e4bd68',4)}${T(360,180,'EXPRESS','#fbe7ac',24).replace('<text','<text letter-spacing="14"')}
${P('M34 200h650q34 0 34 34v6q0 34-34 34H34q-24 0-24-24v-26q0-24 24-24z','url(#e2)')}
${N(12).map(i=>C(44+i*54.6,237,24,'#5b3510')+C(44+i*54.6,237,20,'#fff2c0')+T(44+i*54.6,246,i+1,'#6b2036',25)).join('')}
${P('M30 274h650q-12 30-60 30H90q-48 0-60-30z','url(#e3)')}
${R(716,229,40,14,'#dfe6ea',3)}${R(750,214,22,44,'#fbe7ac',9)}${R(750,214,10,44,'#fff8dd',5)}
${[90,140,190,500,550,600].map(x=>spoke(x,300,19,'#1c0a12','#d9ab4f')).join('')}`);

// ---- 3. One wagon for each hole
const hill=x=>312-24*Math.sin(x/800*Math.PI*2+.4),tilt=x=>Math.atan(-24*Math.PI*2/800*Math.cos(x/800*Math.PI*2+.4))*180/Math.PI;
const track=(c,w)=>S('M'+N(81).map(i=>`${i*10} ${(hill(i*10)).toFixed(1)}`).join('L'),c,w);
const on=(x,b)=>`<g transform="translate(${x} ${hill(x).toFixed(1)}) rotate(${tilt(x).toFixed(1)})">${b}</g>`;
const cols=['#e0452f','#f08a24','#2f8f83','#2d5fa8','#a8407c'];
const d3=()=>svg('A toy engine pulling ten small wagons over a hill, one wagon for each hole',
`${R(0,0,800,430,'#ffcf4d')}${C(650,104,52,'#fff1b8')}${P('M0 250q120-90 260-30t300-20 240 10v220H0z','#f7b733')}${P('M'+N(81).map(i=>`${i*10} ${(hill(i*10)+6).toFixed(1)}`).join('L')+'V430H0z','#3f9d6b')}${P('M0 390q200-40 400 0t400-10v50H0z','#2f8558')}${N(12).map(i=>C(30+i*68,372+(i%3)*14,5,'#fff1b8')).join('')}
${N(34).map(i=>{const x=i*24+6;return `<g transform="translate(${x} ${hill(x)+4}) rotate(${tilt(x)})">${R(-4,-2,8,12,'#6b4226',2)}</g>`}).join('')}${track('#2b2b3a',5)}
${C(92,130,15,'#fff')}${C(122,104,22,'#fff')}${C(166,90,16,'#fff')}
${on(76,P('M-30-88l-6-26h28l-6 26z','#2b2b3a')+R(-48,-90,62,54,'#e0452f',22)+R(4,-112,48,82,'#e0452f',5)+R(-4,-120,64,12,'#2b2b3a',5)+R(14,-100,28,30,'#fff1b8',4)+R(-46,-42,98,16,'#2b2b3a',4)+C(-46,-64,9,'#fff1b8')+wheel(-28,-15,15,'#2b2b3a','#ffcf4d')+wheel(22,-18,18,'#2b2b3a','#ffcf4d'))}
${N(10).map(i=>on(168+i*66,R(-34,-28,10,6,'#2b2b3a')+R(-27,-78,54,52,cols[i%5],7)+R(-21,-71,42,38,'#fff7dc',4)+T(0,-41,i+1,'#2b2b3a',34)+R(-29,-30,58,8,'#2b2b3a',4)+wheel(-15,-12,11,'#2b2b3a','#fff1b8')+wheel(15,-12,11,'#2b2b3a','#fff1b8'))).join('')}`);
const c3=()=>svg('A double-decker train of three carriages, each with four holes. The upper deck is lit for the slide pressed in and the lower deck for the slide out',
`${R(0,0,800,430,'#2a2f86')}${C(150,430,330,'#343b9d')}${C(150,430,230,'#4049b4')}${N(34).map(i=>C((i*149)%800,(i*47)%130,(i%3)+1,'#c9d0ff')).join('')}${C(128,72,32,'#ffdf8a')}
${R(0,330,800,100,'#171a52')}${R(0,326,800,6,'#8f98e8')}${N(28).map(i=>R(i*30,334,16,8,'#3b42a0',2)).join('')}
${N(3).map(k=>{const x=10+k*224,c=['#ff7a59','#37b9a5','#b57bea'][k];return (k?R(x-10,270,14,10,'#171a52'):'')+R(x,130,216,176,c,k?16:26)+R(x,208,216,18,'#fff',0,'opacity=".92"')+N(4).map(i=>R(x+11+i*50,146,44,52,'#171a52',9)+R(x+15+i*50,150,36,44,'#ffdf8a',6)+R(x+11+i*50,236,44,52,'#171a52',9)+R(x+15+i*50,240,36,44,'#fff7dc',6)+T(x+33+i*50,272,k*4+i+1,'#2a2f86',29)+T(x+33+i*50,182,'♯','#2a2f86',30)).join('')+[44,82,136,174].map(a=>wheel(x+a,310,17,'#0f1138',c)).join('')}).join('')}
${P('M682 306V146q0-16 16-16 62 10 74 96v64q0 16-16 16z','#ffdf8a')}${P('M700 150q42 14 52 66h-52z','#171a52')}${S('M712 164q18 12 26 36','#8f98e8',5)}${wheel(712,310,17,'#0f1138','#ffdf8a')}${wheel(748,310,17,'#0f1138','#ffdf8a')}${C(758,256,9,'#fff')}
${R(770,270,16,12,'#dfe3ff')}${R(782,256,14,40,'#ff4f3f',6)}`);

const font=f=>{try{return readFileSync(new URL('../docs/fonts/'+f,import.meta.url)).toString('base64')}catch{return ''}};
export const scenes={d1,c1,d2,c2,d3,c3};
const opts=[['1','Two railways','The diatonic is a small country steam train with a wooden carriage. The chromatic is a bullet train at night, with the slide button on its nose.'],['2','The harmonica on wheels','The diatonic is a chrome street tram with ten square holes. The chromatic is a sea express with twelve round holes and its slide button in front.'],['3','One wagon for each hole','The diatonic pulls ten small wagons. The chromatic is a double-decker: the lower deck is the slide out, the upper deck is the slide in, and each carriage holds four holes because the pattern repeats every four.']];
const bar={d1:'#174a31',c1:'#0d1440',d2:'#8f2919',c2:'#4c0d25',d3:'#1f6a48',c3:'#171a52'};
if(process.argv[1]===new URL(import.meta.url).pathname)console.log(`<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><title>Harmonica Practice: train designs</title><meta name="viewport" content="width=device-width,initial-scale=1"><style>
@font-face{font-family:Rokkitt;font-weight:700 800;src:url(data:font/woff2;base64,${font('rokkitt.woff2')})}@font-face{font-family:Figtree;font-weight:400 700;src:url(data:font/woff2;base64,${font('figtree.woff2')})}
:root{color-scheme:light dark}*{box-sizing:border-box}body{margin:0;background:light-dark(#fff,#14181c);color:light-dark(#16262b,#eef3f3);font:17px/1.5 Figtree,sans-serif}main{max-width:1180px;margin:auto;padding:24px 16px 48px}h1,h2,h3{font-family:Rokkitt,Georgia,serif;line-height:1.15;margin:0;text-wrap:balance}h1{font-size:34px}h2{font-size:28px;margin-top:44px}p{margin:8px 0 14px;max-width:65ch}.pair{display:grid;gap:18px}@media(min-width:820px){.pair{grid-template-columns:1fr 1fr}}figure{margin:0;border-radius:16px;overflow:hidden;color:#fff}svg{display:block;width:100%}figcaption{padding:12px 18px 14px}h3{font-size:23px}figcaption span{font-size:15px}</style></head><body><main><h1>Three pairs of trains</h1><p>Each pair has one train for the diatonic and a different one for the chromatic. The strip under each picture shows the colour that harmonica’s pages would take.</p>${opts.map(([n,t,x])=>`<section><h2>${n}. ${t}</h2><p>${x}</p><div class="pair">${['d','c'].map(m=>`<figure style="background:${bar[m+n]}">${scenes[m+n]()}<figcaption><h3>${m=='d'?'Diatonic':'Chromatic'}</h3><span>${m=='d'?'10 holes':'12 holes and a slide'}</span></figcaption></figure>`).join('')}</div></section>`).join('')}</main></body></html>`);
