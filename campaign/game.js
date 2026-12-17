function sparks(x,y,f,n){
 for(let i=0;i<n;i++)fx.push({x,y,f,u:Math.random()*220-110,v:-Math.random()*190,life:.16+Math.random()*.34})
}
function burst(x,y,f=Y,size=52){sparks(x,y,f,15);rings.push({x,y,f,size,life:.28});sound(117);shake=.11}
function bullet(x,y,u,v,d,f,opt={}){
 bul.push({x,y,u,v,d,f,life:1.93,...opt})
}
function hurt(n=15){
 if(p.inv>0||p.dash>0)return
 p.inv=.88;shake=.15;sound(135)
 if(ride){ride.hp-=n+4;if(ride.hp<=0){ride=null;burst(p.x,p.y-14);notify('装甲损毁')}}
 else p.hp-=n
}
function action(k){
 if(k==='KeyJ')p.tap=true
 if(k==='KeyR'){cycle();sound(480);if(ride?.t)notify('坦克使用主炮，离车后切换武器')}
 if(k==='KeyE'){
  if(L===9&&p.ski){p.sled=!p.sled;notify(p.sled?'雪橇  ·  高速下滑':'滑雪  ·  灵活转向');sound(860);return}
  if(p.reserve){let kind=p.reserve;p.paid=0;ride={kind,t:kind==='T',hp:{C:38,J:52,T:76}[kind]};p.reserve=null;notify(vehicles[kind]+'  ·  '+({C:'极速推进',J:'高跳悬挂',T:'重装炮击'})[kind]);sound(920)}
  else if(ride){p.reserve=ride.kind;p.park=ride;ride=null;notify('已收车  ·  E 再部署')}
  else if(env!=='air'&&env!=='sea')notify('射击金色补给箱获得载具')
  if(ride&&p.park&&p.park.kind===ride.kind){ride.hp=p.park.hp;p.park=null}
 }
 if(k==='KeyG'&&p.n&&p.bombCd<=0){
  p.n--;p.bombCd=.79
  bullet(p.x,p.y-22,auto?345+scroll:p.d*266,auto?0:-229,auto?132:161,Y,{bomb:true,arc:!auto,life:auto?.94:.92})
  sound(255)
 }
 if(k==='KeyK'){
  if(auto){if(p.cool<=0){p.cool=1.6;p.dash=.38;sound(880);sparks(p.x,p.y-14,T,13)}}
  else p.buffer=.15
 }
}
function platformStep(dt,dx,down){
 for(let a of tiles){
  if(!a.wave&&!a.breaks)continue
  if(a.breaks&&a.sink>0)a.sink=Math.max(0,a.sink-dt)
  let old=a.y;a.y=a.base+(a.wave||0)*sin(t*2.6+a.x)+(a.sink>0?clamp((2.12-a.sink)*220,0,118)*Math.min(1,a.sink*3):0)
  if(p.deck===a)p.y+=a.y-old
 }
 if(p.land)p.grace=.105;else p.grace-=dt
 p.buffer-=dt
 if(p.buffer>0&&p.grace>0){
  if(p.deck?.upper&&down){p.y+=4;p.vy=15}
  else{p.vy=L===9&&p.y<230?-370:ride?.kind==='J'?-480:-435;sound(690)}
  p.grace=p.buffer=0;p.land=false;p.deck=null
 }
 let speed=ride?({T:154,J:198,C:230})[ride.kind]:174
 if(p.mired&&p.land)speed*=.22
 if(p.ski){speed=p.sled?240:192;if(!dx&&!arena)dx=p.sled?.65:.28}
 if(L===9)p.vx+=(dx*speed-p.vx)*Math.min(1,dt*(p.sled?4:7));else p.vx=dx*speed
 p.x+=p.vx*dt
 let prev=p.y,glide=p.land&&p.ski;p.vy+=832*dt;p.y+=p.vy*dt;p.land=false;p.deck=null
 for(let a of tiles){
  let h=surface(a,p.x),slack=glide?2:.01
  if(p.x<a.x-5||p.x>a.x+a.w+5||h>309||prev>h+slack||p.y+slack<h)continue
  p.land=true;p.y=h;p.vy=0;p.deck=a
  if(!a.upper&&!a.breaks)p.safe=a.x+36
  if(a.breaks&&!a.sink)a.sink=2.95
 }
 if(p.y>341){
  p.hp-=20;p.inv=1.25;p.vy=0;p.vx=0
  let a=[...tiles].reverse().find(a=>!a.upper&&a.x+30<=p.x)||tiles[0]
  if(a.breaks){a.sink=0;a.y=a.base}
  p.x=clamp(p.x-56,a.x+26,a.x+a.w-88);p.y=a.y;p.land=true;p.deck=a
  p.wait=.5
  burst(p.x,p.y,T);notify(L===9?'跌落山谷  −20':env==='rail'?'跌下列车  −20':'落水  −20')
 }
 for(let l of locks){
  if(l.hp<=0||p.x<l.x-245)continue
  p.x=Math.min(p.x,l.x-14)
  if(l.hold){
   if(l.left&&(l.cd-=dt)<=0){mob(l.x+62,130+(l.left%3)*52,'chaser',{wave:l});l.left--;l.cd=1.04}
   if(!l.left&&!foes.some(b=>b.wave===l)){l.hp=0;notify('区域安全  ·  补给 +25');score+=350;p.n++;p.hp=Math.min(100,p.hp+25)}
  }
 }
 p.x=clamp(p.x,20,end-(arena&&boss.hp>0?170:28))
 if(arena)p.x=Math.max(end-605,p.x)
 cam=arena?end-640:clamp(p.x-198,0,end-640)
}
function movingStep(dt,dx,dy){
 let boost=ride?({C:54,J:21,T:-8})[ride.kind]:env==='road'?-36:0
 scroll=arena||!started?0:pace+boost-(p.drag||0)+dx*47+(p.dash>0?92:0)
 cam=Math.min(end-640,cam+scroll*dt)
 p.x+=scroll*dt+dx*dt*(arena?152:70)
 p.x=clamp(p.x,cam+66,cam+(arena?383:267))
 let drift=L===13?sin(t*2.8)*57:0
 for(let a of hazards)if(a.kind==='whirl'&&abs(a.x-p.x)<110)drift+=clamp((a.y-p.y)*2,-78,78)
 p.y=clamp(p.y+(dy*(ride?.kind==='J'?246:195)+drift)*dt,env==='air'?94:160,295)
 if(L===20&&!arena&&(countdown-=dt)<=0){
  mob(cam+585,175+seed(t)*107,'chaser',{pirate:true});countdown=4.4
 }
}
function updateHazards(dt){
 for(let a of hazards){
  if(a.spent||abs(a.x-p.x)>380||a.kind==='whirl')continue
  let y=a.y+sin(t*3)*(a.drift||0),hit=abs(p.x-a.x)<(ride?28:20)
  if(a.kind==='gate')hit=hit&&abs(p.y-16-y)>a.gap-7
  else if(ground)hit=hit&&p.y>y-(a.kind==='arc'?42:27)&&p.y<=y+12&&!(a.kind==='arc'&&sin(t*3)<-.4)
  else hit=hit&&abs(p.y-16-y)<25
  if(hit&&!a.contact){
   if(p.dash<=0){hurt(19);if(a.kind!=='gate')a.spent=true;burst(a.x,a.kind==='gate'?p.y-16:y,R,25)}
   else if(a.kind!=='gate'){a.spent=true;score+=40;burst(a.x,y,T)}
  }
  a.contact=hit
 }
 for(let a of items){
  let target=['save','ring'].includes(a.kind)
  if(a.used||abs(p.x-a.x)>(target?31:23)||abs(p.y-17-a.y)>(target?37:25))continue
  a.used=true;sparks(a.x,a.y,T,9);sound(980)
  if(target){
   mission.count++;score+=250;p.cool=0
   notify(mission.count>=mission.goal?(mission.count===mission.goal?'任务达成':'额外奖励')+'   +250  ·  冲刺就绪':mission.name+'   '+mission.count+' / '+mission.goal,1.25)
  }
  if(a.kind==='star'){stars++;score+=150;if(stars%3===0){p.hp=Math.min(100,p.hp+15);notify('集齐三枚  ·  恢复 15 生命',1)}}
  if(a.kind==='med'){p.hp=Math.min(100,p.hp+20);p.n++;score+=70}
  if(a.kind==='boost'){p.cool=0;p.dash=.46;score+=100}
 }
 if(!arena&&started&&[8,21,22,24,28,30].includes(L)&&(countdown-=dt)<=0){
  countdown=L===30?2.65:3.6
  if(t>1) {
   if(L===28||L===24)warn('y',p.y-17,.98)
   else if(L===21)warn('y',263,.95)
   else warn('x',p.x+150,1.08)
  }
 }
 beams=beams.filter(b=>{
  if(b.delay<=0&&abs((b.axis==='x'?p.x:p.y-17)-b.at)<16)hurt(21)
  b.delay-=dt;return b.delay>-b.duration
 })
}
function aimY(b){return b.boss?b.y:b.y-15}
function fire(){
 let k=ride?.t?3:gun>=3?gun+1:gun;p.tap=false;p.flash=.065;p.cd=[.112,.41,.34,.56,.14,.17][k];sound([420,240,720,125,610,930][k])
 let y=p.y-(ride?24:15),a=p.ang
 if(abs(a)<.01){
  // Soft vertical assist, with priority for the boss and unlocked objectives.
  let targets=[...(arena&&boss.hp>0?[boss]:[]),...foes,...boxes.filter(b=>b.hp>0).map(b=>({...b,y:b.y+15}))]
  let target=targets.filter(b=>p.d*(b.x-p.x)>0&&abs(b.x-p.x)<540&&abs(aimY(b)-y)<(b.boss?110:auto?35:48))
    .sort((u,v)=>abs(p.x-u.x)-abs(p.x-v.x))[0]
  if(target)a=Math.atan2(aimY(target)-y,Math.max(60,abs(target.x-p.x)))
 }
 for(let i=k===1?-2:0;i<=(k===1?2:0);i++){
  let angle=a+i*.129
  bullet(p.x,y,p.d*Math.cos(angle)*535+scroll,Math.sin(angle)*535,[18,17,51,110,16,28][k],k===2?T:k===5?'#ffa2ff':Y,{tracking:k===5,bomb:k===3,pierce:k===2?2:0,life:k===1?.54:1.52})
  if(k===4)bullet(p.x,y-10,p.d*Math.cos(angle)*535+scroll,Math.sin(angle)*535,16,T)
 }
}
function enemyStep(b,dt){
 if(b.x>cam+659||b.x<cam-60)return
 b.hit-=dt
 if(b.deck)b.y=surface(b.deck,b.x)
 if(b.type==='drone')b.y=b.base+sin(t*2.5+b.x*.02)*36
 if(b.type==='chaser'){
  b.x+=((b.pirate?cam+22:p.x)>b.x?1:-1)*dt*(b.pirate?42:60)
  b.y+=clamp((b.pirate?230:p.y)-b.y,-64,64)*dt
  if(b.pirate&&b.x<cam+45){escort--;b.escaped=true;b.hp=0;notify('救援艇受损  ·  '+escort+'/4');return}
 }
 if(b.type==='racer')b.x-=dt*46
 if(b.type==='skiff')b.y=b.base+sin(t*2.4+b.x)*(b.patrol?12:22)
 if(abs(b.x-p.x)<(ride?32:20)&&abs(b.y-p.y)<26){
  hurt(ride?8:16)
  b.hp=0
 }
 if((b.cd-=dt)<0){
  b.cd=(b.type==='turret'?1.42:2.45)-L*.016
  let a=Math.atan2(p.y-b.y,p.x-b.x)
  volley(b.x,b.y-16,a,b.type==='turret'?3:1,.24,138+L*1.65)
 }
}
function strike(b,d){
 if(b.shield>0){sparks(b.x,b.y,T,2);return}
 b.hp-=d;b.hit=.075
 if(b.boss&&b.hp<=0){burst(b.x,b.y,Y,97);beams=[];foes=[];p.inv=1;score+=1000;countdown=.85;notify(ground?'首领已击破  ·  前往出口':'目标已摧毁')}
}
function explosion(q){
 burst(q.x,q.y,Y,93)
 for(let b of foes)if(Math.hypot(b.x-q.x,b.y-16-q.y)<99)strike(b,q.d)
 if(arena&&boss.hp>0&&Math.hypot(boss.x-q.x,boss.y-q.y)<120)strike(boss,q.d)
 for(let l of locks)if(!l.hold&&l.hp>0&&Math.hypot(l.x-q.x,l.y-q.y)<100)l.hp-=q.d
}
function physics(q,dt){
 q.life-=dt
 if(q.tracking)trackBullet(q,dt)
 if(q.arc)q.v+=558*dt
 if(q.homing){q.v+=clamp(p.y-16-q.y,-80,80)*2*dt;q.u+=clamp(p.x-q.x,-92,92)*dt}
 q.x+=q.u*dt;q.y+=q.v*dt
 if(q.life<0||q.y>322||(q.arc&&q.y>289)){if(q.bomb)explosion(q);return false}
 if(q.bad){
  if(arena&&boss.hp<=0)return false
  if(abs(p.x-q.x)<(ride?20:11)&&abs(p.y-16-q.y)<(q.wave?22:15)){hurt();return false}
 }else{
  for(let a of boxes)if(!q.arc&&a.hp>0&&a.x<cam+650&&abs(a.x-q.x)<20&&abs(a.y-q.y)<20){
   a.hp-=q.d;sparks(q.x,q.y,Y,4)
   if(a.hp<=0){
    let refund=p.paid||0
    if(refund){earn(refund);p.paid=0}
    p.reserve=a.kind;p.park=null;score+=180;burst(a.x,a.y)
    notify('获得'+vehicles[a.kind]+'  ·  E 部署'+(refund?'  ·  原车已退款 +'+refund:''),2.4)
   }
   return false
  }
  for(let l of locks)if(!l.hold&&l.hp>0&&abs(l.x-q.x)<20&&abs(l.y-q.y)<21){
   l.hp-=q.d;sparks(q.x,q.y,T,6);if(l.hp<=0){score+=300;burst(l.x,l.y,T);notify('通道开启')};return false
  }
  if(arena&&boss.hp>0&&abs(boss.x-q.x)<38&&abs(boss.y-q.y)<30){
   if(q.bomb)explosion(q);else strike(boss,q.d)
   return false
  }
  for(let b of foes)if(b.hp>0&&b.x<cam+649&&abs(b.x-q.x)<16&&abs(b.y-15-q.y)<16&&q.last!==b){
   if(q.bomb)explosion(q);else{strike(b,q.d);sparks(q.x,q.y,Y,3)}
   if(q.pierce){q.last=b;q.pierce--;continue}
   return false
  }
 }
 return q.x>=cam-65&&q.x<cam+720&&q.y>0
}
function step(dt){
 let dx=Number(!!(keys.KeyD||keys.ArrowRight))-Number(!!(keys.KeyA||keys.ArrowLeft)),up=keys.KeyW||keys.ArrowUp,down=keys.KeyS||keys.ArrowDown
 if(dx||up||down||keys.KeyJ||p.tap||p.buffer||p.dash>0||p.bombCd>0)started=true
 if(!started)return
 if(dx&&ground)p.d=dx
 p.run=dx;p.ang=auto?0:up?(dx?-.785:-1.57):down&&!p.land?.785:0
 p.flash-=dt;p.inv-=dt;p.cd-=dt;p.dash=Math.max(0,p.dash-dt);p.cool-=dt;p.bombCd=(p.bombCd||0)-dt;shake-=dt
 if(toast)toast.life-=dt
 if(p.wait>0){p.wait-=dt;if(p.buffer>0)p.wait=0;else dx=0}
 if(auto)movingStep(dt,dx,+!!down-+!!up);else platformStep(dt,dx,down)
 if(!arena&&mission?.type==='race'&&t>mission.goal){mode='dead';summary='车队逃脱  ·  射击金箱，E 上车，D 加速';return}
 if(!arena&&cam>=end-640){
  if(mission&&!['race','escort'].includes(mission.type)&&progress()<mission.goal){
   mode='dead';summary=mission.name+'不足   '+progress()+' / '+mission.goal;return
  }
  startFight()
 }
 updateHazards(dt);extrasStep(dt)
 if((keys.KeyJ||p.tap)&&p.cd<=0)fire()
 for(let b of foes)enemyStep(b,dt)
 if(arena)bossStep(dt)
 bul=bul.filter(q=>physics(q,dt))
 foes=foes.filter(b=>{
  if(b.hp>0)return !auto||b.x>cam-65
  burst(b.x,b.y-16,R,30);if(!b.escaped){kills++;score+=100}return false
 })
 fx=fx.filter(a=>{a.x+=a.u*dt;a.v+=420*dt;a.y+=a.v*dt;return(a.life-=dt)>0})
 rings=rings.filter(a=>(a.life-=dt)>0)
 if(p.hp<=0||escort<=0){mode='dead';summary=escort<=0?'救援艇失守':'生命耗尽'}
 else if(arena&&boss.hp<=0&&(auto?(countdown-=dt)<=0:p.x>end-80))win()
}
