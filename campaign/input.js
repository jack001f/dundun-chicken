let pick=best,practice=false
function enter(){if(mode==='home')start(pick);else if(mode==='map'){practice=true;start(pick)}else if(mode==='pause')mode='play';else if(mode==='dead')start(L);else if(mode==='win'){if(practice)openMap();else if(L===33)home();else start(L+1)}}
function home(){mode='home';cam=shake=0;ride=null;pick=best;L=pick;gun=0;practice=false}
function openMap(){mode='map';pick=L;cam=0;shake=0;keys={};practice=false}
window.onkeydown=e=>{if(e.ctrlKey||e.altKey||e.metaKey)return;let k=e.code;if(!/^(Key[ADWSJKRGEPHMBF]|Digit[1-8]|Arrow(Left|Right|Up|Down)|Escape|Enter)$/.test(k))return;e.preventDefault();if(e.repeat)return;keys[k]=true;if(!ac&&window.AudioContext)ac=new AudioContext()
if(mode==='shop'){shopKey(k);return}
if(mode==='bonus'||mode==='bonusPause'){
 if(k==='Escape')leaveSecret()
 else if(k==='KeyP'||(k==='Enter'&&mode==='bonusPause')){mode=mode==='bonus'?'bonusPause':'bonus';keys={}}
 return
}
if(mode==='play'&&k==='KeyB'){enterStore();return}
if(mode==='play'&&k==='KeyF'){trySecret();return}
if(k==='KeyM'&&mode!=='play'){if(mode==='map')home();else openMap();return}
if(k==='Escape'){if(mode==='map')home();else if(mode==='play')mode='pause';else if(mode==='pause')mode='play';return}
if(mode==='map'&&k.startsWith('Arrow')){pick=clamp(pick+({ArrowLeft:-1,ArrowRight:1,ArrowUp:-6,ArrowDown:6})[k],1,33);L=pick;return}
if(k==='Enter')enter();else if(k==='KeyH'&&mode!=='play')home();else if(mode==='home'){if(k==='ArrowLeft')pick=Math.max(1,pick-1);if(k==='ArrowRight')pick=Math.min(best,pick+1);L=pick}
else if(k==='KeyP')mode=mode==='play'?'pause':mode==='pause'?'play':mode;else if(mode==='play')action(k)}
window.onkeyup=e=>keys[e.code]=false
window.onblur=()=>{keys={};if(mode==='bonus')mode='bonusPause';if(mode==='play')mode='pause'}
C.onclick=e=>{
 if(!ac&&window.AudioContext)ac=new AudioContext()
 const rect=C.getBoundingClientRect(),x=(e.clientX-rect.left)*640/rect.width,y=(e.clientY-rect.top)*360/rect.height
 if(mode==='shop'){
  if(y>295&&y<328&&x>200&&x<440)shopKey('KeyB')
  else for(let i=0;i<8;i++){let left=83+i%2*242,top=78+floor(i/2)*49;if(x>=left&&x<left+232&&y>=top&&y<top+43){buy(i);break}}
  return
 }
 let cy=p.reserve||ride?75:53
 if(mode==='play'&&x>=10&&x<100&&y>=cy&&y<=cy+18){enterStore();return}
 if(mode==='home'&&y>=249&&y<=274&&x>153&&x<286){openMap();return}
 if(mode==='map'){
  if(y<50&&x>510){home();return}
  let col=floor((x-30)/97),row=floor((y-53)/38),n=row*6+col+1
  if(col<0||col>=6||row<0||row>=6||n>33)return
  L=pick=n
 }
 if(mode!=='play')enter()
}
start(best);home()
const preview=/^#practice-(\d{1,2})$/.exec(window.location?.hash||'')
if(preview&&+preview[1]>=1&&+preview[1]<=33){practice=true;pick=+preview[1];start(pick)}
let last=0
function frame(ms){let dt=Math.min(.04,(ms-last)/1000);last=ms;if(mode==='play'){while(dt>1e-8&&mode==='play'){let q=Math.min(dt,.01);if(started)t+=q;step(q);dt-=q}}else if(mode==='bonus')bonusStep(dt);else if(mode==='home')t+=dt;draw();requestAnimationFrame(frame)}
requestAnimationFrame(frame)
