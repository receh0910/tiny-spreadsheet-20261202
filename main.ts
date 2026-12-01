const fs=require('fs'),Is=isFinite;
const V={e:'#VALUE!'},D={e:'#DIV/0!'},N={e:'#NUM!'},Rf={e:'#REF!'},NA={e:'#N/A'},NM={e:'#NAME?'},CC={e:'#CIRC!'};
const IN=process.env.MAKEFUN_INPUT_DIR||'/input',OU=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const er=v=>v&&typeof v=='object',K=c=>String.fromCharCode(65+c),H=s=>s.charCodeAt(0)-65;
const EP=Date.UTC(1899,11,30);
function n(v){if(v===null)return 0;if(typeof v!='string'){if(er(v))throw v;return+v||0}let m=/^([+-]?(?:\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)(%?)$/.exec(v.trim());if(!m)throw V;return m[3]?+m[1]/100:+m[1]}
function t(v){if(v===null)return '';if(typeof v=='string')return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';if(typeof v=='number')return''+ +v.toPrecision(15);throw v}
function b(v){if(v===null)return false;if(typeof v!='string'){if(er(v))throw v;return!!v}let s=v.toLowerCase();if(s!='true'&&s!='false')throw V;return s=='true'}
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
function w(a,op,c){if(a===null)a=typeof c=='number'?0:typeof c=='string'?'':false;if(c===null)c=typeof a=='number'?0:typeof a=='string'?'':false;let x=rk(a),y=rk(c),d;if(x!=y)d=x<y?-1:1;else if(x==0)d=a<c?-1:a>c?1:0;else if(x==1)d=(a=a.toLowerCase())<(c=c.toLowerCase())?-1:a>c?1:0;else d=a===c?0:a?1:-1;return op=='='?d==0:op=='<>'?d!=0:op=='<'?d<0:op=='>'?d>0:op=='<='?d<=0:d>=0}
let T,P,W,M,Y,E,RF;
const J=s=>/^\$?([A-Z])\$?(\d+)$/.exec(s),isR=g=>'rR'.includes(g[0]),pc=c=>T[P]&&T[P][0]==c;
function Tk(f){let s=[],m,r=/\s+|[\d.]+|"(?:[^"]|"")*"|[A-Za-z$][\w$]*|<=|>=|<>|[<>=&+*/^%(),:-]/g;while(m=r.exec(f)){let x=m[0];if(!x.trim())continue;if(/^\d/.test(x))s.push(['n',+x]);else if(x[0]=='"')s.push(['s',x.slice(1,-1).replace(/""/g,'"')]);else if(/[A-Za-z$]/.test(x[0]))s.push(['i',x.toUpperCase()]);else s.push([x])}return s}
function G(){let x=T[P++];if('ns'.includes(x[0]))return x;if(x[0]=='('){let e=Q(0);P++;return e}if(x[0]=='i'){let w=x[1];if(w=='TRUE'||w=='FALSE')return['b',w=='TRUE'];if(pc('(')){P++;let a=[];for(;!pc(')');a.push(Q(0)))if(pc(','))P++;P++;return['f',w,a]}let m=J(w);if(m){if(pc(':')){P++;let q=J(T[P++][1]),a=Math.min(+m[2],+q[2]),z=Math.max(+m[2],+q[2]),c=Math.min(H(m[1]),H(q[1])),d=Math.max(H(m[1]),H(q[1])),r,e;for(r=a;r<=z;r++)for(e=c;e<=d;e++)RF.push(K(e)+r);return['R',a,c,z,d]}let k=m[1]+m[2];RF.push(k);return['r',k]}}return['E']}
const LV=['=,<>,<,>,<=,>='.split(','),['&'],['+','-'],['*','/'],['^']];
function Q(l){if(l>4){if(pc('-')||pc('+'))return['u'+T[P++][0],Q(5)];let g=G();while(pc('%')){P++;g=['%',g]}return g}let x=Q(l+1),t;while(t=T[P]){if(!LV[l].includes(t[0]))return x;P++;x=[t[0],x,Q(l+1)]}return x}
function cl(k){if(Y[k])return CC;let c=W[k];if(c==null)return null;if(!c.f)return c;if(k in M)return M[k];let v;try{v=ev(c.f)}catch(e){v=er(e)?e:V}if(v===null)v=0;M[k]=v;return v}
function bx(x){if(x[0]=='r'){let r=+x[1].slice(1),c=H(x[1]);return[r,c,r,c]}return x.slice(1)}
function cs(x){if(x[0]=='r')return[x[1]];let b=bx(x),o=[],r,c;for(r=b[0];r<=b[2];r++)for(c=b[1];c<=b[3];c++)o.push(K(c)+r);return o}
function cy(k){let s=[k],q=[k];while(q.length){let v=q.pop();for(let w of E[v]||[]){if(w==k)return 1;s.includes(w)||(s.push(w),q.push(w))}}return 0}
function un(x,f){let r=f(n(ev(x)));return Is(r)?r||0:N}
function ev(x){let k=x[0];if('nsb'.includes(k))return x[1];if(k=='E')throw NM;if(k=='r')return cl(x[1]);if(k=='R')throw V;if(k[0]=='u')return k[1]=='+'?ev(x[1]):un(x[1],q=>-q);if(k=='%')return un(x[1],q=>q/100);if(k=='f')return fn(x[1],x[2]);let a=ev(x[1]);if(er(a))return a;if(k=='&')return t(a)+t(ev(x[2]));if('=<>'.includes(k[0])){let c=ev(x[2]);if(er(c))return c;return w(a,k,c)}let q=n(a),c=ev(x[2]),y=n(c),r;if(k=='+')r=q+y;else if(k=='-')r=q-y;else if(k=='*')r=q*y;else if(k=='/'){if(y==0)return D;r=q/y}else{if(q==0&&y==0)return N;if(q==0&&y<0)return D;r=q**y;if(isNaN(r))return N}if(!Is(r))return N;return r||0}
function it(x){return Math.trunc(n(ev(x)))}
function wk(a,f){for(let g of a){if(isR(g)){for(let k of cs(g))f(cl(k),1)}else{let v;try{v=ev(g)}catch(e){v=e}f(v,0)}}}
function ag(nm,a){let t=0,c=0,mn=1/0,mx=-1/0;wk(a,(v,j)=>{if(er(v))throw v;let x=j?v:n(v);if(typeof x=='number'){t+=x;c++;if(x<mn)mn=x;if(x>mx)mx=x}});if(nm=='SUM')return Is(t)?t||0:N;if(nm=='AVERAGE'){if(!c)return D;let q=t/c;return Is(q)?q||0:N}return c?(nm=='MIN'?mn:mx)||0:0}
function ct(a){let x=0;wk(a,(v,j)=>{if(j){if(typeof v=='number')x++}else if(typeof v=='number'||typeof v=='boolean')x++;else if(typeof v=='string'){try{n(v);x++}catch(e){}}});return x}
function cf(a){let s='';wk(a,v=>s+=t(v));return s}
function lk(s,v,y){let z=-1;for(let i in s){let c=s[i];if(c===null||er(c)||typeof c!=typeof v)continue;let d=w(c,'<',v)?-1:w(c,'=',v)?0:1;if(y==0){if(d==0)return +i;continue}if(y==1?d>0:d<0)break;z=+i}return z}
function vl(a){let v=ev(a[0]);if(er(v))return v;if(v===null)return NA;let g=a[1];if(!isR(g))return V;let c=it(a[2]),ap=a.length>3?b(ev(a[3])):true;let q=bx(g),w2=q[3]-q[1]+1;if(c<1)return V;if(c>w2)return Rf;let i=lk(cs(['R',q[0],q[1],q[2],q[1]]).map(cl),v,+ap);if(i<0)return NA;return cl(K(q[1]+c-1)+(q[0]+i))}
function ix(a){let g=a[0];if(!isR(g))return V;let q=bx(g),h=q[2]-q[0]+1,w2=q[3]-q[1]+1,r=it(a[1]),c=a.length>2?it(a[2]):1;if(a.length==2&&h==1&&w2>1){c=r;r=1}if(r<1||c<1)return V;if(r>h||c>w2)return Rf;return cl(K(q[1]+c-1)+(q[0]+r-1))}
function mt(a){let v=ev(a[0]);if(er(v))return v;if(v===null)return NA;let g=a[1];if(!isR(g))return V;let y=a.length>2?Math.sign(it(a[2])):1;let q=bx(g),h=q[2]-q[0]+1,w2=q[3]-q[1]+1;if(h>1&&w2>1)return NA;let i=lk(cs(g).map(cl),v,y);return i<0?NA:i+1}
function lr(lf,a){let s=t(ev(a[0])),x=a.length>1?it(a[1]):1;if(x<0)return V;return lf?s.slice(0,x):x==0?'':s.slice(-x)}
function dt(a){let y=it(a[0]),m=it(a[1]),d=it(a[2]);if(y<1900||y>9999)return N;let q=Math.floor((m-1)/12),yy=y+q,mm=m-12*q,g=new Date(0);g.setUTCFullYear(yy,mm-1,1);let s=(g.getTime()+(d-1)*864e5-EP)/864e5;if(s<61||s>2958465)return N;return s}
function ym(nm,a){let s=Math.floor(n(ev(a)));if(s<61||s>2958465)return N;let g=new Date(s*864e5+EP);return nm=='YEAR'?g.getUTCFullYear():nm=='MONTH'?g.getUTCMonth()+1:g.getUTCDate()}
function fn(nm,a){let l=a.length;switch(nm){case 'SUM':case 'AVERAGE':case 'MIN':case 'MAX':case 'COUNT':case 'CONCAT':return nm=='COUNT'?ct(a):nm=='CONCAT'?cf(a):ag(nm,a);case 'IF':if(l<2||l>3)return V;return b(ev(a[0]))?ev(a[1]):l>2?ev(a[2]):false;case 'VLOOKUP':if(l<3||l>4)return V;return vl(a);case 'INDEX':if(l<2||l>3)return V;return ix(a);case 'MATCH':if(l<2||l>3)return V;return mt(a);case 'LEFT':case 'RIGHT':if(!l||l>2)return V;return lr(nm=='LEFT',a);case 'LEN':if(l!=1)return V;return t(ev(a[0])).length;case 'DATE':if(l!=3)return V;return dt(a);case 'YEAR':case 'MONTH':case 'DAY':if(l!=1)return V;return ym(nm,a[0]);default:return NM}}
function fm(v){return er(v)?v.e:typeof v=='number'?''+(v||0):typeof v=='string'?JSON.stringify(v):v?'TRUE':'FALSE'}
for(let id of fs.readdirSync(IN).sort()){let ls=fs.readFileSync(IN+'/'+id+'/workbook.txt','utf8').split('\n');ls.pop();W={};M={};Y={};E={};let od=[];for(let ln of ls){let[k,c]=ln.split('\t');if(c[0]=='='){RF=[];T=Tk(c.slice(1));P=0;W[k]={f:Q(0)};E[k]=RF;od.push(k)}else W[k]=c[0]=="'"?c.slice(1):c=='TRUE'||c=='FALSE'?c=='TRUE':/^-?\d+(\.\d+)?$/.test(c)?+c:c}for(let k of od)if(cy(k))Y[k]=1;try{fs.mkdirSync(OU+'/'+id)}catch{}fs.writeFileSync(OU+'/'+id+'/values.txt',od.map(k=>k+'\t'+fm(Y[k]?CC:cl(k))).join('\n')+'\n')}
