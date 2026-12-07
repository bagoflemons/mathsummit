// ===== MATH 6 PLUS — second half: Units 7–9 =====
const UNITS=[];const U=o=>UNITS.push(o);
const ex=(t)=>`<div class="ex"><b>Example</b>${t}</div>`;
const key=(t)=>`<div class="key">${t}</div>`;

U({id:'m6u7',c:'m6',n:7,t:'Expressions & Equations',blurb:'Solve equations, write them from stories, and use exponents.',L:[
{t:'Solving One-Step Equations',cards:[
['What is an equation?',`<p>An <b>equation</b> says two expressions are equal, like <code>x + 7 = 19</code>. A <b>solution</b> is the value of the variable that makes it true. Here, <code>x = 12</code> works because 12 + 7 = 19.</p><p>Think of a balance scale: whatever you do to one side, you must do to the other to keep it level.</p>${key('Undo the operation with its <b>inverse</b>: addition ↔ subtraction, multiplication ↔ division.')}`],
['Addition and subtraction',`<p>To solve <code>x + p = q</code>, subtract <code>p</code> from both sides. To solve <code>x − p = q</code>, add <code>p</code>.</p>${ex(`<p><code>x + 4.6 = 10</code><br>Subtract 4.6 from both sides: <code>x = 5.4</code>.</p><p>Check: 5.4 + 4.6 = 10 ✓</p>`)}`],
['Multiplication and division',`<p>To solve <code>px = q</code>, divide both sides by <code>p</code>. When <code>p</code> is a fraction, multiply by its <b>reciprocal</b> instead (it does the same thing).</p>${ex(`<p>${FH(2,3)}x = 12<br>Multiply both sides by ${FH(3,2)}: x = 12 · ${FH(3,2)} = 18.</p>`)}${ex(`<p><code>x ÷ 5 = 9</code> → multiply both sides by 5 → <code>x = 45</code>.</p>`)}`],
['Tape diagrams',`<p>A tape diagram shows parts that make a whole. If 4 equal pieces make 28, then <code>4x = 28</code> and each piece is 7. If a piece of 9 plus an unknown makes 25, then <code>x + 9 = 25</code>, so <code>x = 16</code>.</p>${key('Always check your answer by plugging it back in.')}`]],
g:[
()=>{const p=R(3,40),x=R(2,60);return num(`Solve: <code>x + ${p} = ${x+p}</code>`,x,`Subtract ${p} from both sides: x = ${x+p} − ${p} = ${x}.`)},
()=>{const p=R(3,25),x=R(2,40);return num(`Solve: <code>x − ${p} = ${x}</code>`,x+p,`Add ${p} to both sides: x = ${x} + ${p} = ${x+p}.`)},
()=>{const p=R(3,12),x=R(2,15);return num(`Solve: <code>${p}x = ${p*x}</code>`,x,`Divide both sides by ${p}: x = ${p*x} ÷ ${p} = ${x}.`)},
()=>{const b=P([2,3,4,5,6]),a=P([1,2,3,4,5].filter(v=>GCD(v,b)===1&&v!==b)),k=R(2,6),x=b*k,c=a*k;return num(`Solve: ${FH(a,b,1)}x = ${c}`,x,`Multiply both sides by the reciprocal ${FH(b,a,1)}: x = ${c} · ${FH(b,a,1)} = ${x}.`)},
()=>{const p=r2(R(11,99)/10),x=r2(R(11,150)/10);return num(`Solve: <code>x + ${M(p)} = ${M(r2(x+p))}</code>`,x,`Subtract ${M(p)}: x = ${M(r2(x+p))} − ${M(p)} = ${M(x)}.`)},
()=>{const p=R(3,9),x=R(3,12);return num(`Solve: <code>x ÷ ${p} = ${x}</code>`,x*p,`Multiply both sides by ${p}: x = ${x} · ${p} = ${x*p}.`)},
()=>{const a=R(2,6),b=R(1,9),x=R(1,9),c=a*x+b,v=P([x,x+1,x-1]);return yn(`Is <code>x = ${v}</code> a solution to <code>${a}x + ${b} = ${c}</code>?`,v===x,`Substitute: ${a}·${v} + ${b} = ${a*v+b}. ${a*v+b===c?'That equals '+c+', so yes.':'That is not '+c+', so no.'}`)},
()=>{const s=R(8,40),g=R(5,30);return mc(`Jada had some stickers. After her friend gave her ${g} more, she had ${s+g}. Which equation fits?`,`x + ${g} = ${s+g}`,[`x − ${g} = ${s+g}`,`${g}x = ${s+g}`,`x + ${s+g} = ${g}`],`"Some stickers" is x. Adding ${g} gives ${s+g}: x + ${g} = ${s+g}, so x = ${s}.`)},
]},
{t:'Equations from Stories & Percents',cards:[
['Write, then solve',`<p>Turn a story into an equation by naming the unknown with a variable, then writing what happens to it.</p>${ex(`<p>"5 identical notebooks cost $13.75. How much is one?"<br>Let n = cost of one. <code>5n = 13.75</code> → <code>n = 2.75</code>.</p>`)}`],
['Percent equations',`<p>"<b>a</b> percent of <b>b</b> is <b>c</b>" becomes <code>(a/100) · b = c</code>. Any one of the three can be the unknown.</p>${ex(`<p>"30% of what number is 12?"<br><code>0.30x = 12</code> → x = 12 ÷ 0.3 = <b>40</b>.</p>`)}${ex(`<p>"What percent of 80 is 20?" → 20 ÷ 80 = 0.25 = <b>25%</b>.</p>`)}`],
['Benchmark percents',`<p>Fast facts: 50% = ${FH(1,2)}, 25% = ${FH(1,4)}, 10% = ${FH(1,10)}, 1% = ${FH(1,100)}. To find 15% of 60: 10% is 6 and 5% is 3, so 15% is 9.</p>${key('"Of" usually means multiply, and "is" usually means equals.')}`]],
g:[
()=>{const n=R(3,9),c=r2(R(105,450)/100);return num(`${n} identical pens cost ${D(r2(n*c))}. How much does one pen cost (in dollars)?`,c,`Let p = cost of one pen. ${n}p = ${M(r2(n*c))}, so p = ${M(r2(n*c))} ÷ ${n} = ${D(c)}.`,{pre:'$',show:D(c),tol:.005})},
()=>{const pc=P([10,20,25,30,40,50,60,75,80]),w=P([20,40,60,80,100,120,200,300]);const c=pc*w/100;return num(`What is ${pc}% of ${w}?`,c,`${pc}% = ${pc/100}. ${pc/100} × ${w} = ${M(c)}.`)},
()=>{const pc=P([10,20,25,40,50,75]),w=P([20,40,60,80,120,160]);const c=pc*w/100;return num(`${M(c)} is ${pc}% of what number?`,w,`${pc/100} · x = ${M(c)}, so x = ${M(c)} ÷ ${pc/100} = ${w}.`)},
()=>{const w=P([20,40,50,80,200,25]),pc=P([10,20,25,40,50,60,75,80]);const c=pc*w/100;if(!Number.isInteger(c))return num(`What percent of 200 is 50?`,25,`50 ÷ 200 = 0.25 = 25%.`,{post:'%'});return num(`What percent of ${w} is ${c}?`,pc,`${c} ÷ ${w} = ${pc/100} = ${pc}%.`,{post:'%'})},
()=>{const t=R(30,90),l=R(10,t-5);return mc(`A movie is ${t} minutes long. Noah has watched some of it and has ${l} minutes left. Which equation finds w, the minutes watched?`,`w + ${l} = ${t}`,[`w − ${l} = ${t}`,`${l}w = ${t}`,`w + ${t} = ${l}`],`Watched + left = total: w + ${l} = ${t}, so w = ${t-l}.`)},
()=>{const k=R(3,8),x=R(4,15);return mc(`A recipe uses ${k} cups of flour per batch. Kai used ${k*x} cups. Which equation finds b, the number of batches?`,`${k}b = ${k*x}`,[`b + ${k} = ${k*x}`,`b ÷ ${k} = ${k*x}`,`${k*x}b = ${k}`],`Cups per batch × batches = total cups: ${k}b = ${k*x}, so b = ${x}.`)},
()=>{const pc=P([15,35,45,5]),w=P([20,40,60,80,100]);return num(`Find ${pc}% of ${w}. (Hint: build it from 10% and 5%.)`,pc*w/100,`10% of ${w} is ${w/10}, 5% is ${w/20}. ${pc}% = ${pc/100} × ${w} = ${M(pc*w/100)}.`)},
]},
{t:'Equivalent Expressions',cards:[
['Same value, different look',`<p>Two expressions are <b>equivalent</b> if they are equal for <i>every</i> value of the variable. <code>x + x + x</code> and <code>3x</code> are equivalent. <code>x + 3</code> and <code>3x</code> are not (try x = 1: 4 vs 3).</p>`],
['The distributive property',`<p><code>a(b + c) = ab + ac</code>. Multiply the outside number by <i>each</i> term inside.</p>${ex(`<p><code>4(x + 5) = 4x + 20</code><br><code>6(2y − 1) = 12y − 6</code></p>`)}<p>Think of a rectangle 4 wide and (x + 5) long: its area is 4x + 20.</p>`],
['Factoring and combining',`<p><b>Factoring</b> runs the distributive property backward: <code>12x + 18 = 6(2x + 3)</code> (6 is the GCF of 12 and 18).</p><p><b>Like terms</b> have the same variable part. Combine them by adding coefficients: <code>5x + 2 + 3x = 8x + 2</code>.</p>${key('You can only combine like terms: 3x + 4 cannot become 7x.')}`]],
g:[
()=>{const a=R(2,9),b=R(1,9);return mc(`Which expression is equivalent to <code>${a}(x + ${b})</code>?`,`${a}x + ${a*b}`,[`${a}x + ${b}`,`x + ${a*b}`,`${a+b}x`,`${a*b}x`],`Distribute: ${a}·x + ${a}·${b} = ${a}x + ${a*b}.`)},
()=>{const g=R(2,8),a=R(1,7),b=R(2,9);if(GCD(a,b)!==1||a===b)return mc(`Factor: <code>${g*5}x + ${g*2}</code>`,`${g}(5x + 2)`,[`${g}(5x + ${g*2})`,`${g*5}(x + 2)`,`2(${g*5/2}x + ${g})`],`GCF of ${g*5} and ${g*2} is ${g}.`);return mc(`Which is <code>${g*a}x + ${g*b}</code> written as a product using the GCF?`,`${g}(${T(a)} + ${b})`,[`${g}(${T(a)} + ${g*b})`,`${g*a}(x + ${b})`,`${g}(${T(b)} + ${a})`,`${g}(${T(a+1)} + ${b})`,`${g}(${T(a)} + ${b+1})`],`The greatest common factor of ${g*a} and ${g*b} is ${g}: ${g}·${a}x + ${g}·${b} = ${g}(${T(a)} + ${b}).`)},
()=>{const a=R(2,9),b=R(2,9),c=R(1,9);return mc(`Combine like terms: <code>${a}x + ${c} + ${b}x</code>`,`${a+b}x + ${c}`,[`${a+b+c}x`,`${a*b}x + ${c}`,`${a+b}x + ${c}x`,`${a+c}x + ${b}`],`${a}x and ${b}x are like terms: ${a}x + ${b}x = ${a+b}x. The ${c} stays.`)},
()=>{const a=R(2,8),b=R(2,9);return mc(`A rectangle is ${a} units wide and <code>(x + ${b})</code> units long. Which expression is its area?`,`${a}x + ${a*b}`,[`${a}x + ${b}`,`x + ${a*b}`,`${2*a}x + ${2*b}`],`Area = width × length = ${a}(x + ${b}) = ${a}x + ${a*b}.`)},
bank([
['Which expression is equivalent to <code>x + x + x + x</code>?','4x',['x⁴','x + 4','4 + x'],'Adding four x’s is 4 groups of x, which is 4x.'],
['Which pair is <b>not</b> equivalent?','3x and x + 3',['2(x + 1) and 2x + 2','5x − 2x and 3x','x · 4 and 4x'],'Try x = 1: 3x = 3 but x + 3 = 4. Different values, so not equivalent.'],
['Which is equivalent to <code>10x − 4x</code>?','6x',['14x','6','10 − 4x'],'10x − 4x combines like terms: (10 − 4)x = 6x.'],
['What is the GCF of 24 and 36?','12',['6','4','72'],'Factors of 24: 1,2,3,4,6,8,12,24. Of 36: 1,2,3,4,6,9,12,18,36. Greatest shared: 12.'],
['Which is equivalent to <code>7(2y − 3)</code>?','14y − 21',['14y − 3','9y − 10','2y − 21'],'Distribute: 7·2y − 7·3 = 14y − 21.']]),
()=>{const a=R(2,9),x=R(2,9),b=R(2,9);return num(`Evaluate <code>${a}(x + ${b})</code> when <code>x = ${x}</code>.`,a*(x+b),`${a}(${x} + ${b}) = ${a} · ${x+b} = ${a*(x+b)}.`)},
]},
{t:'Exponents & Order of Operations',cards:[
['What an exponent means',`<p>An <b>exponent</b> tells how many times to multiply the base by itself: ${E(5,3)} = 5 · 5 · 5 = 125. ${E(2,4)} = 16. It is <i>not</i> base × exponent (${E(5,3)} ≠ 15).</p><p>Fractions work too: ${E(`(${FH(2,3)})`,2)} = ${FH(2,3)} · ${FH(2,3)} = ${FH(4,9)}.</p>`],
['Order of operations',`<p>Use this order:</p><ol><li><b>Parentheses</b> (grouping)</li><li><b>Exponents</b></li><li><b>Multiply / divide</b>, left to right</li><li><b>Add / subtract</b>, left to right</li></ol>${ex(`<p>2 + 3 · ${E(4,2)} = 2 + 3 · 16 = 2 + 48 = <b>50</b></p>`)}`],
['Exponents with variables',`<p><code>3x²</code> means 3 · x · x, and only x is squared. <code>(3x)²</code> means 3x · 3x.</p>${ex(`<p>If x = 4: <code>3x² = 3 · 16 = 48</code>, but <code>(3x)² = 12² = 144</code>.</p>`)}${key('Exponents come before multiplication, unless parentheses say otherwise.')}`]],
g:[
()=>{const b=R(2,9),e=b>5?P([2,3]):R(2,4);return num(`Evaluate ${E(b,e)}.`,b**e,`${E(b,e)} = ${Array(e).fill(b).join(' · ')} = ${b**e}.`)},
()=>{const a=R(1,20),b=R(2,6),c=R(2,5);return num(`Evaluate: ${a} + ${b} · ${E(c,2)}`,a+b*c*c,`Exponent first: ${E(c,2)} = ${c*c}. Then multiply: ${b} · ${c*c} = ${b*c*c}. Then add: ${a} + ${b*c*c} = ${a+b*c*c}.`)},
()=>{const a=R(2,5),x=R(2,6);return mc(`What is the value of <code>${a}x²</code> when <code>x = ${x}</code>?`,a*x*x,[(a*x)**2,2*a*x,a+x*x],`Square x first: ${x}² = ${x*x}. Then ${a} · ${x*x} = ${a*x*x}. (Only x is squared.)`)},
()=>{const a=R(2,6),b=R(2,6),c=R(2,4);return num(`Evaluate: (${a} + ${b})${'<sup>2</sup>'} − ${c} · ${a}`,(a+b)**2-c*a,`Parentheses: ${a+b}. Exponent: ${(a+b)**2}. Multiply: ${c*a}. Subtract: ${(a+b)**2} − ${c*a} = ${(a+b)**2-c*a}.`)},
()=>{const b=R(3,9),e=R(3,6);return mc(`Which shows <code>${Array(e).fill(b).join(' · ')}</code> with an exponent?`,E(b,e),[E(e,b),`${b} · ${e}`,E(b,e+1)],`There are ${e} factors of ${b}, so it is ${E(b,e)}.`)},
()=>{const n=P([1,2,3]),d=P([2,3,4,5]),e=n===1?3:2;return num(`Evaluate (${FH(n,d,1)})<sup>${e}</sup>. Type a fraction like 4/9.`,n**e/d**e,`Multiply ${FH(n,d,1)} by itself ${e} times: ${FH(n**e,d**e)}.`,{show:FT(n**e,d**e)})},
()=>{const p=P([[2,5,5,2],[3,4,4,3],[2,6,6,2],[3,5,5,3],[2,7,7,2]]);const A=p[0]**p[1],B=p[2]**p[3];return mc(`Which is greater: ${E(p[0],p[1])} or ${E(p[2],p[3])}?`,A>B?E(p[0],p[1]):E(p[2],p[3]),[A>B?E(p[2],p[3]):E(p[0],p[1]),'They are equal'],`${E(p[0],p[1])} = ${A} and ${E(p[2],p[3])} = ${B}.`,{keep:1})},
()=>{const a=R(10,40),b=R(2,5),c=R(1,4);return num(`Evaluate: ${a*b} ÷ ${b} − ${E(c,3)}`,a-c**3,`Divide: ${a*b} ÷ ${b} = ${a}. Exponent: ${E(c,3)} = ${c**3}. Then ${a} − ${c**3} = ${a-c**3}.`)},
]},
{t:'Variables, Tables & Graphs',cards:[
['Two quantities that change together',`<p>When one quantity depends on another, we call them the <b>independent variable</b> (the input, often x) and the <b>dependent variable</b> (the output, often y).</p>${ex(`<p>You earn $12 per hour. Pay <b>depends on</b> hours worked. Hours = independent, pay = dependent. <code>p = 12h</code></p>`)}`],
['Tables and equations',`<p>Look for the rule that turns x into y.</p>${XY([1,2,3,4],[5,9,13,17])}<p>Each time x goes up by 1, y goes up by 4. When x = 1, y = 5. Rule: <code>y = 4x + 1</code>.</p>`],
['Graphs',`<p>Each row of a table is a point (x, y). Graph the independent variable on the horizontal axis.</p>${PL({x0:0,x1:6,y0:0,y1:30,ys:5,pts:[[1,5],[2,10],[3,15],[4,20],[5,25]],W:300,H:230})}<p>These points fit <code>y = 5x</code>.</p>${key('Ask: "What do I do to x to get y?" Then test the rule on every row.')}`]],
g:[
()=>{const m=R(2,9),b=R(0,12),x=R(3,12);return num(`A game costs $${b} to enter plus $${m} per round. Total cost is <code>c = ${m}r + ${b}</code>. What is the cost for ${x} rounds?`,m*x+b,`c = ${m}·${x} + ${b} = ${m*x} + ${b} = ${m*x+b}.`,{pre:'$'})},
()=>{const m=R(2,7),b=R(0,6),xs=[1,2,3,4],ys=xs.map(x=>m*x+b);return mc(`Which equation matches the table?${XY(xs,ys)}`,`y = ${LIN(m,b)}`,[`y = ${LIN(m+b,0)}`,`y = ${LIN(1,m+b)}`,`y = ${LIN(m,b+1)}`,`y = ${LIN(b||1,m)}`],`y goes up by ${m} each time x goes up by 1, and when x = 1, y = ${m+b}. So y = ${LIN(m,b)}.`)},
bank([
['A plant grows 2 cm each week. Which is the <b>independent</b> variable?','Number of weeks',['Height of the plant','2 cm','The pot'],'Time (weeks) is the input; the plant’s height depends on it.'],
['The cost of gas depends on the number of gallons bought. Which is the <b>dependent</b> variable?','Cost of gas',['Number of gallons','The gas station','Price per gallon'],'The cost depends on how many gallons, so cost is the dependent variable.'],
['You read 30 pages per hour. Which equation shows pages p after h hours?','p = 30h',['h = 30p','p = h + 30','p = 30 ÷ h'],'Pages = 30 times hours: p = 30h.'],
['On a graph, where is the independent variable usually shown?','Horizontal axis (x-axis)',['Vertical axis (y-axis)','In the title','It is not shown'],'The independent variable goes on the horizontal x-axis.']]),
()=>{const m=R(2,6),x=R(1,5);return mc(`The points show a pattern. Which equation fits?`,`y = ${m}x`,[`y = x + ${m}`,`y = ${m+1}x`,`y = ${m}x + 1`],`Each point has y equal to ${m} times x, like (1, ${m}) and (${x}, ${m*x}). So y = ${m}x.`,{fig:PL({x0:0,x1:6,y0:0,y1:m*6,ys:m,pts:[1,2,3,4,5].map(v=>[v,m*v]),W:300,H:240})})},
()=>{const m=R(3,9),y=R(3,12)*m;return num(`A car travels at a steady ${m*5} miles per hour. Using <code>d = ${m*5}t</code>, how many hours t to go ${y*5} miles?`,y/m,`${y*5} = ${m*5}t, so t = ${y*5} ÷ ${m*5} = ${M(y/m)}.`)},
()=>{const m=R(2,8),b=R(1,9),xs=[0,1,2,3];return num(`Find the missing value.${XY(xs,[b,m+b,'?',3*m+b])}`,2*m+b,`y increases by ${m} each step: ${m+b} + ${m} = ${2*m+b}.`)},
]},
]});

U({id:'m6u8',c:'m6',n:8,t:'Introducing Proportional Relationships',blurb:'Constant of proportionality in tables, equations, and graphs.',L:[
{t:'Proportional Tables',cards:[
['What makes it proportional?',`<p>Two quantities are in a <b>proportional relationship</b> when one is always the other times the same number. That number is the <b>constant of proportionality</b>, called <b>k</b>.</p>${XY([2,5,8],[6,15,24],'apples (lb)','cost ($)')}<p>Every cost is 3 times the pounds, so <b>k = 3</b> (dollars per pound).</p>`],
['Finding k',`<p>Divide: <code>k = y ÷ x</code> for any row. If every row gives the same k, it is proportional.</p>${ex(`<p>${XY([4,6,10],[10,15,25])}10÷4 = 2.5, 15÷6 = 2.5, 25÷10 = 2.5. Proportional, k = 2.5.</p>`)}`],
['Filling in a table',`<p>Once you know k, multiply: <code>y = k · x</code>. To go backward, divide: <code>x = y ÷ k</code>.</p>${key('If one row gives a different y ÷ x, the relationship is NOT proportional.')}`]],
g:[
()=>{const k=P([2,3,4,5,6,1.5,2.5,0.5,7,8]),xs=SH([1,2,3,4,5,6,8,10]).slice(0,3).sort((a,b)=>a-b);return num(`The table is proportional. What is the constant of proportionality k (y per x)?${XY(xs,xs.map(x=>M(k*x)))}`,k,`k = y ÷ x = ${M(k*xs[0])} ÷ ${xs[0]} = ${M(k)}. Check another row: ${M(k*xs[1])} ÷ ${xs[1]} = ${M(k)}.`)},
()=>{const k=R(2,9),xs=[2,3,5,7],m=R(0,3);const ys=xs.map(x=>k*x);const shown=ys.map((y,i)=>i===m?'?':y);return num(`This table is proportional. Find the missing value.${XY(xs,shown)}`,ys[m],`k = ${ys[(m+1)%4]} ÷ ${xs[(m+1)%4]} = ${k}. Missing y = ${k} · ${xs[m]} = ${ys[m]}.`)},
()=>{const k=R(2,6),xs=[1,2,3,4],good=Math.random()<.5;const ys=xs.map(x=>k*x);if(!good)ys[R(1,3)]+=P([1,2,-1]);const why=xs.map((x,i)=>`${ys[i]}÷${x} = ${M(RD(ys[i]/x,2))}`).join(', ');return yn(`Is this relationship proportional?${XY(xs,ys)}`,good,`Check y ÷ x for every row: ${why}. ${good?'All equal, so yes.':'They are not all equal, so no.'}`)},
()=>{const k=R(2,6),b=R(1,5),xs=[1,2,3,4];const ys=xs.map(x=>k*x+b);return yn(`Is this relationship proportional?${XY(xs,ys)}`,false,`${ys[0]} ÷ 1 = ${ys[0]} but ${ys[1]} ÷ 2 = ${M(ys[1]/2)}. The ratio changes, so it is not proportional.`)},
()=>{const k=P([4,5,6,8,12]),h=R(3,9);return num(`Ava earns the same amount each hour. She earns $${k*3} for 3 hours. How much does she earn in ${h} hours?`,k*h,`k = ${k*3} ÷ 3 = $${k} per hour. ${h} hours: ${k} · ${h} = $${k*h}.`,{pre:'$'})},
()=>{const k=P([2,4,5,8]),y=k*R(3,12);return num(`In a proportional table, k = ${k}. What x goes with y = ${y}?`,y/k,`x = y ÷ k = ${y} ÷ ${k} = ${y/k}.`)},
]},
{t:'Equations y = kx',cards:[
['The equation',`<p>Every proportional relationship can be written as <code>y = kx</code>. Nothing is added — just multiply by k.</p>${ex(`<p>Pencils cost $0.35 each. Cost c for n pencils: <code>c = 0.35n</code>.</p>`)}`],
['Reading k from an equation',`<p>In <code>d = 60t</code>, k = 60 (miles per hour, for example). In <code>y = ${FH(3,4)}x</code>, k = ${FH(3,4)}.</p><p>Equations like <code>y = x + 5</code> or <code>y = 2x + 1</code> are <b>not</b> proportional, because something is added.</p>`],
['Two directions',`<p>If <code>y = kx</code>, then also <code>x = (1/k)y</code>.</p>${ex(`<p>4 cups of water per 1 cup of rice: <code>w = 4r</code>, and <code>r = ${FH(1,4)}w</code>.</p>`)}${key('Proportional ⇔ y = kx with no added number.')}`]],
g:[
()=>{const k=P([1.5,2,2.5,3,4,0.75,6,12]),x=R(2,12);return num(`Using <code>y = ${M(k)}x</code>, find y when <code>x = ${x}</code>.`,k*x,`y = ${M(k)} · ${x} = ${M(k*x)}.`)},
()=>{const k=R(2,9),y=k*R(2,12);return num(`Using <code>y = ${k}x</code>, find x when <code>y = ${y}</code>.`,y/k,`${y} = ${k}x, so x = ${y} ÷ ${k} = ${y/k}.`)},
bank([
['Which equation represents a proportional relationship?','y = 7x',['y = x + 7','y = 7x + 1','y = x²'],'Proportional equations have the form y = kx with nothing added.'],
['In <code>c = 2.25p</code>, what is the constant of proportionality?','2.25',['p','c','1'],'The number multiplying the variable is k: 2.25.'],
['Which is NOT proportional?','y = 3x − 2',['y = 0.5x','y = x','y = (2/3)x'],'y = 3x − 2 subtracts 2, so it is not of the form y = kx.'],
['A car uses 1 gallon every 30 miles. Which gives miles m from gallons g?','m = 30g',['g = 30m','m = g + 30','m = g ÷ 30'],'Each gallon gives 30 miles: m = 30g.']]),
()=>{const k=P([2,3,4,5,8]),x=R(2,9);return mc(`Tickets cost $${k} each. Which equation gives the cost c for t tickets?`,`c = ${k}t`,[`t = ${k}c`,`c = t + ${k}`,`c = ${k} ÷ t`],`Cost = price × tickets: c = ${k}t.`)},
()=>{const k=P([2,4,5,8,10]);return mc(`If <code>y = ${k}x</code>, which equation gives x in terms of y?`,`x = ${FH(1,k)}y`,[`x = ${k}y`,`x = y + ${k}`,`x = y − ${k}`],`Divide both sides by ${k}: x = y ÷ ${k} = ${FH(1,k)}y.`)},
()=>{const k=P([12,15,18,20]),m=R(3,8);return num(`A printer prints ${k} pages per minute: <code>p = ${k}m</code>. How many pages in ${m} minutes?`,k*m,`p = ${k} · ${m} = ${k*m}.`)},
]},
{t:'Graphs of Proportional Relationships',cards:[
['What the graph looks like',`<p>The graph of a proportional relationship is a <b>straight line through the origin (0, 0)</b>.</p>${PL({x0:0,x1:6,y0:0,y1:12,ys:2,lines:[[2,0]],pts:[[1,2,'(1, 2)']],W:300,H:240})}`],
['Finding k on a graph',`<p>Find the point where <b>x = 1</b>. Its y-value is k. Or pick any point (x, y) on the line and compute y ÷ x.</p>${ex(`<p>The line above passes through (1, 2), so k = 2 and the equation is <code>y = 2x</code>.</p>`)}`],
['Comparing graphs',`<p>A <b>steeper</b> line has a larger k. If two runners are graphed (distance vs. time), the steeper line is the faster runner.</p>${key('Straight AND through (0, 0) → proportional. Missing either one → not proportional.')}`]],
g:[
()=>{const k=R(2,6);return num(`What is the constant of proportionality for this line?`,k,`The line passes through (1, ${k}). k = ${k} ÷ 1 = ${k}.`,{fig:PL({x0:0,x1:6,y0:0,y1:6*k,ys:k,lines:[[k,0]],pts:[[2,2*k],[4,4*k]],W:300,H:250})})},
()=>{const k=P([0.5,1.5,2.5]);return num(`The line shows a proportional relationship. What is k? (A decimal is fine.)`,k,`The line passes through (2, ${M(2*k)}). k = ${M(2*k)} ÷ 2 = ${M(k)}.`,{fig:PL({x0:0,x1:8,y0:0,y1:Math.ceil(8*k),lines:[[k,0]],pts:[[2,2*k],[4,4*k]],W:300,H:250})})},
bank([
['Which graph shows a proportional relationship?','A straight line through (0, 0)',['A straight line through (0, 3)','A curved line through (0, 0)','A line that goes up then down'],'Proportional graphs are straight lines that go through the origin.'],
['On the graph of y = kx, what does the point (1, k) tell you?','The amount of y for 1 unit of x (the unit rate)',['Where the line starts','The total amount','Nothing useful'],'At x = 1 the y-value is k, the unit rate.'],
['Two lines go through the origin. Line A is steeper than line B. Which has the larger constant of proportionality?','Line A',['Line B','They are equal','Cannot tell'],'Steeper means y grows faster for each x, so k is larger.'],
['A line goes through (0, 0) and (5, 20). What is its equation?','y = 4x',['y = 5x','y = 20x','y = x + 15'],'k = 20 ÷ 5 = 4, so y = 4x.']]),
()=>{const k=R(2,5),b=R(1,4);return yn(`Is the relationship shown proportional?`,false,`The line is straight but crosses the y-axis at ${b}, not at 0. It does not pass through the origin, so it is not proportional.`,{fig:PL({x0:0,x1:6,y0:0,y1:6*k+b,ys:k,lines:[[k,b]],W:300,H:240})})},
()=>{const k=R(2,8),x=R(3,9);return num(`A line through the origin passes through (${x}, ${k*x}). What is y when x = 1?`,k,`k = ${k*x} ÷ ${x} = ${k}, so at x = 1, y = ${k}.`)},
]},
{t:'Using Proportional Relationships',cards:[
['Unit rates both ways',`<p>Every ratio has two unit rates.</p>${ex(`<p>4 pounds of grapes cost $10.<br>$ per pound: 10 ÷ 4 = <b>$2.50 per lb</b><br>pounds per $: 4 ÷ 10 = <b>0.4 lb per dollar</b></p>`)}<p>Use whichever makes the question easiest.</p>`],
['Solving problems',`<p>Strategy: (1) find k, (2) write <code>y = kx</code>, (3) plug in.</p>${ex(`<p>A faucet fills 18 liters in 4 minutes. How long for 45 liters?<br>k = 18 ÷ 4 = 4.5 L per min. 45 = 4.5m → m = 10 minutes.</p>`)}`],
['Which is the better deal?',`<p>Compare the unit price (cost per item). The lower unit price is the better deal.</p>${key('Write the units with k — "dollars per pound" — so you know what it means.')}`]],
g:[
()=>{const p=P([2,4,5,8]),c=P([6,10,12,14,18,30]);return num(`${p} pounds of cherries cost $${c}. What is the price per pound?`,c/p,`$${c} ÷ ${p} lb = ${D(c/p)} per pound.`,{pre:'$',show:D(c/p),tol:.005})},
()=>{const a=P([2,4,5,10]),b=P([3,6,8]);if(a===b)return num('5 cups for 2 batches. Cups per batch?',2.5,'5 ÷ 2 = 2.5');return num(`A recipe uses ${b} cups of sugar for every ${a} cups of flour. How many cups of sugar per 1 cup of flour?`,b/a,`${b} ÷ ${a} = ${M(b/a)} cups of sugar per cup of flour.`)},
()=>{const k=P([1.5,2.5,3,4.5,6]),t=R(3,10),y=k*t;return num(`A tank fills at a constant rate. It has ${M(k*2)} gallons after 2 minutes. How many minutes to reach ${M(y)} gallons?`,t,`k = ${M(k*2)} ÷ 2 = ${M(k)} gal/min. ${M(y)} ÷ ${M(k)} = ${t} minutes.`)},
()=>{const n1=P([3,4,5]),c1=n1*P([2,3,4]),n2=P([6,8,10]),u2=c1/n1+P([-0.5,0.5]);const c2=r2(u2*n2);const better=(c1/n1<u2)?`${n1} for $${c1}`:`${n2} for ${D(c2)}`;return mc(`Which is the better deal for juice boxes?`,better,[`${n1} for $${c1}`,`${n2} for ${D(c2)}`,'They cost the same'],`Unit prices: $${c1} ÷ ${n1} = ${D(c1/n1)} each; ${D(c2)} ÷ ${n2} = ${D(c2/n2)} each. Lower is better.`,{keep:1})},
()=>{const k=P([8,12,15]),d=k*R(3,9);return num(`A cyclist rides ${k*2} miles in 2 hours at a steady speed. How far in ${d/k} hours?`,d,`k = ${k*2} ÷ 2 = ${k} mph. ${k} · ${d/k} = ${d} miles.`)},
()=>{const p=P([4,5,8]),c=P([10,12,20]);return num(`${p} pounds of rice cost $${c}. How many pounds can you buy per dollar? (Fraction or decimal.)`,p/c,`${p} ÷ ${c} = ${FH(p,c)} pound per dollar.`,{show:FT(p,c),tol:.01})},
]},
]});

U({id:'m6u9',c:'m6',n:9,t:'Proportional Relationships & Percentages',blurb:'Rates with fractions, percent change, tax, tip, discount, and interest.',L:[
{t:'Rates with Fractions',cards:[
['Complex unit rates',`<p>Rates can involve fractions. To find "per 1," divide.</p>${ex(`<p>Lin walks ${FH(1,2)} mile in ${FH(1,4)} hour. Speed = ${FH(1,2)} ÷ ${FH(1,4)} = ${FH(1,2)} · 4 = <b>2 miles per hour</b>.</p>`)}`],
['Dividing fractions refresher',`<p>To divide by a fraction, multiply by its reciprocal: <code>a/b ÷ c/d = a/b · d/c</code>.</p>${ex(`<p>${FH(3,4)} ÷ ${FH(1,8)} = ${FH(3,4)} · 8 = 6</p>`)}`],
['Scaling recipes',`<p>If ${FH(2,3)} cup of oats makes 4 muffins, then oats per muffin = ${FH(2,3)} ÷ 4 = ${FH(1,6)} cup. For 18 muffins: 18 · ${FH(1,6)} = 3 cups.</p>${key('"Per" means divide: miles per hour = miles ÷ hours.')}`]],
g:[
()=>{const a=P([1,2,3]),b=P([2,3,4,5]),c=1,d=P([2,3,4,6,8]);if(a>=b)return num(`Walk ${FH(1,2)} mile in ${FH(1,6)} hour. Miles per hour?`,3,'1/2 ÷ 1/6 = 3',{});const v=(a/b)/(c/d);return num(`Someone walks ${FH(a,b,1)} mile in ${FH(c,d,1)} hour. What is their speed in miles per hour? (Fraction or decimal.)`,v,`${FH(a,b,1)} ÷ ${FH(c,d,1)} = ${FH(a,b,1)} · ${d} = ${FH(a*d,b)} mph.`,{show:FT(a*d,b),tol:.01})},
()=>{const n=P([1,3,5]),d=P([4,8]),q=P([1,3]),e=P([2,4]);const v=(n/d)/(q/e);return num(`A painter covers ${FH(n,d,1)} of a wall in ${FH(q,e,1)} hour. What fraction of the wall per hour? (Fraction or decimal.)`,v,`${FH(n,d,1)} ÷ ${FH(q,e,1)} = ${FH(n,d,1)} · ${FH(e,q,1)} = ${FH(n*e,d*q)}.`,{show:FT(n*e,d*q),tol:.01})},
()=>{const f=P([[1,4],[1,3],[2,3],[3,4],[1,2]]),m=P([4,6,8,12]),t=m*P([2,3,4]);const per=f[0]/f[1]/m;const tot=per*t;return num(`${FH(f[0],f[1],1)} cup of oats makes ${m} muffins. How many cups for ${t} muffins? (Fraction or decimal.)`,tot,`Oats per muffin: ${FH(f[0],f[1],1)} ÷ ${m} = ${FH(f[0],f[1]*m)} cup. Times ${t}: ${FH(f[0]*t,f[1]*m)} cups.`,{show:FT(f[0]*t,f[1]*m),tol:.01})},
()=>{const a=P([3,5,7]),b=P([4,8]),c=P([1,3]),d=P([8,16]);const v=(a/b)/(c/d);return num(`Evaluate ${FH(a,b,1)} ÷ ${FH(c,d,1)}.`,v,`${FH(a,b,1)} · ${FH(d,c,1)} = ${FH(a*d,b*c)}.`,{show:FT(a*d,b*c),tol:.01})},
()=>{const g=P([2,3,4]),m=g*P([15,20,25]);return num(`A car uses ${FH(1,g)} gallon to drive ${m/g} miles. How many miles per gallon?`,m,`${m/g} ÷ ${FH(1,g)} = ${m/g} · ${g} = ${m} miles per gallon.`)},
()=>{const h=P([2,3,4]),p=P([1,3]);if(p>=h)return num('Read 1/2 of a book in 2 hours. Fraction per hour?',.25,'1/2 ÷ 2 = 1/4',{show:'1/4'});return num(`Eli reads ${FH(p,h+1,1)} of a book in ${h} hours. What fraction of the book per hour?`,p/(h+1)/h,`${FH(p,h+1,1)} ÷ ${h} = ${FH(p,(h+1)*h)}.`,{show:FT(p,(h+1)*h),tol:.005})},
]},
{t:'Percent Increase & Decrease',cards:[
['Finding the new amount',`<p>An increase of p% means the new amount is (100 + p)% of the original. A decrease of p% leaves (100 − p)%.</p>${ex(`<p>$40 increased by 15%: 1.15 · 40 = <b>$46</b>.<br>$40 decreased by 15%: 0.85 · 40 = <b>$34</b>.</p>`)}`],
['Finding the percent change',`<p><code>percent change = (change ÷ original) × 100%</code></p>${ex(`<p>A plant grows from 20 cm to 26 cm. Change = 6. 6 ÷ 20 = 0.30 → <b>30% increase</b>.</p>`)}`],
['Watch the original',`<p>Always divide by the <b>original</b> (starting) amount, not the new one. Going from 50 to 40 is a 20% decrease (10 ÷ 50), but going from 40 to 50 is a 25% increase (10 ÷ 40).</p>${key('Multiplier trick: +p% → × (1 + p/100); −p% → × (1 − p/100).')}`]],
g:[
()=>{const o=P([20,40,50,60,80,120,200,250]),p=P([10,15,20,25,30,40,50]);return num(`A price of $${o} increases by ${p}%. What is the new price?`,o*(1+p/100),`New = ${o} × ${1+p/100} = $${M(o*(1+p/100))}.`,{pre:'$',tol:.005})},
()=>{const o=P([20,40,50,60,80,120,200,250]),p=P([10,15,20,25,30,40,60]);return num(`A population of ${o} decreases by ${p}%. What is the new population?`,o*(1-p/100),`New = ${o} × ${RD(1-p/100)} = ${M(o*(1-p/100))}.`)},
()=>{const o=P([20,25,40,50,80]),p=P([10,20,25,30,40,50,60]);const n=o*(1+p/100);return num(`A value goes from ${o} to ${M(n)}. What is the percent increase?`,p,`Change = ${M(n-o)}. ${M(n-o)} ÷ ${o} = ${p/100} = ${p}%.`,{post:'%'})},
()=>{const o=P([20,40,50,80,200]),p=P([10,20,25,30,40,75]);const n=o*(1-p/100);return num(`A value drops from ${o} to ${M(n)}. What is the percent decrease?`,p,`Change = ${M(o-n)}. ${M(o-n)} ÷ ${o} = ${p/100} = ${p}%.`,{post:'%'})},
bank([
['Which expression shows a 30% increase of x?','1.30x',['0.30x','0.70x','x + 30'],'Increase by 30%: 100% + 30% = 130% = 1.30x.'],
['Which expression shows a 12% decrease of x?','0.88x',['0.12x','1.12x','x − 12'],'Decrease by 12%: 100% − 12% = 88% = 0.88x.'],
['A shirt goes from $20 to $25. Then from $25 back to $20. Which is true?','The increase was 25% and the decrease was 20%',['Both were 25%','Both were 20%','The increase was 20% and the decrease was 25%'],'Up: 5 ÷ 20 = 25%. Down: 5 ÷ 25 = 20%. The original changes!'],
['Multiplying by 0.6 is the same as…','a 40% decrease',['a 60% decrease','a 60% increase','a 6% decrease'],'0.6 = 60% of the original, which is 100% − 40%.']]),
]},
{t:'Tax, Tip, Discount & Markup',cards:[
['Adding on: tax, tip, markup',`<p><b>Sales tax</b>, a <b>tip</b>, and a store's <b>markup</b> all add a percent to a price.</p>${ex(`<p>$60 dinner with an 18% tip: tip = 0.18 · 60 = $10.80. Total = <b>$70.80</b> (or 1.18 · 60).</p>`)}`],
['Taking off: discount',`<p>A <b>discount</b> (sale) subtracts a percent.</p>${ex(`<p>A $45 jacket is 20% off: 0.80 · 45 = <b>$36</b>.</p>`)}`],
['Commission',`<p>A <b>commission</b> is pay that is a percent of sales. A 6% commission on $2,500 in sales is 0.06 · 2500 = <b>$150</b>.</p><p>To find a tax <i>rate</i>: tax ÷ price. $3 tax on $50 → 3 ÷ 50 = 6%.</p>${key('Find the percent of the price, then add or subtract — or use one multiplier.')}`]],
g:[
()=>{const p=P([20,30,40,45,60,80]),t=P([5,6,7,8]);return num(`A $${p} item has ${t}% sales tax. What is the total cost?`,p*(1+t/100),`Tax = ${t/100} × ${p} = ${D(p*t/100)}. Total = ${D(p*(1+t/100))}.`,{pre:'$',show:D(p*(1+t/100)),tol:.005})},
()=>{const p=P([24,30,40,50,60,80]),d=P([10,15,20,25,30,40]);return num(`A $${p} game is ${d}% off. What is the sale price?`,p*(1-d/100),`Pay ${100-d}%: ${RD(1-d/100)} × ${p} = ${D(p*(1-d/100))}.`,{pre:'$',show:D(p*(1-d/100)),tol:.005})},
()=>{const b=P([20,30,40,50,60]),t=P([15,18,20]);return num(`A meal costs $${b}. You leave a ${t}% tip. How much is the tip?`,b*t/100,`${t/100} × ${b} = ${D(b*t/100)}.`,{pre:'$',show:D(b*t/100),tol:.005})},
()=>{const c=P([10,20,25,40,50]),m=P([20,40,50,60,75,100]);return num(`A store buys a lamp for $${c} and marks it up ${m}%. What is the selling price?`,c*(1+m/100),`Markup = ${m/100} × ${c} = ${D(c*m/100)}. Price = ${D(c*(1+m/100))}.`,{pre:'$',show:D(c*(1+m/100)),tol:.005})},
()=>{const s=P([1000,1500,2000,2500,4000]),r=P([3,4,5,6,8,10]);return num(`A salesperson earns a ${r}% commission. She sells $${M(s)} of products. How much commission does she earn?`,s*r/100,`${r/100} × ${s} = ${D(s*r/100)}.`,{pre:'$',show:D(s*r/100),tol:.005})},
()=>{const p=P([20,40,50,80]),r=P([5,6,7,8]);return num(`The tax on a $${p} purchase is ${D(p*r/100)}. What is the tax rate?`,r,`${M(p*r/100)} ÷ ${p} = ${r/100} = ${r}%.`,{post:'%'})},
()=>{const p=P([40,50,80,100]),d=P([20,25]),t=P([5,8]);const v=p*(1-d/100)*(1+t/100);return num(`A $${p} pair of shoes is ${d}% off, then ${t}% tax is added to the sale price. What is the total?`,v,`Sale price: ${RD(1-d/100)} × ${p} = ${D(p*(1-d/100))}. With tax: ${RD(1+t/100)} × ${M(p*(1-d/100))} = ${D(v)}.`,{pre:'$',show:D(v),tol:.006})},
]},
{t:'Percent Error & Simple Interest',cards:[
['Percent error',`<p><b>Percent error</b> tells how far off an estimate or measurement is, compared to the actual value.</p><p><code>percent error = |estimate − actual| ÷ actual × 100%</code></p>${ex(`<p>You guess 45 jelly beans; there are 50. Error = 5. 5 ÷ 50 = <b>10%</b>.</p>`)}`],
['Simple interest',`<p>Money in a savings account (or a loan) earns <b>interest</b>. Simple interest: <code>I = P · r · t</code> where P = principal (starting amount), r = yearly rate as a decimal, t = years.</p>${ex(`<p>$500 at 4% for 3 years: I = 500 · 0.04 · 3 = <b>$60</b>. Total balance = $560.</p>`)}`],
['Putting it together',`<p>Percent problems all use the same idea: <b>part = percent × whole</b>. Name what is the whole, what is the part, and what is the percent.</p>${key('Percent error always divides by the actual (correct) value.')}`]],
g:[
()=>{const a=P([20,25,40,50,80,200]),p=P([5,10,20,25]);const e=a*(1+(Math.random()<.5?1:-1)*p/100);return num(`Max estimated ${M(e)}, but the actual value was ${a}. What is the percent error?`,p,`|${M(e)} − ${a}| = ${M(Math.abs(e-a))}. ${M(Math.abs(e-a))} ÷ ${a} = ${p/100} = ${p}%.`,{post:'%'})},
()=>{const P0=P([200,300,500,800,1000,1200]),r=P([2,3,4,5,6]),t=R(2,5);return num(`$${M(P0)} is saved at ${r}% simple interest per year for ${t} years. How much interest is earned?`,P0*r/100*t,`I = ${P0} × ${r/100} × ${t} = ${D(P0*r*t/100)}.`,{pre:'$',show:D(P0*r*t/100),tol:.005})},
()=>{const P0=P([400,500,600,1000]),r=P([3,4,5]),t=R(2,4);return num(`$${P0} is invested at ${r}% simple interest for ${t} years. What is the total balance at the end?`,P0*(1+r/100*t),`I = ${P0} × ${r/100} × ${t} = $${M(P0*r*t/100)}. Balance = ${D(P0*(1+r*t/100))}.`,{pre:'$',show:D(P0*(1+r*t/100)),tol:.005})},
()=>{const P0=P([200,400,500,1000]),r=P([2,4,5]),t=P([2,3,4]);const I=P0*r*t/100;return num(`An account earned $${M(I)} of simple interest on $${P0} over ${t} years. What was the yearly rate?`,r,`r = I ÷ (P · t) = ${M(I)} ÷ (${P0} × ${t}) = ${r/100} = ${r}%.`,{post:'%'})},
bank([
['A scale shows 98 g for an object that really weighs 100 g. What is the percent error?','2%',['98%','0.2%','20%'],'|98 − 100| ÷ 100 = 0.02 = 2%.'],
['In I = P·r·t, what does P stand for?','The starting amount (principal)',['The percent','The profit','The price per year'],'P is the principal: the money you start with.'],
['To use 6% in a formula, you write r as…','0.06',['6','0.6','60'],'6% = 6 ÷ 100 = 0.06.']]),
]},
]});
