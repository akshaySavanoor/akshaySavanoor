function hash(value){
 let n=2166136261
 for(const c of String(value))n=Math.imul(n^c.charCodeAt(0),16777619)
 return n>>>0
}
function generate(user,repos){
 const seed=hash('1/'+user.id)
 const sites=repos.filter(r=>r.private===false&&!r.fork&&r.owner.id===user.id)
 .sort((a,b)=>a.id-b.id).map(r=>({
  id:r.id,name:r.name,language:r.language||'Unknown',
  x:hash(seed+'x'+r.id)%540+30,y:hash(seed+'y'+r.id)%180+70
 }))
 return {version:1,seed,name:['Amber','Coral','Indigo','Jade'][seed%4]+' Reach '+seed.toString(36),profile:user.html_url,sites}
}
const cache=new Map()
async function collect(login){
 if(!/^[a-z0-9][a-z0-9-]{0,38}$/i.test(login))throw Error('Check username.')
 if(cache.has(login))return cache.get(login)
 async function read(path){
  const r=await fetch('https://api.github.com/users/'+login+path,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(12000)})
  if(!r.ok)throw Error(r.status===404?'Profile unavailable.':'GitHub request failed or limited. Try later.')
  return r.json()
 }
 const u=await read('')
 const repos=await read('/repos?type=owner&sort=created&direction=asc&per_page=30&page=1')
 const w=generate(u,repos)
 if(cache.size>=8)cache.delete(cache.keys().next().value)
 cache.set(login,w)
 return w
}
// Each frame or cycle is synthetic. Replay identical inputs to verify repairs.
function simulate(kind,a,b){
 let trace=[],held=0
 for(let i=1;i<=6;i++){
  switch(kind){
   case 'Memory':
    held+=2
    if(a)held--
    if(b)held--
    trace.push(held);break
   case 'Locks':trace.push(a===b?0:i);break
   case 'Village':trace.push(a?2*i:i*i);break
   case 'Signal':trace.push(i<4?i:a?null:3);break
   case 'Frames':trace.push(9+(a?2:7)+(b?3:6));break
  }
 }
 return {trace,ok:({Memory:held===0,Locks:trace[5]===6,Village:trace[5]<=12,Signal:trace[5]===null,Frames:trace[5]<=16})[kind]}
}
