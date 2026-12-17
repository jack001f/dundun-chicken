const fs=require('fs')
fs.writeFileSync('suite.js','(()=>{'+fs.readFileSync('campaign/pilot.js','utf8')+'\nreturn '+fs.readFileSync('campaign/replay.js','utf8')+'})()')
