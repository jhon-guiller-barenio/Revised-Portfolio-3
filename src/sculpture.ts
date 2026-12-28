import {
  WebGLRenderer,
  Scene,
  Mesh,
  ShaderMaterial,
  TorusKnotGeometry,
  OrthographicCamera,
} from "three";

// A bent, ribbed metal tube. The reflection bands are procedural studio lights.
export function mount(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  const camera = new OrthographicCamera(-2.2, 2.2, 2.2, -2.2, 0.1, 20);
  camera.position.z = 8;
  const scene = new Scene();
  const geometry = new TorusKnotGeometry(1, 0.422, 900, 88, 2, 3);
  geometry.center();
  const material = new ShaderMaterial({
    vertexShader: `
 varying vec3 N; varying vec3 P; varying float t;
 void main(){
 t=uv.x*148.;
 vec3 point=position+normal*.009*cos(t*6.2831853);
 N=normalMatrix*normal;
 P=(modelViewMatrix*vec4(point,1.)).xyz;
 gl_Position=projectionMatrix*vec4(P,1.);
 }`,
    fragmentShader: `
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
 }`,
  });
  const mesh = new Mesh(geometry, material);
  scene.add(mesh);
  let x = 0,
    y = 0,
    tx = 0,
    ty = 0,
    raf = 0;
  function draw() {
    raf = 0;
    x += (tx - x) * 0.16;
    y += (ty - y) * 0.16;
    mesh.rotation.set(0.36 + y, 0.1 + x, -0.49);
    renderer.render(scene, camera);
    if (Math.abs(tx - x) + Math.abs(ty - y) > 0.002)
      raf = requestAnimationFrame(draw);
  }
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(w, h, false);
    camera.right = Math.max(2.18, (2.1 * w) / h);
    camera.left = -camera.right;
    camera.top = (camera.right * h) / w;
    camera.bottom = -camera.top;
    camera.updateProjectionMatrix();
    if (!raf) draw();
  }
  function move(e: PointerEvent) {
    const box = canvas.getBoundingClientRect();
    tx =
      e.type === "pointerleave"
        ? 0
        : ((e.clientX - box.left) / box.width - 0.5) * 0.88;
    ty =
      e.type === "pointerleave"
        ? 0
        : ((e.clientY - box.top) / box.height - 0.5) * 0.68;
    if (!raf) raf = requestAnimationFrame(draw);
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerleave", move);
  canvas.classList.add("ready");
  return () => {
    observer.disconnect();
    cancelAnimationFrame(raf);
    canvas.removeEventListener("pointermove", move);
    canvas.removeEventListener("pointerleave", move);
    geometry.dispose();
    material.dispose();
    renderer.dispose();
  };
}
