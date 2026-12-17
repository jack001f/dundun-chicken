function help(){
 r(0,329,640,31,'#0e172c')
 let x=15,drive=mode!=='home'&&auto
 let entries=[['A D',drive&&!arena?'调速':'移动'],[drive?'W S':'W',drive?env==='air'?'升降':env==='road'?'变道':'转向':'瞄准'],['J','射击'],['K',drive?'冲刺':'跳跃'],['R','换枪'],['G',drive?'爆破':'手雷'],['E',p.ski?'雪橇':'载具'],['P','暂停']]
 for(let [k,s] of entries){
  let w=k.length>1?26:16;box(x,337,w,15,3,'#273956',.6,'#657c9b');txt(k,x+w/2,348,10,k==='J'||k==='K'?Y:W,'center')
  txt(s,x+w+5,348,9.5,'#d1daef');x+=w+58
 }
}
function hud(){
 box(9,8,184,40,7,'#101b35ed',.65,'#ffffff63')
 place(29,39,.96);face();back()
 box(52,16,108,6,3,'#493650');box(52,16,108*Math.max(0,p.hp)/100,6,3,'#ff5360')
 txt(Math.max(0,p.hp),183,23,10,W,'right')
 txt(ride?vehicles[ride.kind]+' '+ride.hp:weaponNames[gun],52,39,9.5,T)
 txt('G × '+p.n,181,39,9.5,W,'right')
 box(472,8,159,40,7,'#101b35ed',.65,'#ffffff63')
 txt(String(L).padStart(2,'0')+'  '+stage.name,481,24,10.5,Y)
 txt(score,621,24,10,W,'right')
 box(482,34,138,3,1.5,steel);box(482,34,138*Math.min(1,(cam+1)/(end-640)),3,1.5,T)
 if(arena&&boss.hp>0){
  box(203,8,258,40,7,'#18182fed',.7,'#ff7996')
  txt(stage.boss,214,25,11,Y)
  txt(boss.shield>0?'护盾开启':boss.attack?skillText[boss.attack]:'首领战',450,24,9.5,W,'right')
  box(214,33,236,5,2.5,steel);box(214,33,236*boss.hp/boss.max,5,2.5,boss.shield>0?T:R)
 }else{
  let [n,v,ok]=challenge()
  box(219,11,222,26,7,'#101b35dc',.5,'#ffffff63')
  if(mission&&!arena){
   let timed=mission.type==='race',cnt=progress(),done=!timed&&mission.type!=='escort'&&cnt>=mission.goal
   txt(mission.name,233,28,10,T)
   txt(timed?'剩余 '+cnt+' 秒':done?'已达成  × '+cnt:cnt+' / '+mission.goal,426,28,10,done?T:Y,'right')
  }else{
   txt('★  '+stage.task,233,28,10,ok?T:W)
   txt(stage.task.includes('用时')?n+' s':ok?'已达成  × '+n:n+' / '+v,426,28,10,Y,'right')
  }
 }
 if(p.reserve||ride){box(10,53,131,18,4,navy);txt(p.reserve?'E  部署 '+vehicles[p.reserve]:'E  收回 '+vehicles[ride.kind],20,66,9,Y)}
 if(auto){box(491,53,139,17,4,navy);txt('K  冲刺',498,65,9,W);box(540,59,80,5,2,steel);box(540,59,80*clamp(1-p.cool/1.6,0,1),5,2,T)}
 if(toast?.life>0){txt(toast.s,320,69,11,Y,'center',800,2.5)}
 else if(!started||t<2.6){box(180,53,280,23,5,'#101b35d9');txt(stage.hint,320,68,10,W,'center')}
 if(!started){
  let goal=mission?(mission.type==='race'?mission.goal+' 秒内追上车队':mission.type==='escort'?mission.name:mission.name+' × '+mission.goal):'击败首领后抵达出口'
  box(196,120,248,73,9,'#0e1b35ee',.8,ice);txt((practice?'练习  ·  ':'')+routeLabel(L)+'   /   '+stage.name,320,148,17,W,'center');txt('按 D 出发   ·   '+goal,320,176,11,Y,'center')
 }
}
function overlay(){
 r(0,0,640,360,'#080d23b3');box(158,85,324,179,12,'#111f39',.8,'#95b5de')
 let win=mode==='win'
 txt(win?practice?'练习完成':L===33?'全线通关':'任务完成':mode==='dead'?'行动失败':'暂停',320,127,26,Y,'center')
 txt(mode==='pause'?stage.hint:summary,320,155,12,W,'center')
 txt('得分 '+score+'    /    '+floor(t)+' 秒    /    击破 '+kills,320,179,10,T,'center')
 txt((p.hp>=60?'★':'☆')+'  生命 ≥ 60      '+(challenge()[2]?'★':'☆')+'  '+stage.task,320,201,9,W,'center')
 txt('ENTER  '+(mode==='dead'?'重试':mode==='pause'?'继续':practice?'练习选关':L===33?'返回首页':'下一关')+(win&&L===33&&!practice?'':'       H  首页')+(practice&&!win?'      M  选关':''),320,240,12,Y,'center')
}
function mapScreen(){
 r(0,0,640,360,'#08112bdc')
 txt('练习场',30,35,20,W);txt('直接挑战任意一关   ·   不影响闯关存档',111,34,10,ice)
 txt('ESC   返回',604,34,10,Y,'right')
 for(let i=0;i<33;i++){
  let x=30+i%6*97,y=53+floor(i/6)*38,a=routes[i],focus=pick===i+1,c=pal[a.color][6]
  box(x,y,92,33,5,focus?Y:'#142542',focus?1.4:.65,focus?W:'#657fa2')
  box(x+5,y+5,18,23,3,focus?navy:'#0c172e')
  txt(String(i+1).padStart(2,'0'),x+14,y+20,10,c,'center')
  txt(a.name,x+28,y+15,9.6,focus?I:W)
  txt(routeLabel(i+1),x+28,y+26,7.8,focus?navy:c)
  if(medals[i+1])txt('★'.repeat(medals[i+1].stars),x+86,y+26,7.5,focus?I:Y,'right')
 }
 let a=routes[pick-1]
 box(30,289,577,49,7,'#0a1830',.6,steel)
 txt('首领  /  '+a.boss,43,308,11,Y);txt(a.hint,43,326,10,W)
 txt('方向键选关    ENTER 开始',592,319,10,T,'right')
}
function draw(){
 place(0,0)
 if(shake>0&&mode==='play')g.translate(sin(t*123)*1.2,sin(t*143)*1.2)
 vista()
 if(mode==='map'){mapScreen();back();return}
 if(mode==='home'){
  title()
  box(45,274,238,16,4,navy);txt(routeLabel(pick)+'   /   '+routes[pick-1].name,53,285,8.7,T)
  txt('★ '+(medals[pick]?.stars||0)+'   '+(medals[pick]?.score||0)+' 分',274,285,8.7,Y,'right')
  back();help();return
 }
 actionArt();back();hud();help();cashHud()
 if(mode==='shop'){shopArt();return}
 if(mode==='bonus'||mode==='bonusPause'){secretArt();return}
 if(mode!=='play')overlay()
}
