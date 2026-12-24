import{readdirSync as R,readFileSync as F,writeFileSync as W}from'fs'
let e=process.env,i=e.MAKEFUN_INPUT_DIR||'/input',n=R(i)[0],r=(F(i+'/'+n)+'').split('\n')
r.pop()
r=r.map(x=>[x.split('\t')[1].replace(/\d+/g,m=>m.padStart(99,0)),x]).sort((a,b)=>(a[0]>b[0])-(a[0]<b[0])).map(x=>x[1])
W((e.MAKEFUN_OUTPUT_DIR||'/output')+'/'+n.slice(0,-2)+'out',r.join('\n')+'\n')
