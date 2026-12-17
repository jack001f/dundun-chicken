const inView=(a,w=60)=>a.x-cam>-w&&a.x-cam<640+w
function water(top){
 let blue=env==='river'||L===5,deep=pal[zone()][5]
 r(0,top,640,331-top,blue?ramp(top,329-top,'#38bbcb','#117ca8','#124173'):ramp(top,329-top,pal[zone()][3],'#205381',deep))
 if(env==='sea'){
  let x=449-cam*.017
  for(let i=0;i<48;i++){
   let w=seed(i+89)*26+34-i*.48
   line(x-w/2+sin(i+t*3)*9,top+i*1.8,x+w/2,top+i*1.8,'#fff9c537',1.2)
  }
 }
 line(0,top,640,top,'#b9ffff',1.5)
 for(let i=0;i<85;i++){
  let x=(seed(i)*740+7400-cam*.73-t*14)%740-60,y=top+4+(322-top)*seed(i+103)
  line(x,y,x+seed(i+203)*38,y,'#ccffff58',1)
  if(i%7===0){place(x,y);path('M-8 1 Q-3 0 0 -3 Q4 1 11 1',null,1.1,'#deffffa9');back()}
 }
}
function skyline(){
 const [a,b,c,d,e,f,h]=pal[zone()],sea=env==='sea',level=sea?115:131
 for(let k=0;k<2;k++){
  let pos=cam*(.13+k*.12)
  for(let j=floor(pos/103)-1;j<floor(pos/103)+9;j++){
   let x=j*103-pos,high=16+seed(j+L+k)*30
   place(x,level,.9)
   if(k===0){
    path('M-86 1 L-51 -10 L-27 -14 L-5 -'+high+' L17 -22 L27 -25 L51 -10 L82 1Z',d)
   }else if(sea){
    if(j%3===0){
     path('M-52 0 L-33 -7 L-21 -6 L-9 -12 L22 -9 L42 -2 L55 0Z',f)
     path('M-8 -8 L-4 -38 H4 L8 -8Z',W,1,navy)
     path('M-5 -31 H5 L6 -24 H-6Z','#ff6049')
     box(-6,-43,12,7,.8,Y,1.4,navy)
     path('M-9 -43 L0 -51 L9 -43Z',R,1)
     glow(0,-39,17,'#ffec7190')
    }else{
     path('M-16 -5 H15 L8 -1 H-10Z',e)
     path('M-2 -25 L-2 -7 H-13Z',cream);path('M0 -20 V-7 H10Z',h)
    }
   }else{
    for(let n=0;n<6;n++){
     let X=n*19,H=high*seed(j+n+1)+9
     r(X,-H,18,H,f)
     for(let u=0;u<3;u++)for(let q=0;q<3;q++)if(6+q*6<H)r(X+3+u*5,-H+5+q*6,2,2,seed(j+u+q+n)>.64?h:e)
    }
   }
   back()
  }
 }
}
function terrain(){
 if(L===4||L===5)skyline()
 if((env==='sea'||env==='river')&&![9,27].includes(L))water(env==='sea'?115:254)
 if(L===27){
  rowEvery(100,.35,i=>{for(let j=0;j<3;j++){place(37,335,.85,1,j*.45-.42);path('M0 0 V-59 M0 -33 Q15 -34 16 -50 M0 -24 Q-13 -20 -13 -44',null,6,i%2?'#ef7d92':'#efb665');back()}
  for(let j=0;j<5;j++)dot(20+12*j,325-(t*18+seed(i+j)*260)%271,3,3,null,.65,'#a3f1e58a')})
 }
 if(env==='road'){
  r(0,132,640,200,L===26?ramp(132,196,'#b26239','#dfa358','#955230'):L===15?ramp(132,196,'#884026','#bc8151','#89433b'):L===32?ramp(132,196,'#26173c','#3d2364','#140e31'):ramp(132,196,'#2e3b56','#464762','#222943'))
  for(let i=0;i<14;i++){
   let x=i*59-cam%59-59
   if(L===26){
    for(let j=0;j<5;j++){
     let h=146+seed(floor(cam/59)+i+j*3)*160
     line(x+11*j,h,x+18+j*11,h-2,'#ab572b80',1.2)
     dot(x+j*9,h+6,2,1,'#ffd590')
    }
    continue
   }
   for(let y of [190,246])line(x,y,x+31,y,'#ededf1a8',1.8)
   for(let y of [130,309]){r(x,y,59,6,W);r(x,y,30,6,'#f86155')}
   box(x+6,119,5,11,1,steel,1);r(x+6,119,5,3,orange)
  }
  if(L!==26)line(0,124,640,124,navy,3)
  else rowEvery(142,.86,i=>{dot(77,132,100,7+seed(i)*7,'#c47640');dot(39,326,79,18,'#9b5428')})
  if(L===4||L===24)for(let i=0;i<3;i++){
   let x=i*368-(cam*.92)%368
   place(x,122)
   line(0,0,0,-36,navy,3);line(0,-36,48,-36,navy,2.5)
   box(4,-38,44,17,2,'#126a61',.9,W);txt('➜  '+String(L).padStart(2,'0'),26,-26,10,W,'center')
   back()
  }
  for(let i=0;i<34;i++){
   let x=(seed(i)*800-cam*1.2+16000)%800-60,y=141+seed(i+89)*160
   line(x,y,x+seed(i+21)*34,y,'#dae4ff18',.7)
  }
  if(L===24)for(let i=0;i<115;i++){
   let x=(seed(i+10)*704+30000-380*t)%704,y=(seed(i)*358+320*t)%358
   line(x,y,x-6,y+10,'#d3edff4a',.8)
  }
 }
 if(env==='air'&&L!==33){
  for(let i=0;i<17;i++){
   let x=(seed(i)*830+8300-cam*.57-t*29)%830-120,y=285+seed(i+1)*61
   place(x,y);path('M-55 22 Q-49 -5 -21 3 Q-4 -29 23 0 Q46 -9 62 19 L69 54 H-55Z','#f5ffff54');back()
  }
 }
 if(env==='rail'&&[3,14].includes(L)){
  r(0,304,640,27,I)
  for(let i=0;i<37;i++)r(i*20-(cam+t*144)%20,307,12,21,steel)
  for(let y of [310,322])r(0,y,640,3,'#a4bbd4')
 }
 if(env==='dock'&&L!==12)tile({x:0,y:294,w:end})
 if(L===12){
  r(0,294,640,35,'#7d533b');r(0,294,640,9,'#9bd542')
  for(let m of mud){let x=m-cam;dot(x,302,51,14,'#385539');dot(x,298,47,10,'#627735')
   for(let i=0;i<5;i++)dot(x-34+17*i,294+sin(t*4+i)*4,3,2,'#aecf65')
   if(x>0&&x<640)txt('沼泽',x,320,8,Y,'center',800,1)}
 }
 for(let a of tiles){
  if(!inView(a,a.w+10))continue
  if(a.upper){tile(a);continue}
  let x=a.x-cam,y=a.y,w=a.w
  if(a.final&&L===9){r(x,y,w,45,ice);r(x,y,w,6,W);continue}
  if(L===9){
   place(x,y,1,1,Math.atan((a.drop||0)/w));x=y=0
   box(x,y,w+(a.drop?24:0),259,7,'#4e85b6');box(x,y,w+(a.drop?4:0),16,6,W)
   for(let j=10;j<w-10;j+=23){place(x+j,y+9);path('M-8 0 H8 L1 26Z','#b5e4ff');back()}
   r(x+14,y-37,2,38,navy);path('M'+(x+16)+' '+(y-37)+' l21 6 l-21 7Z',R);back()
  }else if(a.train&&![3,14].includes(L)||a.raft&&[18,23,31].includes(L)){
   let f=({8:'#914331',18:'#cf557a',21:'#1c659e',23:'#897856',25:['#df5b41','#379bfa','#ffce43'][floor(x/160+cam/160)%3],30:'#985bda',31:'#794039'})[L]
   box(x,y,w,42,5,ramp(y,42,f,navy),1.6);box(x,y,w,6,3,a.sink>0?R:L===21?T:W)
   for(let j=13;j<w-10;j+=22)dot(x+j,y+17,5,4,L===25?f:navy,1,ice)
   if(L===18){dot(x+w*.5,y,26,8,'#ff7faf',1);dot(x+w*.5,y-3,9,4,W)}
  }else if(a.train){
   box(x,y,w,67,7,ramp(y,66,'#aac7db','#344979','#1b2946'),1.6)
   box(x+2,y,w-4,6,2,ice,1);r(x+2,y+9,w-4,3,orange)
   for(let j=13;j<w-39;j+=41){box(x+j,y+17,32,17,3,ramp(y+17,17,navy,'#498fad'),1.3);line(x+j+5,y+30,x+j+13,y+20,'#95e7ee',1.6)}
   for(let j of [24,w-24])wheel(x+j,y+45,t*4,1.1)
  }else if(a.raft){
   box(x,y,w,15,6,L===9?steel:'#805744',1.6)
   for(let j=2;j<w-12;j+=18){box(x+j,y,15,12,2,a.sink>0?'#ff754d':L===9?ice:'#d89552',.7);dot(x+j+8,y+6,1.2,1.2,navy)}
   for(let j of [21,w-31])box(x+j,y-1,10,18,2,'#ffc976',1.2)
   line(x+1,y,x+w-1,y,W,1.6)
  }
 }
}
function craft(x,y,kind,enemy=false){
 let roll=!enemy&&kind==='air'&&p.dash>0
 place(x,y-13,1,enemy?-1:1,kind==='sea'?.047*sin(t*6+x*.01):roll?Math.PI*2*(1-p.dash/.38):0)
 let f=enemy?'#ff5956':Y,h=ramp(-12,22,cream,f,enemy?'#a82251':'#ff7130')
 if(L===33&&kind==='air'){
  path('M-16 -10 L-44 -27 L-37 -4 L-46 16 L-12 9 L34 1Z',enemy?R:ice,1.6)
  box(-29,-6,51,13,6,enemy?R:W,1.8);line(-32,0,-51+sin(t*52)*4,0,T,4)
  if(!enemy){
   dot(-3,-15,17,17,'#6dceeeaf',2,W)
   box(-16,-8,24,13,5,W,1);box(-7,-6,9,6,1,steel);dot(-3,-3,2,2,T)
   box(-33,-6,9,13,2,steel,1);line(-28,-3,-28,4,T,2)
   path('M-28 13 L-21 4 H7 L17 9 L-15 10Z','#408bdd',1.2)
   box(12,-4,17,5,2,navy);r(24,-3,4,3,Y)
  }
 }else if(L===27&&kind==='sea'){
  path('M-23 -5 L-44 -13 V9 L-23 4Z',orange,1.3)
  dot(0,0,34,12,h,1.6);dot(0,-10,14,17,'#78dcf3',1.6)
  for(let i=-1;i<2;i++)dot(12*i,3,4,4,ice,1.1)
  for(let i=0;i<5;i++)dot(-36-i*8,-3-i*3+sin(t*4+i)*4,2,2,null,.8,ice)
 }else if(kind==='air'){
  path('M-20 -3 L-36 -19 L-24 -19 L-6 -6 L24 -4 Q41 3 19 8 H-24Z',h,1.5)
  path('M-15 -5 Q-3 -28 14 -5Z',ice,1.5)
  path('M7 0 L-13 16 L-27 16 L-12 0Z',steel,1.3)
  line(5,1,24,1,navy,1.8);dot(14,1,3.4,3.4,R,.8)
  line(-21,12,-10,12,orange,2)
  if(!enemy){path('M-25 0 L-45 -3 L-37 1 L-51 4 L-25 5Z',T);glow(-30,1,13,'#67faff99')}
 }else{
  path('M-35 -3 L36 -9 L24 8 L-26 8Z',h,1.6)
  path('M-16 -4 L-11 -17 H8 L21 -7Z',ice,1.2)
  line(-33,2,26,0,navy,2)
  line(-20,-4,-23,-20,I,1.3);path('M-23 -20 L-34 -18 L-23 -14Z',enemy?R:T)
  for(let i=-1;i<=1;i++)dot(8*i,-2,1.6,1.6,ice,.8)
  for(let j=0;j<8;j++)dot(-31-j*5,7+sin(t*7+j)*3,3-j*.27,1.3,'#edffff8c')
  for(let i=0;i<4;i++)line(-21-i*7,9+i%2*3,-40-i*8,9+i%2*3,'#c5fffd',1.3)
 }
 if(!enemy){place(-4,-13,.64);face();back()}else{box(-13,-14,21,9,2,navy,1);line(-9,-9,3,-9,R,2)}
 if(L===33&&!enemy){dot(-3,-16,15,15,'#7dffff30',1.6,W);line(2,-27,7,-22,W,2)}
 back()
}
function racer(x,y,d){
 place(x,y,1,d)
 dot(0,0,35,2,'#080b2266')
 path('M-35 -10 V-20 H-22 L-10 -29 H6 L18 -18 L33 -14 L36 -6 H-35Z',ramp(-26,21,ice,d<0?'#dc465e':'#278aed',navy),1.6)
 path('M-17 -19 L-9 -27 H5 L14 -18Z',navy,.8)
 line(-34,-13,31,-10,d<0?R:T,1.3)
 for(let i of [-1,1])wheel(i*22,-7,(cam+x)/6,.85)
 if(d>0){place(-5,-24,.62);face();back()}
 back()
}
function crate(b){
 let x=b.x-cam,y=b.y
 place(x,y)
 glow(0,0,33,'#ffd83366')
 box(-17,-17,34,34,4,ramp(-17,34,'#ffea77','#ffae23','#bf5a1b'),1.7)
 for(let i of [-1,1]){
  line(-13,i*13,13,i*13,cream,1.6)
  line(-11,11*i,11,-11*i,'#945136',2.5)
  for(let j of [-1,1])dot(13*i,13*j,1.5,1.5,navy)
 }
 dot(0,0,8,8,navy,.8,W);txt('?',0,4,12,Y,'center')
 box(-25,-36,50,14,4,navy,.65,Y);txt(vehicles[b.kind]+' 箱',0,-26,8,Y,'center')
 back()
}
function objects(){
 for(let a of boxes)if(a.hp>0&&inView(a))crate(a)
 for(let a of items)if(!a.used&&inView(a)){
  place(a.x-cam,a.y+sin(t*4)*2)
  if(a.kind==='save'||a.kind==='ring'){
   glow(0,0,42,'#20ffdc85')
   if(a.kind==='save'){
    dot(0,4,19,9,orange,1.7);place(0,1,.67);face();back()
    dot(0,7,17,5,'#ff7843',1);line(-4,7,4,7,W,4);txt('SOS',0,-22,10,W,'center',900,3)
   }else{
    dot(0,0,18,31,null,6,navy);dot(0,0,18,31,null,4,T)
    path('M-5 -7 L5 0 L-5 7',null,3,W)
   }
  }else if(a.kind==='star'){
   dot(0,0,8,8,'#ff9e16',1.3,I);dot(0,0,6.8,6.8,null,.85,'#fff49d')
   path('M0 -6 L2 -2 L6 -2 L3 1 L4 5 L0 3 L-4 5 L-3 1 L-6 -2 L-2 -2Z',W)
  }else if(a.kind==='boost'){
   dot(0,0,14,18,null,3,orange);txt('»',0,5,18,W,'center',900,1)
  }else{
   glow(0,0,20,'#45ffdeb0');box(-8,-8,16,16,4,'#0daa9a',1.1)
   line(0,-4,0,4,W,3);line(-4,0,4,0,W,3)
  }
  back()
 }
 for(let a of hazards)if(!a.spent&&inView(a,95)){
  place(a.x-cam,a.y+sin(t*3)*(a.drift||0))
  if(a.kind==='whirl'){
   g.rotate(t*2);for(let i=0;i<4;i++){g.rotate(1.57);path('M-54 0 Q-37 -54 0 -40 Q-40 -30 -32 5Z','#b4f3ffaa')}
   dot(0,0,28,28,'#1544797a')
  }else if(a.kind==='gate'){
   for(let i of [-1,1]){
    box(-6,i<0?-a.y:-0+a.gap,12,i<0?a.y-a.gap:330-a.y-a.gap,2,navy,1)
    line(0,i*a.gap,0,i<0?50-a.y:323-a.y,R,4)
    box(-13,i*a.gap-5,26,10,3,orange,1.6)
   }
   line(0,-a.gap+7,0,a.gap-7,'#53fff173',2)
  }else if(a.kind==='mine'){
   for(let i=0;i<8;i++){g.rotate(Math.PI/4);box(-2,-18,4,10,1,I)}
   dot(0,0,12,12,steel,2);dot(0,0,6,6,R,1);glow(0,0,18,'#ff422399')
  }else if(a.kind==='barrier'&&L===26){
   path('M-23 12 L-17 -6 L-4 -14 L17 -8 L23 12Z','#ae582a',1.3)
   path('M-17 -6 L-4 -14 L17 -8 L4 -2Z','#ed8837')
  }else if(a.kind==='barrier'){
   box(-22,-12,44,24,3,orange,1.6)
   for(let i=0;i<4;i++)line(-18+i*10,9,-12+i*10,-9,navy,4)
  }else if(a.kind==='arc'){
   box(-14,-7,28,7,1,steel,1.5)
   if(sin(t*3)>=-.4)path('M-9 -7 L-4 -22 L-9 -20 L-1 -44 L1 -28 L9 -33 L5 -13 L9 -7',null,3,'#9afaff')
  }else{
   box(-17,-7,34,7,2,navy,1.3);for(let i=-1;i<=1;i++){place(i*10,-6);path('M-5 0 L0 -21 L5 0Z',R,1.3);back()}
  }
  back()
 }
 for(let l of locks)if(l.hp>0&&inView(l)){
  place(l.x-cam,l.y);box(-4,-78,8,170,3,'#ff536067');line(0,-78,0,90,R,1.8)
  dot(0,0,18,18,navy,1.4,R);dot(0,0,13,13,'#ca284d',1.2,W)
  txt(l.hold?'守':'锁',0,4,12,W,'center')
  txt(l.hold?'消灭增援':'跳起射击',-2,-26,9,W,'center',800,2.5);back()
 }
 for(let a of beams){
  let b=a.axis==='x',q=a.at-(b?cam:0),f=a.delay>0?'#ff344650':'#ff2344'
  if(b){r(q-11,50,22,279,f);line(q,50,q,329,a.delay>0?R:W,a.delay>0?1:6)}
  else{r(0,q-11,640,22,f);line(0,q,640,q,a.delay>0?R:W,a.delay>0?1:6)}
  if(a.delay>0)txt('!',b?q:52,b?88:q+5,20,W,'center',900,3)
 }
}
function actionArt(){
 terrain();objects();coinField()
 if(ground&&arena){let x=end-cam-55;box(x,176,4,118,1,steel,1);box(x-22,176,48,17,3,boss.hp>0?R:T,1);txt('EXIT ›',x+2,188,10,I,'center')}
 for(let b of foes)if(inView(b)){
  if(b.type==='racer')racer(b.x-cam,b.y,-1)
  else if(b.type==='skiff')craft(b.x-cam,b.y,'sea',true)
  else if(b.type==='drone'&&env==='air')craft(b.x-cam,b.y,'air',true)
  else{
   if(b.type==='chaser')glow(b.x-cam,b.y-15,30,'#e143ffdd')
   robot(b)
   if(b.type==='turret')box(b.x-cam-16,b.y-7,32,7,2,steel,1.5)
  }
 }
 if(arena&&boss.hp>0)bossArt()
 if(L===20&&!arena){craft(33,230,'sea');txt('救援 '+escort,33,253,9,W,'center',800,2)}
 let x=p.x-cam
 if(L===9&&p.ski){
  place(x,p.y,1,p.d,.06)
  if(p.sled){box(-23,-6,43,7,2,R,1);path('M-25 2 H19 Q29 2 29 -6',null,3,orange)}
  else{path('M-24 0 H20 Q28 0 30 -6',null,3,navy);line(-24,2,20,2,T,1);line(-20,0,-9,-26,steel,2)}
  back()
 }
 if(p.inv>0)g.globalAlpha=.71+.22*sin(t*33)
 if(p.dash>0){dot(x,p.y-17,42,24,'#53fff13f',1.7,T);line(x-20,p.y-10,x-70,p.y-10,T,1.3)}
 if(ride){ride.x=p.x;ride.y=p.y;if(ride.kind==='C')racer(x,p.y,p.d);else car(ride)}
 else if(env==='air'||env==='sea')craft(x,p.y,env)
 else {if(p.land)dot(x,p.y,16,2,'#12143460');hero(x,p.y+(p.mired?10:0),1.77,p.d,p.ang,(auto||p.run)&&p.land&&!p.ski)}
 if(p.mired)txt('K 跳出！',x,p.y-49,11,Y,'center',800,3)
 g.globalAlpha=1
 for(let a of bul){let x=a.x-cam
  if(a.bad||a.bomb){
   if(a.wave)box(x-5,a.y-13,10,26,4,R,1)
   dot(x,a.y,a.homing?8:5,a.homing?8:5,a.f,1.1,I);dot(x,a.y,2.4,2.4,a.bomb?navy:W);glow(x,a.y,10,a.bomb?'#ffe56877':'#ff534577')
  }else{line(x,a.y,x-a.u*.023,a.y-a.v*.023,a.f,3.5);line(x,a.y,x-a.u*.017,a.y-a.v*.017,W,1.4)}
 }
 for(let a of fx)dot(a.x-cam,a.y,1.6,1.6,a.f)
 for(let a of rings){g.globalAlpha=a.life/.28;dot(a.x-cam,a.y,a.size*(1-a.life/.28),a.size*(1-a.life/.28),null,a.life*12,a.f)}
 g.globalAlpha=1
}
