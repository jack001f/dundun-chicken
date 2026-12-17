const pockets={
 dino:['侏罗纪来客','J 击倒小恐龙，每只 +2', '#136565','#a9d76a','#174c4c'],
 alien:['月背猎场','J 拦截飞碟，躲开紫色光球', '#19143f','#8755c9','#342258'],
 rush:['彩虹快线','沿彩虹收金币，避开红刺球', '#1852b6','#7eddfd','#f4feff'],
 cave:['黄金矿洞','接住落下的金币，小心落石', '#231632','#954729','#452238']
}
function trySecret(){
 if(!portal||portal.used||abs(p.x-portal.x)>105||abs(p.y-17-portal.y)>105){notify('靠近紫色传送门后按 F');return}
 portal.used=true
 bonus={id:portal.type,x:122,y:177,age:0,cd:0,delay:0,count:0,points:0,hits:0,stun:0,objs:[],shots:[]}
 mode='bonus';keys={};sound(1330)
}
function leaveSecret(){
 notify('穿越归来   ·   金币 +'+bonus.points,2.4)
 p.inv=Math.max(p.inv,1.5);keys={};mode='play';bonus=null
}
function bonusStep(dt){
 const b=bonus,{id,objs,shots}=b
 b.age+=dt;b.cd-=dt;b.stun-=dt;b.delay-=dt
 if(b.age>=15){leaveSecret();return}
 const ax=+!!(keys.KeyD||keys.ArrowRight)-+!!(keys.KeyA||keys.ArrowLeft)
 const ay=+!!(keys.KeyS||keys.ArrowDown)-+!!(keys.KeyW||keys.ArrowUp)
 const fight=id==='dino'||id==='alien'
 if(b.stun<=0){
  b.x=clamp(b.x+ax*dt*247,26,fight?425:608);b.y=clamp(b.y+ay*dt*236,78,303)
  if(fight&&keys.KeyJ&&b.cd<=0){shots.push({x:b.x+16,y:b.y});b.cd=.145;sound(622)}
 }
 if(b.delay<=0){
  let n=b.count++,y=181+102*sin(n*.51),x=60+seed(n+50)*520
  if(id==='rush'){
   b.delay=.145;objs.push({x:660,y:y+15*sin(n),vx:-242,vy:0,k:'gold'})
   if(n%5===2)objs.push({x:660,y:y>180?119:252,vx:-242,vy:0,k:'rock'})
  }else if(id==='cave'){
   b.delay=.197;objs.push({x:320+sin(n*.36)*221,y:24,vx:0,vy:147,k:'gold'})
   if(n%3===0)objs.push({x,y:30,vx:0,vy:189,k:'rock'})
  }else{
   b.delay=id==='alien'?.73:.59;objs.push({x:660,y:90+seed(n+L)*185,vx:-125-seed(n)*62,vy:0,k:id,hp:id==='alien'?3:2})
  }
 }
 const award=v=>{earn(v);score+=15*v;b.points+=v;sound(1170)}
 for(let q of shots)q.x+=525*dt
 for(let o of objs){
  o.x+=o.vx*dt;o.y+=o.vy*dt
  if(o.k==='alien'&&!o.fired&&o.x<425){o.fired=true;objs.push({x:o.x,y:o.y,vx:-210,vy:clamp((b.y-o.y)*.62,-96,96),k:'orb'})}
  if(o.hp){
   o.y+=sin(o.x*.027)*dt*(id==='alien'?90:34)
   for(let q of shots)if(!q.hit&&abs(q.x-o.x)<23&&abs(q.y-o.y)<20){
    q.hit=true;o.flash=.09
    if(--o.hp===0){award(id==='dino'?2:3);o.done=true;b.hits++;break}
   }
   o.flash=(o.flash||0)-dt
  }
  if(!o.done&&b.stun<=0&&Math.hypot(b.x-o.x,b.y-o.y)<(o.k==='gold'?27:24)){
   if(o.k==='gold')award(1)
   else{b.stun=.46;sound(112)}
   o.done=true
  }
 }
 b.shots=shots.filter(q=>!q.hit&&q.x<660)
 b.objs=objs.filter(o=>!o.done&&o.x>-40&&o.y<344)
}
function secretArt(){
 let b=bonus,[name,note,a,c,d]=pockets[b.id],age=b.age
 r(0,0,640,360,ramp(0,320,a,c))
 if(b.id==='dino'){
  dot(470,117,56,56,'#f6ea9c')
  for(let i=-1;i<10;i++){
   place(i*92-age*24%92,325,1+seed(i)*.8)
   path('M-46 5 Q-31 -26 0 -22 Q14 -65 56 -43 L80 5Z',d)
   path('M-4 0 Q5 -45 -10 -98 L-18 -98 Q-2 -50 -15 0Z',d)
   for(let j=-2;j<=2;j++){place(-14,-94,1,1,j*.83);path('M0 0 Q18 -18 -6 -42 Q-15 -24 0 0',d);back()}
   back()
  }
 }else if(b.id==='rush'){
  for(let i=0;i<7;i++){g.beginPath();g.arc(301,422,315-i*14,Math.PI,Math.PI*2);fill(null,14,['#fe7486','#feae4a',Y,'#7affbd',T,'#7991fc','#ba7eff'][i])}
  for(let i=0;i<15;i++)dot(i*62-age*35%62,324,62,27+seed(i)*48,d)
 }else if(b.id==='cave'){
  for(let i=0;i<19;i++){
   place(i*37,0);path('M-20 0 H20 L0 100Z',d);back()
   crystal(i*37,335,.45+seed(i)*1.1,i%2?'#b46422':'#cb8532')
  }
 }else{
  lights(92,W);dot(465,154,78,78,ramp(78,151,'#ff9d85','#a64488','#362584'))
  place(465,154,1,1,-.31);dot(0,0,131,13,null,4,'#ffc27798');back()
 }
 for(let o of b.objs){
  place(o.x,o.y)
  if(o.k==='gold')coin(0,0,1.3)
  else if(o.k==='orb'){glow(0,0,19,'#f27aff');dot(0,0,5,5,'#f3b3ff',1.4,W)}
  else if(o.k==='rock'){
   for(let i=0;i<7;i++){place(0,0,1,1,age*3+i*.898);path('M-5 -8 L0 -17 L5 -8Z',W,1);back()}
   dot(0,0,11,11,R,1.7);txt('!',0,5,14,W,'center')
  }else if(o.k==='alien'){
   dot(0,0,14,16,T,2);dot(0,3,24,9,o.flash>0?W:'#ff7bdc',1.5)
   for(let i=-1;i<2;i++)dot(i*12,4,3,3,Y,1)
   dot(0,-7,6,4,navy);dot(-3,-7,2,2,R)
  }else{
   path('M-21 -11 Q-18 -21 -6 -14 L-3 -21 L6 -14 L14 -17 L15 -6 L28 -11 Q23 19 0 14 L-4 19 H-12 L-10 10 L-22 7Z',o.flash>0?W:'#a4e147',1.6)
   dot(-9,-6,5,6,W,1);dot(-11,-5,2.5,3,I);path('M-20 0 H-5 L-17 7Z',I);path('M-16 0 H-10 L-14 4Z',W)
  }
  back()
 }
 for(let q of b.shots)box(q.x-8,q.y-2,15,4,2,Y,1)
 place(b.x,b.y);if(b.stun>0)g.globalAlpha=.48
 path('M-11 4 L-45 -4 L-30 6 L-36 10 L-9 13Z',T,1);hero(0,17,2.15,1);back()
 r(0,0,640,46,navy)
 txt('隐藏关  /  '+name,19,28,15,Y);txt(note,320,28,11,W,'center')
 coin(493,23,1.2);txt('+'+b.points,508,28,14,Y);txt(Math.ceil(15-age)+' s',620,28,15,T,'right')
 r(0,327,640,33,navy);txt('W A S D   自由移动       撞到障碍会短暂停顿       P  暂停       Esc  带金币返回',320,348,11,W,'center')
 if(mode==='bonusPause'){r(0,0,640,360,'#0a1128bc');txt('穿越暂停    /    P 继续',320,188,21,Y,'center')}
}
