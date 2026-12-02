import fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output';
const err=c=>({e:c}),isE=v=>v&&typeof v==='object'&&v.e,fl=Math.floor;
const T=v=>{if(isE(v))throw v;return v};
const TOK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
let Q,M;
function parse(s){Q=[];const t=[];let m,i=0;TOK.lastIndex=0;while(TOK.lastIndex<s.length&&(m=TOK.exec(s)))t.push(m);
const op=v=>t[i]?.[5]===v;
const bin=(n,o)=>()=>{let a=n();while(o.includes(t[i]?.[5]))a=[6,t[i++][5],a,n()];return a};
const prim=()=>{const x=t[i++];
if(x[1])return[0,+x[1]];
if(x[2])return[0,x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const[p,q=p]=x[3].replaceAll('$','').split(':').map(at),r={c1:Math.min(p[0],q[0]),r1:Math.min(p[1],q[1]),c2:Math.max(p[0],q[0]),r2:Math.max(p[1],q[1])};Q.push(r);return[1,r,p===q]}
if(x[4]){const w=x[4].toUpperCase(),a=[];if(!op('('))return[2,w];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return[5,w,a]}
const e=cmp();i++;return e};
const pc=()=>{let a;if(op('-')||op('+'))a=[3,t[i++][5],pc()];else a=prim();for(;op('%');i++)a=[4,a];return a};
const cmp=bin(bin(bin(bin(bin(pc,'^'),'*/'),'+-'),'&'),'=<>><=>=');
return cmp()}
const U=-2209161600000,DS=(y,m,d)=>fl((Date.UTC(y,m-1,d)-U)/86400000);
const C=z=>new Date(U+z*864e5).toISOString().slice(0,10).split('-').map(Number);
function wb(t){
const cells=new Map(),order=[];
for(const line of t.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),c=ref.charCodeAt(0)-64,r=+ref.slice(1),x={c,r};if(s[0]==='='){x.ast=parse(s.slice(1));x.q=Q;order.push([ref,c,r])}else x.v=s[0]==="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);cells.set(r*32+c,x)}
const fs=[...cells.values()].filter(x=>x.ast);
for(const f of fs){const o=new Set();for(const q of f.q)for(const g of fs)if(g.c>=q.c1&&g.c<=q.c2&&g.r>=q.r1&&g.r<=q.r2)o.add(g);f.d=[...o]}
const circ=new Set();
for(const f of fs){const s=new Set([f]),q=[...f.d];while(q.length){const w=q.pop();if(w===f){circ.add(f);break}if(s.has(w))continue;s.add(w);q.push(...w.d)}}
const get=(c,r)=>{const x=cells.get(r*32+c);if(!x)return null;if(!x.ast)return x.v;if(circ.has(x))return err('#CIRC!');if(x.v===undefined)try{x.v=ev(x.ast)??0}catch(e){x.v=e}return x.v};
const N=v=>typeof v==='number'?v:v===null?0:isE(v)?v:typeof v==='boolean'?v?1:0:((M=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v))?M[4]==='%'?+M[1]/100:+M[1]:err('#VALUE!'));
const S=v=>typeof v==='string'?v:v===null?'':isE(v)?v:typeof v==='boolean'?v?'TRUE':'FALSE':v===0?'0':''+(+v.toPrecision(15));
const B=v=>typeof v==='boolean'?v:isE(v)?v:v===null?false:typeof v==='number'?v!==0:{TRUE:true,FALSE:false}[v.toUpperCase()]??err('#VALUE!');
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const sub=(x,y)=>x===null?[0,'',false][rk(y)]:x;
const ord=(a,b)=>{a=sub(a,b);b=sub(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;const u=x===1?a.toLowerCase():Number(a),w=x===1?b.toLowerCase():Number(b);return(u>w)-(u<w)};
const fin=x=>Number.isFinite(x)?x:err('#NUM!');
const G=n=>n[0]===1?n[1]:null;
const A=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(get(c,r));return o};
const nums=a=>{const o=[];for(const n of a){const q=G(n);if(q){for(const v of A(q))if(typeof T(v)==='number')o.push(v)}else o.push(T(N(ev(n))))}return o};
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||isE(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(!t){if(!o)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const Z=a=>Math.trunc(T(N(ev(a))));
const L=(a,x,y)=>{if(a.length<x||a.length>y)throw err('#VALUE!')};
const sum=x=>x.reduce((s,y)=>s+y,0);
const part=(a,k)=>{L(a,1,1);const n=Z(a[0]);return n<61||n>2958465?err('#NUM!'):C(n)[k]};
const side=(a,l)=>{L(a,1,2);const t=T(S(ev(a[0])));const n=a.length===2?Z(a[1]):1;if(n<0)return err('#VALUE!');return l?t.slice(0,n):n?t.slice(-n):''};
const F={
SUM:a=>fin(sum(nums(a))),
AVERAGE:a=>{const x=nums(a);return x.length?fin(sum(x)/x.length):err('#DIV/0!')},
MIN:a=>{const x=nums(a);return x.length?Math.min(...x):0},
MAX:a=>{const x=nums(a);return x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(const x of a){const q=G(x);if(q)for(const v of A(q))typeof v==='number'&&n++;else{const v=ev(x);if(typeof v==='number')n++;else if(typeof v==='boolean'||typeof v==='string'&&!isE(N(v)))n++}}return n},
IF:a=>{L(a,2,3);const c=T(B(ev(a[0])));return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{L(a,3,4);const v=T(ev(a[0]));if(v===null)return err('#N/A');const q=G(a[1]);if(!q)return err('#VALUE!');const c=Z(a[2]);const p=a.length===4?T(B(ev(a[3]))):true;if(c<1)return err('#VALUE!');if(c>q.c2-q.c1+1)return err('#REF!');const k=look(v,A({...q,c2:q.c1}),p?1:0);return k<0?err('#N/A'):get(q.c1+c-1,q.r1+k)},
INDEX:a=>{L(a,2,3);const q=G(a[0]);if(!q)return err('#VALUE!');let r=Z(a[1]);let c=1;if(a.length===3)c=Z(a[2]);else if(q.r1===q.r2&&q.c2>q.c1){c=r;r=1}if(r<1||c<1)return err('#VALUE!');if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)return err('#REF!');return get(q.c1+c-1,q.r1+r-1)},
MATCH:a=>{L(a,2,3);const v=T(ev(a[0]));if(v===null)return err('#N/A');const q=G(a[1]);if(!q)return err('#VALUE!');let t=1;if(a.length===3)t=Math.sign(Z(a[2]));if(q.r1!==q.r2&&q.c1!==q.c2)return err('#N/A');const k=look(v,A(q),t);return k<0?err('#N/A'):k+1},
CONCAT:a=>{let s='';for(const n of a){const q=G(n);for(const v of q?A(q):[ev(n)])s+=T(S(v))}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{L(a,1,1);return T(S(ev(a[0]))).length},
DATE:a=>{L(a,3,3);const y=Z(a[0]),m=Z(a[1]),d=Z(a[2]);if(y<1900||y>9999)return err('#NUM!');const o=y*12+(m-1),w=fl(o/12),s=DS(w,o-w*12+1,1)+(d-1);return s<61||s>2958465?err('#NUM!'):s},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function ev(n){const[k,a,b,c]=n;
if(k===0)return a;
if(k===1)return b?get(a.c1,a.r1):err('#VALUE!');
if(k===2)return{TRUE:true,FALSE:false}[a]??err('#NAME?');
if(k===3){if(a==='+')return ev(b);const x=T(N(ev(b)));return x===0?0:-x}
if(k===4){const x=T(N(ev(a)));return x/100}
if(k===5)return F[a]?F[a](b):err('#NAME?');
if(a==='&')return T(S(ev(b)))+T(S(ev(c)));
if('<=>'.includes(a[0])){const x=T(ev(b)),y=T(ev(c));const o=ord(x,y);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[a]}
const x=T(N(ev(b))),y=T(N(ev(c)));
if(a==='+')return fin(x+y);if(a==='-')return fin(x-y);if(a==='*')return fin(x*y);if(a==='/')return y===0?err('#DIV/0!'):fin(x/y);
const p=Math.pow(x,y);return x===0&&y<=0?err(y===0?'#NUM!':'#DIV/0!'):Number.isNaN(p)?err('#NUM!'):fin(p)}
const fmt=v=>isE(v)?v.e:typeof v==='boolean'?v?'TRUE':'FALSE':typeof v==='string'?JSON.stringify(v):v==null?'0':v+'';
return order.map(([r,c,w])=>r+'\t'+fmt(get(c,w))).join('\n')+'\n'}
for(const id of fs.readdirSync(I).sort()){const p=O+'/'+id;fs.mkdirSync(p,{recursive:true});fs.writeFileSync(p+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
// golfed v1, rev 2
