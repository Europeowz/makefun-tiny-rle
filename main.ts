with(require('fs')){[i]=readdirSync('/input');writeFileSync('/output/'+i.replace('in','out'),(''+readFileSync('/input/'+i)).replace(/(.)\1*/g,m=>m.length+m[0]).replace(/.*\n/,""))}
