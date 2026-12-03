import{mkdirSync as m,readdirSync as r,readFileSync as R,writeFileSync as w}from'fs';
const Z=c=>({e:c}),Y=v=>v?.e!==void 0;
const DV=Z('#DIV/0!'),VA=Z('#VALUE!'),RF=Z('#REF!'),NM=Z('#NAME?'),NA=Z('#N/A'),NU=Z('#NUM!'),CI=Z('#CIRC!');
const TF={TRUE:true,FALSE:false};
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let q;
const N=v=>typeof v=='number'||Y(v)?v:v===null?0:typeof v=='boolean'?+v:(q=NT.exec(v))?+q[1]/(q[2]?100:1):VA;
const S=v=>typeof v=='string'||Y(v)?v:v===null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):+v.toPrecision(15)+'';
const B=v=>typeof v=='boolean'||Y(v)?v:v===null?false:typeof v=='number'?!!v:(q=v.toUpperCase())==='TRUE'?true:q==='FALSE'?false:VA;
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const C=(a,b)=>{a??=z(b);b??=z(a);const x=K(a),y=K(b);if(x!==y)return x<y?-1:1;if(x===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return(a=+a)-(b=+b)};
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(s){const t=[];let x,i=0;TK.lastIndex=0;while((x=TK.exec(s)))t.push(x);
const o=v=>t[i]?.[5]===v;
const g=(n,a)=>()=>{let r=n();while(a.includes(t[i]?.[5]))r=['b',t[i++][5],r,n()];return r};
const j=()=>{const y=t[i++];if(y[1])return['l',+y[1]];if(y[2])return['l',y[2].slice(1,-1).replaceAll('""','"')];
if(y[3]){const[p,h=p]=y[3].replaceAll('$','').split(':').map(u=>[u.charCodeAt(0)-64,+u.slice(1)]);return['g',[Math.min(p[0],h[0]),Math.min(p[1],h[1]),Math.max(p[0],h[0]),Math.max(p[1],h[1])],p===h]}
if(y[4]){const w=y[4].toUpperCase(),a=[];if(!o('('))return['l',TF[w]??NM];for(i++;!o(')');o(',')&&i++)a.push(d());i++;return['f',w,a]}
const e=d();i++;return e};
const u=()=>(o('-')||o('+')?['n',t[i++][5],u()]:j());
const p=()=>{let a=u();for(;o('%');i++)a=['p',0,a];return a};
const d=g(g(g(g(g(p,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return d()}
function W(x){const A={};
for(const L of x.split('\n')){if(!L)continue;const[f,s]=L.split('\t'),c=f.charCodeAt(0)-64,r=+f.slice(1),o={c,r,f};if(s[0]==='=')o.a=P(s.slice(1));else o.v=s[0]==="'"?s.slice(1):TF[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);A[r*32+c]=o}
const H=Object.values(A).filter(o=>o.a);
const wk=(n,o)=>{if(n[0]==='g'){for(let r=n[1][1];r<=n[1][3];r++)for(let c=n[1][0];c<=n[1][2];c++){const y=A[r*32+c];if(y?.a)o.add(y)}}else if(n[0]==='f')for(const a of n[2])wk(a,o);else if(n[0]!=='l'){wk(n[2],o);if(n[0]==='b')wk(n[3],o)}};
for(const f of H){const o=new Set();wk(f.a,o);f.d=[...o]}
for(const f of H){const s=[...f.d];while(s.length){const w=s.pop();if(w===f){f.g=1;break}if(w.u!==f){w.u=f;s.push(...w.d)}}}
const get=(cc,rr)=>{const x=A[rr*32+cc];if(!x)return null;if(!x.a)return x.v;if(x.g)return CI;if(x.v===void 0)x.v=ev(x.a)??0;return x.v};
const rc=n=>n[0]==='g'?n[1]:null;
const al=(l,c)=>{const o=[];for(let rr=l[1];rr<=l[3];rr++)for(let cc=l[0];cc<=(c?l[0]:l[2]);cc++)o.push(get(cc,rr));return o};
const ns=a=>{const o=[];for(const n of a){const l=rc(n);if(l){for(const v of al(l)){if(Y(v))return v;if(typeof v=='number')o.push(v)}}else{const v=N(ev(n));if(Y(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||Y(x)||K(x)!==K(v))continue;const o=C(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const fi=x=>isFinite(x)?x:NU;
const G=n=>{const v=N(ev(n));return Y(v)?v:Math.trunc(v)};
const sm=x=>x.reduce((s,v)=>s+v,0);
const mm=(a,f)=>{const x=ns(a);return Y(x)?x:x.length?f(...x):0};
const J={
SUM:a=>{const x=ns(a);return Y(x)?x:fi(sm(x))},
AVERAGE:a=>{const x=ns(a);if(Y(x))return x;if(!x.length)return DV;return fi(sm(x)/x.length)},
MIN:a=>mm(a,Math.min),
MAX:a=>mm(a,Math.max),
COUNT:a=>{let n=0;for(const x of a){const l=rc(x);if(l){for(const v of al(l))if(typeof v=='number')n++}else{const v=ev(x);if(typeof v=='number')n++;else if(v===true||v===false||(typeof v=='string'&&!Y(N(v))))n++}}return n},
IF:a=>{const v=B(ev(a[0]));if(Y(v))return v;return v?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{const v=ev(a[0]);if(Y(v))return v;if(v===null)return NA;const l=rc(a[1]);if(!l)return VA;const c=G(a[2]);if(Y(c))return c;const ap=a.length===4?B(ev(a[3])):true;if(Y(ap))return ap;if(c<1)return VA;if(c>l[2]-l[0]+1)return RF;const k=lk(v,al(l,1),ap?1:0);return k<0?NA:get(l[0]+c-1,l[1]+k)},
INDEX:a=>{const l=rc(a[0]);if(!l)return VA;let r=G(a[1]);if(Y(r))return r;let c=1;if(a.length===3){c=G(a[2]);if(Y(c))return c}else if(l[1]===l[3]&&l[2]>l[0]){c=r;r=1}if(r<1||c<1)return VA;if(r>l[3]-l[1]+1||c>l[2]-l[0]+1)return RF;return get(l[0]+c-1,l[1]+r-1)},
MATCH:a=>{const v=ev(a[0]);if(Y(v))return v;if(v===null)return NA;const l=rc(a[1]);if(!l)return VA;let t=1;if(a.length===3){t=G(a[2]);if(Y(t))return t;t=Math.sign(t)}if(l[1]!==l[3]&&l[0]!==l[2])return NA;const k=lk(v,al(l),t);return k<0?NA:k+1},
CONCAT:a=>{let s='';for(const n of a){const l=rc(n);for(const v of l?al(l):[ev(n)]){const t=S(v);if(Y(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{const t=S(ev(a[0]));return Y(t)?t:t.length},
DATE:a=>{const p=a.map(G);for(const x of p)if(Y(x))return x;const[y,m,d]=p;if(y<1900||y>9999)return NU;const s=Date.UTC(y,m-1,d)/864e5+25569;return s<61||s>2958465?NU:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const AR={IF:'23',VLOOKUP:'34',INDEX:'23',MATCH:'23',LEFT:'12',RIGHT:'12',LEN:'11',DATE:'33',YEAR:'11',MONTH:'11',DAY:'11'};
function sd(a,l){const t=S(ev(a[0]));if(Y(t))return t;const n=a.length===2?G(a[1]):1;if(Y(n))return n;if(n<0)return VA;return l?t.slice(0,n):n?t.slice(-n):''}
function pt(a,k){let n=N(ev(a[0]));if(Y(n))return n;n=Math.floor(n);if(n<61||n>2958465)return NU;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
function ev(n){const k=n[0];if(k==='l')return n[1];if(k==='g')return n[2]?get(n[1][0],n[1][1]):VA;
if(k==='n'){if(n[1]==='+')return ev(n[2]);const x=N(ev(n[2]));return Y(x)?x:-x||0}
if(k==='p'){const x=N(ev(n[2]));return Y(x)?x:x/100}
if(k==='f'){const f=J[n[1]],r=AR[n[1]],l=n[2].length;if(!f)return NM;if(r&&(l<r[0]||l>r[1]))return VA;return f(n[2])}
const op=n[1],a=ev(n[2]),b=ev(n[3]);
if(op==='&'){const s=S(a);if(Y(s))return s;const t=S(b);return Y(t)?t:s+t}
if('<=<>='.includes(op)){if(Y(a))return a;if(Y(b))return b;const o=C(a,b);return o<0?op[0]==='<' :o>0?op[0]==='>'||op==='<>' :op.includes('=')}
const x=N(a);if(Y(x))return x;const y=N(b);if(Y(y))return y;
if(op==='/')return y===0?DV:fi(x/y);
if(op!=='^')return fi(op==='+'?x+y:op==='-'?x-y:x*y);
if(!x)return y?y<0?DV:0:NU;const p=Math.pow(x,y);return p!==p?NU:fi(p)}
const fm=v=>Y(v)?v.e:v===!0?'TRUE':v===!1?'FALSE':typeof v=='string'?JSON.stringify(v):String(v);
return H.map(x=>`${x.f}\t${fm(get(x.c,x.r))}\n`).join('')}
const e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output';
for(const id of r(I)){const o=O+'/'+id;m(o,{recursive:!0});w(o+'/values.txt',W(R(I+'/'+id+'/workbook.txt','utf8')))}