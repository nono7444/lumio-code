import http.server,threading,functools,sys
from playwright.sync_api import sync_playwright
CSP="default-src 'none'; script-src 'self' 'unsafe-inline' 'unsafe-eval' blob: https://cdn.jsdelivr.net/npm/; worker-src 'self' blob:; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data: blob:; connect-src 'self'; frame-src 'self' blob: data:"
class H(http.server.SimpleHTTPRequestHandler):
  def end_headers(s): s.send_header('Content-Security-Policy',CSP); super().end_headers()
  def log_message(s,*a): pass
srv=http.server.ThreadingHTTPServer(("127.0.0.1",5198),functools.partial(H,directory='/home/claude/lumio-code/dist')); threading.Thread(target=srv.serve_forever,daemon=True).start()
import ssl
class N(http.server.BaseHTTPRequestHandler):
  def do_GET(s): print('CDN',s.path); s.send_response(200); s.send_header('content-type','text/javascript'); s.send_header('access-control-allow-origin','*'); s.end_headers(); s.wfile.write(b'export default ()=>"paquet ok"')
  def log_message(s,*a): pass
n=http.server.ThreadingHTTPServer(('127.0.0.1',5197),N); c=ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER); c.load_cert_chain('c.pem','k.pem'); n.socket=c.wrap_socket(n.socket,server_side=True); threading.Thread(target=n.serve_forever,daemon=True).start()
with sync_playwright() as p:
  b=p.chromium.launch(args=['--host-resolver-rules=MAP cdn.jsdelivr.net:443 127.0.0.1:5197','--ignore-certificate-errors','--no-proxy-server']); cx=b.new_context(viewport={'width':390,'height':760},has_touch=True,is_mobile=True,locale='fr-FR',ignore_https_errors=True); pg=cx.new_page()
  pg.on('pageerror',lambda e:print('PAGEERR',e)); pg.on('console',lambda m:print('CON',m.text[:250]) if m.type=='error' else None)
  i=[0]
  def shot(n): i[0]+=1; pg.wait_for_timeout(350); pg.screenshot(path=f'/home/claude/check/{i[0]:02d}-{n}.png'); w=pg.evaluate('document.documentElement.scrollWidth'); w>390 and print('OVERFLOW',n,w)
  B=lambda t,**k:pg.get_by_role('button',name=t,**k)
  pg.goto('http://127.0.0.1:5198/'); pg.wait_for_selector('.board'); shot('home')
  B('Changer de langage').click(); shot('picker'); pg.locator('.picks button').nth(1).click(); shot('home-js')
  pg.locator('.big.now').click(); shot('info'); B('Continuer').click()
  # code
  ta=pg.locator('textarea'); ta.fill('console.log(bonjour)'); B('Lancer et vérifier').click(); pg.wait_for_selector('.fb'); shot('code-bad')
  B('Corriger mon code').click(); ta.fill('console.log("Bonjour")'); B('Lancer et vérifier').click(); pg.wait_for_selector('.fok'); shot('code-ok'); B('Continuer').click(); B('Continuer').click()
  pg.locator('.opts button').nth(1).click(); B('Vérifier').click(); shot('choice'); B('Continuer').click()
  pg.locator('.bank button').nth(1).click(); pg.locator('.bank button').nth(0).click(); shot('fill'); B('Vérifier').click(); shot('fill-bad'); B('Continuer').click()
  pg.locator('.bugs button').nth(2).click(); B('Vérifier').click(); shot('bug'); B('Continuer').click()
  pg.locator('textarea').fill('const serveur = "Lumio"\nconsole.log(serveur)'); B('Lancer et vérifier').click(); pg.wait_for_selector('.fok'); B('Continuer').click()
  pg.locator('.bank button').nth(0).click(); pg.locator('.bank button').nth(1).click(); B('Vérifier').click(); B('Continuer').click(); shot('end'); B('Revenir au parcours').click(); shot('home-after')
  pg.evaluate("localStorage.setItem('x',1)")
  pg.locator('.big.now').click(); 
  for a in range(3):
    if a==1: pg.locator('.bank button').nth(0).click(); pg.locator('.bank button').nth(1).click(); B('Vérifier').click()
    if a==2: pg.locator('.opts button').nth(1).click(); B('Vérifier').click()
    B('Continuer').click()
  pg.locator('.match button').nth(0).click(); shot('match'); pg.get_by_label('Quitter la leçon').click(); B('Quitter',exact=True).click()
  nav=lambda t:pg.locator('nav button',has_text=t).click()
  nav('Atelier'); B('Lancer').click(); pg.wait_for_selector('.console pre'); shot('studio')
  B('npm').click(); pg.locator('#pkg').fill('dayjs'); B('Ajouter').click(); ta=pg.locator('textarea'); ta.fill("import dayjs from 'dayjs'\nconsole.log(dayjs())"); B('Lancer').click(); pg.wait_for_timeout(1500); print('NPM',pg.locator('.console').inner_text())
  for l in ('TS','PY'):
    pg.locator('.seg button',has_text=l).click(); B('Lancer').click(); pg.wait_for_selector('.console pre',timeout=20000); print(l,pg.locator('.console').inner_text())
  pg.locator('.seg button',has_text='HTML').click(); shot('studio-html')
  B('Terminal').click(); pg.locator('.tchips button',has_text='help').click(); pg.wait_for_timeout(200); pg.locator('.tchips button',has_text='python').click(); pg.wait_for_timeout(1500); pg.locator('#cmd').fill('ls && pwd'); pg.keyboard.press('Enter'); shot('term')
  nav('Projets'); pg.wait_for_timeout(500); shot('projects'); B('Commencer le projet').click(); shot('proj1')
  for k in range(6):
    B('Voir un exemple').click(); B("L’écrire à ma place").click(); pg.wait_for_timeout(100); B(f'Vérifier l’étape {k+1}').click(); pg.wait_for_timeout(200)
  shot('proj-done'); pg.get_by_label('Voir en grand').click(); pg.wait_for_timeout(600); pg.frame_locator('.fullv iframe').locator('#demander').click(); shot('proj-full'); B('Fermer l’aperçu').click(); B('Revenir aux projets').click()
  nav('Profil'); shot('profile'); pg.locator('.dips button').nth(0).click(); shot('diploma')
  pg.reload(); pg.wait_for_selector('.board'); print('persist',pg.locator('.stats').inner_text())
  b.close()
