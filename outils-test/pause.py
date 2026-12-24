exec(open('/home/claude/check/ui.py').read().split("import ssl")[0].replace("5198","5232").replace('/home/claude/lumio-code/dist','/tmp/dt'))
import json
D='/home/claude/check/'
with sync_playwright() as p:
  b=p.chromium.launch(args=['--no-proxy-server']); c=b.new_context(viewport={'width':390,'height':780},has_touch=True,is_mobile=True,device_scale_factor=2); pg=c.new_page(); er=[]; pg.on('pageerror',lambda e:er.append(str(e))); pg.set_default_timeout(8000)
  U='http://127.0.0.1:5232/'; pg.goto(U); pg.wait_for_selector('.board')
  st=lambda:pg.evaluate("JSON.parse(localStorage.getItem('lumio-code-1')||'{}')"); step=lambda:pg.evaluate('JSON.parse(JSON.stringify(window.__step))'); foot=lambda:pg.locator('.foot .cap').last
  def ok(n,x): print('OK ' if x else 'RATÉ',n)
  def ans(s,val=True):
    t=s['t']
    if t=='choice': pg.locator('.opts button').nth(s['a']).click()
    elif t=='bug': pg.locator('.bugs button').nth(s['line']-1).click()
    elif t=='type': pg.locator('.typed').fill(s['ans'])
    elif t=='fill':
      u=[]
      for x in s['a']: i=next(i for i,y in enumerate(s['bank']) if y==x and i not in u); u.append(i); pg.locator('.bank button').nth(i).click()
    elif t=='order':
      for x in s['lines']:
        bs=pg.locator('.bag button:not(:disabled)'); bs.nth(bs.locator('code').all_text_contents().index(x)).click()
    elif t=='match':
      for a,z in s['pairs']:
        L=pg.locator('.match > div').nth(0).locator('button'); R=pg.locator('.match > div').nth(1).locator('button'); L.nth(L.all_inner_texts().index(a)).click(); R.nth(R.all_inner_texts().index(z)).click()
    elif t=='code': pg.locator('textarea').fill(s['sol'])
    elif t=='term':
      for l in s['sol']: pg.locator('#xcmd').fill(l); pg.locator('#xcmd').press('Enter'); pg.wait_for_timeout(80)
    if t!='info' and val: foot().click(); pg.wait_for_selector('.fok')
  # 1. quitter à chaque étape, relancer la page, reprendre : même exercice, même réponse
  pg.locator('.big.now').click(); refs=None; n=0
  for g in range(45):
    pg.wait_for_timeout(60)
    if pg.locator('.end').count(): break
    s=step(); ans(s,False); txt=pg.evaluate("[...document.querySelectorAll('.lbody [aria-pressed=true],.hole.set,.stack button,.match button:disabled')].map(e=>e.innerText).join('|')+(document.querySelector('.lbody textarea,.typed')?.value||'')")
    if g==2: pg.locator('.ltop .icon').click(); pg.wait_for_timeout(350); pg.screenshot(path=D+'p1.png')
    if g and g%2==0:
      if g!=2: pg.locator('.ltop .icon').click()
      pg.get_by_role('button',name='Quitter et reprendre plus tard').click(); pg.wait_for_selector('.board'); pg.reload(); pg.wait_for_selector('.board'); pg.wait_for_timeout(250)
      if g==2: pg.screenshot(path=D+'p2.png')
      pg.locator('.resume').click()
    elif g: pg.wait_for_timeout(600); pg.reload(); pg.wait_for_selector('.board'); pg.locator('.resume').click()   # appli tuée sans pause
    if g:
      pg.wait_for_selector('.lbody'); pg.wait_for_timeout(80); s2=step(); t2=pg.evaluate("[...document.querySelectorAll('.lbody [aria-pressed=true],.hole.set,.stack button,.match button:disabled')].map(e=>e.innerText).join('|')+(document.querySelector('.lbody textarea,.typed')?.value||'')"); n+=1
      if s2['ref']!=s['ref'] or t2!=txt: er.append((g,s['ref'],s2['ref'],s['t'],txt[:60],t2[:60]))
    if s['t']!='info': foot().click(); pg.wait_for_selector('.fok')
    foot().click()
  ok(f'leçon reprise {n} fois jusqu’au bout',pg.locator('.end').count()==1); ok('pause effacée à la fin',st()['pauses']=={}); ok('leçon validée','html-1' in st()['done'])
  # 2. pause après une bonne réponse -> exercice suivant ; après une erreur -> réponse exclue, une seule batterie perdue
  pg.locator('.foot .cap').last.click(); pg.wait_for_selector('.board'); pg.locator('.big.now').click(); did=set()
  for g in range(40):
    pg.wait_for_timeout(60); s=step()
    if s['t']=='choice' and 'bad' not in did:
      did.add('bad'); pg.locator('.opts button').nth((s['a']+1)%len(s['opts'])).click(); foot().click(); pg.wait_for_selector('.fno'); pg.wait_for_timeout(600); a=st(); pg.reload(); pg.wait_for_selector('.board'); pg.locator('.resume').click(); pg.wait_for_timeout(150)
      ok('mauvaise réponse grisée',pg.locator('.opts button').nth((s['a']+1)%len(s['opts'])).is_disabled()); pg.locator('.opts button').nth((s['a']+2)%len(s['opts'])).click(); foot().click(); pg.wait_for_selector('.fno'); ok('une seule barre perdue',st()['cells']==a['cells']==4); foot().click()
    if s['t'] not in('info',) and 'good' not in did and 'bad' in did:
      ans(s); did.add('good'); pg.locator('.ltop .icon').click(); pg.get_by_role('button',name='Quitter et reprendre plus tard').click(); pg.locator('.resume').click(); pg.wait_for_timeout(150); i=st()['pauses']['html-2']; ok('après une bonne réponse, exercice suivant',step()['ref']==i['refs'][i['at']]!=s['ref']); break
    ans(s); foot().click()
  # 3. recommencer
  pg.locator('.ltop .icon').click(); pg.get_by_role('button',name='Recommencer au début').click(); pg.wait_for_timeout(300); ok('recommencer : première étape',pg.locator('.prog i.on').count()==0 and 'html-2' not in st()['pauses'])
  pg.locator('.ltop .icon').click(); pg.get_by_role('button',name='Quitter et reprendre plus tard').click(); pg.wait_for_selector('.board'); ok('rien commencé, rien en pause',st()['pauses']=={})
  # 4. entraînement et terminal en pause, reprise depuis un autre cursus
  pg.locator('.big').first.click(); pg.get_by_role('button',name='S’entraîner, 10 exercices').click(); s=step(); ans(s); foot().click(); pg.wait_for_timeout(80); s=step(); pg.locator('.ltop .icon').click(); pg.get_by_role('button',name='Quitter et reprendre plus tard').click()
  pg.locator('.langbtn').click(); pg.locator('.picks button').nth(4).click(); pg.wait_for_timeout(200); pg.locator('.resume').click(); pg.wait_for_timeout(200); ok('entraînement repris depuis un autre cursus',step()['ref']==s['ref'] and st()['course']=='html')
  pg.locator('.ltop .icon').click(); pg.get_by_role('button',name='Quitter et reprendre plus tard').click(); pg.locator('.big').first.click(); pg.wait_for_timeout(300); pg.screenshot(path=D+'p3.png'); pg.locator('.sheet .cap').first.click(); ok('reprise depuis la touche',step()['ref']==s['ref']); pg.locator('.ltop .icon').click(); pg.get_by_role('button',name='Quitter et reprendre plus tard').click()
  pg.locator('.langbtn').click(); pg.locator('.picks button').nth(4).click(); pg.locator('.big.now').click()
  for g in range(40):
    pg.wait_for_timeout(60); s=step()
    if s['t']=='term': break
    ans(s); foot().click()
  pg.locator('#xcmd').fill('mkdir essai'); pg.locator('#xcmd').press('Enter'); pg.wait_for_timeout(700); pg.reload(); pg.wait_for_selector('.board'); pg.locator('.resume').click(); pg.wait_for_selector('#xcmd'); pg.locator('#xcmd').fill('ls'); pg.locator('#xcmd').press('Enter'); pg.wait_for_timeout(200); ok('terminal repris avec ses dossiers','mkdir essai' in pg.locator('.tlog').inner_text() and pg.locator('.tlog').inner_text().count('essai')>=2)
  # 5. vieille sauvegarde sans pauses, pause d'un exercice disparu
  x=st(); del x['pauses']; pg.evaluate("v=>{window.stop();localStorage.setItem('lumio-code-1',JSON.stringify(v))}",x); 
  q=c.new_page(); q.on('pageerror',lambda e:er.append(str(e))); q.add_init_script("if(!sessionStorage.z){sessionStorage.z=1;const s=JSON.parse(localStorage.getItem('lumio-code-1'));s.course='html';s.pauses={'html-2':{refs:['html-2#zz9'],at:0,when:1,warm:0},'nexistepas-1':{refs:['a#1'],at:0,when:9}};localStorage.setItem('lumio-code-1',JSON.stringify(s))}"); q.goto(U); q.wait_for_selector('.board'); q.locator('.big.now').click(); q.wait_for_selector('.lbody h1'); ok('pause périmée : la leçon repart du début',q.locator('.prog i.on').count()==0)
  print('erreurs',er); b.close()
