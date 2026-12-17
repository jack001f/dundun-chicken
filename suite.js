(()=>{function choose(){
 const out=['KeyJ'],tap=[]
 const goal=x=>{if(x-p.x>6)out.push('KeyD');else if(p.x-x>6)out.push('KeyA')}
 if(p.reserve)tap.push('KeyE')
 if(arena){
  if(boss.hp<=0)return {out:['KeyD'],tap}
  if(auto&&gun===0)tap.push('KeyR')
  let dx=boss.x-p.x
  if(ground){
   let column=beams.find(a=>a.axis==='x'&&a.delay<.66&&abs(p.x-a.at)<35)
   if(column)out.push('KeyD')
   else if(p.x>end-390)out.push('KeyA')
   else if(dx*p.d<0)out.push(dx>0?'KeyD':'KeyA')
   if(p.land&&(boss.timer>.84&&boss.timer<1.17||bul.some(q=>q.bad&&abs(q.x-p.x)<70&&q.x>p.x&&abs(q.y-p.y+18)<31)||beams.some(a=>a.delay<.4)))tap.push('KeyK')
   if(p.n&&p.land&&p.d===1&&dx>130&&dx<345&&p.bombCd<=0&&boss.shield<=0&&boss.y>209)tap.push('KeyG')
  }else{
   let target=boss.y+17
   let laser=beams.find(a=>a.axis==='y'&&a.delay<.52&&abs(target-a.at-17)<47)
   if(laser)target=laser.at<183?laser.at+78:laser.at-43
   if(target<p.y-7)out.push('KeyW')
   if(target>p.y+7)out.push('KeyS')
   if((bul.some(q=>q.bad&&abs(q.x-p.x)<38&&abs(q.y-p.y+17)<28)||beams.some(a=>a.delay<.12&&abs((a.axis==='x'?p.x:p.y-17)-a.at)<24)||abs(dx)<80||foes.some(b=>abs(b.x-p.x)<37&&abs(b.y-p.y)<36))&&p.cool<=0)tap.push('KeyK')
   if(p.n&&p.bombCd<=0&&boss.shield<=0&&dx<310&&abs(boss.y-p.y+17)<52)tap.push('KeyG')
   let col=beams.find(a=>a.axis==='x'&&a.delay<.65&&abs(p.x-a.at)<43)
   goal(cam+(col?242:L===33?363:309))
  }
 }else if(ground){
  let l=locks.find(a=>a.hp>0&&a.x>p.x&&a.x-p.x<144)
  if(l){
   goal(l.x-84)
   if(!l.hold&&p.d<0){out.length=1;out.push('KeyD');if(p.land)tap.push('KeyK')}
   if(p.land&&abs(l.x-p.x-84)<10)tap.push('KeyK')
   if(l.hold&&foes.some(b=>b.wave===l&&b.x<p.x)&&p.d===1)out.push('KeyA')
   else if(p.d===-1)out.push('KeyD')
  }else{
   out.push('KeyD')
   let gap=tiles.find(a=>!a.upper&&a.x<=p.x+5&&a.x+a.w>=p.x-5)
   if((p.land||p.grace>0)&&gap&&!gap.final&&env!=='dock'&&gap.x+gap.w-p.x<(p.deck?.upper?91:30))tap.push('KeyK')
   if(p.land&&env==='dock'&&hazards.some(a=>!a.spent&&a.x-p.x>30&&a.x-p.x<84))tap.push('KeyK')
  }
 }else{
  out.push('KeyD')
  let a=hazards.find(a=>!a.spent&&a.kind!=='whirl'&&a.x-p.x> -20&&a.x-p.x<200)
  let h=boxes.find(a=>a.hp>0&&a.x>p.x&&a.x-p.x<425)
  let b=foes.find(a=>a.hp>0&&a.x>p.x&&a.x-p.x<340)
  let target=h?232:b?b.y:232
  if(a){
   if(a.kind==='gate')target=a.y+16
   else if(abs(a.y-target+16)<50)target=a.y<206?275:168
   if(a.x-p.x<60&&p.cool<=0)tap.push('KeyK')
  }
  let beam=beams.find(w=>w.axis==='y')
  if(beam)target=beam.at<185?280:105
  let required=items.find(o=>!o.used&&['save','ring'].includes(o.kind)&&o.x-p.x>=-15&&o.x-p.x<167)
  if(required&&progress()<mission.goal)target=required.y+16
  if(beams.some(w=>w.delay<.18&&abs(p.y-w.at-16)<30)&&p.cool<=0)tap.push('KeyK')
  if(target<p.y-8)out.push('KeyW');if(target>p.y+8)out.push('KeyS')
 }
 return {out,tap:[...new Set(tap)]}
}

return (()=>{ 
const check=(flag,name)=>{if(!flag)throw Error(name+' at stage '+L+' '+mode+' x='+p.x+' hp='+p.hp)}
const press=(code,down=true)=>window.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code,cancelable:true}))
const hit=c=>{press(c);press(c,false)}
const tick=()=>{t+=.01;step(.01)}
const advance=n=>{for(let i=0;i<n&&mode==='play';i++)tick()}
const result=[],vehiclesSeen=new Set()
const normalSound=sound;sound=()=>{}
try {
 hit('KeyP');hit('KeyH');check(mode==='home','home')
 for(let k=0;k<33;k++)hit('ArrowLeft')
 hit('Enter');check(L===1,'level selection')
 press('KeyD');advance(128);press('KeyD',false)
 advance(4200);check(mode==='dead','defeat');draw();hit('Enter');check(p.hp===100&&mode==='play','retry')
 press('KeyD');advance(98);hit('KeyK');advance(87);press('KeyD',false)
 check(p.land&&p.y<294,'jump to platform');draw()
 hit('KeyP');hit('KeyH');while(pick>1)hit('ArrowLeft');hit('Enter')
 hit('KeyE');check(!ride&&!p.reserve,'no initial vehicle')
 press('KeyD');advance(430);press('KeyD',false);hit('KeyE');check(p.x>boxes[0].x&&!ride&&!p.reserve&&boxes[0].hp===52,'no touch unlock')
 hit('KeyP');hit('KeyH');while(pick>1)hit('ArrowLeft');hit('Enter')
 for(let l=1;l<=33;l++){
  check(L===l&&mode==='play','progression');draw()
  let used=[],gren=0,attacks=new Set(),arrival=false
  for(let i=0;i<9000&&mode==='play';i++){
   if(i%7===0){
    const {out,tap}=choose()
    for(let k of Object.keys(keys))if(keys[k]&&!out.includes(k))press(k,false)
    for(let k of out)if(!keys[k])press(k)
    for(let k of tap){
     let prize=p.reserve,ammo=p.n
     if(k==='KeyE')check(prize&&boxes.some(b=>b.kind===prize&&b.hp<=0),'crate origin')
     hit(k)
     if(k==='KeyG')gren+=ammo-p.n
     if(k==='KeyE'){
      check(ride?.kind===prize,'deploy');used.push(prize);vehiclesSeen.add(prize);draw()
      if(l===1&&prize==='J'){let hp=ride.hp;hit(k);check(!ride,'disembark');hit(k);check(ride?.hp===hp,'redeploy keeps hp')}
     }
    }
   }
   tick()
   if(i%385===0)draw()
   if(arena&&!arrival){arrival=true;draw()}
   if(arena&&boss.attack)attacks.add(boss.attack)
  }
  check(mode==='win'&&boss.hp<=0&&(auto||p.x>end-80),'clear')
  check(+localStorage.wing33===Math.min(33,l+1)&&JSON.parse(localStorage.dunMedals)[l].score>=score&&score>0,'save & score')
  if(l===1)check(used.includes('J')&&used.includes('T'),'jeep and tank')
  const collected=coins.filter(c=>c.taken).length
  check(collected>0,'no coins collected')
  result.push({level:l,name:stage.name,env,boss:stage.boss,attacks:[...attacks],hp:p.hp,seconds:+t.toFixed(2),score,coins:collected,grenades:gren,vehicles:used,stars:summary});draw()
  hit('Enter')
 }
 check(vehiclesSeen.size===3,'all vehicle types')
 check(mode==='home'&&pick===33,'ending');draw()
 hit('ArrowLeft');hit('Enter');check(L===32,'replay')
 return result
}finally{sound=normalSound}
})()
})()