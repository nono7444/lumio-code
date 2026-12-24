// Fabrique les exercices courts tirés du dossier encore : trous, ligne fausse, ordre. Chaque mauvaise réponse est essayée pour de vrai.
async (keys)=>{
 const D=await import('/src/content/drills.js'),{findLesson}=await import('/src/content/index.js'),L=await import('/src/content/lexique.js'),{run}=await import('/src/run/index.js'),T=await import('/src/run/term.js')
 const out={},bad=[];const sh=a=>{const o=[...a];for(let i=o.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[o[i],o[j]]=[o[j],o[i]]}return o}
 const kind=w=>/^\./.test(w)?'m':/^<\w/.test(w)?'tag':/^\W+$/.test(w)?'op':/^[A-Z ]+$/.test(w)?'K':'k'
 const M=[[/\breturn (?!\(?$)/,'','js ts react','Il manque return : le résultat n’est pas rendu.'],[/===/,'=','js ts react','Un seul = range une valeur. Pour comparer, il faut ===.'],[/\bawait /,'','js ts','Il manque await : on obtient la promesse, pas le résultat.'],[/&&/,'||','js ts react','|| veut dire « ou ». Ici, il faut « et ».'],[/\|\|/,'&&','js ts','&& veut dire « et ». Ici, il faut « ou ».'],[/>=/,'<','js ts py sql react','La comparaison est à l’envers.'],[/ > /,' < ','js ts py sql react','La comparaison est à l’envers.'],[/ < /,' > ','js ts py sql react','La comparaison est à l’envers.'],[/\+=/,'=','js ts py','= remplace le total. Il faut += pour ajouter.'],[/\.filter\(/,'.map(','js ts react','map transforme. Pour garder certains éléments, il faut filter.'],[/\.map\(/,'.filter(','js ts','filter garde ou enlève. Pour transformer, il faut map.'],[/`([^`]*)\$\{/,'`$1{','js ts','Il manque le $ devant l’accolade : la variable n’est pas insérée.'],[/\bnext\(\)/,'next','js','Sans parenthèses, next n’est pas appelé : la requête reste bloquée.'],[/!r\.ok/,'r.ok','js react','Le ! est important : on lance l’erreur quand la réponse n’est pas bonne.'],[/ \* /,' + ','js ts py react','Il faut multiplier, pas additionner.'],[/ - /,' + ','js ts react','Il faut soustraire, pas additionner.'],
  [/\.json\(/,'.send(String(','',''],[/method: ['"]POST['"]/,'method: "GET"','js react','Pour créer ou envoyer, la méthode est POST.'],[/status\(404\)/,'status(200)','js','200 veut dire « tout va bien ». Introuvable, c’est 404.'],[/status\(400\)/,'status(200)','js','200 veut dire « tout va bien ». Une mauvaise demande, c’est 400.'],
  [/:$/,'','py','Il manque le deux-points à la fin de la ligne.'],[/\breturn /,'','py','Il manque return : la fonction rend None.'],[/f"/,'"','py','Il manque le f devant les guillemets : les accolades restent telles quelles.'],[/\byield\b/,'return','py','return arrête tout au premier résultat. yield continue.'],[/ == /,' = ','py','Un seul = range une valeur. Pour comparer, il faut ==.'],[/\bself\.(\w+) = /,'$1 = ','py','Sans self, la valeur n’est pas gardée dans l’objet.'],
  [/<\/(\w+)>/,'<$1>','html','La balise de fin a perdu sa barre /.'],[/^(\s*)\.([\w-]+)([^{]*)\{/,'$1$2$3{','html','Il manque le point devant le nom de la classe.'],[/(\d)px;/,'$1;','html','Il manque l’unité px, collée au nombre.'],[/;$/,'','html','Il manque le point-virgule à la fin de la ligne.'],[/href="#/,'href="','html','Sans le #, le lien cherche une autre page.'],[/^(\s*)--/,'$1-','html','Un nom que tu inventes commence par deux tirets.'],[/^(\s*)padding:/,'$1margin:','html','margin est l’espace à l’extérieur. À l’intérieur, c’est padding.'],[/ for="/,' id="','html','L’étiquette se relie au champ avec for.'],[/href=/,'src=','html','L’adresse d’un lien va dans href.'],[/min-width/,'max-width','html','max-width vise les écrans plus petits. Ici, il faut min-width.'],
  [/ DESC/,' ASC','sql','ASC trie du plus petit au plus grand. Il faut DESC.'],[/LEFT JOIN/,'JOIN','sql','JOIN seul oublie les lignes sans correspondance.'],[/'([^']+)'/,'$1','sql','Un texte se met entre apostrophes.'],[/ORDER BY/,'GROUP BY','sql','Pour trier, c’est ORDER BY.'],[/ NOT NULL/,'','sql','Sans NOT NULL, la colonne peut rester vide.'],[/ UNIQUE/,'','sql','Sans UNIQUE, les doublons sont permis.'],
  [/onPress=\{\(\) => (\w+\([^)]*\))\}/,'onPress={$1}','react','La fonction part tout de suite. Il faut () => devant.'],[/onClick=\{\(\) => (\w+\([^)]*\))\}/,'onClick={$1}','react','La fonction part tout de suite. Il faut () => devant.'],[/flexDirection: 'row'/,"flexDirection: 'column'",'react','column empile. Pour mettre côte à côte, il faut row.'],[/, \[\]\)/,')','react','Sans la liste [], l’effet recommence après chaque affichage.']]
 await Promise.all([0,1,2].map(async()=>{while(keys.length){const [id,key]=keys.shift(),res=[],n={f:0,b:0,o:0},s=D.sources(id).find(x=>x.key===key);{const term=s.t==='term',lang=s.lang,code=Array.isArray(s.sol)?s.sol.join('\n'):s.sol
   const works=async c=>{try{if(term){let v=await T.openTerm(s.start);for(const l of c.split('\n'))v=await T.typeTerm(v,l);return T.gradeTerm(s.tests,v).ok}return (await run(lang,c,{tests:s.tests,tv:s.tv})).ok}catch(e){return false}}
   if(!(await works(code))){bad.push(id+'#'+s.key);continue}
   const lines=code.split('\n'),real=lines.filter(l=>l.trim()),slow=['react'].includes(lang)
   if(!code.includes('___')&&lines.length<=(slow?36:20)&&lang!=='docker'){
    // trous
    const sp=L.spans(code,lang).filter(x=>!/^(const|let|=|import|from|export|default|console\.log|<style>|px|:|\||true|false)$/.test(x.w)&&!/^<\/|^<script/.test(x.w)&&x.w.length<18).sort((a,b)=>a.i-b.i||b.w.length-a.w.length).filter((x,i,l)=>!l.slice(0,i).some(y=>x.i<y.i+y.w.length&&y.i<x.i+x.w.length))
    const good=[]
    for(const x of sh(sp).slice(0,slow?5:6)){if(good.length>=(slow?2:3))break
     let w=x.w,i=x.i;if(/^<\w/.test(w)){w=w.slice(1).replace('>','');i++}
     if(good.some(g=>g.w===w))continue
     const KW=/^(if|else|for|of|in|while|const|let|var|return|function|async|await|try|catch|finally|throw|new|class|def|import|from|as|with|not|and|or|is|lambda|yield|elif|except|raise|interface|type|extends|implements|break|continue|typeof|export|default|switch|case|this|self|pass)$/,sc=k=>(k.includes('.')!==w.includes('.')?3:0)+(KW.test(k)!==KW.test(w)?4:0)+(/^[A-Z]/.test(k)!==/^[A-Z]/.test(w)?2:0)+Math.abs(k.length-w.length)/4+Math.random()*2
     const met=findLesson(id).lesson.neuf&&D.known(id),ok=k=>!met||met.has(k),faux=met?(/^<\w/.test(x.w)?['titre','texte','ligne','page']:/^\W/.test(x.w)?[]:lang==='html'?['taille','couleur','bord','ligne']:[]):[]
     const cand=[...new Set(sh(L.domWords(x.dom).map(e=>e.k).concat(L.spans(code,lang).filter(y=>y.dom===x.dom).map(y=>y.w))).filter(k=>ok(k)&&kind(k)===kind(x.w)&&k!==x.w&&k!==x.w+'>'&&k.length<18).map(k=>/^<\w/.test(k)?k.replace(/[<>]/g,''):k))].filter(k=>k!==w).concat(faux)
     const ds=[];for(const d of cand.slice(0,12)){if(ds.length===3)break;if(!(await works(code.slice(0,i)+d+code.slice(i+w.length))))ds.push(d)}
     if(ds.length===3)good.push({i,w,ds})}
    for(const g of good)res.push({k:'n'+s.key+'f'+n.f++,s:s.key,t:'fill',at:[[g.i,g.w.length]],bank:sh([g.w,...g.ds])})
    if(!slow&&good.length>=2){const [a,b]=good.slice(0,2).sort((p,q)=>p.i-q.i),bank=sh([...new Set([a.w,b.w,a.ds[0],b.ds[0]])]);let uniq=bank.length===4
     for(const p of bank)for(const q of bank){if(!uniq||p===q||(p===a.w&&q===b.w))continue;if(await works(code.slice(0,a.i)+p+code.slice(a.i+a.w.length,b.i)+q+code.slice(b.i+b.w.length)))uniq=false}
     if(uniq)res.push({k:'n'+s.key+'f'+n.f++,s:s.key,t:'fill',at:[[a.i,a.w.length],[b.i,b.w.length]],bank})}
    // bug
    if(!term&&real.length>1){let k=0;for(const [re,to,ls,why] of sh(M)){if(k>=2)break;if(!ls.split(' ').includes(lang))continue
     const at=sh(lines.map((l,i)=>i).filter(i=>re.test(lines[i])));if(!at.length)continue;const i=at[0],b=lines[i].replace(re,to);if(!b.trim()||b===lines[i])continue
     if(findLesson(id).lesson.neuf&&L.codeWords(b,lang).some(w=>!D.known(id).has(w.k)))continue
     if(res.some(r=>r.t==='bug'&&r.s===s.key&&r.line===i+1))continue
     if(!(await works(lines.map((l,j)=>j===i?b:l).join('\n')))){res.push({k:'n'+s.key+'b'+n.b++,s:s.key,t:'bug',line:i+1,bad:b,why});k++}}}
   }
   if(real.length>=3&&real.length<=8&&!real.some(l=>l.length>70)&&!['docker'].includes(lang))res.push({k:'n'+s.key+'o'+n.o++,s:s.key,t:'order'})
  }
  ;(out[id]||=[]).push(...res)}}))
 return {out,bad}
}
