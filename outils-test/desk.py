exec(open('/home/claude/check/ui.py').read().split("import ssl")[0].replace("5198","5235").replace('/home/claude/lumio-code/dist','/tmp/dt'))
FAKE="window.__c=[];window.claude={use:async n=>n!=='desktop'?null:%s}"
A="{install:{state:async()=>'available',request:async()=>{__c.push('request');return 'installed'},open:async()=>{__c.push('open');return 'opened'}}}"
B="{install:{state:async()=>'installed'},app:{dock:{setIcon:async u=>{__c.push('icone '+u.slice(0,22)+' '+u.length)}}},window:{setOptions:async o=>{__c.push(JSON.stringify(o));return{}}}}"
with sync_playwright() as p:
  b=p.chromium.launch(args=['--no-proxy-server'])
  for nom,f,w in(('page',A,1280),('appli',B,1280),('iphone',A,390),('rien',None,1280)):
    pg=b.new_page(viewport={'width':w,'height':780}); er=[]; pg.on('pageerror',lambda e:er.append(str(e)))
    if f: pg.add_init_script(FAKE%f)
    pg.goto('http://127.0.0.1:5235/'); pg.wait_for_selector('.board'); pg.wait_for_timeout(500); v=pg.locator('.inst').is_visible() if pg.locator('.inst').count() else False
    if nom=='page':
      pg.screenshot(path='/home/claude/check/dk.png'); pg.locator('.inst').click(); pg.wait_for_timeout(200); t=pg.locator('.inst').inner_text(); pg.locator('.inst').click(); pg.wait_for_timeout(100); print(t)
    print(nom,'bouton',v,pg.evaluate('window.__c'),er)
  b.close()
