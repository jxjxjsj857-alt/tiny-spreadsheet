import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),Y=v=>v?.e!==undefined,F=x=>Number.isFinite(x)?x:E('#NUM!'),f=Math.floor;
const E0=E('#VALUE!'),E1=E('#N/A'),E2=E('#NUM!'),E3=E('#DIV/0!'),E4=E('#NAME?'),E5=E('#REF!');
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]+\$?\d+(?::\$?[A-Z]+\$?\d+)?)(?![\w.(])|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const A=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){let t=[],m,i=0;T.lastIndex=0;while(T.lastIndex<s.length&&(m=T.exec(s)))t.push([...m]);
const o=v=>t[i]?.[5]===v,b=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const p=()=>{const q=t[i++];if(q[1])return['l',+q[1]];if(q[2])return['l',q[2].slice(1,-1).replaceAll('""','"')];
if(q[3]){const d=q[3].replaceAll('$','').split(':').map(A),a=d[0],c=d[1]||a;return['g',[Math.min(a[0],c[0]),Math.min(a[1],c[1]),Math.max(a[0],c[0]),Math.max(a[1],c[1])],a===c];}
if(q[4]){const w=q[4].toUpperCase();if(!o('('))return w==='TRUE'?['l',!0]:w==='FALSE'?['l',!1]:['m',w];const a=[];for(i++;!o(')');o(',')&&i++)a.push(y());i++;return['f',w,a];}
const e=y();i++;return e;};
const u=()=>o('-')?(i++,['b','-',['l',0],u()]):o('+')?(i++,u()):p();
const z=()=>{let a=u();for(;o('%');i++)a=['b','/',a,['l',100]];return a};
const y=b(b(b(b(b(z,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return y();}
const D=(y,m,d)=>{y-=m<=2?1:0;const e=f(y/400),a=y-e*400;return e*146097+a*365+f(a/4)-f(a/100)+f((153*(m+(m>2?-3:9))+2)/5)+d-1-719468;};
const C=z=>{z+=719468;const e=f(z/146097),a=z-e*146097,b=f((a-f(a/1460)+f(a/36524)-f(a/146096))/365),c=a-(365*b+f(b/4)-f(b/100)),g=f((5*c+2)/153),h=g+(g<10?3:-9);return[b+e*400+(h<=2?1:0),h,c-f((153*g+2)/5)+1];};
const H=D(1899,12,30);
function W(s){const e=new Map(),o=[];for(const l of s.split('\n')){if(!l)continue;const[r,q]=l.split('\t'),[c,a]=A(r),x={};if(q[0]==='='){x.a=P(q.slice(1));o.push(r)}else x.v=q[0]==="'"?q.slice(1):q==='TRUE'?!0:q==='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(q)?+q:q;e.set(a*32+c,x);}
const G=(c,r)=>{const x=e.get(r*32+c);if(!x)return null;if(x.v!==undefined)return x.v;if(x.b)return E('#CIRC!');x.b=1;x.v=v(x.a);x.b=0;return x.v==null?x.v=0:x.v;};
const R=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=a=>{if(typeof a=='number')return a;if(a==null)return 0;if(Y(a))return a;if(typeof a=='boolean')return a?1:0;const m=R.exec(a);return m?m[2]?+m[1]/100:+m[1]:E0;};
const S=a=>{if(typeof a=='string')return a;if(a==null)return'';if(Y(a))return a;if(typeof a=='boolean')return a?'TRUE':'FALSE';return String(+a.toPrecision(15));};
const B=a=>{if(typeof a=='boolean')return a;if(Y(a))return a;if(a==null)return!1;if(typeof a=='number')return a!==0;const u=a.toUpperCase();return u==='TRUE'?!0:u==='FALSE'?!1:E0;};
const k=a=>typeof a=='number'?0:typeof a=='string'?1:2;
const Q=(a,b)=>{if(a==null||b==null){if(a==null&&b==null)return 0;if(a==null)a=typeof b=='number'?0:typeof b=='string'?'':!1;else b=typeof a=='number'?0:typeof a=='string'?'':!1}const c=k(a),d=k(b);if(c!==d)return c<d?-1:1;if(c==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const J=(a,b)=>a!=null&&b!=null&&!Y(a)&&!Y(b)&&k(a)==k(b);
const K=n=>n[0]==='g'?n[1]:null;
const U=q=>{const a=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)a.push(G(c,r));return a;};
const M=a=>{const x=[];for(const t of a){const q=K(t);if(q){for(const s of U(q)){if(Y(s))return s;if(typeof s=='number')x.push(s)}}else{const s=N(v(t));if(Y(s))return s;x.push(s)}}return x;};
const V=(a,b,t)=>{let c=-1;for(let d=0;d<b.length;d++){const e=b[d];if(!J(e,a))continue;const g=Q(e,a);if(t===0){if(g===0)return d}else if(t===1?g<=0:g>=0)c=d;else break}return c;};
const Z=a=>Y(a)?a:Math.trunc(a);
const cc=(a,b,c)=>a.length>=b&&a.length<=c;
const A2=(a,g)=>{const x=M(a);return Y(x)?x:g(x)};
const d=(a,l)=>{if(!cc(a,1,2))return E0;const t=S(v(a[0]));if(Y(t))return t;const r=a.length===2?Z(N(v(a[1]))):1;if(Y(r))return r;if(r<0)return E0;return l?t.slice(0,r):r===0?'':t.slice(-r);};
const j=(a,b)=>{if(!cc(a,1,1))return E0;let c=N(v(a[0]));if(Y(c))return c;c=f(c);return c<61||c>2958465?E2:C(c+H)[b];};
const X={
SUM:a=>A2(a,x=>F(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>A2(a,x=>x.length?F(x.reduce((s,v)=>s+v,0)/x.length):E3),
MIN:a=>A2(a,x=>x.length?Math.min(...x):0),
MAX:a=>A2(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=K(x);if(q)for(const v of U(q))n+=typeof v=='number';else{const s=v(x);n+=typeof s=='number'||typeof s=='boolean'||(typeof s=='string'&&!Y(N(s)))}}return n},
IF:a=>{if(!cc(a,2,3))return E0;const c=B(v(a[0]));return Y(c)?c:c?v(a[1]):a.length===3?v(a[2]):!1},
VLOOKUP:a=>{if(!cc(a,3,4))return E0;const x=v(a[0]);if(Y(x))return x;if(x==null)return E1;const q=K(a[1]);if(!q)return E0;const c=Z(N(v(a[2])));if(Y(c))return c;const y=a.length===4?B(v(a[3])):!0;if(Y(y))return y;if(c<1)return E0;if(c>q[2]-q[0]+1)return E5;const r=V(x,U([q[0],q[1],q[0],q[3]]),y?1:0);return r<0?E1:G(q[0]+c-1,q[1]+r)},
INDEX:a=>{if(!cc(a,2,3))return E0;const q=K(a[0]);if(!q)return E0;let r=Z(N(v(a[1])));if(Y(r))return r;let c=1;if(a.length===3){c=Z(N(v(a[2])));if(Y(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return E0;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E5;return G(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(!cc(a,2,3))return E0;const x=v(a[0]);if(Y(x))return x;if(x==null)return E1;const q=K(a[1]);if(!q)return E0;let t=1;if(a.length===3){t=Z(N(v(a[2])));if(Y(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return E1;const r=V(x,U(q),t);return r<0?E1:r+1},
CONCAT:a=>{let s='';for(const x of a){const q=K(x);for(const t of q?U(q):[v(x)]){const r=S(t);if(Y(r))return r;s+=r}}return s},
LEFT:a=>d(a,!0),RIGHT:a=>d(a,!1),
LEN:a=>{if(!cc(a,1,1))return E0;const t=S(v(a[0]));return Y(t)?t:t.length},
DATE:a=>{if(!cc(a,3,3))return E0;const p=[];for(const x of a){const t=Z(N(v(x)));if(Y(t))return t;p.push(t)}const[y,m,g]=p;if(y<1900||y>9999)return E2;const q=y*12+m-1,w=f(q/12),s=D(w,q-w*12+1,1)+g-1-H;return s<61||s>2958465?E2:s},
YEAR:a=>j(a,0),MONTH:a=>j(a,1),DAY:a=>j(a,2)};
function h(o,a,b){if(Y(a))return a;if(Y(b))return b;if(o=='&')return S(a)+S(b);const q=Q(a,b),t={'=':q==0,'<>':q!=0,'<':q<0,'>':q>0,'<=':q<=0,'>=':q>=0}[o];if(t!==undefined)return t;const c=N(a),d=N(b);if(Y(c))return c;if(Y(d))return d;if(o==='+')return F(c+d);if(o=='-')return F(c-d);if(o=='*')return F(c*d);if(o=='/')return d==0?E3:F(c/d);if(c==0&&(d==0||d<0))return d==0?E2:E3;const e=c**d;return e!=e?E2:F(e)}
function v(n){const[t,a,b,c]=n;if(t=='l')return a;if(t=='m')return E4;if(t=='g')return b?G(a[0],a[1]):E0;if(t=='f')return X[a]?X[a](b):E4;return h(a,v(b),v(c))}
const w=z=>Y(z)?z.e:(z===!0||z===!1)?(z?'TRUE':'FALSE'):typeof z=='string'?JSON.stringify(z):String(z);
return o.map(r=>`${r}\t${w(G(...A(r)))}\n`).join('');}
for(const i of fs.readdirSync(I)){fs.mkdirSync(O+'/'+i,{recursive:!0});fs.writeFileSync(O+'/'+i+'/values.txt',W(fs.readFileSync(I+'/'+i+'/workbook.txt','utf8')));}
