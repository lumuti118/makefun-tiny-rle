f=require('fs'),i='/input/'+f.readdirSync('/input')[0],
f.writeFileSync('/output/'+i.slice(7,-2)+'out',f.readFileSync(i,'utf8').replace(/\d+\n|(.)\1*/g,(m,c)=>m.length+c||''))