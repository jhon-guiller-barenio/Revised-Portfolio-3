import{W as y,O as w,S as u,T as z,a as M,M as P}from"./three-mSu5CsaW.js";function F(e){const n=new y({canvas:e,alpha:!0,antialias:!0}),t=new w(-2.2,2.2,2.2,-2.2,.1,20);t.position.z=8;const m=new u,l=new z(1,.422,900,88,2,3);l.center();const f=new M({vertexShader:`
 varying vec3 N; varying vec3 P; varying float t;
 void main(){
 t=uv.x*148.;
 vec3 point=position+normal*.009*cos(t*6.2831853);
 N=normalMatrix*normal;
 P=(modelViewMatrix*vec4(point,1.)).xyz;
 gl_Position=projectionMatrix*vec4(P,1.);
 }`,fragmentShader:`
 varying vec3 P; varying vec3 N; varying float t;
 float strip(float x,float w){return exp(-pow(abs(x/w),2.));}
 void main(){
 vec3 n=normalize(N);
 vec2 dt=vec2(dFdx(t),dFdy(t));
 vec3 tangent=normalize(dFdx(P)*dt.x+dFdy(P)*dt.y);
 float wave=sin(t*6.2831853);
 float fade=1.-smoothstep(.21,.65,length(dt));
 n=normalize(n+.125*wave*tangent*fade);
 vec3 r=reflect(vec3(0,0,-1),n);
 float a=r.y+.28*r.x-.15*r.z;
 float v=.065+.18*(r.x+.8)*.5+.1*r.y;
 v+=.82*strip(a-.51,.30)+.62*strip(a+.78,.14)+.42*strip(a+.44,.042);
 v+=.79*strip(r.x-.83,.065)+.65*strip(r.x+.8,.1);
 v+=.7*pow(1.-abs(n.z),3.);
 v*=.65+.35*smoothstep(-9.,-7.4,P.z);
 v*=1.-.48*fade*strip(fract(t)-.5,.13);
 vec3 color=vec3(.97,.99,1.)*v;
 color+=vec3(.38,.6,.13)*strip(a+.94,.045)*max(r.x,0.);
 gl_FragColor=vec4(color,1.);
 }`}),x=new P(l,f);m.add(x);let a=0,s=0,v=0,d=0,i=0;function p(){i=0,a+=(v-a)*.16,s+=(d-s)*.16,x.rotation.set(.36+s,.1+a,-.49),n.render(m,t),Math.abs(v-a)+Math.abs(d-s)>.002&&(i=requestAnimationFrame(p))}function h(){const r=e.clientWidth,o=e.clientHeight;!r||!o||(n.setPixelRatio(Math.min(devicePixelRatio,2)),n.setSize(r,o,!1),t.right=Math.max(2.18,2.1*r/o),t.left=-t.right,t.top=t.right*o/r,t.bottom=-t.top,t.updateProjectionMatrix(),i||p())}function c(r){const o=e.getBoundingClientRect();v=r.type==="pointerleave"?0:((r.clientX-o.left)/o.width-.5)*.88,d=r.type==="pointerleave"?0:((r.clientY-o.top)/o.height-.5)*.68,i||(i=requestAnimationFrame(p))}const g=new ResizeObserver(h);return g.observe(e),h(),e.addEventListener("pointermove",c),e.addEventListener("pointerleave",c),e.classList.add("ready"),()=>{g.disconnect(),cancelAnimationFrame(i),e.removeEventListener("pointermove",c),e.removeEventListener("pointerleave",c),l.dispose(),f.dispose(),n.dispose()}}export{F as mount};
