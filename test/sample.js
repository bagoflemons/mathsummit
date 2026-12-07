const fs=require('fs'),vm=require('vm');
const files=['core','figs','c6a','c6b','c7a','c7b','c7c','c_add'].map(f=>fs.readFileSync('src/'+f+'.js','utf8')).join('\n')+'\n;globalThis.__U=UNITS;';
const ctx={console,Math,Object,String,Number,Array,Set,JSON,isFinite};vm.createContext(ctx);vm.runInContext(files,ctx);
const strip=s=>String(s).replace(/<span class="fr"><b>(.*?)<\/b><i>(.*?)<\/i><\/span>/g,'($1/$2)').replace(/<sup>(.*?)<\/sup>/g,'^$1').replace(/<svg[\s\S]*?<\/svg>/g,'[FIG]').replace(/<tr>/g,' | ').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');
let holes=0;for(const u of ctx.__U)u.L.forEach((L,li)=>{for(let i=0;i<L.g.length;i++){if(typeof L.g[i]!=='function'){holes++;console.log('HOLE',u.id,li,i)}}});
const which=process.argv[2];
for(const u of ctx.__U){if(which&&!u.id.startsWith(which))continue;u.L.forEach((L,li)=>{L.g.forEach((g,gi)=>{const q=g();console.log(`[${u.id} L${li+1} g${gi}] ${strip(q.q)}\n   ANS: ${q.t==='mc'?strip(q.a)+'   (opts: '+q.ch.map(strip).join(' ; ')+')':q.show+' ('+q.a+')'}\n   EX: ${strip(q.ex)}`)})})}
console.log('holes',holes);
