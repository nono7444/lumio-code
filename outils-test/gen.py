import subprocess,time,json,sys
from playwright.sync_api import sync_playwright
port=sys.argv[1]; which=sys.argv[2].split(',')
srv=subprocess.Popen(['node','node_modules/vite/bin/vite.js','--port',port,'--strictPort'],cwd='/home/claude/lumio-code',stdout=subprocess.DEVNULL); time.sleep(4)
C=json.load(open('c.json'))
try:
 with sync_playwright() as p:
  b=p.chromium.launch(); pg=b.new_page(viewport={'width':390,'height':760}); pg.set_default_timeout(0); pg.goto(f'http://localhost:{port}/'); pg.wait_for_selector('.board',timeout=30000)
  js=open('gen.js').read()
  for c in C:
    if c['id'] not in which: continue
    only=sys.argv[3].split(',') if len(sys.argv)>3 else None
    t=time.time(); out={};bad=[]
    for ch in c['chapters']:
      for l in ch['lessons']:
        if only and l['id'] not in only: continue
        r=pg.evaluate(js,[l['id']]); out.update(r['out']); bad+=r['bad']; json.dump(out,open('d-tracker.json' if only else f"d-{c['id']}.json",'w'),ensure_ascii=False)
    print(c['id'],sum(map(len,out.values())),'variantes',round(time.time()-t),'s','échecs source:',bad,flush=True)
  b.close()
finally: srv.terminate(); srv.wait()
