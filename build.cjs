const fs=require('fs')
let src=['base.html','routes.js','boss.js','game.js','world.js','ui.js','atlas.js','features.js','economy.js','secret.js','input.js'].map(n=>fs.readFileSync('campaign/'+n,'utf8')).join('\n')
new Function(src.split('<script>')[1])
fs.writeFileSync('index.html',src+'</script>')
