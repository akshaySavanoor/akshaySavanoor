const $=id=>document.getElementById(id), panel=$('panel'),scene=$('scene')
let world,epoch=1,lit=false,current,artifact=false
const redraw=()=>terrain(scene,world,lit,epoch)
function button(parent,text,action){
 const el=document.createElement('button')
 el.textContent=text;el.onclick=action;parent.append(el);return el
}
function show(id){
 current=id
 for(const el of document.querySelectorAll('[data-site]'))el.setAttribute('aria-pressed',el.dataset.site===id)
 const index=world.sites.findIndex(s=>s.id===id)
 panel.innerHTML='<small>STATION 0'+(index+1)+'　 /　 '+world.sites[index].title.toUpperCase()+'</small>'
 if(id==='lens'){
  panel.innerHTML+='<h2>Grand Observatory</h2><p>My independent project <strong>SeedSight</strong> maps Java Edition seeds. Find biomes and structures, walk terrain in 3D or explore a save locally in your browser.</p><p><a class="primary" href="https://seedsight.app/">Open SeedSight.app ↗</a></p><p>Start here with a different kind of seed. Turn public repositories into an island survey.</p>'
  button(panel,'Generate your world',visitor)
  button(panel,'Lower detail',e=>{
   scene.width=scene.width===960?1440:960;scene.height=scene.width*9/16;redraw()
   e.target.textContent=scene.width===960?'Higher detail':'Lower detail'
  })
 }else if(id==='archive'){
  panel.innerHTML+='<h2>Excavate Flexi UI</h2><p>Choose a floor to reconstruct the archive. These illustrative layers represent public commits on 31 Dec 2026.</p>'
  world.epochs.forEach(([v],i)=>button(panel,(i?'Upper ':'Deep ')+v,()=>{epoch=i;redraw();show(id);$('record').focus()}))
  const [v,sha]=world.epochs[epoch]
  panel.insertAdjacentHTML('beforeend','<p id="record" tabindex="-1">Flexi UI '+v+' · '+(epoch?'Adaptive layout and state preservation fixes.':'Release commit before those fixes.')+' <a href="https://github.com/akshaySavanoor/flutter_flexi/commit/'+sha+'">Inspect commit</a></p>')
  button(panel,'Try a synthetic resize',event=>{
   panel.insertAdjacentHTML('beforeend','<p>Enter a draft and switch layout. Observe where state lives.</p><input id="draft" aria-label="Draft" value="Survey 01"><label><input id="keep" type="checkbox"> Store above layout</label><button id="swap">Switch layout</button><output id="result"></output>')
   event.currentTarget.disabled=true
   $('swap').onclick=()=>{
    const d=$('draft'),next=d.cloneNode()
    next.value=$('keep').checked?d.value:''
    next.style.width=d.style.width==='55%'?'100%':'55%'
    d.replaceWith(next);$('result').textContent=$('keep').checked?'Draft restored from parent.':'Local state lost on replacement.'
   }
  })
 }else if(id==='forge')craft()
 else{
  panel.innerHTML+=id==='signal'?'<h2>Signal Fortress</h2><a href="https://github.com/akshaySavanoor/AndroidAutomotive">Automotive template notes ↗</a>':'<h2>Memory Cavern</h2>'
  const order=Object.keys(tasks)
  const today=Math.floor(Date.now()/86400000)%order.length
  panel.insertAdjacentHTML('beforeend','<p>Daily repair · '+order[today]+'</p>')
  for(let k of order)button(panel,k,()=>run(k))
  panel.insertAdjacentHTML('beforeend','<div id="lab"></div>')
  run(id==='signal'?'Signal':'Memory')
 }
}
const tasks={
 Memory:['Two resources open per mount. End each cycle with zero held.','Detach listener','Close stream','Each owner must release its resource on unmount.'],
 Locks:['Workers take one lock each before requesting the other. Finish six jobs.','A takes Y first','B takes X first','Use one lock order so the second worker waits before holding anything.'],
 Village:['Compare work for n = 1…6. Fit 12 operations at n = 6.','Build index and probe','','Two linear passes replace a full pair scan in this model.'],
 Signal:['VHAL → service → cache → UI. Input stops after tick 3. Suppress stale readings.','Expire cached sample','','Propagate unavailable status instead of repeating the last value.'],
 Frames:['9 ms base + shadows + effects. Stay within 16 ms.','Cache shadows','Batch effects','Save 5 ms on shadows and 3 ms on effects. Both savings matter.']
}
function run(k){
 const lab=$('lab'),[intro,a,b,hint]=tasks[k]
 lab.innerHTML='<h3>'+k+'</h3><p>'+intro+'</p><canvas id="meter" width="300" height="62" aria-hidden="true"></canvas><output id="trace"></output>'
 let x=false,y=false
 function check(){
  const {trace,ok}=simulate(k,x,y)
  $('trace').textContent=trace.map(v=>v??'—').join(' · ')+(ok?'　✓ Repaired. '+hint:'　Fault')
  const c=$('meter').getContext('2d')
  const colors={Locks:'#494269',Memory:'#242844',Village:'#185367',Signal:'#3b3057',Frames:'#294941'}
  c.fillStyle=colors[k];c.fillRect(0,0,300,62)
  for(let i=0;i<6;i++){
   const x=i*50+4
   c.fillStyle='#0c1b33'
   if(k==='Signal'){
    c.fillRect(x+19,19,5,42)
    for(let j=0;j<3;j++)c.fillRect(x+4+j*5,10+j*5,34-j*10,3)
   }else if(k==='Village'){
    c.fillRect(x+5,33,32,27)
    for(let j=0;j<5;j++)c.fillRect(x+5*j,29-4*j,42-10*j,4)
   }else if(k==='Locks'){
    c.strokeStyle='#0c1b33';c.lineWidth=5;c.strokeRect(x+11,15,20,30);c.fillRect(x+1,31,40,30)
   }else if(k==='Frames'){
    c.fillRect(x+6,10,30,50);c.fillRect(x,6,42,6)
   }else for(let j=0;j<6;j++)c.fillRect(x+7*j,0,7,10+(i*j*7)%25)
  }
  trace.forEach((v,i)=>{
   c.fillStyle=ok?'#89ffdd':'#ffae7d'
   for(let j=0;j<Math.ceil((v??0)*10/Math.max(6,...trace));j++)c.fillRect(50*i,56-j*6,44,5)
  })
  if(ok&&k==='Memory'){lit=true;artifact=true;redraw();$('trace').textContent+=' Prism recovered. Visit Workshop.'}
 }
 for(const label of [a,b].filter(Boolean)){
  const el=button(lab,label,()=>{if(label===a)x=!x;else y=!y;el.setAttribute('aria-pressed',label===a?x:y);check()})
  el.setAttribute('aria-pressed','false')
 }
 button(lab,'Reset',()=>run(k))
 lab.insertAdjacentHTML('beforeend','<details><summary>Hint</summary>'+hint+'</details>')
 check()
}
function craft(){
 panel.innerHTML+='<h2>Workshop</h2><p>Inventory · '+(artifact?'◆ Lifecycle prism':'Repair Memory to recover a prism')+'</p><p>Assemble a live dashboard. Pick the three inputs in data-flow order.</p><output id="build"></output>'
 let parts=[]
 for(const p of ['Lifecycle UI','Vehicle property','Repository','Shadow map'])button(panel,p,e=>{
  e.target.disabled=true;parts.push(p)
  $('build').textContent=parts.join(' → ')
  if(parts.length===3){
   $('build').textContent+=parts.join()==='Vehicle property,Repository,Lifecycle UI'?'. The repository filters unavailable samples before a visible speed gauge subscribes. Test Signal Fort.':'. Trace the source, cache and display. Try again.'
   panel.querySelectorAll('button').forEach(btn=>btn.disabled=btn.textContent!=='Reset')
  }
 })
 button(panel,'Reset',()=>show('forge'))
 panel.insertAdjacentHTML('beforeend','<p><a href="https://github.com/akshaySavanoor/AndroidAutomotive">Automotive context</a></p>')
}
function visitor(){
 panel.innerHTML='<h2>Chart your islands</h2><p>GitHub receives your query. First 30 oldest public repositories, excluding forks from the result. Session memory only. Independent of SeedSight’s game maps.</p><form><label>GitHub username <input required id="login" maxlength="39"></label><button>Survey</button></form><output id="status"></output><div id="survey"></div>'
 $('login').focus()
 panel.querySelector('form').onsubmit=async e=>{
  e.preventDefault()
  const out=$('status'),area=$('survey'),submit=e.target.querySelector('button')
  area.replaceChildren();submit.disabled=true;out.textContent='Reading GitHub…'
  try{
   const w=await collect($('login').value.trim().toLowerCase())
   out.textContent=w.name+' · Seed '+w.seed+' · '+w.sites.length+' islands'
   area.innerHTML='<canvas width="600" height="300" id="mini" aria-label="Repository islands listed below"></canvas><a>GitHub profile</a> · <a download="atlas.json">Save JSON</a>'
   const [profile,file]=area.querySelectorAll('a')
   profile.href='https://github.com/'+encodeURIComponent(w.profile.split('/').pop())
   file.href='data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify(w))
   const c=area.querySelector('canvas').getContext('2d')
   for(const s of w.sites.slice().sort((a,b)=>a.y-b.y)){
    for(let j=0;j<5;j++){
     c.fillStyle='hsl('+hash(s.language)%360+' 65% '+(28+j*10)+'%)'
     c.beginPath();c.moveTo(s.x-25,s.y-j*6);c.lineTo(s.x,s.y-12-j*6);c.lineTo(s.x+25,s.y-j*6);c.lineTo(s.x,s.y+12-j*6);c.fill()
    }
    c.fillStyle='white';c.font='bold 20px monospace';c.fillText(w.sites.indexOf(s)+1,s.x-6,s.y-32)
   }
   w.sites.forEach((s,i)=>{
    const p=document.createElement('p'),link=document.createElement('a')
    link.href=profile.href+'/'+encodeURIComponent(s.name);link.textContent=(i+1)+' · '+s.name+' / '+s.language
    p.append(link);area.append(p)
   })
  }catch(err){out.textContent=err.message}
  finally{submit.disabled=false}
 }
}
fetch('world.json').then(r=>r.json()).then(w=>{
 world=w;redraw();$('still').hidden=true;scene.hidden=false
 world.sites.forEach(({id,title,x,y},i)=>{
  for(let parent of [$('plate'),$('stops')]){
   let pin=parent.id==='plate'
   const el=button(parent,pin?i+1:(i+1)+' '+title,()=>{show(id);if(innerWidth<=850)panel.scrollIntoView({block:'nearest'})})
   el.dataset.site=id
   if(pin){el.className='pin';el.style.left=x/9.6+'%';el.style.top=y/5.4+'%';el.setAttribute('aria-label',title)}
  }
 })
 for(const m of world.monuments){
  const a=document.createElement('a')
  a.textContent='◆ '+m.title;a.href=m.url;$('stops').append(a)
 }
 show('lens')
}).catch(()=>panel.append(' Interactive atlas unavailable. Use the project links below.'))
