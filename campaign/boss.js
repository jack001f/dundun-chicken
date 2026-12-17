const bossColors=['#ff633e','#25cfb2','#49b4ff','#ffd04d','#d584ff','#fe4582','#76ebef','#ff9244','#99de55','#b097ff','#f94653',
'#81c973','#b093fc','#a991fc','#ff4056','#25d9ec','#ffbc2a','#4185ed','#ff4368','#71ddff','#46ecc0','#ae88ff',
'#118afc','#ffe35a','#ea7337','#ed6e36','#f56e81','#a167ff','#51d3bf','#ffb533','#a38fe7','#ec51c7','#f94653']
const skillText={fan:'扇形弹幕',wave:'地表冲击',ring:'环形散射',beam:'轨道光束',charge:'机甲冲撞',rush:'锁线冲锋',mine:'追踪雷',dive:'俯冲',rain:'落点轰击',shield:'护盾反击',spawn:'增援',pulse:'十字电网'}
function makeBoss(){
 let hp=650+L*31+(L===33?450:0)
 return {boss:true,body:stage.body,hp,max:hp,x:end-103,y:ground?264:213,cd:1.45,age:0,index:0,hit:0,shield:0,attack:'',timer:0,phase:1,ink:bossColors[L-1],target:0}
}
function warn(axis,at,delay=.92,duration=.32){beams.push({axis,at,delay,duration})}
function startFight(){
 arena=true;cam=end-640;bul=[];beams=[];foes=[];warning=0
 notify(stage.boss+'  ·  迎战',1.3);sound(245)
}
function volley(x,y,angle,n,gap,speed,flags={}){
 for(let i=0;i<n;i++){let a=angle+(i-(n-1)/2)*gap
 bullet(x,y,Math.cos(a)*speed,Math.sin(a)*speed,1,R,{bad:true,...flags})}
}
function cast(b,k){
 let rage=b.phase===2,sp=143+L*1.85,A=Math.atan2(p.y-17-b.y,p.x-b.x)
 b.attack=k;b.cd=(rage?1.43:1.94)-L*.01
 switch(k){
 case 'fan':volley(b.x,b.y,A,rage?7:5,.215,sp);break
 case 'wave':
  for(let i=0;i<(rage?3:2);i++)bullet(b.x+i*49,auto?b.y:281,-186,0,1,R,{bad:true,wave:true})
  break
 case 'ring':
  for(let i=0;i<(rage?2:1);i++)volley(b.x,b.y,A+.22*i,16,Math.PI/8,sp-i*52)
  break
 case 'beam':warn('y',p.y-17,.84,.32);if(rage)warn('y',p.y-85,1.36,.27);break
 case 'pulse':warn('x',p.x,.95);warn('y',p.y-18,1.25);break
 case 'rain':for(let i=-1;i<=1;i++)warn('x',p.x+98*i,.96+i*.16,.28);break
 case 'shield':b.shield=1.18;volley(b.x,b.y,A,3,.33,sp);break
 case 'spawn':for(let i=0;i<(rage?3:2);i++)mob(b.x-10,125+i*55,'chaser',{cd:2});break
 case 'mine':for(let i of [-1,1])bullet(b.x,b.y,-85,i*88,1,R,{bad:true,homing:true,life:4.2});break
 default:b.timer=1.64;b.home=b.x;b.target=p.x;b.base=b.y;b.dest=auto?p.y-17:268;b.cd=2.1
 }
 sound(94)
}
function bossStep(dt){
 let b=boss
 if(b.hp<=0)return
 b.age+=dt;b.cd-=dt;b.shield-=dt;b.hit-=dt
 if(b.phase===1&&b.hp<b.max*.5){b.phase=2;notify('狂暴阶段  ·  弹幕加速');b.cd=Math.min(b.cd,.66)}
 let speed=b.phase===2?1.54:1,alt=b.age*speed,fly=['eel','hawk','tower','orb','carrier'].includes(b.body)
 if(b.timer>0){
  b.timer-=dt
  let u=clamp((1.1-b.timer)/1.1,0,1),q=sin(u*Math.PI)
  b.x=b.home+(Math.max(cam+55,b.target-30)-b.home)*q
  b.y=b.base+(b.dest-b.base)*q-(b.attack==='dive'?60*sin(u*2*Math.PI):0)
 }else{
  b.x=end-114+sin(alt*1.8)*44
  b.y=ground?(fly?237+sin(alt*1.7)*36:262-('crab'===b.body?Math.max(0,sin(alt*2.1))*73:0)):env==='road'?211+sin(alt*1.15)*54:env==='sea'?209+sin(alt*1.6)*56:181+sin(alt*1.47)*81
  if(b.cd<=0)cast(b,stage.deck[b.index++%stage.deck.length])
 }
 if(abs(p.x-b.x)<44&&abs(p.y-17-b.y)<38)hurt(21)
}
function bossArt(){
 let b=boss,x=b.x-cam,y=b.y,f=b.hit>0?W:b.ink,accent=['#fff4bc',T,'#ff8ab9'][floor((L-1)/11)],beat=sin(t*6)
 if(b.timer>1.1){line(x,y,b.target-cam,b.dest,'#ff414caa',4);txt('!',b.target-cam,b.dest-28,17,Y,'center',900,2)}
 place(x,y,1,p.x>b.x?-1:1)
 let hull=ramp(-28,57,f,steel,navy)
 const plate=(X,Y,w,h)=>box(X,Y,w,h,5,hull,1.8)
 function fin(i){place(0,0,1,i);path('M8 -6 L58 -38 L49 -12 L62 -14 L34 16 L11 14Z',hull,2);line(24,0,46,-19,f,3);back()}
 switch(b.body){
 case 'crab':
  for(let i of [-1,1]){place(0,0,1,i)
  for(let j=0;j<3;j++)path('M14 9 L'+(24+j*8)+' 14 L'+(30+j*9)+' 28',null,4.6,I)
  place(43,beat*4,1,1,beat*.13);path('M-12 0 Q-9 -24 14 -22 L4 -5 L19 -10 Q19 18 0 13Z',hull,2);back();back()}
  plate(-29,-22,58,42);break
 case 'eel':
  for(let i=6;i>=1;i--){let u=sin(t*4+i*.71)*18;dot(i*12,u,16-i,16-i,hull,1.6);dot(i*12,u,6-i*.4,6-i*.4,f)}
  path('M-12 -8 L-4 -34 L19 -15 L33 -23 L26 9 L-6 24 L-34 11 L-20 5 L-34 -5Z',hull,2);break
 case 'engine':
  plate(-35,-16,82,34);plate(11,-37,32,29);box(18,-32,16,11,2,ice,1)
  box(-22,-34,12,20,1,steel,2);box(-25,-36,18,6,1,f,2)
  for(let i=-1;i<3;i++)wheel(i*19-4,20,-t*6,1.15)
  path('M-32 7 L-51 26 H-23 V7Z',f,2);break
 case 'ram':
  path('M-49 14 L-46 -7 L-22 -12 L-6 -32 H29 L44 0 L49 16Z',hull,2)
  path('M-15 -13 L-3 -27 H17 V-13Z',ice,1.5)
  for(let i of [-1,1])wheel(27*i,13,-t*6,1.76)
  path('M-36 4 Q-57 5 -58 -29 L-48 -13 L-34 -10Z',accent,1.6);break
 case 'kraken':
  for(let i=-4;i<=4;i++){let a=i*11+sin(i+t*5)*7
   path('M0 -6 Q'+i*7+' 35 '+a+' '+(27-abs(i)*4+sin(i+t*4)*6),null,8,I)
   path('M0 -6 Q'+i*7+' 35 '+a+' '+(27-abs(i)*4+sin(i+t*4)*6),null,4,f)}
  dot(0,-9,31,29,hull,2);break
 case 'hawk':
  fin(-1);fin(1);path('M-28 0 L-6 -30 L12 -12 L25 16 L0 25Z',hull,2)
  path('M-21 -6 L-40 9 L-14 7Z',Y,1.6);break
 case 'tower':
  plate(-17,-40,34,70)
  for(let i of [-1,1]){plate(i*32-9,-21+beat*6*i,18,40);line(i*32,-12+beat*6*i,i*32,9+beat*6*i,f,4)}
  dot(0,0,27,27,hull,2);break
 case 'drill':
  plate(-21,-26,56,51)
  path('M-16 -19 L-65 3 L-16 18Z',ramp(-19,37,ice,W,steel),2)
  for(let i=0;i<4;i++)line(-22-i*8,-15+i*4,-29-i*8,13-i*3,I,2)
  for(let i=0;i<3;i++)wheel(i*17-7,21,-t*4,1);break
 case 'turtle':
  dot(5,0,42,27,hull,2);dot(-35,7,15,13,f,2)
  for(let i=-1;i<=1;i++){place(i*21,-17+abs(i)*6);path('M0 -12 L11 -6 V7 L0 12 L-11 6 V-6Z',f,1.6);back()}
  for(let i of [-1,1])dot(24*i,22,11,6,steel,1.5);break
 case 'orb':
  dot(0,0,27,27,hull,2);place(0,0,1,1,t*2)
  for(let i=0;i<8;i++){g.rotate(Math.PI/4);path('M-11 -30 L0 -46 L10 -31Z',f,1.6)}back();break
 case 'carrier':
  path('M-62 -6 L-9 -19 H47 L65 -31 L53 10 L20 25 H-25Z',hull,2)
  for(let i of [-1,1]){plate(i*33-14,-17,27,23);line(i*33-9,-6,i*33+7,-6,f,3)}
  plate(2,-32,28,16);line(16,-33,16,-42,steel,2)
 }
 crest(f,accent,beat)
 box(-21,-9,39,18,8,I,1.2,f)
 let eye=b.phase===2?'#ff4549':accent
 path('M-17 -5 L-5 -1 L13 -5 L10 4 H-14Z',eye)
 glow(-5,0,18,eye+'85')
 if(b.shield>0)dot(0,0,60,46,'#38fff345',2,T)
 back()
}
// Individually drawn headgear, armor and propulsion for the later encounters.
function crest(f,a,beat){
 const mirror=fn=>{for(let side of [-1,1]){place(0,0,1,side);fn();back()}}
 const shell=s=>path(s,f,1.6)
 const lamp=(x,y,r=5)=>{dot(x,y,r,r,navy,1.1);dot(x,y,r*.57,r*.57,a)}
 switch(L){
 case 12:
  mirror(()=>{shell('M6 -12 Q8 -40 42 -39 Q19 -32 26 -10Z');line(16,-16,26,-31,T,1.5)})
  dot(0,-22,12,12,navy,1.4);path('M0 -30 L7 -23 L0 -14 L-7 -23Z',a);break
 case 13:
  path('M-27 -10 L-35 -27 L-14 -19 L-5 -44 L9 -18 L42 -37 L22 -8Z',f,2)
  path('M-10 -12 L9 -29 L3 -17 L15 -21 L6 -12Z',T);break
 case 14:
  box(-38,-26,31,11,3,navy,1.5);lamp(-34,-21);lamp(-23,-21)
  path('M-40 13 L-55 1 L-33 6 L-48 -12 L-17 9Z',T,2);break
 case 15:
  shell('M17 -26 L39 -48 L55 -47 L39 -29 L60 -27 L32 -14Z')
  for(let i of [-1,1])wheel(i*27,13,-t*5,2.14)
  lamp(-32,-15);break
 case 16:
  mirror(()=>{path('M10 -18 Q34 -37 52 -12 Q40 -22 42 4 Q40 13 29 10 L19 0Z',f,2)})
  place(0,-26,1,1,t*2);for(let i=0;i<3;i++){g.rotate(2.094);path('M-5 0 Q-15 -16 4 -19 L0 -8 L4 -1Z',navy,1,T)}back();break
 case 17:
  mirror(()=>{shell('M6 -9 L38 -45 L35 -16 L47 -21 L26 4 L8 8Z');line(18,-8,31,-26,orange,2)})
  shell('M-10 -15 L0 -40 L12 -13Z');break
 case 18:
  mirror(()=>{box(23,-38,13,65,4,navy,1.6);box(26,-31,7,43,2,a);lamp(29,-37)})
  dot(0,-24,15,15,f,2);lamp(0,-24,10);break
 case 19:
  for(let j=0;j<3;j++){box(3+j*12,-37-j*3,10,26,2,navy,1.5);line(6+j*12,-32-j*3,10+j*12,-32-j*3,orange,3)}
  shell('M-58 -6 L-37 -29 L-4 -21 L-18 -9Z');break
 case 20:
  for(let j=-1;j<=1;j++)path('M'+(j*17-10)+' -15 l10 '+(-20+(Math.abs(j)-1)*12)+' l10 '+(20-(Math.abs(j)-1)*12)+'Z',ice,1.6)
  shell('M-30 -10 L-13 -20 L23 -18 L39 -10Z');break
 case 21:
  place(0,0,1,1,-.48);dot(0,0,57,15,null,3,navy);dot(0,0,57,15,null,1.3,T)
  lamp(57*Math.cos(t*4),15*sin(t*4),6);back();break
 case 22:
  mirror(()=>{shell('M7 -13 L49 -42 L62 -41 L52 -26 L66 -21 L43 -6Z')
  box(30,-12,32,18,5,navy,1.7);lamp(46,-3);lamp(55,-3,3)})
  lamp(0,-22,8);break
 case 23:
  mirror(()=>{path('M15 -10 Q48 -19 33 -48 Q58 -32 41 -15 Q26 0 20 0Z',T,2);lamp(43,7)})
  shell('M-23 -14 L0 -40 L23 -14Z');break
 case 24:
  path('M-34 -8 L4 -46 L0 -27 L44 -41 L21 -13 L42 -9 L10 4Z',Y,1.8)
  path('M-12 -13 L13 -29 L5 -15 L17 -19 L8 -11Z',navy);break
 case 25:
  box(-27,-35,54,18,4,navy,2)
  for(let j=-1;j<=1;j++)lamp(j*16,-26,6)
  for(let j=0;j<5;j++)line(-46+j*6,12,-56+j*7,24,orange,2.8);break
 case 26:
  mirror(()=>{shell('M15 -11 L25 -34 L58 -37 L39 -20 L48 -6Z');wheel(27,13,t*5,2);lamp(30,-21)})
  path('M-12 -18 L1 -42 L13 -18Z',Y,2);break
 case 27:
  mirror(()=>{path('M9 -19 Q31 -24 24 -51 M24 -37 L40 -46 M22 -30 L46 -31',null,6,I)
   path('M9 -19 Q31 -24 24 -51 M24 -37 L40 -46 M22 -30 L46 -31',null,3,'#ff9099')
   lamp(46,-31,4);lamp(24,-51,4)})
  break
 case 28:
  mirror(()=>{shell('M12 -7 L47 -46 L37 -26 L61 -35 L45 -9 L53 -13 L43 7Z');line(22,-7,42,-21,T,2.5)})
  lamp(1,-20,7);break
 case 29:
  mirror(()=>{place(0,beat*4);path('M14 -14 L35 -50 L51 -31 L44 13 L32 29 L29 -12Z',navy,2);line(35,-35,40,6,f,3);back()})
  lamp(0,-30,10);break
 case 30:
  place(20,-16,1,1,t*4)
  for(let j=0;j<10;j++){g.rotate(.6283);shell('M-9 -18 L0 -34 L7 -19Z')}
  dot(0,0,21,21,navy,2);lamp(0,0,13);back();break
 case 31:
  mirror(()=>{path('M7 -20 L15 -46 L23 -33 L35 -39 L31 -13Z',f,2);lamp(20,-24)})
  shell('M-16 -13 L0 -49 L16 -13Z');lamp(0,-27,6);break
 case 32:
  place(0,0,1,1,t*1.5);for(let i=0;i<3;i++){g.rotate(2.094);path('M-38 -26 Q0 -70 36 -30 L8 -38Z',a,1.4);lamp(4,-44,6)}back();break
 case 33:
  mirror(()=>{shell('M9 -10 L36 -38 L68 -51 L48 -27 L84 -20 L52 -2Z')
   box(26,-11,43,24,6,navy,2);lamp(55,1,9);lamp(36,1,5);line(32,-22,49,-35,Y,2.4)})
  path('M-17 -20 L-23 -45 L-8 -37 L0 -53 L8 -37 L23 -45 L17 -20Z',Y,1.8);lamp(0,-29,6);break
 }
}
