const fs=require('fs')
global.window=global;global.localStorage={};global.document={querySelector:()=>({getContext:()=>({setTransform(){}}),getBoundingClientRect:()=>({width:1280,height:720})})};global.requestAnimationFrame=global.addEventListener=()=>{}
global.KeyboardEvent=class{constructor(type,e){this.type=type;this.code=e.code}preventDefault(){}}
global.dispatchEvent=e=>window['on'+e.type](e)
eval(fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]+'\ndraw=()=>{};start(1);console.log('+fs.readFileSync('suite.js','utf8')+'.map(r=>r.hp))')
