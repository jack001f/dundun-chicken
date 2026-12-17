(()=>{ 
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
