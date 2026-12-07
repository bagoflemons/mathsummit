// ===== MATH 7 PLUS — Units 1–4 =====
U({id:'m7u1',c:'m7',n:1,t:'Measuring Circles',blurb:'Circumference, area, and composite circle problems.',L:[
{t:'Circumference',cards:[
['Parts of a circle',`<p>The <b>radius</b> (r) goes from the center to the edge. The <b>diameter</b> (d) goes all the way across through the center, so <code>d = 2r</code>.</p>${CI('r = 5')}<p>The <b>circumference</b> (C) is the distance around the circle.</p>`],
['The number π',`<p>For every circle, C ÷ d is the same number, called <b>pi</b> (π ≈ 3.14159…). So:</p>${key('<code>C = πd</code> &nbsp;or&nbsp; <code>C = 2πr</code>')}${ex(`<p>A wheel with diameter 20 in: C = π · 20 ≈ 3.14 · 20 = <b>62.8 in</b></p>`)}`],
['Working backward',`<p>If you know C, divide by π to get d: <code>d = C ÷ π</code>.</p>${ex(`<p>C = 31.4 cm → d = 31.4 ÷ 3.14 = 10 cm → r = 5 cm.</p>`)}<p>Answers can also be left in terms of π: a circle with r = 4 has C = 8π.</p>`]],
g:[
()=>{const d=R(2,30);return num(`A circle has a diameter of ${d} cm. Find its circumference. Use 3.14 for π and round to the nearest tenth.`,r1(3.14*d),`C = πd ≈ 3.14 × ${d} = ${M(r2(3.14*d))} ≈ ${M(r1(3.14*d))} cm.`,{tol:.11})},
()=>{const r=R(2,15);return num(`A circle has a radius of ${r} m. Find its circumference. Use 3.14 for π and round to the nearest tenth.`,r1(6.28*r),`C = 2πr ≈ 2 × 3.14 × ${r} = ${M(r1(6.28*r))} m.`,{tol:.11,fig:CI('r = '+r)})},
()=>{const d=R(3,20);return num(`A circle's circumference is ${M(r2(3.14*d))} in. What is its diameter? (π ≈ 3.14)`,d,`d = C ÷ π = ${M(r2(3.14*d))} ÷ 3.14 = ${d} in.`,{tol:.05})},
()=>{const r=R(2,12);return mc(`What is the exact circumference of a circle with radius ${r}?`,`${2*r}π`,[`${r}π`,`${r*r}π`,`${4*r}π`],`C = 2πr = 2 · π · ${r} = ${2*r}π.`)},
bank([
['The diameter of a circle is always…','twice the radius',['half the radius','equal to the radius','π times the radius'],'d = 2r.'],
['Which is closest to π?','3.14',['3.41','22','1.57'],'π ≈ 3.14159…'],
['For any circle, circumference ÷ diameter equals…','π',['2','the radius','the area'],'That constant ratio is the definition of π.'],
['If the diameter of a circle doubles, the circumference…','doubles',['stays the same','quadruples','halves'],'C = πd is proportional to d.']]),
()=>{const d=P([20,24,26,28]),n=P([10,50,100]);return num(`A bike wheel has a diameter of ${d} in. About how far does the bike travel in ${n} full turns? Use 3.14; round to the nearest inch.`,Math.round(3.14*d*n),`One turn = C = 3.14 × ${d} = ${M(r2(3.14*d))} in. ${n} turns ≈ ${M(Math.round(3.14*d*n))} in.`,{tol:1.01})},
]},
{t:'Area of a Circle',cards:[
['The formula',`<p>Cut a circle into thin wedges and rearrange them: they form a shape close to a rectangle with height r and width half the circumference (πr). So:</p>${key('<code>A = πr²</code>')}`],
['Using it',`${ex(`<p>r = 6 cm: A = π · 6² = 36π ≈ 3.14 · 36 = <b>113.04 cm²</b></p>`)}${ex(`<p>d = 10 m → r = 5 m: A = 25π ≈ <b>78.5 m²</b></p>`)}<p>Area is measured in <b>square</b> units.</p>`],
['Don’t mix them up',`<p>Circumference (distance around, units) uses r once: 2πr. Area (space inside, square units) uses r twice: πr². If a problem gives the diameter, halve it first for area!</p>`]],
g:[
()=>{const r=R(2,12);return num(`Find the area of a circle with radius ${r} cm. Use 3.14 for π; round to the nearest tenth.`,r1(3.14*r*r),`A = πr² ≈ 3.14 × ${r}² = 3.14 × ${r*r} = ${M(r2(3.14*r*r))} cm².`,{tol:.11,fig:CI('r = '+r)})},
()=>{const d=2*R(2,10);return num(`Find the area of a circle with diameter ${d} ft. Use 3.14 for π; round to the nearest tenth.`,r1(3.14*d*d/4),`r = ${d/2}. A = 3.14 × ${d/2}² = 3.14 × ${d*d/4} = ${M(r2(3.14*d*d/4))} ft².`,{tol:.11,fig:CI('d = '+d,1)})},
()=>{const r=R(2,15);return mc(`What is the exact area of a circle with radius ${r}?`,`${r*r}π`,[`${2*r}π`,`${r}π`,`${2*r*r}π`],`A = πr² = π · ${r}² = ${r*r}π.`)},
()=>{const r=R(2,10);return num(`A circle's area is ${r*r}π square units. What is its radius?`,r,`πr² = ${r*r}π, so r² = ${r*r} and r = ${r}.`)},
bank([
['If the radius of a circle doubles, its area…','is multiplied by 4',['doubles','stays the same','is multiplied by 8'],'A = πr². Doubling r gives π(2r)² = 4πr².'],
['Area is measured in…','square units',['units','cubic units','degrees'],'Area covers a flat region, so it uses square units.'],
['A circle has radius 3. Which is its area?','9π',['6π','3π','18π'],'A = π·3² = 9π.']]),
()=>{const r=R(3,10);return num(`A circular garden has radius ${r} m. What is the area of half the garden? Use 3.14; round to the nearest tenth.`,r1(3.14*r*r/2),`Full area = 3.14 × ${r*r} = ${M(r2(3.14*r*r))}. Half = ${M(r1(3.14*r*r/2))} m².`,{tol:.11})},
]},
{t:'Circle Problems & Composite Shapes',cards:[
['Semicircles and quarter circles',`<p>A <b>semicircle</b> is half a circle: area ${FH(1,2)}πr². Its perimeter is half the circumference <b>plus</b> the diameter (the straight edge).</p>${ex(`<p>Semicircle with d = 10: curved part = ${FH(1,2)} · 3.14 · 10 = 15.7. Perimeter = 15.7 + 10 = <b>25.7</b></p>`)}`],
['Rings and cut-outs',`<p>Find the big area, then subtract the hole. A ring with outer r = 5 and inner r = 3: 25π − 9π = <b>16π ≈ 50.24</b></p>`],
['Combining shapes',`<p>Break a figure into rectangles, triangles, and circle parts. Add areas that are joined; subtract areas that are removed.</p>${key('Perimeter: only trace the outside edge. Area: everything inside.')}`]],
g:[
()=>{const d=2*R(2,10);return num(`A semicircle has diameter ${d} cm. Find its perimeter (curved edge + straight edge). Use 3.14; round to the nearest tenth.`,r1(3.14*d/2+d),`Curved: ${FH(1,2)} × 3.14 × ${d} = ${M(r2(3.14*d/2))}. Plus diameter ${d}: ${M(r1(3.14*d/2+d))} cm.`,{tol:.11})},
()=>{const R1=R(5,10),r=R(2,R1-1);return mc(`A ring has outer radius ${R1} and inner radius ${r}. What is its exact area?`,`${R1*R1-r*r}π`,[`${(R1-r)**2}π`,`${R1*R1+r*r}π`,`${2*(R1-r)}π`],`Big circle ${R1*R1}π minus hole ${r*r}π = ${R1*R1-r*r}π.`)},
()=>{const r=R(2,10);return num(`Find the area of a quarter circle with radius ${r}. Use 3.14; round to the nearest tenth.`,r1(3.14*r*r/4),`${FH(1,4)} × 3.14 × ${r*r} = ${M(r1(3.14*r*r/4))}.`,{tol:.11})},
()=>{const s=2*R(2,6);return num(`A square has side ${s}. A semicircle sits on one side, with that side as its diameter. Find the total area. Use 3.14; round to the nearest tenth.`,r1(s*s+3.14*(s/2)**2/2),`Square: ${s*s}. Semicircle: ${FH(1,2)} × 3.14 × ${s/2}² = ${M(r2(3.14*(s/2)**2/2))}. Total ≈ ${M(r1(s*s+3.14*(s/2)**2/2))}.`,{tol:.11})},
()=>{const s=2*R(3,8);return num(`The largest possible circle is cut from a square with side ${s} in. How much area is left over? Use 3.14; round to the nearest tenth.`,r1(s*s-3.14*(s/2)**2),`Square: ${s*s}. Circle (r = ${s/2}): 3.14 × ${(s/2)**2} = ${M(r2(3.14*(s/2)**2))}. Left over ≈ ${M(r1(s*s-3.14*(s/2)**2))} in².`,{tol:.11})},
bank([
['Which measurement tells how much fence goes around a circular pool?','Circumference',['Area','Radius','Diameter'],'Fencing goes around the edge: circumference.'],
['Which measurement tells how much cover is needed for the top of a circular pool?','Area',['Circumference','Diameter','Radius'],'The cover fills the surface: area.'],
['A pizza has diameter 12 in. Another has diameter 6 in. How many small pizzas equal one large pizza in area?','4',['2','3','6'],'Radius 6 vs 3: area ratio (6/3)² = 4.']]),
]},
]});

U({id:'m7u2',c:'m7',n:2,t:'Expressions, Equations & Inequalities',blurb:'Two-step equations, writing equations, inequalities, and equivalent expressions.',L:[
{t:'Two-Step Equations',cards:[
['Undo in reverse order',`<p>In <code>3x + 5 = 26</code>, x was multiplied by 3, then 5 was added. Undo in reverse: subtract 5, then divide by 3.</p>${ex(`<p>3x + 5 = 26<br>3x = 21 (subtract 5)<br>x = 7 (divide by 3)</p>`)}`],
['With negatives and decimals',`${ex(`<p>−4x − 7 = 13<br>−4x = 20 (add 7)<br>x = −5 (divide by −4)</p>`)}${ex(`<p>0.5x + 1.2 = 4.7 → 0.5x = 3.5 → x = 7</p>`)}`],
['Check it',`<p>Always substitute back: 3(7) + 5 = 26 ✓</p>${key('Undo addition/subtraction first, then multiplication/division.')}`]],
g:[
()=>{const a=R(2,9),b=RN(-15,15),x=RN(-10,12);return num(`Solve: <code>${a}x ${SG(b)} ${Math.abs(b)} = ${M(a*x+b)}</code>`,x,`${b<0?'Add':'Subtract'} ${Math.abs(b)}: ${a}x = ${M(a*x)}. Divide by ${a}: x = ${M(x)}.`)},
()=>{const a=R(2,9),b=RN(-12,12),x=RN(-10,10);return num(`Solve: <code>−${a}x ${SG(b)} ${Math.abs(b)} = ${M(-a*x+b)}</code>`,x,`${b<0?'Add':'Subtract'} ${Math.abs(b)}: −${a}x = ${M(-a*x)}. Divide by −${a}: x = ${M(x)}.`)},
()=>{const a=P([0.5,1.5,2.5,0.2]),b=r1(R(1,30)/10),x=R(2,12);return num(`Solve: <code>${M(a)}x + ${M(b)} = ${M(r2(a*x+b))}</code>`,x,`Subtract ${M(b)}: ${M(a)}x = ${M(r2(a*x))}. Divide by ${M(a)}: x = ${x}.`)},
()=>{const d=P([2,3,4,5]),b=R(1,9),x=d*RN(-6,8);return num(`Solve: <code>x/${d} + ${b} = ${M(x/d+b)}</code>`,x,`Subtract ${b}: x/${d} = ${M(x/d)}. Multiply by ${d}: x = ${M(x)}.`)},
()=>{const a=R(2,6),b=R(1,10),x=R(1,9),v=P([x,x+1,-x]);return yn(`Is <code>x = ${M(v)}</code> a solution of <code>${a}x − ${b} = ${a*x-b}</code>?`,v===x,`${a}(${M(v)}) − ${b} = ${M(a*v-b)}. ${a*v-b===a*x-b?'It matches.':'That is not '+(a*x-b)+'.'}`)},
()=>{const a=R(2,9),b=R(2,20);return mc(`Which is the FIRST step to solve <code>${a}x + ${b} = ${a*3+b}</code>?`,`Subtract ${b} from both sides`,[`Divide both sides by ${a}`,`Add ${b} to both sides`,`Multiply both sides by ${a}`],`Undo the addition first: subtract ${b}. Then divide by ${a}.`)},
]},
{t:'Writing Equations & p(x + q) = r',cards:[
['Two forms',`<p><code>px + q = r</code>: "p groups of x, plus q more."<br><code>p(x + q) = r</code>: "p groups, each one x + q."</p>${ex(`<p>6 friends each pay for a ticket plus a $3 snack and spend $72 total: 6(x + 3) = 72 → x + 3 = 12 → x = 9.</p>`)}`],
['Solving p(x + q) = r',`<p>Two ways: divide by p first, or distribute first.</p>${ex(`<p>4(x − 2) = 28<br>Way 1: x − 2 = 7 → x = 9<br>Way 2: 4x − 8 = 28 → 4x = 36 → x = 9</p>`)}`],
['Reading stories',`<p>Ask: what is the unknown? Is a number added to each item (parentheses), or once (no parentheses)?</p>${key('"Each" often signals parentheses: p(x + q).')}`]],
g:[
()=>{const p=R(2,9),q=RN(-8,10),x=RN(-6,12);return num(`Solve: <code>${p}(x ${SG(q)} ${Math.abs(q)}) = ${M(p*(x+q))}</code>`,x,`Divide by ${p}: x ${SG(q)} ${Math.abs(q)} = ${M(x+q)}. Then x = ${M(x)}.`)},
()=>{const n=R(3,8),s=R(2,6),c=R(5,15);return mc(`${n} students each buy a T-shirt costing x dollars plus a $${s} sticker. They spend $${n*(c+s)}. Which equation fits?`,`${n}(x + ${s}) = ${n*(c+s)}`,[`${n}x + ${s} = ${n*(c+s)}`,`x + ${n*s} = ${n}`,`${s}(x + ${n}) = ${n*(c+s)}`],`Each student pays x + ${s}, and there are ${n} students: ${n}(x + ${s}) = ${n*(c+s)}. So x = ${c}.`)},
()=>{const f=R(10,30),r=R(2,8),h=R(2,8);return mc(`A kayak rental costs $${f} plus $${r} per hour. Mia paid $${f+r*h}. Which equation finds h?`,`${r}h + ${f} = ${f+r*h}`,[`${r}(h + ${f}) = ${f+r*h}`,`${f}h + ${r} = ${f+r*h}`,`h + ${f+r} = ${f+r*h}`],`$${r} each hour, plus a one-time $${f}: ${r}h + ${f} = ${f+r*h}. h = ${h}.`)},
()=>{const f=R(10,30),r=R(2,8),h=R(2,9);return num(`A gym charges $${f} to join plus $${r} per class. Leo spent $${f+r*h}. How many classes did he take?`,h,`${r}c + ${f} = ${f+r*h} → ${r}c = ${r*h} → c = ${h}.`)},
()=>{const w=R(3,9),p=2*(w+R(3,9));const l=p/2-w;return num(`A rectangle's perimeter is ${p} cm. Its width is ${w} cm. Solve <code>2(l + ${w}) = ${p}</code> for the length.`,l,`Divide by 2: l + ${w} = ${p/2}. Then l = ${l} cm.`)},
()=>{const p=R(2,6),q=R(2,9),x=R(2,10);return num(`Solve: <code>−${p}(x − ${q}) = ${M(-p*(x-q))}</code>`,x,`Divide by −${p}: x − ${q} = ${M(x-q)}. So x = ${x}.`)},
]},
{t:'Solving Inequalities',cards:[
['Same steps, one twist',`<p>Solve inequalities just like equations. But when you <b>multiply or divide by a negative number, flip the inequality sign</b>.</p>${ex(`<p>−3x > 12 → divide by −3 and flip → x &lt; −4</p>`)}<p>Why? 2 &lt; 5, but −2 &gt; −5. Multiplying by a negative reverses order.</p>`],
['Two-step inequalities',`${ex(`<p>2x − 5 ≤ 11 → 2x ≤ 16 → x ≤ 8</p>`)}${NL({min:3,max:13,ray:{x:8,dir:'<',open:false}})}<p>Closed circle at 8 (included), shaded left.</p>`],
['Word problems',`<p>"At least" → ≥, "at most / no more than" → ≤, "more than" → &gt;, "less than / fewer than" → &lt;.</p>${ex(`<p>You have $40 and tickets cost $6. How many tickets? 6t ≤ 40 → t ≤ 6.67 → at most <b>6</b> tickets.</p>`)}${key('Divide by a negative → flip the sign!')}`]],
g:[
()=>{const a=R(2,8),b=RN(-10,10),x=RN(-6,8),s=P(['<','>','≤','≥']);return mc(`Solve: <code>${a}x ${SG(b)} ${Math.abs(b)} ${s} ${M(a*x+b)}</code>`,`x ${s} ${M(x)}`,[`x ${({'<':'>','>':'<','≤':'≥','≥':'≤'})[s]} ${M(x)}`,`x ${s} ${M(a*x)}`,`x ${s} ${M(-x)}`],`${b<0?'Add':'Subtract'} ${Math.abs(b)}: ${a}x ${s} ${M(a*x)}. Divide by ${a} (positive, no flip): x ${s} ${M(x)}.`)},
()=>{const a=R(2,8),b=RN(-10,10),x=RN(-6,8),s=P(['<','>','≤','≥']);const f=({'<':'>','>':'<','≤':'≥','≥':'≤'})[s];return mc(`Solve: <code>−${a}x ${SG(b)} ${Math.abs(b)} ${s} ${M(-a*x+b)}</code>`,`x ${f} ${M(x)}`,[`x ${s} ${M(x)}`,`x ${f} ${M(-x)}`,`x ${s} ${M(-x)}`],`${b<0?'Add':'Subtract'} ${Math.abs(b)}: −${a}x ${s} ${M(-a*x)}. Divide by −${a} and FLIP: x ${f} ${M(x)}.`)},
()=>{const c=R(-4,4),dir=P(['>','<']),incl=Math.random()<.5;const s=dir==='>'?(incl?'≥':'>'):(incl?'≤':'<');return mc(`Which graph shows <code>x ${s} ${M(c)}</code>?`,`${incl?'Closed':'Open'} circle at ${M(c)}, shaded ${dir==='>'?'right':'left'}`,[`${incl?'Open':'Closed'} circle at ${M(c)}, shaded ${dir==='>'?'right':'left'}`,`${incl?'Closed':'Open'} circle at ${M(c)}, shaded ${dir==='>'?'left':'right'}`,`${incl?'Open':'Closed'} circle at ${M(c)}, shaded ${dir==='>'?'left':'right'}`],`${incl?'≤/≥ include the endpoint → closed circle.':'< / > do not include the endpoint → open circle.'} ${dir==='>'?'Greater → right.':'Less → left.'}`)},
()=>{const m=R(30,90),p=P([4,5,6,7,8,9]);const n=Math.floor(m/p);return num(`You have $${m}. Each book costs $${p}. What is the greatest number of books you can buy?`,n,`${p}b ≤ ${m} → b ≤ ${M(r2(m/p))}. You can only buy whole books: ${n}.`)},
()=>{const g=R(60,90),now=R(10,40),r=R(3,8);const n=Math.ceil((g-now)/r);return num(`Sam has saved $${now} and saves $${r} each week. What is the fewest weeks until he has at least $${g}?`,n,`${now} + ${r}w ≥ ${g} → ${r}w ≥ ${g-now} → w ≥ ${M(r2((g-now)/r))}. Round up to whole weeks: ${n}.`)},
bank([
['When do you flip the inequality sign?','When multiplying or dividing both sides by a negative',['When adding a negative','Whenever there is a negative number','When subtracting'],'Only multiplying or dividing by a negative reverses the order.'],
['"You must be at least 13 to join." Which inequality?','a ≥ 13',['a > 13','a ≤ 13','a < 13'],'"At least" includes 13: a ≥ 13.'],
['Which value is a solution to −2x < 6?','0',['−3','−5','−10'],'Divide by −2 and flip: x > −3. Only 0 is greater than −3.']]),
]},
{t:'Equivalent Expressions',cards:[
['Distributing negatives',`<p>Distribute the sign too: <code>−3(x − 4) = −3x + 12</code>. A minus in front of parentheses changes every sign inside: <code>−(2x − 5) = −2x + 5</code>.</p>`],
['Combining like terms',`${ex(`<p>5x − 3 − 2(x − 4)<br>= 5x − 3 − 2x + 8<br>= <b>3x + 5</b></p>`)}`],
['Factoring',`<p>Pull out a common factor: <code>6x − 15 = 3(2x − 5)</code>. You can also factor out a negative: <code>−4x − 8 = −4(x + 2)</code>.</p>${key('Subtracting an expression? Distribute the minus to every term.')}`]],
g:[
()=>{const a=R(2,9),b=R(1,9);return mc(`Which is equivalent to <code>−${a}(x − ${b})</code>?`,`−${a}x + ${a*b}`,[`−${a}x − ${a*b}`,`−${a}x − ${b}`,`${a}x + ${a*b}`],`−${a} · x = −${a}x and −${a} · (−${b}) = +${a*b}.`)},
()=>{const a=R(3,9),b=R(1,9),c=R(2,5),d=R(1,9);return mc(`Simplify: <code>${a}x + ${b} − ${c}(x + ${d})</code>`,LIN(a-c,b-c*d),[LIN(a-c,b+c*d),LIN(a+c,b-c*d),LIN(a-c,b-d)],`Distribute: ${a}x + ${b} − ${c}x − ${c*d}. Combine: ${LIN(a-c,b-c*d)}.`)},
()=>{const a=R(2,9),b=R(2,9),c=R(1,9),d=R(1,9);return mc(`Simplify: <code>(${a}x + ${c}) − (${b}x − ${d})</code>`,LIN(a-b,c+d),[LIN(a-b,c-d),LIN(a+b,c+d),LIN(a-b,-c-d)],`Distribute the minus: ${a}x + ${c} − ${b}x + ${d} = ${LIN(a-b,c+d)}.`)},
()=>{const g=P([2,3,4,5,6]),a=R(2,5),b=R(1,7);if(GCD(a,b)!==1)return mc('Factor: 8x − 12','4(2x − 3)',['2(4x − 12)','4(2x − 12)','8(x − 4)'],'GCF 4.');return mc(`Factor completely: <code>${g*a}x − ${g*b}</code>`,`${g}(${T(a)} − ${b})`,[`${g}(${T(a)} + ${b})`,`${g}(${T(a)} − ${g*b})`,`${g*a}(x − ${b})`],`GCF = ${g}: ${g}·${a}x − ${g}·${b} = ${g}(${T(a)} − ${b}).`)},
()=>{const a=R(2,6),x=RN(-4,4),b=R(1,6);return num(`Evaluate <code>${a}(x − ${b}) + x</code> when <code>x = ${M(x)}</code>.`,a*(x-b)+x,`${a}(${M(x)} − ${b}) + (${M(x)}) = ${a}(${M(x-b)}) + (${M(x)}) = ${M(a*(x-b))} + (${M(x)}) = ${M(a*(x-b)+x)}.`)},
bank([
['Which is equivalent to −(4x − 9)?','−4x + 9',['−4x − 9','4x − 9','4x + 9'],'The minus changes both signs.'],
['Which is equivalent to 0.5(8x + 6)?','4x + 3',['4x + 6','8.5x + 6.5','4x + 12'],'0.5 · 8x = 4x and 0.5 · 6 = 3.'],
['A price p is increased by 20%. Which expression is NOT equivalent to the new price?','p + 20',['p + 0.2p','1.2p','(6/5)p'],'p + 0.2p = 1.2p = (6/5)p. Adding 20 dollars is different.']]),
]},
]});

U({id:'m7u3',c:'m7',n:3,t:'Angles, Triangles & Prisms',blurb:'Angle relationships, building triangles, volume and surface area.',L:[
{t:'Angle Relationships',cards:[
['Name the pairs',`<p><b>Complementary</b> angles add to <b>90°</b>. <b>Supplementary</b> angles add to <b>180°</b> (a straight line). <b>Vertical angles</b> are across from each other where two lines cross — they are <b>equal</b>.</p>${LA(55,'55°','x')}<p>Here x and 55° form a straight line: x = 180 − 55 = 125°.</p>`],
['Adjacent angles',`<p>Adjacent angles share a side and a vertex. Angles around a point add to <b>360°</b>.</p>`],
['Algebra with angles',`<p>Write an equation from the relationship.</p>${ex(`<p>Two angles are supplementary: (2x + 10)° and 70°. 2x + 10 + 70 = 180 → 2x = 100 → x = 50.</p>`)}${key('Complementary = 90°, supplementary = 180°, vertical = equal.')}`]],
g:[
()=>{const a=R(10,80);return num(`Two angles are complementary. One measures ${a}°. What is the other?`,90-a,`Complementary angles add to 90°: 90 − ${a} = ${90-a}°.`)},
()=>{const a=R(15,165);return num(`Find x.`,180-a,`The angles form a straight line, so they are supplementary: x = 180 − ${a} = ${180-a}°.`,{fig:LA(a,a+'°','x')})},
()=>{const a=R(20,160);return num(`Two lines intersect. One angle is ${a}°. What is its vertical angle?`,a,`Vertical angles are equal: ${a}°.`)},
()=>{const k=R(2,5),b=R(0,20),x=R(5,30);const ang=k*x+b;if(ang>=180)return num('(2x)° and 100° are supplementary. Find x.',40,'2x + 100 = 180 → x = 40');return num(`Angles of (${k}x + ${b})° and ${180-ang}° are supplementary. Find x.`,x,`${k}x + ${b} + ${180-ang} = 180 → ${k}x = ${k*x} → x = ${x}.`)},
()=>{const k=R(2,4),x=R(5,20),o=90-k*x;if(o<=0)return num('(3x)° and 30° are complementary. Find x.',20,'3x + 30 = 90 → x = 20');return num(`Angles of (${k}x)° and ${o}° are complementary. Find x.`,x,`${k}x + ${o} = 90 → ${k}x = ${k*x} → x = ${x}.`)},
()=>{const a=R(60,140),b=R(60,140),c=360-a-b;if(c<=0)return num('Three angles around a point are 100°, 120°, and x. Find x.',140,'360 − 220 = 140');return num(`Three angles meet at a point and fill all the way around. Two are ${a}° and ${b}°. Find the third.`,c,`Angles around a point add to 360°: 360 − ${a} − ${b} = ${c}°.`)},
]},
{t:'Building Triangles',cards:[
['Angle sum',`<p>The three angles of any triangle add to <b>180°</b>.</p>${ex(`<p>Angles 50° and 65° → third angle = 180 − 50 − 65 = 65°.</p>`)}`],
['Triangle inequality',`<p>Three lengths make a triangle only if <b>the two shorter sides add to more than the longest side</b>.</p>${ex(`<p>3, 4, 8: 3 + 4 = 7, which is not more than 8 → <b>no triangle</b>.<br>5, 6, 9: 5 + 6 = 11 > 9 → <b>yes</b>.</p>`)}`],
['Unique triangles',`<p>Some conditions give exactly one triangle: three side lengths (SSS), two sides and the angle between them (SAS), two angles and the side between them (ASA). Three angles alone can make many triangles of different sizes.</p>${key('Shorter + shorter > longest → it’s a triangle.')}`]],
g:[
()=>{const a=R(20,80),b=R(20,150-a);return num(`A triangle has angles of ${a}° and ${b}°. What is the third angle?`,180-a-b,`180 − ${a} − ${b} = ${180-a-b}°.`)},
()=>{let a=R(2,10),b=R(2,10),c=R(2,18);const s=[a,b,c].sort((x,y)=>x-y);const ok=s[0]+s[1]>s[2];return yn(`Can side lengths ${a}, ${b}, and ${c} form a triangle?`,ok,`Two shorter sides: ${s[0]} + ${s[1]} = ${s[0]+s[1]}. ${ok?'That is more than':'That is not more than'} ${s[2]}, so ${ok?'yes':'no'}.`)},
()=>{const a=R(3,12),b=R(3,12);return mc(`Two sides of a triangle are ${a} and ${b}. Which could be the third side?`,String(Math.abs(a-b)+1),[String(a+b),String(a+b+2),String(Math.abs(a-b))],`The third side must be between ${Math.abs(a-b)} and ${a+b} (not equal to either). ${Math.abs(a-b)+1} works.`)},
()=>{const x=R(10,40),k=2;const third=180-x-k*x;if(third<=0)return num('Angles x, 2x, 3x. Find x.',30,'6x = 180');return num(`A triangle has angles x°, ${k}x°, and ${third}°. Find x.`,x,`x + ${k}x + ${third} = 180 → ${k+1}x = ${180-third} → x = ${x}.`)},
bank([
['Which information makes exactly ONE triangle?','Side lengths 5, 6, and 7',['Angles 40°, 60°, 80°','Angles 90°, 90°, 0°','Side lengths 2, 3, 6'],'Three valid side lengths fix one triangle. Three angles alone allow many sizes.'],
['A triangle has two 45° angles. What is the third angle?','90°',['45°','60°','135°'],'180 − 45 − 45 = 90°.'],
['Can a triangle have two right angles?','No',['Yes','Only if it is large','Only if isosceles'],'Two right angles already sum to 180°, leaving 0° for the third.']]),
]},
{t:'Volume of Prisms & Cross Sections',cards:[
['Volume = base × height',`<p>For any prism, <code>V = Bh</code>, where <b>B</b> is the area of the base and <b>h</b> is the height (distance between the two bases).</p>${BX('8 cm','3 cm','5 cm')}<p>Rectangular prism: B = 8 · 3 = 24, V = 24 · 5 = <b>120 cm³</b>.</p>`],
['Triangular prisms',`<p>Base is a triangle: B = ${FH(1,2)}bh. A triangular prism with triangle base 6 and height 4, and length 10: B = 12, V = <b>120</b>.</p>`],
['Cross sections',`<p>Slicing a solid makes a 2D <b>cross section</b>. Slicing a rectangular prism parallel to its base gives a rectangle the same as the base. Slicing a cylinder parallel to its base gives a circle.</p>${key('Volume uses cubic units (cm³, ft³).')}`]],
g:[
()=>{const l=R(2,12),w=R(2,10),h=R(2,10);return num(`Find the volume of a rectangular prism ${l} by ${w} by ${h}.`,l*w*h,`V = ${l} × ${w} × ${h} = ${l*w*h}.`,{fig:BX(l,w,h)})},
()=>{const b=2*R(2,8),th=R(2,9),L=R(3,15);return num(`A triangular prism has a triangle base with base ${b} and height ${th}. The prism is ${L} long. What is its volume?`,b*th/2*L,`B = ${FH(1,2)} × ${b} × ${th} = ${b*th/2}. V = ${b*th/2} × ${L} = ${b*th/2*L}.`)},
()=>{const B=R(10,60),h=R(2,12);return num(`A prism's base has an area of ${B} cm². Its height is ${h} cm. Find its volume.`,B*h,`V = Bh = ${B} × ${h} = ${B*h} cm³.`)},
()=>{const l=R(3,10),w=R(3,10),h=R(2,10);return num(`A box has volume ${l*w*h} in³. Its base is ${l} in by ${w} in. What is its height?`,h,`${l*w*h} = ${l*w} × h → h = ${h} in.`)},
bank([
['A rectangular prism is sliced parallel to its base. The cross section is a…','rectangle',['triangle','circle','trapezoid always'],'It matches the rectangular base.'],
['A cylinder is sliced parallel to its base. The cross section is a…','circle',['rectangle','triangle','square'],'It matches the circular base.'],
['A square pyramid is sliced parallel to its base. The cross section is a…','smaller square',['triangle','rectangle the same size as the base','circle'],'Parallel to the square base gives a square, smaller toward the top.'],
['A cylinder is sliced straight down through its center (perpendicular to the base). The cross section is a…','rectangle',['circle','triangle','oval'],'A vertical slice through a cylinder makes a rectangle.']]),
]},
{t:'Surface Area of Prisms',cards:[
['Add up the faces',`<p><b>Surface area</b> is the total area of all the faces — like the wrapping paper needed to cover a box.</p>${ex(`<p>Box 5 × 3 × 2:<br>top &amp; bottom 2(5·3) = 30<br>front &amp; back 2(5·2) = 20<br>sides 2(3·2) = 12<br>SA = <b>62</b> square units</p>`)}`],
['Formula for rectangular prisms',`<p><code>SA = 2lw + 2lh + 2wh</code>. A cube with side s: <code>SA = 6s²</code>.</p>`],
['Triangular prisms',`<p>Two triangle bases + three rectangles. Use a net to keep track!</p>${key('Surface area → square units. Volume → cubic units.')}`]],
g:[
()=>{const l=R(2,10),w=R(2,8),h=R(2,8);return num(`Find the surface area of a rectangular prism ${l} × ${w} × ${h}.`,2*(l*w+l*h+w*h),`2(${l}·${w}) + 2(${l}·${h}) + 2(${w}·${h}) = ${2*l*w} + ${2*l*h} + ${2*w*h} = ${2*(l*w+l*h+w*h)}.`,{fig:BX(l,w,h)})},
()=>{const s=R(2,12);return num(`Find the surface area of a cube with side length ${s}.`,6*s*s,`SA = 6s² = 6 × ${s*s} = ${6*s*s}.`)},
()=>{const L=R(4,12);return num(`A triangular prism has right-triangle bases with legs 3 and 4 and hypotenuse 5. It is ${L} long. Find its surface area.`,12+12*L,`Two triangles: 2 × (${FH(1,2)}·3·4) = 12. Rectangles: (3 + 4 + 5) × ${L} = ${12*L}. SA = ${12+12*L}.`)},
()=>{const l=R(3,10),w=R(3,10),h=R(2,6);return num(`An open-top box (no lid) is ${l} × ${w} on the bottom and ${h} tall. How much cardboard covers its outside?`,l*w+2*l*h+2*w*h,`Bottom ${l*w} + front/back ${2*l*h} + sides ${2*w*h} = ${l*w+2*l*h+2*w*h}.`)},
bank([
['You need to know how much paint covers a box. Which do you find?','Surface area',['Volume','Perimeter','Height'],'Paint covers the faces: surface area.'],
['You need to know how much sand fills a box. Which do you find?','Volume',['Surface area','Perimeter','Area of the base only'],'Filling space is volume.'],
['How many faces does a rectangular prism have?','6',['4','5','8'],'Top, bottom, front, back, left, right.']]),
]},
]});

U({id:'m7u4',c:'m7',n:4,t:'Rigid Transformations & Congruence',blurb:'Translations, reflections, rotations, congruence, and angle facts.',L:[
{t:'Translations & Reflections',cards:[
['Rigid transformations',`<p>A <b>rigid transformation</b> moves a figure without changing its size or shape. The three types are <b>translations</b> (slides), <b>reflections</b> (flips), and <b>rotations</b> (turns). The new figure is the <b>image</b>, often labeled with primes: A → A′.</p>`],
['Translations',`<p>Slide every point the same way. Right a units and up b units: <code>(x, y) → (x + a, y + b)</code>.</p>${ex(`<p>A(2, −1) translated 3 left and 4 up → A′(−1, 3).</p>`)}`],
['Reflections',`<p>Across the <b>x-axis</b>: <code>(x, y) → (x, −y)</code>. Across the <b>y-axis</b>: <code>(x, y) → (−x, y)</code>.</p>${PL({pts:[[2,4,'A'],[-2,4,'A′'],[2,-4,'A″']]})}<p>A′ is the reflection across the y-axis; A″ is across the x-axis.</p>${key('Rigid transformations keep lengths and angle measures the same.')}`]],
g:[
()=>{const x=RN(-6,6),y=RN(-6,6),a=RN(-5,5),b=RN(-5,5);const d=`${Math.abs(a)} ${a>0?'right':'left'} and ${Math.abs(b)} ${b>0?'up':'down'}`;return mc(`Translate (${M(x)}, ${M(y)}) ${d}. Where is the image?`,`(${M(x+a)}, ${M(y+b)})`,[`(${M(x-a)}, ${M(y-b)})`,`(${M(x+b)}, ${M(y+a)})`,`(${M(x+a)}, ${M(y-b)})`],`Add ${M(a)} to x and ${M(b)} to y: (${M(x+a)}, ${M(y+b)}).`)},
()=>{const x=RN(-7,7),y=RN(-7,7),ax=P(['x','y']);const r=ax==='x'?[x,-y]:[-x,y];return mc(`Reflect (${M(x)}, ${M(y)}) across the ${ax}-axis.`,`(${M(r[0])}, ${M(r[1])})`,[`(${M(-r[0])}, ${M(-r[1])})`,`(${M(-x)}, ${M(-y)})`,`(${M(y)}, ${M(x)})`],`Across the ${ax}-axis, negate ${ax==='x'?'y':'x'}: (${M(r[0])}, ${M(r[1])}).`)},
()=>{const a=RN(-5,5),b=RN(-5,5);const x=RN(-5,5),y=RN(-5,5);return mc(`Point P(${M(x)}, ${M(y)}) moves to P′(${M(x+a)}, ${M(y+b)}). Which rule describes this translation?`,`(x, y) → (x ${SG(a)} ${Math.abs(a)}, y ${SG(b)} ${Math.abs(b)})`,[`(x, y) → (x ${SG(-a)} ${Math.abs(a)}, y ${SG(-b)} ${Math.abs(b)})`,`(x, y) → (x ${SG(b)} ${Math.abs(b)}, y ${SG(a)} ${Math.abs(a)})`,`(x, y) → (−x, y ${SG(b)} ${Math.abs(b)})`],`x changed by ${M(a)} and y changed by ${M(b)}.`)},
bank([
['Which does NOT change in a rigid transformation?','Side lengths and angle measures',['Position','Orientation always','Coordinates'],'Rigid motions preserve size and shape.'],
['Which transformation is a "flip"?','Reflection',['Translation','Rotation','Dilation'],'A reflection flips a figure over a line.'],
['A triangle is translated 4 units right. Its area…','stays the same',['increases by 4','doubles','decreases'],'Translations do not change size.']]),
()=>{const x=RN(-6,6),y=RN(-6,6);return mc(`Point A is reflected across the y-axis. Where is A′?`,`(${M(-x)}, ${M(y)})`,[`(${M(x)}, ${M(-y)})`,`(${M(-x)}, ${M(-y)})`,`(${M(y)}, ${M(x)})`],`A is (${M(x)}, ${M(y)}). Across the y-axis, negate x: (${M(-x)}, ${M(y)}).`,{fig:PL({pts:[[x,y,'A']]})})},
]},
{t:'Rotations & Congruence',cards:[
['Rotations about the origin',`<p>A <b>rotation</b> turns a figure around a center point.</p><ul><li>90° counterclockwise: <code>(x, y) → (−y, x)</code></li><li>180°: <code>(x, y) → (−x, −y)</code></li><li>90° clockwise (270° counterclockwise): <code>(x, y) → (y, −x)</code></li></ul>${ex(`<p>(3, 1) rotated 90° counterclockwise → (−1, 3).</p>`)}`],
['Congruence',`<p>Two figures are <b>congruent</b> (≅) if a sequence of rigid transformations moves one exactly onto the other. Congruent figures have equal corresponding sides and equal corresponding angles.</p>`],
['Checking congruence',`<p>If side lengths or angles differ, the figures are not congruent. If one is a stretched version, it is similar (next unit) but not congruent.</p>${key('Rigid moves → congruent. Same size AND same shape.')}`]],
g:[
()=>{const x=RN(-6,6),y=RN(-6,6);return mc(`Rotate (${M(x)}, ${M(y)}) 180° about the origin.`,`(${M(-x)}, ${M(-y)})`,[`(${M(-y)}, ${M(x)})`,`(${M(x)}, ${M(-y)})`,`(${M(y)}, ${M(-x)})`],`180° rotation: (x, y) → (−x, −y) = (${M(-x)}, ${M(-y)}).`)},
()=>{const x=RN(-6,6),y=RN(-6,6);if(x===y)return mc('Rotate (2, 5) 90° counterclockwise about the origin.','(−5, 2)',['(5, −2)','(−2, −5)','(2, −5)'],'(x, y) → (−y, x)');return mc(`Rotate (${M(x)}, ${M(y)}) 90° counterclockwise about the origin.`,`(${M(-y)}, ${M(x)})`,[`(${M(y)}, ${M(-x)})`,`(${M(-x)}, ${M(-y)})`,`(${M(-x)}, ${M(y)})`],`90° counterclockwise: (x, y) → (−y, x) = (${M(-y)}, ${M(x)}).`)},
()=>{const x=RN(-6,6),y=RN(-6,6);if(x===-y||x===y)return mc('Rotate (1, 4) 90° clockwise about the origin.','(4, −1)',['(−4, 1)','(−1, −4)','(1, −4)'],'(x, y) → (y, −x)');return mc(`Rotate (${M(x)}, ${M(y)}) 90° clockwise about the origin.`,`(${M(y)}, ${M(-x)})`,[`(${M(-y)}, ${M(x)})`,`(${M(-x)}, ${M(-y)})`,`(${M(x)}, ${M(-y)})`],`90° clockwise: (x, y) → (y, −x) = (${M(y)}, ${M(-x)}).`)},
bank([
['△ABC ≅ △DEF. AB = 7 cm. What is DE?','7 cm',['14 cm','3.5 cm','Cannot tell'],'Corresponding sides of congruent figures are equal: AB ↔ DE.'],
['Which sequence could show two figures are congruent?','A reflection followed by a translation',['A dilation by 2','A stretch then a rotation','Doubling all sides'],'Only rigid transformations (reflect, rotate, translate) preserve congruence.'],
['△PQR ≅ △XYZ and ∠Q = 48°. Which angle also measures 48°?','∠Y',['∠X','∠Z','∠R'],'Q corresponds to Y.'],
['Two squares have sides 4 and 5. Are they congruent?','No',['Yes','Only if rotated','Only if reflected'],'Different side lengths, so not the same size.',1]]),
]},
{t:'Parallel Lines & Triangle Angles',cards:[
['Transversals',`<p>When a line (transversal) crosses two <b>parallel</b> lines, it makes 8 angles.</p>${PT()}<ul><li><b>Corresponding</b> angles are equal (∠1 = ∠5).</li><li><b>Alternate interior</b> angles are equal (∠3 = ∠6).</li><li><b>Vertical</b> angles are equal (∠1 = ∠4).</li><li>Angles that form a line are <b>supplementary</b> (∠1 + ∠2 = 180°).</li></ul>`],
['Triangle angle sum',`<p>The angles in a triangle add to 180°. You can prove it with parallel lines!</p>`],
['Exterior angle',`<p>An <b>exterior angle</b> of a triangle equals the sum of the two remote interior angles.</p>${ex(`<p>Interior angles 40° and 75° → the exterior angle at the third vertex = 115°.</p>`)}${key('Parallel lines: angles are either equal or add to 180°.')}`]],
g:[
()=>{const a=R(100,145);const pairs=[[1,4,'vertical — equal',a],[1,5,'corresponding — equal',a],[1,8,'alternate exterior — equal',a],[1,2,'supplementary (a straight line)',180-a],[1,6,'∠6 makes a straight line with ∠5, and ∠5 = ∠1, so they are supplementary',180-a],[1,7,'∠7 = ∠3 (corresponding), and ∠3 is supplementary to ∠1',180-a]];const p=P(pairs);return num(`Lines m and n are parallel. ∠${p[0]} = ${a}°. What is ∠${p[1]}?`,p[3],`∠${p[0]} and ∠${p[1]}: ${p[2]}. So ∠${p[1]} = ${p[3]}°.`,{fig:PT()})},
()=>{const a=R(25,80),b=R(25,90);return num(`A triangle has interior angles ${a}° and ${b}°. What is the exterior angle at the third vertex?`,a+b,`Exterior angle = sum of the two remote interior angles: ${a} + ${b} = ${a+b}°.`)},
()=>{const x=R(10,30),a=R(30,60);const ext=2*x+a;return num(`An exterior angle of a triangle is ${ext}°. The two remote interior angles are ${a}° and (2x)°. Find x.`,x,`${a} + 2x = ${ext} → 2x = ${ext-a} → x = ${x}.`)},
bank([
['Parallel lines are cut by a transversal. Corresponding angles are…','equal',['supplementary','complementary','always 90°'],'Corresponding angles are congruent when lines are parallel.'],
['Alternate interior angles are 3x + 10 and 70. Find x.','20',['60','26.7','80'],'They are equal: 3x + 10 = 70 → x = 20.'],
['Same-side interior angles with parallel lines are…','supplementary',['equal','complementary','vertical'],'They add to 180°.']]),
()=>{const a=R(30,70),b=R(30,70);return num(`In a triangle, ∠A = ${a}° and ∠B = ${b}°. Find ∠C.`,180-a-b,`180 − ${a} − ${b} = ${180-a-b}°.`)},
]},
]});
