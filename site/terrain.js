// Draw opaque diamond prisms back to front. World coordinates use a 960 × 540 plate.
function terrain(canvas,world,lit=false,epoch=1){
 const c=canvas.getContext('2d')
 c.setTransform(canvas.width/960,0,0,canvas.height/540,0,0)
 let seed=world.seed
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(Math.floor(x),Math.floor(y),w,h)}
 function poly(color,...points){
  c.fillStyle=color;c.beginPath()
  for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1])
  c.closePath();c.fill()
 }
 const gold=['#ffe7a1','#f6a352','#ad5044'], slate=['#658098','#354164','#192341'],
 ice=['#afffea','#36d9cb','#1886a0'],stone=['#ffe2b6','#cc9076','#764563'],
 pine=['#45bf99','#177c79','#103e58'], violet=['#e391cb','#9a579c','#583a76']
 function box(x,y,w,h,p){
  let d=w/2,t=y-h
  poly(p[1],x-w,t,x,t+d,x,y+d,x-w,y)
  poly(p[2],x,t+d,x+w,t,x+w,y,x,y+d)
  poly(p[0],x-w,t,x,t-d,x+w,t,x,t+d)
 }
 let sky=c.createLinearGradient(0,0,0,540)
 ;['#091932','#48427c','#f38b8b','#ffc589','#39889b','#123858','#091932'].forEach((v,i)=>sky.addColorStop([0,.19,.37,.46,.53,.77,1][i],v))
 rect(0,0,960,540,sky)
 for(let i=0;i<220;i++)rect(rand()*960,rand()*180,2,2,'#fff9cd99')
 for(let i=-64;i<=64;i+=4){
  let w=4*Math.round(Math.sqrt(4096-i*i)/4)
  rect(640-w,162+i,w*2,4,'#fff4bb')
 }
 for(let i=0;i<48;i++){
  let x=rand()*960,y=85+rand()*125
  for(let j=0;j<6;j++)rect(x+rand()*70,y+rand()*12,rand()*62,4,'#ffb6a455')
 }
 for(let j=0;j<3;j++)for(let x=0;x<960;x+=6){
  let y=240+j*12-Math.floor((1+Math.sin(x*.024+j*3))*(30-j*8)+rand()*14)
  rect(x,y,6,270-y,['#a05e83','#604579','#303863'][j])
 }
 for(let i=0;i<1450;i++){
  let x=rand()*960,y=270+rand()*270
  rect(x,y,rand()*29,2,Math.abs(x-640)<rand()*120?'#ffc78a88':'#92fff629')
 }
 for(let s of world.sites.slice(1)){
  for(let i=0;i<38;i++){
   let x=480+(s.x-480)*i/38,y=318+(s.y-318)*i/38
   box(x,y,7,5,i%6?stone:gold)
  }
 }
 function tree(x,y){
  box(x,y,3,17,stone)
  for(let j=0;j<4;j++)box(x,y-10-j*8,13-j*3,10,pine)
 }
 for(let {x,y,radius:r,id} of world.sites){
  let trees=[]
  for(let k=-2*r;k<=2*r;k++)for(let i=-r;i<=r;i++){
   let j=k-i,a=x+10*(i-j),b=y+5*k,d=Math.hypot(i,j)
   if(d>r+rand()*.85)continue
   let h=Math.floor(rand()*6)*5+22
   box(a,b+48,10.4,48,slate)
   box(a,b+14,10.4,14,d>r-.7?stone:rand()<.5?pine:['#76cf92','#348079','#184462'])
   if(d>r-1&&k>0&&rand()<.16)box(a,b+70,8,69,ice)
   if(d>r*.58&&k<2&&rand()<.18)trees.push([a,b,h])
  }
  trees.forEach(([a,b,h])=>tree(a,b-h%4))
  if(id==='lens'){
   for(let i=0;i<5;i++)box(x,y-i*8,88-i*8,9,i===2?gold:slate)
   for(let u of [-1,1])for(let v of [-1,1]){
    let a=x+u*55,b=y+v*19
    box(a,b,14,73,stone);box(a,b-70,17,8,gold);box(a,b-79,8,18,ice)
   }
   box(x,y-40,40,80,stone)
   for(let i=0;i<6;i++)box(x,y-48-i*14,42,4,i%2?slate:gold)
   box(x,y-124,56,12,slate);box(x,y-136,52,6,gold)
   for(let j=0;j<3;j++)for(let i=0;i<64;i++){
    let t=i*Math.PI/32,a=Math.cos(t)*(j===1?32:69),b=Math.sin(t)*69
    box(x+a+(j===2?b*.62:0),y-191+b*(j===2?.47:1),5,6,j===2?ice:gold)
   }
   for(let i=-5;i<=5;i++)box(x,y-191+i*6,26-4*Math.abs(i),7,ice)
   rect(x-1,0,3,110,'#acfffabb')
  }else if(id==='mine'){
   box(x,y,39,34,slate);box(x,y-31,28,15,violet)
   rect(x-20,y-15,18,24,'#101631')
   for(let i=0;i<3;i++)box(x+10+i*9,y,5,19+i*7,lit?ice:gold)
  }else if(id==='signal'){
   for(let i=-1;i<=1;i++){
    box(x+i*28,y,17,i?46:82,slate);box(x+i*28,y-(i?46:82),18,9,stone)
    box(x+i*28,y-(i?55:91),6,19,gold)
   }
  }else{
   for(let i=0;i<(id==='archive'?2+epoch:2);i++){
    let b=y-i*28
    box(x,b,30,24,stone);box(x,b-24,36,6,id==='forge'?gold:violet)
    for(let j=-2;j<=2;j++)box(x+j*10,b+12-Math.abs(j)*5,4,15,ice)
   }
  }
 }
 for(let m of world.monuments)box(m.x,m.y,10,32,gold)
}
