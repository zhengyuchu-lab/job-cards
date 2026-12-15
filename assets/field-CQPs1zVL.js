import{W as ae,S as ne,P as ie,B as oe,a as g,K as se,V as C,N as re,J as ue,h as le,U as ce,A as pe,i as fe,X as me}from"./three.module-BWI9jGdk.js";const T=8,ve=`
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
}`,he=`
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
}`;function Z(a){let o=a>>>0;return()=>{o=o+1831565813>>>0;let n=o;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function we(a,o){const{shapes:n,palette:l,valley:r=[-1,-1],anchorShape:u=-1,sweepShape:c=-1,fillShape:m=-1,size:x=2.4,alpha:A=.6,bg:s=0,gaze:b=!0,light:y=!1,transparent:G=!1}=o,j=window.innerWidth<760,d=o.count||(j?8e3:22e3);let M;try{M=new ae({canvas:a,antialias:!1,alpha:G,powerPreference:"high-performance"})}catch{return null}const O=Math.min(window.devicePixelRatio||1,1.75);M.setPixelRatio(O),M.setClearColor(s,G?0:1);const B=new ne,v=new ie(30,1,.1,200);v.position.set(0,0,10);const h=new oe,k=Math.min(T,n.length),F=Array.from({length:T},()=>new Float32Array(d*3)),L=new Float32Array(d*4),W=new Float32Array(d*4),D=new Float32Array(d*4),V=new Float32Array(d),ee=Z(7);for(let e=0;e<d;e++)for(let i=0;i<4;i++)D[e*4+i]=ee();for(let e=0;e<T;e++){const i=n[Math.min(e,k-1)],z=Z(101+e*977);for(let w=0;w<d;w++){const[P,S,K,R=0,te=0]=i(w,d,z);F[e].set([P,S,K],w*3),(e<4?L:W)[w*4+e%4]=R,te&&e===u&&(V[w]=1)}}h.setAttribute("position",new g(F[0],3)),F.forEach((e,i)=>h.setAttribute(`aP${i}`,new g(e,3))),h.setAttribute("aK0",new g(L,4)),h.setAttribute("aK1",new g(W,4)),h.setAttribute("aRnd",new g(D,4)),h.setAttribute("aAnc",new g(V,1)),h.boundingSphere=new se(new C,1e4);const p={uMorph:{value:0},uTime:{value:0},uSize:{value:x},uPixel:{value:O},uDisperse:{value:0},uMouseOn:{value:0},uAspect:{value:1},uSweep:{value:9},uFill:{value:-9},uFocus:{value:-1},uFocusAmt:{value:0},uMouse:{value:new ue(9,9)},uAnchor:{value:new C},uPal:{value:l.map(e=>new C(...e))},uSpec:{value:new re(r[0],r[1],u,c)},uFillShape:{value:m},uLast:{value:k-1},uAlpha:{value:A}},X=new le({uniforms:p,vertexShader:ve,fragmentShader:he,transparent:!0,depthWrite:!1,depthTest:!1,blending:y?ce:pe}),q=new fe(h,X);q.frustumCulled=!1,B.add(q);const f={morph:0,disperse:0,anchor:[0,0,0],sweep:9,fill:-9,focus:-1},t={morph:0,disperse:0,mx:9,my:9,gx:0,gy:0,on:0,fill:-9,focusAmt:0,focus:-1};let E=0;const I=e=>{const i=a.getBoundingClientRect();e.clientX<i.left||e.clientX>i.right||e.clientY<i.top||e.clientY>i.bottom||(t.mx=(e.clientX-i.left)/i.width*2-1,t.my=-((e.clientY-i.top)/i.height*2-1),E=performance.now())};let _=!0;const Y=new IntersectionObserver(e=>{_=e[0].isIntersecting});Y.observe(a),window.addEventListener("pointermove",I,{passive:!0});const H=()=>{const e=a.clientWidth||window.innerWidth,i=a.clientHeight||window.innerHeight;M.setSize(e,i,!1),v.aspect=e/i,v.updateProjectionMatrix(),p.uAspect.value=e/i};H();const N=new ResizeObserver(H);N.observe(a);const U=new me;let J=0,$=!0;const Q=()=>{if(!$||(J=requestAnimationFrame(Q),document.hidden||!_||document.documentElement.dataset.mapOpen))return;const e=Math.min(U.getDelta(),.05),i=U.elapsedTime,z=1-Math.exp(-e*3.4);t.morph+=(f.morph-t.morph)*z,t.disperse+=(f.disperse-t.disperse)*(1-Math.exp(-e*2.2)),t.fill+=(f.fill-t.fill)*(1-Math.exp(-e*2.6));const w=performance.now()-E<1600?1:0;t.on+=(w-t.on)*(1-Math.exp(-e*3)),p.uMorph.value=Math.max(0,Math.min(k-1,t.morph)),p.uTime.value=i,p.uDisperse.value=t.disperse,p.uMouse.value.set(t.mx,t.my),p.uMouseOn.value=t.on,p.uSweep.value=f.sweep,p.uFill.value=t.fill;const P=1-Math.exp(-e*6);f.focus!==t.focus?(t.focusAmt+=(0-t.focusAmt)*P,t.focusAmt<.04&&(t.focus=f.focus)):t.focusAmt+=((t.focus>=0?1:0)-t.focusAmt)*P,p.uFocus.value=t.focus,p.uFocusAmt.value=t.focusAmt,p.uAnchor.value.set(...f.anchor);const S=b&&!f.noGaze,K=S&&t.mx<2?t.mx*-.45:0,R=S&&t.my<2?t.my*.3:0;t.gx+=(K-t.gx)*.05,t.gy+=(R-t.gy)*.05,v.position.set(t.gx,t.gy,10),v.lookAt(0,0,0),M.render(B,v)};return Q(),{set(e){Object.assign(f,e)},jump(e){f.morph=e,t.morph=e},halfWidth(){return Math.tan(v.fov*Math.PI/360)*v.position.z*v.aspect},dispose(){$=!1,cancelAnimationFrame(J),window.removeEventListener("pointermove",I),N.disconnect(),Y.disconnect(),h.dispose(),X.dispose(),M.dispose()}}}const xe=a=>{const o=Math.max(1e-6,a()),n=a();return Math.sqrt(-2*Math.log(o))*Math.cos(2*Math.PI*n)},Ae=(a=[[0,.42],[1,.3],[2,.14],[3,.03],[5,.11]])=>(o,n,l)=>{const r=7.5-32*Math.sqrt(l()),u=.62*(10-r),c=(l()*2-1)*u,m=l()<.14?l()*.5:0,x=-1.55+.7*Math.sin(c*.3+.6)*Math.cos(r*.18)+.3*Math.sin(r*.45+c*.21)+.04*c*c/u+m;let A=l(),s=0;for(const[b,y]of a){if(A<y){s=b;break}A-=y}return[c,x,r,s]},Me=(a,o,n,l,r)=>{const u=o+(a()-.5)*l*.98,c=n+r-l/2*(1-Math.sqrt(Math.max(0,1-((u-o)/(l/2))**2))),m=n+a()*Math.max(.02,c-n);return[u,m,(a()-.5)*.25]};function ge(a){const o=a.length-1;return n=>{const l=Math.min(o-1e-6,Math.max(0,n*o)),r=Math.floor(l),u=l-r,c=a[Math.max(0,r-1)],m=a[r],x=a[r+1],A=a[Math.min(o,r+2)];return[0,1,2].map(s=>.5*(2*m[s]+(-c[s]+x[s])*u+(2*c[s]-5*m[s]+4*x[s]-A[s])*u*u+(-c[s]+3*m[s]-3*x[s]+A[s])*u*u*u))}}export{Me as capsule,we as createField,ge as curve,xe as gauss,Ae as valleyShape};
