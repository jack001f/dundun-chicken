function choose(){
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
