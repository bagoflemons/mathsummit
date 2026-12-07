// ===== MATH 7 PLUS — Units 5–8 =====
U({id:'m7u5',c:'m7',n:5,t:'Dilations, Similarity & Slope',blurb:'Scale factors, similar figures, and the slope of a line.',L:[
{t:'Dilations',cards:[
['Scaling from a center',`<p>A <b>dilation</b> enlarges or shrinks a figure from a center point by a <b>scale factor</b> k. Every distance from the center is multiplied by k.</p><ul><li>k > 1 → bigger</li><li>0 &lt; k &lt; 1 → smaller</li><li>k = 1 → same size</li></ul>`],
['Dilating from the origin',`<p>With the center at the origin: <code>(x, y) → (kx, ky)</code>.</p>${PL({x0:0,x1:8,y0:0,y1:8,poly:[[1,1],[3,1],[1,3]],poly2:[[2,2],[6,2],[2,6]],W:280,H:260})}<p>The small triangle was dilated by k = 2.</p>`],
['What stays, what changes',`<p>Dilations keep <b>angles</b> the same and keep the shape. Side lengths are multiplied by k. (Area is multiplied by k².)</p>${key('Scale factor = image length ÷ original length.')}`]],
g:[
()=>{const k=P([2,3,0.5,1.5,4]),x=k===0.5||k===1.5?2*RN(-4,4):RN(-4,4),y=k===0.5||k===1.5?2*RN(-4,4):RN(-4,4);return mc(`Dilate (${M(x)}, ${M(y)}) by scale factor ${M(k)} centered at the origin.`,`(${M(k*x)}, ${M(k*y)})`,[`(${M(x+k)}, ${M(y+k)})`,`(${M(k*y)}, ${M(k*x)})`,`(${M(x/k)}, ${M(y/k)})`,`(${M(k*x)}, ${M(y)})`,`(${M(x)}, ${M(k*y)})`],`Multiply each coordinate by ${M(k)}: (${M(k*x)}, ${M(k*y)}).`)},
()=>{const s=R(2,9),k=P([2,3,4,0.5,1.5,2.5]);return num(`A side of length ${s} is dilated by a scale factor of ${M(k)}. What is the new length?`,k*s,`${s} × ${M(k)} = ${M(k*s)}.`)},
()=>{const s=R(2,8),k=P([2,3,4,1.5,0.5]);return num(`A segment of length ${s} becomes ${M(k*s)} after a dilation. What is the scale factor?`,k,`k = new ÷ original = ${M(k*s)} ÷ ${s} = ${M(k)}.`)},
bank([
['A dilation has scale factor 1/3. The image is…','smaller than the original',['larger','the same size','flipped'],'0 < k < 1 shrinks the figure.'],
['Which stays the same under a dilation?','Angle measures',['Side lengths','Perimeter','Area'],'Dilations preserve angles but scale lengths.'],
['A square of side 3 is dilated by 2. What is the new area?','36',['18','12','9'],'New side 6, area 36 (area scales by k² = 4).'],
['Is a dilation with k = 3 a rigid transformation?','No',['Yes','Only if centered at the origin','Sometimes'],'It changes size, so it is not rigid.',1]]),
()=>{const k=P([2,3]),a=R(1,3),b=R(1,3);return mc(`The small triangle has a vertex at (${a}, ${b}). After a dilation from the origin, that vertex is at (${k*a}, ${k*b}). What is the scale factor?`,String(k),[String(k+1),String(1/k===0.5?'0.5':'1/3'),String(k*2)],`(${a}, ${b}) → (${k*a}, ${k*b}): each coordinate × ${k}.`)},
]},
{t:'Similar Figures',cards:[
['What similar means',`<p>Figures are <b>similar</b> (~) if one can be turned into the other with rigid motions and a dilation. Similar figures have <b>equal angles</b> and <b>proportional sides</b>.</p>`],
['Finding a missing side',`${ex(`<p>△ABC ~ △DEF. AB = 4, BC = 6, DE = 10. Find EF.<br>Scale factor = 10 ÷ 4 = 2.5. EF = 6 × 2.5 = <b>15</b>.</p>`)}<p>Or set up a proportion: 4/6 = 10/EF.</p>`],
['AA similarity',`<p>If two angles of one triangle equal two angles of another, the triangles are similar (the third angles must match too). This is how shadows measure tall trees!</p>${ex(`<p>A 6 ft person casts a 4 ft shadow. A tree casts a 20 ft shadow. Tree height: 6/4 = h/20 → h = <b>30 ft</b>.</p>`)}${key('Similar: same shape, maybe different size. Congruent: same shape AND size.')}`]],
g:[
()=>{const a=R(2,9),b=R(2,9),k=P([2,3,1.5,2.5,4]);return num(`△ABC ~ △DEF. AB = ${a}, BC = ${b}, DE = ${M(k*a)}. What is EF?`,k*b,`Scale factor = ${M(k*a)} ÷ ${a} = ${M(k)}. EF = ${b} × ${M(k)} = ${M(k*b)}.`)},
()=>{const p=P([5,6]),s=P([3,4,8]),t=P([12,15,20,24]);return num(`A ${p} ft person casts a ${s} ft shadow. At the same time, a flagpole casts a ${t} ft shadow. How tall is the flagpole?`,p*t/s,`${p}/${s} = h/${t} → h = ${p} × ${t} ÷ ${s} = ${M(p*t/s)} ft.`,{tol:.01})},
()=>{const a=R(30,80),b=R(30,90);return num(`Triangles ABC and XYZ are similar. ∠A = ${a}°, ∠B = ${b}°. What is ∠Z (matching ∠C)?`,180-a-b,`Similar triangles have equal angles. ∠C = 180 − ${a} − ${b} = ${180-a-b}°, so ∠Z = ${180-a-b}°.`)},
()=>{const a=R(20,80),b=R(20,90),c=180-a-b,d=a,e=P([b,b+R(5,10)]);return yn(`Triangle 1 has angles ${a}° and ${b}°. Triangle 2 has angles ${d}° and ${e}°. Must they be similar?`,e===b,e===b?`Two pairs of equal angles → similar (AA).`:`Triangle 1's angles: ${a}°, ${b}°, ${c}°. Triangle 2's: ${d}°, ${e}°, ${180-d-e}°. They don't match, so not similar.`)},
()=>{const w=R(2,6),l=w+R(1,5),k=P([2,3]);return yn(`Is a ${w} × ${l} rectangle similar to a ${w*k} × ${l*k+1} rectangle?`,false,`${w*k} ÷ ${w} = ${k}, but ${l*k+1} ÷ ${l} = ${M(r2((l*k+1)/l))}. The ratios differ, so not similar.`)},
bank([
['Two rectangles: 3 × 5 and 6 × 10. Are they similar?','Yes',['No'],'6/3 = 2 and 10/5 = 2. Same scale factor.',1],
['All circles are…','similar to each other',['congruent to each other','not similar','similar only if the same size'],'Any circle is a dilation of any other circle.'],
['Which is always true about similar figures?','Corresponding angles are equal',['Corresponding sides are equal','They have the same area','They have the same perimeter'],'Similar figures keep angles but scale sides.']]),
]},
{t:'Introducing Slope',cards:[
['Rise over run',`<p>The <b>slope</b> of a line tells how steep it is: <code>slope = rise ÷ run = (change in y) ÷ (change in x)</code>.</p>${PL({x0:0,x1:8,y0:0,y1:8,lines:[[0.75,1]],pts:[[0,1],[4,4]],segs:[[0,1,4,1],[4,1,4,4]],W:280,H:260})}<p>From (0, 1) to (4, 4): rise 3, run 4, slope = ${FH(3,4)}.</p>`],
['Slope triangles',`<p>Any two points on a line make a <b>slope triangle</b>. All slope triangles on the same line are <b>similar</b>, so the slope is the same everywhere on a line.</p>`],
['Lines through the origin',`<p>A line through the origin with slope m has equation <code>y = mx</code>. (Remember y = kx? The slope is the constant of proportionality!)</p>${ex(`<p>Points (2, 1) and (6, 3): slope = (3 − 1) ÷ (6 − 2) = ${FH(2,4)} = ${FH(1,2)}.</p>`)}${key('slope = (y₂ − y₁) ÷ (x₂ − x₁)')}`]],
g:[
()=>{const x1=R(-5,4),y1=R(-5,4),dx=R(1,5),dy=RN(-6,6);return num(`Find the slope of the line through (${M(x1)}, ${M(y1)}) and (${M(x1+dx)}, ${M(y1+dy)}). (Fraction is fine.)`,dy/dx,`slope = (${M(y1+dy)} − ${y1<0?'('+M(y1)+')':y1}) ÷ (${M(x1+dx)} − ${x1<0?'('+M(x1)+')':x1}) = ${dy} ÷ ${dx} = ${FH(dy,dx)}.`,{show:FT(dy,dx),tol:.01})},
()=>{const m=P([1,2,3,0.5]),b=0;return num(`What is the slope of the line?`,m,`From (0, 0) to (2, ${M(2*m)}): rise ${M(2*m)}, run 2. Slope = ${M(m)}.`,{fig:PL({x0:0,x1:6,y0:0,y1:6,lines:[[m,b]],pts:[[2,2*m]],W:280,H:260})})},
()=>{const m=P([2,3,4]);return mc(`A line goes through the origin and (1, ${m}). Which is its equation?`,`y = ${m}x`,[`y = x + ${m}`,`y = ${FH(1,m)}x`,`x = ${m}y`],`Slope = ${m} ÷ 1 = ${m}. Through origin: y = ${m}x.`)},
bank([
['Why do all slope triangles on one line give the same slope?','They are similar triangles',['They are congruent triangles','They all have area 1','Lines curve'],'Similar triangles have proportional sides, so rise/run is constant.'],
['A line rises 6 for every 2 it runs. Its slope is…','3',['1/3','12','4'],'6 ÷ 2 = 3.'],
['Which line is steeper: slope 1/2 or slope 3?','Slope 3',['Slope 1/2','Same steepness'],'Larger slope (in size) means steeper.',1]]),
()=>{const m=R(2,5),x=R(2,6);return num(`A line through the origin has slope ${m}. What is y when x = ${x}?`,m*x,`y = ${m}x = ${m} × ${x} = ${m*x}.`)},
]},
]});

U({id:'m7u6',c:'m7',n:6,t:'Linear Relationships',blurb:'Rates of change, slope, y = mx + b, and writing equations of lines.',L:[
{t:'Comparing Rates',cards:[
['Rate of change',`<p>In a proportional relationship, the <b>rate of change</b> (unit rate) is the slope of its graph. A rate can be shown in a table, a graph, an equation, or words.</p>`],
['Comparing representations',`${ex(`<p>Runner A: <code>d = 7t</code> (meters per second)<br>Runner B:${XY([2,4,6],[15,30,45],'t (s)','d (m)')}B’s rate: 15 ÷ 2 = 7.5 m/s. B is faster.</p>`)}`],
['Reading graphs',`<p>On a distance-time graph, the steeper line is moving faster. Find the slope from two points on each line.</p>${key('Convert every representation to a unit rate, then compare.')}`]],
g:[
()=>{const a=R(4,9),b=a+P([-1,1]),t=P([2,3,4]);const fa=a,fb=b;return mc(`Car A: <code>d = ${fa*10}t</code>. Car B travels ${fb*10*t} miles in ${t} hours. Which is faster?`,fa>fb?'Car A':'Car B',[fa>fb?'Car B':'Car A','They are the same speed'],`A: ${fa*10} mph. B: ${fb*10*t} ÷ ${t} = ${fb*10} mph.`,{keep:1})},
()=>{const m=P([1.5,2,2.5,3,4]),xs=[2,4,6];return num(`What is the rate of change shown in the table?${XY(xs,xs.map(x=>M(m*x)))}`,m,`${M(m*2)} ÷ 2 = ${M(m)}. (Check: ${M(m*4)} ÷ 4 = ${M(m)}.)`)},
()=>{const m1=R(2,4),m2=m1+R(1,2);return mc(`Two lines are graphed. Which has the greater rate of change?`,'Line 2 (dashed)',['Line 1 (solid)','They are equal'],`Line 1 has slope ${m1}; line 2 has slope ${m2}. The steeper line has the greater rate.`,{keep:1,fig:PL({x0:0,x1:5,y0:0,y1:20,ys:2,ye:2,lines:[[m1,0],[m2,0]],W:280,H:260})})},
()=>{const r=P([12,15,18,20]),h=R(3,9);return num(`A pump moves ${r*2} gallons every 2 minutes. At this rate, how many gallons in ${h} minutes?`,r*h,`Rate = ${r*2} ÷ 2 = ${r} gal/min. ${r} × ${h} = ${r*h}.`)},
bank([
['Which shows the greatest rate: y = 4x, a table with (3, 15), or "8 per 2 units"?','The table with (3, 15)',['y = 4x','8 per 2 units','All equal'],'Rates: 4, 15/3 = 5, 8/2 = 4. The table is greatest at 5.'],
['On a distance-time graph, a horizontal segment means…','the object is not moving',['it is moving fastest','it is going backward','time stopped'],'Distance is not changing as time passes: stopped.']]),
]},
{t:'Slope of Any Line',cards:[
['Positive, negative, zero, undefined',`<p><b>Positive</b> slope: line goes up left-to-right. <b>Negative</b>: goes down. <b>Zero</b>: horizontal. <b>Undefined</b>: vertical (run is 0, and you can't divide by 0).</p>${PL({lines:[[1,0],[-1,2]],W:260,H:260})}`],
['Slope from two points',`<p><code>m = (y₂ − y₁) ÷ (x₂ − x₁)</code></p>${ex(`<p>(−2, 5) and (4, 2): m = (2 − 5) ÷ (4 − (−2)) = −3 ÷ 6 = <b>−${FH(1,2)}</b></p>`)}`],
['Slope from a table',`<p>Pick two rows: change in y ÷ change in x.</p>${XY([0,2,4,6],[10,7,4,1])}<p>y drops 3 each time x goes up 2: slope = −${FH(3,2)}.</p>${key('Same order on top and bottom: (y₂ − y₁) and (x₂ − x₁).')}`]],
g:[
()=>{const x1=RN(-6,4),y1=RN(-6,6),dx=RN(-6,6),dy=RN(-8,8);return num(`Find the slope through (${M(x1)}, ${M(y1)}) and (${M(x1+dx)}, ${M(y1+dy)}).`,dy/dx,`m = (${M(y1+dy)} − (${M(y1)})) ÷ (${M(x1+dx)} − (${M(x1)})) = ${M(dy)} ÷ ${M(dx)} = ${FH(dy,dx)}.`,{show:FT(dy,dx),tol:.01})},
()=>{const m=RN(-4,4),b=R(-3,3);return num(`What is the slope of this line?`,m,`From the y-intercept (0, ${M(b)}), move 1 right: y changes by ${M(m)}. Slope = ${M(m)}.`,{fig:PL({lines:[[m,b]],pts:[[0,b],[1,m+b]]})})},
()=>{const m=RN(-5,5),b=R(-10,10),x0=R(-2,2),xs=[x0,x0+1,x0+2,x0+3];return num(`What is the slope shown by the table?${XY(xs,xs.map(x=>M(m*x+b)))}`,m,`y changes by ${M(m)} each time x increases by 1.`)},
bank([
['What is the slope of a horizontal line?','0',['undefined','1','−1'],'y never changes: rise 0 → slope 0.'],
['What is the slope of a vertical line?','undefined',['0','1','infinite but defined'],'Run is 0, and division by 0 is undefined.'],
['A line falls from left to right. Its slope is…','negative',['positive','zero','undefined'],'Going down left to right means negative slope.'],
['Line through (3, 1) and (3, 8). Slope?','undefined',['0','7','7/3'],'Same x → vertical line → undefined slope.'],
['Line through (−2, 4) and (5, 4). Slope?','0',['undefined','4','−2'],'Same y → horizontal line → slope 0.']]),
]},
{t:'Slope-Intercept Form: y = mx + b',cards:[
['The equation of a line',`<p><code>y = mx + b</code>: <b>m</b> is the slope (rate of change) and <b>b</b> is the <b>y-intercept</b> (where the line crosses the y-axis, the starting value).</p>${PL({lines:[[2,-3]],pts:[[0,-3,'(0, −3)']]})}<p>This line is <code>y = 2x − 3</code>: it starts at −3 and rises 2 for every 1 to the right.</p>`],
['In context',`${ex(`<p>A plumber charges $50 to visit plus $40 per hour: <code>C = 40h + 50</code>. Slope 40 = cost per hour. Intercept 50 = starting fee.</p>`)}`],
['Graphing',`<p>Start at (0, b). Use the slope to make more points: up m (or down if negative) for each 1 to the right.</p>${key('Non-proportional linear relationships have b ≠ 0.')}`]],
g:[
()=>{const m=RN(-6,6),b=RN(-9,9);return mc(`In <code>y = ${LIN(m,b)}</code>, what are the slope and y-intercept?`,`slope ${M(m)}, y-intercept ${M(b)}`,[`slope ${M(b)}, y-intercept ${M(m)}`,`slope ${M(m)}, y-intercept ${M(-b)}`,`slope ${M(-m)}, y-intercept ${M(b)}`],`y = mx + b: m = ${M(m)}, b = ${M(b)}.`)},
()=>{const m=RN(-3,3),b=R(-4,4);return mc(`Which equation matches the graph?`,`y = ${LIN(m,b)}`,[`y = ${LIN(-m,b)}`,`y = ${LIN(m,-b||1)}`,`y = ${LIN(b||2,m)}`],`It crosses the y-axis at ${M(b)} and has slope ${M(m)}.`,{fig:PL({lines:[[m,b]],pts:[[0,b]]})})},
()=>{const m=R(2,15),b=R(10,60),x=R(2,10);return mc(`A taxi ride costs <code>C = ${m}m + ${b}</code> dollars for m miles. What does ${b} represent?`,'The starting fee before any miles',[`The cost per mile`,`The total for ${x} miles`,`The number of miles`],`${b} is the y-intercept: the cost when m = 0.`)},
()=>{const m=RN(-5,5),b=RN(-9,9),x=RN(-5,5);return num(`For <code>y = ${LIN(m,b)}</code>, find y when <code>x = ${M(x)}</code>.`,m*x+b,`y = ${M(m)}(${M(x)}) ${SG(b)} ${Math.abs(b)} = ${M(m*x)} ${SG(b)} ${Math.abs(b)} = ${M(m*x+b)}.`)},
()=>{const s=R(200,400),w=R(10,25),t=R(2,8);return num(`A tank starts with ${s} liters and drains ${w} liters per minute. Using <code>V = −${w}t + ${s}</code>, how much is left after ${t} minutes?`,s-w*t,`V = −${w}(${t}) + ${s} = ${s-w*t} liters.`)},
bank([
['Which equation has a slope of −2 and a y-intercept of 5?','y = −2x + 5',['y = 5x − 2','y = 2x + 5','y = −2x − 5'],'m = −2, b = 5.'],
['Which relationship is proportional?','y = 3x',['y = 3x + 1','y = x − 4','y = −2x + 7'],'Only b = 0 passes through the origin.'],
['A line has y-intercept 4. Which point is on it?','(0, 4)',['(4, 0)','(4, 4)','(1, 4)'],'The y-intercept is the point where x = 0.']]),
]},
{t:'Writing Equations of Lines',cards:[
['From slope and a point',`<p>Find m, then plug a point into <code>y = mx + b</code> to solve for b.</p>${ex(`<p>Slope 3 through (2, 11): 11 = 3(2) + b → b = 5 → <b>y = 3x + 5</b>.</p>`)}`],
['From two points',`${ex(`<p>(1, 4) and (3, 10): m = 6 ÷ 2 = 3. 4 = 3(1) + b → b = 1 → <b>y = 3x + 1</b>.</p>`)}`],
['From a story or table',`<p>The starting amount is b; the rate is m. In a table, b is the y-value when x = 0.</p>${ex(`<p>A candle is 20 cm and burns 1.5 cm per hour: <code>h = −1.5t + 20</code>.</p>`)}${key('Horizontal line: y = b. Vertical line: x = a.')}`]],
g:[
()=>{const m=RN(-4,4),b=RN(-8,8),x=RN(-3,4);return mc(`Which line has slope ${M(m)} and passes through (${M(x)}, ${M(m*x+b)})?`,`y = ${LIN(m,b)}`,[`y = ${LIN(m,-b||3)}`,`y = ${LIN(m,m*x+b)}`,`y = ${LIN(-m,b)}`],`${M(m*x+b)} = ${M(m)}(${M(x)}) + b → b = ${M(b)}. So y = ${LIN(m,b)}.`)},
()=>{const m=RN(-4,4),b=RN(-6,6),x1=R(-3,0),x2=x1+R(1,4);return mc(`Which line passes through (${M(x1)}, ${M(m*x1+b)}) and (${M(x2)}, ${M(m*x2+b)})?`,`y = ${LIN(m,b)}`,[`y = ${LIN(-m,b)}`,`y = ${LIN(m,b+2)}`,`y = ${LIN(b||1,m)}`],`m = ${M(m*(x2-x1))} ÷ ${x2-x1} = ${M(m)}. Then b = ${M(b)}.`)},
()=>{const m=RN(-5,5),b=RN(-10,10);return mc(`Which equation matches the table?${XY([0,1,2,3],[b,m+b,2*m+b,3*m+b].map(M))}`,`y = ${LIN(m,b)}`,[`y = ${LIN(b||1,m)}`,`y = ${LIN(m,b+m)}`,`y = ${LIN(-m,b)}`],`When x = 0, y = ${M(b)} (that's b). y changes by ${M(m)} each step (that's m).`)},
()=>{const s=R(10,50),r=R(2,9);return mc(`Zoe has $${s} and saves $${r} each week. Which equation gives her savings S after w weeks?`,`S = ${r}w + ${s}`,[`S = ${s}w + ${r}`,`S = ${r+s}w`,`S = ${r}w − ${s}`],`Start (b) = ${s}, rate (m) = ${r}: S = ${r}w + ${s}.`)},
()=>{const a=RN(-6,6),hv=P(['horizontal','vertical']);return mc(`Which is the equation of the ${hv} line through (${M(a)}, ${M(a+2)})?`,hv==='horizontal'?`y = ${M(a+2)}`:`x = ${M(a)}`,[hv==='horizontal'?`x = ${M(a)}`:`y = ${M(a+2)}`,`y = ${T(a)}`,`y = x + 2`],hv==='horizontal'?`A horizontal line keeps the same y: y = ${M(a+2)}.`:`A vertical line keeps the same x: x = ${M(a)}.`)},
()=>{const m=RN(-4,4),b=RN(-6,6),x=R(1,4);return num(`A line has slope ${M(m)} and passes through (${x}, ${M(m*x+b)}). What is its y-intercept?`,b,`${M(m*x+b)} = ${M(m)}(${x}) + b → b = ${M(m*x+b)} − ${M(m*x)} = ${M(b)}.`)},
]},
]});

U({id:'m7u7',c:'m7',n:7,t:'Linear Equations & Systems',blurb:'Multi-step equations, number of solutions, and systems of equations.',L:[
{t:'Variables on Both Sides',cards:[
['Collect the variables',`<p>Get all variable terms on one side and numbers on the other.</p>${ex(`<p>5x − 3 = 2x + 12<br>3x − 3 = 12 (subtract 2x)<br>3x = 15 (add 3)<br>x = 5</p>`)}`],
['Distribute first',`${ex(`<p>3(x − 4) = 2(x + 1) + 5<br>3x − 12 = 2x + 2 + 5<br>3x − 12 = 2x + 7<br>x = 19</p>`)}`],
['Fractions',`<p>Clear fractions by multiplying both sides by a common denominator.</p>${ex(`<p>${FH(1,2)}x + 3 = ${FH(1,3)}x + 5 → multiply by 6 → 3x + 18 = 2x + 30 → x = 12</p>`)}${key('Simplify each side first, then collect, then solve.')}`]],
g:[
()=>{const a=R(3,9),c=R(1,a-1),x=RN(-8,10),b=RN(-10,10),d=a*x+b-c*x;return num(`Solve: <code>${a}x ${SG(b)} ${Math.abs(b)} = ${c===1?'':c}x ${SG(d)} ${Math.abs(d)}</code>`,x,`Subtract ${c}x: ${a-c}x ${SG(b)} ${Math.abs(b)} = ${M(d)}. Then ${a-c}x = ${M(d-b)}, so x = ${M(x)}.`)},
()=>{const a=R(2,5),p=RN(-6,6),c=R(1,a-1)||1,q=RN(-6,6),x=RN(-6,8);const r=a*(x+p)-c*(x+q);if(a===c)return num('Solve: 4(x − 1) = 2(x + 3)',5,'4x − 4 = 2x + 6 → 2x = 10 → x = 5');return num(`Solve: <code>${a}(x ${SG(p)} ${Math.abs(p)}) = ${c===1?'':c}(x ${SG(q)} ${Math.abs(q)}) ${SG(r)} ${Math.abs(r)}</code>`,x,`Distribute: ${LIN(a,a*p)} = ${LIN(c,c*q+r)}. Subtract ${c}x: ${LIN(a-c,a*p)} = ${M(c*q+r)}. So ${T(a-c)} = ${M(c*q+r-a*p)} and x = ${M(x)}.`)},
()=>{const x=6*RN(-3,4),b=R(1,9);const d=x/2+b-x/3;return num(`Solve: ${FH(1,2)}x + ${b} = ${FH(1,3)}x ${SG(d)} ${Math.abs(d)}`,x,`Multiply everything by 6: 3x + ${6*b} = 2x ${SG(6*d)} ${Math.abs(6*d)}. Subtract 2x: x = ${M(6*d-6*b)}.`)},
()=>{const a=R(2,7),b=R(1,9),c=a+R(1,4),x=RN(-6,6),d=a*x+b-c*x;return num(`Solve: <code>${a}x + ${b} = ${c}x ${SG(d)} ${Math.abs(d)}</code>`,x,`Subtract ${a}x: ${b} = ${c-a}x ${SG(d)} ${Math.abs(d)}. Then ${c-a}x = ${M(b-d)}, x = ${M(x)}.`)},
()=>{const r1v=R(20,40),r2v=r1v+R(5,15),h=R(2,6),s2=R(50,150);const s1=s2+(r2v-r1v)*h;return num(`Plan A costs $${s1} plus $${r1v} per month. Plan B costs $${s2} plus $${r2v} per month. After how many months do they cost the same?`,h,`${s1} + ${r1v}m = ${s2} + ${r2v}m → ${s1-s2} = ${r2v-r1v}m → m = ${h}.`)},
]},
{t:'How Many Solutions?',cards:[
['Three possibilities',`<p>A linear equation in one variable can have:</p><ul><li><b>One solution</b> — like x = 4</li><li><b>No solution</b> — you reach something false, like 3 = 7</li><li><b>Infinitely many</b> — you reach something always true, like 5 = 5</li></ul>`],
['Spotting it fast',`<p>Simplify both sides to <code>ax + b = cx + d</code>.</p><ul><li>a ≠ c → one solution</li><li>a = c and b ≠ d → no solution</li><li>a = c and b = d → infinitely many</li></ul>${ex(`<p>2(x + 3) = 2x + 6 → 2x + 6 = 2x + 6 → infinitely many<br>4x − 1 = 4x + 2 → −1 = 2 → no solution</p>`)}`],
['Why it makes sense',`<p>If both sides are the same expression, every x works. If the x-parts match but the numbers don't, no x can ever fix the difference.</p>${key('Same coefficient on x? Then it is either none or infinite.')}`]],
g:[
()=>{const a=R(2,6),b=RN(-9,9),t=P(['one','none','inf']);let L=`${a}x ${SG(b)} ${Math.abs(b)}`,Rr;if(t==='one'){const c=a+P([1,2,-1]);Rr=`${c}x ${SG(b)} ${Math.abs(b)}`}else if(t==='none'){const d=b+P([1,2,3]);Rr=`${a}x ${SG(d)} ${Math.abs(d)}`}else Rr=`${a}x ${SG(b)} ${Math.abs(b)}`;const ans={one:'One solution',none:'No solution',inf:'Infinitely many solutions'}[t];return mc(`How many solutions: <code>${L} = ${Rr}</code>?`,ans,['One solution','No solution','Infinitely many solutions'],t==='one'?'The x-coefficients are different, so exactly one x works.':t==='none'?'Same x-coefficient but different constants: it simplifies to a false statement.':'Both sides are identical: every x works.',{keep:1})},
()=>{const a=R(2,5),p=R(1,6);const t=P(['inf','none']);const rb=t==='inf'?a*p:a*p+P([1,2]);return mc(`How many solutions: <code>${a}(x + ${p}) = ${a}x + ${rb}</code>?`,t==='inf'?'Infinitely many solutions':'No solution',['One solution','No solution','Infinitely many solutions'],`Distribute: ${a}x + ${a*p} = ${a}x + ${rb}. ${t==='inf'?'Identical sides → infinitely many.':`${a*p} ≠ ${rb} → no solution.`}`,{keep:1})},
()=>{const a=R(2,6),b=R(1,9);return mc(`Which value of ? makes <code>${a}x + ${b} = ?x + ${b+1}</code> have NO solution?`,String(a),[String(a+1),String(a+2),String(b+1),String(2*a)],`With the same x-coefficient (${a}) and different constants (${b} vs ${b+1}), there is no solution.`)},
bank([
['Solving an equation gives 0 = 0. How many solutions?','Infinitely many',['None','One (x = 0)','Two'],'A true statement with no x means every value works.'],
['Solving an equation gives 4 = −1. How many solutions?','None',['One','Infinitely many','x = −1'],'A false statement means no value works.'],
['Which equation has exactly one solution?','3x + 2 = 5x + 2',['3x + 2 = 3x + 5','3(x + 2) = 3x + 6','x − 1 = x + 1'],'Different x-coefficients (3 and 5) → one solution (x = 0).']]),
]},
{t:'Systems of Equations',cards:[
['What a system is',`<p>A <b>system</b> is two (or more) equations together. Its <b>solution</b> is the point (x, y) that makes <i>both</i> true — where the lines <b>intersect</b>.</p>${PL({lines:[[1,1],[-1,5]],pts:[[2,3,'(2, 3)']]})}`],
['Solving by substitution',`<p>If one equation says y equals something, replace y in the other equation.</p>${ex(`<p>y = 2x + 1 and y = −x + 7<br>2x + 1 = −x + 7 → 3x = 6 → x = 2<br>y = 2(2) + 1 = 5 → solution <b>(2, 5)</b></p>`)}`],
['Special cases',`<p><b>Parallel lines</b> (same slope, different intercepts) never meet → <b>no solution</b>. <b>The same line</b> → <b>infinitely many</b> solutions.</p>${key('Check your solution in BOTH equations.')}`]],
g:[
()=>{const x=RN(-5,5),y=RN(-6,6),m1=RN(-3,3);let m2=RN(-3,3);if(m2===m1)m2=m1+1;const b1=y-m1*x,b2=y-m2*x;return mc(`Solve the system: <code>y = ${LIN(m1,b1)}</code> and <code>y = ${LIN(m2,b2)}</code>`,`(${M(x)}, ${M(y)})`,[`(${M(y)}, ${M(x)})`,`(${M(-x)}, ${M(y)})`,`(${M(x)}, ${M(-y)||5})`],`Set equal: ${LIN(m1,b1)} = ${LIN(m2,b2)} → ${T(m1-m2)} = ${M(b2-b1)} → x = ${M(x)}. Then y = ${M(y)}.`)},
()=>{const x=RN(-4,4),y=RN(-4,5),m1=RN(-2,2);let m2=-m1||2;if(m2===m1)m2=m1+1;return mc(`What is the solution to the system graphed?`,`(${M(x)}, ${M(y)})`,[`(${M(y)}, ${M(x)})`,`(0, ${M(y-m1*x)})`,`(0, ${M(y-m2*x)})`],`The lines cross at (${M(x)}, ${M(y)}).`,{fig:PL({lines:[[m1,y-m1*x],[m2,y-m2*x]],pts:[[x,y]]})})},
()=>{const x=RN(-5,5),y=RN(-5,5),a=R(1,3),b=R(1,3);const c=a*x+b*y,v=P([[x,y],[x,y+1],[x+1,y]]);const ok=v[0]===x&&v[1]===y;return yn(`Is (${M(v[0])}, ${M(v[1])}) a solution to the system <code>${a===1?'':a}x + ${b===1?'':b}y = ${M(c)}</code> and <code>y = x ${SG(y-x)} ${Math.abs(y-x)}</code>?`,ok,`Check both: ${a}(${M(v[0])}) + ${b}(${M(v[1])}) = ${M(a*v[0]+b*v[1])}${a*v[0]+b*v[1]===c?' ✓':' ✗'}; ${M(v[0])} ${SG(y-x)} ${Math.abs(y-x)} = ${M(v[0]+y-x)}${v[0]+y-x===v[1]?' ✓':' ✗'}.`)},
()=>{const m=RN(-3,3),b1=R(-5,5),b2=b1+P([2,3,-2]);return mc(`How many solutions does the system have? <code>y = ${LIN(m,b1)}</code> and <code>y = ${LIN(m,b2)}</code>`,'No solution',['One solution','No solution','Infinitely many solutions'],`Same slope (${M(m)}), different y-intercepts: parallel lines never meet.`,{keep:1})},
()=>{const x=RN(-6,6),k=R(2,4),b=RN(-6,6);const y=k*x+b;const s=x+y;return num(`Solve the system for x: <code>y = ${LIN(k,b)}</code> and <code>x + y = ${M(s)}</code>.`,x,`Substitute: x + ${LIN(k,b)} = ${M(s)} → ${k+1}x ${SG(b)} ${Math.abs(b)} = ${M(s)} → ${k+1}x = ${M(s-b)} → x = ${M(x)}.`)},
]},
{t:'Systems Word Problems',cards:[
['Set up two equations',`<p>Name two unknowns, then write one equation for each fact.</p>${ex(`<p>Adult tickets $8, kid tickets $5. 10 tickets cost $65.<br>a + k = 10 and 8a + 5k = 65<br>Substitute a = 10 − k: 8(10 − k) + 5k = 65 → 80 − 3k = 65 → k = 5, a = 5.</p>`)}`],
['Elimination (adding equations)',`<p>If one variable has opposite coefficients, add the equations to eliminate it.</p>${ex(`<p>x + y = 12 and x − y = 4. Add: 2x = 16 → x = 8, y = 4.</p>`)}`],
['Comparing plans',`<p>"When are they equal?" problems are systems: set the two expressions equal.</p>${key('Two unknowns need two equations.')}`]],
g:[
()=>{const a=R(4,12),b=R(2,a-1),n=R(8,20),x=R(1,n-1);const tot=a*x+b*(n-x);return num(`Adult tickets cost $${a} and child tickets cost $${b}. A group bought ${n} tickets for $${tot}. How many adult tickets?`,x,`a + c = ${n}, ${a}a + ${b}c = ${tot}. Substitute c = ${n} − a: ${a}a + ${b}(${n} − a) = ${tot} → ${T(a-b,'a')} = ${tot-b*n} → a = ${x}.`)},
()=>{const x=R(5,30),y=R(1,x-1);return num(`Two numbers add to ${x+y}. Their difference is ${x-y}. What is the larger number?`,x,`x + y = ${x+y} and x − y = ${x-y}. Add: 2x = ${2*x}, x = ${x}.`)},
()=>{const c=R(2,6),d=R(4,10),n=R(10,30),k=R(1,n-1);const legs=c===2?null:0;return num(`A farm has chickens (2 legs) and cows (4 legs): ${n} animals and ${2*(n-k)+4*k} legs in total. How many cows?`,k,`c + w = ${n}, 2c + 4w = ${2*(n-k)+4*k}. Substitute c = ${n} − w: 2(${n} − w) + 4w = ${2*(n-k)+4*k} → 2w = ${2*k} → w = ${k}.`)},
()=>{const x=RN(-6,8),y=RN(-6,8);return mc(`Solve: <code>x + y = ${M(x+y)}</code> and <code>x − y = ${M(x-y)}</code>`,`(${M(x)}, ${M(y)})`,[`(${M(y)}, ${M(x)})`,`(${M(x+y)}, ${M(x-y)})`,`(${M(-x)}, ${M(-y)})`],`Add the equations: 2x = ${M(2*x)} → x = ${M(x)}. Then y = ${M(x+y)} − (${M(x)}) = ${M(y)}.`)},
()=>{const f1=R(20,60),r1=R(5,10),r2=r1+R(2,6),m=R(3,10),f2=f1+(r1-r2)*m;if(f2<0)return num('Gym A: $40 + $5/visit. Gym B: $10 + $8/visit. Visits when equal?',10,'40 + 5v = 10 + 8v → 30 = 3v → v = 10');return num(`Gym A: $${f1} + $${r1} per visit. Gym B: $${f2} + $${r2} per visit. After how many visits is the cost the same?`,m,`${f1} + ${r1}v = ${f2} + ${r2}v → ${f1-f2} = ${r2-r1}v → v = ${m}.`)},
]},
]});

U({id:'m7u8',c:'m7',n:8,t:'Functions & Volume',blurb:'Functions, comparing and interpreting them, and volume of cylinders, cones, and spheres.',L:[
{t:'What Is a Function?',cards:[
['Exactly one output',`<p>A <b>function</b> is a rule that gives <b>exactly one output for each input</b>.</p>${XY([1,2,3,4],[5,7,9,11],'input','output')}<p>This is a function. Each input has one output.</p>`],
['Not a function',`${XY([2,3,3,5],[4,6,8,10],'input','output')}<p>Input 3 has two outputs (6 and 8), so this is <b>not</b> a function. (Two inputs sharing an output is fine.)</p>`],
['On a graph',`<p><b>Vertical line test:</b> if any vertical line hits the graph more than once, it is not a function. A vertical line itself is not a function.</p>${key('Repeated input with different outputs → NOT a function.')}`]],
g:[
()=>{const isF=Math.random()<.5;const xs=SH([1,2,3,4,5,6]).slice(0,4);if(!isF)xs[3]=xs[R(0,2)];const ys=xs.map(()=>R(1,12));if(!isF){const i=xs.indexOf(xs[3]);if(ys[i]===ys[3])ys[3]+=1}return yn(`Is this relation a function?${XY(xs,ys)}`,isF,isF?'Every input appears once, so each input has exactly one output.':`Input ${xs[3]} has two different outputs, so it is not a function.`)},
()=>{const pts=[[1,R(1,9)],[2,R(1,9)],[3,R(1,9)]];const bad=Math.random()<.5;if(bad)pts.push([P([1,2,3]),10]);else pts.push([4,R(1,9)]);return yn(`Is {${pts.map(p=>`(${p[0]}, ${p[1]})`).join(', ')}} a function?`,!bad,bad?`Input ${pts[3][0]} appears twice with different outputs.`:'Each input appears once.')},
bank([
['Which can NEVER be the graph of a function?','A vertical line',['A horizontal line','A line with slope 2','A curve shaped like a U opening up'],'A vertical line fails the vertical line test.'],
['A function assigns…','exactly one output to each input',['one input to each output','two outputs to each input','any outputs'],'That is the definition of a function.'],
['Is "input a student, output their birthday" a function?','Yes',['No'],'Each student has exactly one birthday.',1],
['Is "input a birthday, output a student with that birthday" a function?','No',['Yes'],'One birthday could match several students.',1]]),
()=>{const m=R(2,6),b=R(-5,5),x=R(-4,6);return num(`For the function <code>y = ${LIN(m,b)}</code>, what is the output for input ${M(x)}?`,m*x+b,`y = ${m}(${M(x)}) ${SG(b)} ${Math.abs(b)} = ${M(m*x+b)}.`)},
]},
{t:'Linear & Nonlinear Functions',cards:[
['Linear functions',`<p>A <b>linear function</b> has a constant rate of change: <code>y = mx + b</code>. Its graph is a straight line; its table has equal steps.</p>`],
['Nonlinear functions',`<p>If the rate of change is not constant, it's <b>nonlinear</b>. Examples: <code>y = x²</code>, <code>A = πr²</code>, <code>y = 2ˣ</code>.</p>${XY([0,1,2,3],[0,1,4,9])}<p>Differences 1, 3, 5 → not constant → nonlinear.</p>`],
['Comparing functions',`<p>Compare <b>rate of change</b> (slope) and <b>initial value</b> (y-intercept), even when shown in different forms.</p>${key('Equal differences in y for equal steps in x → linear.')}`]],
g:[
()=>{const lin=Math.random()<.5,m=R(2,5),b=R(0,5),xs=[0,1,2,3];const ys=lin?xs.map(x=>m*x+b):xs.map(x=>x*x+b);return yn(`Is the function in this table linear?${XY(xs,ys)}`,lin,lin?`y increases by ${m} each time: constant rate, so linear.`:`Differences are ${ys[1]-ys[0]}, ${ys[2]-ys[1]}, ${ys[3]-ys[2]}: not constant, so nonlinear.`)},
bank([
['Which function is nonlinear?','y = x² + 1',['y = 3x + 1','y = −x','y = 0.5x − 7'],'x² makes the rate of change grow: nonlinear.'],
['Which is linear?','y = 4 − 2x',['y = 2ˣ','y = x³','A = πr²'],'4 − 2x = −2x + 4, a line.'],
['The area of a square as a function of its side length is…','nonlinear',['linear','not a function','constant'],'A = s² is not a straight line.'],
['The perimeter of a square as a function of its side length is…','linear',['nonlinear','not a function','constant'],'P = 4s is a line through the origin.']]),
()=>{const m1=R(2,6),b1=R(0,10),m2=m1+P([-1,1,2]),b2=R(0,10);return mc(`Function A: <code>y = ${LIN(m1,b1)}</code>. Function B:${XY([0,1,2],[b2,m2+b2,2*m2+b2])}Which has the greater rate of change?`,m1>m2?'Function A':'Function B',[m1>m2?'Function B':'Function A','They are equal'],`A’s rate is ${m1}. B’s rate is ${m2} (y goes up ${m2} per step).`,{keep:1})},
()=>{const m1=R(1,5),b1=R(0,10),b2=b1+P([-3,-2,2,3,5]),m2=R(1,5);return mc(`Function A: <code>y = ${LIN(m1,b1)}</code>. Function B:${XY([0,2,4],[b2,2*m2+b2,4*m2+b2])}Which has the greater initial value (y when x = 0)?`,b1>b2?'Function A':'Function B',[b1>b2?'Function B':'Function A','They are equal'],`A starts at ${b1}. B starts at ${b2}.`,{keep:1})},
()=>{const m=R(2,7),b=R(1,20),x=R(2,8);return num(`A linear function has initial value ${b} and rate of change ${m}. What is its output when the input is ${x}?`,m*x+b,`y = ${m}x + ${b} = ${m}(${x}) + ${b} = ${m*x+b}.`)},
]},
{t:'Interpreting Graphs',cards:[
['Increasing and decreasing',`<p>Read graphs left to right. Where the graph goes <b>up</b>, the function is <b>increasing</b>; where it goes <b>down</b>, it's <b>decreasing</b>; flat means <b>constant</b>.</p>${PL({x0:0,x1:10,y0:0,y1:10,segs:[[0,2,3,8],[3,8,6,8],[6,8,10,0]],W:300,H:240,xl:'time',yl:'height'})}<p>Up from 0 to 3, constant from 3 to 6, down from 6 to 10.</p>`],
['Telling the story',`<p>A distance-from-home graph: going up = moving away, flat = stopped, going down = heading home. A steeper part means faster.</p>`],
['Reading values',`<p>Find an input on the horizontal axis, go up to the graph, then across to read the output.</p>${key('Always read graphs from left to right.')}`]],
g:[
()=>{const a=R(2,4),h=R(5,9),b=a+R(2,3),c=10;return mc(`The graph shows a hiker's distance from camp. What happens between x = ${a} and x = ${b}?`,'The hiker is stopped',['The hiker walks away from camp','The hiker walks toward camp','The hiker is at camp'],`The graph is flat from ${a} to ${b}: distance doesn't change.`,{fig:PL({x0:0,x1:10,y0:0,y1:10,segs:[[0,0,a,h],[a,h,b,h],[b,h,c,0]],W:300,H:240})})},
()=>{const a=R(2,4),h=R(5,9),b=a+R(2,3);return num(`Read the graph. What is y when x = ${a}?`,h,`Go up from x = ${a} to the graph; it is at height ${h}.`,{fig:PL({x0:0,x1:10,y0:0,y1:10,segs:[[0,0,a,h],[a,h,b,h],[b,h,10,0]],W:300,H:240})})},
()=>{const a=R(2,4),h=R(5,9),b=a+R(2,3);return mc(`On which interval is the function decreasing?`,`From x = ${b} to x = 10`,[`From x = 0 to x = ${a}`,`From x = ${a} to x = ${b}`,'It never decreases'],`The graph goes down from x = ${b} to 10.`,{fig:PL({x0:0,x1:10,y0:0,y1:10,segs:[[0,0,a,h],[a,h,b,h],[b,h,10,0]],W:300,H:240})})},
bank([
['A graph of water in a bathtub goes up, stays flat, then drops quickly. What story fits?','Filled, someone bathed, then the drain was opened',['Drained, then filled','Never changed','Filled the whole time'],'Up = filling, flat = no change, down = draining.'],
['On a distance-from-home graph, a line going down means you are…','getting closer to home',['getting farther from home','stopped','going faster always'],'Distance from home is decreasing.'],
['On a speed-time graph, a steep upward segment means…','speeding up quickly',['slowing down','constant speed','stopped'],'Speed increasing fast.']]),
]},
{t:'Volume of Cylinders, Cones & Spheres',cards:[
['Cylinders',`<p>A cylinder is like a prism with a circle base: <code>V = πr²h</code>.</p>${CY('r = 3','h = 10')}<p>V = π · 9 · 10 = 90π ≈ <b>282.6</b></p>`],
['Cones',`<p>A cone holds exactly ${FH(1,3)} of a cylinder with the same base and height: <code>V = ${FH(1,3)}πr²h</code>.</p>${ex(`<p>r = 3, h = 10: V = ${FH(1,3)} · 90π = 30π ≈ <b>94.2</b></p>`)}`],
['Spheres',`<p><code>V = ${FH(4,3)}πr³</code>.</p>${ex(`<p>r = 3: V = ${FH(4,3)} · π · 27 = 36π ≈ <b>113.04</b></p>`)}${key('Cylinder πr²h · Cone ⅓πr²h · Sphere ⁴⁄₃πr³')}`]],
g:[
()=>{const r=R(2,8),h=R(2,12);return num(`Find the volume of a cylinder with radius ${r} and height ${h}. Use 3.14; round to the nearest tenth.`,r1(3.14*r*r*h),`V = πr²h ≈ 3.14 × ${r*r} × ${h} = ${M(r1(3.14*r*r*h))}.`,{tol:.11,fig:CY('r = '+r,'h = '+h)})},
()=>{const r=R(2,9),h=3*R(1,6);return mc(`What is the exact volume of a cone with radius ${r} and height ${h}?`,`${r*r*h/3}π`,[`${r*r*h}π`,`${2*r*h/3}π`,`${r*h/3}π`],`V = ${FH(1,3)}πr²h = ${FH(1,3)} · π · ${r*r} · ${h} = ${r*r*h/3}π.`,{fig:CY('r = '+r,'h = '+h,1)})},
()=>{const r=3*R(1,3);return mc(`What is the exact volume of a sphere with radius ${r}?`,`${4*r**3/3}π`,[`${4*r*r}π`,`${r**3}π`,`${4*r**3}π`,`${2*r**3}π`,`${r*r}π`],`V = ${FH(4,3)}πr³ = ${FH(4,3)} · ${r**3}π = ${4*r**3/3}π.`)},
()=>{const r=R(2,6),h=R(3,12);return num(`A cone has radius ${r} and height ${h}. Use 3.14 and round to the nearest tenth to find its volume.`,r1(3.14*r*r*h/3),`V = ${FH(1,3)} × 3.14 × ${r*r} × ${h} ≈ ${M(r1(3.14*r*r*h/3))}.`,{tol:.11})},
()=>{const r=R(2,6),h=R(2,10);return num(`A cylinder has volume ${r*r*h}π cm³ and radius ${r} cm. What is its height?`,h,`πr²h = ${r*r*h}π → ${r*r}h = ${r*r*h} → h = ${h} cm.`)},
bank([
['A cone and a cylinder have the same base and height. The cylinder holds 60 cm³. The cone holds…','20 cm³',['60 cm³','180 cm³','30 cm³'],'A cone is 1/3 of the matching cylinder.'],
['If the radius of a sphere doubles, its volume is multiplied by…','8',['2','4','6'],'r³ → (2r)³ = 8r³.'],
['Which formula gives the volume of a sphere?','(4/3)πr³',['πr²h','(1/3)πr²h','4πr²'],'Sphere: (4/3)πr³.']]),
]},
]});
