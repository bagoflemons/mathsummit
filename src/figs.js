// ===== SVG figures (classes styled in CSS: ax, gr, lb, dot, open, ln, sh, ac) =====
const svgo=(W,H,cls='')=>`<svg class="fig ${cls}" viewBox="0 0 ${W} ${H}" role="img" aria-hidden="true">`;
// number line: o={min,max,step,lab(every n), pts:[{x,lab,open}], ray:{x,dir:'>'|'<',open}, seg:[a,b]}
function NL(o){const W=360,H=70,p=22,min=o.min,max=o.max,st=o.step||1,ev=o.every||((max-min)/st>20?2:1);
  const X=v=>p+(v-min)/(max-min)*(W-2*p);let s=svgo(W,H,'nl');
  s+=`<line class="ax" x1="6" y1="32" x2="${W-6}" y2="32"/><path class="ax fill" d="M2 32l8-5v10zM${W-2} 32l-8-5v10z"/>`;
  let i=0;for(let v=min;v<=max+1e-9;v+=st,i++){const x=X(v);s+=`<line class="ax" x1="${x}" y1="26" x2="${x}" y2="38"/>`;if(i%ev===0)s+=`<text class="lb" x="${x}" y="56" text-anchor="middle">${o.fmt?o.fmt(RD(v)):M(RD(v))}</text>`}
  if(o.seg){s+=`<line class="ray" x1="${X(o.seg[0])}" y1="32" x2="${X(o.seg[1])}" y2="32"/>`}
  if(o.ray){const x=X(o.ray.x),end=o.ray.dir==='>'?W-4:4;s+=`<line class="ray" x1="${x}" y1="32" x2="${end}" y2="32"/><circle cx="${x}" cy="32" r="6.5" class="${o.ray.open?'open':'dot'}"/>`}
  (o.pts||[]).forEach(t=>{const x=X(t.x);s+=`<circle cx="${x}" cy="32" r="6" class="${t.open?'open':'dot'}"/>`;if(t.lab)s+=`<text class="lb b" x="${x}" y="15" text-anchor="middle">${t.lab}</text>`});
  return s+'</svg>'}
// coordinate plane: o={x0,x1,y0,y1,xs,ys,pts:[[x,y,lab]],lines:[[m,b]],segs:[[x1,y1,x2,y2]],poly:[[x,y]...],poly2,xl,yl,W,H}
function PL(o){const x0=o.x0??-6,x1=o.x1??6,y0=o.y0??-6,y1=o.y1??6,xs=o.xs||1,ys=o.ys||1;const W=o.W||320,H=o.H||(o.x0===undefined&&o.y0===undefined?320:280),pl=34,pr=12,pt=12,pb=30;
  const X=v=>pl+(v-x0)/(x1-x0)*(W-pl-pr),Y=v=>H-pb-(v-y0)/(y1-y0)*(H-pt-pb);const id='c'+Math.random().toString(36).slice(2,8);
  let s=svgo(W,H,'pl')+`<defs><clipPath id="${id}"><rect x="${pl}" y="${pt}" width="${W-pl-pr}" height="${H-pt-pb}"/></clipPath></defs>`;
  for(let v=x0;v<=x1+1e-9;v+=xs)s+=`<line class="gr" x1="${X(v)}" y1="${Y(y0)}" x2="${X(v)}" y2="${Y(y1)}"/>`;
  for(let v=y0;v<=y1+1e-9;v+=ys)s+=`<line class="gr" x1="${X(x0)}" y1="${Y(v)}" x2="${X(x1)}" y2="${Y(v)}"/>`;
  const ax=x0<=0&&x1>=0?0:x0,ay=y0<=0&&y1>=0?0:y0;
  s+=`<line class="ax" x1="${X(x0)}" y1="${Y(ay)}" x2="${X(x1)}" y2="${Y(ay)}"/><line class="ax" x1="${X(ax)}" y1="${Y(y0)}" x2="${X(ax)}" y2="${Y(y1)}"/>`;
  const ex=o.xe||((x1-x0)/xs>12?2:1),ey=o.ye||((y1-y0)/ys>12?2:1);let i=0;
  for(let v=x0;v<=x1+1e-9;v+=xs,i++)if(i%ex===0&&RD(v)!==ax)s+=`<text class="lb sm" x="${X(v)}" y="${Math.min(Y(ay)+15,H-14)}" text-anchor="middle">${M(RD(v))}</text>`;
  i=0;for(let v=y0;v<=y1+1e-9;v+=ys,i++)if(i%ey===0&&RD(v)!==ay)s+=`<text class="lb sm" x="${Math.max(X(ax)-5,pl-4)}" y="${Y(v)+4}" text-anchor="end">${M(RD(v))}</text>`;
  if(ax===0&&ay===0)s+=`<text class="lb sm" x="${X(0)-5}" y="${Y(0)+14}" text-anchor="end">0</text>`;
  if(o.xl)s+=`<text class="lb sm" x="${W-pr}" y="${H-4}" text-anchor="end">${o.xl}</text>`;
  if(o.yl)s+=`<text class="lb sm" x="${pl-30}" y="${pt-2}" text-anchor="start">${o.yl}</text>`;
  s+=`<g clip-path="url(#${id})">`;
  (o.lines||[]).forEach(([m,b],k)=>{s+=`<line class="ln ${k?'l2':''}" x1="${X(x0)}" y1="${Y(m*x0+b)}" x2="${X(x1)}" y2="${Y(m*x1+b)}"/>`});
  (o.vlines||[]).forEach(v=>{s+=`<line class="ln" x1="${X(v)}" y1="${Y(y0)}" x2="${X(v)}" y2="${Y(y1)}"/>`});
  (o.segs||[]).forEach(g=>{s+=`<line class="ln" x1="${X(g[0])}" y1="${Y(g[1])}" x2="${X(g[2])}" y2="${Y(g[3])}"/>`});
  [o.poly,o.poly2].forEach((pg,k)=>{if(pg)s+=`<polygon class="sh ${k?'s2':''}" points="${pg.map(p=>X(p[0])+','+Y(p[1])).join(' ')}"/>`});
  s+='</g>';
  (o.pts||[]).forEach(p=>{s+=`<circle class="dot" cx="${X(p[0])}" cy="${Y(p[1])}" r="${o.r||4.5}"/>`;if(p[2])s+=`<text class="lb b" x="${X(p[0])+7}" y="${Y(p[1])-7}">${p[2]}</text>`});
  return s+'</svg>'}
// dot plot
function DP(data,min,max,st=1){const W=360,cnt={};data.forEach(v=>cnt[v]=(cnt[v]||0)+1);const mx=Math.max(...Object.values(cnt));const H=Math.max(90,50+mx*14),p=22,X=v=>p+(v-min)/(max-min)*(W-2*p),base=H-34;
  let s=svgo(W,H,'nl')+`<line class="ax" x1="10" y1="${base}" x2="${W-10}" y2="${base}"/>`;
  for(let v=min;v<=max+1e-9;v+=st){s+=`<line class="ax" x1="${X(v)}" y1="${base-4}" x2="${X(v)}" y2="${base+4}"/><text class="lb" x="${X(v)}" y="${base+22}" text-anchor="middle">${M(RD(v))}</text>`}
  Object.entries(cnt).forEach(([v,c])=>{for(let k=0;k<c;k++)s+=`<circle class="dot" cx="${X(+v)}" cy="${base-11-k*14}" r="5.5"/>`});return s+'</svg>'}
// box plot from five-number summary
function BP(f,min,max,st=1,ev=1){const W=360,H=96,p=22,X=v=>p+(v-min)/(max-min)*(W-2*p);let s=svgo(W,H,'nl');
  s+=`<line class="ax" x1="10" y1="66" x2="${W-10}" y2="66"/>`;let i=0;
  for(let v=min;v<=max+1e-9;v+=st,i++){s+=`<line class="ax" x1="${X(v)}" y1="62" x2="${X(v)}" y2="70"/>`;if(i%ev===0)s+=`<text class="lb sm" x="${X(v)}" y="86" text-anchor="middle">${M(RD(v))}</text>`}
  s+=`<line class="ln" x1="${X(f[0])}" y1="30" x2="${X(f[1])}" y2="30"/><line class="ln" x1="${X(f[3])}" y1="30" x2="${X(f[4])}" y2="30"/>`;
  s+=`<rect class="sh" x="${X(f[1])}" y="14" width="${X(f[3])-X(f[1])}" height="32"/><line class="ln" x1="${X(f[2])}" y1="14" x2="${X(f[2])}" y2="46"/>`;
  [f[0],f[4]].forEach(v=>s+=`<line class="ln" x1="${X(v)}" y1="22" x2="${X(v)}" y2="38"/>`);return s+'</svg>'}
// histogram: bins labels, freqs
function HG(labels,fr){const W=360,mx=Math.max(...fr),H=200,pl=30,pb=40,pt=10,bw=(W-pl-10)/fr.length,Y=v=>H-pb-(v/mx)*(H-pb-pt);let s=svgo(W,H,'pl');
  for(let v=0;v<=mx;v++)if(mx<=12||v%2===0)s+=`<line class="gr" x1="${pl}" y1="${Y(v)}" x2="${W-10}" y2="${Y(v)}"/><text class="lb sm" x="${pl-5}" y="${Y(v)+4}" text-anchor="end">${v}</text>`;
  fr.forEach((f,i)=>{s+=`<rect class="bar" x="${pl+i*bw+1}" y="${Y(f)}" width="${bw-2}" height="${Y(0)-Y(f)}"/><text class="lb sm" x="${pl+i*bw+bw/2}" y="${H-pb+16}" text-anchor="middle">${labels[i]}</text>`});
  return s+`<line class="ax" x1="${pl}" y1="${Y(0)}" x2="${W-10}" y2="${Y(0)}"/></svg>`}
// circle with a labeled radius or diameter
function CI(lab,dia){const s=svgo(200,170);return s+`<circle class="sh" cx="100" cy="85" r="70"/><circle class="dot" cx="100" cy="85" r="3.5"/>`+(dia?`<line class="ln" x1="30" y1="85" x2="170" y2="85"/>`:`<line class="ln" x1="100" y1="85" x2="170" y2="85"/>`)+`<text class="lb b" x="${dia?100:135}" y="78" text-anchor="middle">${lab}</text></svg>`}
// right triangle with labels on legs a (vertical), b (horizontal), c (hyp)
function RT(a,b,c){const s=svgo(260,180);return s+`<polygon class="sh" points="40,150 220,150 40,30"/><path class="ln" d="M40 136h14v14" fill="none"/><text class="lb b" x="28" y="95" text-anchor="end">${a}</text><text class="lb b" x="130" y="170" text-anchor="middle">${b}</text><text class="lb b" x="140" y="82">${c}</text></svg>`}
// ray making angle with a straight line: angle a (degrees) on left label la, right label lb
function LA(a,la,lb){const s=svgo(300,150),cx=150,cy=120,r=110,t=a*Math.PI/180;const ex=cx-Math.cos(t)*r,ey=cy-Math.sin(t)*r;const mt=t/2,mx=cx-Math.cos(mt)*42,my=cy-Math.sin(mt)*42,nt=(Math.PI+t)/2,nx=cx-Math.cos(nt)*40,ny=cy-Math.sin(nt)*40;
  return s+`<line class="ax" x1="20" y1="${cy}" x2="280" y2="${cy}"/><line class="ln" x1="${cx}" y1="${cy}" x2="${ex}" y2="${ey}"/><circle class="dot" cx="${cx}" cy="${cy}" r="3.5"/><text class="lb b" x="${mx}" y="${my}" text-anchor="middle">${la}</text><text class="lb b" x="${nx}" y="${ny}" text-anchor="middle">${lb}</text></svg>`}
// two parallel lines cut by a transversal, angles numbered 1-8
function PT(){let s=svgo(320,220);s+=`<line class="ax" x1="10" y1="70" x2="310" y2="70"/><line class="ax" x1="10" y1="160" x2="310" y2="160"/><line class="ln" x1="90" y1="210" x2="250" y2="10"/>`;
  const I=[[194,70],[122,160]],off=[[-22,-8],[16,-8],[-26,18],[12,18]];I.forEach((c,k)=>off.forEach((o,j)=>{s+=`<text class="lb b" x="${c[0]+o[0]}" y="${c[1]+o[1]}">${k*4+j+1}</text>`}));
  return s+`<text class="lb sm" x="300" y="62" text-anchor="end">line m</text><text class="lb sm" x="300" y="152" text-anchor="end">line n</text></svg>`}
// rectangular prism with labels
function BX(l,w,h){const s=svgo(260,170);return s+`<polygon class="sh" points="40,60 170,60 170,150 40,150"/><polygon class="sh s2" points="40,60 90,25 220,25 170,60"/><polygon class="sh s2" points="170,60 220,25 220,115 170,150"/><text class="lb b" x="105" y="166" text-anchor="middle">${l}</text><text class="lb b" x="208" y="146">${w}</text><text class="lb b" x="32" y="110" text-anchor="end">${h}</text></svg>`}
// cylinder / cone
function CY(r,h,cone){const s=svgo(220,200);return s+(cone?`<polygon class="sh" points="40,160 180,160 110,25"/><ellipse class="sh s2" cx="110" cy="160" rx="70" ry="16"/>`:`<rect class="sh" x="40" y="40" width="140" height="120"/><ellipse class="sh s2" cx="110" cy="160" rx="70" ry="16"/><ellipse class="sh s2" cx="110" cy="40" rx="70" ry="16"/>`)+`<line class="ln" x1="110" y1="160" x2="180" y2="160"/><text class="lb b" x="145" y="152" text-anchor="middle">${r}</text><line class="ln dash" x1="110" y1="${cone?25:40}" x2="110" y2="160"/><text class="lb b" x="104" y="105" text-anchor="end">${h}</text></svg>`}
// simple data table HTML
const TB=(h,rows)=>`<table class="dt"><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const XY=(xs,ys,xl='x',yl='y')=>`<table class="dt xy"><tr><th>${xl}</th>${xs.map(x=>`<td>${x}</td>`).join('')}</tr><tr><th>${yl}</th>${ys.map(x=>`<td>${x}</td>`).join('')}</tr></table>`;
// tape diagram: rows=[{p:[{t:'x',w:1,c:0}], tot:'28'}]
function TAPE(rows,unit=44){const len=r=>r.p.reduce((a,p)=>a+(p.w||1),0);const W=Math.max(...rows.map(len))*unit+24;const H=rows.length*70;let s=svgo(W,H,'tape');
 rows.forEach((r,i)=>{let x=12;const y=8+i*70;r.p.forEach(p=>{const w=(p.w||1)*unit;s+=`<rect class="sh ${p.c?'s2':''}" x="${x}" y="${y}" width="${w}" height="34" rx="3"/><text class="lb b" x="${x+w/2}" y="${y+22}" text-anchor="middle">${p.t}</text>`;x+=w});
 if(r.tot!=null)s+=`<path class="ln" d="M12 ${y+40}v8H${x}v-8"/><text class="lb b" x="${(12+x)/2}" y="${y+64}" text-anchor="middle">${r.tot}</text>`});return s+'</svg>'}
// balanced hanger: L and R are arrays of 'x' (unknown triangle) or numbers (squares)
function HANG(L,R,lab='x'){const W=360,rows=Math.ceil(Math.max(L.length,R.length,1)/3);const H=96+rows*40;let s=svgo(W,H,'hang');
 s+=`<path class="ax" d="M180 4v16M50 20h260M90 20v40M270 20v40" fill="none"/><circle class="dot" cx="180" cy="20" r="4"/>`;
 const side=(items,cx)=>{items.forEach((it,k)=>{const col=k%3,row=Math.floor(k/3),n=Math.min(3,items.length-row*3),x=cx+(col-(n-1)/2)*42,y=82+row*40;
  s+=it==='x'?`<polygon class="sh s2" points="${x},${y-18} ${x+17},${y+14} ${x-17},${y+14}"/><text class="lb b" x="${x}" y="${y+10}" text-anchor="middle">${lab}</text>`:`<rect class="sh" x="${x-16}" y="${y-16}" width="32" height="32" rx="3"/><text class="lb b" x="${x}" y="${y+5}" text-anchor="middle">${it}</text>`});
  s+=`<line class="ax" x1="${cx}" y1="60" x2="${cx}" y2="64"/>`};side(L,90);side(R,270);return s+'</svg>'}
// segmented bar graph: groups=[{lab,parts:[a,b]}], names=['Yes','No']
function SBAR(groups,names){const W=360,H=groups.length*52+40;let s=svgo(W,H,'sbar');groups.forEach((g,i)=>{const t=g.parts.reduce((a,b)=>a+b,0),y=10+i*52;let x=90;s+=`<text class="lb b" x="82" y="${y+24}" text-anchor="end">${g.lab}</text>`;
 g.parts.forEach((p,k)=>{const w=p/t*250;s+=`<rect class="${k?'sh s2':'bar'}" x="${x}" y="${y}" width="${w}" height="36"/>`;if(w>34)s+=`<text class="lb b" x="${x+w/2}" y="${y+23}" text-anchor="middle" style="fill:${k?'var(--ink)':'#fff'}">${Math.round(p/t*100)}%</text>`;x+=w})});
 const ly=H-16;s+=`<rect class="bar" x="90" y="${ly-10}" width="12" height="12"/><text class="lb sm" x="106" y="${ly}">${names[0]}</text><rect class="sh s2" x="180" y="${ly-10}" width="12" height="12"/><text class="lb sm" x="196" y="${ly}">${names[1]}</text>`;return s+'</svg>'}
