const fs=require('fs'),vm=require('vm')
const read=n=>fs.readFileSync(n,'utf8')
const label=read('campaign/economy.js').split('const goods')[0]
const skills=read('campaign/boss.js').split('function makeBoss')[0]
const data=vm.runInNewContext(read('campaign/routes.js')+'\n'+label+skills+'\nroutes.map((s,i)=>{L=i+1;const m=objective();return {...s,n:L,tag:labels[s.env],display:routeLabel(L),goal:m?m.name+(m.type==="race"?" · "+m.goal+" 秒":m.type==="escort"?"":" × "+m.goal):"击败首领并抵达出口",challenge:s.task,skills:s.deck.map(k=>skillText[k])}})')
function card(a){
 return `<article data-tag="${({渡河:"跳台",铁路:"轨道",公路:"驾驶",海战:"水战",空战:"飞行"})[a.tag]||a.tag}"><div class="shots">
 <img loading="lazy" alt="${a.name}实景" src="review/${a.n}-${a.n===5?'65':'521'}.jpg">
 <img loading="lazy" alt="${a.boss}首领战" src="review/boss-${a.n}.jpg"></div>
 <div class="details"><h2><small>${String(a.n).padStart(2,'0')}</small>${a.name}<em>${a.display}</em></h2>
 <strong>${a.goal}</strong><p>${a.hint}</p>
 <details><summary>首领　${a.boss}</summary><p>${a.skills.join(' · ')}</p></details>
 <footer><span>★　${a.challenge}</span><a href="index.html#practice-${a.n}">练习本关　▶</a></footer></div></article>`
}
let doc=`<!doctype html><html lang="zh-CN"><meta charset=utf-8><meta name="viewport" content="width=device-width,initial-scale=1"><title>钢翼行动 · 关卡图鉴</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#091324;color:#f9f5dc;font:15px/1.5 "Segoe UI","Microsoft YaHei",sans-serif}
main{width:min(1200px,93vw);margin:36px auto 60px}h1{font-size:clamp(23px,3vw,37px);margin:0}h1 span,small,footer span{color:#ffce43}header,h2,footer{display:flex;align-items:center;gap:12px}header,footer{justify-content:space-between}
nav{display:flex;gap:8px;flex-wrap:wrap;margin-block:20px}
button,a{background:#193453;border:0;color:#cbdfef;text-decoration:none;padding:8px 15px;border-radius:7px;font:inherit;font-weight:bold;cursor:pointer}
button[aria-pressed=true],a{background:#ffce43;color:#111f39}button:hover,a:hover{background:#fff7c9;color:#111f39}
section{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(333px,100%),1fr));gap:17px}
article{border-radius:12px;overflow:hidden;background:#13243b;border:1px solid #304769}article[hidden]{display:none}
.shots{aspect-ratio:16/9;position:relative}img{position:absolute;inset:0;width:100%;transition:opacity .22s}img+img{opacity:0}
.boss img+img,article:has(details[open]) img+img{opacity:1}
.details{padding:15px 18px}h2{margin:0 0 10px;font-size:21px}em{margin-left:auto;color:#82c4e1;font:600 14px sans-serif}strong{color:#6affea}
p{color:#b4c6d9;margin:5px 0 12px}summary{cursor:pointer;font-weight:bold}footer{margin-top:13px;border-top:1px solid #30415d;padding-top:13px;font-size:14px}
nav button:last-child{margin-left:auto}@media(max-width:620px){header{flex-wrap:wrap}nav button:last-child{margin-left:0}}
</style><main>
<header><h1>墩墩鸡 <span>钢翼行动</span>　关卡图鉴</h1><a href="index.html">进入正式闯关　▶</a></header>
<p>点击“练习本关”可直接试玩，不会改动闯关进度。展开首领名称查看实战截图和招式。</p>
<p>J 射击　K 跳跃或冲刺　R 换枪　G 手雷或爆破弹　E 部署或收回载具　B 金币商店　F 穿越紫色传送门　P 暂停　M 在暂停时选关</p>
<nav>${['全部','突围','跳台','轨道','驾驶','水战','飞行'].map((s,i)=>'<button aria-pressed="'+(i===0)+'">'+s+'</button>').join('')}<button id="toggle" aria-pressed="false">看首领战</button></nav>
<section>${data.map(card).join('')}</section></main>
<script>
const list=document.querySelector('section'),buttons=[...document.querySelectorAll('nav button:not(#toggle)')]
for(const btn of buttons)btn.onclick=()=>{for(const b of buttons)b.setAttribute('aria-pressed',b===btn);for(const a of list.children)a.hidden=btn!==buttons[0]&&a.dataset.tag!==btn.textContent}
const flip=document.querySelector('#toggle')
flip.onclick=()=>{const on=list.classList.toggle('boss');flip.setAttribute('aria-pressed',on);flip.textContent=on?'看闯关路线':'看首领战';if(!on)for(const d of document.querySelectorAll('details'))d.open=false}
</script></html>`
fs.writeFileSync('关卡图鉴.html',doc)
