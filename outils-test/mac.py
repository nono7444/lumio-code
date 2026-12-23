import json
exec(open('/home/claude/check/ui.py').read().split("import ssl")[0].replace("5198","5230").replace('/home/claude/lumio-code/dist','/tmp/dt'))
D='/home/claude/check/'
with sync_playwright() as p:
  b=p.chromium.launch(args=['--no-proxy-server']); pg=b.new_page(viewport={'width':1280,'height':750}); er=[]; pg.on('pageerror',lambda e:er.append(str(e))); pg.set_default_timeout(8000)
  pg.goto('http://127.0.0.1:5230/'); pg.wait_for_selector('.board'); pg.wait_for_timeout(500); pg.screenshot(path=D+'m1.png')
  # leçons HTML et JS entièrement au clavier
  shots={}; n=0
  for lesson in range(4):
    if lesson==2:
      pg.locator('.langbtn').click(); pg.locator('.picks button').nth(1).click()
    pg.locator('.big.now').click()
    for g in range(45):
      pg.wait_for_timeout(60)
      if pg.locator('.end').count(): break
      s=pg.evaluate('JSON.parse(JSON.stringify(window.__step))'); t=s['t']; n+=1
      if t not in shots or (t=='code' and s['lang']=='js'): pg.wait_for_timeout(250); pg.screenshot(path=D+f'k-{t}.png'); shots[t]=1
      pg.locator('.lbody h1').first.click(position={'x':300,'y':2}) if t in('choice','bug','fill','order') and g%4==0 else None
      if t=='choice': pg.keyboard.press(f"Digit{s['a']+1}")
      elif t=='bug': pg.keyboard.press(f"Digit{s['line']}") if s['line']<10 else pg.locator('.bugs button').nth(s['line']-1).click()
      elif t=='fill':
        used=[]
        for x in s['a']:
          i=next(i for i,y in enumerate(s['bank']) if y==x and i not in used); used.append(i); pg.keyboard.press(f'Digit{i+1}')
        if n%2: pg.keyboard.press('Backspace'); pg.wait_for_timeout(30); pg.keyboard.press(f'Digit{used[-1]+1}')
      elif t=='order':
        used=[]
        for x in s['lines']:
          tx=pg.locator('.bag button code').all_text_contents(); i=next(i for i,y in enumerate(tx) if y==x and i not in used); used.append(i); pg.keyboard.press(f'Digit{i+1}')
      elif t=='match':
        for a,z in s['pairs']:
          L=pg.locator('.match > div').nth(0).locator('button'); R=pg.locator('.match > div').nth(1).locator('button')
          L.nth(L.all_inner_texts().index(a)).click(); R.nth(R.all_inner_texts().index(z)).click()
      elif t=='type': pg.keyboard.type(s['ans'])
      elif t=='code': pg.keyboard.press('Control+a'); pg.keyboard.press('Backspace'); pg.locator('textarea').fill(s['sol'])
      if t!='info':
        pg.keyboard.press('Control+Enter' if t=='code' else 'Enter'); pg.wait_for_selector('.fok,.fno')
        if pg.locator('.fno').count(): er.append((s['ref'],t,pg.locator('.fb').inner_text())); break
        if t=='choice' and 'ok' not in shots: pg.screenshot(path=D+'k-ok.png'); shots['ok']=1
      pg.keyboard.press('Enter')
    if not pg.locator('.end').count(): er.append('pas fini'); break
    if lesson==0: pg.screenshot(path=D+'k-end.png')
    pg.locator('.foot .cap').last.click(); pg.wait_for_selector('.board')
  print('étapes au clavier',n)
  # Échap, éditeur
  pg.locator('.big.now').click(); pg.wait_for_selector('.lbody'); pg.keyboard.press('Escape'); pg.get_by_role('button',name='Quitter et reprendre plus tard').click(); pg.wait_for_selector('.board')
  pg.locator('nav button').nth(1).click(); ta=pg.locator('textarea'); ta.fill('a\nb'); ta.press('Control+a'); ta.press('Tab'); v1=ta.input_value(); ta.press('Shift+Tab'); v2=ta.input_value(); ta.press('Control+z'); v3=ta.input_value(); print(repr(v1),repr(v2),repr(v3))
  ta.fill('console.log(6*7)'); ta.press('Control+Enter'); pg.wait_for_timeout(700); print(pg.locator('.console').inner_text()); pg.screenshot(path=D+'m3.png')
  pg.locator('.tabs button').nth(1).click(); pg.wait_for_timeout(200); pg.screenshot(path=D+'m3b.png')
  pg.locator('nav button').nth(2).click(); pg.wait_for_timeout(500); pg.screenshot(path=D+'m4.png'); pg.locator('.feat .cap').click(); pg.wait_for_timeout(500); pg.screenshot(path=D+'m4b.png'); pg.locator('.ltop .icon').first.click()
  pg.locator('nav button').nth(3).click(); pg.wait_for_timeout(400); pg.screenshot(path=D+'m5.png')
  pg.get_by_role('button',name='Changer d’appareil').click(); code=pg.locator('.tcode').first.input_value(); pg.wait_for_timeout(300); pg.screenshot(path=D+'m6.png')
  # import sur un autre appareil neuf (téléphone)
  c2=b.new_context(viewport={'width':375,'height':667},has_touch=True,is_mobile=True); q=c2.new_page(); q.on('pageerror',lambda e:er.append(str(e))); q.goto('http://127.0.0.1:5230/'); q.wait_for_selector('.board'); q.locator('nav button').nth(3).click(); q.get_by_role('button',name='Changer d’appareil').click()
  A=q.locator('.tcode').nth(1); B=q.get_by_role('button',name='Ajouter cette progression')
  A.fill(code[:60]); B.click(); print(q.locator('[role=status]').inner_text()); A.fill(code[:90]+'\n'+code[90:]); B.click(); print(q.locator('[role=status]').inner_text()); B.click(); print(q.locator('[role=status]').inner_text()); q.screenshot(path=D+'m7.png')
  g=lambda x:x.evaluate("(()=>{const s=JSON.parse(localStorage.getItem('lumio-code-1'));return [s.done,s.sparks,s.streak,s.weak.length]})()"); print(g(pg)==g(q),g(q))
  print('erreurs',er); b.close()
