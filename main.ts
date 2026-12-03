import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const D={e:'#DIV/0!'},V={e:'#VALUE!'},R={e:'#REF!'},N={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},C={e:'#CIRC!'};
const G=v=>v&&v.e;
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(G(v))return v;if(typeof v=='boolean')return v?1:0;const m=NT.exec(v);return m?m[2]?+m[1]/100:+m[1]:V;};
const tx=v=>{if(typeof v=='string')return v;if(v===null)return'';if(G(v))return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return v==0?'0':String(Number(v.toPrecision(15)));};
const tb=v=>{if(typeof v=='boolean')return v;if(G(v))return v;if(v===null)return false;if(typeof v=='number')return v!=0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:V;};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const df=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const od=(a,b)=>{if(a===null)a=df(b);if(b===null)b=df(a);const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){const l=a.toLowerCase(),m=b.toLowerCase();return l<m?-1:l>m?1:0;}return a<b?-1:a>b?1:0;};
const fi=x=>Number.isFinite(x)?x:U;
const co=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function ps(s){const t=[];let m,i=0;TR.lastIndex=0;while(TR.lastIndex<s.length&&(m=TR.exec(s)))t.push(m);
const op=v=>t[i]&&t[i][5]==v;
const bi=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a;};
function pr(){const x=t[i++];if(!x)throw new Error();if(x[1]!==undefined)return['l',+x[1]];if(x[2]!==undefined)return['l',x[2].slice(1,-1).replaceAll('""','"')];if(x[3]!==undefined){const p=x[3].replaceAll('$','').split(':').map(at);const a=p[0],b=p[1]||a;return['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1]),a[0]==b[0]&&a[1]==b[1]];}if(x[4]!==undefined){const w=x[4].toUpperCase();if(!op('('))return['l',w=='TRUE'?true:w=='FALSE'?false:N];const a=[];for(i++;!op(')');op(',')&&i++)a.push(cm());i++;return['f',w,a];}if(x[5]!='(')throw new Error();const e=cm();if(!op(')'))throw new Error();i++;return e;}
const un=()=>op('-')||op('+')?['u',t[i++][5],un()]:pr();
const pc=()=>{let a=un();while(op('%')){i++;a=['p',a];}return a;};
const cm=bi(bi(bi(bi(bi(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
const z=cm();if(i<t.length)throw new Error();return z;}
const ds=(y,m,d)=>Date.UTC(y,m-1,d)/864e5+25569;
const dp=s=>{const q=new Date((s-25569)*864e5);return[q.getUTCFullYear(),q.getUTCMonth()+1,q.getUTCDate()];};
function sh(text){const at2=new Map(),ord=[];for(const line of text.split('\n')){if(!line)continue;const b=line.indexOf('\t'),ref=line.slice(0,b),s=line.slice(b+1),[c,r]=at(ref),x={c,r};if(s[0]=='='){x.a=ps(s.slice(1));ord.push(ref);}else x.v=co(s);at2.set(r*32+c,x);}
const Fs=[...at2.values()].filter(x=>x.a);
const nm=(n,o)=>{const k=n[0];if(k=='g')o.push(n);else if(k=='b'){nm(n[2],o);nm(n[3],o);}else if(k=='u')nm(n[2],o);else if(k=='p')nm(n[1],o);else if(k=='f')for(const a of n[2])nm(a,o);};
for(const x of Fs){const o=[];nm(x.a,o);x.d=new Set();for(const n of o)for(const z of Fs){if(n[5]){if(z.c==n[1]&&z.r==n[2])x.d.add(z);}else if(z.c>=n[1]&&z.c<=n[3]&&z.r>=n[2]&&z.r<=n[4])x.d.add(z);}}
const ci=new Set();const cy=(o,x,s)=>{for(const y of x.d){if(y===o)return true;if(!s.has(y)){s.add(y);if(cy(o,y,s))return true;}}return false;};
for(const x of Fs)if(cy(x,x,new Set([x])))ci.add(x);
const cv=(c,r)=>{const x=at2.get(r*32+c);return!x?null:!x.a?x.v:ci.has(x)?C:x.v===undefined?x.v=ev(x.a)??0:x.v;};
const rc=n=>n[0]=='g'?n:null;
const cl=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o;};
const ns=a=>{const o=[];for(const x of a){const q=rc(x);if(q){for(const v of cl(q)){if(G(v))return v;if(typeof v=='number')o.push(v);}}else{const v=tn(ev(x));if(G(v))return v;o.push(v);}}return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||v===null||G(x)||G(v)||rk(x)!=rk(v))continue;const o=od(x,v);if(t==0){if(o==0)return k;}else if(t==1?o<=0:o>=0)f=k;else break;}return f;};
const wh=v=>G(v)?v:Math.trunc(v);
const wn=x=>wh(tn(ev(x)));
const sd=(a,l)=>{if(a.length<1||a.length>2)return V;const t=tx(ev(a[0]));if(G(t))return t;const n=a.length==2?wn(a[1]):1;if(G(n))return n;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n);};
const pt=(a,k)=>{if(a.length!=1)return V;let n=tn(ev(a[0]));if(G(n))return n;n=Math.floor(n);if(n<61||n>2958465)return U;return dp(n)[k];};
const FN={
SUM:a=>{const x=ns(a);return G(x)?x:fi(x.reduce((s,v)=>s+v,0));},
AVERAGE:a=>{const x=ns(a);if(G(x))return x;return x.length?fi(x.reduce((s,v)=>s+v,0)/x.length):D;},
MIN:a=>{const x=ns(a);if(G(x))return x;return x.length?x.reduce((m,v)=>v<m?v:m):0;},
MAX:a=>{const x=ns(a);if(G(x))return x;return x.length?x.reduce((m,v)=>v>m?v:m):0;},
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cl(q))if(typeof v=='number')n++;continue;}const v=ev(x);if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&!G(tn(v))))n++;}return n;},
IF:a=>{if(a.length<2||a.length>3)return V;const c=tb(ev(a[0]));if(G(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false;},
VLOOKUP:a=>{if(a.length<3||a.length>4)return V;const v=ev(a[0]);if(G(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;const c=wn(a[2]);if(G(c))return c;const p=a[3]?tb(ev(a[3])):true;if(G(p))return p;if(c<1)return V;if(c>q[3]-q[1]+1)return R;const k=lk(v,cl(['g',q[1],q[2],q[1],q[4],true]),p?1:0);if(k<0)return A;return cv(q[1]+c-1,q[2]+k);},
INDEX:a=>{if(a.length<2||a.length>3)return V;const q=rc(a[0]);if(!q)return V;let r=wn(a[1]);if(G(r))return r;let c=1;if(a[2]){c=wn(a[2]);if(G(c))return c;}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R;return cv(q[1]+c-1,q[2]+r-1);},
MATCH:a=>{if(a.length<2||a.length>3)return V;const v=ev(a[0]);if(G(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;let t=1;if(a[2]){t=wn(a[2]);if(G(t))return t;t=Math.sign(t);}if(q[2]!=q[4]&&q[1]!=q[3])return A;const k=lk(v,cl(q),t);return k<0?A:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cl(q):[ev(x)]){const t=tx(v);if(G(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>{if(a.length!=1)return V;const t=tx(ev(a[0]));return G(t)?t:t.length;},
DATE:a=>{if(a.length!=3)return V;const p=[];for(const x of a){const v=wn(x);if(G(v))return v;p.push(v);}const[y,m,d]=p;if(y<1900||y>9999)return U;const M=y*12+m-1,yy=Math.floor(M/12),s=ds(yy,M-yy*12+1,1)+(d-1);return s<61||s>2958465?U:s;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){switch(n[0]){case'l':return n[1];case'g':return n[5]?cv(n[1],n[2]):V;case'u':{const v=ev(n[2]);if(n[1]=='+')return v;const x=tn(v);return G(x)?x:x==0?0:-x;}case'p':{const x=tn(ev(n[1]));return G(x)?x:x/100;}case'f':{const f=FN[n[1]];return typeof f=='function'?f(n[2]):N;}case'b':return bn(n[1],ev(n[2]),ev(n[3]));}}
const H={'+':(x,y)=>fi(x+y),'-':(x,y)=>fi(x-y),'*':(x,y)=>fi(x*y),'/':(x,y)=>y==0?D:fi(x/y),'^':(x,y)=>{if(x==0&&y==0)return U;if(x==0&&y<0)return D;const p=Math.pow(x,y);return isNaN(p)?U:fi(p);}};
function bn(o,a,b){if(o=='&'){const s=tx(a);if(G(s))return s;const t=tx(b);return G(t)?t:s+t;}if(o=='='||o=='<>'||o=='<'||o=='>'||o=='<='||o=='>='){if(G(a))return a;if(G(b))return b;const r=od(a,b);return o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0;}const x=tn(a);if(G(x))return x;const y=tn(b);if(G(y))return y;return H[o](x,y);}
const fv=v=>G(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v===null?'0':String(v);
return ord.map(ref=>{const[c,r]=at(ref);return ref+'\t'+fv(cv(c,r))+'\n';}).join('');}
for(const id of readdirSync(I).sort()){mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',sh(readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
