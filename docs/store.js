// Progress lives in this browser only.
const NAME='harmonica-practice-v1';
const blank=()=>({v:1,mode:'d',key:{d:'C',c:'C'},bpm:80,ticks:{},songs:{},day:{d:null,c:null},days:{d:[],c:[]},stage:{d:null,c:null}});
const KEYS=['G','A♭','A','B♭','B','C','D♭','D','E♭','E','F','F♯'],obj=x=>x&&typeof x=='object'&&!Array.isArray(x);
const date=x=>typeof x=='string'&&/^\d{4}-\d\d-\d\d$/.test(x);
// Takes anything and returns a safe state: known fields only, wrong ones replaced.
export function clean(x){const s=blank();if(!obj(x))return s;
 s.mode=x.mode=='c'?'c':'d';if(x.bpm>=40&&x.bpm<=180)s.bpm=+x.bpm;
 if(obj(x.ticks))for(const [k,v] of Object.entries(x.ticks))if(/^[dc]-[a-z0-9]+$/.test(k)&&v)s.ticks[k]=date(v)?v:true;
 if(obj(x.songs))for(const [k,v] of Object.entries(x.songs))if(/^[dc]-[a-z0-9]+$/.test(k)&&Array.isArray(v))s.songs[k]=v.slice(0,50).map(r=>({n:String(r?.n??''),h:String(r?.h??''),d:!!r?.d}));
 for(const m of ['d','c']){const n=m=='c'?5:6;
  if(KEYS.includes(x.key?.[m]))s.key[m]=x.key[m];
  if(Array.isArray(x.days?.[m]))s.days[m]=[...new Set(x.days[m].filter(date))];
  const st=x.stage?.[m];if(Number.isInteger(st)&&st>=0&&st<n)s.stage[m]=st;
  const d=x.day?.[m];if(obj(d)&&date(d.date)&&Number.isInteger(d.stage)&&d.stage>=0&&d.stage<n&&Array.isArray(d.done)&&d.done.length==5)s.day[m]={date:d.date,stage:d.stage,turn:Number.isInteger(d.turn)&&d.turn>=0?d.turn:0,done:d.done.map(v=>v?1:0)}}
 return s}
export function load(){try{const t=localStorage.getItem(NAME);if(!t)return blank();try{return clean(JSON.parse(t))}catch{localStorage.setItem(NAME+'-damaged',t);return blank()}}catch{return blank()}}
export function save(s){try{localStorage.setItem(NAME,JSON.stringify(s));return true}catch{return false}}
export const exportText=s=>JSON.stringify({app:'harmonica-practice',...s},null,1);
export function importText(t){try{const x=JSON.parse(t);return x?.app=='harmonica-practice'?clean(x):null}catch{return null}}
