// Procedural terrain with ridged fractal noise. Regenerate with npm-independent Node and ImageMagick.
import {spawnSync} from 'node:child_process'
let seed=271
const rnd=()=> (seed=seed*16807%2147483647)/2147483647
const field=Float32Array.from({length:512*512},rnd)
const mix=(a,b,t)=>a+(b-a)*t
function noise(x,y){
 const a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b
 const i=(a&511)+512*(b&511),j=(a&511)+512*((b+1)&511)
 return mix(mix(field[i],field[(i+1)&262143],u*u*(3-2*u)),mix(field[j],field[(j+1)&262143],u*u*(3-2*u)),v*v*(3-2*v))
}
function crag(x,y){
 let value=0,weight=1
 for(let k=0;k<10;k++){
  value+=weight*(.45-Math.abs(2*noise(x,y)-1))
  const tmp=x
  x=1.84*x+.97*y+17;y=1.84*y-.97*tmp+3;weight*=.515
 }
 return value
}
const w=2560,h=1000,out=Buffer.alloc(w*h*4)
const profiles=[[.15,56,107,48],[.25,69,74,32],[.38,105,51,23],[.56,130,28,16],[.68,140,13,10]]
for(const [layer,[base,amp,red,green]] of profiles.entries()){
 let last=new Float32Array(w)
 for(let z=0;z<540;z++){
  let prev=0
  for(let i=0;i<w;i++){
   let t=i/w,d=t-.74
   const slope=layer%2===0?Math.max(0,d+.016):Math.max(0,-d-.06)
   const elevation=crag(i/340+layer*53,z/490+layer*19)
   const y=h*base+.007*(z-126)**2-amp*elevation-slope*(layer===2?1260:layer%2?340:625)+42*Math.sin(t*10+layer)
   let normal=(y-prev)*Math.sign(d)*.7+(y-last[i])*.35
   prev=y;last[i]=y
   const light=Math.max(0,normal/Math.hypot(1,normal))
   const haze=Math.exp(-8*Math.abs(d))*(1-z/600)
   const v=.26+haze*1.2+light*light*(.25+1.6*haze)
   const grain=(rnd()-.5)*5
   const color=[Math.min(255,6+red*v+grain),Math.min(255,6+green*v+grain),Math.min(255,10+green*.57*v+grain)]
   for(let j=Math.max(0,Math.floor(y));j<Math.min(h,Math.floor(y)+10);j++){
    const idx=(j*w+i)*4
    out[idx]=color[0];out[idx+1]=color[1];out[idx+2]=color[2];out[idx+3]=255
   }
  }
 }
}
const run=spawnSync('convert',['-size',w+'x'+h,'-depth','8','rgba:-','-quality','91','public/ridges.webp'],{input:out})
if(run.status)throw Error(run.stderr)
