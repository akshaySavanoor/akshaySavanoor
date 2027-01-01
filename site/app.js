const $=id=>document.getElementById(id)
const original=$('project').cloneNode(true)
const stops=[
 null,
 ['02 / HOUSE','Flexi UI','I published this Flutter package for adaptive layouts. Inspect the source and examples on GitHub.','flutter_flexi','flex','Construction crane and modular buildings'],
 ['03 / BRIDGE','Android Automotive','My independent Kotlin experiments with in-car app templates.','AndroidAutomotive','auto','Car on a mountain road']
]
function visit(i){
 const panel=original.cloneNode(true)
 if(i){
  const [label,title,description,repo,tile,alt]=stops[i]
  for(const [tag,value] of Object.entries({small:label,h2:title,p:description,a:'View source ↗',figcaption:title}))
   panel.querySelector(tag).textContent=value
  panel.querySelector('a').href='https://github.com/akshaySavanoor/'+repo
  panel.querySelector('img').src='art/'+tile+'-tile.svg'
  panel.querySelector('img').alt=alt
 }
 $('project').replaceWith(panel)
 document.querySelectorAll('[data-stop]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.stop)===i))
}
document.querySelectorAll('[data-stop]').forEach(b=>b.onclick=()=>visit(Number(b.dataset.stop)))
visit(0)
$('season').onchange=()=>{$('land').src='valley/'+$('season').value+'.jpg'}
function node(tag,text){
 const el=document.createElement(tag)
 el.textContent=text
 return el
}
function show(w){
 $('status').textContent='Seed '+w.seed+' · '+w.sites.length+' projects · Roof colors group languages. Heights are decorative.'
 const svg=terrain(w)
 const list=node('ol','')
 for(const r of w.sites){
  const item=node('li',''),link=node('a',r.name)
  link.href='https://github.com/'+w.login+'/'+r.name
  item.append(link,' · '+r.language)
  list.append(item)
 }
 const out=$('output')
 out.append(new DOMParser().parseFromString(svg,'image/svg+xml').documentElement,list)
 for(const [ext,type,data] of [['svg','image/svg+xml',svg],['json','application/json',JSON.stringify(w,null,2)]]){
  const link=node('a','Save '+ext.toUpperCase())
  link.href='data:'+type+';charset=utf-8,'+encodeURIComponent(data)
  link.download=w.login+'-'+w.seed+'.'+ext
  out.append(link,'　')
 }
}
$('lookup').onsubmit=async e=>{
 e.preventDefault()
 if(busy)return
 $('output').replaceChildren()
 $('status').textContent='Reading public projects…'
 try{show(await collect($('login').value.trim().toLowerCase()))}
 catch(err){$('status').textContent=err.message}
}
const tasks={
 Signal:['Mark stale samples after tick three','Expire old data','Log samples'],
 Memory:['End with zero retained objects','Release buffers','Remove callbacks'],
 Locks:['Let one worker advance','Start worker A','Start worker B'],
 Village:['Stay within twelve comparisons','Index positions','Log queries'],
 Frames:['Stay within 16 ms','Cache layout','Batch draws']
}
function reset(){
 const kind=$('kind').value,[goal,...labels]=tasks[kind]
 $('task').textContent=goal
 $('controls').replaceChildren()
 const boxes=labels.map(label=>{
  const box=node('input',''),wrap=node('label','')
  box.type='checkbox'
  wrap.append(box,' '+label)
  $('controls').append(wrap)
  return box
 })
 function update(){
  const {ok,trace}=simulate(kind,...boxes.map(b=>b.checked))
  $('trace').textContent=trace.map(x=>x??'expired').join(' → ')+(ok?' · Passed':' · Adjust controls')
 }
 boxes.forEach(b=>b.onchange=update)
 update()
}
$('kind').onchange=$('reset').onclick=reset
reset()
