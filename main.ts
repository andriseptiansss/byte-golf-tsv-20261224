import{readdirSync as D,readFileSync as R,writeFileSync as W}from'fs'
let e=process.env,a=e.MAKEFUN_INPUT_DIR||'/input',f=D(a).find(n=>n.endsWith('.in')),r=R(a+'/'+f,'utf8').split('\n')
r.pop()
let k=x=>(x.split('\t')[1]||'').replace(/\d+/g,d=>d.padStart(64,0))
r.sort((x,y)=>(k(x)>k(y))-(k(x)<k(y)))
W((e.MAKEFUN_OUTPUT_DIR||'/output')+'/'+f.slice(0,-2)+'out',r.join('\n')+'\n')
