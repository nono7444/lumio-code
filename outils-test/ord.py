import subprocess,time,json
from playwright.sync_api import sync_playwright
P='/home/claude/lumio-code/src/content/drills.json'
srv=subprocess.Popen(['node','node_modules/vite/bin/vite.js','--port','5321','--strictPort'],cwd='/home/claude/lumio-code',stdout=subprocess.DEVNULL); time.sleep(4)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(); pg=b.new_page(); pg.set_default_timeout(0); pg.goto('http://localhost:5321/'); pg.wait_for_selector('.board',timeout=30000)
  bad=pg.evaluate("""async()=>{const D=await import('/src/content/drills.js'),{run}=await import('/src/run/index.js'),T=await import('/src/run/term.js'),o=[]
  for(const r of new Set(D.allRefs())){if(!/#o\\d/.test(r))continue;const s=D.findStep(r);if(!s.src)continue;const t=[...s.lines].reverse();let ok=false
   try{if(s.src.t==='term'){let v=await T.openTerm(s.src.start);for(const c of t)v=await T.typeTerm(v,c.trim());ok=T.gradeTerm(s.src.tests,v).ok}else ok=(await run(s.lang,t.join('\\n'),{tests:s.src.tests,tv:s.src.tv})).ok}catch{}
   if(ok)o.push(r)}return o}""")
  print(bad); d=json.load(open(P))
  for r in bad: i,k=r.split('#'); d[i]=[x for x in d[i] if x['k']!=k]
  json.dump(d,open(P,'w'),ensure_ascii=False,separators=(',',':')); b.close()
finally: srv.terminate(); srv.wait()
