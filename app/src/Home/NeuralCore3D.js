// Original procedural 3D sculpture. The renderer is loaded only when requested;
// no model downloads, textures, post-processing passes or external services.
import { Renderer, Camera, Transform, Mesh, Program, Torus, Box, Sphere } from "ogl";

const vertex = `
attribute vec3 position;
attribute vec3 normal;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform mat3 normalMatrix;
varying vec3 vNormal;
varying vec3 vPosition;
void main(){
  vec4 p = modelViewMatrix * vec4(position, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vPosition = p.xyz;
  gl_Position = projectionMatrix * p;
}`;

const fragment = `
precision mediump float;
varying vec3 vNormal;
varying vec3 vPosition;
uniform vec3 uColor;
uniform float uMetal;
uniform float uGlow;
void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(-vPosition);
  vec3 r = reflect(-v,n);
  float light = max(dot(n,normalize(vec3(-.6,.9,1.))),0.);
  float fill = max(dot(n,normalize(vec3(.7,-.45,.7))),0.);
  float rim = pow(1.-max(dot(n,v),0.),2.5);
  float strip = pow(max(dot(r,normalize(vec3(-.55,.7,.45))),0.),13.);
  float kick = pow(max(dot(r,normalize(vec3(.8,.1,.45))),0.),22.);
  float horizon = smoothstep(.0,.12,abs(r.y+.18)) * (1.-smoothstep(.12,.28,abs(r.y+.18)));
  vec3 base = uColor * (.28 + .71 * light + .26 * fill);
  vec3 highlights = vec3(.78,1.,.88)*(strip*.9 + kick*.7 + horizon*.4)*uMetal;
  vec3 color = base + highlights + vec3(.13,.43,.22)*rim*uMetal + uColor*uGlow;
  gl_FragColor = vec4(color,1.);
}`;

export function mountNeuralCore(host, { parent, onLost }) {
  // Low-power, modest canvas resolution; visually rich without expensive passes.
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden","true");
  if(!canvas.getContext("webgl",{alpha:true,depth:true,stencil:false,antialias:true,premultipliedAlpha:false,preserveDrawingBuffer:false,powerPreference:"low-power"})) throw Error("WebGL unavailable");
  const renderer = new Renderer({ canvas, alpha:true, antialias:true, dpr:Math.min(window.devicePixelRatio || 1, 1.45), powerPreference:"low-power", webgl:1 });
  const gl = renderer.gl;
  gl.clearColor(0,0,0,0);
  const camera = new Camera(gl,{ fov:30, near:.1, far:20 });
  camera.position.set(0,.05,5.9);
  camera.lookAt([0,0,0]);
  const scene = new Transform();
  const sculpture = new Transform();
  sculpture.setParent(scene);
  const orbital = new Transform();
  orbital.setParent(sculpture);
  const inner = new Transform();
  inner.setParent(sculpture);
  const chip = new Transform();
  chip.setParent(sculpture);
  const geometries = new Set();
  const programs = new Set();
  const material = (color, metal=1, glow=0) => {
    const program = new Program(gl,{vertex,fragment,uniforms:{uColor:{value:color},uMetal:{value:metal},uGlow:{value:glow}}});
    if (!gl.getProgramParameter(program.program,gl.LINK_STATUS)) throw Error("3D shader initialization failed");
    programs.add(program);
    return program;
  };
  const metal = material([.24,.47,.38]);
  const emerald = material([.025,.39,.21],1.1);
  const glass = material([.12,.68,.38],1.25,.13);
  const lime = material([.52,.99,.14],.25,.65);
  const graphite = material([.035,.12,.10],.55);
  const silver = material([.55,.69,.59],1.3);
  const add = (geometry, program, group, pos=[0,0,0],scale=[1,1,1]) => {
    geometries.add(geometry);
    const mesh = new Mesh(gl,{geometry,program});
    mesh.position.set(...pos);
    mesh.scale.set(...scale);
    mesh.setParent(group);
    return mesh;
  };
  const torus = (radius,tube,program,group,offset=0) => add(new Torus(gl,{radius,tube,radialSegments:12,tubularSegments:64}),program,group,[0,0,offset]);
  // Two independently moving gimbals with metallic edges and neon inlays.
  torus(1.24,.108,emerald,orbital);
  torus(1.24,.035,silver,orbital,.096);
  torus(1.24,.034,glass,orbital,-.096);
  torus(1.1,.016,lime,orbital,.035);
  torus(.93,.085,metal,inner);
  torus(.93,.031,glass,inner,.082);
  torus(.81,.018,lime,inner,.037);
  // Layered silicon package: raised die, emissive rim, contact pins.
  const box = new Box(gl,{width:1,height:1,depth:1});
  add(box,graphite,chip,[0,0,0],[.87,.87,.23]);
  add(box,silver,chip,[0,0,.13],[.74,.74,.055]);
  add(box,emerald,chip,[0,0,.177],[.64,.64,.07]);
  add(box,lime,chip,[0,0,.223],[.43,.43,.025]);
  add(box,glass,chip,[0,0,.249],[.35,.35,.042]);
  // Repeated contact and routing patterns are real meshes in 3D space.
  for(let i=0;i<6;i++){
    const q=-.32+i*.128;
    for (const z of [-1,1]){
      add(box,silver,chip,[z*.48,q,0],[.18,.042,.045]);
      add(box,silver,chip,[q,z*.48,0],[.042,.18,.045]);
    }
  }
  const orb = new Sphere(gl,{radius:1,widthSegments:12,heightSegments:8});
  for(let i=0;i<4;i++){
    const a=i*Math.PI/2;
    add(orb,lime,orbital,[1.24*Math.cos(a),1.24*Math.sin(a),.11],[.065,.065,.065]);
  }
  // Orbital tracking glints, not a flat CSS animation.
  const satellite = new Transform();
  satellite.setParent(sculpture);
  add(orb,glass,satellite,[1.38,0,0],[.06,.06,.06]);
  add(orb,lime,satellite,[-1.38,0,0],[.042,.042,.042]);
  orbital.rotation.set(.30,-.33,.22);
  inner.rotation.set(-.39,.37,-.22);
  chip.rotation.set(.05,-.14,.37);
  host.appendChild(canvas);
  let alive=true, paused=false, visible=true, frame=0, last=0, elapsed=0;
  let targetX=0,targetY=0,lookX=0,lookY=0;
  const resize = () => {
    if (!alive) return;
    const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);
    renderer.setSize(w,h);
    // At narrow widths keep the entire sculpture in the canvas.
    camera.perspective({aspect:w/h,fov:Math.max(30,30*h/Math.max(w,1))});
    renderer.render({scene,camera});
  };
  const render = (now) => {
    frame=0;
    if(!alive || paused || !visible || document.hidden) return;
    if(!last) last=now;
    if(now-last>=32){
      elapsed+=Math.min(now-last,100)*.001;
      last=now;
      lookX+=(targetX-lookX)*.12;
      lookY+=(targetY-lookY)*.12;
      sculpture.rotation.set(.05+lookY*.2,.16+lookX*.34,Math.sin(elapsed*.42)*.09);
      orbital.rotation.set(.30+Math.sin(elapsed*.53)*.20,-.33+Math.sin(elapsed*.45)*.34,.22+elapsed*.13);
      inner.rotation.set(-.39+Math.cos(elapsed*.47)*.22,.37+Math.sin(elapsed*.68)*.35,-.22-elapsed*.19);
      chip.rotation.set(.05+Math.sin(elapsed*.36)*.07,-.14+Math.cos(elapsed*.39)*.14,.37+Math.sin(elapsed*.55)*.12);
      satellite.rotation.set(.72,.5,elapsed*.48);
      renderer.render({scene,camera});
    }
    frame=requestAnimationFrame(render);
  };
  function sync(){
    if(frame) cancelAnimationFrame(frame);
    frame=0;last=0;
    if(alive && !paused && visible && !document.hidden) frame=requestAnimationFrame(render);
  }
  const move = (e) => {
    if(e.pointerType!=="mouse")return;
    const r=parent.getBoundingClientRect();
    targetX=Math.max(-1,Math.min(1,(e.clientX-r.left)/r.width*2-1));
    targetY=Math.max(-1,Math.min(1,(e.clientY-r.top)/r.height*2-1));
  };
  const leave = () => {targetX=0;targetY=0};
  const lost = (e) => { e.preventDefault(); onLost?.(); };
  parent.addEventListener("pointermove",move,{passive:true});
  parent.addEventListener("pointerleave",leave);
  document.addEventListener("visibilitychange",sync);
  canvas.addEventListener("webglcontextlost",lost);
  const ro=typeof ResizeObserver!=="undefined" ? new ResizeObserver(resize) : null;
  ro?.observe(host);
  window.addEventListener("resize",resize,{passive:true});
  const io=typeof IntersectionObserver!=="undefined" ? new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();},{threshold:.12}) : null;
  io?.observe(host);
  resize(); sync();
  return {
    setPaused(value){paused=value;host.dataset.corePaused=String(value);sync()},
    dispose(){
      alive=false;sync();ro?.disconnect();io?.disconnect();
      parent.removeEventListener("pointermove",move);
      parent.removeEventListener("pointerleave",leave);
      document.removeEventListener("visibilitychange",sync);
      window.removeEventListener("resize",resize);
      canvas.removeEventListener("webglcontextlost",lost);
      geometries.forEach(g=>g.remove());
      programs.forEach(p=>p.remove());
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.remove();
    }
  };
}
