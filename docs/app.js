import {STAGES,CHROM,SONGS,CSONGS,IDS,PLANS,FIRST,LESS,MUSIC,CMUS,HELP,KEYD} from './content.js';
import {TRAIN} from './trains.js';
import {follow,steps,reached,paint,offBy,CLOSE} from './meter.js';
import {places,label} from './notes.js';
import {analyse,judge,steady,SIZE} from './listen.js';
import {goalsUI} from './goals.js';
import {musicUI,MNAV} from './music.js';
import {suits} from './scales.js';import {keyBlock,musicBlock} from './scaleui.js';
import {diatonic,chromatic} from './keys.js';
import {load,save,isNew,exportText,importText} from './store.js';
import {TUNES,WHOLE,holes as tuneHoles} from './tunes.js';
import {HOW,HOWFOR,NEEDS,how,LIPS,THREE,PICTURE,START,MICHELP} from './guide.js';
const $=q=>document.querySelector(q),app=$('#app');
const BLOW=['C4','E4','G4','C5','E5','G5','C6','E6','G6','C7'],DRAW=['D4','G4','B4','D5','F5','A5','B5','D6','F6','A6'];
const BEND={1:['D♭4'],2:['G♭4','F4'],3:['B♭4','A4','A♭4'],4:['D♭5'],6:['A♭5'],8:['E♭6'],9:['G♭6'],10:['B6','B♭6']};
const SEMI={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const midi=n=>SEMI[n[0]]+(n.includes('♭')?-1:n.includes('♯')?1:0)+12*(+n.slice(-1)+1);
const nm=n=>n.slice(0,-1);
const KEYS=['G','A♭','A','B♭','B','C','D♭','D','E♭','E','F','F♯'];let key='C';
const SH=['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'],FL=['C','D♭','D','E♭','E','F','G♭','G','A♭','A','B♭','B'];
const off=()=>KEYS.indexOf(key)-5,sharp=()=>'GDAEBF♯'.includes(key);
const name=(m,sh=sharp())=>(sh?SH:FL)[(m%12+12)%12]+(Math.floor(m/12)-1);
const tr=(n,sh)=>name(midi(n)+off(),sh);const pc=(n,sh)=>nm(tr(n+'4',sh));
const TRACK={pop:{n:'Pop and folk',k:'C',t:['C','G','Am','F','C','G','F','C']},blues:{n:'Blues',k:'G',t:[...'GGGGCCGGDCGD']}};let style='pop',ac,master,quiet=0;
const audio=()=>{if(!ac){ac=new (window.AudioContext||webkitAudioContext)();master=ac.createDynamicsCompressor();master.connect(ac.destination)}ac.resume();return ac};
function tone(m,t,d,type='sawtooth',v=.12){const o=ac.createOscillator(),g=ac.createGain(),f=ac.createBiquadFilter();o.type=type;o.frequency.value=440*2**((m-69)/12);f.type='lowpass';f.frequency.value=2200;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.03);g.gain.setValueAtTime(v,t+d*.7);g.gain.linearRampToValueAtTime(0,t+d);o.connect(f).connect(g).connect(master);quiet=Math.max(quiet,t+d);o.start(t);o.stop(t+d+.02);return o}
const sound=n=>{audio();[].concat(n).forEach(x=>tone(midi(x),ac.currentTime,.9))};

const CB=['C','E','G','C'],CD=['D','F','A','B'],UP={C:'C♯',D:'D♯',E:'F',F:'F♯',G:'G♯',A:'A♯',B:'C'};
// Built-in tools: every test, and every checklist step that would otherwise need outside help.
const esc=x=>String(x).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const rnd=n=>Math.floor(Math.random()*n);
const tn=t=>{const dr=t.includes('↓'),b=(t.match(/′/g)||[]).length;return t.replace(/[^0-9]/g,'').replace('10','X').split('').map(h=>{h=h=='X'?10:+h;return tr(b?BEND[h][b-1]:(dr?DRAW:BLOW)[h-1])})};
const ctn=t=>{const h=parseInt(t),was=slide;slide=t.includes('slide');const n=cn(h,t.includes('↓'));slide=was;return [n]};
const seq=(str,c)=>()=>str.split(' ').map(t=>{t=t.replace('*',' slide');return {b:t.replace(' slide',''),s:t.includes('slide')?'with the slide in':'',n:(c?ctn:tn)(t)}});
const call=n=>()=>{const a=[];while(a.length<n){const t=(1+rnd(6))+(rnd(2)?'↑':'↓');if(!a.length||a[a.length-1].b!=t)a.push({b:t,s:t.includes('↑')?'Blow':'Draw',n:tn(t)})}return a};
const ccall=n=>()=>{const a=[];while(a.length<n){const m=60+rnd(24),x=[];for(let h=1;h<9;h++)for(const d of['↑','↓'])for(const sl of['',' slide']){const g=ctn(h+d+sl)[0];if(midi(g)==m+off())x.push(h+d+(sl?' with the slide in':''))}const nn=name(m+off(),true);if(!a.length||a[a.length-1].n[0]!=nn)a.push({b:nm(nn),s:m<72?'Lower half, holes 1 to 4':'Upper half, holes 5 to 8',n:[nn],a:x.join(' or ')})}return a};
const phrase=()=>[1,2,3].map(()=>{const o=['4↑','4↓','5↑','5↓','6↑','6↓'];let i=rnd(6);const p=[0,1,2,3].map(()=>o[i=Math.max(0,Math.min(5,i+[-1,1,2,-2][rnd(4)]))]);return {b:'?',s:'Press Hear it, then copy the four notes',q:p,a:p.join(' ')}});
const homes=()=>[['C','4↑'],['G','2↓ or 3↑'],['F','5↓'],['D','4↓']].sort(()=>Math.random()-.5).slice(0,3).map(([k,h])=>({b:'?',s:'Play the track. Which note feels like the end of the tune?',trk:SEMI[k],a:pc(k)+', which is '+h+' on your harmonica'}));
const quiz=()=>{const a=[];while(a.length<5){const i=rnd(12),up=rnd(2),f=(i+(up?1:11))%12,q=`What is one step ${up?'above':'below'} ${SH[i]}?`;if(!a.some(x=>x.s==q))a.push({b:SH[i],s:q,a:SH[f]==FL[f]?SH[f]:SH[f]+', also called '+FL[f]})}return a};
const deck=(items,need,yes='Clean',no='Not clean')=>({k:'deck',items,need,yes,no}),hold=(t,sec=8,say='')=>({k:'hold',t,sec,say}),beat=(sec,p)=>({k:'beat',sec,p}),songs=(rows,say)=>({k:'songs',rows,say}),jam=rows=>({k:'jam',rows});
const G=['Got it','Not yet'],SC='4↑ 4↓ 5↑ 5↓ 6↑ 6↓ 7↓ 7↑',CSC='1↑ 1↓ 2↑ 2↓ 3↑ 3↓ 4↓ 4↑ 5↓ 6↑ 6↓ 7↑ 7↓ 8↓ 8↑ 9↓ 10↑ 10↓ 11↑ 11↓ 12↓ 12↑';
const WHAT='Play the tune once through from memory. Short stops are fine.';
const TOOL={d:[
[null,hold('4↑'),hold('4↓'),deck(seq('4↑ 4↓ 4↑ 4↓ 4↑ 4↓ 4↑ 4↓ 4↑ 4↓'),10),deck(seq('1↑ 2↑ 3↑ 4↑ 5↑ 6↑'),6),deck(seq('1↓ 2↓ 3↓ 4↓ 5↓ 6↓'),6),deck(seq('4↑ 5↑ 6↑ 5↑ 4↑'),5),deck(call(20),18)],
[deck(seq(SC+' 7↓ 6↓ 6↑ 5↓ 5↑ 4↓ 4↑'),15),beat(60,['4↑','4↓','5↑','4↓']),deck(quiz,5,...G),songs(['Thai song','Folk song from any country','Pop song','Classical tune','Any song you like'],WHAT)],
[hold('123↑'),hold('234↓'),beat(30,['123↓','123↓','123↑','123↑']),hold('4↑',8,'Cover holes 1 to 3 with your tongue.'),songs(['Song with tongue blocking'],WHAT),beat(120,['123↓','123↓','123↑','123↑'])],
[hold('4↓′'),deck(seq('1↓ 1↓′ 6↓ 6↓′'),4),deck(seq('2↓ 2↓′ 2↓′′'),3),deck(seq('3↓ 3↓′ 3↓′′ 3↓′′′'),4),songs(['Tune with 2↓ as its home note'],WHAT),jam([['pop',0],['blues',0]])],
[deck(homes,3,...G),deck(phrase,3,...G),songs(['Song you played behind a singer'],'Play softly, and only between the sung lines.'),songs(['Where you jammed, and one song you played'],'A jam with one other person counts.'),songs([...Array(10)].map((_,i)=>i<3?'Thai song':'Song by ear'),'Start the 15-minute clock for each song. Stop when you can play its tune.')],
[hold('4↓',8,'Make the note waver gently from your throat.'),hold('4↑',8,'Open and close your hands around the back.'),hold('14↑',8,'Cover holes 2 and 3 with your tongue.'),deck(seq('8↑ 8↑′ 9↑ 9↑′ 10↑ 10↑′ 10↑′′'),7),songs(['Overblow on hole 4','Overblow on hole 5','Overblow on hole 6'],'One of the three is enough. Write the song where you used it.'),songs(['Vibrato','Hand effects','Octaves','High bends','Overblows'],'Write one song for each technique, then play it.')]],
c:[
[deck(seq('1↑ 1↓ 2↑ 2↓ 3↑ 3↓ 4↑ 4↓',1),8),deck(seq('1↑ 2↑ 3↑ 4↑ 3↑ 2↑ 1↑',1),7,'Smooth','It stuck'),deck(seq('1↑ 1↓ 2↑ 2↓ 3↑ 3↓ 4↓ 4↑',1),8),deck(seq('1↑ 1↑* 1↑ 1↑* 1↑',1),5),deck(seq(CSC,1),20)],
[deck(seq('1↑* 1↓* 2↓* 3↑* 3↓*',1),5),deck(seq('1↑ 1↑* 1↓ 1↓* 2↑ 2↓ 2↓* 3↑ 3↑* 3↓ 3↓* 4↓ 4↑',1),12),deck(ccall(20),18,'Found it','Not yet')],
[deck(seq('3↑ 3↓ 4↓ 4↑ 5↓ 6↑ 6↓* 7↑',1),8),deck(seq('2↓ 3↑ 3↓ 3↓* 4↑ 5↓ 6↑ 6↓',1),8),songs(['Your tune, starting from 1↑','The same tune, starting from 2↓','The same tune, starting from 3↑'],WHAT)],
[songs(['Song 1','Song 2','Song 3'],'Songs you had to give up on another harmonica.'),songs(['Thai song by ear'],WHAT),songs(['Classical tune'],WHAT),songs(['Song 1','Song 2','Song 3','Song 4','Song 5'],'Write the original key beside each name.')],
[songs(['Song with vibrato'],WHAT),songs(['Song with octaves'],WHAT),jam([['pop',7]]),jam([['pop',0],['blues',2],['pop',5],['blues',9],['pop',-2]])]]};
const MARY=()=>(inst=='c'?['2↑','1↓','1↑','1↓','2↑','2↑','2↑']:['5↑','4↓','4↑','4↓','5↑','5↑','5↑']).map((h,i)=>[h,['Ma','ry','had','a','lit','tle','lamb'][i],i==6?2:1]);
const TNAME={d:['20 notes called at random','Five songs from memory','Two-minute chord rhythm','Your own part over a track','Ten songs by ear','One song for each technique'],c:['Three-octave scale','Find the note','One tune, three starts','Five songs in their own keys','Five keys']};
const TDOES={deck:'The app calls the notes and keeps the count.',beat:'The app gives you the beat, the pattern and the clock.',songs:'You write the song names. The app keeps the list.',jam:'The app plays the tracks and changes the key.'};

// ---- goals and skills
const GU=goalsUI({$,esc,get inst(){return inst},get S(){return S},get view(){return view},get playing(){return !!back},get tick(){return tick},mic:{get on(){return mic.on}},micOn:()=>micOn(),audio,tone,click:(t,hi)=>{tone(hi?91:84,t,.06,'square',.18)},off,draw:()=>draw(),go:v=>go(v),keep:()=>keep(),say:t=>say(t),today:()=>today(),plan:()=>plan(),partDone:i=>partDone(i),replan:()=>replan(),behind:()=>behind(),stopAll:()=>stopAll()});

const MU=musicUI({$,get inst(){return inst},get S(){return S},get view(){return view},get key(){return key},mic:{get on(){return mic.on}},micOn:()=>micOn(),micOff:()=>micOff(),audio,tone,hush:()=>{if(ac)quiet=ac.currentTime},off,draw:()=>draw(),go:v=>go(v),keep:()=>keep(),today:()=>today(),get fromStage(){return fromStage},get own(){return S.own},hold:(m,k)=>{setMode(m);key=k||S.own[m].find(x=>x==key)||S.own[m][0]||key;keep()}});

// ---- what is saved
const fresh=isNew();
let S=load(),inst=S.mode,open=null,X=null;
key=S.key[inst];
const LIST=()=>inst=='c'?CHROM:STAGES,idOf=(i,j)=>inst+'-'+IDS[inst][i][j],isDone=(i,j)=>!!S.ticks[idOf(i,j)];
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const stageNow=()=>{const c=S.stage[inst];if(c!=null)return c;const i=LIST().findIndex((s,i)=>!isDone(i,s[2].length-1));return i<0?LIST().length-1:i};
// today's practice stays the same all day, even if the stage changes
function day(){let d=S.day[inst];if(!d||d.date!=today()){const n=d?d.done.filter(Boolean).length:0;if(n)S.last[inst]={date:d.date,n};const turn=S.days[inst].filter(x=>x!=today()).length,goal=S.goal[inst];d=S.day[inst]={date:today(),stage:stageNow(),turn,done:[0,0,0,0,0],goal,ids:goal?GU.today(goal,turn):null}}return d}
const WARM=()=>['Warm up',3,'Long, even notes, then the scale',(inst=='c'?'5↑ 5↓ 6↑ 6↓ 7↑ 7↓ 8↓ 8↑':'4↑ 4↓ 5↑ 5↓ 6↑ 6↓ 7↓ 7↑').split(' ')];
const plan=()=>{const d=day();return d.ids?[WARM(),...d.ids.map((k,i)=>{const x=GU.part(k);x[1]=[5,5,4,3][i];return x})]:!d.turn&&!d.stage?FIRST[inst]:turned(d.stage,d.turn)};
const turned=(s,n)=>PLANS[inst][s].map(x=>Array.isArray(x[0])?x[n%x.length]:x);
// the part of tomorrow's practice that is new, by name
const nextUp=()=>{const d=day();if(d.ids)return '';const a=PLANS[inst][stageNow()],b=turned(stageNow(),d.turn+1);return b[a.findLastIndex(x=>Array.isArray(x[0]))]?.[0]||b[2][0]};
// has the goal or the stage changed since today's practice was made?
const behind=()=>{const d=day();return (d.goal||null)!=S.goal[inst]||!d.goal&&d.stage!=stageNow()};
const replan=()=>{if(!day().done.some(Boolean))S.day[inst]=null;keep()};
function openPart(i){step=i;const x=plan()[i];if(x[4])return GU.open(x[4],i);left=x[1]*60;go('practice')}
function partDone(i){finish(i,true);const D=day().done,n=[1,2,3,4].map(k=>(i+k)%5).find(k=>!D[k]);if(n==null)go('today');else openPart(n)}
function keep(){S.mode=inst;S.key[inst]=key;S.bpm=bpm;if(!save(S))say('Your progress can’t be saved in this browser. Turn off private browsing, or open the app in another browser.')}
function finish(i,on){const d=day();d.done[i]=on?1:0;if(on&&!S.days[inst].includes(d.date))S.days[inst].push(d.date);keep()}
let toastT;function say(t,act,stay){const e=$('#toast');e.innerHTML='<span></span>'+(act?`<button class="alt" data-toast>${act[0]}</button>`:'');e.firstChild.textContent=t;e.hidden=false;toastDo=act&&act[1];clearTimeout(toastT);if(!stay)toastT=setTimeout(()=>e.hidden=true,act?15000:7000)}
let toastDo=null;

// ---- tools and tests
const ex=()=>new Set(['C','D','E','G','A','F♯'].map(n=>pc(n,true)));
function setTool(i,j,from){const t=TOOL[inst][i][j];X={i,j,from,t,id:idOf(i,j),at:0,ok:[],show:false,held:0,left:t.k=='songs'?900:t.sec,items:t.items?t.items():null}}
const isTest=()=>X.j==TOOL[inst][X.i].length-1;
const rows=()=>S.songs[X.id]=S.songs[X.id]||X.t.rows.map(()=>({n:'',h:'',d:false}));
const mmss=n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
function playItem(){const x=X.items[X.at];audio();if(x.trk!=null){stopAll();startBack(x.trk+off(),'pop')}else if(x.q)x.q.forEach((t,i)=>tone(midi(tn(t)[0]),ac.currentTime+.05+i*.6,.5));else sound(x.n)}
function startCount(sec){X.left=sec;const t0=Date.now();return ()=>{const l=Math.max(0,sec-Math.floor((Date.now()-t0)/1000));if(l!=X.left){X.left=l;const c=$('#clock');if(c)c.textContent=mmss(l)}return l}}
function runTool(){if(run){stopAll();X.left=X.t.k=='songs'?X.left:X.t.sec;draw();return}audio();
 if(X.t.k=='beat'){const cnt=startCount(X.t.sec),t0=ac.currentTime+.15,b=60/bpm;let n=0,on=-1;run=setInterval(()=>{while(t0+n*b<ac.currentTime+.2){tone(n%4?84:91,t0+n*b,.05,'square',.15);n++}const k=Math.floor((ac.currentTime-t0)/b);if(k>=0&&k%4!=on){on=k%4;document.querySelectorAll('.tab span').forEach((e,i)=>e.classList.toggle('now',i==on))}if(!cnt()){stopAll();X.end=true;draw()}},30)}
 else{const cnt=startCount(X.left||900);run=setInterval(()=>{if(!cnt()){stopAll();X.end=true;draw()}},100)}X.end=false;draw()}
function mark(v,heard){stopAll();if(!heard)X.self=true;X.ok[X.at++]=v;X.show=false;if(X.at==X.items.length&&isTest()&&!X.self&&X.ok.filter(Boolean).length>=X.t.need){S.pass[X.id]=today();S.ticks[X.id]=S.ticks[X.id]||today();if(S.stage[inst]==X.i)S.stage[inst]=null;keep()}draw()}

// the message stays until the microphone works, because it says what to do
function deaf(why){mic.no=why;if(MICVIEW.includes(view))draw();else say('The app can’t hear you. '+why,['Help',()=>help('mic')],true)}
const MICVIEW=['practice','tune','tool','tools'];
// ---- listening. The sound is looked at here and thrown away. Nothing is recorded or sent.
const mic={no:'',on:false,stream:null,an:null,buf:new Float32Array(SIZE),timer:null,steady:steady(),used:'',far:0,last:null};
let P=[];
async function micOn(){
 mic.no='';if(!navigator.mediaDevices?.getUserMedia)return deaf('This browser can’t use the microphone. Try Chrome or Safari.');
 try{audio();mic.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}})}
 catch(e){return deaf(e.name=='NotFoundError'?'No microphone was found on this device.':'The microphone is blocked.')}
 const a=audio();mic.an=a.createAnalyser();mic.an.fftSize=SIZE;mic.src=a.createMediaStreamSource(mic.stream);mic.src.connect(mic.an);mic.half=a.createAnalyser();mic.half.fftSize=SIZE/2;mic.src.connect(mic.half);mic.big=a.createAnalyser();mic.big.fftSize=16384;mic.src.connect(mic.big);
 mic.stream.getAudioTracks()[0].addEventListener('ended',()=>{if(mic.on){micOff();say('Listening stopped.')}});
 mic.on=true;if(view!='skill'&&!inMusic())scrollTo(0,0);wake();Object.assign(now,{big:'',trail:[],top:null,quiet:true});now.f.reset();mic.steady=steady();mic.used='';mic.timer=setInterval(()=>{if(view=='skill'){if(!document.hidden)GU.look(mic.half,ac.sampleRate,ac.currentTime,met||back?1e9:quiet)}else if(inMusic()){if(!document.hidden)MU.look(mic.big,mic.half,ac.sampleRate,ac.currentTime,quiet)}else if(mic.tick=!mic.tick)look()},30);draw()}
// keep the screen on while listening, because nobody touches it while playing
async function wake(){try{mic.lock=await navigator.wakeLock?.request('screen');if(!mic.on)mic.lock?.release()}catch{}}
function micOff(){MU.stopListening();mic.lock?.release?.().catch?.(()=>{});mic.lock=null;clearInterval(mic.timer);mic.stream?.getTracks().forEach(t=>t.stop());mic.src?.disconnect();Object.assign(mic,{on:false,stream:null,an:null,src:null});draw()}
const want=t=>notes(t).map(midi);
// what is being played: a part of today's practice, or a whole tune
const part=()=>view=='tune'?tunePart():plan()[step],secret=()=>view=='practice'&&!!part()[5]?.secret;
function target(){if(view=='practice'||view=='tune'){const h=part()[3][pos];return h?want(h):null}if(view=='tool'){if(X.t.k=='hold'&&!X.t.t.includes('14'))return want(X.t.t);if(X.t.k=='deck'&&hears(X.t)&&X.items[X.at])return X.items[X.at].n.map(midi)}return null}
const hears=t=>t.k=='deck'&&['Clean','Smooth','Found it'].includes(t.yes);
const where=m=>P.filter(x=>x.midi==m&&(!x.bend||!P.some(y=>y.midi==m&&!y.bend))).map(label);
function look(){
 if(!mic.on||document.hidden)return;
 if(ac.currentTime<quiet+.35||met||back){heardBox('The app is making a sound, so it isn’t listening.');mic.steady=steady();return}
 mic.an.getFloatTimeDomainData(mic.buf);P=places(inst,off());
 const h=analyse(mic.buf,ac.sampleRate,P),st=mic.steady(h),w=target();
 if(!h){if(st.count>=2||st.count&&(view=='practice'||view=='tune')&&part()[5]?.tune!=null)mic.used='';if(st.count==8&&view=='tool'&&X.t.k=='hold'&&!X.good&&X.held){X.held=0;$('#held')&&($('#held').style.width='0')}if(st.count==5&&!now.quiet){now.quiet=true;// the last looks catch the note breaking off, so show the ones before
  const x=now.hist.at(-5)||now.hist[0];if(x)Object.assign(now,x);now.trail=now.trail.slice(0,-4);now.f.reset();meter()}return}
 if(now.quiet){now.quiet=false;now.trail=[];now.hist=[];now.raw=[];now.skip=2}
 if(now.skip-->0)return; // the first looks are half silence
 // the big display follows every look; marking further down waits until the note is steady
 const aim=w&&w.length==1?aimed(w[0]):null,was=now.top;now.raw=[...now.raw,h.midi+h.cents/100].slice(-3);const pitch=[...now.raw].sort((a,b)=>a-b)[now.raw.length>>1];
 if(h.also.length){if(st.count>=3){const all=[h.midi,...h.also],dir=['↓','↑'].find(d=>all.every(m=>P.some(y=>y.midi==m&&!y.bend&&y.dir==d)))||'↑',ok=!!w&&judge(h,w)=='clean';
   const spots=all.map(m=>P.find(x=>x.midi==m&&!x.bend&&x.dir==dir)?.hole).filter(Boolean).sort((a,b)=>a-b);
   now.trail=[];now.top=null;now.f.reset();
   Object.assign(now,{big:spots.join(' + ')+dir,k:ok?'good':'warn',t:ok?'That’s the chord':`Holes ${spots.join(' and ')} are both sounding`,s:ok?'':'Aim for the middle of one hole. Make your lip opening a little smaller, but keep it soft.'});
   lit(ok?spots:[],ok?[]:spots)}}
 else{const top=now.f.at(pitch,P,aim),list=steps(top,P),g=reached(pitch,list),twin=P.filter(x=>x.midi==top.midi&&!x.bend&&x.dir!=top.dir||x.midi==top.midi&&!x.bend&&x.hole!=top.hole);
  if(!was||was.hole!=top.hole||was.dir!=top.dir||!!was.slide!=!!top.slide)now.trail=[];
  now.top=top;now.trail.push(pitch);if(now.trail.length>80)now.trail.shift();
  const sl=x=>x.slide?' with the slide in':'',nn=x=>nm(name(x.midi)),mine=aim&&aim.hole==top.hole&&aim.dir==top.dir&&!!aim.slide==!!top.slide;
  const free=!aim&&!top.slide&&g.on==list[0]&&list.length==1&&twin.length?twin[0]:null;
  now.big=(g.on?label(g.on):label(top)).replace(/ with.*/,'')+(free&&!free.slide?' or '+label(free):'');now.slide=!!top.slide;
  const near=list.reduce((a,x)=>Math.abs(x.midi-pitch)<Math.abs(a.midi-pitch)?x:a);
  const goal=now.goal=mine?aim:list.find(x=>label(x)==now.pick)||near;
  now.off=pitch-goal.midi;
  if(w&&!mine&&!(g.on&&w.includes(g.on.midi))){now.k='warn';now.t=w.length>1?'That’s one hole. Play all three together.':'Wrong note';now.s=w.length>1?'':hint(top.midi,w)}
  else{const words=offBy(now.off,goal.bend);
   if(Math.abs(now.off)<=CLOSE){now.k='good';now.t=words;now.s=label(goal)+', '+nn(goal)+'. One clean note.'}
   else{now.k='aim';if(now.t.split(',')[0]!=words.split(',')[0]||st.count%4==0||now.quiet)now.t=words;now.s=(goal.bend?now.off<0?'Let the note rise to ':'Keep bending down to ':now.off<0?'Relax your mouth. Aim for ':'Aim for ')+label(goal)+', '+nn(goal)+'.'}}
  lit(now.k=='warn'?[]:[top.hole],now.k=='warn'?[top.hole]:[])}
 now.hist=[...now.hist,(({big,k,t,s,off,goal,slide,top})=>({big,k,t,s,off,goal,slide,top}))(now)].slice(-6);
 meter();
 if(!st.sure)return;
 const v=w?judge(h,w):h.also.length?'double':'clean';
 // move on, once for each note played
 const inTune=v=='clean'&&(!aim?.bend||Math.abs(now.off)<=CLOSE);
 if(view=='tool'&&X.t.k=='hold'){const bar=()=>{const e=$('#held');if(e)e.style.width=Math.min(100,X.held/X.t.sec*100)+'%'};
  if(inTune){X.held+=.06;bar();if(X.held>=X.t.sec&&!X.good){X.good=true;draw()}}
  else if(v!='clean'&&!X.good){X.held=0;bar()}return} // a bend that is a little off only pauses the bar
 if(!w||mic.used==st.key)return;
 if(v=='clean'&&!inTune)return;
 if(v=='clean'){mic.used=st.key;if(view=='practice'||view=='tune')step1();else mark(1,true)}
 else if(view=='tool'&&isTest()&&st.count>=9){mic.used=st.key;mark(0,true)}
}
// the right note was heard: move to the next one
function step1(){const x=part(),n=x[3].length;if(secret()){const f=document.querySelectorAll('.tab span')[pos];if(f)f.textContent=x[3][pos]}
 pos=(pos+1)%n;tabs();document.querySelector('.tab .now')?.scrollIntoView({block:'nearest'});meter();
 if(!pos&&x[5]?.tune!=null){const t=TUNES[WHOLE[inst][x[5].tune].id].n;if(!S.first){S.first={n:t,date:today()};keep()}say('You played '+t+' from start to finish.')}
 else if(!pos&&secret())say('You found every note.')}
function hint(m,w){const a=P.find(x=>x.midi==m&&!x.bend),b=P.find(x=>x.midi==w[0]);if(!a||!b)return 'Try again, slowly.';if(a.hole==b.hole&&a.dir!=b.dir)return b.dir=='↑'?'Right hole. Blow instead of drawing.':'Right hole. Draw instead of blowing.';if(a.hole==b.hole&&!!a.slide!=!!b.slide)return b.slide?'Press the slide in.':'Let the slide go.';if(b.bend&&a.hole==b.hole)return 'Right hole. Bend it lower.';if(Math.abs(a.hole-b.hole)>4)return 'Try again, slowly.';return a.hole<b.hole?'Move to a higher hole number.':a.hole>b.hole?'Move to a lower hole number.':'Try again, slowly.'}
// ---- the big display
const now={f:follow(),trail:[],top:null,big:'',k:'',t:'',s:'',slide:false,quiet:true,pick:'',goal:null,off:0,hist:[],raw:[],skip:0};
const aimed=m=>{const t=view=='practice'||view=='tune'?part()[3][pos]:X.t.k=='hold'?X.t.t:'',x=t.match(/^(\d+)([↑↓])/)||(view=='tool'&&X.t.k=='deck'&&(X.items[X.at].b+' '+(X.items[X.at].a||'')).match(/(\d+)([↑↓])/));return x&&P.find(y=>y.midi==m&&y.hole==x[1]&&y.dir==x[2])||P.find(y=>y.midi==m&&!y.bend)||P.find(y=>y.midi==m)};
// the spirit level: middle is in tune, left is too low, right is too high
function level(){const g=now.top&&now.goal,b=$('#bubble');$('#level').classList.toggle('off',!g);if(!g)return;b.style.left=50+Math.max(-1,Math.min(1,now.off))*44+'%';put($('#lgoal'),label(g).replace(' with the',',')+', '+nm(name(g.midi)));put($('#llow'),g.bend?'Too far':'Too low');put($('#lhigh'),g.bend?'Not far enough':'Too high')}
function picks(list){const e=$('#mpick'),free=!target()&&list.length>1,k=free?list.map(label).join()+now.pick:'';if(e.dataset.k==k)return;e.dataset.k=k;e.innerHTML=free?'<span>Aim for</span>'+['',...list.map(label)].map(x=>`<button data-pick="${x}" aria-pressed="${(list.some(y=>label(y)==now.pick)?now.pick:'')==x}">${x||'Nearest'}</button>`).join(''):''}
function put(e,t){if(e.textContent!=t)e.textContent=t}
function meter(){const e=$('#meter');if(!e)return;const none=!now.big;e.className='meter '+(none?'':now.k)+(now.quiet?' rest':'');
 put($('#mhole'),none?'♪':now.big);$('#mhole').classList.toggle('long',now.big.length>4);
 put($('#heard b'),none?'Listening':now.quiet?'Your last note':now.t);put($('#heard span'),none?'Play a note.':now.quiet?now.t+(now.s?'. '+now.s:''):now.s);
 let aim=null;try{const w=target();aim=w&&w.length==1?aimed(w[0]):null}catch{}
 const a=$('#maim');a.hidden=!(aim||target()?.length>1);if(!a.hidden)put(a.lastChild,secret()||view=='tune'&&hidden()?'?':view=='practice'||view=='tune'?part()[3][pos].replace('*',' slide in'):X.t.k=='hold'?X.t.t:X.items[X.at].a&&X.items[X.at].b=='?'?'?':X.items[X.at].b+(X.items[X.at].s=='with the slide in'?' slide in':''));
 const top=now.top||(aim&&P.find(x=>x.hole==aim.hole&&x.dir==aim.dir&&!!x.slide==!!aim.slide&&!x.bend)),list=top&&P.length?steps(top,P):[];
 level();picks(list);paint($('#mline'),now.trail,list,aim,list.map(x=>nm(name(x.midi))))}
function heardBox(t,s=''){if(!$('#meter'))return;Object.assign(now,{big:'',trail:[],top:null,quiet:true});meter();put($('#heard b'),t);put($('#heard span'),s)}
function putMeter(){const e=document.createElement('section');e.id='meter';e.className='meter';e.setAttribute('aria-label','What the app hears');e.innerHTML='<div class="mnow"><strong id="mhole" aria-hidden="true"></strong><div id="heard" role="status"><b></b><span></span></div></div><div class="mside"><div id="maim" hidden><small>Play</small><strong></strong></div><button data-mic>Stop</button></div><div id="level" class="off" aria-hidden="true"><div class="ends"><span id="llow">Too low</span><b id="lgoal">Level</b><span id="lhigh">Too high</span></div><div class="tube"><i></i><i></i><i></i><i></i><u></u><em id="bubble"></em></div></div><canvas id="mline" role="img" aria-label="A line that shows how high your note is, with the notes this hole can bend to"></canvas><div id="mpick"></div>';$('#app .wrap').prepend(e);if(!P.length)P=places(inst,off());meter()}
window.addEventListener('resize',()=>mic.on&&meter());document.fonts?.ready.then(()=>meter());
function lit(on,bad){if(view=='harmonica'||view=='today')return;const q=on+'|'+bad;if(mic.last==q)return;mic.last=q;document.querySelectorAll('.harp button').forEach(b=>{const h=+(b.dataset.h||b.dataset.ch);b.classList.toggle('on',on.includes(h)&&!bad.includes(h));b.classList.toggle('bad',bad.includes(h))})}
const micSay=say0=>{mic.last=null;return mic.on?'':mic.no?`<div class="say" id="heard" role="alert"><b>The app can’t hear you</b><span>${mic.no} That’s fine: you can practise without it.${view=='practice'?' When you finish, press “Done, next part”.':''} To let the app hear you, press Help.</span></div>`:`<div class="say" id="heard"><b>Want the app to listen?</b><span>Press the red button. If your phone asks, press Allow. Nothing is recorded or sent. ${say0}</span></div>`};
const micBtn=()=>mic.on?'':'<button class="go" data-mic>Let the app hear me</button>';
const micBox=(say0='The app names the hole you play, tells you if two notes sound, and shows if you are too high or too low.')=>mic.on?'':`<div class="mic">${micBtn()}</div>`+micSay(say0);
const holesNow=t=>(t.match(/^\d+/)[0].replace('10','X').split('')).map(x=>x=='X'?10:+x);
const tabHoles=t=>inst=='c'&&!/^123/.test(t)?[parseInt(t)]:holesNow(t);
const tabs=()=>document.querySelectorAll('.tab span').forEach((e,i)=>e.classList.toggle('now',i==pos));

let slide=false,csel=1,songNotes=ex(),view='today',sel=4,step=0,left=0,pos=0,run=null,met=null,back=null,bpm=S.bpm,bar=0;
const tick='<span class="box"><svg viewBox="0 0 24 24"><path d="M5 13l5 5 9-11"/></svg></span>';
const notes=t=>inst=='c'?ctn(t.replace('*',' slide')):tn(t);
const show=t=>t.includes('*')?t.replace('*','')+'<small>slide</small>':t;
const SHUT=['tests','harmonica','help','start','mine']; // screens with no button of their own at the bottom
const NAV=[['today','Today','<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-6h4v6"/>'],['stages','Stages','<circle cx="6" cy="5" r="2.5"/><circle cx="6" cy="19" r="2.5"/><path d="M6 8v8M12 5h8M12 19h8"/>'],['goals','Goals','<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".6"/>'],['tools','Tools','<path d="M8 3h8l4 18H4zM12 16l5-9"/>'],['learn','Learn','<path d="M12 6c-2-2-5-2-9-2v14c4 0 7 0 9 2 2-2 5-2 9-2V4c-4 0-7 0-9 2zM12 6v14"/>']];
const inMusic=()=>view.startsWith('m-');let navNow=null;
function setNav(){const L=inMusic()?MNAV:NAV;if(L==navNow)return;navNow=L;$('#nav').style.setProperty('--tabs',L.length);$('#nav').innerHTML='<b>Harmonica Practice</b>'+L.map(n=>`<button data-go="${n[0]}"><svg viewBox="0 0 24 24" aria-hidden="true">${n[2]}</svg>${n[1]}</button>`).join('')}
const harp=(on=[],bad=[])=>`<div class="harp"><div>${BLOW.map((b,i)=>{const h=i+1;return `<button data-h="${h}" class="${bad.includes(h)?'bad':on.includes(h)?'on':''}" aria-label="Hole ${h}, blow ${nm(tr(b))}, draw ${nm(tr(DRAW[i]))}"><i>${nm(tr(b))}↑</i><strong>${h}</strong><i>${nm(tr(DRAW[i]))}↓</i></button>`}).join('')}</div></div>`;
const scene=()=>TRAIN[inst];
let les='song',mus='irish';
// ---- pick a key, see what it is like, next to another one
const kf={d:'G',c:'G'},hearKey=k=>{const c=inst=='c',ac=audio(),t=ac.currentTime+.05;(c?chromatic(k,key).holes:['4↑','5↑','6↑','5↑','4↑']).forEach((h,i)=>{const p=places(c?'c':'d',KEYS.indexOf(c?key:k)-5).find(x=>label(x).replace(' with the slide in','*')==h);tone(p.midi,t+i*.32,.32)})};
function finder(c){const k=kf[inst],K=x=>c?chromatic(x,key):diatonic(x),x=K(k),y=K('C'),dots=(n,t)=>`<span class="dots5" role="img" aria-label="${n} out of 5, ${t}">${[1,2,3,4,5].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')}</span>`,same=k=='C';
const cols=c?[['Mood',z=>z.mood],['Slide work',z=>z.feel],['Good for',z=>z.use],['The scale',z=>`<b class="holes">${z.holes.map(h=>h.replace('*','<small>slide</small>')).join(' ')}</b>`],['Its sad partner',(z,n)=>z.sad+' minor uses the same notes']]:[['Sound',z=>z.tone],['Mood',z=>z.mood],['Good for',z=>z.use],['How it plays',z=>z.feel],['Easy bends',z=>dots(z.bend,'easy bends')],['Gentle in a quiet room',z=>dots(z.soft,'gentle')],['Bright songs in',(z,n)=>`${n}, home note 4↑`],['Blues and rock in',z=>`${z.blues}, home note 2↓`],['Sad songs in',z=>`${z.sad} minor, home note 6↓, or ${z.dark} minor, home note 4↓`],['Buy it',z=>z.own]];
return `<h2>${c?'Pick a key to play in':'Pick a key'}</h2><div class="kfs">${KEYS.map(n=>`<button data-kf="${n}" aria-pressed="${n==k}">${n}</button>`).join('')}</div>
${c?'':`<div class="kfline" role="img" aria-label="${k} is number ${x.high+1} of 12, from lowest to highest"><span>Low, warm</span><div>${KEYS.map((n,i)=>`<i class="${n==k?'on':n=='C'?'c':''}" style="height:${18+i*4}px"><u>${n==k||n=='C'?n:''}</u></i>`).join('')}</div><span>High, bright</span></div>`}
<div class="kfhead"><strong>${k}</strong><div><b>${c?x.mood:x.tone}</b><span>${c?x.feel:x.mood}</span></div><button class="alt" data-kfhear="${k}">Hear ${k}</button>${same?'':'<button class="alt" data-kfhear="C">Hear C</button>'}</div>${c?`<p class="soft">The holes below are for a chromatic in ${key}.</p>`:S.own.d.includes(k)?'<p><b class="have">You have this one.</b></p>':''}
${x.fits.length?`<p><b>Music it suits</b></p><div class="pickw">${x.fits.map(f=>`<button class="pick" data-mlink="${f}">${MUSIC[f][0]}</button>`).join('')}</div>`:'<p>No kind of music needs this one. People buy or learn it to match a song.</p>'}
<table class="kft"><thead><tr><td></td><th scope="col">${k}</th>${same?'':'<th scope="col">C, to compare</th>'}</tr></thead><tbody>${cols.map(([t,f])=>`<tr><th scope="row">${t}</th><td>${f(x,k)}</td>${same?'':`<td>${f(y,'C')}</td>`}</tr>`).join('')}</tbody></table>
<p class="soft">A key has no magic mood of its own. ${c?'Your harmonica sounds the same in all of them. What changes is how much slide you need, how high the tune sits, and who can join in.':'A low harmonica sounds warmer and a high one sounds brighter.'} Whether a song feels happy or sad comes more from its speed and from which notes it uses.</p>${keyBlock(inst,k,suits,c?key:'C')}`}
const styles=()=>`<div class="pickw">${Object.entries(MUSIC).map(([k,v])=>`<button class="pick" data-mus="${k}" aria-pressed="${k==mus}">${v[0]}</button>`).join('')}</div>`;
const howPage=k=>c=>{const x=how(k,c),f=IDS[inst].flatMap((s,i)=>s.map((y,j)=>[y,i,j])).find(y=>y[0]==x[4]);return `<ol class="why bigsteps">${x[2].map(t=>`<li>${t}</li>`).join('')}</ol><div class="say warn"><b>Common mistake</b><span>${x[3]}</span></div>${f&&TOOL[inst][f[1]][f[2]]?`<div class="row"><button class="go" data-tool="${f[1]},${f[2]}">Practise it</button></div>`:''}`};
// which of the player's own harmonicas are among the keys a text names
const ofMine=t=>{const m=S.own[inst].filter(k=>new RegExp('(^|[^A-Za-z])'+k+'(?![♭♯A-Za-z])').test(t));return m.length?` <b class="have">You have ${m.join(' and ')}.</b>`:''};
const LX={
...Object.fromEntries(Object.keys(HOW).map(k=>[k,howPage(k)])),
how:()=>`<p>One page for each. Four short steps, and the mistake most people make.</p><ul class="steps">${HOWFOR[inst].map(k=>`<li><button class="less" data-lesson="${k}"><b>${HOW[k][0]}</b><span class="soft">${HOW[k][1]}</span></button></li>`).join('')}</ul>`,
song:()=>`<h3>What do I play?</h3><p>Play the melody. That is the part you would hum or sing, one note at a time. Leave out the drums, the guitar and the chords.</p><p>A song is written here as a row of holes. Read it from left to right: ${inst=='c'?'2↑ means blow hole 2, and 1↓ means draw hole 1':'5↑ means blow hole 5, and 4↓ means draw hole 4'}.</p>
<div class="sing" id="mary">${MARY().map(m=>`<span>${m[0]}<small>${m[1]}</small></span>`).join('')}</div><div class="row"><button class="go" data-mary>Hear this line</button><button class="alt" data-tunepage="0">Play the whole tune</button></div>
<h3>How do I choose a song?</h3><ul class="why"><li>You can hum it from start to finish without the recording.</li><li>It is slow, and you like it enough to repeat it many times.</li><li>The tune moves in small steps, with few big jumps.</li><li>Start with the chorus. It is short and you know it best.</li></ul><p>For a first Thai song, take one everyone around you can hum, such as Loy Krathong. For pop, take a slow chorus. For classical, start with Ode to Joy.</p>
<h3>How do I find the notes?</h3><ol class="how"><li>Listen to the line three times, then hum it.</li><li>Find the first note. Try ${inst=='c'?'5↑, then 6↑, then 7↑':'4↑, then 5↑, then 6↑'}.</li><li>Ask if the next note is higher, lower or the same, and try the nearest hole.</li><li>Write down the holes as you find them.</li><li>Learn one line at a time, then join the lines.</li><li>Play it slowly with the metronome, then without looking.</li></ol><p>If one note can’t be found anywhere, read “Can I play this song?” in Learn.</p>
<h3>When do I know the song?</h3><p>When you can play the tune once through from memory. For a pop or Thai song, one verse and one chorus is enough.</p>
`,
sharps:c=>`<p><b>Sharp (♯)</b> means one small step higher. <b>Flat (♭)</b> means one small step lower. C♯ and D♭ are the same note with two names.</p>${c?'<p>On your chromatic, press the slide to go up one step from any note.</p>':'<p>On your diatonic, you reach most sharps and flats by bending.</p>'}<div class="row"><button class="alt" data-mlesson="notes">The whole lesson, in Music</button></div>`,
chords:c=>`<p>A chord is several notes played together.</p><div class="row"><button class="alt" data-n="C4">C</button><button class="alt" data-n="E4">E</button><button class="alt" data-n="G4">G</button><button class="go" data-n="C4,E4,G4">All three</button></div>${c?'<p>Blowing 1, 2 and 3 gives you the home chord. Drawing 1, 2 and 3 gives a minor chord, which sounds sadder. There are few other full chords, so the chromatic is mostly for melody.</p>':'<p>Blowing any three neighbours from holes 1 to 6 gives you notes of the home chord. Drawing 2, 3 and 4 gives a second chord, and most songs move between the two.</p>'}<div class="row"><button class="alt" data-mlesson="chords">How chords are built, in Music</button></div>`,
keys:()=>`<p>Your ${key} harmonica plays bright tunes in ${key}, with 4↑ as the home note. It also suits blues and rock in ${pc('G')}, where the home note is 2↓. Minor tunes, which often sound sad, can sit in ${pc('A')} minor, where the home note is 6↓, or ${pc('D')} minor, where it is 4↓.</p><p>If a tune uses a note your harmonica doesn’t have, you bend to reach it or change harmonica.</p>`,
slide:()=>`<p>The button on the right raises every note by one small step. Let go and the note drops back.</p><ul class="why"><li>Press it with your first finger, quickly and all the way.</li><li>Keep breathing while you press, so the note doesn’t stop.</li><li>Move the slide just before the note, never after it.</li></ul><p>Pressing the slide on E gives F, and on B gives C, so those notes can be played in two places. Use whichever keeps your breath smooth.</p>${cpad()}`,
care:()=>`<ul class="why"><li>Warm it in your hands before playing. A cold one collects moisture, and the thin valves inside stick.</li><li>Breathe gently. Hard breath chokes the notes.</li><li>Rinse your mouth first. Food and sweet drinks make the slide stick.</li><li>Tap it on your palm after playing, holes down, and let it dry before you shut the case.</li></ul>`,
music:c=>{const m=MUSIC[mus];return `${styles()}<h2 style="margin-top:12px">${m[0]}</h2><p>${m[1]}</p>${c?`<div class="say"><b>${CMUS[mus][1]}</b><span>${CMUS[mus][2]}</span></div><p><b>Harmonica to use:</b> ${CMUS[mus][0]}.${ofMine(CMUS[mus][0])}</p><h3>Where the notes are, on a C chromatic</h3><p>${m[5]}</p>`:`<div class="say"><b>Bring: ${m[2]}</b><span>${m[3]}${ofMine(m[2])}</span></div><h3>Where the notes are</h3><p>${m[4]}</p>`}${m[6]?`<h3>Try the start of ${m[6][0]}</h3><div class="sing" id="tune">${m[6][c?2:1].split(' ').map(t=>`<span>${t}</span>`).join('')}</div><div class="row"><button class="go" data-tune>Hear the notes</button></div><p class="soft">Every note is the same length here. Listen to a recording for the rhythm.</p>`:'<p class="soft">Work this one out by ear. The lesson “Your first song” shows you how.</p>'}${musicBlock(mus,inst)}`},
help:c=>`${LIPS(c)}<p>${c?'If this feels harder than your diatonic, you are not alone. Start with the first four.':'Almost everyone meets these. Tap a question for the answer.'}</p>${HELP[c?'c':'d'].map(([q,a,t],i)=>`<details class="faq" ${i?'':'open'}><summary>${q}</summary><p>${a}</p>${t?`<p><b>Practise:</b> ${t}</p>`:''}</details>`).join('')}`,
which:c=>finder(c)+(c?`<h2 style="margin-top:24px">Which harmonica to own</h2><p>There are two questions here. Which key should you <b>play in</b>, and which harmonica should you <b>own</b>? One C harmonica plays in every key, so start with the first.</p><h3>Keys to play in, on a C chromatic</h3><ul class="keysg">${[['C','No slide','1↑','The place to start. Simple Thai, Chinese and children’s tunes.'],['G','1 slide note','3↑','Irish and Scottish tunes, folk songs, guitar songs.'],['F','1 slide note','2↓','Slow pop songs, hymns, singing along.'],['D','2 slide notes','1↓','Irish and American fiddle tunes.'],['B♭','2 slide notes','3↓ with the slide in','Jazz, and playing with horns.'],['E♭','3 slide notes','1↓ with the slide in','Jazz and slow ballads.'],['A','3 slide notes','3↓','Fiddle tunes, and songs with guitar.'],['D♭','Slide in all the time','1↑ with the slide in','Sounds hard, but it is C with the button held.'],['Am','No slide','3↓','Sad tunes, such as Sakura Sakura.'],['Dm','No slide for most tunes','1↓','Dark folk songs and blues.']].map(k=>`<li><strong>${k[0]}</strong><div><b>${k[1]}. Home note ${k[2]}</b><br><span>${k[3]}</span></div></li>`).join('')}</ul><p class="soft">Am and Dm are the minor, darker-sounding versions of A and D.</p>
<h3>Harmonicas to own</h3><ul class="keysg"><li><strong>C</strong><div><b>Get this first</b><br><span>Every kind of music. Nearly all lessons use it, and it carries better in a group than a G.</span></div></li><li><strong>G</strong><div><b>Lower and softer</b><br><span>Irish tunes and quiet playing. The best second one for folk.</span></div></li><li><strong>D</strong><div><b>For fiddle music</b><br><span>Puts Irish and American fiddle tunes where they need little or no slide.</span></div></li><li><strong>B♭</strong><div><b>For sad, slow tunes</b><br><span>Makes C minor easy to play smoothly.</span></div></li></ul><p>Other keys use the same holes, but every note has a different name. Add one only when you know your C well.</p>`:`<p><b>If you are buying your first one, get C.</b> Then A, D and G, then F and B♭. Those six cover most of what people play together. If you mainly want Irish music, get D and G before A.</p><details class="faq"><summary>All twelve keys in one list</summary><p>Every key has the same holes. What changes is how high it sounds and who you can play with. The bar shows how high each one is.</p><ul class="keysg">${KEYS.map((k,i)=>`<li><strong>${k}</strong><div><b>${KEYD[k][0]}</b><i style="width:${15+i*7.7}%"></i><span>${KEYD[k][1]}</span></div></li>`).join('')}</ul><p>Low harmonicas need slower, softer breath. High ones answer faster, but their bends are smaller and harder to control.</p></details>`),
fit:(c,f)=>c?`<p>Your chromatic has all twelve notes across three octaves, so the notes themselves are almost never the problem.</p><ul class="why"><li><b>You find every note slowly, but can’t play it at speed.</b> That is skill. Slow it down and repeat.</li><li><b>There is too much slide work.</b> Try starting the tune from another note. One starting place is often much easier.</li><li><b>It goes too low.</b> The lowest note is 1↑. Start the tune four holes higher.</li><li><b>It sounds wrong because of chords or blues bends.</b> A diatonic does those better.</li></ul>`:`${pick()}<p>Some songs fail because of the harmonica and some because of a skill you haven’t learnt yet. Work out which it is:</p>
<ul class="why"><li><b>You find every note slowly, but can’t play it at speed.</b> That is skill. Slow it down and repeat.</li><li><b>It works alone but clashes with the recording.</b> The song is in another key. Play it alone in ${key}, or use a harmonica that matches the song.</li><li><b>One note isn’t anywhere.</b> Your harmonica only has seven of the twelve notes without bending. You bend to reach the others, or use the chromatic.</li><li><b>Only the low part fails.</b> Holes 1 to 3 have no plain ${pc('F')} or ${pc('A')}. Start the song around hole 4 instead.</li></ul>
<h3>Check a song</h3><p>Tap every note the song uses, after moving it to start where it sounds right to you. This example has one note that needs a bend.</p><div class="pickn">${Object.keys(ORD).map(n=>`<button data-song="${n}" aria-pressed="${songNotes.has(n)}">${n}</button>`).join('')}</div><div class="say" role="status"><b>${f[0]}</b><span>${f[1]}</span></div>`,
travel:c=>c?`<p>For a quiet trip, a diatonic is smaller and tougher. Bring your chromatic when you are in the middle of learning it, or when the music you love needs all twelve notes, such as classical.</p><ul class="pack"><li><b>Most trips</b><span>1 harmonica</span><span>Your chromatic. It covers every key, so one is enough.</span></li><li><b>Beach, dust or camping</b><span>Leave it</span><span>Sand and dust jam the slide. Take a diatonic.</span></li></ul><h3>What music do you like?</h3>${styles()}<div class="say" role="status"><b>${MUSIC[mus][0]}: ${CMUS[mus][0]}</b><span>${ofMine(CMUS[mus][0])} ${CMUS[mus][1]}. ${CMUS[mus][2]}</span></div><h3>Pack it</h3><ul class="why"><li>Keep it in its hard case, in the bag you carry with you.</li><li>Don’t leave it in a hot car or in direct sun.</li><li>Make sure nothing presses on the slide button.</li></ul><h3>Play quietly</h3><ul class="why"><li>Close your hands around the back of it and breathe softly.</li><li>Stay on holes 1 to 6. The high holes carry furthest.</li><li>Choose a park, a beach or a balcony in the daytime. On trains, on planes and late in a hotel, leave it in the case and learn a song by listening.</li></ul>
`:`<p>Take one, or two on a longer trip. You’ll be playing alone, so you don’t have to match anyone’s key. Choose by the music you like and how loud you want to be.</p><h3>What music do you like?</h3>${styles()}<div class="say" role="status"><b>${MUSIC[mus][0]}: ${MUSIC[mus][2]}</b><span>${MUSIC[mus][3]}${ofMine(MUSIC[mus][2])}</span></div>
<h3>How they feel on a trip</h3><ul class="pack"><li><b>G or A</b><span>Softest</span><span>Low and warm. Best for hotel rooms and evenings.</span></li><li><b>C</b><span>All-round</span><span>Middle sound, and it matches most lessons.</span></li><li><b>D</b><span>Bright</span><span>Lively outdoors, and right for Irish tunes.</span></li><li><b>E, F or F♯</b><span>Leave at home</span><span>High and piercing in a quiet place.</span></li></ul>
<h3>How many?</h3><ul class="pack"><li><b>A few days</b><span>1</span><span>The one that fits your music.</span></li><li><b>Two weeks or more</b><span>2</span><span>One low and one brighter, such as G and C, or G and D for Irish music.</span></li></ul><h3>Look after it</h3><ul class="why"><li>Keep it in its case, in the bag you carry with you.</li><li>Don’t leave it in a hot car or in direct sun.</li><li>Rinse your mouth before you play, because food and sweet drinks make the reeds stick.</li><li>Tap it on your palm after playing, holes down, and let it dry before you shut the case.</li></ul>
<h3>Play quietly</h3><ul class="why"><li>Close your hands around the back of it and breathe softly.</li><li>Stay on holes 1 to 6. The high holes carry furthest.</li><li>Choose a park, a beach or a balcony in the daytime. On trains, on planes and late in a hotel, leave it in the case and learn a song by listening.</li></ul>
<h3>Ten quiet minutes</h3><p>Two minutes of slow breathing on holes 1, 2 and 3, five minutes on a song you know, then three minutes working out one line of a song you heard that day.</p>`};
const V={
goals:()=>GU.goals(),skill:()=>GU.skill(),...MU.views,
today(){const p=plan(),D=day(),d=D.done.filter(Boolean).length,first=!S.days[inst].length&&!d&&!D.goal,n=p.findIndex((_,i)=>!D.done[i]),c=inst=='c',wk=S.days[inst].length,L=S.last[inst],low=x=>/^(Work|A |One|Move|Steady|Train|Tongue|Warm|The|Slide|Every|Quick|Bend|Home|Leave|Play|Remember|High|Full|Vibrato|Hand|Make|Find)/.test(x)?x[0].toLowerCase()+x.slice(1):x;
const facts=[L&&L.date!=today()&&`Last time: ${L.n} of 5 parts.`,wk&&`You have practised on ${wk} day${wk>1?'s':''}.`,S.first&&`First whole tune played: ${S.first.n}.`].filter(Boolean),ex=D.goal&&S.music&&GU.extra(D.goal),rec=stageNow()>0&&(!S.rec||Date.now()-new Date(S.rec)>6*864e5);
return `<div class="hero"><div><h1>${d==5?'Practice finished':first?'Your first practice':'Ready to play'}</h1><p>${first?(c?'Twenty minutes in five short parts, for the harmonica with 12 holes and a slide button.':'Twenty minutes in five short parts, for the small harmonica with 10 holes, in any key.'):`${D.goal?'Working towards: '+GU.name(D.goal)+'. '+GU.ready(D.goal).join(' of ')+' skills ready.':`${c?'Chromatic':'Diatonic'} stage ${D.stage+1}, ${LIST()[D.stage][0].toLowerCase()}.`} ${d} of 5 parts done today.`}</p>${n<0?`<p>${nextUp()?`Next: ${nextUp()}.`:'You can repeat any part below.'}</p>`:`<button class="go" data-start="${n}">${first?'Start practice':(d?'Carry on with ':'Start with ')+low(p[n][0])}</button>`}</div>${scene()}</div>
<div class="wrap two"><section><h2>Today, 20 minutes</h2><p>Tap a part to open it. Tap the box when it is done.</p><ul class="steps">${p.map((x,i)=>`<li class="part"><button class="tickbox" data-day="${i}" aria-pressed="${!!D.done[i]}" aria-label="Done: ${x[0]}">${tick}</button><button class="open2" data-start="${i}"><span><b>${x[0]}</b><span class="soft">${x[2]}</span></span><span class="min">${x[1]} min <i aria-hidden="true">›</i></span></button></li>`).join('')}</ul>${facts.length?`<p class="soft">${facts.join(' ')}</p>`:''}${behind()?`<button class="alt" data-newday>${S.goal[inst]?'Start practice for my goal today':`Use stage ${stageNow()+1} practice today`}</button>`:''}${ex?`<div class="say"><b>Extra, 3 minutes: ${ex[1]}</b><span>Your goal needs this Music exercise too.</span><button class="alt" data-mdrill="${ex[0]}">Open it</button></div>`:''}${rec?'<div class="say"><b>Once a week</b><span>Record one tune on your phone. Compare it with last week.</span><button class="alt" data-rec>Done this week</button></div>':''}${S.goal[inst]||!stageNow()?'':'<div class="say"><b>Can you do the steps, but not smoothly?</b><span>Choose a goal. The app then checks how smooth and fast you are, and builds your practice from what is missing.</span><button class="alt" data-go="goals">Choose a goal</button></div>'}</section>
<section>${myList()||first?'':'<div class="say"><b>Which harmonicas do you have?</b><span>Tell the app, and it shows what fits them.</span><button class="alt" data-mine>Add my harmonicas</button></div>'}<h2>${c?'Chromatic':'Diatonic'} in ${key}</h2><p>Tap a hole to choose it, then hear it. ↑ means breathe out. ↓ means breathe in.</p>${c?cpad():pad(stageNow()<3)}</section></div>`},
stages(){const c=inst=='c',L=c?CHROM:STAGES,here=stageNow();return `<div class="wrap"><section><h1>${c?'Chromatic':'Diatonic'} stages</h1><p>${c?'Five':'Six'} stages. Every stage is open. Move on when you pass its test, however long it takes. Songs get harder as you climb.</p><div class="row"><button class="alt" data-go="tests">All tests</button></div></section><ol class="line">${L.map((s,i)=>{const d=s[2].filter((_,j)=>isDone(i,j)).length,o=open==null?i==here:open==i,W=WHOLE[inst][i],G=(c?CSONGS:SONGS)[i];return `<li class="${d==s[2].length?'done':i==here?'here':''}"><details data-i="${i}" ${o?'open':''}><summary><h2>${i+1}. ${s[0]}</h2><p>${s[1]}</p><em>${i==here?'You are here. ':''}${d} of ${s[2].length} done</em></summary>${i==here?'':`<button class="alt" data-stage="${i}" style="margin:10px 0 0">Practise this stage each day</button>`}<ul class="steps">${s[2].map((t,j)=>`<li class="tl"><button data-t="${i},${j}" aria-pressed="${isDone(i,j)}">${tick}<span>${t}</span><span></span></button>${TOOL[inst][i][j]?`<button class="open" data-tool="${i},${j}" aria-label="${j==s[2].length-1?'Open test':'Open tool'}: ${t}">${j==s[2].length-1?'Take test':'Practise'}</button>`:''}</li>`).join('')}</ul><div class="song"><h3>One whole tune: ${TUNES[W.id].n}</h3><p>${W.say}</p><button class="alt" data-tunepage="${i}">Open the tune</button></div><div class="song"><h3>More songs here: ${G[0].toLowerCase()}</h3><p>${G[1]}. ${G[2]}.</p><p>${G[3].join('<br>')}</p></div><p class="extra">Extra, in Music: ${EXTRA[inst][i].map(k=>`<button class="link" data-extra="${i},${k}">${MU.lesson(k)}</button>`).join(' and ')}</p>${d<s[2].length?ask==i?`<div class="say"><b>Mark all of stage ${i+1} as done?</b><span>You can undo this.</span><div class="row"><button class="alt" data-allof="${i}">Yes, I can already do all of these</button><button class="alt" data-askall="">No</button></div></div>`:`<p class="extra">Already play? <button class="link" data-askall="${i}">Mark this stage as done</button></p>`:''}</details></li>`}).join('')}</ol></div>`},
tune(){const W=WHOLE[inst][tu.i],L=tuneLines(),h=hidden();return `<div class="wrap two"><section><div class="row"><button class="alt" data-tostage="${tu.i}">Back to stage ${tu.i+1}</button></div><h1>${TUNES[W.id].n}</h1><p>${W.ways[tu.way][2]||W.say}</p>${W.ways.length>1?`<div class="pickw">${W.ways.map((w,i)=>`<button class="pick" data-way="${i}" aria-pressed="${i==tu.way}">${w[0]}</button>`).join('')}</div>`:''}<div class="row"><button class="alt" data-playtune>${run?'Stop the sound':'Play me the sound'}</button>${micBtn()}${W.hide?`<button class="alt" data-showholes>${tu.show?'Hide the holes':'Show the holes'}</button>`:''}</div>${h?'<div class="say"><b>Find it by ear first</b><span>Hum the first line. Find its first note, then ask if the next one is higher, lower or the same.</span></div>':tuneTab(L)}</section>
<section>${(inst=='c'?charp:harp)(h?[]:tabHoles(part()[3][pos]))}${h?micSay('The app names each hole you play.'):micSay('The app follows the tune and moves on when it hears each note.')}<p class="soft">A wider box is a longer note. Between two of the same note, stop your breath for a moment.</p></section></div>`},
help(){return `<div class="wrap"><section style="max-width:760px"><div class="row"><button class="alt" data-helpback>Back</button></div><h1>Help</h1><p>You can’t break anything by pressing buttons. Play gently, and nothing will break in the harmonica either.</p>
<details class="faq" id="h-mic" ${helpOpen=='mic'?'open':''}><summary>The app can’t hear me</summary>${MICHELP}</details>
<details class="faq"><summary>I hear nothing</summary><ul class="why"><li>Turn up the volume while a sound is playing.</li><li>On an iPhone, check that the silent switch on the side is off.</li><li>If headphones or a speaker are connected, the sound may be going there.</li><li>Press the sound button again. Some phones stay silent until the second press.</li></ul></details>
<details class="faq"><summary>My ticks have gone</summary><p>Your ticks are kept on one device, in one browser. Open the app in the browser you used before, and not in a private window.</p><p>Diatonic and Chromatic each have their own ticks. Tap the other one at the top.</p><p>If they are really gone, bring back a saved copy below.</p></details>
<h2>Playing</h2><div class="row"><button class="alt" data-mine>My harmonicas</button><button class="alt" data-go="start">How to hold it and breathe</button><button class="alt" data-lesson="help">Common playing problems</button></div>
<h2>Bigger text</h2><button class="tickline" data-big aria-pressed="${S.big}">${tick}<span>Make everything bigger</span></button>
<h2 id="copy">Keep my progress safe</h2><p>Save a copy now and then, in case this phone is lost or changed. The same copy moves your ticks to another device.</p><div class="row"><button class="alt" data-export>Save a copy</button><button class="alt" data-import>Bring back a saved copy</button><input type="file" id="file" accept=".json,application/json" hidden></div></section></div>`},
mine(){const block=(m,n,t)=>`<section><h2>${n}</h2><p>${t}</p><div class="kfs" role="group" aria-label="${n}, keys you have">${KEYS.map(k=>`<button data-own="${m},${k}" aria-pressed="${S.own[m].includes(k)}">${k}</button>`).join('')}</div></section>`;return `<div class="wrap"><section><div class="row"><button class="alt" data-mineback>Back</button></div><h1>My harmonicas</h1><p>Tap the key of each one you have. The key is the letter printed on it. Tap again to take it off.</p><div class="say" role="status"><b>${myList()||'None added yet'}</b><span>The app uses this list for scales, songs, chords and “Find key”.</span></div></section></div><div class="wrap two">${block('d','Diatonic','10 holes, no button on the side.')}${block('c','Chromatic','12 holes, or more, and a button on the side. Most are in C.')}</div><div class="wrap"><div class="row"><button class="go" data-mineback>Done</button></div></div>`},
start(){const c=inst=='c',first=!S.days.d.length&&!S.days.c.length;return `<div class="wrap"><section style="max-width:760px"><div class="row between"><h1>Before you start</h1><button class="alt" data-go="today">Skip</button></div>${PICTURE(c)}<h2>Which harmonica have you got?</h2><div class="pickw"><button class="pick" data-inst="d" aria-pressed="${!c}">10 holes, no button on the side (Diatonic)</button><button class="pick" data-inst="c" aria-pressed="${c}">A button on the side (Chromatic)</button></div>${first?`<div class="row"><label for="firstkey"><b>Which letter is printed on it?</b></label><select id="firstkey"><option value="">Not sure</option>${KEYS.map(k=>`<option ${S.own[inst][0]==k?'selected':''}>${k}</option>`).join('')}</select></div><p class="soft">That is its key. Have more than one? Add them later in Tools.</p>`:'<div class="row"><button class="alt" data-mine>My harmonicas</button></div>'}<ol class="why bigsteps">${START(c).map(t=>`<li>${t}</li>`).join('')}</ol><div class="row">${first?'<button class="go" data-start="0">Start my first practice</button>':'<button class="go" data-go="today">Go to today’s practice</button>'}</div></section></div>`},
harmonica(){return inst=='c'?chrom():`<div class="wrap"><section><div class="row"><button class="alt" data-go="tools">Back to Tools</button></div><h1>Diatonic in ${key}</h1>${pick()}<p>Blow notes are above the hole number and draw notes are below it. Choose a hole, then press a note to hear it.</p>${pad()}</section><section><h2>Chords to try</h2><div class="play">${[['C4,E4,G4','123↑',''],['G4,B4,D5','234↓',''],['D5,F5,A5','456↓',' minor']].map(([n,h,m])=>{const a=n.split(',').map(x=>tr(x));return `<button data-n="${a}"><b>${h}</b>${nm(a[0])}${m} chord: ${a.map(nm).join(', ')}</button>`}).join('')}</div></section></div>`},
tests(){const c=inst=='c',L=LIST();return `<div class="wrap"><section><div class="row"><button class="alt" data-go="stages">Back to stages</button></div><h1>${c?'Chromatic':'Diatonic'} tests</h1><p>One test for each stage. Everything you need is inside the test. Take any of them at any time, as often as you like.</p></section><ul class="steps">${L.map((s,i)=>{const j=s[2].length-1,t=TOOL[inst][i][j];return `<li class="tl" style="padding:14px 0"><div><h3>${i+1}. ${TNAME[inst][i]}</h3><p>${s[2][j].replace('Test: ','').replace(/^./,x=>x.toUpperCase())}.</p><p class="soft">${TDOES[t.k]}${!c&&i==4?' It also has a 15-minute clock.':''}</p>${isDone(i,j)?`<b>${S.pass[idOf(i,j)]?'Passed':'You ticked this'}</b>`:''}</div><button class="open" data-tool="${i},${j}" aria-label="Open test ${i+1}">${isDone(i,j)?'Again':'Open'}</button></li>`}).join('')}</ul></div>`},
tool(){const c=inst=='c',st=(c?CHROM:STAGES)[X.i],t=X.t,test=isTest(),title=test?TNAME[inst][X.i]:st[2][X.j],done=isDone(X.i,X.j);let h='',ready=false;
if(t.k=='deck'){const x=X.items[X.at],n=X.items.length,ok=X.ok.filter(Boolean).length;ready=!x;
h=x?`<div class="big">${x.b}<small>${x.s?x.s+', ':''}${X.at+1} of ${n}</small></div>${x.a?`<div class="row">${X.show?`<p><b>Answer: ${x.a}</b></p>`:'<button class="alt" data-show>Show answer</button>'}</div>`:''}${x.n&&!x.a&&/^(2↓|3↑)$/.test(x.b)&&inst=='d'?'<p class="soft">2↓ and 3↑ are the same note. Either is right.</p>':''}<div class="row">${x.n||x.q||x.trk!=null?`<button class="alt" data-hear>${x.trk!=null?(back?'Stop track':'Play track'):'Hear it'}</button>`:''}</div><div class="row"><button class="yes" data-mark="1">${t.yes}</button><button class="no" data-mark="0">${t.no}</button></div>`:`<div class="say" role="status"><b>${ok} of ${n}${ok>=t.need?', passed':''}</b><span>${ok>=t.need?S.pass[X.id]&&test?'It is ticked for you.':'You can tick this off now.':`You need ${t.need}. Practise the ones you missed: ${[...new Set(X.items.filter((_,i)=>!X.ok[i]).map(y=>y.b=='?'?y.a:y.b))].join(', ')}.`}</span></div><div class="row"><button class="alt" data-again>Try again</button></div>`;
h+=`<div class="score" aria-label="${ok} right so far">${X.items.map((_,i)=>`<i class="${X.ok[i]==null?'':X.ok[i]?'y':'n'}">${X.ok[i]==null?'':X.ok[i]?'✓':'✕'}</i>`).join('')}</div>${X.ok.length?'<div class="row"><button class="alt" data-undo>Undo the last mark</button></div>':''}`;if(x&&hears(t))h+=micBox(test?'The app marks the first steady note you play. Or mark each one yourself.':'The app moves on when it hears a clean note. Or mark each one yourself.')}
if(t.k=='hold')h=`<div class="big">${t.t.replace(/^(\d)(4)↑$/,'1 + 4↑')}<small>${t.say||(t.t.length>2&&!t.t.includes('′')?'All three holes together':'One steady note')}</small></div><p class="clock" id="clock">${mmss(X.left)}</p><p>One breath, ${t.sec} seconds, no gaps.</p><div class="row"><button class="alt" data-hold>Play me the sound</button><button class="alt" data-run>${run?'Stop':'Start the clock'}</button></div>${t.t.includes('14')?'':`<div class="held" aria-hidden="true"><i id="held" style="width:${Math.min(100,X.held/t.sec*100)}%"></i></div>${X.good?'<div class="say good" role="status"><b>Held for '+t.sec+' seconds</b><span>You can tick this off.</span></div>':''}${micBox('The app fills the bar while your note stays clean.')}`}`;
if(t.k=='beat')h=`<div class="tab">${t.p.map(x=>`<span>${x}</span>`).join('')}</div><p class="clock" id="clock">${mmss(X.left)}</p><p>${bpm} beats a minute. Change the speed in Tools.</p><div class="row"><button class="go" data-run>${run?'Stop':'Start the beat'}</button></div>`;
if(t.k=='hold'||t.k=='beat'){if(X.end)h+='<div class="say" role="status"><b>Time’s up</b><span>If you kept going to the end, tick it off.</span></div>'}
if(t.k=='songs'){const R=rows(),d=R.filter(x=>x.d).length;h=`<p>${t.say}</p><div class="row"><button class="alt" data-jumpto="songs">How to play and choose a song</button></div>${test&&!c&&X.i==4?`<p class="clock" id="clock">${mmss(X.left)}</p><div class="row"><button class="go" data-run>${run?'Stop clock':'Start 15 minutes'}</button></div>`:''}<ul class="songs">${R.map((x,i)=>`<li><h3>${t.rows[i]}</h3><label>Song name<input type="text" id="sn${i}" data-f="n" data-r="${i}" value="${esc(x.n)}" placeholder="Write the name here"></label><label>Notes, such as the first few holes<input type="text" id="sh${i}" data-f="h" data-r="${i}" value="${esc(x.h)}" placeholder="5↑ 4↓ 4↑"></label><button data-played="${i}" aria-pressed="${x.d}">${tick}<span>I played it</span></button></li>`).join('')}</ul><p><b>${d} of ${R.length} played</b></p>`}
if(t.k=='jam')h=`<p>Play anything that fits. Start with one note, listen, then add more.</p><ul class="songs">${t.rows.map(([k,o],i)=>`<li><h3>${TRACK[k].n} in ${nm(name(midi(TRACK[k].k+'4')+off()+o,c||undefined))}</h3><button class="alt" style="padding:10px 18px;justify-self:start" data-jam="${i}">${back&&X.jam==i?'Stop track':'Play track'}</button><button data-got="${i}" aria-pressed="${!!X.ok[i]}">${tick}<span>I played along to the end</span></button></li>`).join('')}</ul>`;
return `<div class="wrap"><section style="max-width:680px"><div class="row"><button class="alt" data-go="${X.from}">Back${X.from=='lesson'?'':' to '+X.from}</button>${NEEDS[IDS[inst][X.i][X.j]]&&X.from!='lesson'?`<button class="alt" data-lesson="${NEEDS[IDS[inst][X.i][X.j]]}">How to do it</button>`:''}</div><h1>${title}</h1>${h}${!X.i&&hears2(t)?LIPS(c):''}<ul class="steps" style="border-top:1px solid var(--line)"><li><button data-t="${X.i},${X.j}" aria-pressed="${done}">${tick}<span><b>${done?(test?S.pass[X.id]?'Passed':'You ticked this':'Done'):(test?'Tick this test myself':'Tick this off')}</b></span><span></span></button></li></ul></section></div>`},
tools(){const T=TRACK[style].t.map(c=>pc(c[0])+c.slice(1));return `<div class="wrap two"><section><h1>Tools</h1><h2>My harmonicas</h2><p>${myList()||'The app doesn’t know yet which ones you have.'}</p><div class="row"><button class="alt" data-mine>${myList()?'Change my harmonicas':'Add my harmonicas'}</button></div><h2>Hear what I play</h2>${pick()}${inst=='c'?charp():harp()}${micBox()}<div class="row"><button class="alt" data-go="harmonica">See and hear every hole</button></div></section>
<section><h2>Steady beat (metronome)</h2><p class="clock" id="bpm">${bpm}</p><label for="tempo">Beats per minute</label><input id="tempo" type="range" min="40" max="180" value="${bpm}"><p class="soft">Start slowly. After three clean plays, add 5 beats a minute.</p><div class="row"><button class="alt" data-met>${met?'Stop':'Start'} metronome</button></div>
<h2 style="margin-top:20px">Backing track</h2><div class="row">${Object.entries(TRACK).map(([k,v])=>`<button class="pick" data-style="${k}" aria-pressed="${k==style}">${v.n} in ${pc(v.k)}</button>`).join('')}</div><p>${T.length} bars, then it starts again. It fits a harmonica in ${key}.${style=='pop'?` ${pc('A')}m means ${pc('A')} minor, a sadder-sounding chord.`:''}</p><div class="twelve">${T.map((c,i)=>`<span class="${back&&i==bar?'now':''}">${c}</span>`).join('')}</div><div class="row"><button class="alt" data-back>${back?'Stop':'Play'} backing track</button></div><h2 style="margin-top:20px">Keep my progress safe</h2><div class="row"><button class="alt" data-help="copy">Save a copy, or bring one back</button></div></section></div>`},
learn(){const L=LESS[inst],row=([k,n,d])=>`<li><button class="less" data-lesson="${k}"><b>${n}</b><span class="soft">${d}</span></button></li>`;return `<div class="wrap"><section><h1>Learn the ${inst=='c'?'chromatic':'diatonic'}</h1><ul class="steps"><li><button class="less" data-go="start"><b>Before you start</b><span class="soft">How to hold it and breathe</span></button></li>${L.filter(x=>!x[3]).map(row).join('')}</ul><h2>Later</h2><ul class="steps">${L.filter(x=>x[3]=='later').map(row).join('')}</ul></section></div>`},
lesson(){const c=inst=='c',L=LESS[inst].find(x=>x[0]==les),f=fit();return `<div class="wrap"><section style="max-width:760px"><div class="row">${L[3]=='how'?'<button class="alt" data-lesson="how">Back to How to do it</button>':'<button class="alt" data-go="learn">Back to Learn</button>'}</div><h1>${L[1]}</h1>${LX[les](c,f)}</section></div>`},
practice(){const x=plan()[step],tn1=x[5]?.tune,sec=x[5]?.secret,h=TECH.find(t=>t[0].test(x[0]))?.[1],k=HOWFOR[inst].includes(h)&&h;if(pos>=x[3].length)pos=0;return `<div class="wrap two"><section><div class="row"><button class="alt" data-go="today">Leave practice</button><span class="soft">Part ${step+1} of 5</span></div><h1>${x[0]}</h1><p>${x[2]}.</p>${tn1!=null?tuneTab(tuneHoles(inst,WHOLE[inst][tn1].id,WHOLE[inst][tn1].ways[0][1])):`<div class="tab">${x[3].map((t,i)=>`<span class="${i==pos?'now':''}">${sec?i<pos?show(t):'?':show(t)}</span>`).join('')}</div>`}<div class="row"><button class="alt" data-hearall>Play me the sound</button>${micBtn()}</div><p class="clock" id="clock">${mmss(left)}</p><div class="row"><button class="alt" data-clock>${run?'Pause the clock':left<=0?'Start the clock again':left<x[1]*60?'Carry on':'Start the clock'}</button><button class="alt" data-done>Done, next part</button></div>${left<=0?'<p role="status"><b>Time’s up.</b> Go on, or play for longer.</p>':''}</section>
<section>${(inst=='c'?charp:harp)(sec?[]:tabHoles(x[3][pos]))}${micSay(sec?'The app tells you when you find the note.':'The app follows the holes and moves on when it hears each note.')}${day().stage||day().ids?'<h3 style="margin-top:12px">If it goes wrong</h3><p>Slide the harmonica, and keep your head still. Go slowly enough that every note is clean, and rest if you feel dizzy.</p>':/^123/.test(x[3][0])?THREE:LIPS(inst=='c')}${tn1!=null?'<p class="soft">A wider box is a longer note. Between two of the same note, stop your breath for a moment.</p>':''}<div class="row">${k?`<button class="alt" data-lesson="${k}">How to do it</button>`:''}<button class="alt" data-lesson="help">Common playing problems</button></div></section></div>`}};
const TECH=[[/^(Bend|High bends|Londonderry)/,'bending'],[/^Tongue/,'tongue'],[/^Vibrato/,'vibrato']];
// which Music lessons go with each stage
const EXTRA={d:[['home'],['numbers'],['chords','bass'],['harp'],['find','jam'],['scales']],c:[['home'],['notes'],['numbers'],['scales'],['find','jam']]};
const hears2=t=>t.k=='hold'||t.k=='deck'&&hears(t);
// ---- one whole tune
let tu={i:0,way:0,show:false},ask=null,fromStage=null,helpFrom='today',helpOpen='';
const tuneLines=()=>tuneHoles(inst,WHOLE[inst][tu.i].id,WHOLE[inst][tu.i].ways[tu.way][1]),hidden=()=>!!WHOLE[inst][tu.i].hide&&!tu.show;
// with the holes hidden the app only names what it hears
const tunePart=()=>['','','',hidden()?[]:tuneLines().flat().map(x=>x.hole),null,{tune:tu.i}];
const tuneTab=L=>{let n=0;return L.map(l=>`<div class="tab tune">${l.map(x=>`<span class="${n++==pos?'now':''}${x.beats>=2?' long':''}">${show(x.hole)}${x.word?`<small>${x.word}</small>`:''}</span>`).join('')}</div>`).join('')};
function openTune(i){tu={i,way:0,show:false};go('tune')}
// play a list of [hole, beats] and light each box as it sounds
function playLine(sel,list){stopAll();audio();let t=.05;const el=document.querySelectorAll(sel),t0=ac.currentTime,at=[];list.forEach(m=>{notes(m[0]).forEach(n=>tone(midi(n),t0+t,m[1]*.5));at.push(t);t+=m[1]*.55});run=setInterval(()=>{const x=ac.currentTime-t0;let k=-1;at.forEach((a,i)=>{if(x>=a)k=i});if(x>t){k=-1;clearInterval(run);run=null;if(view=='tune')draw()}el.forEach((e,i)=>e.classList.toggle('now',i==k))},40)}
function help(what=''){if(view!='help'){helpFrom=view;helpOpen=what}go('help');if(what=='copy')$('#copy')?.scrollIntoView()}
const myList=()=>[['d','Diatonic'],['c','Chromatic']].filter(([m])=>S.own[m].length).map(([m,n])=>`${n} in ${S.own[m].join(', ')}.`).join(' ');
let mineFrom='tools';
function pick(){const o=k=>`<option ${k==key?'selected':''}>${k}</option>`,own=S.own[inst];return `<div class="row"><label for="key"><b>Key of the harmonica in your hand</b></label><select id="key">${own.length?`<optgroup label="Mine">${own.map(o).join('')}</optgroup><optgroup label="Other keys">${KEYS.filter(k=>!own.includes(k)).map(o).join('')}</optgroup>`:KEYS.map(o).join('')}</select></div><p class="soft">The key is printed on the harmonica. Hole numbers stay the same in every key, so you learn a song once and it works on all of them.</p>`}
const cn=(h,draw)=>{const i=(h-1)%4,o=4+Math.floor((h-1)/4)+(!draw&&i==3?1:0),n=(draw?CD:CB)[i];return tr(!slide?n+o:h==12&&draw?'D7':UP[n]+(n=='B'?o+1:o),key=='C'||sharp())};
const charp=(on=[],bad=[])=>`<div class="harp ch"><div>${[...Array(12)].map((_,i)=>{const h=i+1;return `<button data-ch="${h}" class="${bad.includes(h)?'bad':on.includes(h)?'on':''}" aria-label="Hole ${h}, blow ${nm(cn(h))}, draw ${nm(cn(h,1))}"><i>${nm(cn(h))}↑</i><strong>${h}</strong><i>${nm(cn(h,1))}↓</i></button>`}).join('')}</div></div>`;
const cpad=()=>charp([csel])+`<div class="play"><button data-n="${cn(csel)}"><b>${csel}↑ ${nm(cn(csel))}</b>Blow (breathe out)</button><button data-n="${cn(csel,1)}"><b>${csel}↓ ${nm(cn(csel,1))}</b>Draw (breathe in)</button><button data-slide aria-pressed="${slide}" class="sl"><b>Slide ${slide?'in':'out'}</b>${slide?'Tap to let go':'Tap to press'}</button></div>`;
function chrom(){return `<div class="wrap"><section><div class="row"><button class="alt" data-go="tools">Back to Tools</button></div><h1>Chromatic in ${key}</h1>${pick()}<p>Blow notes are above the hole number and draw notes are below it. The same pattern repeats every four holes. Pressing the slide raises every note by one small step.</p>${cpad()}</section><section><h2>Chords to try</h2><div class="play">${[['C4,E4,G4','123↑',''],['D4,F4,A4','123↓',' minor']].map(([n,h,m])=>{const a=n.split(',').map(x=>tr(x));return `<button data-n="${a}"><b>${h}</b>${nm(a[0])}${m} chord: ${a.map(nm).join(', ')}</button>`}).join('')}</div><p>4↑ and 5↑ are the same note, and so are 8↑ and 9↑. Use whichever is nearer.</p></section></div>`}
const ORD={C:1,'C♯':1,D:1,'D♯':1,E:1,F:1,'F♯':1,G:1,'G♯':1,A:1,'A♯':1,B:1};
const BASE={'C♯':'bend 1↓ or 4↓','F♯':'bend 2↓ or 9↑','G♯':'bend 3↓ or 6↓','A♯':'bend 3↓ or 10↑','D♯':'bend 8↑, or overblow lower down'};
const back2=n=>SH[(SEMI[n[0]]+(n[1]?1:0)-off()+24)%12];
function fit(){const odd=[...songNotes].filter(n=>BASE[back2(n)]);return !songNotes.size?['Tap the notes in your song','The answer appears here.']:!odd.length?[`Your ${key} harmonica has every note`,'If it still won’t come, slow it down. If your song goes below hole 4, try starting higher: the low end is missing two notes.']:[odd.length>2?'Use the chromatic, or a harmonica in another key':odd.length==1&&back2(odd[0])!='D♯'?'Possible with a bend':'Hard on the diatonic, easy on the chromatic',odd.map(n=>`${n}: ${BASE[back2(n)]}`).join('. ')+'.']}
function pad(plain){const h=sel,b=plain?[]:BEND[h]||[];return harp([h])+`<div class="play"><button data-n="${tr(BLOW[h-1])}"><b>${h}↑ ${nm(tr(BLOW[h-1]))}</b>Blow (breathe out)</button><button data-n="${tr(DRAW[h-1])}"><b>${h}↓ ${nm(tr(DRAW[h-1]))}</b>Draw (breathe in)</button>${b.map((n,i)=>`<button data-n="${tr(n)}"><b>${h}${h>7?'↑':'↓'}${'′'.repeat(i+1)} ${nm(tr(n))}</b>${b.length>1?`Bend ${i+1}`:'Bend'}</button>`).join('')}</div>`}
let route0='';
const hashOf=v=>v.startsWith('m-')?MU.hash(v):v=='tune'?`tune-${inst}-${tu.i+1}`:v=='tool'?'tool-'+X.id:v=='lesson'?'lesson-'+les:v=='skill'?'skill-'+GU.current():v;
function draw(){document.documentElement.classList.toggle('big',S.big);const a=document.activeElement,k=a&&app.contains(a)?(a.id?'#'+a.id:Object.keys(a.dataset)[0]?`[data-${Object.keys(a.dataset)[0]}="${a.dataset[Object.keys(a.dataset)[0]]}"]`:''):'';
const mode=inMusic()?'m':inst;setNav();document.documentElement.dataset.mode=mode;document.querySelectorAll('#mode button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.inst==mode));app.innerHTML=V[view]();if(mic.on&&MICVIEW.includes(view))putMeter();oneRed();$('#help').toggleAttribute('aria-current',view=='help');document.querySelectorAll('#nav button').forEach(b=>b.dataset.go==(inMusic()?MU.tab(view):view)||view=='practice'&&b.dataset.go=='today'||view=='skill'&&b.dataset.go=='goals'||view=='lesson'&&b.dataset.go=='learn'||view=='tune'&&b.dataset.go=='stages'||view=='tests'&&b.dataset.go=='stages'||(view=='harmonica'||view=='mine')&&b.dataset.go=='tools'||view=='start'&&b.dataset.go=='learn'||view=='tool'&&b.dataset.go==(X.from=='tests'?'stages':X.from=='lesson'?'learn':X.from)?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));$('#live').hidden=!mic.on||view=='m-listen'||!!$('#meter');if(k)try{$(k)?.focus({preventScroll:true})}catch{}}
// one red button on a screen: the first one is the next thing to do, any others become plain
function oneRed(){[...app.querySelectorAll('.go')].filter(e=>!e.closest('details:not([open])')).slice(1).forEach(e=>e.classList.replace('go','alt'))}
function show1(v){if(view=='start'&&v!='start')keep();if(v.startsWith('m-')&&!S.music){S.music=true;keep()}if(!v.startsWith('m-'))fromStage=null;ask=null;stopAll();if(mic.on&&MU.leaves(view,v))micOff();MU.hush();view=v;pos=0;mic.used='';route0=hashOf(v);draw();scrollTo(0,0)}
function go(v){const h=hashOf(v);show1(v);if(location.hash.slice(1)!=h)location.hash=h}
function setMode(m){if(m==inst)return;stopAll();S.key[inst]=key;inst=m;key=S.key[m];open=null;slide=false;songNotes=ex();keep()}
function openTool(i,j,from){setTool(i,j,from);go('tool')}
// the address bar decides the screen, so the phone's back button works
function route(){const h=decodeURIComponent(location.hash.slice(1));if(h==route0)return;const [a,...b]=h.split('-');
 if(a=='m')return show1(MU.route(h));
 if(a=='tool'&&b.length==2){const m=b[0]=='c'?'c':'d';let f=null;IDS[m].forEach((s,i)=>s.forEach((x,j)=>{if(x==b[1]&&TOOL[m][i][j])f=[i,j]}));if(f){setMode(m);if(!X||X.id!=m+'-'+b[1])setTool(...f,'stages');return show1('tool')}}
 if(a=='lesson'){let f=LESS[inst].find(x=>x[0]==b[0]);if(!f){const o=inst=='c'?'d':'c';if(LESS[o].find(x=>x[0]==b[0])){setMode(o);f=1}}if(f){les=b[0];return show1('lesson')}}
 if(a=='skill'&&b.length==2){setMode(b[0]=='c'?'c':'d');if(GU.has(b[1])){if(GU.current()!=h.slice(6))GU.open(b[1]);return show1('skill')}}
 if(a=='practice'){if(plan()[step][4])step=0;if(!left)left=plan()[step][1]*60;return show1('practice')}
 if(a=='tune'&&WHOLE[b[0]]?.[b[1]-1]){setMode(b[0]);if(tu.i!=b[1]-1)tu={i:b[1]-1,way:0,show:false};return show1('tune')}
 if(!h&&fresh&&route0==null&&isNew())return show1('start');
 show1(NAV.some(n=>n[0]==a)||SHUT.includes(a)?a:'today')}
function stopAll(){GU.reset();clearInterval(run);clearInterval(met);clearInterval(back);run=met=back=null}
function toggleClock(){if(run){stopAll()}else{if(left<=0)left=plan()[step][1]*60;const end=Date.now()+left*1000;run=setInterval(()=>{const l=Math.max(0,Math.ceil((end-Date.now())/1000));if(l==left)return;left=l;const c=$('#clock');if(c)c.textContent=mmss(l);if(!l){stopAll();audio();[72,76,79].forEach((m,i)=>tone(m,ac.currentTime+i*.18,.3));draw()}},200)}draw()}
function startMet(){audio();let next=ac.currentTime+.05,n=0;met=setInterval(()=>{while(next<ac.currentTime+.15){tone(n++%4?84:91,next,.05,'square',.15);next+=60/bpm}},25)}
function startBack(o=off(),st=style){audio();const R={G:43,C:48,D:50,A:45,F:41},T=TRACK[st].t,b=.6;let t0=ac.currentTime+.1,n=0;bar=0;back=setInterval(()=>{while(t0+n*b<ac.currentTime+.2){const t=t0+n*b,c=T[Math.floor(n/4)%T.length],r=R[c[0]]+o,th=c[1]?3:4,bl=st=='blues';tone(r+(bl?[0,4,7,9]:[0,0,7,7])[n%4],t,b*.9,'triangle',.4);if(n%2)[12,12+th,bl?22:19].forEach(i=>tone(r+i,t,.18,'sawtooth',.05));tone(100,t+b*.66,.03,'square',.04);n++}
 const now=Math.max(0,Math.floor((ac.currentTime-t0)/b/4))%T.length;if(now!=bar){bar=now;document.querySelectorAll('.twelve span').forEach((s,i)=>s.classList.toggle('now',i==bar))}},50)}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if('toast'in d){$('#toast').hidden=true;toastDo?.()}
 else if('help'in d)help(d.help);
 else if('mine'in d){mineFrom=view;go('mine')}
 else if('mineback'in d)go(mineFrom);
 else if(d.own){const[m,k]=d.own.split(','),a=S.own[m],n=a.includes(k)?a.filter(x=>x!=k):KEYS.filter(x=>x==k||a.includes(x));setOwn(m,n);draw();$(`[data-own="${d.own}"]`)?.focus({preventScroll:true})}
 else if('helpback'in d)go(helpFrom);
 else if('tostage'in d){open=d.tostage?+d.tostage:fromStage??open;go('stages');$(`details[data-i="${open}"]`)?.scrollIntoView()}
 else if(d.extra){const[i,k]=d.extra.split(',');fromStage=+i;MU.click({mlesson:k})}
 else if(d.go)go(d.go)
 else if(MU.click(d)){}
 else if('mic'in d)mic.on?micOff():micOn();
 else if('pick'in d){now.pick=d.pick;meter();$(`#mpick [data-pick="${d.pick}"]`)?.focus()}
 else if('undo'in d){X.at--;X.ok.length=X.at;mic.used='';draw()}
 else if(d.tunepage)openTune(+d.tunepage);
 else if(d.way){stopAll();tu.way=+d.way;pos=0;draw()}
 else if('showholes'in d){tu.show=!tu.show;pos=0;draw()}
 else if('playtune'in d){if(run){stopAll();draw()}else{pos=0;const L=tuneLines().flat();playLine('.tab.tune span',L.map(x=>[x.hole,x.beats]));$('[data-playtune]').textContent='Stop the sound'}}
 else if('big'in d){S.big=!S.big;keep();draw()}
 else if('rec'in d){S.rec=today();keep();draw()}
 else if('askall'in d){ask=d.askall===''?null:+d.askall;draw()}
 else if(d.allof){ask=null;const i=+d.allof,old={...S.ticks};LIST()[i][2].forEach((_,j)=>S.ticks[idOf(i,j)]=S.ticks[idOf(i,j)]||today());if(S.stage[inst]==i)S.stage[inst]=null;replan();draw();say('All of stage '+(i+1)+' is ticked.',['Undo',()=>{S.ticks=old;replan();draw()}])}
 else if(d.kf||'kfhear'in d){if(d.kf)kf[inst]=d.kf;else hearKey(d.kfhear);draw();if(d.kf)$(`[data-kf="${d.kf}"]`)?.focus({preventScroll:true})}
 else if(d.mlink){mus=d.mlink;les='music';go('lesson')}
 else if(d.stage){S.stage[inst]=+d.stage;S.goal[inst]=null;replan();draw();say(`Daily practice now follows stage ${+d.stage+1}${behind()?', from tomorrow':''}.`)}
 else if(GU.click(d)){}
 else if('newday'in d){S.day[inst]=null;keep();draw()}
 else if('export'in d){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([exportText(S)],{type:'application/json'}));a.download='harmonica-practice-'+today()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);say('Saved to your downloads.')}
 else if('import'in d)$('#file').click();
 else if('hearall'in d){const x=plan()[step];if(run)stopAll();if(x[5]?.secret)playLine('#none',[[x[3][pos],2]]);else if(x[5])playLine('.tab.tune span',tuneHoles(inst,WHOLE[inst][x[5].tune].id,WHOLE[inst][x[5].tune].ways[0][1]).flat().map(y=>[y.hole,y.beats]));else playLine('.tab span',x[3].map(h=>[h,1]));const c=$('[data-clock]');if(c)c.textContent='Start the clock'}
 else if(d.tool){const[i,j]=d.tool.split(',');openTool(+i,+j,view)}
 else if(d.mark)mark(+d.mark);
 else if('show'in d){X.show=true;draw()}
 else if('hear'in d){if(back)stopAll();else playItem();if(X.items[X.at].trk!=null)draw()}
 else if('again'in d){setTool(X.i,X.j,X.from);draw()}
 else if('run'in d)runTool();
 else if('hold'in d)sound(notes(X.t.t));
 else if(d.played){const x=rows()[d.played];x.d=!x.d;keep();draw()}
 else if(d.jam){const same=back&&X.jam==+d.jam;stopAll();X.jam=+d.jam;if(!same)startBack(off()+X.t.rows[X.jam][1],X.t.rows[X.jam][0]);draw()}
 else if(d.got){X.ok[d.got]=!X.ok[d.got];draw()}
 else if(d.jumpto){les='song';go('lesson')}
 else if(d.lesson){les=d.lesson;go('lesson')}
 else if(d.mus){stopAll();mus=d.mus;draw();$(`[data-mus="${mus}"]`).focus({preventScroll:true})}
 else if('mary'in d)playLine('#mary span',MARY().map(m=>[m[0],m[2]]));
 else if('tune'in d)playLine('#tune span',MUSIC[mus][6][inst=='c'?2:1].split(' ').map(h=>[h,1]));
 else if(d.start!=null)openPart(+d.start)
 else if(d.day!=null){finish(+d.day,!day().done[d.day]);draw()}
 else if(d.t){const[i,j]=d.t.split(',');const id=idOf(i,j);if(S.ticks[id]){delete S.ticks[id];delete S.pass[id]}else{S.ticks[id]=today();if(+j==LIST()[i][2].length-1&&S.stage[inst]==+i)S.stage[inst]=null;navigator.storage?.persist?.()}open=+i;keep();if(view=='tool'&&run)stopAll();draw()}
 else if(d.h){if(MICVIEW.includes(view)){sound(tr(BLOW[d.h-1]))}else{sel=+d.h;draw();$(`[data-h="${sel}"]`).focus({preventScroll:true})}}
 else if(d.inst=='m'){if(!inMusic())go('m-home')}
 else if(d.inst){if(inMusic()){setMode(d.inst);go('today')}else if(d.inst!=inst){const v=view=='skill'?'goals':view=='tool'?X.from:view=='lesson'?'learn':view=='practice'?'today':view=='tune'?'stages':view;setMode(d.inst);go(v)}}
 else if(d.ch){csel=+d.ch;if(MICVIEW.includes(view)){sound(cn(csel));return}draw();$(`[data-ch="${csel}"]`).focus({preventScroll:true})}
 else if('slide'in d){slide=!slide;draw()}
 else if(d.song){songNotes.has(d.song)?songNotes.delete(d.song):songNotes.add(d.song);audio();tone(60+Object.keys(ORD).indexOf(d.song),ac.currentTime,.5);draw()}
 else if(d.n)sound(d.n.split(','));
 else if(d.m){audio();tone(+d.m,ac.currentTime,.8)}
 else if('clock'in d)toggleClock();
 else if('done'in d)partDone(step);
 else if('met'in d){if(met){stopAll()}else{stopAll();startMet()}draw()}
 else if(d.style){stopAll();style=d.style;bar=0;draw()}
 else if('back'in d){if(back){stopAll()}else{stopAll();startBack()}draw()}});
// the harmonica in hand is always one the player owns, once there is a list
function setOwn(m,n){S.own[m]=n;if(n.length&&!n.includes(m==inst?key:S.key[m])){if(m==inst){key=n[0];songNotes=ex()}else S.key[m]=n[0]}keep()}
document.addEventListener('change',e=>{if(e.target.id=='firstkey')return setOwn(inst,e.target.value?[e.target.value]:[]);if(e.target.id=='key'){stopAll();key=e.target.value;songNotes=ex();keep();draw();$('#key').focus({preventScroll:true})}});
document.addEventListener('input',e=>{const f=e.target.dataset;if(f.ks){GU.typed(+f.ks,e.target.value);return}if(f.f){rows()[f.r][f.f]=e.target.value;keep();return}if(e.target.id=='tempo'){bpm=+e.target.value;keep();$('#bpm').textContent=bpm}});
document.addEventListener('toggle',e=>{if(e.target.dataset?.i!=null&&e.target.open)open=+e.target.dataset.i},true);
document.addEventListener('change',async e=>{if(MU.change(e))return;if(e.target.id!='file'||!e.target.files[0])return;const old=exportText(S),t=await e.target.files[0].text(),n=importText(t);if(!n)return say('That file isn’t a copy from this app. Nothing was changed.');
 const use=s=>{S=s;inst=S.mode;key=S.key[inst];bpm=S.bpm;songNotes=ex();save(S);go('today')};use(n);say('Your copy is back.',['Undo',()=>use(importText(old))])});
$('#live').addEventListener('click',micOff);
window.addEventListener('hashchange',route);
// another tab changed something: take the newer copy, unless someone is typing here
window.addEventListener('storage',e=>{if(e.key&&e.key.startsWith('harmonica-practice')&&!/INPUT/.test(document.activeElement?.tagName||'')){S=load();key=S.key[inst];draw()}});
let shownDay=today();
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(mic.on)micOff()}else if(shownDay!=today()){shownDay=today();if(view=='today')draw()}});
route0=null;route();
if('serviceWorker'in navigator&&location.protocol!='file:'){
 const had=!!navigator.serviceWorker.controller;let going=false;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!going){going=true;location.reload()}});
 navigator.serviceWorker.register('sw.js').then(reg=>{const offer=()=>reg.waiting&&had&&say('A new version is ready.',['Update',()=>reg.waiting.postMessage('go')]);offer();
  reg.addEventListener('updatefound',()=>reg.installing?.addEventListener('statechange',()=>offer()));document.addEventListener('visibilitychange',()=>{if(!document.hidden)reg.update().catch(()=>{})})}).catch(()=>{})}
