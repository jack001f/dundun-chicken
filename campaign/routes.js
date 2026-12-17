// Each letter is one authored section of track. Third star is earned by the local challenge.
const routes=[
 // name, environment, palette, route, boss chassis, boss name, attack deck, challenge, mechanic
 ['晨曦货港','dock',0,'aJsvlphxT','crab','铁钳船长','fan wave','击破 6 个目标','射开金箱按 E 上车，跳起射击红锁'],
 ['翠竹溪谷','river',3,'ohmoxhmv','eel','涟漪电鳗','ring beam','收集 3 枚星章','沿漂筏收金币，注意浮筏的升降'],
 ['云岭铁路','rail',1,'axvhspoxv','engine','冻土号','charge fan','击破 7 个目标','从车厢边缘起跳，越过高压线'],
 ['环城高速','road',0,'Cuzrgzuzr','ram','铆钉车王','rush wave','用时 ≤ 20 秒','击破金箱按 E 上车，沿车道追赶'],
 ['白塔海湾','sea',1,'yzgurymzu','kraken','深海八爪','mine fan','收集 4 枚星章','绕开浮雷，靠近救生圈救起船员'],
 ['热气球节','air',5,'ybguygbuz','hawk','云翅猎手','dive ring','击破 8 个目标','穿越青环，K 翻滚躲开障碍'],
 ['旧楼地下室','dock',4,'Jhlvxslhp','tower','脉冲灯塔','beam rain','收集 4 枚星章','碰亮灯泡，吸取附近金币'],
 ['熔岩矿井','rail',2,'xavpxhsvpx','drill','钻山兽','rain charge','用时 ≤ 39 秒','躲开落点，火山灰落下前及时移动'],
 ['雪峰速降','river',1,'mvhomvmpoh','turtle','甲壳浮岛','shield wave','收集 4 枚星章','按 K 攀上冰阶，过峰按 E 换雪橇或滑雪'],
 ['立体车库','road',4,'JugzbrzguC','orb','霓虹光轮','beam rush','击破 4 个目标','穿光环，进入 P 车位按 A 减速回血'],
 ['远洋船坞','sea',0,'rrmyzyrmyg','carrier','赤帆母舰','spawn ring','用时 ≤ 36 秒','拦截船队，优先击破双艇编队'],
 ['风车草甸','dock',3,'vTwshpwvh','crab','藤甲蟹将','shield mine fan','击破 12 个目标','跳过冒泡的沼泽，陷入后按 K 脱身'],
 ['极光天幕','air',1,'bguzbgybmg','eel','风暴游龙','beam dive rain','收集 5 枚星章','抵消上升气流，穿过青色航标'],
 ['钟楼齿轨','rail',4,'vhslxhvlsxv','engine','夜行快线','spawn beam charge','击破 10 个目标','避开红色摆锤，再击破锁芯'],
 ['荒原断桥','road',3,'Crzgdurdgzr','ram','山谷暴徒','mine rush rain','收集 5 枚星章','变道或按 K 飞越断桥'],
 ['深渊旋涡','sea',4,'mgmyuzmgyrm','kraken','漩涡领主','ring mine beam','击破 10 艘敌艇','逆着漩涡转向，营救船员'],
 ['赤岩峡谷','air',0,'yubrrgyruyg','hawk','赤霞隼','spawn dive fan','用时 ≤ 35 秒','拦截俯冲编队，接住青色气流加速'],
 ['巨菇湿地','river',3,'omhlovmplho','tower','水闸之眼','rain pulse beam','收集 4 枚星章','菇帽中心按 W 弹跳，越过断口'],
 ['铸钢工厂','dock',2,'Tsphwlvswhp','drill','熔锤巨像','charge wave rain','击破 15 个目标','守住两处据点，利用空隙射击锁芯'],
 ['冰川北港','sea',1,'ryugmrzrumyg','turtle','寒冰巨龟','shield spawn ring','收集 6 枚星章','拦住紫色追兵，保护救援艇'],
 ['磁悬实验室','rail',5,'xpvsmvxhpvxs','orb','磁轨球','pulse beam wave','用时 ≤ 45 秒','跳起避开周期放电的磁场'],
 ['天空浮岛','air',2,'ggbyzgmrgbyu','carrier','浮空堡垒','spawn rain dive','击破 12 个目标','在上升气流中按 S 压低高度穿门'],
 ['失落神庙','river',0,'vmophmvhmpov','crab','潮汐钳王','wave mine pulse charge','收集 6 枚星章','踏上石台后尽快离开，它会下沉'],
 ['霓虹雨街','road',5,'JzgurbzgTurg','eel','雷暴飞蛇','pulse dive beam ring','用时 ≤ 35 秒','冲刺穿过横向电弧，追上车队'],
 ['积木王国','rail',0,'vpxwshpxvwhsv','engine','荒原末班车','charge spawn rain pulse','击破 16 个目标','跳起顶问号积木，挡住两波增援'],
 ['沙海金字塔','road',2,'CddzrugzJdrgu','ram','沙暴先锋','rush fan mine beam','收集 7 枚星章','K 冲出流沙，连穿加速环'],
 ['珊瑚潜境','sea',3,'zmugrymgzgurm','kraken','珊瑚海妖','mine rain spawn ring','击破 13 个目标','救出潜水员，碰蓝泡补氧'],
 ['雷鸣古堡','air',4,'byugmyrgbyzug','hawk','紫电枭','dive beam rush fan','收集 6 枚星章','闪电锁定高度后立刻变向'],
 ['地下王陵','dock',4,'JhlspwlhvxTwl','tower','黑曜之眼','beam spawn pulse rain','击破 18 个目标','黄金三角能换金币，也会唤醒守卫'],
 ['紫晶洞窟','rail',2,'phvxpwxslhpvxw','drill','地脉粉碎者','rain mine charge wave','用时 ≤ 56 秒','避开落晶，穿过错层晶柱'],
 ['烟雨水乡','river',5,'hmvowhmpvlhmvo','turtle','玄甲岛主','shield rain spawn wave','收集 7 枚星章','触碰福灯固定浮桥，守住水闸'],
 ['星火赛车场','road',4,'CzurgdJgruzgdT','orb','奇点引擎','pulse rush mine dive','用时 ≤ 33 秒','按 K 穿过加速带，重置冲刺'],
 ['星环太空站','air',5,'ygbrzuygbmrgybr','carrier','天穹旗舰','spawn beam ring dive rain pulse','击破 16 个目标','驾驶飞行器穿环，按 K 摆脱黑洞引力']
].map(([name,env,color,map,body,boss,deck,task,hint])=>({name,env,color,map,body,boss,deck:deck.split(' '),task,hint}))
const labels={air:'空战',sea:'海战',rail:'铁路',dock:'突围',river:'渡河',road:'公路'}
const vehicles={J:'越野车',C:'汽车',T:'坦克'}
const lanes=[176,232,288], clamp=(v,l,h)=>Math.max(l,Math.min(h,v))
let stage,env,auto,ground,pace,boxes,hazards,items,locks,beams,rings,score,kills,stars,warning,arena,boss,scroll,record,toast,countdown,escort,started,summary
let medals={}
let mission=null
function objective(){
 const race={4:15,15:18,24:21,26:21,32:23}[L]
 if(race)return {name:'追上车队',type:'race',goal:race}
 if([5,16,27].includes(L))return {name:'营救船员',type:'save',goal:L===5?2:3}
 if([6,10,13,22,28,33].includes(L))return {name:'穿越光环',type:'ring',goal:L<12?2:3}
 if([11,17].includes(L))return {name:'击退编队',type:'kill',goal:L===11?5:6}
 if(L===20)return {name:'守护救援艇',type:'escort',goal:4}
 return null
}
function progress(){
 if(!mission)return 0
 switch(mission.type){
 case 'race':return Math.max(0,Math.ceil(mission.goal-t))
 case 'kill':return kills
 case 'escort':return escort
 default:return mission.count
 }
}
try{medals=JSON.parse(localStorage.dunMedals||'{}')||{}}catch{}
function zone(){return routes[L-1].color}
function notify(s,life=1.65){toast={s,life}}
function mob(x,y,type='guard',extra={}){
 let hp={guard:46,drone:36,turret:82,chaser:33,skiff:62,racer:60}[type]+L*.85
 let b={x,y,base:y,type,fly:!['guard','turret'].includes(type),hp,max:hp,hit:0,cd:.9+seed(x)*.86,...extra}
 foes.push(b);return b
}
function groundSector(k,i,x){
 const raft=env==='river',train=env==='rail'
 const gap=raft?(k==='m'?92:72):train?53:0
 const y=raft?262-(i%3===1?23:0):train?268-(k==='v'?26:0):294
 const w=304-gap,deck={x,y,w,base:y,raft,train,wave:raft&&k==='m'?19:0,breaks:raft&&[23,31].includes(L)&&'mov'.includes(k)}
 tiles.push(deck)
 if('JTC'.includes(k))boxes.push({x:x+152,y:y-18,kind:k,hp:52})
 if('alhvp'.includes(k)){
 let a={x:x+34,y:y-80,w:138,upper:true}
 tiles.push(a)
 if(k!=='l')mob(x+135,a.y,'guard')
 if(k==='h'||k==='v'){tiles.push({x:x+179,y:y-141,w:99,upper:true});items.push({x:x+223,y:y-157,kind:'med'})}
 }
 if(k==='l'||k==='w'){
 let hold=k==='w'
 locks.push({x:x+w-15,y:y-93,hold,hp:hold?1:88,left:hold?4:0,cd:0})
 }
 if('spx'.includes(k))hazards.push({kind:k==='p'?'arc':'spike',x:x+(train?173:122),y,deck})
 if('avhosp'.includes(k))mob(x+w-35,y,k==='s'?'turret':'guard',{deck})
 if(train&&i%4===2)items.push({x:x+91,y:y-30,kind:'med'})
 if('vmxo'.includes(k))mob(x+w*.6,y-94,'drone')
 if(k==='o')items.push({x:x+w*.55,y:y-42,kind:'med'})
 let rewardHeight=env==='dock'&&'spx'.includes(k)?124:('hva'.includes(k)?98:25)
 items.push({x:x+w*.42,y:y-rewardHeight,kind:'star'})
}
function movingSector(k,i,x){
 let row=(i*2+L)%3,y=lanes[row],a=env==='air',road=env==='road'
 if('JTC'.includes(k))boxes.push({x:x+150,y:214,kind:k,hp:48})
 if(road&&i===2&&mission?.type==='race')boxes.push({x:x+40,y:214,kind:'C',hp:48})
 if(k==='g'||k==='d'){
 let center=a?[114,192,263][row]:y-16
 hazards.push({x:x+150,y:center,kind:'gate',gap:a?46:38})
 if(k==='d')items.push({kind:'boost',x:x+98,y:center})
 }
 if('zmu'.includes(k)){
 for(let j=0;j<(k==='z'?2:1);j++)hazards.push({kind:road?'barrier':'mine',x:x+92+j*140,y:lanes[(row+j)%3]-16,drift:k==='m'?32:0})
 }
 if(k==='m'&&env==='sea')hazards.push({kind:'whirl',x:x+210,y:222})
 if((L===16||L===27)&&'gmz'.includes(k)){
  let buoy=hazards.find(a=>a.x===x+150&&a.kind==='gate')
  mob(x+259,buoy?buoy.y+16:lanes[(row+1)%3],'skiff',{patrol:true})
 }
 if('byur'.includes(k)){
 let b=mob(x+180,a?y-35:y,road?'racer':a?'drone':'skiff')
 if(k==='r'||k==='b')mob(x+265,lanes[(row+1)%3],k==='b'?'chaser':b.type)
 }
 if(i%3===2)items.push({kind:'med',x:x+235,y:a?105:158})
 if(['ring','save'].includes(mission?.type)&&i%2===0){
  let pos=k==='g'?hazards.at(-1).y:((i/2+L)%2===0?157:263)
  items.push({kind:mission.type,x:x+106,y:pos})
 }
 items.push({x:x+172,y:'gd'.includes(k)?hazards.at(-1).y:lanes[(row+2)%3]-16,kind:'star'})
}
function start(l){
 L=l;stage=routes[l-1];env=stage.env;auto=['road','sea','air'].includes(env);ground=!auto
 mode='play';keys={};ride=null;started=false;summary='';toast=null
 mission=objective();if(mission)mission.count=0
 cam=gun=shake=t=score=kills=stars=scroll=0;arena=false;warning=3.3;countdown=0;escort=4
 tiles=[];foes=[];bul=[];fx=[];boxes=[];items=[];locks=[];hazards=[];beams=[];rings=[]
 pace=env==='road'?160:env==='air'?132:118
 p={x:74,y:auto?232:env==='rail'?268:env==='river'?262:294,d:1,hp:100,flash:0,cd:0,bombCd:0,vy:0,vx:0,land:true,inv:0,n:5,dash:0,cool:0,reserve:null,grace:.1,buffer:0,safe:60}
 end=stage.map.length*304+320+640
 if(ground)tiles.push({x:0,y:p.y,base:p.y,w:320-(env==='river'?68:env==='rail'?48:0),train:env==='rail',raft:env==='river'})
 for(let i=0;i<stage.map.length;i++)(auto?movingSector:groundSector)(stage.map[i],i,320+304*i)
 if(ground)tiles.push({x:end-640,y:294,base:294,w:640,train:env==='rail',raft:env==='river',final:true})
 boss=makeBoss();prepareExtras()
}
function challenge(){
 let n=+stage.task.match(/\d+/)[0]
 if(stage.task.includes('用时'))return [Math.ceil(t),n,t<=n]
 let v=stage.task.includes('击破')?kills:stars
 return [v,n,v>=n]
}
function win(){
 mode='win'
 let m=1+(p.hp>=60?1:0)+(challenge()[2]?1:0)
 score+=500+m*300+Math.max(0,600-floor(t)*8)
 summary='★'.repeat(m)+'☆'.repeat(3-m)
 if(practice){sound(990);return}
 medals[L]={score:Math.max(medals[L]?.score||0,score),stars:Math.max(medals[L]?.stars||0,m)}
 best=Math.max(best,Math.min(33,L+1))
 try{localStorage.wing33=best;localStorage.dunMedals=JSON.stringify(medals)}catch{}
 sound(990)
}
