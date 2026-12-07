import asyncio,random
from playwright.async_api import async_playwright
async def answer_all(pg,ratio=1.0,exam=False):
  while True:
    q=await pg.evaluate('(()=>{const Q=__t.Q();if(!Q)return null;const q=Q.items[Q.i];return {t:q.t,a:q.t==="mc"?q.a:q.show,ch:q.ch||[],i:Q.i,n:Q.items.length}})()')
    if not q: return
    good=random.random()<ratio
    if q['t']=='mc':
      idx=q['ch'].index(q['a']); idx=idx if good else (idx+1)%len(q['ch'])
      await pg.click(f'[data-act=pick][data-k="{idx}"]')
    else: await pg.fill('#ai',q['a'] if good else '-123456')
    if exam:
      if q['i']<q['n']-1: await pg.click('[data-act=next]')
      else: await pg.click('[data-act=submit]'); await pg.wait_for_timeout(200); return
    else: await pg.keyboard.press('Enter'); await pg.keyboard.press('Enter')
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    for W,H,tag in [(1280,900,'d'),(390,844,'m')]:
      pg=await b.new_page(viewport={'width':W,'height':H})
      errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
      await pg.goto('file:///home/claude/mathsummit-repo/test/t.html');await pg.wait_for_timeout(300)
      await pg.fill('#nm','Hudson');await pg.click('#obf button');await pg.wait_for_timeout(200)
      await pg.screenshot(path=f'test/{tag}_home.png')
      await pg.click('.hero [data-act=open]');await pg.wait_for_timeout(300)
      await pg.screenshot(path=f'test/{tag}_unitvid.png',full_page=True)
      await pg.click('[data-act=watched]');await pg.wait_for_timeout(200)
      await pg.click('[data-act=lesson][data-id=m6u7l1]')
      for k in range(4): await pg.click('[data-act=card][data-d="1"]')
      await pg.screenshot(path=f'test/{tag}_warm.png',full_page=True)
      await pg.click('[data-act=whint]');await pg.wait_for_timeout(100)
      wu=await pg.evaluate('(()=>{return null})()')
      await pg.screenshot(path=f'test/{tag}_warmhint.png',full_page=True)
      if tag=='d':
        # render every lesson incl warm-up
        ids=await pg.evaluate('UNITS.flatMap(u=>u.L.map(l=>[l.id,l.cards.length]))')
        await pg.evaluate('(()=>{const S=__t.S();UNITS.forEach(u=>{S.V[u.id]=true;S.B[u.id]={pass:true,best:.9,tries:1};u.L.forEach(l=>{S.L[l.id]={pass:true,best:.8,stars:2,tries:1}})});__t.setS({})})()')
        for lid,n in ids:
          await pg.evaluate(f'document.querySelector("main").insertAdjacentHTML("beforeend","<button id=xx data-act=lesson data-id={lid}></button>")');await pg.click('#xx')
          for k in range(n): await pg.click('[data-act=card][data-d="1"]')
          await pg.click('[data-act=whint]');
        print('lessons',len(ids))
        for uid in ['m7u2','m7u6','m6u10','m7u11']:
          await pg.evaluate(f'document.querySelector("main").insertAdjacentHTML("beforeend","<button id=xx data-act=boss data-id={uid}></button>")');await pg.click('#xx');await answer_all(pg,.9);await pg.wait_for_timeout(100);await pg.click('[data-act=home]')
        await pg.click('[data-act=exam][data-id=e2]');await answer_all(pg,.85,True);await pg.wait_for_timeout(300)
        await pg.click('[data-act=home]');await pg.click('[data-act=unit][data-id=m7u2]');await pg.screenshot(path='test/d_unitdone.png',full_page=True)
        await pg.click('[data-act=showvid]');await pg.screenshot(path='test/d_rewatch.png')
      print(tag,'errors',errs)
    await b.close()
asyncio.run(main())
