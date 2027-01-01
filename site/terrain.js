// Only numeric geometry, indices and fixed palette colors enter the exported SVG.
function terrain(world){
 const palette=['#c4623e','#276f89','#e4aa45','#855681','#47734b']
 let s=world.seed
 const random=n=>(s=(Math.imul(s,1664525)+1013904223)>>>0)%n
 let svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360" role="img" aria-label="Numbered buildings correspond to the project list">'
 function rect(x,y,w,h,c){svg+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>'}
 rect(0,0,600,360,'#92be68')
 for(let i=0;i<220;i++){
  const x=random(600),y=random(360)
  rect(x,y,10,4,'#80af5e')
  if(i%3)continue
  rect(x,y,5,14,'#604834')
  rect(x-6,y-3,17,12,'#285b40')
  rect(x-2,y-10,9,14,'#43824c')
 }
 let bend=0
 for(let y=0;y<360;y+=6){
  bend=Math.max(-14,Math.min(14,bend+random(11)-5))
  rect(267+bend,y,66,6,'#ecd589')
  rect(274+bend,y,52,6,'#3487aa')
  rect(277+bend+random(33),y,12,2,'#77d4df')
 }
 for(let y=36;y<360;y+=72){
  rect(40,y,520,8,'#d7ab66')
  for(let x=250;x<350;x+=10)rect(x,y-5,9,18,'#845232')
 }
 world.sites.forEach(({levels,roof},i)=>{
  const x=44+84*(i%6)+(i%6>=3?90:0),y=52+72*Math.floor(i/6),h=18+levels*4
  rect(x-20,y-h,40,h,'#563d32')
  rect(x-16,y-h,32,h-4,'#ffe3a1')
  for(let j=0;j<3;j++)rect(x-26+j*6,y-h-j*5,52-j*12,6,palette[roof])
  svg+='<text x="'+x+'" y="'+(y-6)+'" text-anchor="middle" font-family="monospace" font-weight="bold" font-size="18">'+(i+1)+'</text>'
 })
 return svg+'</svg>'
}
