// The train picture for each harmonica, drawn as SVG.
export const N=n=>[...Array(n).keys()],R=(x,y,w,h,f,r=0,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`,C=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`,P=(d,f,e='')=>`<path d="${d}" fill="${f}" ${e}/>`,S=(d,s,w,e='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" ${e}/>`;
export const G=(id,...s)=>`<linearGradient id="${id}" x2="0" y2="1">${s.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
export const T=(x,y,t,f,s=22)=>`<text x="${x}" y="${y}" fill="${f}" font-size="${s}" text-anchor="middle" font-family="Rokkitt,Georgia,serif" font-weight="800">${t}</text>`;
export const wheel=(x,y,r,a,b)=>C(x,y,r,a)+C(x,y,r*.62,b)+C(x,y,r*.22,a);
export const spoke=(x,y,r,a,b)=>C(x,y,r,a)+C(x,y,r*.8,b)+N(4).map(i=>S(`M${x-r*.8*Math.cos(i*.785)} ${y-r*.8*Math.sin(i*.785)}L${x+r*.8*Math.cos(i*.785)} ${y+r*.8*Math.sin(i*.785)}`,a,r*.13)).join('')+C(x,y,r*.25,a);
export const svg=(label,body)=>`<svg viewBox="0 0 800 430" role="img" aria-label="${label}">${body}</svg>`;
// the first design: a small red engine pulling a chrome harmonica over a bridge at sunset
const diatonic=()=>{const N=10,P=450/N,W=P-11,w=[...Array(N)].map((_,i)=>`<rect x="${226+i*P}" y="196" width="${W}" height="34" rx="2" fill="#ffd48a"/><rect x="${226+i*P}" y="196" width="${W}" height="9" fill="#f2a95c"/>`).join('');
const wheels=[250,310,370,560,620,680].map(x=>`<circle cx="${x}" cy="283" r="17" fill="#0a2d34"/><circle cx="${x}" cy="283" r="7" fill="#93a7aa"/>`).join('');
const arches=[...Array(6)].map((_,i)=>`<path d="M${-20+i*150} 430v-52a57 57 0 0 1 114 0v52z" fill="url(#sk2)"/>`).join('');
return `<svg viewBox="0 0 800 430" role="img" aria-label="A harmonica rolling over a bridge at sunset like a train, with its holes lit as windows"><defs><linearGradient id="sk" x2="0" y2="1"><stop stop-color="#0e4650"/><stop offset=".45" stop-color="#3f8a8a"/><stop offset=".78" stop-color="#f6b48c"/><stop offset="1" stop-color="#ee7d5c"/></linearGradient><linearGradient id="sk2" x2="0" y2="1"><stop stop-color="#f08a66"/><stop offset="1" stop-color="#c9573f"/></linearGradient><linearGradient id="ch" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".35" stop-color="#b4c6c8"/><stop offset=".55" stop-color="#f0c3a8"/><stop offset="1" stop-color="#71898d"/></linearGradient></defs>
<rect width="800" height="430" fill="url(#sk)"/><circle cx="600" cy="236" r="92" fill="#ffe2b0"/>
<path d="M0 262q110-70 230-16t250-22 320 18v190H0z" fill="#d98a72"/><path d="M0 300q150-52 330-10t470-22v170H0z" fill="#8f5a58"/>
<g fill="#fbe3d2"><circle cx="120" cy="118" r="22"/><circle cx="166" cy="92" r="30"/><circle cx="226" cy="74" r="36"/><circle cx="300" cy="66" r="28"/><circle cx="360" cy="70" r="16"/></g>
<path d="M0 300h800v130H0z" fill="#12323a"/>${arches}<path d="M0 298h800v12H0z" fill="#0a2d34"/><path d="M0 298h800v3H0z" fill="#f6b48c"/>
<g><path d="M60 270v-62h58v-34h62v96z" fill="#c23a22"/><path d="M60 246h120v24H60z" fill="#8c2413"/><path d="M76 208v-46h-8v-12h34v12h-8v46z" fill="#12323a"/><rect x="130" y="186" width="36" height="30" rx="3" fill="#ffd48a"/><path d="M112 166h74v10h-74z" fill="#12323a"/><path d="M60 252l-24 28h24z" fill="#12323a"/><circle cx="58" cy="224" r="9" fill="#ffe9c0"/><circle cx="86" cy="281" r="19" fill="#0a2d34"/><circle cx="148" cy="281" r="19" fill="#0a2d34"/><circle cx="86" cy="281" r="8" fill="#93a7aa"/><circle cx="148" cy="281" r="8" fill="#93a7aa"/><path d="M180 256h36v8h-36z" fill="#0a2d34"/></g>
<g>${wheels}<path d="M222 188q4-46 44-48h376q44 2 48 48z" fill="url(#ch)"/><path d="M262 152q190-12 384 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="206" y="186" width="500" height="54" rx="6" fill="#101a1c"/>${w}<path d="M222 238h468q-6 32-44 34H266q-38-2-44-34z" fill="url(#ch)"/><path d="M222 238h468l-2 7H224z" fill="#506a6e"/><g fill="#506a6e"><circle cx="236" cy="180" r="5"/><circle cx="676" cy="180" r="5"/></g></g></svg>`};
// a blue and brass night express in the snow: round holes, and the slide button at the right end
const pine=(x,y,h,c)=>[0,1,2].map(i=>P(`M${x} ${y-h+i*h*.2}l${h*(.15+i*.06)} ${h*.42}h${-h*(.3+i*.12)}z`,c)).join('')+R(x-h*.03,y-h*.2,h*.06,h*.2,c);
const chromatic=()=>{const gold='#e3bd6a',blue='url(#o3)',puff=[[40,92,40],[98,70,34],[150,86,26],[196,62,24],[246,72,17],[288,56,12]];
return svg('A midnight blue and brass night express carriage crossing a snowy stone viaduct, with twelve round holes as windows and the slide button at its right end',
`<defs>${G('o1',[0,'#0a1330'],[.6,'#26407a'],[1,'#8c93bd'])}${G('o2',[0,'#9a6b22'],[.16,'#fff0bd'],[.45,'#dcae52'],[.8,'#a87527'],[1,'#6e4712'])}${G('o3',[0,'#1f3b7c'],[1,'#0d1d47'])}${G('o4',[0,'#fffdf5'],[.6,'#e9e2d2'],[1,'#b9b09c'])}${G('o5',[0,'#fff8dc'],[1,'#ffcf7a'])}</defs>${R(0,0,800,430,'url(#o1)')}
${N(36).map(i=>C((i*151)%800,(i*37)%130,(i%3)*.6+.9,'#fff')).join('')}${C(452,56,30,'#fff3d3')}
<g transform="translate(0 -74)">${P('M-20 330L90 150l60 74 90-128 120 158 70-76 90 104 96-134 92 118 70-66 60 130v90H-20z','#566aa3')}${P('M90 150l60 74-24 4-20-14-18 22-16-18-20 14zM240 96l74 98-26-4-22 18-24-26-22 20-32-8zM606 148l66 84-24-4-20 16-20-24-20 16-22-6zM430 178l40 46-22 2-16-10-20 10-20-4z','#eef2ff')}</g>
${P('M0 318q120-60 260-26t280-14 260 10v142H0z','#8fa0cd')}${[[24,96],[62,70],[738,92],[780,120],[704,62]].map(([x,h])=>pine(x,322,h,'#1a2c58')).join('')}
${P('M0 430v-40q200 26 400 0t400 4v36z','#dfe6f8')}
${N(6).map(i=>P(`M${-70+i*160} 338h161v92h-23a58 58 0 0 0-116 0h-22z`,'#7d7a8c')+S(`M${-42+i*160} 426a52 54 0 0 1 104 0`,'#5b586c',5)+R(-70+i*160+66,360,28,7,'#918ea0',2)+R(-70+i*160+4,352,24,7,'#918ea0',2)).join('')}${R(0,328,800,13,'#a9a6b8')}${R(0,325,800,5,'#f5f8ff')}${R(0,321,800,4,'#2a2636')}
<g opacity=".9">${puff.map(([x,y,r])=>C(x,y,r,'#e6e9f6')).join('')}</g>
${P('M-20 148h34v146h-34z',blue)}${P('M-20 134q34 0 34 16h-34z','url(#o4)')}${R(-20,206,34,58,'url(#o2)')}${R(12,270,34,8,'#1b1826')}${N(4).map(i=>R(16,160+i*28,16,24,'#262237',3)).join('')}
${P('M40 150q4-24 44-24h586q42 0 46 24z','url(#o4)')}${R(120,110,520,18,'url(#o4)',7)}${N(12).map(i=>R(139+i*41.6,115,24,8,'#ffcf7a',3)).join('')}${R(34,148,690,6,gold,2)}
${R(38,154,682,140,blue,5)}${R(38,288,682,8,gold,2)}
${S('M52 162h654M52 198h654','#e3bd6a',2)}${T(379,188,'NIGHT EXPRESS',gold,25).replace('<text','<text letter-spacing="9"')}${[92,666].map(x=>P(`M${x} 168l4 9 9 3-9 3-4 9-4-9-9-3 9-3z`,gold)).join('')}
${P('M30 204h698q14 0 14 14v36q0 14-14 14H30q-12 0-12-14v-36q0-14 12-14z','url(#o2)')}${S('M34 210h692','#fff8dd',2,'opacity=".8"')}
${N(12).map(i=>{const x=51+i*59.8;return C(x,236,26,'#5a3a0e')+C(x,236,23,'#13254f')+C(x,236,20,'url(#o5)')+T(x,245,i+1,'#1b2f66',26)}).join('')}
${N(3).map(i=>`<rect x="${[56,460,0][i]}" y="273" width="${[240,240,0][i]}" height="11" rx="3" fill="none" stroke="${gold}" stroke-width="1.6"/>`).slice(0,2).join('')}${C(378,279,15,gold)}${C(378,279,12,'#16295c')}${P('M378 270l3 6 6 3-6 3-3 6-3-6-6-3 6-3z',gold)}
${R(742,229,28,14,'#e4e9f2',3)}${R(766,212,22,48,'url(#o2)',9)}${R(768,216,7,40,'#fff8dd',3)}
${[110,600].map(x=>R(x-46,296,128,10,'#1b1826',4)+[x-26,x+18,x+62].map(w=>spoke(w,303,18,'#1b1826',gold)).join('')).join('')}${R(240,296,280,8,'#1b1826',3)}`)};
export const TRAIN={d:diatonic(),c:chromatic()};
