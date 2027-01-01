function hash(value){
 let n=2166136261
 for(const c of String(value))n=Math.imul(n^c.charCodeAt(0),16777619)
 return n>>>0
}
function generate(user,repos){
 if(!Number.isSafeInteger(user.id)||!valid(user.login)||!Array.isArray(repos))throw Error('Invalid GitHub response.')
 const seed=hash('valley2/'+user.id)
 const sites=repos.slice(0,30).filter(r=>r.private===false&&r.fork===false&&r.owner?.id===user.id&&
  Number.isSafeInteger(r.id)&&/^[\w.-]{1,100}$/.test(r.name)&&!['.','..'].includes(r.name))
 .sort((a,b)=>a.id-b.id).map(r=>({
  id:r.id,name:r.name,language:typeof r.language==='string'?r.language.slice(0,50):'Unknown',
  roof:hash(r.language||'Unknown')%5,levels:1+hash(seed+'/'+r.id)%3
 }))
 return {version:2,seed,login:user.login,sites}
}
function valid(s){return typeof s==='string'&&/^[a-z0-9](?:[a-z0-9-]{0,37}[a-z0-9])?$/i.test(s)&&!s.includes('--')}
const cache=new Map()
let busy=false
async function collect(login){
 if(!valid(login))throw Error('Check the GitHub username.')
 if(cache.has(login))return cache.get(login)
 if(busy)throw Error('A request is already in progress.')
 async function read(path){
  const r=await fetch('https://api.github.com/users/'+login+path,{credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',signal:AbortSignal.timeout(12000)})
  if(!r.ok)throw Error(r.status===404?'Profile unavailable.':'GitHub is unavailable or rate limited. Try later.')
  return r.json()
 }
 busy=true
 try{
  const u=await read('')
  const repos=await read('/repos?type=owner&sort=created&direction=asc&per_page=30&page=1')
  const w=generate(u,repos)
  if(cache.size>=8)cache.delete(cache.keys().next().value)
  cache.set(login,w)
  return w
 }finally{busy=false}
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
