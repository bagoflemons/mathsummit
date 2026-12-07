// ===== core helpers: random, numbers, fractions, question builders =====
const R=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
const RN=(a,b)=>{let x;do{x=R(a,b)}while(x===0);return x};
const P=a=>a[Math.floor(Math.random()*a.length)];
const SH=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const GCD=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a};
const LCM=(a,b)=>a/GCD(a,b)*b;
const RD=(x,p=9)=>{const r=Math.round(x*10**p)/10**p;return Object.is(r,-0)?0:r};
const r1=x=>Math.round(x*10)/10, r2=x=>Math.round(x*100)/100;
// display a number with a true minus sign and thousands commas
const M=x=>{x=RD(x);const a=Math.abs(x);let s=a>=10000?a.toLocaleString('en-US',{maximumFractionDigits:6}):String(a);return (x<0?'−':'')+s};
const D=x=>(x<0?'−':'')+'$'+Math.abs(x).toFixed(2); // money
const red=(n,d)=>{if(d<0){n=-n;d=-d}const g=GCD(n,d)||1;return [n/g,d/g]};
const FH=(n,d,keep)=>{if(!keep)[n,d]=red(n,d);else if(d<0){n=-n;d=-d}if(d===1)return M(n);return (n<0?'−':'')+`<span class="fr"><b>${Math.abs(n)}</b><i>${d}</i></span>`};
const FT=(n,d)=>{[n,d]=red(n,d);return (d===1?String(n):n+'/'+d).replace('-','−')};
const SG=x=>x<0?'−':'+'; // sign for "x + 3" style joins
const T=(c,v='x',first=true)=>{ // term like 3x, −x, x
  if(c===0)return first?'0':'';const a=Math.abs(c);const body=(a===1&&v?'':M(a))+v;
  return first?(c<0?'−':'')+body:(c<0?' − ':' + ')+body};
const LIN=(m,b,v='x')=>{let s=m===0?'':T(m,v,true);if(b!==0||!s)s+=s?(b<0?' − ':' + ')+M(Math.abs(b)):M(b);return s};
const PR=s=>`(${s})`;
const E=(b,e)=>`${b}<sup>${e}</sup>`;
const uniq=a=>[...new Set(a.map(String))];
// replace hyphen-minus before a digit with a true minus sign, outside of tags
const FM=h=>String(h).split(/(<\/?[a-zA-Z][^>]*>)/).map(t=>/^<\/?[a-zA-Z]/.test(t)?t:t.replace(/(^|[\s(\[{,=÷×·+:;|>])-(\d)/g,'$1−$2')).join('');
// question builders
const mc=(q,a,ds,ex,o={})=>{q=FM(q);ex=FM(ex);ds=ds.map(FM);const A=FM(a);const pool=SH(uniq(ds).filter(x=>x!==A));const ch=o.keep?uniq([A,...ds]):SH([A,...pool.slice(0,(o.n||4)-1)]);return {t:'mc',q,a:A,ch,ex,fig:o.fig||''}};
const num=(q,a,ex,o={})=>({t:'num',q:FM(q),a:RD(a),ex:FM(ex),tol:o.tol??0.0001,show:o.show??M(a),fig:o.fig||'',pre:o.pre||'',post:o.post||'',hint:o.hint||''});
const yn=(q,yes,ex,o={})=>({t:'mc',q:FM(q),a:yes?'Yes':'No',ch:['Yes','No'],ex:FM(ex),fig:o.fig||''});
// a bank of fixed conceptual questions: each item [q, answer, [distractors], explanation]
const bank=items=>()=>{const it=P(items);return mc(it[0],it[1],it[2],it[3],{keep:it[4]})};
// parse a typed answer: 3/4, -1 1/2, 2.5, $12, 40%, 1,200
function parseAns(s){
  if(s==null)return NaN;s=String(s).trim().replace(/[−–—]/g,'-').replace(/[$,%\s]+$/g,'').replace(/^\$/,'').replace(/,/g,'').replace(/^\+/,'');
  s=s.replace(/^(-?)\$/,'$1').replace(/\s*(units?|degrees?|°|cm|in|ft|m|mph)\.?$/i,'').trim();
  let m;
  if(m=s.match(/^(-?)(\d+)\s+(\d+)\/(\d+)$/)){const v=+m[2]+ +m[3]/ +m[4];return m[1]?-v:v}
  if(m=s.match(/^(-?\d*\.?\d+)\/(-?\d*\.?\d+)$/)){return +m[1]/ +m[2]}
  if(/^-?(\d+\.?\d*|\.\d+)$/.test(s))return +s;
  return NaN}
function checkAns(q,input){if(q.t==='mc')return input===q.a;const v=parseAns(input);if(!isFinite(v))return false;const tol=Math.max(q.tol,Math.abs(q.a)*1e-9);return Math.abs(v-q.a)<=tol+1e-12}
