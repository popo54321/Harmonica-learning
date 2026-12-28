import {GOALS,SKILLS} from './fluency.js';
const has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
// Progress lives in this browser only.
const NAME='harmonica-practice-v1';
const blank=()=>({v:1,mode:'d',key:{d:'C',c:'C'},bpm:80,ticks:{},songs:{},day:{d:null,c:null},days:{d:[],c:[]},stage:{d:null,c:null},goal:{d:null,c:null},skills:{},own:{d:[],c:[]},pass:{},last:{d:null,c:null},first:null,rec:null,big:false,music:false,read:{}});
const KEYS=['G','A♭','A','B♭','B','C','D♭','D','E♭','E','F','F♯'],obj=x=>x&&typeof x=='object'&&!Array.isArray(x);
const date=x=>typeof x=='string'&&/^\d{4}-\d\d-\d\d$/.test(x);
// Takes anything and returns a safe state: known fields only, wrong ones replaced.
export function clean(x){const s=blank();if(!obj(x))return s;
 s.mode=x.mode=='c'?'c':'d';if(x.bpm>=40&&x.bpm<=180)s.bpm=+x.bpm;
 if(obj(x.ticks))for(const [k,v] of Object.entries(x.ticks))if(/^[dc]-[a-z0-9]+$/.test(k)&&v)s.ticks[k]=date(v)?v:true;
 if(obj(x.songs))for(const [k,v] of Object.entries(x.songs))if(/^[dc]-[a-z0-9]+$/.test(k)&&Array.isArray(v))s.songs[k]=v.slice(0,50).map(r=>({n:String(r?.n??''),h:String(r?.h??''),d:!!r?.d}));
 if(obj(x.skills))for(const [k,v] of Object.entries(x.skills))if(/^[dcm]-[a-z0-9]+$/.test(k)&&obj(v)){const n=(a,hi)=>Number.isInteger(a)&&a>=0&&a<=hi?a:0,r=s.skills[k]={lv:n(v.lv,3),streak:n(v.streak,999),days:Array.isArray(v.days)?[...new Set(v.days.filter(date))].slice(0,99):[],best:n(v.best,999)};if(Array.isArray(v.list))r.list=v.list.slice(0,200).map(q=>({n:String(q?.n??''),lv:Math.max(1,n(q?.lv,3))}))}
 if(obj(x.pass))for(const [k,v] of Object.entries(x.pass))if(/^[dc]-test\d$/.test(k)&&date(v)&&s.ticks[k])s.pass[k]=v;
 if(obj(x.read))for(const k of Object.keys(x.read))if(/^[a-z]+$/.test(k)&&x.read[k])s.read[k]=1;
 if(obj(x.first)&&date(x.first.date)&&typeof x.first.n=='string')s.first={n:x.first.n.slice(0,60),date:x.first.date};if(date(x.rec))s.rec=x.rec;s.big=!!x.big;s.music=!!x.music;
 for(const m of ['d','c']){if(Array.isArray(x.own?.[m]))s.own[m]=KEYS.filter(k=>x.own[m].includes(k));const l=x.last?.[m];if(obj(l)&&date(l.date)&&Number.isInteger(l.n)&&l.n>0&&l.n<6)s.last[m]={date:l.date,n:l.n};const word=w=>typeof w=='string'&&/^[a-z]+$/.test(w)&&has(GOALS[m],w)?w:null;s.goal[m]=word(x.goal?.[m]);const n=m=='c'?5:6;
  if(KEYS.includes(x.key?.[m]))s.key[m]=x.key[m];
  if(Array.isArray(x.days?.[m]))s.days[m]=[...new Set(x.days[m].filter(date))];
  const st=x.stage?.[m];if(Number.isInteger(st)&&st>=0&&st<n)s.stage[m]=st;
  const d=x.day?.[m];if(obj(d)&&date(d.date)&&Number.isInteger(d.stage)&&d.stage>=0&&d.stage<n&&Array.isArray(d.done)&&d.done.length==5)s.day[m]={date:d.date,stage:d.stage,turn:Number.isInteger(d.turn)&&d.turn>=0?d.turn:0,done:d.done.map(v=>v?1:0),goal:word(d.goal),ids:word(d.goal)&&Array.isArray(d.ids)&&d.ids.length==4&&d.ids.every(k=>has(SKILLS[m],k))?d.ids:null};if(s.day[m]&&!s.day[m].ids)s.day[m].goal=null}
 return s}
export function load(){try{const t=localStorage.getItem(NAME);if(!t)return blank();try{return clean(JSON.parse(t))}catch{localStorage.setItem(NAME+'-damaged',t);return blank()}}catch{return blank()}}
// nobody has used the app in this browser yet
export const isNew=()=>{try{return !localStorage.getItem(NAME)}catch{return false}};
export function save(s){try{localStorage.setItem(NAME,JSON.stringify(s));return true}catch{return false}}
export const exportText=s=>JSON.stringify({app:'harmonica-practice',...s},null,1);
export function importText(t){try{const x=JSON.parse(t);return x?.app=='harmonica-practice'?clean(x):null}catch{return null}}
