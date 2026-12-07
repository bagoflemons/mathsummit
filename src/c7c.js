// ===== MATH 7 PLUS — Units 9–12 =====
U({id:'m7u9',c:'m7',n:9,t:'Exponents & Scientific Notation',blurb:'Exponent rules, zero and negative exponents, and very big and small numbers.',L:[
{t:'Exponent Rules',cards:[
['Product rule',`<p>When multiplying powers with the same base, <b>add</b> the exponents: <code>${E('a','m')} · ${E('a','n')} = ${E('a','m+n')}</code>.</p>${ex(`<p>${E(5,3)} · ${E(5,4)} = ${E(5,7)} (three 5s times four 5s is seven 5s)</p>`)}`],
['Quotient rule',`<p>When dividing, <b>subtract</b>: <code>${E('a','m')} ÷ ${E('a','n')} = ${E('a','m−n')}</code>.</p>${ex(`<p>${E(7,9)} ÷ ${E(7,6)} = ${E(7,3)}</p>`)}`],
['Power of a power, and products',`<p><code>(${E('a','m')})${'<sup>n</sup>'} = ${E('a','mn')}</code> — <b>multiply</b> exponents. Also <code>(ab)${'<sup>n</sup>'} = ${E('a','n')}${E('b','n')}</code>.</p>${ex(`<p>(${E(2,3)})<sup>4</sup> = ${E(2,12)}; (3x)<sup>2</sup> = 9x²</p>`)}${key('Multiply → add exponents. Divide → subtract. Power of a power → multiply.')}`]],
g:[
()=>{const b=R(2,9),m=R(2,9),n=R(2,9);return mc(`Simplify: ${E(b,m)} · ${E(b,n)}`,E(b,m+n),[E(b,m*n),E(b*b,m+n),E(b,Math.abs(m-n)||1)],`Same base, multiply → add exponents: ${m} + ${n} = ${m+n}.`)},
()=>{const b=R(2,9),n=R(2,6),m=n+R(1,7);return mc(`Simplify: ${E(b,m)} ÷ ${E(b,n)}`,E(b,m-n),[E(b,m+n),E(b*b,m-n),E(b,m*n)],`Same base, divide → subtract exponents: ${m} − ${n} = ${m-n}.`)},
()=>{const b=R(2,9),m=R(2,6),n=R(2,5);return mc(`Simplify: (${E(b,m)})<sup>${n}</sup>`,E(b,m*n),[E(b,m+n),E(b,m**n),E(b*n,m),E(b,m*n+1),E(b*m,n)],`Power of a power → multiply: ${m} × ${n} = ${m*n}.`)},
()=>{const a=R(2,4),b=R(2,4),c=R(1,3);return num(`Find the value: ${E(2,a)} · ${E(2,b)} ÷ ${E(2,c)} = 2<sup>?</sup>. What is the exponent?`,a+b-c,`${a} + ${b} − ${c} = ${a+b-c}.`)},
bank([
['Which is equal to (2x)³?','8x³',['2x³','6x³','8x'],'(2x)³ = 2³x³ = 8x³.'],
['Which is NOT equal to 3⁸?','3⁴ + 3⁴',['3⁴ · 3⁴','(3⁴)²','3¹⁰ ÷ 3²'],'Adding powers does not add exponents: 3⁴ + 3⁴ = 2·3⁴.'],
['Simplify x⁵ · x','x⁶',['x⁵','x⁴','2x⁵'],'x = x¹, so x⁵ · x¹ = x⁶.']]),
()=>{const b=P([2,3,10]),m=R(2,4),n=R(1,3);return num(`Evaluate: ${E(b,m+n)} ÷ ${E(b,n)}`,b**m,`${E(b,m+n)} ÷ ${E(b,n)} = ${E(b,m)} = ${M(b**m)}.`)},
]},
{t:'Zero & Negative Exponents',cards:[
['Zero exponent',`<p>Any nonzero number to the zero power is <b>1</b>: <code>${E(7,0)} = 1</code>. Why? ${E(7,3)} ÷ ${E(7,3)} = 1, and the quotient rule says it is ${E(7,0)}.</p>`],
['Negative exponents',`<p>A negative exponent means a reciprocal: <code>${E('a','−n')} = 1 ÷ ${E('a','n')}</code>.</p>${ex(`<p>${E(10,'−3')} = 1/10³ = 1/1000 = 0.001<br>${E(2,'−4')} = 1/16</p>`)}`],
['The rules still work',`${ex(`<p>${E(5,'−2')} · ${E(5,6)} = ${E(5,4)} &nbsp; · &nbsp; ${E(3,2)} ÷ ${E(3,5)} = ${E(3,'−3')} = 1/27</p>`)}${key('Negative exponent → flip to the denominator. It does NOT make the number negative.')}`]],
g:[
()=>{const b=R(2,99);return num(`What is ${E(b,0)}?`,1,`Any nonzero number to the 0 power equals 1.`)},
()=>{const p=P([[2,2],[2,3],[2,4],[3,2],[3,3],[4,2],[5,2],[10,2],[10,3]]);return num(`Write ${E(p[0],'−'+p[1])} as a fraction.`,1/p[0]**p[1],`${E(p[0],'−'+p[1])} = 1/${E(p[0],p[1])} = 1/${p[0]**p[1]}.`,{show:'1/'+p[0]**p[1],tol:1e-6})},
()=>{const b=R(2,9),m=RN(-6,6),n=RN(-6,6);const s=m+n;return mc(`Simplify: ${E(b,M(m))} · ${E(b,M(n))}`,E(b,M(s)),[E(b,M(m*n)),E(b,M(m-n)),E(b,M(-s)||1),E(b*b,M(s)),E(b,M(s+1))],`Add exponents: ${M(m)} + (${M(n)}) = ${M(s)}.`)},
()=>{const b=R(2,9),m=R(1,4),n=m+R(1,4);return mc(`Simplify: ${E(b,m)} ÷ ${E(b,n)}`,E(b,'−'+(n-m)),[E(b,n-m),E(b,m+n),`−${E(b,n-m)}`],`Subtract: ${m} − ${n} = −${n-m}.`)},
bank([
['What is 10⁻²?','0.01',['−100','−20','0.1'],'10⁻² = 1/100 = 0.01.'],
['Which is equal to 1/8?','2⁻³',['−2³','2³','8⁻⁸'],'2⁻³ = 1/2³ = 1/8.'],
['What is (−5)⁰?','1',['−1','0','−5'],'Any nonzero base to the 0 power is 1.'],
['Which is greater: 2⁻² or 2⁻³?','2⁻²',['2⁻³','They are equal'],'1/4 > 1/8.',1]]),
]},
{t:'Scientific Notation',cards:[
['The form',`<p><b>Scientific notation</b> writes a number as <code>a × 10ⁿ</code> where <b>1 ≤ a &lt; 10</b> and n is an integer.</p>${ex(`<p>5,300,000 = 5.3 × 10⁶<br>0.00042 = 4.2 × 10⁻⁴</p>`)}`],
['Converting',`<p>Count how many places the decimal moves. Big numbers → positive exponent. Small numbers (less than 1) → negative exponent.</p>${ex(`<p>7.08 × 10³ = 7,080 (move right 3)<br>3.1 × 10⁻² = 0.031 (move left 2)</p>`)}`],
['Comparing',`<p>Compare the powers of 10 first. 2 × 10⁸ is bigger than 9 × 10⁷ because 10⁸ > 10⁷. If the powers match, compare the front numbers.</p>${key('The front number must be at least 1 and less than 10.')}`]],
g:[
()=>{const a=R(11,99)/10,n=R(3,9);const v=RD(a*10**n);return mc(`Write ${M(v)} in scientific notation.`,`${M(a)} × 10<sup>${n}</sup>`,[`${M(a)} × 10<sup>${n+1}</sup>`,`${M(a*10)} × 10<sup>${n-1}</sup>`,`${M(a)} × 10<sup>−${n}</sup>`],`Move the decimal ${n} places left to get ${M(a)}: ${M(a)} × 10<sup>${n}</sup>.`)},
()=>{const a=R(11,99)/10,n=R(2,7);const v=RD(a/10**n);return mc(`Write ${v.toFixed(n+1).replace(/0+$/,'')} in scientific notation.`,`${M(a)} × 10<sup>−${n}</sup>`,[`${M(a)} × 10<sup>${n}</sup>`,`${M(a)} × 10<sup>−${n+1}</sup>`,`${M(a*10)} × 10<sup>−${n}</sup>`],`Move the decimal ${n} places right to get ${M(a)}: ${M(a)} × 10<sup>−${n}</sup>.`)},
()=>{const a=R(11,99)/10,n=R(2,6);return num(`Write ${M(a)} × 10<sup>${n}</sup> in standard form.`,a*10**n,`Move the decimal ${n} places right: ${M(RD(a*10**n))}.`)},
bank([
['Which is in scientific notation?','6.02 × 10²³',['60.2 × 10²²','0.602 × 10²⁴','6.02 + 10²³'],'The front number must be between 1 and 10.'],
['Which is greater: 3 × 10⁹ or 8 × 10⁸?','3 × 10⁹',['8 × 10⁸','They are equal'],'10⁹ is ten times 10⁸, so 3 × 10⁹ = 30 × 10⁸ > 8 × 10⁸.',1],
['Which is smallest?','4 × 10⁻⁶',['4 × 10⁻⁵','9 × 10⁻⁶','1 × 10⁻⁴'],'10⁻⁶ is the smallest power, and 4 < 9.'],
['A virus is about 1 × 10⁻⁷ m long. A bacterium is about 1 × 10⁻⁶ m. The bacterium is about how many times as long?','10',['100','1','1,000,000'],'10⁻⁶ ÷ 10⁻⁷ = 10¹ = 10.']]),
()=>{const a=R(2,9),b=R(2,9),n=R(4,8),m=n+P([-1,1]);const A=a*10**n,B=b*10**m;return mc(`Which is greater?`,A>B?`${a} × 10<sup>${n}</sup>`:`${b} × 10<sup>${m}</sup>`,[A>B?`${b} × 10<sup>${m}</sup>`:`${a} × 10<sup>${n}</sup>`,'They are equal'],`${a} × 10<sup>${n}</sup> = ${M(A)} and ${b} × 10<sup>${m}</sup> = ${M(B)}.`,{keep:1})},
]},
{t:'Operations with Scientific Notation',cards:[
['Multiplying and dividing',`<p>Multiply (or divide) the front numbers, and add (or subtract) the exponents. Then fix the front number if it's not between 1 and 10.</p>${ex(`<p>(3 × 10⁴)(5 × 10⁶) = 15 × 10¹⁰ = <b>1.5 × 10¹¹</b></p>`)}${ex(`<p>(8 × 10⁹) ÷ (2 × 10³) = <b>4 × 10⁶</b></p>`)}`],
['Adding and subtracting',`<p>The powers of 10 must match first.</p>${ex(`<p>4.2 × 10⁵ + 3 × 10⁴ = 4.2 × 10⁵ + 0.3 × 10⁵ = <b>4.5 × 10⁵</b></p>`)}`],
['How many times as big?',`<p>"How many times" means divide. Earth's population (8 × 10⁹) vs. a city (2 × 10⁶): 8 × 10⁹ ÷ 2 × 10⁶ = 4 × 10³ = 4,000 times.</p>${key('Product → add exponents; quotient → subtract; sum → match exponents first.')}`]],
g:[
()=>{const a=R(2,9),b=R(2,9),m=R(2,8),n=R(2,8);const p=a*b;const f=p>=10?p/10:p,e=p>=10?m+n+1:m+n;return mc(`Compute: (${a} × 10<sup>${m}</sup>)(${b} × 10<sup>${n}</sup>)`,`${M(f)} × 10<sup>${e}</sup>`,[`${p} × 10<sup>${m*n}</sup>`,`${M(f)} × 10<sup>${m*n}</sup>`,`${a+b} × 10<sup>${m+n}</sup>`,`${M(f)} × 10<sup>${e+1}</sup>`,`${M(f)} × 10<sup>${e-1}</sup>`],`${a} × ${b} = ${p}; exponents ${m} + ${n} = ${m+n}. ${p>=10?`${p} × 10<sup>${m+n}</sup> = ${M(f)} × 10<sup>${e}</sup>.`:''}`)},
()=>{const b=R(2,4),q=R(2,4),m=R(6,12),n=R(2,5);const a=b*q;return mc(`Compute: (${a} × 10<sup>${m}</sup>) ÷ (${b} × 10<sup>${n}</sup>)`,`${q} × 10<sup>${m-n}</sup>`,[`${q} × 10<sup>${m+n}</sup>`,`${a-b} × 10<sup>${m-n}</sup>`,`${q} × 10<sup>${Math.round(m/n)}</sup>`,`${q} × 10<sup>${m-n+1}</sup>`,`${a*b} × 10<sup>${m-n}</sup>`],`${a} ÷ ${b} = ${q}; ${m} − ${n} = ${m-n}.`)},
()=>{const a=R(20,90)/10,b=R(1,9),n=R(4,8);const s=RD(a+b/10);return mc(`Compute: ${M(a)} × 10<sup>${n}</sup> + ${b} × 10<sup>${n-1}</sup>`,`${M(s)} × 10<sup>${n}</sup>`,[`${M(RD(a+b))} × 10<sup>${n}</sup>`,`${M(RD(a+b))} × 10<sup>${2*n-1}</sup>`,`${M(s)} × 10<sup>${n-1}</sup>`],`Rewrite ${b} × 10<sup>${n-1}</sup> = ${M(b/10)} × 10<sup>${n}</sup>. Then ${M(a)} + ${M(b/10)} = ${M(s)}.`)},
()=>{const a=P([2,4,6,8]),b=P([2,4]),m=R(7,10),n=R(3,6);const ans=a/b*10**(m-n);return num(`A country has ${a} × 10<sup>${m}</sup> people. A town has ${b} × 10<sup>${n}</sup> people. How many times as many people does the country have?`,ans,`(${a} ÷ ${b}) × 10<sup>${m}−${n}</sup> = ${M(a/b)} × 10<sup>${m-n}</sup> = ${M(ans)}.`)},
bank([
['(2 × 10³)(3 × 10⁻⁵) = ?','6 × 10⁻²',['6 × 10⁸','5 × 10⁻²','6 × 10⁻¹⁵'],'2·3 = 6; 3 + (−5) = −2.'],
['(9 × 10⁴) ÷ (3 × 10⁻²) = ?','3 × 10⁶',['3 × 10²','6 × 10⁶','3 × 10⁻⁸'],'9 ÷ 3 = 3; 4 − (−2) = 6.'],
['Light travels about 3 × 10⁵ km per second. About how far in 100 (10²) seconds?','3 × 10⁷ km',['3 × 10¹⁰ km','3 × 10³ km','300 × 10⁵ km exactly is not allowed'],'(3 × 10⁵)(10²) = 3 × 10⁷.']]),
]},
]});

U({id:'m7u10',c:'m7',n:10,t:'Pythagorean Theorem & Irrational Numbers',blurb:'Square and cube roots, irrational numbers, and right triangles.',L:[
{t:'Square Roots & Cube Roots',cards:[
['Square roots',`<p>The <b>square root</b> of n, written √n, is the positive number that squares to n. √49 = 7 because 7² = 49. A square with area 49 has side √49 = 7.</p><p>The equation <code>x² = 49</code> has <b>two</b> solutions: x = 7 and x = −7.</p>`],
['Cube roots',`<p>The <b>cube root</b> ∛n is the number that cubes to n. ∛64 = 4 because 4³ = 64. A cube with volume 64 has edge 4.</p><p><code>x³ = −27</code> has one solution: x = −3.</p>`],
['Perfect squares and cubes',`<p>Squares: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144<br>Cubes: 1, 8, 27, 64, 125, 216, 343, 512, 729, 1000</p>${key('√ undoes squaring; ∛ undoes cubing.')}`]],
g:[
()=>{const n=R(2,15);return num(`What is √${n*n}?`,n,`${n}² = ${n*n}, so √${n*n} = ${n}.`)},
()=>{const n=R(2,10);return num(`What is ∛${n**3}?`,n,`${n}³ = ${n**3}, so ∛${n**3} = ${n}.`)},
()=>{const n=R(2,12);return mc(`Solve: <code>x² = ${n*n}</code>`,`x = ${n} or x = −${n}`,[`x = ${n} only`,`x = ${n*n/2}`,`x = −${n} only`],`Both ${n}² and (−${n})² equal ${n*n}.`)},
()=>{const n=RN(-6,6);return num(`Solve: <code>x³ = ${M(n**3)}</code>`,n,`∛(${M(n**3)}) = ${M(n)} because (${M(n)})³ = ${M(n**3)}.`)},
()=>{const s=R(3,15);return num(`A square has an area of ${s*s} cm². What is its side length?`,s,`side = √${s*s} = ${s} cm.`)},
()=>{const s=R(2,9);return num(`A cube has a volume of ${s**3} in³. What is the length of one edge?`,s,`edge = ∛${s**3} = ${s} in.`)},
bank([
['Between which two whole numbers is √50?','7 and 8',['6 and 7','8 and 9','24 and 26'],'7² = 49 and 8² = 64, so √50 is between 7 and 8.'],
['What is √(1/9)?','1/3',['1/9','3','1/81'],'(1/3)² = 1/9.'],
['What is ∛(−8)?','−2',['2','−4','not possible'],'(−2)³ = −8.']]),
]},
{t:'Rational & Irrational Numbers',cards:[
['Irrational numbers',`<p>An <b>irrational</b> number cannot be written as a fraction of integers. Its decimal goes on forever <b>without repeating</b>. Examples: √2 = 1.41421356…, π, √7.</p><p>√ of a non-perfect square (like √10) is irrational. √25 = 5 is rational.</p>`],
['Estimating roots',`${ex(`<p>√30: 5² = 25 and 6² = 36, so √30 is between 5 and 6, closer to 5. 5.5² = 30.25, so √30 ≈ 5.48.</p>`)}`],
['Repeating decimals are rational',`<p>Every repeating decimal can be written as a fraction.</p>${ex(`<p>x = 0.777…<br>10x = 7.777…<br>10x − x = 7 → 9x = 7 → x = ${FH(7,9)}</p>`)}<p>For two repeating digits, use 100x: 0.<span style="text-decoration:overline">27</span> = ${FH(27,99)} = ${FH(3,11)}.</p>${key('Repeating or ending decimal → rational. Never-ending, never-repeating → irrational.')}`]],
g:[
bank([
['Which number is irrational?','√13',['√16','0.25','5/7'],'13 is not a perfect square, so √13 is irrational.'],
['Which number is rational?','√36',['√35','π','√2'],'√36 = 6, a whole number.'],
['0.121212… (repeating) is…','rational',['irrational','neither','not a real number'],'Repeating decimals are rational.',1],
['Which is irrational?','π',['22/7','3.14','√9'],'π never ends or repeats. 22/7 and 3.14 are rational approximations.'],
['Which is NOT a rational number?','√5',['−4','0.333…','11/3'],'√5 is irrational.']]),
()=>{let n;do{n=R(5,99)}while(Number.isInteger(Math.sqrt(n)));const s=Math.floor(Math.sqrt(n));return mc(`√${n} is between which two whole numbers?`,`${s} and ${s+1}`,[`${s-1} and ${s}`,`${s+1} and ${s+2}`,`${Math.floor(n/2)} and ${Math.floor(n/2)+1}`],`${s}² = ${s*s} and ${s+1}² = ${(s+1)**2}. ${n} is between them.`)},
()=>{const d=R(1,8);return num(`Write 0.${String(d).repeat(4)}… (the ${d} repeats) as a fraction.`,d/9,`x = 0.${d}${d}${d}…, 10x = ${d}.${d}${d}${d}… Subtract: 9x = ${d}, so x = ${FH(d,9)}.`,{show:FT(d,9),tol:.0005})},
()=>{const p=P([[1,2],[2,7],[4,5],[1,8],[3,6],[6,3]]);const n=p[0]*10+p[1];return num(`Write 0.${String(n).padStart(2,'0').repeat(3)}… (the "${String(n).padStart(2,'0')}" repeats) as a fraction.`,n/99,`x = 0.${String(n).padStart(2,'0')}…, 100x − x = ${n}, so 99x = ${n} and x = ${FH(n,99,1)} = ${FH(n,99)}.`,{show:FT(n,99),tol:.0005})},
()=>{const opts=SH([['√'+P([10,20,30,40,60]),0],['π',0],['4.1',0],['√'+P([17,18,19]),0]]).map(o=>{const v=o[0]==='π'?Math.PI:o[0][0]==='√'?Math.sqrt(+o[0].slice(1)):+o[0];return [o[0],v]});const s=opts.slice().sort((a,b)=>a[1]-b[1]);if(new Set(s.map(x=>x[1].toFixed(3))).size<4)return mc('Which is greatest?','√20',['π','4.1','√17'],'√20 ≈ 4.47.');return mc(`Which is the greatest?`,s[3][0],s.slice(0,3).map(x=>x[0]),`Approximate: ${s.map(x=>x[0]+' ≈ '+x[1].toFixed(2)).join(', ')}.`)},
]},
{t:'The Pythagorean Theorem',cards:[
['Right triangles',`<p>In a right triangle, the two shorter sides are <b>legs</b> (a and b) and the longest side, across from the right angle, is the <b>hypotenuse</b> (c).</p>${RT('a','b','c')}${key('<code>a² + b² = c²</code>')}`],
['Finding the hypotenuse',`${ex(`<p>Legs 6 and 8: c² = 36 + 64 = 100 → c = <b>10</b></p>`)}`],
['Finding a leg',`${ex(`<p>Leg 5, hypotenuse 13: 25 + b² = 169 → b² = 144 → b = <b>12</b></p>`)}<p><b>Converse:</b> if a² + b² = c² for the three sides, the triangle IS a right triangle.</p>`]],
g:[
()=>{const t=P([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[20,21,29]]);return num(`A right triangle has legs ${t[0]} and ${t[1]}. How long is the hypotenuse?`,t[2],`c² = ${t[0]}² + ${t[1]}² = ${t[0]**2} + ${t[1]**2} = ${t[2]**2}. c = ${t[2]}.`,{fig:RT(t[0],t[1],'?')})},
()=>{const t=P([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,40,41]]);return num(`A right triangle has a leg of ${t[0]} and a hypotenuse of ${t[2]}. Find the other leg.`,t[1],`${t[0]}² + b² = ${t[2]}² → b² = ${t[2]**2} − ${t[0]**2} = ${t[1]**2} → b = ${t[1]}.`,{fig:RT(t[0],'?',t[2])})},
()=>{const a=R(2,9),b=R(2,9);const c=Math.sqrt(a*a+b*b);return num(`A right triangle has legs ${a} and ${b}. Find the hypotenuse to the nearest tenth.`,r1(c),`c² = ${a*a} + ${b*b} = ${a*a+b*b}. c = √${a*a+b*b} ≈ ${M(r1(c))}.`,{tol:.051})},
()=>{const t=P([[3,4,5],[5,12,13],[6,8,10],[8,15,17]]);const bad=Math.random()<.5;const c=bad?t[2]+1:t[2];return yn(`Is a triangle with sides ${t[0]}, ${t[1]}, and ${c} a right triangle?`,!bad,`${t[0]}² + ${t[1]}² = ${t[0]**2+t[1]**2}; ${c}² = ${c*c}. ${bad?'Not equal → not a right triangle.':'Equal → right triangle (converse).'}`)},
bank([
['In a right triangle, which side is the hypotenuse?','The side across from the right angle',['The shortest side','Any leg','The side next to the right angle'],'The hypotenuse is opposite the 90° angle and is the longest side.'],
['The Pythagorean theorem works for…','right triangles only',['all triangles','equilateral triangles','obtuse triangles'],'a² + b² = c² is only for right triangles.']]),
]},
{t:'Using the Pythagorean Theorem',cards:[
['Real-world right triangles',`${ex(`<p>A 13 ft ladder leans against a wall with its base 5 ft from the wall. How high does it reach? 5² + h² = 13² → h² = 144 → h = <b>12 ft</b>.</p>`)}<p>Look for right angles: walls and ground, rectangle diagonals, map directions (north and east).</p>`],
['Distance between points',`<p>Draw a right triangle using the horizontal and vertical distances.</p>${PL({x0:-1,x1:7,y0:-1,y1:6,pts:[[1,1,'A'],[5,4,'B']],segs:[[1,1,5,1],[5,1,5,4],[1,1,5,4]],W:280,H:240})}<p>From A(1, 1) to B(5, 4): legs 4 and 3, so the distance is √(16 + 9) = <b>5</b>.</p>`],
['3D diagonals',`<p>The diagonal of a box: find the diagonal of the base first, then use it as a leg with the height. Box 3 × 4 × 12: base diagonal 5, then √(25 + 144) = 13.</p>${key('Distance = √((x₂−x₁)² + (y₂−y₁)²)')}`]],
g:[
()=>{const t=P([[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17]]);const x1=R(-5,2),y1=R(-5,2),sx=P([1,-1]),sy=P([1,-1]);const x2=x1+sx*t[0],y2=y1+sy*t[1];return num(`Find the distance between (${M(x1)}, ${M(y1)}) and (${M(x2)}, ${M(y2)}).`,t[2],`Horizontal: ${t[0]}, vertical: ${t[1]}. √(${t[0]**2} + ${t[1]**2}) = √${t[2]**2} = ${t[2]}.`)},
()=>{const t=P([[5,12,13],[6,8,10],[9,12,15],[7,24,25]]);return num(`A ${t[2]} ft ladder leans against a wall. Its base is ${t[0]} ft from the wall. How high up the wall does it reach?`,t[1],`${t[0]}² + h² = ${t[2]}² → h² = ${t[2]**2-t[0]**2} → h = ${t[1]} ft.`)},
()=>{const t=P([[3,4,5],[6,8,10],[5,12,13],[9,12,15]]);return num(`A rectangle is ${t[0]} cm by ${t[1]} cm. How long is its diagonal?`,t[2],`The diagonal is the hypotenuse: √(${t[0]**2} + ${t[1]**2}) = ${t[2]} cm.`)},
()=>{const t=P([[3,4,5],[6,8,10],[9,12,15]]);return num(`Ana walks ${t[0]} blocks north, then ${t[1]} blocks east. How far is she from where she started, in a straight line?`,t[2],`North and east are at a right angle: √(${t[0]**2} + ${t[1]**2}) = ${t[2]} blocks.`)},
()=>{const a=R(1,6),b=R(1,6);return num(`Find the distance between (0, 0) and (${a}, ${b}) to the nearest tenth.`,r1(Math.sqrt(a*a+b*b)),`√(${a*a} + ${b*b}) = √${a*a+b*b} ≈ ${M(r1(Math.sqrt(a*a+b*b)))}.`,{tol:.051})},
()=>{return num(`A box is 3 in by 4 in by 12 in. How long is the longest straight rod that fits inside (corner to opposite corner)?`,13,`Base diagonal: √(9 + 16) = 5. Then √(5² + 12²) = √169 = 13 in.`)},
]},
]});

U({id:'m7u11',c:'m7',n:11,t:'Probability, Sampling & Variability',blurb:'Chance, compound events, samples, and comparing populations.',L:[
{t:'Probability Basics',cards:[
['What is probability?',`<p><b>Probability</b> measures how likely an event is, from 0 (impossible) to 1 (certain). ${FH(1,2)} means equally likely to happen or not.</p>${key('P(event) = favorable outcomes ÷ total equally likely outcomes')}`],
['Sample space',`<p>The <b>sample space</b> is the list of all possible outcomes. Rolling a number cube: {1, 2, 3, 4, 5, 6}. P(even) = 3/6 = ${FH(1,2)}.</p>`],
['Complement',`<p>The probability something does NOT happen is <code>1 − P(it happens)</code>. If P(rain) = 0.3, P(no rain) = 0.7.</p>${ex(`<p>A bag has 3 red, 5 blue, 2 green. P(blue) = 5/10 = ${FH(1,2)}. P(not green) = 8/10 = ${FH(4,5)}.</p>`)}`]],
g:[
()=>{const r=R(1,8),b=R(1,8),g=R(1,8);const tot=r+b+g;const c=P([['red',r],['blue',b],['green',g]]);return num(`A bag has ${r} red, ${b} blue, and ${g} green marbles. What is P(${c[0]})? (Fraction.)`,c[1]/tot,`${c[1]} ${c[0]} out of ${tot} total = ${FH(c[1],tot)}.`,{show:FT(c[1],tot),tol:.001})},
()=>{const e=P([['an even number',3],['a number greater than 4',2],['a 1 or a 6',2],['a prime number (2, 3, 5)',3],['a multiple of 3',2],['a number less than 7',6]]);return num(`Roll a fair number cube (1–6). What is P(${e[0]})? (Fraction.)`,e[1]/6,`${e[1]} favorable out of 6 → ${FH(e[1],6)}.`,{show:FT(e[1],6),tol:.001})},
()=>{const p=P([0.1,0.2,0.25,0.35,0.4,0.65,0.8]);return num(`The probability of winning a game is ${M(p)}. What is the probability of NOT winning? (Decimal.)`,1-p,`1 − ${M(p)} = ${M(1-p)}.`)},
bank([
['Which probability means "very likely"?','0.9',['0.1','0.5','0'],'Close to 1 means likely.'],
['A probability of 0 means the event is…','impossible',['certain','likely','unlikely but possible'],'0 = impossible.'],
['Which could NOT be a probability?','1.2',['0','0.75','1'],'Probabilities are between 0 and 1.'],
['A spinner has 4 equal parts: red, red, blue, yellow. P(red)?','1/2',['1/4','1/3','2/3'],'2 red parts out of 4.']]),
()=>{const n=P([10,20,25,50]),k=R(1,n-1);return num(`A raffle has ${n} tickets. You bought ${k}. What is the probability you win? (Fraction.)`,k/n,`${k} out of ${n} = ${FH(k,n)}.`,{show:FT(k,n),tol:.001})},
]},
{t:'Compound Events & Experiments',cards:[
['Compound events',`<p>A <b>compound event</b> combines two or more events. List the sample space with a <b>table</b>, <b>tree diagram</b>, or organized list.</p>${ex(`<p>Flip a coin and roll a cube: 2 × 6 = 12 outcomes. P(heads and 5) = ${FH(1,12)}.</p>`)}`],
['Multiplying for independent events',`<p>When events don't affect each other, <code>P(A and B) = P(A) · P(B)</code>.</p>${ex(`<p>P(two heads in a row) = ${FH(1,2)} · ${FH(1,2)} = ${FH(1,4)}</p>`)}`],
['Experimental probability',`<p><b>Experimental</b> probability comes from trials: (times it happened) ÷ (trials). With more trials, it usually gets closer to the <b>theoretical</b> probability.</p>${ex(`<p>A cube rolled 60 times lands on 4 twelve times: experimental P(4) = 12/60 = 0.2. Theoretical = ${FH(1,6)} ≈ 0.167.</p>`)}${key('Predict: expected count = probability × number of trials.')}`]],
g:[
()=>{const a=P([2,3,4,5]),b=P([2,3,4,6]);return num(`A shirt comes in ${a} colors and ${b} sizes. How many color-size combinations are there?`,a*b,`${a} × ${b} = ${a*b}.`)},
()=>{const e=P([['heads and an even number',3],['tails and a number less than 3',2],['heads and a 6',1],['tails and an odd number',3]]);return num(`Flip a coin and roll a number cube. What is P(${e[0]})? (Fraction.)`,e[1]/12,`12 total outcomes; ${e[1]} favorable → ${FH(e[1],12)}.`,{show:FT(e[1],12),tol:.001})},
()=>{const ev=P([[2,1],[3,2],[4,3],[5,4],[6,5],[7,6],[8,5],[12,1]]);return num(`Roll two number cubes. What is P(the sum is ${ev[0]})? (Fraction.)`,ev[1]/36,`There are 36 outcomes. ${ev[1]} of them sum to ${ev[0]} → ${FH(ev[1],36)}.`,{show:FT(ev[1],36),tol:.001})},
()=>{const n=P([60,120,300,600]),f=P([[1,6],[1,4],[1,3],[1,2],[1,5]]);return num(`The probability of an event is ${FH(f[0],f[1])}. About how many times should it happen in ${n} trials?`,n*f[0]/f[1],`${FH(f[0],f[1])} × ${n} = ${n*f[0]/f[1]}.`)},
()=>{const t=P([20,40,50,80,100]),k=R(1,t/2);return num(`A thumbtack was tossed ${t} times and landed point-up ${k} times. What is the experimental probability of point-up? (Fraction or decimal.)`,k/t,`${k} ÷ ${t} = ${FH(k,t)} = ${M(r2(k/t))}.`,{show:FT(k,t),tol:.001})},
bank([
['A coin is flipped 3 times. How many outcomes are in the sample space?','8',['6','3','9'],'2 × 2 × 2 = 8.'],
['P(rolling a 6 twice in a row with a fair cube) = ?','1/36',['1/6','1/12','2/6'],'1/6 × 1/6 = 1/36.'],
['As the number of trials increases, experimental probability usually…','gets closer to the theoretical probability',['gets farther away','stays the same','becomes 1'],'This is the law of large numbers.']]),
]},
{t:'Sampling & Making Inferences',cards:[
['Population and sample',`<p>The <b>population</b> is the whole group you want to know about. A <b>sample</b> is the part you actually survey.</p>`],
['Good samples',`<p>A <b>random sample</b> gives every member an equal chance to be picked, so it tends to be <b>representative</b>. A <b>biased</b> sample favors some groups — like surveying only the soccer team about favorite sports.</p>`],
['Making predictions',`<p>Use the sample's proportion to estimate the population.</p>${ex(`<p>In a random sample of 50 students, 18 prefer pizza. With 600 students: 18/50 = 0.36 → about 0.36 × 600 = <b>216</b> students.</p>`)}${key('Larger random samples → more reliable estimates.')}`]],
g:[
bank([
['Which sample is most likely to be representative of all students at a school?','20 students chosen randomly from the school list',['The first 20 students to arrive','20 students in the chess club','20 of your friends'],'Random selection from the whole population avoids bias.'],
['A town surveys people at a gym about how often they exercise. The sample is…','biased',['random','representative','a census'],'Gym-goers likely exercise more than the general population.'],
['Why do we use samples instead of the whole population?','Surveying everyone is often too costly or impossible',['Samples are always exact','Populations cannot be counted','Samples are larger'],'Samples save time and money.'],
['Which is more reliable for estimating a population?','A random sample of 200',['A random sample of 20','A biased sample of 500','A sample of only volunteers'],'Bigger random samples give better estimates.']]),
()=>{const s=P([40,50,80,100]),k=R(5,s/2),N=P([500,800,1000,1200,2000]);return num(`In a random sample of ${s} students, ${k} walk to school. About how many of the ${M(N)} students in the school walk?`,k/s*N,`${k}/${s} = ${M(k/s)}. ${M(k/s)} × ${N} = ${M(RD(k/s*N))}.`,{tol:.6})},
()=>{const s=P([20,25,50]),d=R(1,4),N=P([1000,2000,5000]);return num(`A factory tests a random sample of ${s} bulbs; ${d} are defective. About how many defective bulbs would you expect in ${M(N)}?`,d/s*N,`${d}/${s} × ${N} = ${M(d/s*N)}.`)},
()=>{const r=R(2,6),w=R(10,30),tagged=r*R(10,30);return num(`Scientists tag ${tagged} fish and release them. Later, they catch ${w*r} fish and ${w} are tagged. Estimate the number of fish in the lake.`,tagged*r,`Tagged fraction in sample: ${w}/${w*r} = ${FH(1,r)}. So ${tagged} is about ${FH(1,r)} of all fish: ${tagged} × ${r} = ${tagged*r}.`)},
]},
{t:'Comparing Populations',cards:[
['Use samples to compare',`<p>To compare two groups, compare their <b>centers</b> (mean or median) and <b>spreads</b> (MAD or IQR).</p>`],
['Is the difference meaningful?',`<p>Divide the difference in means by the MAD. If the difference is <b>more than about 2 MADs</b>, the groups are meaningfully different.</p>${ex(`<p>Team A mean height 152 cm, Team B 160 cm, both with MAD 3 cm. Difference = 8; 8 ÷ 3 ≈ 2.7 MADs → a meaningful difference.</p>`)}`],
['Overlap',`<p>If the data overlaps a lot (difference less than 1 MAD), you can't confidently say one group is larger.</p>${key('Difference in centers ÷ MAD > 2 → likely a real difference.')}`]],
g:[
()=>{const m=R(3,6),a=R(40,70),k=P([0.5,1,1.5,2.5,3,4]),b=a+k*m;return num(`Group A mean: ${a}. Group B mean: ${M(b)}. Both have a MAD of ${m}. The difference is how many MADs?`,k,`(${M(b)} − ${a}) ÷ ${m} = ${M(k*m)} ÷ ${m} = ${M(k)}.`)},
()=>{const m=R(2,5),a=R(20,50),k=P([0.5,1,3,4]),b=a+k*m;return mc(`Plant A’s mean height is ${a} cm, plant B’s is ${M(b)} cm. Both have MAD ${m} cm. Is the difference meaningful?`,k>2?'Yes — more than 2 MADs apart':'No — less than 2 MADs apart',[k>2?'No — less than 2 MADs apart':'Yes — more than 2 MADs apart'],`Difference ${M(k*m)} ÷ MAD ${m} = ${M(k)} MAD${k===1?'':'s'}.`,{keep:1})},
bank([
['Two samples have very similar means but one has a much larger MAD. What does that mean?','One group’s values are much more spread out',['One group is larger on average','The samples are biased','Nothing'],'MAD measures spread, not center.'],
['To compare typical values of two skewed data sets, use…','medians',['means','ranges','maximums'],'Medians resist skew and outliers.'],
['Random samples from the same population usually…','vary a little from each other',['are identical','are always very different','have the same mean exactly'],'Sample-to-sample variability is normal.']]),
()=>{const a=[R(4,8),R(6,10),R(8,12)],b=a.map(v=>v+R(8,12));const ma=(a[0]+a[1]+a[2])/3,mb=(b[0]+b[1]+b[2])/3;return num(`Sample A: ${a.join(', ')}. Sample B: ${b.join(', ')}. What is the difference between the sample means (B − A)? Round to the nearest tenth.`,r1(mb-ma),`Mean A = ${M(r2(ma))}, Mean B = ${M(r2(mb))}. Difference ≈ ${M(r1(mb-ma))}.`,{tol:.051})},
]},
]});

U({id:'m7u12',c:'m7',n:12,t:'Associations in Data',blurb:'Scatter plots, lines of fit, and two-way tables.',L:[
{t:'Scatter Plots & Association',cards:[
['Scatter plots',`<p>A <b>scatter plot</b> shows pairs of data as points to see whether two variables are related.</p>${PL({x0:0,x1:10,y0:0,y1:10,pts:[[1,2],[2,2.5],[3,4],[4,3.6],[5,5.5],[6,6],[7,6.8],[8,8.2],[9,8.5]],W:280,H:240,r:4})}`],
['Association',`<p><b>Positive association</b>: as x increases, y tends to increase. <b>Negative</b>: as x increases, y tends to decrease. <b>No association</b>: no clear pattern.</p><p>If points cluster close to a line, the association is <b>linear</b> and <b>strong</b>.</p>`],
['Outliers and clusters',`<p>An <b>outlier</b> is a point far from the rest. A <b>cluster</b> is a group of points close together.</p>${key('Association does not prove that one thing causes the other.')}`]],
g:[
()=>{const t=P(['positive','negative','none']);const pts=[];for(let x=1;x<=9;x++){const y=t==='positive'?x*0.9+R(-10,10)/10:t==='negative'?9.5-x*0.9+R(-10,10)/10:R(10,90)/10;pts.push([x,Math.max(.3,Math.min(9.7,y))])}return mc(`What kind of association does the scatter plot show?`,t==='none'?'No association':t==='positive'?'Positive association':'Negative association',['Positive association','Negative association','No association'],t==='none'?'The points show no clear upward or downward trend.':`As x increases, y tends to ${t==='positive'?'increase':'decrease'}.`,{keep:1,fig:PL({x0:0,x1:10,y0:0,y1:10,pts,W:280,H:240,r:4})})},
bank([
['Hours studied vs. test score most likely shows…','a positive association',['a negative association','no association','a vertical line'],'More study tends to go with higher scores.'],
['A car’s age vs. its value most likely shows…','a negative association',['a positive association','no association','perfect association'],'Older cars tend to be worth less.'],
['Shoe size vs. favorite number most likely shows…','no association',['a positive association','a negative association','a strong linear association'],'These are unrelated.'],
['Ice cream sales and sunburns both rise in summer. This means…','they are associated, but one doesn’t necessarily cause the other',['ice cream causes sunburns','sunburns cause ice cream sales','there is no association'],'Hot weather drives both. Association ≠ causation.']]),
()=>{const pts=[];for(let x=1;x<=8;x++)pts.push([x,x+R(-5,5)/10]);const ox=R(2,7);const oy=ox<5?ox+5:ox-5;pts.push([ox+0.5,oy]);return mc(`Which point is an outlier?`,`(${M(ox+0.5)}, ${M(oy)})`,pts.slice(0,8).filter((p,i)=>i%2===0).slice(0,3).map(p=>`(${M(p[0])}, ${M(r1(p[1]))})`),`(${M(ox+0.5)}, ${M(oy)}) is far from the trend of the other points.`,{fig:PL({x0:0,x1:10,y0:0,y1:10,pts:pts.map(p=>[p[0],r1(p[1])]),W:280,H:240,r:4})})},
()=>{const t=P([['positive',1],['negative',-1]]);const pts=[];for(let x=1;x<=9;x++)pts.push([x,t[1]>0?x*0.9+0.5:9.5-x*0.9]);return mc(`The points lie very close to a straight line going ${t[1]>0?'up':'down'} from left to right. How would you describe the association?`,`Strong ${t[0]} linear association`,[`Weak ${t[0]} association`,`Strong ${t[1]>0?'negative':'positive'} linear association`,'No association'],`Points close to a line → strong and linear. ${t[1]>0?'Up':'Down'} to the right → ${t[0]}.`,{fig:PL({x0:0,x1:10,y0:0,y1:10,pts,W:280,H:240,r:4})})}
]},
{t:'Lines of Fit',cards:[
['Drawing a line of fit',`<p>A <b>line of fit</b> (trend line) follows the pattern of a scatter plot, with roughly as many points above as below.</p>${PL({x0:0,x1:10,y0:0,y1:50,ys:5,ye:2,pts:[[1,12],[2,14],[3,20],[4,21],[5,27],[6,29],[7,35],[8,38],[9,41]],lines:[[3.75,8]],W:280,H:240,r:4})}<p>This line is about <code>y = 3.75x + 8</code>.</p>`],
['Interpreting slope and intercept',`${ex(`<p>Line of fit: <code>price = 12w + 30</code> (w = weight in kg).<br>Slope 12: each extra kg adds about $12.<br>Intercept 30: predicted price at 0 kg (may not make real sense).</p>`)}`],
['Predictions and residuals',`<p>Plug in x to <b>predict</b> y. The <b>residual</b> is actual − predicted: positive means the point is above the line.</p>${key('Slope = predicted change in y for each 1 unit of x.')}`]],
g:[
()=>{const m=R(2,15),b=R(5,50),x=R(3,12);return num(`A line of fit is <code>y = ${m}x + ${b}</code>. Predict y when x = ${x}.`,m*x+b,`y = ${m}(${x}) + ${b} = ${m*x+b}.`)},
()=>{const m=R(2,9),b=R(10,40);return mc(`A line of fit for plant height (cm) vs. weeks is <code>h = ${m}w + ${b}</code>. What does ${m} mean?`,`The plant grows about ${m} cm each week`,[`The plant started at ${m} cm`,`The plant grows for ${m} weeks`,`The plant will be ${m} cm tall`],`The slope is the change in height per week.`)},
()=>{const m=R(2,6),b=R(2,10),x=R(2,8),r=RN(-5,5);return num(`A line of fit is <code>y = ${m}x + ${b}</code>. An actual data point is (${x}, ${m*x+b+r}). What is the residual (actual − predicted)?`,r,`Predicted: ${m*x+b}. Residual = ${m*x+b+r} − ${m*x+b} = ${M(r)}.`)},
()=>{const m=-R(2,8),b=R(80,100),x=R(2,8);return mc(`A line of fit for a phone battery is <code>B = ${m}t + ${b}</code> (B in %, t in hours). Which is the best interpretation of the slope?`,`The battery drops about ${-m}% per hour`,[`The battery starts at ${-m}%`,`The battery lasts ${-m} hours`,`The battery gains ${-m}% per hour`],`Slope ${m}: battery changes by ${m}% each hour.`)},
bank([
['A good line of fit should have…','about the same number of points above and below it',['all points above it','all points on it','points only near the ends'],'A line of fit balances the points.'],
['A point is above the line of fit. Its residual is…','positive',['negative','zero','undefined'],'Actual > predicted gives a positive residual.']]),
]},
{t:'Two-Way Tables',cards:[
['Organizing categories',`<p>A <b>two-way table</b> counts data in two categories at once.</p>${TB(['','Has a pet','No pet','Total'],[['6th grade','30','20','<b>50</b>'],['7th grade','15','35','<b>50</b>'],['Total','<b>45</b>','<b>55</b>','<b>100</b>']])}`],
['Relative frequency',`<p>A <b>relative frequency</b> is a count divided by a total. Use <b>row totals</b> to compare groups.</p>${ex(`<p>Of 6th graders, 30/50 = 60% have a pet. Of 7th graders, 15/50 = 30%. Those percents are very different, so grade and pet ownership are <b>associated</b>.</p>`)}`],
['Checking for association',`<p>If the row percentages are about the same, there is <b>no association</b>. If they're quite different, there <b>is</b> an association.</p>${key('Compare percents, not raw counts, when group sizes differ.')}`]],
g:[
()=>{const a=R(10,40),b=R(10,40),c=R(10,40),d=R(10,40);const q=P([['How many students play sports and are in band?',a],['How many students do NOT play sports and are in band?',b],['How many students are in band in total?',a+b],['How many students play sports in total?',a+c],['How many students were surveyed?',a+b+c+d]]);return num(`${q[0]}${TB(['','Plays sports','No sports'],[['Band',a,b],['No band',c,d]])}`,q[1],`Read and add the needed cells. Answer: ${q[1]}.`)},
()=>{const t1=P([40,50,80,100]),p=P([20,25,40,60,75]);const k=t1*p/100;return num(`Of ${t1} 8th graders surveyed, ${k} prefer online classes. What percent is that?`,p,`${k} ÷ ${t1} = ${p/100} = ${p}%.`,{post:'%'})},
()=>{const n1=P([40,50]),n2=P([40,50]),a=R(12,20),base=Math.round(a*n2/n1),b=Math.random()<.5?base+R(-1,1):base+R(10,14);const pa=a/n1,pb=b/n2;const assoc=Math.abs(pa-pb)>0.15;return mc(`Is there an association between grade and liking a game?${TB(['','Likes the game','Doesn’t','Total'],[['6th',a,n1-a,n1],['7th',b,n2-b,n2]])}`,assoc?'Yes — the percents are quite different':'No — the percents are about the same',[assoc?'No — the percents are about the same':'Yes — the percents are quite different'],`6th: ${a}/${n1} ≈ ${Math.round(pa*100)}%. 7th: ${b}/${n2} ≈ ${Math.round(pb*100)}%.`,{keep:1})},
()=>{const a=R(10,30),b=R(10,30);const tot=a+b;return num(`Of the students who walk to school, ${a} are boys and ${b} are girls. What fraction of walkers are girls? (Fraction.)`,b/tot,`${b} ÷ ${tot} = ${FH(b,tot)}.`,{show:FT(b,tot),tol:.001})},
bank([
['In a two-way table, what do you compare to check for association?','Relative frequencies (percents) in each row',['The largest single number','Only the totals','The number of rows'],'Percents let you compare groups of different sizes.'],
['A two-way table shows 80% of dog owners and 78% of non-owners like parks. Is there an association between owning a dog and liking parks?','No, the percents are about the same',['Yes, a strong one','Yes, because 80 > 78','Cannot use percents'],'Nearly equal percents → little or no association.']]),
]},
]});
