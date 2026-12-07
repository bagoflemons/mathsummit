const fs=require('fs'),vm=require('vm');
const files=['core','figs','c6a','c6b','c7a','c7b','c7c','c_add'].map(f=>fs.readFileSync('src/'+f+'.js','utf8')).join('\n')+'\n;globalThis.__U=UNITS;globalThis.__chk=checkAns;globalThis.__parse=parseAns;';
const ctx={console,Math,Object,String,Number,Array,Set,JSON,isFinite,parseFloat};vm.createContext(ctx);vm.runInContext(files,ctx);
const U=ctx.__U;let nl=0,ng=0,errs={};
const bad=s=>/NaN|undefined(?! slope)|Infinity|\[object|null|[^−\w]-\d/.test(s);
for(const u of U){u.L.forEach((L,li)=>{nl++;if(L.g.length<4)console.log('FEW GENS',u.id,li,L.g.length);
  for(const c of L.cards){if(bad(c[1].replace(/<[^>]+>/g,'').replace(/undefined/g,'')))console.log('BAD CARD',u.id,li,c[0])}
  L.g.forEach((g,gi)=>{ng++;for(let t=0;t<400;t++){let q;const k=u.id+' L'+(li+1)+' g'+gi;try{q=g()}catch(e){errs[k]=(errs[k]||'')+' THROW '+e.message;break}
    const txt=(q.q+'|'+q.ex+'|'+(q.ch||[]).filter(c=>c!=='undefined').join('|')).replace(/<[^>]+>/g,' ')+'|'+(q.t==='num'?q.show:'');const _x='|'+q.ex+'|'+(q.ch||[]).filter(c=>c!=='undefined').join('|')+'|'+(q.t==='num'?q.show:'')+'|'+q.fig;
    if(bad(txt)){errs[k]='BAD TEXT: '+txt.slice(0,300);break}
    if(q.t==='mc'){if(!q.ch.includes(q.a)){errs[k]='ans not in choices '+q.a;break}if(new Set(q.ch).size!==q.ch.length){errs[k]='dupe choices '+q.ch.join(' / ');break}if(q.ch.length<2){errs[k]='few choices '+q.q;break}if(q.ch.length<3&&!['Yes','No'].includes(q.a)&&!/same|equal|Line|Function|Class|Car|Plant/.test(q.ch.join())){errs[k]='2 choices: '+q.ch.join(' / ')+' Q:'+q.q.slice(0,80);break}}
    else{if(!isFinite(q.a)){errs[k]='nonfinite '+q.q;break}if(!ctx.__chk(q,q.show.replace(/<[^>]+>/g,''))){errs[k]='show not accepted: '+q.show+' vs '+q.a+' Q:'+q.q.slice(0,120);break}}
  }})})}
console.log('units',U.length,'lessons',nl,'gens',ng);for(const k in errs)console.log(k,'=>',errs[k]);
