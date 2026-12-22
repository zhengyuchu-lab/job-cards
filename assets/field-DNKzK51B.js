import{W as ae,S as ne,P as ie,B as oe,a as h,U as se,V as C,X as re,N as ue,h as le,Y as ce,A as pe,i as fe,Z as ve}from"./three.module-B-5a8qYo.js";const T=8,de=`
uniform float uMorph, uTime, uSize, uPixel, uDisperse, uMouseOn, uAspect, uSweep, uFill, uFocus, uFocusAmt;
uniform vec2 uMouse;
uniform vec3 uAnchor;
uniform vec3 uPal[6];
uniform vec4 uSpec; // valley A, valley B, anchored shape, sweep shape
uniform int uFillShape, uLast;
attribute vec3 aP0, aP1, aP2, aP3, aP4, aP5, aP6, aP7;
attribute vec4 aK0, aK1, aRnd;
attribute float aAnc;
varying vec3 vCol;
varying float vA, vGlow, vSpark;

vec3 P(int s) {
  if (s == 0) return aP0; if (s == 1) return aP1; if (s == 2) return aP2; if (s == 3) return aP3;
  if (s == 4) return aP4; if (s == 5) return aP5; if (s == 6) return aP6; return aP7;
}
float K(int s) {
  if (s == 0) return aK0.x; if (s == 1) return aK0.y; if (s == 2) return aK0.z; if (s == 3) return aK0.w;
  if (s == 4) return aK1.x; if (s == 5) return aK1.y; if (s == 6) return aK1.z; return aK1.w;
}
vec3 pal(float k) {
  int i = int(k + 0.5);
  if (i == 0) return uPal[0]; if (i == 1) return uPal[1]; if (i == 2) return uPal[2];
  if (i == 3) return uPal[3]; if (i == 4) return uPal[4]; return uPal[5];
}
vec3 at(int s, out float k, out float lift) {
  vec3 p = P(s);
  k = K(s);
  lift = 0.0;
  if (s == int(uSpec.x) || s == int(uSpec.y)) p.z = mod(p.z + uTime * 0.7 + 26.0, 34.0) - 26.0;   // the valley drifts toward you
  if (aAnc > 0.5 && s == int(uSpec.z)) p += uAnchor;
  if (s == int(uSpec.w)) { float d = abs(p.y - uSweep); if (d < 0.11) { lift = 1.0 - d / 0.11; } }   // the scan line
  if (s == uFillShape && k < 0.5 && p.x < uFill) k = 1.0;                                     // the close bar fills
  return p;
}
void main() {
  int i0 = int(floor(uMorph));
  int i1 = i0 + 1; if (i1 > uLast) i1 = uLast;
  float f = uMorph - float(i0);
  float t = smoothstep(0.0, 1.0, clamp((f - aRnd.x * 0.32) / 0.68, 0.0, 1.0));
  float ka, kb, la, lb;
  vec3 a = at(i0, ka, la);
  vec3 b = at(i1, kb, lb);
  vec3 p = mix(a, b, t);
  float mid = sin(t * 3.14159);
  p += mid * (0.35 + aRnd.w * 0.9) * vec3(sin(p.y * 1.3 + aRnd.y * 6.28), cos(p.x * 1.1 + aRnd.z * 6.28), sin(p.x * 0.7 + p.y * 0.9));
  p += 0.022 * vec3(sin(uTime * 0.7 + aRnd.y * 20.0), cos(uTime * 0.6 + aRnd.z * 17.0), sin(uTime * 0.5 + aRnd.x * 13.0));
  p += (normalize(p + vec3(0.001, 0.002, 0.003)) * (0.4 + aRnd.w * 1.6) + vec3(0.0, 0.3 + aRnd.y, 0.0)) * uDisperse;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vec4 clip = projectionMatrix * mv;
  vec2 ndc = clip.xy / clip.w;
  vec2 d = (ndc - uMouse) * vec2(uAspect, 1.0);
  float dist = length(d);
  float push = exp(-dist * dist * 16.0) * uMouseOn;
  ndc += (d / (dist + 0.0001)) * push * 0.11 * vec2(1.0 / uAspect, 1.0);
  clip.xy = ndc * clip.w;
  gl_Position = clip;
  float depth = max(0.5, -mv.z);
  float near = smoothstep(34.0, 6.0, depth);
  float lift = mix(la, lb, t);
  float vw = (i0 == int(uSpec.x) || i0 == int(uSpec.y) ? 1.0 - t : 0.0) + (i1 == int(uSpec.x) || i1 == int(uSpec.y) ? t : 0.0);
  vCol = mix(pal(ka), pal(kb), t);
  vGlow = push + lift * 1.4;
  vSpark = step(0.986, aRnd.z) * (0.5 + 0.5 * sin(uTime * 4.0 + aRnd.y * 20.0));
  vA = mix(0.32, 1.0, near) * (1.0 - uDisperse * 0.25) * (1.0 + vw * 0.35);
  float kc = t < 0.5 ? ka : kb;
  if (uFocus > -0.5 && abs(kc - uFocus) > 0.5) vA *= 1.0 - 0.82 * uFocusAmt;
  if (uFocus > -0.5 && abs(kc - uFocus) <= 0.5) vGlow += 0.35 * uFocusAmt;
  gl_PointSize = uSize * uPixel * (0.55 + aRnd.z * 0.8) * (1.0 + vGlow * 0.6) * (10.0 / depth) * mix(0.45, 1.0, near) * (1.0 + vw * 0.9);
}`,me=`
uniform float uAlpha;
varying vec3 vCol;
varying float vA, vGlow, vSpark;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  if (r > 0.5) discard;
  float a = pow(1.0 - r * 2.0, 1.7);
  vec3 col = vCol * (1.0 + vGlow * 0.7 + vSpark * 0.8);
  gl_FragColor = vec4(col, a * vA * uAlpha);
}`;function J(o){let p=o>>>0;return()=>{p=p+1831565813>>>0;let n=p;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function we(o,p){const{shapes:n,palette:f,valley:v=[-1,-1],anchorShape:w=-1,sweepShape:d=-1,fillShape:M=-1,size:S=2.4,alpha:A=.6,bg:x=0,gaze:b=!0,light:g=!1,transparent:G=!1}=p,Q=window.innerWidth<760,l=p.count||(Q?8e3:22e3);let m;try{m=new ae({canvas:o,antialias:!1,alpha:G,powerPreference:"high-performance"})}catch{return null}const O=Math.min(window.devicePixelRatio||1,1.75);m.setPixelRatio(O),m.setClearColor(x,G?0:1);const B=new ne,r=new ie(30,1,.1,200);r.position.set(0,0,10);const u=new oe,k=Math.min(T,n.length),F=Array.from({length:T},()=>new Float32Array(l*3)),L=new Float32Array(l*4),W=new Float32Array(l*4),D=new Float32Array(l*4),j=new Float32Array(l),ee=J(7);for(let e=0;e<l;e++)for(let a=0;a<4;a++)D[e*4+a]=ee();for(let e=0;e<T;e++){const a=n[Math.min(e,k-1)],z=J(101+e*977);for(let c=0;c<l;c++){const[y,P,R,K=0,te=0]=a(c,l,z);F[e].set([y,P,R],c*3),(e<4?L:W)[c*4+e%4]=K,te&&e===w&&(j[c]=1)}}u.setAttribute("position",new h(F[0],3)),F.forEach((e,a)=>u.setAttribute(`aP${a}`,new h(e,3))),u.setAttribute("aK0",new h(L,4)),u.setAttribute("aK1",new h(W,4)),u.setAttribute("aRnd",new h(D,4)),u.setAttribute("aAnc",new h(j,1)),u.boundingSphere=new se(new C,1e4);const i={uMorph:{value:0},uTime:{value:0},uSize:{value:S},uPixel:{value:O},uDisperse:{value:0},uMouseOn:{value:0},uAspect:{value:1},uSweep:{value:9},uFill:{value:-9},uFocus:{value:-1},uFocusAmt:{value:0},uMouse:{value:new ue(9,9)},uAnchor:{value:new C},uPal:{value:f.map(e=>new C(...e))},uSpec:{value:new re(v[0],v[1],w,d)},uFillShape:{value:M},uLast:{value:k-1},uAlpha:{value:A}},V=new le({uniforms:i,vertexShader:de,fragmentShader:me,transparent:!0,depthWrite:!1,depthTest:!1,blending:g?ce:pe}),X=new fe(u,V);X.frustumCulled=!1,B.add(X);const s={morph:0,disperse:0,anchor:[0,0,0],sweep:9,fill:-9,focus:-1},t={morph:0,disperse:0,mx:9,my:9,gx:0,gy:0,on:0,fill:-9,focusAmt:0,focus:-1};let E=0;const Y=e=>{const a=o.getBoundingClientRect();e.clientX<a.left||e.clientX>a.right||e.clientY<a.top||e.clientY>a.bottom||(t.mx=(e.clientX-a.left)/a.width*2-1,t.my=-((e.clientY-a.top)/a.height*2-1),E=performance.now())};let _=!0;const I=new IntersectionObserver(e=>{_=e[0].isIntersecting});I.observe(o),window.addEventListener("pointermove",Y,{passive:!0});const q=()=>{const e=o.clientWidth||window.innerWidth,a=o.clientHeight||window.innerHeight;m.setSize(e,a,!1),r.aspect=e/a,r.updateProjectionMatrix(),i.uAspect.value=e/a};q();const H=new ResizeObserver(q);H.observe(o);const N=new ve;let U=0,Z=!0;const $=()=>{if(!Z||(U=requestAnimationFrame($),document.hidden||!_||document.documentElement.dataset.mapOpen))return;const e=Math.min(N.getDelta(),.05),a=N.elapsedTime,z=1-Math.exp(-e*3.4);t.morph+=(s.morph-t.morph)*z,t.disperse+=(s.disperse-t.disperse)*(1-Math.exp(-e*2.2)),t.fill+=(s.fill-t.fill)*(1-Math.exp(-e*2.6));const c=performance.now()-E<1600?1:0;t.on+=(c-t.on)*(1-Math.exp(-e*3)),i.uMorph.value=Math.max(0,Math.min(k-1,t.morph)),i.uTime.value=a,i.uDisperse.value=t.disperse,i.uMouse.value.set(t.mx,t.my),i.uMouseOn.value=t.on,i.uSweep.value=s.sweep,i.uFill.value=t.fill;const y=1-Math.exp(-e*6);s.focus!==t.focus?(t.focusAmt+=(0-t.focusAmt)*y,t.focusAmt<.04&&(t.focus=s.focus)):t.focusAmt+=((t.focus>=0?1:0)-t.focusAmt)*y,i.uFocus.value=t.focus,i.uFocusAmt.value=t.focusAmt,i.uAnchor.value.set(...s.anchor);const P=b&&!s.noGaze,R=P&&t.mx<2?t.mx*-.45:0,K=P&&t.my<2?t.my*.3:0;t.gx+=(R-t.gx)*.05,t.gy+=(K-t.gy)*.05,r.position.set(t.gx,t.gy,10),r.lookAt(0,0,0),m.render(B,r)};return $(),{set(e){Object.assign(s,e)},jump(e){s.morph=e,t.morph=e},halfWidth(){return Math.tan(r.fov*Math.PI/360)*r.position.z*r.aspect},dispose(){Z=!1,cancelAnimationFrame(U),window.removeEventListener("pointermove",Y),H.disconnect(),I.disconnect(),u.dispose(),V.dispose(),m.dispose()}}}const Ae=(o=[[0,.42],[1,.3],[2,.14],[3,.03],[5,.11]])=>(p,n,f)=>{const v=7.5-32*Math.sqrt(f()),w=.62*(10-v),d=(f()*2-1)*w,M=f()<.14?f()*.5:0,S=-1.55+.7*Math.sin(d*.3+.6)*Math.cos(v*.18)+.3*Math.sin(v*.45+d*.21)+.04*d*d/w+M;let A=f(),x=0;for(const[b,g]of o){if(A<g){x=b;break}A-=g}return[d,S,v,x]};export{we as createField,Ae as valleyShape};
