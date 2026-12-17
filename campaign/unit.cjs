const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const src=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
const window={addEventListener(){},document:{querySelector:()=>({getContext:()=>({setTransform(){}}),getBoundingClientRect:()=>({width:1280,height:720})})},requestAnimationFrame(){},localStorage:{},assert,console}
window.window=window
vm.runInNewContext(src+';\n('+verify.toString()+')()',window)
function verify(){
 let pass=0
 function test(name,run){run();pass++;console.log('ok',name)}
 function advance(n){for(let i=0;i<n&&mode==='play';i++){t+=.01;step(.01)}}
 test('33 routes, 33 boss combinations, 6 environments',()=>{
  assert.equal(routes.length,33)
  for(let field of ['name','map','boss'])assert.equal(new Set(routes.map(s=>s[field])).size,33)
  assert.equal(new Set(routes.map(s=>s.body+s.deck.join('/'))).size,33)
  assert.equal(new Set(routes.map(s=>s.env)).size,6)
  for(let i=1;i<=33;i++){
   start(i)
   assert(stage.deck.every(k=>skillText[k]))
   assert(stage.map.length>7&&boss.hp>0)
   let n=+stage.task.match(/\d+/)[0]
   if(stage.task.includes('击破')&&!stage.deck.includes('spawn'))assert(foes.length+locks.reduce((v,l)=>v+l.left,0)>=n,'target count '+i)
   if(stage.task.includes('收集'))assert(items.filter(a=>a.kind==='star').length>=n)
   if(['save','ring'].includes(mission?.type))assert(items.filter(a=>a.kind===mission.type).length>=mission.goal)
  }
 })
 test('K jump / R switch / G grenade and cooldown',()=>{
  start(1);action('KeyG');assert.equal(p.n,4);action('KeyG');assert.equal(p.n,4)
  action('KeyK');advance(10);assert(p.y<294)
  for(let i=1;i<=3;i++){action('KeyR');assert.equal(gun,i%3)}
 })
 test('damage, temporary protection and expired dash',()=>{
  start(1);p.dash=.1;hurt();assert.equal(p.hp,100)
  keys.KeyJ=true;advance(15);let b=mob(p.x,p.y);enemyStep(b,.01)
  assert.equal(p.hp,84);hurt();assert.equal(p.hp,84)
 })
 test('reward only after player shots, armor persists',()=>{
  for(let [n,k] of [[1,'J'],[4,'C'],[12,'T']]){
   start(n);let a=boxes[0];p.x=a.x;p.y=a.y+16;cam=a.x-180
   action('KeyE');assert(!ride&&!p.reserve)
   const fireAtBox=(bad,d)=>physics({x:a.x,y:a.y,u:0,v:0,bad,d,life:1},.01)
   fireAtBox(true,999);assert(a.hp>0)
   fireAtBox(false,18);assert(!p.reserve)
   fireAtBox(false,90);assert.equal(p.reserve,k);assert.equal(score,180)
   action('KeyE');p.inv=0;hurt();let left=ride.hp;action('KeyE');action('KeyE');assert.equal(ride.hp,left)
   p.inv=0;hurt(100);assert(!ride);action('KeyE');assert(!ride)
  }
 })
 test('rail and raft falls put player on a safe deck',()=>{
  for(let n of [2,3,9,23]){
   start(n);keys.KeyD=true;for(let i=0;i<220&&!p.wait;i++)advance(1)
   assert(p.hp<=80&&p.wait>0&&p.land);assert(p.x+70<tiles[0].w)
  }
 })
 test('wrong route, missing rescue, escort and timeout fail',()=>{
  for(let n of [5,6,11]){start(n);cam=end-640;keys.KeyD=true;advance(1);assert.equal(mode,'dead')}
  start(4);keys.KeyD=true;t=mission.goal;advance(1);assert.equal(mode,'dead')
  start(20);escort=1;let raider=mob(cam+39,235,'chaser',{pirate:true});keys.KeyD=true;advance(1);assert.equal(mode,'dead');assert.equal(kills,0)
 })
 test('practice cannot change progress, stars or score records',()=>{
  start(1);win();let before=JSON.stringify([best,medals,localStorage]);home();openMap();pick=33;enter()
  assert.equal(practice,true);win();assert.equal(JSON.stringify([best,medals,localStorage]),before)
  enter();assert.equal(mode,'map');home();assert(!practice)
 })
 test('defeated boss opens exit and persists campaign score',()=>{
  start(3);startFight();p.x=end-60;keys.KeyD=true
  boss.hp=20;advance(1);assert.equal(mode,'play');strike(boss,21);advance(140)
  assert.equal(mode,'win');assert(score>1000);assert.equal(best,4)
 })
 test('every level has reachable coins, saved once per pickup',()=>{
  for(let l=1;l<=33;l++){
   start(l);started=true
   assert(coins.length>=36&&coins.every(c=>Number.isFinite(c.x+c.y)&&c.y>50&&c.y<312),'coins '+l)
   let a=coins[2],before=cash.gold;p.x=a.x;p.y=a.y+17
   extrasStep(.01);assert(a.taken);assert.equal(cash.gold,before+1);assert.equal(score,15)
   extrasStep(.01);assert.equal(cash.gold,before+1)
   assert.equal(JSON.parse(localStorage.dunStore1).gold,cash.gold)
  }
 })
 test('shop debits only successful purchases and cycles permanent gear',()=>{
  cash.gold=0;start(1);enterStore();buy(0);assert.equal(cash.gold,0);assert.equal(gun,0)
  earn(300);buy(2);assert.equal(cash.gold,300)
  p.hp=83;buy(2);assert.equal(p.hp,100);assert.equal(cash.gold,288)
  buy(0);buy(0);assert.equal(gun,3);assert.equal(cash.gold,228)
  p.ang=0;fire();assert.equal(bul.length,2)
  buy(1);fire();assert(bul.at(-1).tracking&&p.cd>0)
  buy(3);buy(3);assert.equal(cash.gold,73);buy(7);assert.equal(p.n,8)
  assert.equal(JSON.parse(localStorage.dunStore1).owned.length,3)
  start(33);buy(6);assert(!p.reserve);assert.equal(cash.gold,63)
  for(let n=1;n<=5;n++){action('KeyR');assert.equal(gun,n%5)}
 })
 test('purchased vehicles last one sortie and practice uses a separate wallet',()=>{
  const before=JSON.stringify([cash,localStorage]);practice=true
  for(let i=4;i<=6;i++){
   start(1);assert.equal(wallet().gold,200);assert.equal(wallet().owned.length,0);assert(!ride&&!p.reserve)
   buy(i);let gold=200-goods[i][1];assert.equal(wallet().gold,gold);buy(i);assert.equal(wallet().gold,gold)
   action('KeyE');assert.equal(ride.kind,goods[i][3]);earn(10)
  }
  home();assert.equal(JSON.stringify([cash,localStorage]),before)
 })
 test('snow climb, ski / sled, mud damage and escape, mushroom spring',()=>{
  start(9);started=true;assert(tiles[5].y<tiles[1].y&&tiles[5].drop>0)
  p.x=1600;p.y=surface(tiles[5],p.x);extrasStep(.01);assert(p.ski)
  action('KeyE');assert(p.sled);action('KeyE');assert(!p.sled)
  start(12);started=true;p.x=mud[0];extrasStep(1.11);assert(p.mired&&p.hp===87)
  action('KeyK');advance(3);assert(!p.mired&&p.y<294)
  start(18);started=true;p.deck=tiles[0];p.x=p.deck.w/2;keys.KeyW=true;extrasStep(.01);assert(p.vy< -460)
 })
 test('parking, quicksand, oxygen, orbit and interactive map features',()=>{
  for(let l of [7,9,10,14,15,17,22,25,26,27,29,31,32,33]){
   start(l);let o=features[0];assert(o);p.x=o.x;p.y=o.y+17;keys.KeyA=true;p.vy=-100;p.hp=75
   if(l===15||l===32||l===33)p.dash=.3
   if(l===27)airLeft=20
   localStep(.01)
   if(l===26){assert(p.drag>0);p.dash=.3;localStep(.01)}
   if(l===10)assert(p.hp>75)
   if(l===27)assert.equal(airLeft,100)
   if(l===22)assert(p.y<o.y+17)
   else if(l!==14)assert(o.done,'feature '+l)
  }
 })
 test('seven one-use portals, timed return and all four bonus payout rules',()=>{
  const kinds=new Set()
  for(let l of [2,6,12,18,23,28,33]){
   start(l);trySecret();assert.equal(mode,'play')
   p.x=portal.x;p.y=portal.y+17;let before=JSON.stringify([p.x,p.y,t,cam,p.hp]),gold=cash.gold
   trySecret();assert.equal(mode,'bonus');kinds.add(bonus.id)
   for(let i=0;i<1550&&mode==='bonus';i++){
    let b=bonus,combat=['alien','dino'].includes(b.id)
    let target=b.objs.find(o=>o.hp&&o.x>b.x||o.k==='gold'&&(b.id==='rush'?o.x>b.x:o.y<b.y))
    keys={KeyJ:true}
    if(target&&b.id==='cave'){keys.KeyA=target.x<b.x;keys.KeyD=!keys.KeyA}
    else if(target){keys.KeyW=target.y<b.y;keys.KeyS=!keys.KeyW}
    bonusStep(.01)
   }
   assert.equal(mode,'play');assert(cash.gold>gold,'bonus coins '+l)
   assert.equal(JSON.stringify([p.x,p.y,t,cam,p.hp]),before)
   trySecret();assert.equal(mode,'play');assert(p.inv>0)
  }
  assert.equal(kinds.size,4)
 })
 test('unused purchases are refunded on crate replacement, deployed cars are not',()=>{
  for(let deployed of [false,true]){
   practice=true;start(1);buy(4)
   if(deployed)action('KeyE')
   const a=boxes[0];cam=a.x-220
   physics({x:a.x,y:a.y,life:1,d:80,u:0,v:0},.01)
   assert.equal(wallet().gold,deployed?184:200);assert.equal(p.reserve,'J')
   assert(!p.paid)
  }
  home()
 })
 console.log('passed',pass)
}
