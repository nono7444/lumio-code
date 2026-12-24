import sys
exec(open('/home/claude/check/ui.py').read().split("import ssl")[0].replace("5198","5234").replace('/home/claude/lumio-code/dist','/tmp/dt'))
D='/home/claude/check/'
S=sys.argv[1].split(',')
with sync_playwright() as p:
  b=p.chromium.launch(args=['--no-proxy-server']); c=b.new_context(viewport={'width':390,'height':780},has_touch=True,is_mobile=True,device_scale_factor=2); pg=c.new_page(); er=[]; pg.on('pageerror',lambda e:er.append(str(e)))
  pg.goto('http://127.0.0.1:5234/'); pg.wait_for_selector('.board')
  for k,r in enumerate(S):
    l,i=r.split('#')
    pg.evaluate("([l,i])=>{const s=JSON.parse(localStorage.getItem('lumio-code-1')||'{}');s.course=l.split('-')[0];s.pauses={[l]:{refs:[l+'#'+i,l+'#'+i],at:0,warm:0,when:1}};localStorage.setItem('lumio-code-1',JSON.stringify(s))}",[l,i])
    pg.reload(); pg.wait_for_selector('.board'); pg.locator('.resume').click(); pg.wait_for_selector('.lbody'); pg.set_viewport_size({'width':390,'height':1300}); pg.wait_for_timeout(700); pg.screenshot(path=D+f's{k}.png'); pg.set_viewport_size({'width':390,'height':780})
    pg.locator('.ltop .icon').click(); pg.get_by_role('button',name='Quitter et reprendre plus tard').click()
  print(er); b.close()
