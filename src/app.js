// ===== Math Summit app =====
{
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const ds=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const today=()=>ds(new Date());
const parseD=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const dayDiff=(a,b)=>Math.round((parseD(ds(b))-parseD(ds(a)))/864e5);
const fmtN=n=>Number(n).toLocaleString('en-US');

// ---------- curriculum index ----------
UNITS.forEach((u,ui)=>{u.idx=ui;u.L.forEach((l,i)=>{l.id=u.id+'l'+(i+1);l.u=u;l.i=i})});
const LESSONS=UNITS.flatMap(u=>u.L);
const SEQ=[];UNITS.forEach(u=>{if(u.vid)SEQ.push({k:'V',id:u.id+'v',u});u.L.forEach(l=>SEQ.push({k:'L',id:l.id,l,u}));SEQ.push({k:'B',id:u.id+'b',u})});
const COURSES={m6:{name:'Math 6 Plus',sub:'Second half · Units 7–12'},m7:{name:'Math 7 Plus',sub:'Full year · Units 1–12'}};
const EXAM_DAY=new Date(2027,1,15),UNITS_DUE=new Date(2027,1,7);
const EXAMS=[{id:'e1',t:'Practice Exam 1',d:'36 questions · every unit · about 60 minutes'},{id:'e2',t:'Practice Exam 2',d:'36 new questions · every unit · about 60 minutes'}];
const TOTAL=SEQ.length+EXAMS.length;
const PASS={lesson:6,boss:8,testout:9};
const EVEREST=29032;

// ---------- state ----------
const KEY='math-summit-v1';
const blank=()=>({v:1,name:'',created:today(),updated:0,L:{},B:{},X:{},V:{},qa:0,qc:0,xp:0,days:{},bestCombo:0,sound:true});
let S=blank();
try{const raw=localStorage.getItem(KEY);if(raw)S=Object.assign(blank(),JSON.parse(raw))}catch(e){}
let sync='local',dbRef=null,writing=false,again=false,saveT=0;
function save(){S.updated=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}clearTimeout(saveT);saveT=setTimeout(pushDB,1200)}
async function pushDB(){if(!dbRef)return;if(writing){again=true;return}writing=true;try{await dbRef.set({json:JSON.stringify(S),updated:S.updated});sync='cloud'}catch(e){if(e&&e.code==='unavailable'){setTimeout(pushDB,2500+Math.random()*2000)}else sync='local'}writing=false;if(again){again=false;pushDB()}}
(async()=>{try{if(!window.claude||!claude.use)return;const db=await claude.use('db');const user=await claude.use('user');if(!db||!user)return;const id=await user.id();if(!id)return;dbRef=db.doc('data/users/'+id+'/progress');const snap=await dbRef.get();if(snap.exists){const d=snap.data();const r=JSON.parse(d.json||'{}');if((r.updated||0)>(S.updated||0)){S=Object.assign(blank(),r);try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(view.name!=='quiz')render()}else if((S.updated||0)>(r.updated||0))pushDB()}else if(S.updated)pushDB();sync='cloud'}catch(e){sync='local'}})();

// ---------- progress helpers ----------
const LS=id=>S.L[id]||{};
const isDone=it=>it.k==='V'?!!(S.V||{})[it.u.id]:it.k==='L'?!!LS(it.id).pass:!!(S.B[it.u.id]||{}).pass;
const seqIndex=id=>SEQ.findIndex(x=>x.id===id);
const unlocked=id=>{const i=seqIndex(id);return i<=0||isDone(SEQ[i-1])};
const unitStarted=u=>unlocked(u.vid?u.id+'v':u.L[0].id);
const EMBED=/github\.io$|^localhost$|^127\.|^$/.test(location.hostname);
const YT=id=>'https://www.youtube.com/watch?v='+id;
const vidBox=u=>EMBED?`<div class="vid"><iframe src="https://www.youtube-nocookie.com/embed/${u.vid}?rel=0" title="Unit ${u.n} overview video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>`:'';
const unitDone=u=>!!(S.B[u.id]||{}).pass;
const allUnits=()=>UNITS.every(unitDone);
const doneCount=()=>SEQ.filter(isDone).length+EXAMS.filter(e=>(S.X[e.id]||{}).pass).length;
const nextItem=()=>SEQ.find(it=>!isDone(it));
const mastery=()=>Math.round(LESSONS.reduce((a,l)=>a+(LS(l.id).best||0),0)/LESSONS.length*100);
const starsTotal=()=>LESSONS.reduce((a,l)=>a+(LS(l.id).stars||0),0);
function streak(){let n=0,d=new Date();if(!S.days[ds(d)])d.setDate(d.getDate()-1);while(S.days[ds(d)]){n++;d.setDate(d.getDate()-1)}return n}
function bestStreak(){const keys=Object.keys(S.days).sort();let b=0,c=0,prev=null;keys.forEach(k=>{const d=parseD(k);c=prev&&dayDiff(prev,d)===1?c+1:1;b=Math.max(b,c);prev=d});return b}
function pace(){const now=new Date();const left=SEQ.filter(it=>!isDone(it)).length;const daysLeft=Math.max(1,dayDiff(now,UNITS_DUE)+1);const start=parseD(S.created);const span=Math.max(1,dayDiff(start,UNITS_DUE)+1);const el=Math.min(span,Math.max(0,dayDiff(start,now)));const expected=Math.floor(SEQ.length*el/span);const done=SEQ.length-left;return {left,daysLeft,perDay:left/daysLeft,ahead:done-expected,examDays:dayDiff(now,EXAM_DAY)}}
const starSvg=on=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path class="${on?'st-on':'st-off'}" d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9z"/></svg>`;
const starRow=n=>`<span class="stars" aria-label="${n} of 3 stars">${[1,2,3].map(i=>starSvg(i<=n)).join('')}</span>`;
const pct=x=>Math.round(x*100)+'%';
const IC={
 lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
 check:'<svg viewBox="0 0 24 24" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/></svg>',
 peak:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M2 20 10 6l4 7 2-3 6 10z"/></svg>',
 flame:'<svg viewBox="0 0 24 24"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 3 3 5 1-2 0-6 0-9z" fill="#ff7a2e"/><path d="M12 13c.6 2 2.5 2.6 2.5 5a2.5 2.5 0 0 1-5 0c0-1.5 1-2 1.2-3.5.8.5 1.3 1.3 1.3 2.5z" fill="#ffc23d"/></svg>',
 bolt:'<svg viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 9-12h-7z" fill="var(--sun)"/></svg>',
 back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
 flag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5" fill="currentColor"/></svg>',
 clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
 play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>',
 shuffle:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>'};

// ---------- sound + confetti ----------
let AC=null;
function beep(kind){if(!S.sound)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const seq={ok:[[660,.08],[880,.12]],no:[[220,.18]],win:[[523,.1],[659,.1],[784,.1],[1047,.22]],tap:[[440,.04]]}[kind];let t=AC.currentTime;seq.forEach(([f,d])=>{const o=AC.createOscillator(),g=AC.createGain();o.type=kind==='no'?'triangle':'sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.18,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d+.02);t+=d*.9})}catch(e){}}
function confetti(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const c=$('#fx'),x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;const cols=['#f24e2e','#ffbf2e','#0d5d66','#56c7cc','#4fd69a'];const P=Array.from({length:140},()=>({x:innerWidth/2+(Math.random()-.5)*200,y:innerHeight*.35,vx:(Math.random()-.5)*14,vy:-Math.random()*14-4,r:Math.random()*6+4,c:cols[Math.floor(Math.random()*5)],a:Math.random()*6}));let f=0;const tick=()=>{x.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.vy+=.45;p.x+=p.vx;p.y+=p.vy;p.a+=.2;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);x.restore()});if(++f<110)requestAnimationFrame(tick);else x.clearRect(0,0,c.width,c.height)};tick()}
function toast(msg){const t=document.createElement('div');t.className='toast';t.textContent=msg;document.body.appendChild(t);setTimeout(()=>t.remove(),2600)}

// ---------- router ----------
let view={name:'home'};
function go(v){view=v;render();scrollTo({top:0,behavior:'instant'})}
function render(){chips();const f={home:Home,unit:UnitV,lesson:LessonV,quiz:QuizV,result:ResultV,report:ReportV}[view.name]||Home;$('#app').innerHTML=f();after()}
function chips(){$('#chips').innerHTML=`<span class="chip" title="Day streak">${IC.flame}${streak()}</span><span class="chip" title="Experience points">${IC.bolt}${fmtN(S.xp)} XP</span>`}
let afterFns=[];function after(){const fs=afterFns;afterFns=[];fs.forEach(f=>f())}

// ---------- mountain picture ----------
function Mountain(){const done=SEQ.length?doneCount()/TOTAL:0;
 const camps=UNITS.length;return `<svg viewBox="0 0 600 360" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Trail map: ${Math.round(done*100)} percent of the climb complete">
 <circle cx="470" cy="92" r="46" fill="var(--sun)" opacity=".85"/>
 <path d="M0 250 90 170 150 205 230 120 300 175 360 110 450 190 520 140 600 200V360H0z" fill="var(--m1)"/>
 <path d="M40 360 300 40 560 360z" fill="var(--m2)"/>
 <path d="M300 40 560 360H420L300 120z" fill="var(--m3)" opacity=".55"/>
 <path d="M300 40 340 90 322 84 306 98 292 84 272 92 262 86z" fill="var(--snow)"/>
 <path d="M0 330 120 300 260 330 420 296 600 326V360H0z" fill="var(--m3)"/>
 <path id="trail" d="M120 352C200 340 170 318 250 306S400 290 330 264 200 238 270 214 400 186 335 160 250 140 300 118 345 96 300 70" fill="none" stroke="var(--snow)" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round" opacity=".9"/>
 <g id="camps"></g>
 <g transform="translate(300 40)"><path d="M0 0V-30" stroke="var(--ink)" stroke-width="2.5"/><path d="M0-30h20l-5 6 5 6H0z" fill="var(--co)"/></g>
 </svg>`}
function placeCamps(){const p=document.getElementById('trail'),g=document.getElementById('camps');if(!p||!g||!p.getTotalLength)return;const L=p.getTotalLength(),n=UNITS.length;let h='';const nx=nextItem();
 UNITS.forEach((u,i)=>{const pt=p.getPointAtLength(L*(i+1)/(n+1));const d=unitDone(u),cur=nx&&nx.u===u;h+=`<circle cx="${pt.x}" cy="${pt.y}" r="${cur?10:8}" class="${cur?'cur-camp':''}" fill="${d?'var(--co)':cur?'var(--snow)':'var(--m1)'}" stroke="${cur?'var(--co)':'var(--snow)'}" stroke-width="${cur?4:2}"><title>Unit ${u.n}: ${u.t}</title></circle>`});
 const frac=doneCount()/TOTAL;const pt=p.getPointAtLength(L*Math.max(0.02,Math.min(1,frac)));h+=`<g transform="translate(${pt.x} ${pt.y-6})"><circle r="13" fill="var(--co)" stroke="var(--snow)" stroke-width="3"/><path d="M-4 5 0-6 4 5M-2 1h4" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;g.innerHTML=h}

// ---------- home ----------
function Home(){
 if(!S.name)afterFns.push(()=>Onboard());
 const done=doneCount(),frac=done/TOTAL,alt=Math.round(frac*EVEREST/10)*10,p=pace(),nx=nextItem(),m=mastery(),acc=S.qa?Math.round(S.qc/S.qa*100):0;
 afterFns.push(placeCamps);
 const paceMsg=!nx?`Every unit is complete. Head for the summit: take the practice exams before Feb 15.`:p.ahead>=0?`You’re on track${p.ahead>0?` — ${p.ahead} step${p.ahead>1?'s':''} ahead`:''}. About ${Math.max(1,Math.ceil(p.perDay*10)/10)} steps a day finishes every unit by Feb 7, leaving a week for practice exams.`:`You’re ${-p.ahead} step${p.ahead<-1?'s':''} behind the plan. Aim for about ${Math.ceil(p.perDay*10)/10} steps a day to finish every unit by Feb 7.`;
 return `<section class="card hero"><div class="hero-tx">
  <h1>${S.name?`Keep climbing, ${esc(S.name)}`:'Welcome, climber'}</h1>
  <div class="alt">${fmtN(alt)}<small>ft of ${fmtN(EVEREST)}</small></div>
  <div class="pace">${IC.clock}<span>${p.examDays>0?`<b>${p.examDays} days</b> until the Feb 15 exam. `:''}${paceMsg}</span></div>
  <div class="acts">${nx?`<button class="btn" data-act="open" data-id="${nx.id}">${nx.k==='V'?'Watch: Unit '+nx.u.n+' overview video':nx.k==='L'?(LS(nx.id).tries?'Continue':'Start')+': '+esc(nx.l.t):'Boss Climb: Unit '+nx.u.n}</button>`:`<button class="btn" data-act="exam" data-id="${(S.X.e1||{}).tries?'e2':'e1'}">Take a practice exam</button>`}<button class="btn sec" data-act="review" ${LESSONS.some(l=>LS(l.id).pass)?'':'disabled'}>${IC.shuffle.replace('<svg','<svg width="18" height="18"')}Review mix</button></div>
 </div><div class="mtn">${Mountain()}</div></section>
 <div class="stats">
  <div class="card stat wide"><div class="row"><span>Trail completed</span><b>${Math.round(frac*100)}%</b></div><div class="bar co"><i style="width:${frac*100}%"></i></div><span>${done} of ${TOTAL} steps: ${UNITS.length} unit videos, ${LESSONS.length} lessons, ${UNITS.length} boss climbs, 2 practice exams</span></div>
  <div class="card stat wide"><div class="row"><span>Mastery</span><b>${m}%</b></div><div class="bar"><i style="width:${m}%"></i></div><span>Average best quiz score across all lessons</span></div>
  <div class="card stat"><b>${fmtN(S.qa)}</b><span>Questions answered</span></div>
  <div class="card stat"><b>${acc}%</b><span>Accuracy</span></div>
  <div class="card stat"><b>${starsTotal()}<small class="mut" style="font-size:16px">/${LESSONS.length*3}</small></b><span>Stars earned</span></div>
  <div class="card stat"><b>${streak()}</b><span>Day streak (best ${bestStreak()})</span></div>
  <div class="card stat"><b>${LESSONS.filter(l=>LS(l.id).pass).length}</b><span>Lessons passed</span></div>
  <div class="card stat"><b>${UNITS.filter(unitDone).length}/${UNITS.length}</b><span>Units conquered</span></div>
 </div>
 ${Mission()}
 ${Object.keys(COURSES).map(c=>`<div class="course-h"><h3>${COURSES[c].name}</h3><span class="tag">${COURSES[c].sub}</span></div><div class="units">${UNITS.filter(u=>u.c===c).map(UnitCard).join('')}</div>`).join('')}
 <div class="sec-h"><h2>The summit</h2><span class="mut">Unlocks when every unit’s boss climb is complete</span></div>
 <div class="summit">${EXAMS.map(ExamCard).join('')}</div>
 ${Highlights()}
 <div class="sec-h"><h2>Badges</h2><button class="btn sec sm" data-act="report">Full progress report</button></div>
 <div class="badges">${BADGES.map(b=>{const on=b.ok();return `<div class="card bd ${on?'':'off'}">${medal(b.g,on)}<b>${b.t}</b><small>${b.d}</small></div>`}).join('')}</div>`}
function Mission(){const items=SEQ.filter(it=>!isDone(it)).slice(0,3);if(!items.length)return '';
 return `<div class="sec-h"><h2>Today’s mission</h2><span class="mut">Each lesson takes about 20–30 minutes</span></div><div class="mission">${items.map((it,i)=>{const open=unlocked(it.id);return `<button class="mi ${it.k==='B'?'boss':''}" data-act="open" data-id="${it.id}" ${open?'':'disabled style="opacity:.55"'}><span class="ico">${open?(it.k==='B'?IC.peak:it.k==='V'?IC.play:IC.book):IC.lock}</span><span><b>${it.k==='B'?'Boss Climb: '+esc(it.u.t):it.k==='V'?'Watch: '+esc(it.u.t)+' overview':esc(it.l.t)}</b><small>Unit ${it.u.n} · ${it.k==='B'?'10 questions · pass with 8':it.k==='V'?'about 5-minute video':'lesson, try one, 8-question quiz'}</small></span></button>`}).join('')}</div>`}
function UnitCard(u){const open=unitStarted(u),d=unitDone(u),nx=nextItem(),cur=nx&&nx.u===u;const passed=u.L.filter(l=>LS(l.id).pass).length;const st=u.L.reduce((a,l)=>a+(LS(l.id).stars||0),0);
 return `<button class="uc ${open?'':'locked'} ${d?'done':''} ${cur?'cur':''}" data-act="unit" data-id="${u.id}" ${open?'':'aria-disabled="true"'}>${d?`<span class="badge-ok">${IC.check.replace('fill="none"','fill="none" stroke="#fff"')}</span>`:open?'':`<span class="badge-lock">${IC.lock}</span>`}
 <span class="n">${COURSES[u.c].name} · Unit ${u.n}</span><h4>${esc(u.t)}</h4><div class="bar"><i style="width:${(passed+(d?1:0))/(u.L.length+1)*100}%"></i></div>
 <span class="ft"><span>${passed}/${u.L.length} lessons${d?' · boss ✓':''}</span><span class="stars">${starSvg(st>0)}<span style="margin-left:4px">${st}/${u.L.length*3}</span></span></span></button>`}
function ExamCard(e){const open=allUnits(),x=S.X[e.id]||{};return `<div class="card exm ${open?'':'locked'}" style="${open?'':'opacity:.6'}"><h3>${IC.flag.replace('<svg','<svg width="22" height="22" style="vertical-align:-3px;color:var(--co)"')} ${e.t}</h3><p class="mut" style="margin:0">${e.d}. Pass with 80% or higher.</p>${x.tries?`<p style="margin:0;font-weight:800">Best: ${pct(x.best)} · ${x.tries} attempt${x.tries>1?'s':''}</p>`:''}<div><button class="btn ${open?'':'sec'}" data-act="exam" data-id="${e.id}" ${open?'':'disabled'}>${open?(x.tries?'Retake':'Start')+' exam':IC.lock.replace('<svg','<svg width="18" height="18"')+' Locked'}</button></div></div>`}
function Highlights(){const tried=LESSONS.filter(l=>LS(l.id).tries);const best=tried.filter(l=>LS(l.id).stars===3).slice(-6).reverse();const weak=tried.filter(l=>(LS(l.id).best||0)<.88).sort((a,b)=>(LS(a.id).best||0)-(LS(b.id).best||0)).slice(0,6);
 const row=(l,sc)=>`<button class="li" data-act="lessonhome" data-id="${l.id}"><span class="t">${esc(l.t)}<small>Unit ${l.u.n} · ${esc(l.u.t)}</small></span><span class="sc">${sc}</span></button>`;
 return `<div class="sec-h"><h2>Highlights</h2></div><div class="two"><div class="card list"><h3 style="padding:10px 12px 4px;font-size:18px">Lessons you crushed</h3>${best.length?best.map(l=>row(l,starRow(3))).join(''):'<div class="empty">Score 8 out of 8 on a lesson quiz to earn 3 stars and show up here.</div>'}</div>
 <div class="card list"><h3 style="padding:10px 12px 4px;font-size:18px">Worth another look</h3>${weak.length?weak.map(l=>row(l,pct(LS(l.id).best||0))).join(''):'<div class="empty">No weak spots yet. Lessons scoring under 7 out of 8 will appear here for extra practice.</div>'}</div></div>`}

// ---------- badges ----------
const BADGES=[
 {t:'First Step',d:'Pass your first lesson',g:'boot',ok:()=>LESSONS.some(l=>LS(l.id).pass)},
 {t:'Perfect Climb',d:'Score 8/8 on a lesson quiz',g:'star',ok:()=>LESSONS.some(l=>LS(l.id).stars===3)},
 {t:'Hot Streak',d:'10 right answers in a row',g:'flame',ok:()=>S.bestCombo>=10},
 {t:'Boss Breaker',d:'Pass your first boss climb',g:'peak',ok:()=>UNITS.some(unitDone)},
 {t:'Century',d:'Answer 100 questions',g:'100',ok:()=>S.qa>=100},
 {t:'Week Warrior',d:'Practice 7 days in a row',g:'cal',ok:()=>bestStreak()>=7},
 {t:'Halfway Ridge',d:'Complete half the trail',g:'half',ok:()=>doneCount()>=TOTAL/2},
 {t:'Math 6+ Done',d:'Finish Units 7–12 of Math 6 Plus',g:'6',ok:()=>UNITS.filter(u=>u.c==='m6').every(unitDone)},
 {t:'Star Collector',d:'Earn 100 stars',g:'stars',ok:()=>starsTotal()>=100},
 {t:'500 Club',d:'Answer 500 questions',g:'500',ok:()=>S.qa>=500},
 {t:'Summit Ready',d:'Finish every unit',g:'flag',ok:allUnits},
 {t:'Exam Ace',d:'Score 90%+ on a practice exam',g:'A',ok:()=>EXAMS.some(e=>(S.X[e.id]||{}).best>=.9)}];
function medal(g,on){const fill=on?'var(--co)':'var(--line)',inner={boot:'<path d="M24 18h8v12l8 4v4H22z" fill="#fff"/>',star:'<path d="M32 18l4 8 9 1-6.5 6 1.6 9-8.1-4.4L23.9 42l1.6-9L19 27l9-1z" fill="#fff"/>',flame:'<path d="M32 16c1 6 8 9 8 16a8 8 0 0 1-16 0c0-5 3-6 3-10 3 1 5 4 5 7 1-3 0-9 0-13z" fill="#fff"/>',peak:'<path d="M18 42 29 22l5 9 3-4 9 15z" fill="#fff"/>',cal:'<rect x="20" y="20" width="24" height="22" rx="3" fill="#fff"/><path d="M20 27h24" stroke="'+fill+'" stroke-width="2"/>',half:'<circle cx="32" cy="32" r="11" fill="none" stroke="#fff" stroke-width="3"/><path d="M32 21a11 11 0 0 1 0 22z" fill="#fff"/>',stars:'<path d="M26 22l2 4 4.5.5-3.3 3 .8 4.5-4-2.2-4 2.2.8-4.5-3.3-3 4.5-.5zM38 30l2 4 4.5.5-3.3 3 .8 4.5-4-2.2-4 2.2.8-4.5-3.3-3 4.5-.5z" fill="#fff"/>',flag:'<path d="M24 44V20M24 20h16l-4 5 4 5H24" stroke="#fff" stroke-width="3" fill="#fff" stroke-linejoin="round"/>'}[g];
 const txt=inner?'':`<text x="32" y="38" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="${g.length>2?14:18}" fill="#fff">${g}</text>`;
 return `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 4 56 18v28L32 60 8 46V18z" fill="${fill}"/><path d="M32 10 51 21v22L32 54 13 43V21z" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="2"/>${inner||txt}</svg>`}

// ---------- unit view ----------
function UnitV(){const u=UNITS.find(x=>x.id===view.id);const passed=u.L.filter(l=>LS(l.id).pass).length,b=S.B[u.id]||{},tot=u.L.length+1,frac=(passed+(b.pass?1:0))/tot;const canTest=unitStarted(u)&&!b.pass;
 return `<button class="back" data-act="home">${IC.back}All units</button>
 <section class="card uhead"><div><span style="font-weight:800;opacity:.85">${COURSES[u.c].name} · Unit ${u.n}</span><h1>${esc(u.t)}</h1><p>${esc(u.blurb)}</p></div>
 <svg class="ring" viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="10"/><circle cx="50" cy="50" r="42" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-dasharray="${frac*264} 264" transform="rotate(-90 50 50)"/><text x="50" y="57" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-weight="700" font-size="22" fill="#fff">${Math.round(frac*100)}%</text></svg></section>
 <ol class="path">${u.vid?(()=>{const w=!!(S.V||{})[u.id],op=unlocked(u.id+'v');return `<li class="step ${w?'done':op?'open':'locked'}"><span class="dot">${w?IC.check.replace('fill="none"','fill="none" stroke="#fff"'):IC.play}</span><div class="card sbox"><div class="tt"><h3>Start here: Unit ${u.n} overview video</h3><p>${w?'Watched ✓ — rewatch anytime':'About 5 minutes, from WCPSS. Watch it, then tap “I watched it” to unlock Lesson 1.'}</p></div>${(!w||view.showVid)&&op?vidBox(u):''}<div class="acts">${EMBED?(w&&!view.showVid?`<button class="btn sm sec" data-act="showvid">Rewatch</button>`:''):`<a class="btn sm ${w?'sec':''}" href="${YT(u.vid)}" target="_blank" rel="noopener">${IC.play.replace('<svg','<svg width="16" height="16"')} Watch on YouTube</a>`}${!w&&op?`<button class="btn sm te" data-act="watched" data-id="${u.id}">I watched it</button>`:''}</div></div></li>`})():''}${u.L.map((l,i)=>{const s=LS(l.id),op=unlocked(l.id),d=!!s.pass;return `<li class="step ${d?'done':op?'open':'locked'}"><span class="dot">${d?IC.check.replace('fill="none"','fill="none" stroke="#fff"'):op?i+1:IC.lock}</span>
  <div class="card sbox"><div class="tt"><h3>${i+1}. ${esc(l.t)}</h3><p>${d?`Best ${Math.round((s.best||0)*8)}/8 · ${s.tries} attempt${s.tries>1?'s':''}`:op?(s.tries?`Best so far ${Math.round((s.best||0)*8)}/8 — need 6 to pass`:'About 25 minutes · lesson + 8 questions'):'Pass the step before to unlock'}${s.pq?` · ${s.pq} extra practice`:''}</p></div>
  ${d?starRow(s.stars||0):''}<div class="acts">${op?`<button class="btn sm ${d?'sec':''}" data-act="lesson" data-id="${l.id}">${d?'Review':s.tries?'Try again':'Start'}</button>${s.tries?`<button class="btn sm sec" data-act="quiz" data-id="${l.id}">Quiz</button>`:''}${d?`<button class="btn sm te" data-act="practice" data-id="${l.id}">+5 practice</button>`:''}`:''}</div></div></li>`}).join('')}
 <li class="step boss ${b.pass?'done':unlocked(u.id+'b')?'open':'locked'}"><span class="dot">${b.pass?IC.check.replace('fill="none"','fill="none" stroke="#fff"'):IC.peak}</span><div class="card sbox"><div class="tt"><h3>Boss Climb</h3><p>${b.pass?`Conquered with ${Math.round(b.best*10)}/10${b.out?' (tested out)':''}`:'10 mixed questions from the whole unit. Get 8 right to reach camp and unlock the next unit.'}</p></div>
 <div class="acts">${unlocked(u.id+'b')?`<button class="btn sm ${b.pass?'sec':''}" data-act="boss" data-id="${u.id}">${b.pass?'Climb again':'Start boss climb'}</button>`:''}</div></div></li></ol>
 ${canTest&&!unlocked(u.id+'b')?`<div class="card" style="padding:18px;margin-top:8px;display:flex;gap:14px;align-items:center;flex-wrap:wrap"><div style="flex:1 1 260px"><b>Already know this unit?</b><p class="mut" style="margin:4px 0 0;font-weight:600">Take the boss climb as a test-out. Score 9 or 10 out of 10 and every lesson in this unit is marked complete.</p></div><button class="btn sec sm" data-act="testout" data-id="${u.id}">Try to test out</button></div>`:''}`}

// ---------- lesson view ----------
function WarmV(l){if(!view.wu)view.wu={q:P(l.g)(),sel:null,done:false,hint:false};const w=view.wu,q=w.q;let ans='';
 if(q.t==='mc')ans=`<div class="opts">${q.ch.map((c,k)=>{let cls='';if(w.done){if(c===q.a)cls='right';else if(c===w.sel)cls='wrong'}else if(c===w.sel)cls='sel';return `<button class="opt ${cls}" data-act="wpick" data-k="${k}" ${w.done?'disabled':''}><span class="k">${'ABCD'[k]}</span><span>${c}</span></button>`}).join('')}</div>`;
 else ans=`<div class="numin">${q.pre?`<span>${q.pre}</span>`:''}<input id="wi" type="text" autocomplete="off" aria-label="Your answer" value="${esc(w.sel??'')}" class="${w.done?(w.ok?'right':'wrong'):''}" ${w.done?'disabled':''}>${q.post?`<span>${q.post}</span>`:''}</div>`;
 const fb=w.done?`<div class="fb ${w.ok?'ok':'no'}"><h4>${w.ok?'You’ve got it!':'Let’s look at how it works'}</h4>${w.ok?'':`<p style="margin:0 0 6px"><b>Answer: ${q.t==='mc'?q.a:(q.pre||'')+q.show+(q.post||'')}</b></p>`}<p style="margin:0">${q.ex}</p></div>`:w.hint?`<div class="fb" style="background:var(--te-soft)"><h4 style="color:var(--te)">Worked solution</h4><p style="margin:0">${q.ex}</p><p class="mut" style="margin:8px 0 0;font-weight:700">Now enter the answer yourself.</p></div>`:'';
 return `<section class="card lcard"><p class="mut" style="margin:0 0 6px;font-weight:800">${esc(l.t)} · Try one together</p><h2>Your turn</h2><p class="mut" style="font-weight:600;margin-top:-6px">This one doesn’t count. Stuck? Tap “Show me how.”</p><div class="qq">${q.q}</div>${q.fig?`<div class="figw">${q.fig}</div>`:''}${ans}${fb}
 <div class="qfoot"><span>${!w.done&&!w.hint?'<button class="btn sm sec" data-act="whint">Show me how</button>':''}${w.done?'<button class="btn sm sec" data-act="wnew">Try another</button>':''}</span>${w.done?'':'<button class="btn" data-act="wcheck">Check</button>'}</div></section>`}
function LessonV(){const l=LESSONS.find(x=>x.id===view.id),n=l.cards.length,i=Math.min(view.card||0,n),warm=i===n,c=l.cards[Math.min(i,n-1)],last=warm;
 if(warm)return `<div class="lesson"><button class="back" data-act="unit" data-id="${l.u.id}">${IC.back}Unit ${l.u.n}: ${esc(l.u.t)}</button><div class="pips">${l.cards.map(()=>'<i class="on"></i>').join('')}<i class="on"></i><i></i></div>${WarmV(l)}<div class="lnav"><button class="btn sec" data-act="card" data-d="-1">Back to the lesson</button><button class="btn" data-act="quiz" data-id="${l.id}">Start the quiz (8 questions)</button></div></div>`;
 return `<div class="lesson"><button class="back" data-act="unit" data-id="${l.u.id}">${IC.back}Unit ${l.u.n}: ${esc(l.u.t)}</button>
 <div class="pips">${l.cards.map((_,k)=>`<i class="${k<=i?'on':''}"></i>`).join('')}<i></i><i></i></div>
 <section class="card lcard"><p class="mut" style="margin:0 0 6px;font-weight:800">${esc(l.t)} · ${i+1} of ${l.cards.length}${l.u.vid?` · <a href="${YT(l.u.vid)}" target="_blank" rel="noopener" style="color:var(--te)">unit video ↗</a>`:''}</p><h2>${c[0]}</h2><div class="figw">${c[1]}</div></section>
 <div class="lnav"><button class="btn sec" data-act="card" data-d="-1" ${i?'':'disabled'}>Back</button>${i===n-1?`<button class="btn" data-act="card" data-d="1">Try one together</button>`:`<button class="btn" data-act="card" data-d="1">Next</button>`}</div>
 ${!last&&LS(l.id).tries?`<p style="text-align:right"><button class="back" data-act="quiz" data-id="${l.id}">Skip to quiz →</button></p>`:''}</div>`}

// ---------- quiz engine ----------
let Q=null,timerT=0;
function build(gens,n){const out=[];let pool=[];let guard=0;while(out.length<n&&guard++<200){if(!pool.length)pool=SH(gens);const q=pool.pop()();if(out.some(o=>o.q===q.q))continue;out.push(q)}return out}
function startQuiz(mode,ref){let items=[],title='',meta={};
 if(mode==='lesson'||mode==='practice'){const l=LESSONS.find(x=>x.id===ref);items=build(l.g,mode==='lesson'?8:5);title=(mode==='practice'?'Practice: ':'Quiz: ')+l.t;meta={lid:l.id,uid:l.u.id}}
 else if(mode==='boss'||mode==='testout'){const u=UNITS.find(x=>x.id===ref);const ls=SH(u.L);for(let k=0;k<10;k++){const l=ls[k%ls.length];items.push(...build(l.g,1))}items=SH(items);title=(mode==='testout'?'Test-out: ':'Boss Climb: ')+u.t;meta={uid:u.id}}
 else if(mode==='exam'){UNITS.forEach(u=>{const ls=SH(u.L).slice(0,2);ls.forEach(l=>{const q=build(l.g,1)[0];q.uid=u.id;items.push(q)})});title=EXAMS.find(e=>e.id===ref).t;meta={eid:ref}}
 else if(mode==='review'){const pool=LESSONS.filter(l=>LS(l.id).pass);const w=pool.map(l=>1.25-(LS(l.id).best||0));for(let k=0;k<8;k++){let r=Math.random()*w.reduce((a,b)=>a+b,0),j=0;while(r>w[j]){r-=w[j];j++}const l=pool[Math.min(j,pool.length-1)];const q=build(l.g,1)[0];q.from=l.t;items.push(q)}title='Review mix'}
 Q={mode,title,items,i:0,ans:Array(items.length).fill(null),ok:Array(items.length).fill(null),checked:false,combo:0,start:Date.now(),...meta};go({name:'quiz'})}
function QuizV(){const q=Q.items[Q.i],n=Q.items.length,ex=Q.mode==='exam',boss=Q.mode==='boss'||Q.mode==='testout';const right=Q.ok.filter(x=>x===true).length;
 const sel=Q.ans[Q.i];const chk=!ex&&Q.ok[Q.i]!==null;
 let ans='';if(q.t==='mc'){ans=`<div class="opts">${q.ch.map((c,k)=>{let cls='';if(chk){if(c===q.a)cls='right';else if(c===sel)cls='wrong'}else if(c===sel)cls='sel';return `<button class="opt ${cls}" data-act="pick" data-k="${k}" ${chk?'disabled':''}><span class="k">${'ABCD'[k]}</span><span>${c}</span></button>`}).join('')}</div>`}
 else{ans=`<div class="numin">${q.pre?`<span>${q.pre}</span>`:''}<input id="ai" type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer" value="${esc(sel??'')}" class="${chk?(Q.ok[Q.i]?'right':'wrong'):''}" ${chk?'disabled':''}>${q.post?`<span>${q.post}</span>`:''}</div>${chk?'':`<div class="keys"><button data-act="key" data-v="−" aria-label="minus">−</button><button data-act="key" data-v="/" aria-label="fraction bar">/</button><button data-act="key" data-v="." aria-label="decimal point">.</button><button data-act="key" data-v="⌫" aria-label="delete">⌫</button></div><div class="tip">Type a number. Fractions like 3/4 and negatives like −5 are fine.</div>`}`}
 const fb=chk?`<div class="fb ${Q.ok[Q.i]?'ok':'no'}"><h4>${Q.ok[Q.i]?P(['Nice!','Correct!','You got it!','Great climbing!','Exactly right!']):'Not quite'}</h4>${Q.ok[Q.i]?'':`<p style="margin:0 0 6px"><b>Answer: ${q.t==='mc'?q.a:(q.pre||'')+q.show+(q.post||'')}</b></p>`}<p style="margin:0">${q.ex}</p></div>`:'';
 const top=ex?`<span class="qmeta">${IC.clock.replace('<svg','<svg width="18" height="18"')}<span id="tm">0:00</span></span>`:`<span class="qmeta">${Q.combo>=2?`<span class="combo">${IC.flame.replace('<svg','<svg width="18" height="18"')} ${Q.combo} in a row</span>`:''}<span>${right}/${n}</span></span>`;
 if(ex)afterFns.push(tickTimer);
 afterFns.push(()=>{const i=$('#ai');if(i&&!i.disabled)i.focus({preventScroll:true})});
 return `<div class="qz"><div class="qtop"><button class="ib" data-act="quit" aria-label="Leave quiz">✕</button><div class="bar co"><i style="width:${(Q.i+(chk?1:0))/n*100}%"></i></div>${top}</div>
 ${boss?`<div class="hp">${IC.peak.replace('<svg','<svg width="22" height="22" style="color:var(--te)"')}<span>Summit gate</span><div class="bar"><i style="width:${(1-right/(Q.mode==='testout'?PASS.testout:PASS.boss))*100}%"></i></div><span>${Math.max(0,(Q.mode==='testout'?PASS.testout:PASS.boss)-right)} to go</span></div>`:''}
 <section class="card qcard"><div class="qn">${esc(Q.title)} · Question ${Q.i+1} of ${n}${q.from?' · from '+esc(q.from):''}</div><div class="qq">${q.q}</div>${q.fig?`<div class="figw">${q.fig}</div>`:''}${ans}${fb}
 <div class="qfoot"><span>${ex?'':'<span class="mut enter-tip" style="font-weight:700;font-size:14px">Press Enter to '+(chk?'continue':'check')+'</span>'}</span><span class="acts">${ex?`${Q.i?'<button class="btn sec" data-act="prev">Back</button>':''}${Q.i<n-1?'<button class="btn" data-act="next">Next</button>':'<button class="btn" data-act="submit">Finish exam</button>'}`:chk?`<button class="btn" data-act="next">${Q.i<n-1?'Next question':'See results'}</button>`:`<button class="btn" data-act="check" ${sel==null||sel===''?'disabled':''}>Check</button>`}</span></div>
 ${ex?`<div class="qgrid">${Q.items.map((_,k)=>`<button class="${Q.ans[k]!=null&&Q.ans[k]!==''?'a':''} ${k===Q.i?'c':''}" data-act="jump" data-k="${k}" aria-label="Question ${k+1}">${k+1}</button>`).join('')}</div>`:''}</section></div>`}
function tickTimer(){clearInterval(timerT);timerT=setInterval(()=>{const el=$('#tm');if(!el||!Q){clearInterval(timerT);return}const s=Math.floor((Date.now()-Q.start)/1000);el.textContent=`${Math.floor(s/60)}:${pad(s%60)}`},1000)}
function logAnswer(ok){S.qa++;if(ok){S.qc++;S.xp+=10}const t=today();S.days[t]=(S.days[t]||0)+1}
function doCheck(){const q=Q.items[Q.i];const inp=$('#ai');if(inp)Q.ans[Q.i]=inp.value;const v=Q.ans[Q.i];if(v==null||v==='')return;const ok=checkAns(q,v);Q.ok[Q.i]=ok;logAnswer(ok);if(ok){Q.combo++;S.bestCombo=Math.max(S.bestCombo,Q.combo);beep('ok')}else{Q.combo=0;beep('no')}save();render()}
function finish(){clearInterval(timerT);const n=Q.items.length;let right;
 if(Q.mode==='exam'){Q.ok=Q.items.map((q,k)=>{const v=Q.ans[k];return v!=null&&v!==''&&checkAns(q,v)});Q.ok.forEach(ok=>logAnswer(ok))}
 right=Q.ok.filter(Boolean).length;const sc=right/n;const R0={mode:Q.mode,right,n,sc,title:Q.title,xp:right*10,newPass:false,stars:0,items:Q.items,ans:Q.ans,ok:Q.ok,ref:Q.lid||Q.uid||Q.eid,mins:Math.round((Date.now()-Q.start)/60000)};
 if(Q.mode==='lesson'){const s=S.L[Q.lid]=S.L[Q.lid]||{};const was=!!s.pass;s.tries=(s.tries||0)+1;s.last=today();const st=right>=8?3:right>=7?2:right>=PASS.lesson?1:0;s.best=Math.max(s.best||0,sc);s.stars=Math.max(s.stars||0,st);if(right>=PASS.lesson){s.pass=true;if(!was){S.xp+=50;R0.xp+=50;R0.newPass=true}}R0.stars=st}
 else if(Q.mode==='practice'){const s=S.L[Q.lid]=S.L[Q.lid]||{};s.pq=(s.pq||0)+n;s.pc=(s.pc||0)+right}
 else if(Q.mode==='boss'||Q.mode==='testout'){const b=S.B[Q.uid]=S.B[Q.uid]||{};b.tries=(b.tries||0)+1;b.best=Math.max(b.best||0,sc);const need=Q.mode==='testout'?PASS.testout:PASS.boss;if(right>=need&&!b.pass){b.pass=true;S.xp+=100;R0.xp+=100;R0.newPass=true;if(Q.mode==='testout'){b.out=true;UNITS.find(u=>u.id===Q.uid).L.forEach(l=>{const s=S.L[l.id]=S.L[l.id]||{};if(!s.pass){s.pass=true;s.best=Math.max(s.best||0,sc);s.stars=Math.max(s.stars||0,2);s.tries=s.tries||0;s.out=true}})}}}
 else if(Q.mode==='exam'){const x=S.X[Q.eid]=S.X[Q.eid]||{};x.tries=(x.tries||0)+1;x.best=Math.max(x.best||0,sc);if(sc>=.8&&!x.pass){x.pass=true;S.xp+=200;R0.xp+=200;R0.newPass=true}const by={};Q.items.forEach((q,k)=>{by[q.uid]=by[q.uid]||[0,0];by[q.uid][1]++;if(Q.ok[k])by[q.uid][0]++});R0.by=by;x.hist=(x.hist||[]).concat([{s:sc,d:today(),m:R0.mins}]).slice(-10)}
 save();const passed=Q.mode==='lesson'?right>=PASS.lesson:Q.mode==='boss'?right>=PASS.boss:Q.mode==='testout'?right>=PASS.testout:Q.mode==='exam'?sc>=.8:sc>=.75;R0.passed=passed;
 if(passed){beep('win');setTimeout(confetti,150)}Q=null;go({name:'result',r:R0})}
function ResultV(){const r=view.r;const n=r.n;let head='',sub='',acts='';
 const nx=nextItem();const nxBtn=nx&&unlocked(nx.id)?`<button class="btn" data-act="open" data-id="${nx.id}">Next: ${nx.k==='L'?esc(nx.l.t):'Boss Climb, Unit '+nx.u.n}</button>`:'';
 if(r.mode==='lesson'){head=r.passed?(r.stars===3?'Perfect climb!':'Lesson passed!'):'Almost there';sub=r.passed?(r.newPass?'The next step on the trail is unlocked.':'Your best score is saved.'):`You need 6 of 8 to pass. Read the lesson cards again, then retry — every attempt has new questions.`;
  acts=`${r.passed?nxBtn:`<button class="btn" data-act="lesson" data-id="${r.ref}">Review the lesson</button><button class="btn sec" data-act="quiz" data-id="${r.ref}">Retry quiz</button>`}${r.passed?`<button class="btn te" data-act="practice" data-id="${r.ref}">5 more practice questions</button>`:''}<button class="btn sec" data-act="unit" data-id="${r.ref.replace(/l\d+$/,'')}">Back to unit</button>`}
 else if(r.mode==='practice'){head=r.right===n?'Flawless practice!':'Practice complete';sub='Extra practice builds XP and keeps skills sharp.';acts=`<button class="btn te" data-act="practice" data-id="${r.ref}">5 more</button><button class="btn sec" data-act="unit" data-id="${r.ref.replace(/l\d+$/,'')}">Back to unit</button>${nxBtn}`}
 else if(r.mode==='boss'||r.mode==='testout'){head=r.passed?(r.mode==='testout'?'Tested out!':'Camp reached!'):'The summit gate held';sub=r.passed?'The next unit is unlocked.':`You need ${r.mode==='testout'?9:8} of 10. ${r.mode==='testout'?'No problem — work through the lessons instead.':'Practice the lessons that tripped you up, then try again.'}`;acts=`${r.passed?nxBtn:`<button class="btn" data-act="${r.mode==='testout'?'testout':'boss'}" data-id="${r.ref}">Try again</button>`}<button class="btn sec" data-act="unit" data-id="${r.ref}">Back to unit</button>`}
 else if(r.mode==='exam'){head=r.passed?'Summit reached!':'Good scouting run';sub=r.passed?'That’s exam-ready work. Keep it sharp with review mixes until Feb 15.':'80% is the goal. Use the unit breakdown below to see where to review.';acts=`<button class="btn" data-act="home">Back to the trail</button><button class="btn sec" data-act="exam" data-id="${r.ref}">Retake with new questions</button>`}
 else{head='Review complete';sub='Mixed review helps it stick.';acts=`<button class="btn" data-act="review">Another review mix</button><button class="btn sec" data-act="home">Home</button>`}
 const by=r.by?`<div class="card" style="padding:20px;margin-top:14px;text-align:left"><h3 style="font-size:20px;margin-bottom:8px">Score by unit</h3>${UNITS.map(u=>{const v=r.by[u.id]||[0,0];const f=v[1]?v[0]/v[1]:0;return `<div class="ub"><span>${COURSES[u.c].name.replace('Math ','M')} U${u.n}: ${esc(u.t)}</span><div class="bar ${f<1?'co':''}"><i style="width:${f*100}%"></i></div><span>${v[0]}/${v[1]}${f<.5?' ⚑':''}</span></div>`}).join('')}<p class="mut" style="font-weight:600">⚑ = review this unit. Open it from the home screen and use “+5 practice” on its lessons.</p></div>`:'';
 const missed=r.items.map((q,k)=>({q,k})).filter(o=>!r.ok[o.k]);
 const rev=(r.mode==='exam'||r.mode==='boss'||r.mode==='testout'||r.mode==='lesson')&&missed.length?`<div class="sec-h"><h2>Questions to learn from</h2></div>${missed.map(({q,k})=>`<div class="card rv"><div class="qq">${q.q}</div>${q.fig?`<div class="figw">${q.fig}</div>`:''}<p style="margin:8px 0 0"><span class="mut" style="font-weight:700">Your answer:</span> <b>${r.ans[k]==null||r.ans[k]===''?'(blank)':(q.t==='mc'?r.ans[k]:esc(r.ans[k]))}</b> &nbsp; <span class="mut" style="font-weight:700">Correct:</span> <b>${q.t==='mc'?q.a:(q.pre||'')+q.show+(q.post||'')}</b></p><div class="fb no" style="margin-top:10px"><p style="margin:0">${q.ex}</p></div></div>`).join('')}`:'';
 return `<div class="res"><section class="card"><p class="mut" style="margin:0;font-weight:800">${esc(r.title)}</p><h1 style="font-size:clamp(30px,5vw,44px);margin:8px 0">${head}</h1><div class="big pop">${r.right}/${n}</div>${r.mode==='lesson'?`<div class="pop" style="margin-top:8px">${starRow(r.stars)}</div>`:''}<p style="font-weight:700;font-size:17px">${sub}</p><p class="mut" style="font-weight:800">+${r.xp} XP${r.mode==='exam'?` · ${r.mins} min`:''}</p><div class="acts">${acts}</div></section>${by}</div>${rev}`}

// ---------- report ----------
function ReportV(){return `<button class="back" data-act="home">${IC.back}Home</button><div class="sec-h" style="margin-top:6px"><h2>Progress report</h2><span class="mut">Started ${esc(S.created)} · ${fmtN(S.qa)} questions · ${S.qa?Math.round(S.qc/S.qa*100):0}% accuracy</span></div>
 ${UNITS.map(u=>{const b=S.B[u.id]||{};return `<div class="card" style="padding:14px 16px;margin-bottom:12px;overflow-x:auto"><h3 style="font-size:18px;margin:4px 0 8px">${COURSES[u.c].name} · Unit ${u.n}: ${esc(u.t)}</h3><table class="rep"><tr><th>Lesson</th><th>Best</th><th>Stars</th><th>Quiz tries</th><th>Extra practice</th><th>Last</th></tr>${u.L.map(l=>{const s=LS(l.id);return `<tr><td>${esc(l.t)}</td><td class="n">${s.tries||s.out?pct(s.best||0):'—'}</td><td>${s.pass?starRow(s.stars||0):'—'}</td><td class="n">${s.tries||0}</td><td class="n">${s.pq?`${s.pc}/${s.pq}`:'—'}</td><td class="n">${s.last||(s.out?'tested out':'—')}</td></tr>`}).join('')}<tr><td><b>Boss climb</b></td><td class="n">${b.tries?pct(b.best):'—'}</td><td>${b.pass?'passed':'—'}</td><td class="n">${b.tries||0}</td><td></td><td></td></tr></table></div>`}).join('')}
 <div class="card" style="padding:16px"><h3 style="font-size:18px">Practice exams</h3>${EXAMS.map(e=>{const x=S.X[e.id]||{};return `<p style="font-weight:700">${e.t}: ${x.tries?`best ${pct(x.best)} · ${(x.hist||[]).map(h=>`${pct(h.s)} on ${h.d}`).join(', ')}`:'not taken yet'}</p>`}).join('')}</div>`}

// ---------- modals ----------
function modal(html){$('#layer').innerHTML=`<div class="modal" data-act="mclose"><div class="card" role="dialog" aria-modal="true">${html}</div></div>`;const f=$('#layer input,#layer button.btn');if(f)f.focus()}
function closeModal(){$('#layer').innerHTML=''}
function Onboard(){modal(`<h2>Ready to climb?</h2><p>This trail covers the second half of <b>Math 6 Plus</b> (Units 7–12) and all of <b>Math 7 Plus</b> (Units 1–12), aligned to the WCPSS course units. That’s ${LESSONS.length} lessons, ${UNITS.length} boss climbs, and 2 practice exams — the summit — before <b>Feb 15</b>.</p><p class="mut" style="font-weight:600">Each lesson unlocks the next. Pass a lesson quiz with 6 of 8 to move on; 8 of 8 earns 3 stars.</p><form id="obf"><label class="field">Climber name<input id="nm" maxlength="24" autocomplete="off" placeholder="Your name"></label><button class="btn" style="width:100%">Start climbing</button></form>`);
 $('#obf').addEventListener('submit',e=>{e.preventDefault();const v=$('#nm').value.trim();if(!v){$('#nm').focus();return}S.name=v;save();closeModal();render()})}
function Settings(){modal(`<h2>Settings</h2><label class="field">Climber name<input id="nm" maxlength="24" value="${esc(S.name)}"></label>
 <label style="display:flex;gap:10px;align-items:center;font-weight:800;margin:8px 0 16px"><input type="checkbox" id="snd" ${S.sound?'checked':''} style="width:22px;height:22px"> Sound effects</label>
 <p class="mut" style="font-weight:700;margin:0 0 6px">${sync==='cloud'?'Progress is saved to your Claude account, so it follows you to other devices.':'Progress is saved in this browser. Use a backup code to move it to another device.'}</p>
 <label class="field">Backup code<textarea id="bk" readonly>${esc(btoa(unescape(encodeURIComponent(JSON.stringify(S)))))}</textarea></label>
 <div class="acts"><button class="btn sec sm" data-act="copybk">Copy backup code</button><button class="btn sec sm" data-act="importbk">Restore from a code</button></div>
 <div id="imp"></div>
 <hr style="border:0;border-top:1px solid var(--line);margin:18px 0">
 <div class="acts" style="justify-content:space-between"><button class="btn sec sm" data-act="reset" style="color:var(--bad)">Reset all progress</button><button class="btn" data-act="savesettings">Done</button></div>`)}

// ---------- events ----------
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,id=b.dataset.id;
 if(a==='mclose'){if(e.target===b)closeModal();return}
 if(b.disabled)return;
 switch(a){
 case'home':go({name:'home'});break;
 case'report':go({name:'report'});break;
 case'unit':{const u=UNITS.find(x=>x.id===id);if(u&&unitStarted(u))go({name:'unit',id});else toast('Finish the unit before this one to unlock it.');break}
 case'open':{const it=SEQ.find(x=>x.id===id);if(!it)break;if(it.k!=='L')go({name:'unit',id:it.u.id});else go({name:'lesson',id,card:0});break}
 case'lessonhome':go({name:'lesson',id,card:0});break;
 case'lesson':go({name:'lesson',id,card:0});break;
 case'card':view.card=Math.max(0,(view.card||0)+ +b.dataset.d);view.wu=null;render();scrollTo({top:0});break;
 case'quiz':if(unlocked(id))startQuiz('lesson',id);break;
 case'practice':startQuiz('practice',id);break;
 case'boss':startQuiz('boss',id);break;
 case'testout':startQuiz('testout',id);break;
 case'exam':if(allUnits())startQuiz('exam',id);break;
 case'review':if(LESSONS.some(l=>LS(l.id).pass))startQuiz('review');break;
 case'pick':{const q=Q.items[Q.i];Q.ans[Q.i]=q.ch[+b.dataset.k];beep('tap');render();break}
 case'key':{const i=$('#ai');if(!i)break;const v=b.dataset.v;if(v==='⌫')i.value=i.value.slice(0,-1);else i.value+=v;Q.ans[Q.i]=i.value;i.focus();const c=$('[data-act=check]');if(c)c.disabled=!i.value;break}
 case'check':doCheck();break;
 case'watched':S.V=S.V||{};S.V[id]=true;S.xp+=20;save();beep('ok');toast('Lesson 1 unlocked — +20 XP');view.showVid=false;render();break;
 case'showvid':view.showVid=true;render();break;
 case'wpick':{if(view.wu&&!view.wu.done){view.wu.sel=view.wu.q.ch[+b.dataset.k];beep('tap');render()}break}
 case'whint':if(view.wu){view.wu.hint=true;render()}break;
 case'wnew':{const l=LESSONS.find(x=>x.id===view.id);view.wu=null;render();break}
 case'wcheck':{const w=view.wu;if(!w)break;const inp=$('#wi');if(inp)w.sel=inp.value;if(w.sel==null||w.sel==='')break;w.ok=checkAns(w.q,w.sel);w.done=true;beep(w.ok?'ok':'no');render();break}
 case'next':{const inp=$('#ai');if(inp&&Q.mode==='exam')Q.ans[Q.i]=inp.value;if(Q.i<Q.items.length-1){Q.i++;render()}else finish();break}
 case'prev':{const inp=$('#ai');if(inp)Q.ans[Q.i]=inp.value;Q.i=Math.max(0,Q.i-1);render();break}
 case'jump':{const inp=$('#ai');if(inp)Q.ans[Q.i]=inp.value;Q.i=+b.dataset.k;render();break}
 case'submit':{const inp=$('#ai');if(inp)Q.ans[Q.i]=inp.value;const blank=Q.ans.filter(v=>v==null||v==='').length;if(blank){modal(`<h2>Finish the exam?</h2><p>You have <b>${blank}</b> unanswered question${blank>1?'s':''}. Blank answers count as wrong.</p><div class="acts"><button class="btn sec" data-act="mclose2">Keep working</button><button class="btn" data-act="dosubmit">Finish now</button></div>`)}else finish();break}
 case'mclose2':closeModal();break;
 case'dosubmit':closeModal();finish();break;
 case'quit':{if(Q&&(Q.ok.some(x=>x!==null)||Q.ans.some(x=>x!=null&&x!==''))){modal(`<h2>Leave this ${Q.mode==='exam'?'exam':'quiz'}?</h2><p>Answers you’ve checked still count toward XP and questions answered, but this attempt won’t be scored.</p><div class="acts"><button class="btn sec" data-act="mclose2">Keep going</button><button class="btn" data-act="doquit">Leave</button></div>`)}else{const r=Q&&(Q.lid?{name:'unit',id:Q.uid}:Q.uid?{name:'unit',id:Q.uid}:{name:'home'});Q=null;clearInterval(timerT);go(r||{name:'home'})}break}
 case'doquit':{closeModal();const r=Q&&Q.uid?{name:'unit',id:Q.uid}:{name:'home'};Q=null;clearInterval(timerT);go(r);break}
 case'settings':Settings();break;
 case'copybk':{const t=$('#bk');try{navigator.clipboard.writeText(t.value).then(()=>toast('Backup code copied'),()=>{t.select();toast('Select and copy the code')})}catch(err){t.select()}break}
 case'importbk':$('#imp').innerHTML=`<label class="field">Paste a backup code<textarea id="bkin"></textarea></label><button class="btn sm" data-act="doimport">Restore</button>`;break;
 case'doimport':{try{const o=JSON.parse(decodeURIComponent(escape(atob($('#bkin').value.trim()))));if(!o||!o.L)throw 0;S=Object.assign(blank(),o);save();closeModal();go({name:'home'});toast('Progress restored')}catch(err){toast('That code didn’t work. Check that it was copied completely.')}break}
 case'reset':$('#imp').innerHTML=`<div class="fb no"><p style="margin:0 0 10px"><b>Erase every score, star, and badge?</b> This can’t be undone.</p><button class="btn sm" data-act="doreset" style="background:var(--bad)">Yes, reset</button></div>`;break;
 case'doreset':{const nm=S.name;S=blank();S.name=nm;save();closeModal();go({name:'home'});break}
 case'savesettings':{const v=$('#nm').value.trim();if(v)S.name=v;S.sound=$('#snd').checked;save();closeModal();render();break}
 }});
document.addEventListener('input',e=>{if(e.target.id==='ai'&&Q){Q.ans[Q.i]=e.target.value;const c=$('[data-act=check]');if(c)c.disabled=!e.target.value.trim()}});
document.addEventListener('keydown',e=>{if($('#layer').innerHTML){if(e.key==='Escape')closeModal();return}
 if(view.name==='quiz'&&Q){const q=Q.items[Q.i];if(e.key==='Enter'){e.preventDefault();const btn=$('[data-act=check]')||$('[data-act=next]')||$('[data-act=submit]');if(btn&&!btn.disabled)btn.click()}else if(q.t==='mc'&&document.activeElement.id!=='ai'&&/^[1-4a-dA-D]$/.test(e.key)){const k=/\d/.test(e.key)?+e.key-1:'abcd'.indexOf(e.key.toLowerCase());const o=document.querySelectorAll('[data-act=pick]')[k];if(o&&!o.disabled)o.click()}}
 else if(view.name==='lesson'){if(document.activeElement&&document.activeElement.id==='wi'){if(e.key==='Enter'){e.preventDefault();const c=$('[data-act=wcheck]');if(c)c.click()}return}if(e.key==='Enter'&&view.wu&&!view.wu.done&&view.wu.sel!=null){const c=$('[data-act=wcheck]');if(c)c.click();return}if(e.key==='ArrowRight'){const n=$('[data-act=card][data-d="1"]')||$('.lnav [data-act=quiz]');if(n)n.click()}if(e.key==='ArrowLeft'){const p=$('[data-act=card][data-d="-1"]');if(p&&!p.disabled)p.click()}}});
render();
}
