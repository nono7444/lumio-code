import json,re,sys,time,threading
src=open('ui.py').read().split("with sync_playwright() as p:")[0]; PORT=5200+['html','js','ts','py','term','node','data','api','react','app'].index(sys.argv[1]); exec(src.split("import ssl")[0].replace("5198","PORT").replace('/home/claude/lumio-code/dist','/tmp/dt'))
C=json.load(open('c.json')); only=sys.argv[1]; SER=int(sys.argv[2]) if len(sys.argv)>2 else 1; kinds={}; fails=[]
with sync_playwright() as p:
  b=p.chromium.launch(args=['--no-proxy-server']); cx=b.new_context(viewport={'width':375,'height':667},has_touch=True,is_mobile=True); pg=cx.new_page(); pg.set_default_timeout(12000)
  pg.on('pageerror',lambda e:fails.append(('PAGEERR',str(e)[:300]))); pg.on('console',lambda m:fails.append(('CON',m.text[:200])) if m.type=='error' else None)
  pg.goto('http://127.0.0.1:'+str(PORT)+'/'); pg.wait_for_selector('.board')
  c=next(x for x in C if x['id']==only); pg.get_by_label('Changer de langage').or_(pg.locator('.langbtn')).first.click(); pg.locator('.picks button').nth([x['id'] for x in C].index(only)).click()
  cur='';n=0;foot=lambda:pg.locator('.foot .cap').last
  for ci,ch in enumerate(c['chapters']):
    for li,l in enumerate(ch['lessons']):
      try:
       for tour in range(1+SER):
        if tour==0: pg.locator('.big.now').click()
        elif l.get('key')=='projet': break
        else: pg.get_by_role('button',name='Encore 10 exercices').click(); pg.wait_for_selector('.lbody .q')
        wrong=set()
        for guard in range(70):
          if pg.locator('.end').count(): break
          if pg.locator('.sheet').count():
            pg.get_by_role('button',name='Continuer sans batterie').click(); continue
          h=pg.locator('.lbody h1').first.inner_text().strip(); cur=f"{l['id']} / {h[:50]}"
          o=pg.evaluate("[document.documentElement.scrollWidth,document.querySelector('.lbody').scrollWidth-document.querySelector('.lbody').clientWidth]")
          if o[0]>375 or o[1]>0: fails.append(('OVERFLOW',cur,o))
          s=pg.evaluate('JSON.parse(JSON.stringify(window.__step))'); h=s['ref']; cur=h+' '+cur
          n+=1; t=s['t']; bad=(h not in wrong) and t in('choice','fill','bug','order','code','type') and n%3==0; kinds[t]=kinds.get(t,0)+1
          if bad: wrong.add(h)
          if t=='info':
            if s.get('view'): pg.frame_locator('.preview').last.locator('body').wait_for(state='attached')
            if s.get('view') and only in('react','app'):
              pg.wait_for_timeout(500)
              if pg.locator('.rprev .err').count(): fails.append(('APERCU',cur,pg.locator('.rprev .err').inner_text()))
              if s.get('tv'): pg.wait_for_timeout(300); pg.locator('.lbody').evaluate('e=>e.scrollTo(0,9999)'); pg.get_by_label('Droite').click(); pg.wait_for_timeout(200); pg.screenshot(path='tv.png')
          elif t=='choice': pg.locator('.opts button').nth((s['a']+1)%len(s['opts']) if bad else s['a']).click()
          elif t=='type': pg.locator('.typed').fill('zzz' if bad else s['ans'])
          elif t=='bug': k=s['line']-1; pg.locator('.bugs button').nth((k+1)%len(s['code'].split('\n')) if bad else k).click()
          elif t=='fill':
            a=([next(y for y in s['bank'] if y!=s['a'][0])] if len(s['a'])==1 else s['a'][::-1]) if bad else s['a']; used=[]
            hs=pg.locator('.hole'); a=[x for j,x in enumerate(a) if not(hs.nth(j).get_attribute('class') or '').count('set')]
            for x in a:
              i=next(i for i,y in enumerate(s['bank']) if y==x and i not in used and pg.locator('.bank button').nth(i).is_enabled()); used.append(i); pg.locator('.bank button').nth(i).click()
          elif t=='order':
            for x in (s['lines'][::-1] if bad else s['lines'][pg.locator('.stack button').count():]):
              bs=pg.locator('.bag button:not(:disabled)'); txt=[bs.nth(i).locator('code').text_content() for i in range(bs.count())]; bs.nth(txt.index(x)).click()
          elif t=='match':
            for a,z in s['pairs']:
              L=pg.locator('.match > div').nth(0).locator('button'); R=pg.locator('.match > div').nth(1).locator('button')
              L.nth([L.nth(i).inner_text() for i in range(L.count())].index(a)).click(); R.nth([R.nth(i).inner_text() for i in range(R.count())].index(z)).click()
          elif t=='term':
            for cmd in s['sol']: pg.locator('#xcmd').fill(cmd); pg.keyboard.press('Enter'); pg.wait_for_timeout(120)
            if l['id']=='term-6': pg.screenshot(path='term6.png')
            foot().click(); pg.wait_for_selector('.fok,.fno')
            if pg.locator('.fno').count(): fails.append(('REFUS TERM',cur,pg.locator('.tests').inner_text())); break
            foot().click(); continue
          elif t=='code':
            ta=pg.locator('textarea')
            if bad: ta.fill('x y z ('); foot().click(); pg.wait_for_selector('.fno'); foot().click()
            ta.fill(s['sol']); foot().click(); pg.wait_for_selector('.fok,.fno',timeout=20000)
            if pg.locator('.fno').count(): fails.append(('REFUS',cur,pg.locator('.tests').inner_text(),pg.locator('.fb').inner_text())); break
            if l['id'] in('app-4','data-3','app-7'): pg.screenshot(path=f"code-{l['id']}.png")
            foot().click(); continue
          if t!='info':
            foot().click(); pg.wait_for_selector('.fok,.fno')
            ok=pg.locator('.fok').count()==1
            if ok==bad: fails.append(('VERDICT',cur,'attendu',not bad))
            if bad:
              foot().click(); pg.wait_for_timeout(60)
              if pg.evaluate('window.__step.ref')!=h: fails.append(('AVANCE MALGRE ERREUR',cur))
              if pg.locator('.fb').count(): fails.append(('RESTE BLOQUE',cur))
              continue
          foot().click()
        if not pg.locator('.end').count(): fails.append(('PAS FINI',cur)); break
       if not pg.locator('.end').count(): break
       last=ci==len(c['chapters'])-1; 
       if last: pg.wait_for_timeout(300); print(only,'fin :',pg.locator('.end h1').inner_text(),'| diplôme',pg.locator('.diploma').count()); pg.screenshot(path=f'dip-{only}.png')
       pg.locator('.foot .cap').last.click(); pg.wait_for_selector('.board')
       if only=='js' and l['id']=='js-7': pg.screenshot(path='home2.png'); pg.locator('main').evaluate('e=>e.scrollTo(0,9999)'); pg.wait_for_timeout(200); pg.screenshot(path='home3.png')
      except Exception as e: fails.append(('EXC',cur,str(e)[:400])); pg.screenshot(path=f'exc-{only}.png'); break
    else: continue
    break
  # révision
  if fails: print(only,'PROBLEMES',fails[:6]); b.close(); sys.exit()
  W=lambda:pg.evaluate("JSON.parse(localStorage.getItem('lumio-code-1')).weak")
  w0=W(); bat=pg.evaluate("JSON.parse(localStorage.getItem('lumio-code-1')).cells"); pg.locator('.redo').click(); pg.wait_for_selector('.lesson')
  s=pg.evaluate('window.__step')
  if s['t']=='choice': pg.locator('.opts button').nth(s['a']).click(); foot().click(); pg.wait_for_selector('.fok'); foot().click()
  print(only,'révision : à revoir',len(w0),'->',len(W()),s['t'],'batterie',bat); pg.locator('.ltop .icon').click(); pg.wait_for_timeout(200)
  pg.reload(); pg.wait_for_selector('.board'); pg.locator('nav button').nth(3).click(); print(only,'profil',pg.locator('.dips').inner_text().replace('\n',' '),'| étapes jouées',n,kinds)
  b.close()
print(only,'PROBLEMES',len(fails)); [print('  ',f) for f in fails[:12]]
