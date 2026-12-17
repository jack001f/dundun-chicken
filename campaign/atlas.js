// Scenic layers use the camera's world coordinates so moving scenery never changes collisions.
function rowEvery(step,speed,renderer){
 const offset=cam*speed
 for(let i=floor(offset/step)-1;i<=(offset+640)/step+1;i++){
  place(i*step-offset,0);renderer(i);back()
 }
}
function pine(x,y,s,c){
 place(x,y,s);r(-2,-17,4,17,c)
 path('M0 -67 L-15 -35 L-8 -38 L-22 -20 L-12 -22 L-26 -6 H26 L12 -22 L22 -20 L8 -38 L15 -35Z',c)
 back()
}
function crystal(x,y,s,f){
 place(x,y,s);path('M-11 0 L-14 -46 L0 -68 L13 -46 L12 0Z',f,1,navy)
 path('M0 -68 L-1 0 L-11 0 L-14 -46Z','#ffffff42')
 line(-11,-46,-2,-59,W,1);back()
}
function lights(n,f){
 for(let i=0;i<n;i++)dot((seed(i)*700+7000-cam*.16)%700,seed(i+43)*320,seed(i)*1.4+.3,.9,f)
}
function vista(){
 if(mode==='home'||mode==='map'||[1,3,4,5].includes(L)){sky();return}
 const [a,b,c,d,e,f,h]=pal[zone()]
 let horizon=env==='sea'?115:env==='road'?131:290
 const grad=(...s)=>r(0,0,640,332,ramp(0,horizon,...s))
 const ridges=(y,tint,height=62,drift=.16)=>{
  rowEvery(142,drift,i=>{
   let H=height*(.68+seed(i+4)*.7);place(0,y)
   path('M-8 26 L33 -12 L51 -13 L72 -'+H+' L118 -12 L149 9 V345 H-8Z',tint)
   path('M72 -'+H+' L118 -12 L78 -30 L66 -17Z','#ffffff19')
   back()
  })
 }
 const moon=(x,y,radius,clr)=>{glow(x,y,radius*2.2,clr+'80');dot(x,y,radius,radius,clr)}
 const cloud=(x,y,z)=>{place(x,y,z);path('M-70 0 Q-56 -15 -31 -12 Q-13 -51 13 -23 Q36 -28 42 -11 Q57 -12 70 0Z','#fffdf593');back()}
 grad(a,b,c)
 switch(L){
 case 2:
  grad('#365e7b','#acf6cb','#ffed98');ridges(143,'#73b5a2');ridges(187,'#32817a')
  rowEvery(49,.35,i=>{let H=85+seed(i)*150;place(16,252,1,1,.16*sin(i));box(-4,-H,8,H,3,'#104951')
   for(let l=12;l<H;l+=28){r(-5,-l,10,2,'#68c180');place(0,-l,.8,l%56===12?1:-1);path('M0 0 Q19 -23 43 -13 L19 -8 L32 2 Q17 -5 0 0','#216f53');back()}back()})
  break
 case 6:
  grad('#3870c6','#63c9f1','#ffeab0');moon(456,101,40,'#fff6bb')
  rowEvery(155,.22,i=>{let y=85+seed(i)*112;cloud(0,y+40,1);place(67,y,.5+seed(i)*.75);dot(0,0,31,35,i%2?'#f36a52':'#af6dff',1.4,navy);dot(0,0,17,35,cream);dot(0,0,7,35,orange);for(let k of [-1,1])line(k*14,31,k*8,46,navy);box(-8,44,16,12,3,'#9a5941',1);back()})
  break
 case 7:
  grad('#0b1328','#20364f','#0c1827')
  rowEvery(136,.48,i=>{
   for(let y=0;y<290;y+=18)for(let j=0;j<4;j++)box(j*34+(y%36?17:0),y,33,17,2,'#ffffff09')
   box(4,0,10,295,0,navy);box(28,154,72,142,4,'#101e31',2,steel)
   for(let j=0;j<6;j++)box(43,173+j*10,42,4,2,steel)
   line(69,0,69,91,I,2);glow(69,95,62,'#ffc5637a')
   path('M59 96 L79 96 L126 289 H8Z','#ffdc7e14');box(55,88,28,9,4,orange);dot(69,98,7,3,W)
  });break
 case 8:
  grad('#331a34','#8c2b40','#ff8231')
  rowEvery(102,.25,i=>{let high=80+seed(i)*112;path('M0 0 H104 L76 58 L45 '+high+' L25 72Z','#31182d')
   r(46,high,6,267,ramp(high,136,'#ff6532','#ffdc50'));glow(49,high,28,'#ff643895');crystal(25,302,1+seed(i),'#a34030')})
  r(0,300,640,28,orange);lights(75,'#ffcf66');break
 case 9:
  grad('#2466ae','#6ac3eb','#f1fdff');moon(462,88,29,'#fff5d6')
  rowEvery(224,.105,i=>{let y=77+seed(i)*60;place(0,y);path('M-126 193 L0 0 L139 178 V310 H-126Z','#7196c2')
   path('M0 0 L32 80 L4 64 L-19 90 L-30 59 L-66 100Z','#f9feff')
   path('M0 0 L104 134 L58 104 L26 91Z','#c7e6ff');back()})
  rowEvery(46,.27,i=>pine(12,268+sin(i)*28,1.3+seed(i),'#31557a'))
  lights(120,'white');break
 case 10:
  grad('#0c1831','#384659','#8194a6')
  rowEvery(150,.34,i=>{r(0,0,24,141,steel);r(0,89,24,14,orange);txt('P'+(Math.abs(i)%5+1),12,82,12,W,'center')
   box(38,52,88,4,2,T);glow(80,54,49,'#98f5ff4a')
   box(51,90,68,44,9,navy);box(55,95,60,16,4,'#45627c');r(55,118,12,6,R);r(103,118,12,6,R)})
  break
 case 11:
  grad('#5b497c','#ff966c','#ffe4a2')
  rowEvery(212,.19,i=>{path('M0 89 L181 89 L166 115 H21Z',navy)
   box(33,54,28,39,2,steel);r(20,63,44,10,navy);for(let j=0;j<3;j++)box(66+32*j,68,31,19,1,[orange,'#a54a42','#159598'][j],.7)})
  break
 case 12:
  grad('#3599c6','#a8ebb9','#ffeb8a');moon(385,99,31,'#fffaca')
  rowEvery(240,.13,i=>{dot(110,263,183,88,'#74bd54');cloud(65,85,.87)
   place(95,144);path('M-23 89 L-11 0 H11 L23 89Z',cream,1.4);box(-6,65,12,24,3,'#784736')
   g.rotate(t*.64+i);for(let k=0;k<4;k++){g.rotate(Math.PI*.5);line(0,0,0,-54,'#66432d',2);box(0,-55,11,41,1,'#fff9d4',.8)}dot(0,0,6,6,R,1);back()})
  rowEvery(96,.42,i=>{dot(50,304,93,58+sin(i)*16,'#459353');for(let j=0;j<4;j++)dot(j*22,280+8*sin(j+i),2.4,2.4,j%2?Y:W)})
  break
 case 13:
  grad('#081638','#13476f','#58afbe');lights(165,W)
  for(let k=0;k<3;k++)for(let x=0;x<640;x+=4){let y=105+42*sin(x*.013+k+t*.55)+15*sin(.052*x);r(x,y-103,4,103,ramp(y-103,103,'#5bffe200',k===0?'#b87aff66':'#5bffe26b'))}
  ridges(290,'#21345f');break
 case 14:
  grad('#291632','#724465','#c28b6c')
  rowEvery(166,.29,i=>{box(9,0,150,274,2,'#4f324d');place(84,130);dot(0,0,61,61,'#ecba83',5,navy)
   for(let n=0;n<12;n++){g.rotate(Math.PI/6);r(-2,-55,4,9,navy)}
   line(0,0,26,-12,navy,5);g.rotate(t);line(0,0,0,-44,navy,3);back()
   place(0,53,1,1,sin(t*2+i)*.36);line(0,0,0,151,'#d8914b',3);dot(0,151,14,14,'#fcc364',1);back()})
  break
 case 15:
  grad('#ff8f65','#ffdd8e','#ffbc46');moon(378,84,34,'#fff394')
  rowEvery(129,.24,i=>{dot(37,135,82,22,'#985333');r(30,81,5,43,'#573540');dot(32,82,46,10,'#563443');dot(44,74,23,9,'#563443')})
  break
 case 16:
  grad('#281a57','#a355a8','#fe9f9b');moon(421,88,30,'#fff2db')
  rowEvery(212,.14,i=>{path('M0 116 L16 86 L39 65 L76 86 L52 93 L50 117 M70 117 L92 92 L116 101 L131 116','#342657');glow(40,90,28,'#b984ffa1')});break
 case 17:
  grad('#bf4f54','#ffb65a','#ffe898');moon(284,104,43,'#fff3b4')
  rowEvery(140,.24,i=>{let y=110+seed(i)*110;place(0,y);path('M0 226 L18 76 L42 36 L41 0 H90 L100 58 L124 88 L155 229Z','#b55341')
   for(let k=0;k<4;k++)box(41-k*4,15+k*19,57+k*7,6,2,'#e57f53');back()})
  break
 case 18:
  grad('#2b224e','#605299','#f2a4ac')
  rowEvery(118,.27,i=>{place(51,226,.65+seed(i)*.57);box(-12,-101,24,165,11,'#db9ca8');path('M-61 -84 Q0 -195 61 -84 Q0 -56 -61 -84Z','#df5687',2);for(let j=-1;j<=1;j++)dot(26*j,-116+abs(j)*18,8,6,'#ffeedb');back()})
  lights(66,'#c2ffac');break
 case 19:
  grad('#432b36','#9a5850','#ffc367')
  rowEvery(120,.27,i=>{r(21,90,22,204,navy);for(let j=0;j<3;j++)r(21,96+j*16,22,8,'#b14e4f')
   place(69,190,1,1,t*.42+i);for(let j=0;j<14;j++){g.rotate(Math.PI/7);box(-7,-63,14,19,2,navy)}dot(0,0,50,50,null,11,navy)
   for(let j=0;j<4;j++){g.rotate(Math.PI/2);r(-5,-45,10,50,navy)}back()});break
 case 20:
  grad('#3263a0','#90cde0','#fffad5');ridges(108,'#caebf5',33)
  rowEvery(160,.29,i=>{path('M5 115 L27 86 L47 91 L60 58 L91 102 L120 115Z',W);path('M60 58 L71 115 H120 L91 102Z','#71b4dd')});break
 case 21:
  grad('#112444','#23537d','#116e80');rowEvery(107,.36,i=>{box(11,41,76,205,25,'#239da9',4,navy)
   box(16,59,66,164,22,ramp(65,143,'#47ffee','#19394a'));for(let j=0;j<5;j++)dot(33+sin(i+j)*12,209-((t*25+j*36)%116),3,3,null,1,T)
   r(7,53,84,16,steel);r(7,218,84,16,steel);lampBeam(50,143+sin(t+i)*14)});break
 case 22:
  grad('#323a6e','#887bdd','#f7cda9')
  rowEvery(186,.19,i=>{place(90,107+seed(i)*125);path('M-82 0 H80 L30 24 L7 66 L-48 37Z','#544677');dot(0,0,81,12,'#83b979');r(-25,7,13,149,ramp(7,149,'#87ffffbb','#87ffff00'));pine(29,-3,.84,navy);back()});break
 case 23:
  grad('#3f5d75','#71b1a5','#f5cfa5')
  rowEvery(217,.23,i=>{path('M-8 122 L93 61 L191 122Z','#7c7870');box(0,120,190,11,1,steel)
   for(let j=0;j<4;j++){r(13+47*j,131,22,130,'#998977');r(19+47*j,131,4,130,'#ead8a6')} });break
 case 24:
  grad('#191433','#553e8c','#f0679f');rowEvery(56,.35,i=>{let y=28+seed(i)*42;r(0,y,51,110,'#1d2148');r(7,y+5,2,66,i%2?T:'#fa79dc')
   box(15,y+4,25,55,3,navy,1,T);txt('夜',27,y+26,13,'#ff7fdc','center');txt('市',27,y+45,13,T,'center')});break
 case 25:
  grad('#4f92d4','#ffd2e1','#ffcda5');rowEvery(78,.2,i=>{let z=4+floor(seed(i)*5)
   for(let j=0;j<z;j++){let col=[R,Y,'#249dd9','#58ce89'][(j+Math.abs(i))%4];box(0,236-j*21,76,20,3,col,1,navy);if(j===z-1)for(let k=0;k<3;k++)box(6+25*k,230-j*21,14,7,2,col)}});break
 case 26:
  grad('#53b9d4','#ffe3aa','#f6a961');moon(456,78,30,'#fff5c2')
  rowEvery(216,.18,i=>{path('M-11 132 L76 47 L169 132Z','#e9ac55');path('M76 47 L169 132 H97Z','#aa5f38')
   dot(177,139,101,28,'#de913d');line(168,125,161,85,'#603d37',4)
   for(let k=-1;k<=1;k++){place(161,85,1,1,k*.8);path('M0 0 Q-15 -19 -36 3 Q-18 -7 0 0 Q27 -9 35 4 Q20 -22 0 0','#226445');back()}})
  break
 case 27:
  grad('#22bcc3','#137996','#0b3168');break
 case 28:
  grad('#251644','#5a458a','#c481b8');moon(465,116,42,'#efe2ff')
  rowEvery(235,.17,i=>{place(71,225+seed(i)*52);r(-66,-46,132,180,navy)
   for(let j=-1;j<=1;j++){place(j*56,abs(j)*44);r(-18,-129,36,160,navy);path('M-25 -128 L0 -184 L25 -128Z','#46243f');box(-5,-111,10,24,5,orange);back()}back()});break
 case 29:
  grad('#101323','#332649','#824844')
  rowEvery(164,.31,i=>{for(let k=0;k<9;k++)box(0,k*33,162,31,2,'#ffffff0a')
   path('M22 270 L12 132 L39 74 H97 L124 132 L114 270Z',navy,3,'#b28e56')
   for(let k=0;k<3;k++){place(68,112+k*49);path('M0 -17 L21 0 L0 17 L-21 0Z',null,2,'#b28e56');back()}
   glow(142,159,54,'#ff872bb3');path('M140 146 Q125 139 143 114 Q157 144 140 146Z',Y);r(137,146,7,37,navy)})
  break
 case 30:
  grad('#161337','#3a2871','#b660bb');rowEvery(63,.29,i=>{crystal(21,285,.8+seed(i)*2.4,i%2?'#5348ab':'#834eb2');place(25,0,1,1,Math.PI);crystal(0,0,seed(i+18)*2.4,'#443b88');back()});lights(65,'#95ecff');break
 case 31:
  grad('#738ca1','#c5cace','#ffecce');ridges(164,'#679795',54)
  rowEvery(145,.22,i=>{r(0,169,115,103,'#efe4d1');path('M-20 151 Q22 171 50 118 Q91 165 135 151 L112 175 H-6Z',navy)
   for(let k=0;k<3;k++)box(12+k*33,187,21,41,1,'#6d5354')
   dot(111,184,10,14,'#f35233');line(111,197,111,210,Y,2)})
  break
 case 32:
  grad('#0c1244','#3c236e','#c86695');rowEvery(162,.17,i=>{r(0,73,163,61,navy)
   for(let k=0;k<70;k++)r(seed(k)*159,79+seed(k+3)*42,3,3,[R,T,W,Y][k%4])
   r(0,38,4,81,steel);box(-23,42,48,14,2,ice);glow(1,49,52,'#c6feff9c')});break
 case 33:
  grad('#070925','#242159','#471f70');lights(220,'#fffbf6')
  place(493-cam*.029,124,1,1,-.28);glow(0,0,127,'#bb9fff60')
  dot(0,0,67,67,ramp(-65,134,'#ffcbaa','#ab699f','#593e99'));dot(0,0,116,22,null,6,'#ffd8cba9');dot(0,0,128,27,null,1.4,ice);back()
  rowEvery(242,.18,i=>{place(87,185+sin(i)*67,.63,1,t*.18+i);box(-48,-5,96,10,3,ice);for(let k of [-1,1]){box(47*k-21,-19,42,38,2,'#224895',2,steel);for(let j=0;j<3;j++)line(47*k-16,-10+j*10,47*k+16,-10+j*10,ice)}
   box(-12,-21,24,42,6,W);dot(0,0,6,6,T);back()});break
 }
}
function lampBeam(x,y){dot(x,y,16,16,navy,1,T);dot(x,y,8,8,T)}

