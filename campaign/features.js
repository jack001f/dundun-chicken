// Optional detours and traversal rules. All positions are world-space.
function surface(a,x){return a.y+(a.drop||0)*clamp((x-a.x)/a.w,0,1)}
let features=[],airLeft=100
function localSetup(){
 features=[];airLeft=100
 let add=(kind,x,y)=>features.push({kind,x,y,base:y,home:x})
 for(let i=0;i<stage.map.length;i++){
  let x=320+304*i,h=lanes[i%3]-16
  switch(L){
   case 7:if(i%2===0)add('light',x+95,185);break
   case 9:if(i>=5)add('slalom',x+158,surface(tiles[i+1],x+158)-(i%2?18:83));break
   case 10:if(i%3===1)add('park',x+65,h);break
   case 14:if(i%3===0)add('pendulum',x+145,234);break
   case 15:if(i%3===1)add('pit',x+200,h);break
   case 17:if(i%2===0)add('tailwind',x+110,127+seed(i)*117);break
   case 22:if(i%3===0)add('lift',x+218,235);break
   case 25:if(i%3===0)add('block',x+125,186);break
   case 26:if(i%2===1)add('sand',x+97,h);break
   case 27:if(i%2===0)add('air',x+165,h);break
   case 29:if(i%4===1)add('idol',x+184,275);break
   case 31:if(i%2===0)add('lantern',x+90,141);break
   case 32:if(i%2===1)add('turbo',x+60,h);break
   case 33:if(i%3===1)add('orbit',x+243,175+sin(i)*56);break
  }
 }
}
function localStep(dt){
 if(arena)return
 p.drag=0
 if(L===27){
  airLeft-=dt*5.8
  if(airLeft<=0){hurt(15);airLeft=34;notify('氧气不足  ·  靠近蓝色气泡')}
 }
 for(let o of features){
  if(o.done||abs(o.home-p.x)>640)continue
  let prize=(n,s)=>{o.done=true;earn(n);score+=15*n;sparks(o.x,o.y,Y,12);notify(s+'  +'+n+' 金币',1.1);sound(1010)}
  if(o.kind==='pendulum'){o.x=o.home+sin(t*2.65+o.home)*77;o.y=240-(o.x-o.home)**2/310}
  if(o.kind==='lantern')o.y=o.base+sin(t*2.6+o.x)*18
  let dx=o.x-p.x,dy=o.y-p.y+17,d=Math.hypot(dx,dy)
  switch(o.kind){
   case 'light':if(d<35){prize(3,'点亮地下室');for(let a of coins)if(!a.taken&&abs(a.x-p.x)<171){a.x=p.x;a.y=p.y-17}}break
   case 'slalom':if(d<29)prize(p.sled?3:2,p.sled?'雪橇穿旗':'滑雪穿旗');break
   case 'park':if(abs(dx)<51&&abs(dy)<21&&(keys.KeyA||keys.ArrowLeft)){prize(5,'精准泊车');p.hp=Math.min(100,p.hp+12)}break
   case 'pendulum':if(d<25){hurt(12);o.done=true;sparks(o.x,o.y,R,10)}break
   case 'pit':if(abs(dx)<33&&abs(dy)<35){
    if(p.dash>0)prize(3,'飞越断口')
    else{hurt(16);o.done=true}
   }break
   case 'tailwind':if(d<39){prize(2,'顺风航线');p.dash=.73;p.cool=0}break
   case 'lift':if(abs(dx)<35&&p.y>144&&!keys.KeyS&&!keys.ArrowDown)p.y-=dt*137;break
   case 'block':if(abs(dx)<26&&abs(dy)<25&&p.vy<0){prize(4,'顶出宝藏');p.n++}break
   case 'sand':if(Math.hypot(dx/73,dy/27)<1){
    if(p.dash>0)prize(4,'冲出流沙')
    else{p.drag=78;p.y=clamp(p.y+dy*dt*1.5,160,295)}
   }break
   case 'air':if(d<38){prize(3,'氧气补满');airLeft=100}break
   case 'idol':if(d<28){prize(5,'惊醒守卫');for(let i=0;i<2;i++)mob(p.x+143+i*85,140+i*96,'chaser')}break
   case 'lantern':if(d<29){prize(3,'点亮花灯');for(let a of tiles)if(abs(a.x-o.x)<410&&a.breaks){a.sink=0;a.breaks=false;a.y=a.base}}break
   case 'turbo':if(d<32&&p.dash>0){prize(5,'接力冲刺');p.dash=.71;p.cool=0}break
   case 'orbit':if(d<72){
    if(p.dash>0){prize(5,'引力弹弓');p.cool=0}
    else p.y=clamp(p.y+dy*dt*1.5,94,295)
   }break
  }
 }
}
function localArt(){
 for(let o of features){
  if(o.done||o.x-cam< -100||o.x-cam>740)continue
  place(o.x-cam,o.y)
  let label=s=>txt(s,0,-29,9,W,'center',850,2.4)
  switch(o.kind){
   case 'light':glow(0,0,52,'#ffdb41de');dot(0,0,11,13,Y,1);box(-6,9,12,6,2,navy);line(-4,-4,2,-7,W,2);break
   case 'slalom':
    for(let k of [-1,1]){line(16*k,-17,16*k,19,navy,2);place(k*16,-18,1,k);path('M0 0 L13 5 L0 10Z',R,1);back()}
    coin(0,0,1.1);break
   case 'park':box(-52,-21,104,42,2,'#3fffb326',1.6,T);txt('P   按 A 减速',0,4,11,T,'center');break
   case 'pendulum':line(o.home-o.x,53-o.y,0,0,navy,4);dot(0,0,18,18,R,2);dot(0,0,13,13,orange,1);txt('!',0,6,17,I,'center');break
   case 'pit':path('M-38 -34 L-16 -30 L9 -43 L39 -31 L29 -10 L42 22 L14 38 L-29 34 L-41 11Z',I,2,R);txt('K',0,6,17,W,'center');break
   case 'turbo':case 'tailwind':
    box(-29,-14,58,28,8,'#32ebce87',1.4,T)
    for(let j=-16;j<=16;j+=16){place(j,0);path('M-5 -8 L4 0 L-5 8',null,3,W);back()}
    if(o.kind==='turbo')label('K 接力');break
   case 'lift':for(let j=0;j<5;j++){place(0,-((t*85+30*j)%150)+40);path('M-14 7 L0 0 L14 7',null,3,'#afffff97');back()}break
   case 'block':box(-18,-14,36,28,2,orange,2);for(let x of [-14,3])box(x,-19,11,5,1,Y,1);txt('?',0,8,21,W,'center',900,1);break
   case 'sand':for(let j=0;j<4;j++)dot(sin(t*4+j)*6,0,73-j*16,27-j*5,['#bf7735','#ae602b','#994321','#733119'][j]);txt('流沙  K',0,4,10,W,'center');break
   case 'air':dot(0,0,16,16,'#2baad380',1.4,T);dot(-7,-8,3,2,W);txt('O₂',0,5,11,W,'center');break
   case 'idol':path('M-16 10 L0 -26 L16 10Z',Y,1.5);dot(0,0,6,5,navy);dot(0,0,2,4,R);break
   case 'lantern':line(0,-31,0,21,Y,1);glow(0,0,29,'#ffdb5288');dot(0,0,12,15,R,1);txt('福',0,4,10,Y,'center');break
   case 'orbit':g.rotate(-.4);dot(0,0,69,58,'#be63ff27',1,'#ffbbff95');dot(0,0,28,18,null,2,'#ee91ff');dot(0,0,17,17,I,2,W);g.rotate(.4);txt('K',0,5,13,W,'center');break
  }
  back()
 }
 if(L===27&&!arena){box(491,75,139,17,4,navy);txt('氧气',499,87,9,W);box(536,81,82*airLeft/100,5,2,airLeft<31?R:T)}
}
