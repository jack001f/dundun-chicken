function routeLabel(n){return ({8:'矿道',9:'滑雪',10:'变道',14:'齿轨',18:'弹跳',21:'磁轨',23:'机关',25:'跳台',26:'沙漠',27:'潜航',30:'洞窟',32:'竞速',33:'太空'})[n]||labels[routes[n-1].env]}
const goods=[
 ['双翼连射',60,'永久武器  ·  双路火力','twin'],
 ['星光追踪',110,'永久武器  ·  自动追踪','star'],
 ['急救包',12,'立即恢复 40 点生命','med'],
 ['磁力徽章',45,'永久扩大金币吸取范围','magnet'],
 ['汽车',16,'本关部署，适合竞速','C'],
 ['越野车',22,'本关部署，提升跳跃','J'],
 ['坦克',32,'本关部署，厚装甲和主炮','T'],
 ['爆破补给',10,'本关增加 3 次爆破','ammo']
]
const weaponNames=['连发枪','霰弹枪','脉冲炮','双翼连射','星光追踪']
let cash={gold:0,owned:[]},trialCash,coins=[],portal,shopIndex=0,shopMsg='',mud=[],stashOK=true,bonus
try{let v=JSON.parse(localStorage.dunStore1||'null');if(v&&Number.isSafeInteger(v.gold)&&v.gold>=0&&Array.isArray(v.owned))cash=v}catch{stashOK=false}
const wallet=()=>practice?trialCash:cash
function saveCash(){if(!practice)try{localStorage.dunStore1=JSON.stringify(cash)}catch{stashOK=false}}
function earn(value){wallet().gold+=value;saveCash()}
function cycle(){
 let slots=[0,1,2]
 if(wallet().owned.includes('twin'))slots.push(3)
 if(wallet().owned.includes('star'))slots.push(4)
 gun=slots[(slots.indexOf(gun)+1)%slots.length]
}
function enterStore(){mode='shop';shopIndex=0;shopMsg='';keys={}}
function buy(i){
 const [name,cost,,key]=goods[i],w=wallet(),v=vehicles[key]
 shopIndex=i
 if(w.owned.includes(key)){if(i<2)gun=i+3;shopMsg=i<2?'已装备 '+name:'已经拥有';return}
 if(v&&!['dock','road'].includes(env)){shopMsg='本关使用专属路线，请在突围或公路关购买';return}
 if(v&&(p.reserve||ride)){shopMsg='已有车辆，装甲耗尽后可再次购买';return}
 if(key==='med'&&p.hp>=100){shopMsg='生命已满，无需购买';return}
 if(w.gold<cost){shopMsg='还差 '+(cost-w.gold)+' 枚金币';return}
 w.gold-=cost
 if(key==='med')p.hp=Math.min(100,p.hp+40)
 else if(key==='ammo')p.n+=3
 else if(v){p.reserve=key;p.park=null;p.paid=cost}
 else {w.owned.push(key);if(i<2)gun=i+3}
 saveCash();sound(980);shopMsg=name+(v?' 已入库，返回后按 E 部署':i<2?' 已装备，R 循环切换':' 已生效')
}
function shopKey(k){
 if(['Escape','KeyB','KeyP'].includes(k)){keys={};mode='play';return}
 if(k.startsWith('Digit'))buy(+k[5]-1)
 else if(k==='Enter')buy(shopIndex)
 else if(k.startsWith('Arrow'))shopIndex=(shopIndex+({ArrowDown:2,ArrowUp:6,ArrowLeft:7,ArrowRight:1})[k])%8
}
function coin(x,y,s=1){
 place(x,y,s);glow(0,0,12,'#fff45959')
 dot(0,0,6.6,7.3,'#d97913',1,navy);dot(0,-.7,6,6.5,'#ffda38',.7,'#fff494')
 dot(0,-.7,4,4.65,'#ffb615',.55,'#cd7719');line(-.4,-3,-.4,2,W,1.6);dot(-3.2,-4,1.1,.74,W);back()
}
function cashHud(){
 const x=10;place(0,p.reserve||ride?22:0)
 box(x,53,90,18,4,navy,.5,'#f7c44288');coin(x+10,62,.82)
 txt(wallet().gold,x+20,65,9,Y);txt('B 商店',x+84,65,8.3,W,'right')
 if(practice)txt('练习',x+1,82,8,T,'left',800,2)
 if(!stashOK)txt('本次未存档',x+28,82,8,Y,'left',800,2)
 back()
}
function shopArt(){
 r(0,0,640,360,'#060d21ce')
 box(64,28,512,302,13,'#101f39',1,'#6a8bb5')
 txt('墩墩补给站',84,60,19,W)
 txt(practice?'练习金币 · 本关有效':'金币与永久装备自动保存',210,59,9.4,ice)
 coin(475,54,1.33);txt(wallet().gold,545,60,16,Y,'right')
 goods.forEach(([name,cost,note,k],i)=>{
  let x=83+i%2*242,y=78+floor(i/2)*49,active=i===shopIndex,owned=wallet().owned.includes(k)
  box(x,y,232,43,6,active?'#294465':'#182e4e',active?1.4:.6,active?Y:steel)
  box(x+7,y+10,20,22,4,navy);txt(i+1,x+17,y+25,11,Y,'center')
  txt(name,x+34,y+18,11,W);txt(note,x+34,y+33,8.3,ice)
  if(!owned)coin(x+189,y+20,.8)
  txt(owned?'已拥有':cost,x+223,y+24,10,owned?T:Y,'right')
 })
 txt(shopMsg||'方向键选择，Enter 购买。也可以点击商品或按数字键直接购买。',320,288,10,Y,'center')
 txt('B / Esc   返回游戏',320,312,11,W,'center')
}
function prepareExtras(){
 trialCash={gold:200,owned:[]};portal=null;coins=[];bonus=null;mud=[]
 if(L===12)mud=[465,1160,2065,2510]
 if(L===9){
  p.y=284
  tiles=tiles.filter(a=>!a.upper)
  const heights=[284,255,227,206,188,170,185,201,220,245,266,294]
  for(let a of tiles)if(!a.upper&&!a.final){
   let index=Math.round(a.x/304),y=heights[index]
   if(index>=5){a.w=304;a.drop=heights[index+1]-y}
   let delta=y-a.y
   for(let b of [...items,...foes,...hazards])if(b.x>=a.x&&b.x<a.x+304){
    let h=y+(a.drop||0)*(b.x-a.x)/a.w
    b.y+=delta+h-y
    if(b.type==='guard'&&!b.deck)b.y=h-53
    if(b.kind==='star')b.y=h-(index%2?27:79)
    if(b.kind==='med')b.y=h-53
    if(b.base)b.base=b.y
   }
   a.y=a.base=y;a.wave=0
  }
  for(let b of foes)if(b.type==='drone'&&b.base<127)b.base=b.y=127
 }
 const portals={2:'dino',6:'rush',12:'cave',18:'dino',23:'rush',28:'alien',33:'alien'}
 if(portals[L]){
  let x=auto?1250:1010
  let deck=tiles.find(a=>!a.upper&&a.x<=x&&a.x+a.w>=x)
  portal={x,y:auto?217:deck.y-27,type:portals[L],used:false}
 }
 for(let i=0;i<stage.map.length+1;i++){
  let a=tiles.filter(b=>!b.upper)[i]
  let y=auto?([215,161,264][(i+L)%3]):a.y-22
  for(let j=0;j<4;j++){
   let x=auto?178+i*304+j*44:a.x+65+j*31
   let high=i%3===2?82:17
   if(L===9&&i===5)high=40
   coins.push({x,y:y+(a?.drop||0)*(65+31*j)/304-(auto?0:high)*sin(j*Math.PI/3),taken:false})
  }
 }
 localSetup()
 const markers=[...items,...boxes,...features,...(portal?[portal]:[])]
 for(let a of coins){
  let free=(x,y)=>!markers.some(b=>abs(x-b.x)<(b.kind==='star'?19:28)&&abs(y-b.y)<(b.kind==='star'?18:32))
  if(!free(a.x,a.y)){
   for(let [dx,dy] of [[0,-23],[0,23],[-20,-23],[20,-23],[0,-43],[0,44]]){
    let y=a.y+dy
    if(y<92||y>283||!free(a.x+dx,y)||coins.some(b=>b!==a&&Math.hypot(b.x-a.x-dx,b.y-y)<17))continue
    a.x+=dx;a.y=y;break
   }
  }
 }
}
function coinField(){
 localArt()
 for(let a of coins)if(!a.taken&&inView(a))coin(a.x-cam,a.y+sin(5*t+a.x)*1.8)
 if(portal&&!portal.used&&inView(portal)){
  let x=portal.x-cam,y=portal.y
  glow(x,y,50,'#bf4bffae');dot(x,y,17,27,'#42157e',2,'#ffdafa')
  for(let i=0;i<7;i++)dot(x+Math.cos(4*t+i*.89)*15,y+sin(4*t+i*.89)*25,2,2,T)
  txt('?',x,y+6,17,W,'center');txt('F 穿越',x,y-33,10,W,'center',900,3)
 }
}
function extrasStep(dt){
 if(!started)return
 for(let a of coins)if(!a.taken&&Math.hypot(a.x-p.x,a.y-(p.y-17))<(wallet().owned.includes('magnet')?84:29)){
  a.taken=true;earn(1);score+=15;sound(1160);sparks(a.x,a.y,Y,4)
 }
 localStep(dt)
 if(L===12){
  p.mired=p.land&&p.y===294&&mud.some(x=>abs(x-p.x)<47)
  if(p.mired){p.stuck=(p.stuck||0)+dt;if(p.stuck>1.1){hurt(13);p.stuck=0}}
  else p.stuck=0
 }
 if(L===9&&p.x>1580&&!p.ski){p.ski=true;notify('登顶！开始滑雪  ·  E 切换雪橇',2.8)}
 if(L===18&&p.deck?.raft&&abs(p.x-p.deck.x-p.deck.w*.5)<14&&p.land&&(keys.KeyW||keys.ArrowUp)){p.vy=-490;p.land=false;sound(660)}
}
function trackBullet(q,dt){
 let list=[...foes,...(arena&&boss.hp>0?[boss]:[])].filter(b=>b.hp>0&&(b.x-q.x)*q.u>0&&b.x>cam-5&&b.x<cam+650)
 let b=list.sort((a,b)=>Math.hypot(a.x-q.x,aimY(a)-q.y)-Math.hypot(b.x-q.x,aimY(b)-q.y))[0]
 if(!b)return
 let angle=Math.atan2(aimY(b)-q.y,b.x-q.x)
 q.u+=((scroll+510*Math.cos(angle))-q.u)*dt*14;q.v+=(510*Math.sin(angle)-q.v)*dt*14
}
