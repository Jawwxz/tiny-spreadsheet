import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const D={e:'#DIV/0!'},V={e:'#VALUE!'},R={e:'#REF!'},N={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},C={e:'#CIRC!'};
const G=v=>v&&v.e;
let M,J,K,P;
const NT=/^\s*([+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>+v===v?v:v===null?0:G(v)?v:typeof v=='boolean'?v?1:0:(M=NT.exec(v))?M[5]?+M[1]/100:+M[1]:V;
const tx=v=>typeof v=='string'?v:v===null?'':G(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':v==0?'0':''+ +v.toPrecision(15);
const tb=v=>typeof v=='boolean'?v:G(v)?v:v===null?false:+v===v?v!=0:(M=v.toUpperCase())=='TRUE'?true:M=='FALSE'?false:V;
const rk=v=>+v===v?0:typeof v=='string'?1:2;
const df=v=>[0,'',false][rk(v)];
const od=(a,b)=>{if(a===null)a=df(b);if(b===null)b=df(a);const x=rk(a),y=rk(b);return x!=y?x<y?-1:1:x==1?(J=a.toLowerCase(),K=b.toLowerCase(),J<K?-1:J>K?1:0):a<b?-1:a>b?1:0;};
const fi=x=>isFinite(x)?x:U;
const co=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const CP='=<> < > <= >=';const TR=/\s*(?:(\d+(\.\d+)?)|("([^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function ps(s){const t=[];let m,i=0;TR.lastIndex=0;while(TR.lastIndex<s.length&&(m=TR.exec(s)))t.push(m);
const op=v=>t[i]&&t[i][7]==v;
const bi=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][7]))a=['b',t[i++][7],a,n()];return a;};
function pr(){const x=t[i++];if(!x)throw 0;if(x[1]!==undefined)return['l',+x[1]];if(x[3]!==undefined)return['l',x[3].slice(1,-1).replaceAll('""','"')];if(x[5]!==undefined){const p=x[5].replaceAll('$','').split(':').map(at);const a=p[0],b=p[1]||a;return['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1]),a[0]==b[0]&&a[1]==b[1]];}if(x[6]!==undefined){const w=x[6].toUpperCase();if(!op('('))return['l',w=='TRUE'?true:w=='FALSE'?false:N];const a=[];for(i++;!op(')');i+=op(','))a.push(cm());i++;return['f',w,a];}if(x[7]!='(')throw 0;const e=cm();if(!op(')'))throw 0;i++;return e;}
const un=()=>op('-')||op('+')?['u',t[i++][7],un()]:pr();
const pc=()=>{let a=un();while(op('%'))i++,a=['p',a];return a;};
const cm=bi(bi(bi(bi(bi(pc,'^'),'*/'),'+-'),'&'),CP);
const z=cm();if(i<t.length)throw 0;return z;}
function sh(text){const S=[],ord=[];for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),[c,r]=at(ref),x={c,r};s[0]=='='?(x.a=ps(s.slice(1)),ord.push(ref)):x.v=co(s);S[r*32+c]=x;}
const Fs=S.filter(x=>x.a);
const nm=(n,o)=>{if(Array.isArray(n)){if(n[0]=='g')o.push(n);else for(const c of n)nm(c,o);}};
for(const x of Fs){const o=[];nm(x.a,o);x.d=new Set();for(const n of o)if(n[5]){const z=S[n[2]*32+n[1]];z&&z.a&&x.d.add(z);}else for(const z of Fs)z.c>=n[1]&&z.c<=n[3]&&z.r>=n[2]&&z.r<=n[4]&&x.d.add(z);}
const ci=new Set(),cy=(o,x,s)=>{for(const y of x.d){if(y==o)return 1;if(!s.has(y)){s.add(y);if(cy(o,y,s))return 1;}}};
for(const x of Fs)cy(x,x,new Set([x]))&&ci.add(x);
const cv=(c,r)=>{const x=S[r*32+c];return!x?null:x.a?ci.has(x)?C:x.v??(x.v=ev(x.a)??0):x.v;};
const rc=n=>n[0]=='g'?n:null;
const cl=q=>{const o=[];for(let r=q[2],c;r<=q[4];r++)for(c=q[1];c<=q[3];c++)o.push(cv(c,r));return o;};
const ns=a=>{const o=[];for(const x of a){const q=rc(x);for(const v of q?cl(q):[tn(ev(x))]){if(G(v))return v;if(+v===v)o.push(v);}}return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||v==null||G(x)||G(v)||rk(x)!=rk(v))continue;const o=od(x,v);if(!t){if(!o)return k;}else if(t==1?o<=0:o>=0)f=k;else break;}return f;};
const wn=x=>{const v=tn(ev(x));return G(v)?v:Math.trunc(v);};
const sd=(a,l)=>{if(a.length>2||!a.length)return V;const t=tx(ev(a[0]));if(G(t))return t;const n=a[1]?wn(a[1]):1;if(G(n))return n;return n<0?V:l?t.slice(0,n):n?t.slice(-n):'';};
const dp=s=>new Date((s-25569)*864e5).toISOString().slice(0,10).split('-').map(Number);
const pt=(a,k)=>{if(a.length-1)return V;let n=tn(ev(a[0]));if(G(n))return n;n|=0;return n<61||n>2958465?U:dp(n)[k];};
const ag=(f,d)=>a=>{const x=ns(a);return G(x)?x:x.length?f(x):d;};
const FN={SUM:ag(x=>fi(x.reduce((s,v)=>s+v,0)),0),AVERAGE:ag(x=>fi(x.reduce((s,v)=>s+v,0)/x.length),D),MIN:ag(x=>x.reduce((m,v)=>v<m?v:m),0),MAX:ag(x=>x.reduce((m,v)=>v>m?v:m),0),COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cl(q))if(+v===v)n++;}else{const v=ev(x);if(+v===v||typeof v=='boolean')n++;else if(typeof v=='string'&&!G(tn(v)))n++;}}return n;},IF:a=>{if(a.length<2||a.length>3)return V;const c=tb(ev(a[0]));return G(c)?c:c?ev(a[1]):a.length==3?ev(a[2]):false;},VLOOKUP:a=>{if(a.length<3||a.length>4)return V;const v=ev(a[0]);if(G(v))return v;if(v==null)return A;const q=rc(a[1]);if(!q)return V;const c=wn(a[2]);if(G(c))return c;const p=a[3]?tb(ev(a[3])):true;if(G(p))return p;if(c<1)return V;if(c>q[3]-q[1]+1)return R;const k=lk(v,cl(['g',q[1],q[2],q[1],q[4],true]),+p);if(k<0)return A;return cv(q[1]+c-1,q[2]+k);},INDEX:a=>{if(a.length<2||a.length>3)return V;const q=rc(a[0]);if(!q)return V;let r=wn(a[1]),c=1;if(G(r))return r;if(a[2]){c=wn(a[2]);if(G(c))return c;}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R;return cv(q[1]+c-1,q[2]+r-1);},MATCH:a=>{if(a.length<2||a.length>3)return V;const v=ev(a[0]);if(G(v))return v;if(v==null)return A;const q=rc(a[1]);if(!q)return V;let t=1;if(a[2]){t=wn(a[2]);if(G(t))return t;t=Math.sign(t);}if(q[2]!=q[4]&&q[1]!=q[3])return A;const k=lk(v,cl(q),t);return k<0?A:k+1;},CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cl(q):[ev(x)]){const t=tx(v);if(G(t))return t;s+=t;}}return s;},LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>{if(a.length-1)return V;const t=tx(ev(a[0]));return G(t)?t:t.length;},DATE:a=>{if(a.length!=3)return V;const p=a.map(wn);for(const v of p)if(G(v))return v;const[y,m,d]=p;if(y<1900||y>9999)return U;const M=y*12+m-1,yy=Math.floor(M/12),s=Date.UTC(yy,M-yy*12,1)/864e5+25568+d;return s<61||s>2958465?U:s;},YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const E={l:n=>n[1],g:n=>n[5]?cv(n[1],n[2]):V,u:n=>{const v=ev(n[2]);if(n[1]=='+')return v;const x=tn(v);return G(x)?x:-x||0;},p:n=>{const x=tn(ev(n[1]));return G(x)?x:x/100;},f:n=>{const f=FN[n[1]];return f?f(n[2]):N;},b:n=>bn(n[1],ev(n[2]),ev(n[3]))};
const ev=n=>E[n[0]](n);
function bn(o,a,b){if(o=='&'){const s=tx(a),t=tx(b);return G(s)?s:G(t)?t:s+t;}if(CP.includes(o)){if(G(a))return a;if(G(b))return b;const r=od(a,b);return o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0;}const x=tn(a),y=tn(b);return G(x)?x:G(y)?y:o=='+'?fi(x+y):o=='-'?fi(x-y):o=='*'?fi(x*y):o=='/'?y==0?D:fi(x/y):!x?y?y<0?D:0:U:(P=x**y,P!=P?U:fi(P));}
const fv=v=>G(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v==null?'0':''+v;
return ord.map(ref=>ref+'\t'+fv(cv(...at(ref)))+'\n').join('');}
for(const id of readdirSync(I).sort()){mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',sh(readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
