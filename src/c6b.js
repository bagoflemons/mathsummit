// ===== MATH 6 PLUS — Units 10–12 =====
U({id:'m6u10',c:'m6',n:10,t:'Rational Numbers',blurb:'Negatives, absolute value, inequalities, the coordinate plane, GCF and LCM.',L:[
{t:'Negative Numbers & Absolute Value',cards:[
['Below zero',`<p>Numbers less than zero are <b>negative</b>. They show temperatures below zero, depths below sea level, debts, and losses.</p>${NL({min:-5,max:5,pts:[{x:-3,lab:'−3'},{x:3,lab:'3'}]})}<p>−3 and 3 are <b>opposites</b>: the same distance from 0, on opposite sides.</p>`],
['Absolute value',`<p>The <b>absolute value</b> of a number is its distance from 0, so it is never negative. <code>|−8| = 8</code>, <code>|8| = 8</code>, <code>|0| = 0</code>.</p>${ex(`<p>A diver at −30 ft is 30 ft from sea level: |−30| = 30.</p>`)}`],
['Rational numbers',`<p>A <b>rational number</b> is any number that can be written as a fraction of integers: 5, −2, ${FH(3,4)}, −1.5, 0.333…  All of them have a spot on the number line.</p>${key('The opposite of a negative number is positive: −(−6) = 6.')}`]],
g:[
()=>{const a=RN(-40,40);return num(`What is |${M(a)}|?`,Math.abs(a),`Absolute value is distance from 0: |${M(a)}| = ${Math.abs(a)}.`)},
()=>{const a=RN(-25,25);return num(`What is the opposite of ${M(a)}?`,-a,`The opposite is the same distance from 0 on the other side: ${M(-a)}.`)},
()=>{const a=R(-6,6),lo=-8,hi=8;return num(`What number is marked by the point?`,a,`Count from 0. The point is at ${M(a)}.`,{fig:NL({min:lo,max:hi,pts:[{x:a,lab:'?'}]})})},
()=>{const d=P([0.5,1.5,2.5,-0.5,-1.5,-2.5,-3.5]);return num(`What number is marked by the point? (Decimal is fine.)`,d,`The point is halfway between ${M(Math.floor(d))} and ${M(Math.ceil(d))}: ${M(d)}.`,{fig:NL({min:-4,max:4,pts:[{x:d,lab:'?'}]})})},
bank([
['A submarine is 120 m below sea level. Which number represents its position?','−120',['120','|−120|','1.20'],'Below sea level is negative: −120.'],
['Which has the greatest absolute value?','−15',['12','−9','14'],'|−15| = 15 is the farthest from 0.'],
['What is −(−9)?','9',['−9','0','−18'],'The opposite of −9 is 9.'],
['Which number is rational?','All of these',['−7','3/8','0.25'],'Each can be written as a fraction of integers.',1],
['A bank balance of −$25 means…','You owe $25',['You have $25','You have $0','You earned $25'],'A negative balance means a debt of $25.']]),
()=>{const a=R(2,20);return mc(`Which two numbers have an absolute value of ${a}?`,`${a} and −${a}`,[`${a} and 0`,`−${a} only`,`${a} only`],`Both ${a} and −${a} are ${a} units from 0.`)},
]},
{t:'Comparing Numbers & Inequalities',cards:[
['Comparing',`<p>On a number line, numbers get <b>larger to the right</b>. So −2 > −7 (−2 is to the right), even though 7 > 2.</p>${NL({min:-8,max:2,pts:[{x:-7,lab:'−7'},{x:-2,lab:'−2'}]})}`],
['Inequalities with a variable',`<p><code>x > 3</code> means "x is any number greater than 3." Its graph uses an <b>open circle</b> at 3 (3 is not included) and shades to the right.</p>${NL({min:-2,max:8,ray:{x:3,dir:'>',open:true}})}<p><code>x ≤ −1</code> uses a <b>closed circle</b> (−1 is included) and shades left.</p>${NL({min:-6,max:4,ray:{x:-1,dir:'<',open:false}})}`],
['Ordering',`<p>To order a mix of numbers, place them on a number line. Example from least to greatest: −3.5, −1, ${FH(-1,2)}, 0, 2.</p>${key('Open circle: < or >. Closed circle: ≤ or ≥.')}`]],
g:[
()=>{let a=RN(-20,10),b=RN(-20,10);if(a===b)b=a-3;return mc(`Which statement is true?`,a>b?`${M(a)} > ${M(b)}`:`${M(a)} < ${M(b)}`,[a>b?`${M(a)} < ${M(b)}`:`${M(a)} > ${M(b)}`,`${M(a)} = ${M(b)}`],`${M(Math.max(a,b))} is farther right on the number line, so it is greater.`,{keep:1})},
()=>{const c=R(-4,4),dir=P(['>','<','≥','≤']);const open=dir==='>'||dir==='<';const r=dir==='>'||dir==='≥'?'>':'<';const opts=['>','<','≥','≤'].map(d=>`x ${d} ${M(c)}`);return mc(`Which inequality matches the graph?`,`x ${dir} ${M(c)}`,opts,`The circle at ${M(c)} is ${open?'open (not included)':'closed (included)'}, and the shading goes ${r==='>'?'right (greater)':'left (less)'}: x ${dir} ${M(c)}.`,{fig:NL({min:c-5,max:c+5,ray:{x:c,dir:r,open}})})},
()=>{const c=R(-5,3);const vals=SH([c-2,c-1,c,c+1,c+3]);const ans=vals.filter(v=>v>c);return mc(`Which value is a solution to <code>x > ${M(c)}</code>?`,M(ans[0]),[c,c-1,c-2].map(M),`A solution must be greater than ${M(c)}. ${M(ans[0])} works; ${M(c)} itself does not (> not ≥).`)},
()=>{const ns=SH([R(-9,-5),R(-4,-1),0,R(1,5)]),s=ns.slice().sort((a,b)=>a-b);return mc(`Order from least to greatest: ${ns.map(M).join(', ')}`,s.map(M).join(', '),[s.slice().reverse().map(M).join(', '),[s[1],s[0],s[2],s[3]].map(M).join(', '),[s[0],s[2],s[1],s[3]].map(M).join(', ')],`Least means farthest left: ${s.map(M).join(' < ')}.`)},
bank([
['The temperature must stay below 5°C. Which inequality shows this?','t < 5',['t > 5','t ≤ −5','t ≥ 5'],'Below 5 means less than 5: t < 5.'],
['You must be at least 48 inches tall. Which inequality shows this?','h ≥ 48',['h > 48','h ≤ 48','h < 48'],'"At least" includes 48 itself: h ≥ 48.'],
['Which is greater: −0.5 or −0.25?','−0.25',['−0.5','They are equal'],'−0.25 is closer to 0, so it is farther right and greater.',1],
['Which is the least?','−3.7',['−3.2','−1','0.5'],'−3.7 is farthest left on the number line.']]),
()=>{const a=R(2,9),b=R(2,9);return mc(`Which is true?`,`−${a} ${-a>-b?'>':(a===b?'=':'<')} −${b}`,[`−${a} ${-a>-b?'<':(a===b?'>':'>')} −${b}`,`|−${a}| ${a>b?'<':'>'} |−${b}|`],`On the number line, −${Math.min(a,b)} is to the right of −${Math.max(a,b)}.`)},
]},
{t:'The Coordinate Plane',cards:[
['Four quadrants',`<p>The x-axis and y-axis split the plane into four <b>quadrants</b>, numbered counterclockwise starting from the top right.</p>${PL({pts:[[3,4,'I'],[-4,3,'II'],[-3,-4,'III'],[4,-3,'IV']]})}<p>Quadrant I (+, +), II (−, +), III (−, −), IV (+, −).</p>`],
['Reflections',`<p>Reflect across the <b>x-axis</b>: change the sign of y. (3, 5) → (3, −5).<br>Reflect across the <b>y-axis</b>: change the sign of x. (3, 5) → (−3, 5).</p>`],
['Distance on a grid',`<p>If two points share an x- or y-coordinate, the distance is the difference of the other coordinates.</p>${ex(`<p>(−3, 2) and (4, 2): same y. Distance = 4 − (−3) = <b>7</b>.<br>Or: |−3| + |4| = 3 + 4 = 7 when they are on opposite sides of the axis.</p>`)}${key('x comes first: (x, y) = (across, up/down).')}`]],
g:[
()=>{const x=RN(-6,6),y=RN(-6,6);const q=x>0?(y>0?'I':'IV'):(y>0?'II':'III');return mc(`In which quadrant is the point (${M(x)}, ${M(y)})?`,`Quadrant ${q}`,['Quadrant I','Quadrant II','Quadrant III','Quadrant IV'],`x is ${x>0?'positive':'negative'} and y is ${y>0?'positive':'negative'}, which is Quadrant ${q}.`)},
()=>{const x=RN(-6,6),y=RN(-6,6);return mc(`What are the coordinates of point A?`,`(${M(x)}, ${M(y)})`,[`(${M(y)}, ${M(x)})`,`(${M(-x)}, ${M(y)})`,`(${M(x)}, ${M(-y)})`],`Go ${Math.abs(x)} ${x>0?'right':'left'}, then ${Math.abs(y)} ${y>0?'up':'down'}: (${M(x)}, ${M(y)}).`,{fig:PL({pts:[[x,y,'A']]})})},
()=>{const x=RN(-8,8),y=RN(-8,8),ax=P(['x','y']);const r=ax==='x'?[x,-y]:[-x,y];return mc(`Reflect (${M(x)}, ${M(y)}) across the ${ax}-axis. Where does it land?`,`(${M(r[0])}, ${M(r[1])})`,[`(${M(-r[0])}, ${M(-r[1])})`,`(${M(-x)}, ${M(-y)})`,`(${M(y)}, ${M(x)})`,`(${M(x)}, ${M(y)})`],`Across the ${ax}-axis, ${ax==='x'?'y':'x'} changes sign: (${M(r[0])}, ${M(r[1])}).`)},
()=>{const y=RN(-6,6),a=R(-8,-1),b=R(1,8);return num(`What is the distance between (${M(a)}, ${M(y)}) and (${b}, ${M(y)})?`,b-a,`Same y-value. Distance = ${b} − (${M(a)}) = ${b-a}.`)},
()=>{const x=RN(-6,6),a=R(-7,-1),b=R(1,7);return num(`What is the distance between (${M(x)}, ${b}) and (${M(x)}, ${M(a)})?`,b-a,`Same x-value. Distance = ${b} − (${M(a)}) = ${b-a}.`)},
()=>{const w=R(3,7),h=R(2,6),x=R(-6,-1),y=R(-5,-1);return num(`A rectangle has vertices (${M(x)}, ${M(y)}), (${M(x+w)}, ${M(y)}), (${M(x+w)}, ${M(y+h)}), (${M(x)}, ${M(y+h)}). What is its area?`,w*h,`Width = ${M(x+w)} − (${M(x)}) = ${w}. Height = ${M(y+h)} − (${M(y)}) = ${h}. Area = ${w*h}.`,{fig:PL({poly:[[x,y],[x+w,y],[x+w,y+h],[x,y+h]]})})},
]},
{t:'GCF & LCM',cards:[
['Greatest common factor',`<p>The <b>GCF</b> is the largest number that divides two numbers evenly.</p>${ex(`<p>GCF of 18 and 24: factors of 18 are 1, 2, 3, <b>6</b>, 9, 18; of 24 are 1, 2, 3, 4, <b>6</b>, 8, 12, 24. GCF = 6.</p>`)}<p>Use GCF to split things into the most equal groups with nothing left over.</p>`],
['Least common multiple',`<p>The <b>LCM</b> is the smallest number that both numbers divide into.</p>${ex(`<p>LCM of 6 and 8: multiples of 6 are 6, 12, 18, <b>24</b>…; of 8 are 8, 16, <b>24</b>… LCM = 24.</p>`)}<p>Use LCM when things repeat and you want to know when they line up again.</p>`],
['Factoring sums',`<p>The GCF lets you rewrite a sum: <code>36 + 48 = 12(3 + 4)</code>.</p>${key('GCF → splitting into groups. LCM → when cycles meet again.')}`]],
g:[
()=>{const g=P([2,3,4,5,6,7,8,9,12]),a=P([2,3,5,7]),b=P([3,4,5,7,9].filter(v=>GCD(v,a)===1));return num(`What is the GCF of ${g*a} and ${g*b}?`,g,`${g*a} = ${g} × ${a} and ${g*b} = ${g} × ${b}. ${a} and ${b} share no factors, so the GCF is ${g}.`)},
()=>{const p=P([[4,6],[6,8],[6,9],[8,12],[3,5],[4,10],[6,15],[9,12],[10,15],[5,6]]);return num(`What is the LCM of ${p[0]} and ${p[1]}?`,LCM(p[0],p[1]),`List multiples: the first one they share is ${LCM(p[0],p[1])}.`)},
()=>{const g=P([4,6,8,9,12]),a=R(2,5),b=R(2,6);if(GCD(a,b)!==1)return num(`What is the GCF of 24 and 40?`,8,'24 = 8·3, 40 = 8·5. GCF = 8.');return num(`A teacher has ${g*a} pencils and ${g*b} erasers. She wants identical kits with nothing left over. What is the greatest number of kits?`,g,`Greatest number of equal groups = GCF(${g*a}, ${g*b}) = ${g}.`)},
()=>{const p=P([[6,8],[4,6],[10,12],[6,10],[8,12]]);return num(`Hot dogs come in packs of ${p[0]}; buns in packs of ${p[1]}. What is the smallest number of each you can buy to have equal amounts?`,LCM(p[0],p[1]),`LCM(${p[0]}, ${p[1]}) = ${LCM(p[0],p[1])}.`)},
()=>{const g=P([3,4,5,6,8]),a=R(2,7),b=R(2,9);const G=GCD(g*a,g*b);return mc(`Which shows ${g*a} + ${g*b} factored using the GCF?`,`${G}(${g*a/G} + ${g*b/G})`,[`${G}(${g*a/G} + ${g*b/G+1})`,`2(${g*a/2} + ${g*b/2})`,`${G*2}(${g*a/G/2} + ${g*b/G/2})`,`${G}(${g*a} + ${g*b/G})`,`${G}(${g*a/G+1} + ${g*b/G})`].filter(s=>!s.includes('.')),`GCF(${g*a}, ${g*b}) = ${G}. ${g*a} = ${G}·${g*a/G} and ${g*b} = ${G}·${g*b/G}.`)},
bank([
['Two lights blink every 4 and 6 seconds. They just blinked together. When will they next blink together?','In 12 seconds',['In 10 seconds','In 24 seconds','In 2 seconds'],'LCM(4, 6) = 12.'],
['The GCF of two different prime numbers is always…','1',['the smaller prime','their product','0'],'Primes have no shared factors other than 1.'],
['What is the LCM of 7 and 5?','35',['12','1','70'],'7 and 5 share no factors, so LCM = 7 × 5 = 35.']]),
]},
]});

U({id:'m6u11',c:'m6',n:11,t:'Rational Number Arithmetic',blurb:'Add, subtract, multiply, and divide positive and negative numbers.',L:[
{t:'Adding & Subtracting Signed Numbers',cards:[
['Adding',`<p><b>Same signs:</b> add the absolute values, keep the sign. −4 + (−7) = −11.<br><b>Different signs:</b> subtract the absolute values, keep the sign of the one farther from 0. −9 + 5 = −4.</p>${NL({min:-10,max:2,pts:[{x:-9,lab:'start'},{x:-4,lab:'end'}],seg:[-9,-4]})}`],
['Subtracting',`<p>Subtracting is adding the opposite: <code>a − b = a + (−b)</code>.</p>${ex(`<p>3 − 8 = 3 + (−8) = −5<br>−2 − (−6) = −2 + 6 = 4</p>`)}`],
['Change and distance',`<p><code>b − a</code> tells how far and which way you go from a to b. From −5°F to 12°F the temperature rose 12 − (−5) = 17 degrees.</p>${key('Minus a negative becomes plus: − (−) → +.')}`]],
g:[
()=>{const a=RN(-20,20),b=RN(-20,20);return num(`Compute: ${M(a)} + ${b<0?'('+M(b)+')':b}`,a+b,`${Math.sign(a)===Math.sign(b)?'Same signs: add and keep the sign.':'Different signs: subtract absolute values and keep the sign of the larger one.'} Answer: ${M(a+b)}.`)},
()=>{const a=RN(-15,15),b=RN(-15,15);return num(`Compute: ${M(a)} − ${b<0?'('+M(b)+')':b}`,a-b,`Add the opposite: ${M(a)} + ${b<0?-b:'('+M(-b)+')'} = ${M(a-b)}.`)},
()=>{const a=r1(RN(-90,90)/10),b=r1(RN(-90,90)/10);return num(`Compute: ${M(a)} + ${b<0?'('+M(b)+')':M(b)}`,r1(a+b),`${M(a)} + ${b<0?'('+M(b)+')':M(b)} = ${M(r1(a+b))}.`)},
()=>{const lo=R(-15,-2),hi=R(1,20);return num(`The temperature went from ${M(lo)}°F to ${hi}°F. How many degrees did it rise?`,hi-lo,`${hi} − (${M(lo)}) = ${hi} + ${-lo} = ${hi-lo} degrees.`)},
()=>{const e=R(20,200),d=R(10,80);return num(`A bird is ${e} m above sea level. A fish is ${d} m below sea level. How far apart are they vertically?`,e+d,`${e} − (−${d}) = ${e+d} m.`)},
()=>{const a=FH(1,2),c=P([[1,4],[3,4],[1,3],[2,3]]);const v=-1/2-c[0]/c[1];const L=LCM(2,c[1]);return num(`Compute: −${a} − ${FH(c[0],c[1],1)}. (Type a fraction.)`,v,`Common denominator ${L}: −${FH(L/2,L,1)} − ${FH(c[0]*L/c[1],L,1)} = ${FH(-(L/2+c[0]*L/c[1]),L)}.`,{show:FT(-(L/2+c[0]*L/c[1]),L),tol:.001})},
bank([
['Which expression equals 6 − (−4)?','6 + 4',['6 − 4','−6 + 4','−6 − 4'],'Subtracting −4 is the same as adding 4.'],
['If a + b = 0, then a and b are…','opposites',['equal','both zero','reciprocals'],'Opposites add to 0, like 5 + (−5).'],
['−8 + 3 is…','−5',['5','−11','11'],'Different signs: 8 − 3 = 5, keep the sign of −8.']]),
]},
{t:'Multiplying & Dividing Signed Numbers',cards:[
['Sign rules',`<p><b>Same signs → positive.</b> (−3)(−4) = 12, −20 ÷ (−5) = 4.<br><b>Different signs → negative.</b> (−3)(4) = −12, 20 ÷ (−5) = −4.</p>`],
['Why negative × negative is positive',`<p>Look at the pattern: (−3)(2) = −6, (−3)(1) = −3, (−3)(0) = 0, (−3)(−1) = 3, (−3)(−2) = 6. Each step adds 3, so it keeps going up into the positives.</p>`],
['Fractions and many factors',`<p>Count the negative signs: an <b>even</b> number of negatives gives a positive product; an <b>odd</b> number gives negative.</p>${ex(`<p>(−2)(−3)(−1) = −6 (three negatives)<br>${FH(-3,4)} · ${FH(-2,9)} = ${FH(6,36)} = ${FH(1,6)}</p>`)}${key('Division follows the same sign rules as multiplication.')}`]],
g:[
()=>{const a=RN(-12,12),b=RN(-12,12);return num(`Compute: (${M(a)})(${M(b)})`,a*b,`${(a<0)===(b<0)?'Same signs → positive':'Different signs → negative'}. ${Math.abs(a)} × ${Math.abs(b)} = ${Math.abs(a*b)}, so ${M(a*b)}.`)},
()=>{const b=RN(-12,12),q=RN(-12,12);const a=b*q;return num(`Compute: ${M(a)} ÷ ${b<0?'('+M(b)+')':b}`,q,`${(a<0)===(b<0)?'Same signs → positive':'Different signs → negative'}: ${M(q)}.`)},
()=>{const a=RN(-5,5),b=RN(-5,5),c=RN(-5,5);const n=[a,b,c].filter(v=>v<0).length;return num(`Compute: (${M(a)})(${M(b)})(${M(c)})`,a*b*c,`${n} negative factor${n===1?'':'s'} → ${n%2?'negative':'positive'}. ${Math.abs(a*b*c)} → ${M(a*b*c)}.`)},
()=>{const a=RN(-5,5),b=P([2,3,4,5,6]),c=RN(-5,5),d=P([2,3,5,7,9]);const n=a*c,dd=b*d;return num(`Compute: ${FH(a,b,1)} · ${FH(c,d,1)}. (Type a fraction.)`,n/dd,`Multiply tops and bottoms: ${FH(n,dd,1)} = ${FH(n,dd)}.`,{show:FT(n,dd),tol:.0005})},
()=>{const t=R(2,6),r=R(2,5);return num(`The temperature drops ${r} degrees each hour for ${t} hours. What is the total change? (Use a negative for a drop.)`,-r*t,`Change = ${t} × (−${r}) = ${M(-r*t)} degrees.`)},
bank([
['What sign does (−7)(−7)(−7)(−7) have?','Positive',['Negative','Zero','Cannot tell'],'Four negatives is an even number, so the product is positive.',1],
['If a < 0 and b > 0, then a ÷ b is…','negative',['positive','zero','undefined'],'Different signs give a negative quotient.',1],
['Which equals −24?','(−4)(6)',['(−4)(−6)','(−3)(−8)','24 ÷ (−1)(−1)'],'Different signs → negative: (−4)(6) = −24.']]),
()=>{const a=R(2,9),b=R(2,9);return num(`Compute: −${a*b} ÷ (−${a}) × (−1)`,-b,`−${a*b} ÷ (−${a}) = ${b}. Then ${b} × (−1) = −${b}.`)},
]},
{t:'Rational Numbers as Decimals & Mixed Operations',cards:[
['Fractions to decimals',`<p>Divide the numerator by the denominator. Some decimals <b>terminate</b> (${FH(3,8)} = 0.375), others <b>repeat</b> (${FH(2,3)} = 0.666… = 0.<span style="text-decoration:overline">6</span>).</p>${ex(`<p>${FH(5,11)} = 5 ÷ 11 = 0.4545… = 0.<span style="text-decoration:overline">45</span></p>`)}`],
['Order of operations with negatives',`<p>Same order as always: parentheses, exponents, multiply/divide, add/subtract. Be careful with signs.</p>${ex(`<p>−3 + 4(−2) = −3 + (−8) = −11<br>(−2)² = 4 but −2² = −4 (the exponent applies only to 2)</p>`)}`],
['Expressions with variables',`<p>Substitute carefully using parentheses. If x = −3, then <code>2x² − x = 2(−3)² − (−3) = 18 + 3 = 21</code>.</p>${key('Put negative numbers in parentheses when you substitute.')}`]],
g:[
()=>{const f=P([[1,4,.25],[3,8,.375],[3,5,.6],[7,8,.875],[1,8,.125],[9,20,.45],[7,25,.28]]);return num(`Write ${FH(f[0],f[1],1)} as a decimal.`,f[2],`${f[0]} ÷ ${f[1]} = ${f[2]}.`)},
bank([
['Which fraction has a repeating decimal?','5/6',['3/8','7/20','9/25'],'5/6 = 0.8333…; the others terminate because their denominators only have factors 2 and 5.'],
['What is 2/3 as a decimal?','0.666… (repeating)',['0.23','0.67 exactly','1.5'],'2 ÷ 3 = 0.666…, the 6 repeats forever.'],
['What is −(−2)³?','8',['−8','6','−6'],'(−2)³ = −8, and the opposite of −8 is 8.'],
['Evaluate −3²','−9',['9','−6','6'],'The exponent applies to 3 only: −(3²) = −9.']]),
()=>{const a=RN(-9,9),b=R(2,6),c=RN(-6,6);return num(`Evaluate: ${M(a)} + ${b}(${M(c)})`,a+b*c,`Multiply first: ${b} × (${M(c)}) = ${M(b*c)}. Then ${M(a)} + (${M(b*c)}) = ${M(a+b*c)}.`)},
()=>{const x=RN(-5,5),a=R(2,4),b=RN(-6,6);return num(`Evaluate <code>${a}x² ${b<0?'−':'+'} ${Math.abs(b)}x</code> when <code>x = ${M(x)}</code>.`,a*x*x+b*x,`${a}(${M(x)})² ${b<0?'−':'+'} ${Math.abs(b)}(${M(x)}) = ${a*x*x} ${b*x<0?'−':'+'} ${Math.abs(b*x)} = ${M(a*x*x+b*x)}.`)},
()=>{const a=RN(-8,8),b=RN(-8,8),c=P([2,3,4]);if(b===a)return num('Evaluate (−6 − 2) ÷ 4',-2,'−8 ÷ 4 = −2');return num(`Evaluate: (${M(a*c)} − ${b<0?'('+M(b*c)+')':b*c}) ÷ ${c}`,(a*c-b*c)/c,`Inside: ${M(a*c)} − (${M(b*c)}) = ${M(a*c-b*c)}. Divide by ${c}: ${M(a-b)}.`)},
()=>{const a=r2(RN(-99,99)/10),b=P([2,4,5]);return num(`Compute: ${M(a)} × (−${b})`,r2(-a*b),`${M(a)} × (−${b}) = ${M(r2(-a*b))}.`)},
]},
{t:'Equations & Problems with Rational Numbers',cards:[
['Solving with negatives',`<p>Inverse operations still work.</p>${ex(`<p><code>x + 8 = −3</code> → subtract 8 → <code>x = −11</code><br><code>−4x = 28</code> → divide by −4 → <code>x = −7</code><br><code>${FH(-2,5)}x = 6</code> → multiply by ${FH(-5,2)} → <code>x = −15</code></p>`)}`],
['Real-world situations',`<p>Positive and negative numbers model gains/losses, rises/falls, deposits/withdrawals.</p>${ex(`<p>A stock changed by the same amount each day for 5 days, a total of −$12.50. Daily change: 5d = −12.50 → d = −2.50.</p>`)}`],
['Average of signed numbers',`<p>Add them up (watch the signs) and divide by how many. Temperatures −4, 2, −1, 7 → total 4 → mean = 1.</p>${key('Check: substitute your answer back into the original equation.')}`]],
g:[
()=>{const p=RN(-15,15),x=RN(-15,15);return num(`Solve: <code>x ${p<0?'−':'+'} ${Math.abs(p)} = ${M(x+p)}</code>`,x,`${p<0?'Add':'Subtract'} ${Math.abs(p)} on both sides: x = ${M(x)}.`)},
()=>{const p=RN(-9,9),x=RN(-12,12);if(Math.abs(p)===1)return num('Solve: −3x = 21',-7,'x = 21 ÷ (−3) = −7');return num(`Solve: <code>${M(p)}x = ${M(p*x)}</code>`,x,`Divide both sides by ${M(p)}: x = ${M(p*x)} ÷ (${M(p)}) = ${M(x)}.`)},
()=>{const n=P([3,4,5,6]),d=-P([0.5,0.75,1.25,1.5,1.75,2.25,2.5]);return num(`A diver descends at a steady rate. Over ${n} minutes, her depth changes by ${M(r2(n*d))} m. What is the change per minute?`,d,`${n}r = ${M(r2(n*d))}, so r = ${M(r2(n*d))} ÷ ${n} = ${M(d)} m per minute.`)},
()=>{const v=[RN(-9,9),RN(-9,9),RN(-9,9)];const s=v[0]+v[1]+v[2];const last=4*R(-3,3)-s;const all=[...v,last];return num(`Find the mean of: ${all.map(M).join(', ')}`,(s+last)/4,`Sum = ${M(s+last)}. Mean = ${M(s+last)} ÷ 4 = ${M((s+last)/4)}.`)},
()=>{const b=P([2,3,4,5]),a=RN(-4,4),k=RN(-5,5);const x=b*k,c=a*k;if(GCD(a,b)!==1||a===0)return num('Solve: (−1/2)x = 4',-8,'Multiply by −2: x = −8');return num(`Solve: ${FH(a,b,1)}x = ${M(c)}`,x,`Multiply both sides by ${FH(b,a,1)}: x = ${M(c)} · ${FH(b,a,1)} = ${M(x)}.`)},
()=>{const s=R(50,200),w=R(20,80),d=R(10,60);return num(`Mia's account has $${s}. She withdraws $${w}, then deposits $${d}, then withdraws $${s+40}. What is her balance? (Negative if overdrawn.)`,s-w+d-(s+40),`${s} − ${w} + ${d} − ${s+40} = ${M(s-w+d-s-40)}.`,{pre:'$'})},
]},
]});

U({id:'m6u12',c:'m6',n:12,t:'Data Sets & Distributions',blurb:'Dot plots, histograms, mean, MAD, median, IQR, and box plots.',L:[
{t:'Statistical Questions & Data Displays',cards:[
['Statistical questions',`<p>A <b>statistical question</b> expects <b>variability</b> — many different answers. "How tall are the students in my class?" is statistical. "How tall is Ana?" is not (one answer).</p>`],
['Dot plots',`<p>A <b>dot plot</b> shows each value as a dot above a number line.</p>${DP([2,3,3,4,4,4,5,5,7],1,8)}<p>Here, 4 is the most common value (the <b>mode</b>), and 7 is far from the others.</p>`],
['Histograms',`<p>A <b>histogram</b> groups values into equal-width intervals (bins). The height of each bar shows how many values fall in the bin.</p>${HG(['0–9','10–19','20–29','30–39'],[3,7,5,2])}<p>7 values are from 10 to 19. Total values = 3 + 7 + 5 + 2 = 17.</p>${key('Distribution = the overall shape, center, and spread of the data.')}`]],
g:[
bank([
['Which is a statistical question?','How many hours do students at my school sleep?',['How many hours did I sleep last night?','What time is it?','How old is my teacher?'],'Only the first expects many different answers (variability).'],
['Which is NOT a statistical question?','What is the capital of North Carolina?',['How long are the songs on my playlist?','How much do dogs at the shelter weigh?','How many pets do 6th graders have?'],'The capital has a single answer, so there is no variability.'],
['A histogram is best for…','showing how many values fall in intervals',['showing every exact value','showing parts of a whole','showing change over a day'],'Histograms group data into bins and show counts.'],
['A dot plot has most dots on the left and a long tail to the right. Its shape is…','skewed right',['symmetric','skewed left','uniform'],'The tail points right, so it is skewed right.']]),
()=>{const fr=[R(1,6),R(2,9),R(2,9),R(1,6)];const i=R(0,3);const lab=['0–9','10–19','20–29','30–39'];return num(`How many values are in the ${lab[i]} interval?`,fr[i],`The bar over ${lab[i]} reaches ${fr[i]}.`,{fig:HG(lab,fr)})},
()=>{const fr=[R(1,6),R(2,9),R(2,9),R(1,6)];const lab=['50–59','60–69','70–79','80–89'];const t=fr.reduce((a,b)=>a+b);return num(`How many values does the histogram show in total?`,t,`Add the bar heights: ${fr.join(' + ')} = ${t}.`,{fig:HG(lab,fr)})},
()=>{const d=[];for(let i=0;i<10;i++)d.push(R(1,7));const m=R(1,7);for(let i=0;i<3;i++)d.push(m);const c={};d.forEach(v=>c[v]=(c[v]||0)+1);const mx=Math.max(...Object.values(c));const modes=Object.keys(c).filter(k=>c[k]===mx);if(modes.length>1)d.push(+modes[0]);const c2={};d.forEach(v=>c2[v]=(c2[v]||0)+1);const mode=+Object.keys(c2).reduce((a,b)=>c2[a]>=c2[b]?a:b);return num(`What is the mode (most common value) of the data in the dot plot?`,mode,`The tallest stack is at ${mode}.`,{fig:DP(d,0,8)})},
()=>{const d=[];for(let i=0;i<R(8,12);i++)d.push(R(1,7));const t=R(2,6);return num(`How many values in the dot plot are greater than ${t}?`,d.filter(v=>v>t).length,`Count the dots to the right of ${t} (not at ${t}): ${d.filter(v=>v>t).length}.`,{fig:DP(d,0,8)})},
]},
{t:'Mean & Mean Absolute Deviation',cards:[
['The mean',`<p>The <b>mean</b> (average) is the fair-share value: add all values, then divide by how many.</p>${ex(`<p>4, 7, 9, 10, 10 → sum 40 → 40 ÷ 5 = <b>8</b></p>`)}<p>The mean is also the balance point of the data.</p>`],
['Mean absolute deviation (MAD)',`<p>The <b>MAD</b> measures spread: the average distance of each value from the mean.</p>${ex(`<p>Data 4, 7, 9, 10, 10 (mean 8).<br>Distances: 4, 1, 1, 2, 2 → sum 10 → MAD = 10 ÷ 5 = <b>2</b></p>`)}`],
['What MAD tells you',`<p>A small MAD means values are close to the mean (consistent). A large MAD means values are spread out.</p>${key('Steps for MAD: find the mean → find each distance → average the distances.')}`]],
g:[
()=>{const n=R(4,6),m=R(8,20);const d=[];let s=0;for(let i=0;i<n-1;i++){const v=m+R(-6,6);d.push(v);s+=v}const last=m*n-s;if(last<0)return num('Find the mean: 2, 4, 6, 8',5,'20 ÷ 4 = 5');d.push(last);const sh=SH(d);return num(`Find the mean: ${sh.join(', ')}`,m,`Sum = ${m*n}. ${m*n} ÷ ${n} = ${m}.`)},
()=>{const m=R(6,12),o=SH(P([[-2,-1,1,2],[-3,-1,1,3],[-4,0,1,3],[-2,-2,2,2],[-3,0,0,3],[-5,-1,2,4]]));const d=o.map(v=>m+v);const mad=o.reduce((a,v)=>a+Math.abs(v),0)/4;return num(`The data ${d.join(', ')} has a mean of ${m}. What is the MAD?`,mad,`Distances from ${m}: ${o.map(v=>Math.abs(v)).join(', ')}. Sum = ${o.reduce((a,v)=>a+Math.abs(v),0)}. ÷ 4 = ${M(mad)}.`)},
()=>{const n=4,m=R(75,90),target=m*(n+1);let d,need;do{d=[m+R(-8,8),m+R(-8,8),m+R(-8,8),m+R(-8,8)];need=target-d.reduce((a,b)=>a+b)}while(need<55||need>100);return num(`Lee's first four quiz scores are ${d.join(', ')}. What must the fifth score be for a mean of ${m}?`,need,`Needed total = ${m} × 5 = ${target}. Current sum = ${target-need}. Fifth = ${need}.`)},
bank([
['Team A’s heights have a MAD of 2 cm. Team B’s have a MAD of 9 cm. Which is true?','Team B’s heights are more spread out',['Team A is taller','Team B is taller','Team A’s heights vary more'],'A larger MAD means more variability, not taller.'],
['If every value in a data set is the same, the MAD is…','0',['1','the mean','undefined'],'Every value is at the mean, so every distance is 0.'],
['The mean of 3 numbers is 10. What is their sum?','30',['10','13','3.33'],'Sum = mean × count = 10 × 3 = 30.']]),
()=>{const m=R(10,20),d=[m-4,m-2,m,m+2,m+4];return num(`What is the MAD of ${d.join(', ')}? (Mean is ${m}.)`,2.4,`Distances: 4, 2, 0, 2, 4. Sum 12. 12 ÷ 5 = 2.4.`)},
]},
{t:'Median, IQR & Box Plots',cards:[
['Median',`<p>The <b>median</b> is the middle value when data is in order. With an even count, average the two middle values.</p>${ex(`<p>3, 5, 8, 9, 12, 20 → middle two are 8 and 9 → median = 8.5</p>`)}`],
['Quartiles and IQR',`<p>The median splits data in half. <b>Q1</b> is the median of the lower half; <b>Q3</b> is the median of the upper half. The <b>interquartile range</b>: <code>IQR = Q3 − Q1</code>, the spread of the middle 50%.</p>${ex(`<p>2, 4, 5, 7, 8, 10, 12, 15 → lower half 2, 4, 5, 7 (Q1 = 4.5); upper half 8, 10, 12, 15 (Q3 = 11). IQR = 6.5</p>`)}`],
['Box plots',`<p>A <b>box plot</b> shows the five-number summary: min, Q1, median, Q3, max.</p>${BP([2,4.5,7.5,11,15],0,16,1,2)}<p>The box covers the middle half; the whiskers reach to the min and max. <b>Range</b> = max − min.</p>${key('With an odd count, leave the median out of both halves when finding Q1 and Q3.')}`]],
g:[
()=>{const n=P([5,7,9]),d=[];for(let i=0;i<n;i++)d.push(R(1,40));const s=d.slice().sort((a,b)=>a-b);return num(`Find the median: ${d.join(', ')}`,s[(n-1)/2],`In order: ${s.join(', ')}. The middle value is ${s[(n-1)/2]}.`)},
()=>{const n=P([6,8]),d=[];for(let i=0;i<n;i++)d.push(R(1,30));const s=d.slice().sort((a,b)=>a-b);const md=(s[n/2-1]+s[n/2])/2;return num(`Find the median: ${d.join(', ')}`,md,`In order: ${s.join(', ')}. Middle two: ${s[n/2-1]} and ${s[n/2]}. Average = ${M(md)}.`)},
()=>{const s=[];let v=R(1,5);for(let i=0;i<8;i++){s.push(v);v+=R(1,4)}const q1=(s[1]+s[2])/2,q3=(s[5]+s[6])/2;return num(`Find the IQR of: ${s.join(', ')}`,q3-q1,`Lower half ${s.slice(0,4).join(', ')} → Q1 = ${M(q1)}. Upper half ${s.slice(4).join(', ')} → Q3 = ${M(q3)}. IQR = ${M(q3-q1)}.`)},
()=>{const a=R(1,5),b=a+R(2,5),c=b+R(1,5),d=c+R(1,5),e=d+R(2,6);const ask=P([['median',c],['Q1 (first quartile)',b],['Q3 (third quartile)',d],['IQR',d-b],['range',e-a]]);return num(`Use the box plot. What is the ${ask[0]}?`,ask[1],`Five-number summary: min ${a}, Q1 ${b}, median ${c}, Q3 ${d}, max ${e}. The ${ask[0]} is ${ask[1]}.`,{fig:BP([a,b,c,d,e],0,e+2,1,e+2>20?2:1)})},
bank([
['What fraction of the data lies inside the box of a box plot?','About half (the middle 50%)',['About one quarter','All of it','About three quarters'],'The box goes from Q1 to Q3: the middle 50%.'],
['Adding one very large value to a data set changes which the LEAST?','The median',['The mean','The range','The maximum'],'The median depends on the middle position, so one extreme value barely moves it.'],
['In a box plot, the line inside the box shows…','the median',['the mean','the mode','Q1'],'The line inside the box marks the median.']]),
]},
{t:'Choosing Measures of Center & Spread',cards:[
['Symmetric vs. skewed',`<p>For roughly <b>symmetric</b> data without outliers, the <b>mean and MAD</b> describe it well.</p><p>For <b>skewed</b> data or data with <b>outliers</b>, the <b>median and IQR</b> are better, because they are not pulled by extreme values.</p>`],
['Outliers pull the mean',`${ex(`<p>Salaries (thousands): 30, 32, 35, 38, 200. Mean = 67, but median = 35. The median better describes a typical salary.</p>`)}`],
['Comparing two groups',`<p>Compare centers (which is typically larger?) and spreads (which is more consistent?).</p>${key('Outliers or skew → median & IQR. Symmetric → mean & MAD.')}`]],
g:[
bank([
['A data set has a big outlier. Which measure of center is best?','Median',['Mean','Range','MAD'],'The median is resistant to outliers.'],
['A data set is symmetric with no outliers. Which pair describes it well?','Mean and MAD',['Median and range','Mode only','Max and min'],'Symmetric data is described well by mean and MAD.'],
['House prices on a street: most near $300k, one at $3 million. Which measure of spread is best?','IQR',['MAD','Mean','Range'],'IQR ignores the extremes, so it is best with an outlier.'],
['Removing a very high outlier will most likely…','decrease the mean',['increase the mean','not change the mean','increase the median a lot'],'The outlier was pulling the mean up; removing it lowers the mean.']]),
()=>{const b=[R(10,14),R(10,14),R(12,16),R(12,16)],o=R(60,90);const all=[...b,o];const mean=all.reduce((a,c)=>a+c)/5;const s=all.slice().sort((a,c)=>a-c);return mc(`Data: ${SH(all).join(', ')}. Which is true?`,`The mean (${M(mean)}) is greater than the median (${s[2]})`,[`The median (${s[2]}) is greater than the mean (${M(mean)})`,`The mean and median are equal`,`The outlier lowers the mean`],`Mean = ${M(mean*5)} ÷ 5 = ${M(mean)}. Median = ${s[2]}. The outlier ${o} pulls the mean up.`)},
()=>{const m=R(10,20),d=[m-3,m-1,m,m+1,m+3];const o=m+R(30,50);const newMean=(5*m+o)/6;return num(`The data ${d.join(', ')} has mean ${m}. If ${o} is added, what is the new mean? (Round to the nearest tenth.)`,r1(newMean),`New sum = ${5*m} + ${o} = ${5*m+o}. ÷ 6 = ${M(r1(newMean))}.`,{tol:.051})},
()=>{const a=R(70,80),b=R(80,90),ma=R(2,4),mb=R(8,12);return mc(`Class A: mean ${a}, MAD ${ma}. Class B: mean ${b}, MAD ${mb}. Which is true?`,`Class B scored higher on average, but Class A was more consistent`,[`Class A scored higher and was more consistent`,`Class B was more consistent`,`Both classes were equally consistent`],`Higher mean → B scored higher on average. Smaller MAD → A’s scores were closer together.`)},
]},
]});
