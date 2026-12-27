const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/KTX2Loader-DGU8bNnF.js","assets/three-zX5ccyUQ.js","assets/Effects-KYONrhZ6.js","assets/index-CxyUHYNf.js","assets/motion-CgzlciCZ.js","assets/index-BBupfNVI.css","assets/react-three-fiber.esm-m_n5VOvT.js","assets/Office-Bno60E8t.js"])))=>i.map(i=>d[i]);
import{r as f,u as E,p as M,j as D,a as Y,b as c,c as V,f as N,_ as O,d as P}from"./index-CxyUHYNf.js";import{u as L,a as H,C as ee}from"./react-three-fiber.esm-m_n5VOvT.js";import{V as T,M as _,a as te,A as oe,I as ne,B as z,b as B,D as re,c as ae,d as se,T as ie,N as W,e as le}from"./three-zX5ccyUQ.js";import"./motion-CgzlciCZ.js";const j={overview:{distance:14.7,horizon:.195,fov:40,latitude:-4.1,longitude:7.4},close:{distance:14.15,horizon:.34,fov:46,latitude:-5.9,longitude:4.5},location:{distance:10.34,horizon:.02,fov:40,latitude:5.5,longitude:7.4},abuja:{distance:10.21,horizon:-4.7,fov:40,latitude:9.08,longitude:7.4},final:{distance:39,horizon:.16,fov:43,latitude:8,longitude:14}},ce=_.clamp,k=_.lerp,fe=Object.keys(j.overview);function C(n,t,r,e){const l=_.smoothstep(r,0,1);for(const o of fe)e[o]=k(n[o],t[o],l)}const R={...j.overview};function ue({officeCamera:n}){const t=f.useMemo(()=>({eye:new T,look:new T,smooth:new T}),[]),r=f.useRef(!1),e=f.useRef({x:0,y:0});return L(({camera:l,size:o},i)=>{const a=l,{mode:d,panel:h}=E.getState(),s=M.current,u=o.width/o.height;let x;const v=d==="office"&&!!n,g=1-Math.exp(-Math.min(.08,i)*5.2);e.current.x=k(e.current.x,M.mouseX,g),e.current.y=k(e.current.y,M.mouseY,g);const m=D.viewport;if(m){const p=Y[D.selected],b=Math.max(60,Math.min(m.width,m.height)*.48);x=40;const y=o.height/(2*Math.tan(_.degToRad(x/2))),w=Math.min(78,10*Math.hypot(1,y/b)),S=(o.width-m.width)/2-m.left,F=(o.height-m.height)/2-m.top;(!a.view?.enabled||a.view.offsetX!==S||a.view.offsetY!==F||a.view.width!==o.width||a.view.height!==o.height)&&a.setViewOffset(o.width,o.height,S,F,o.width,o.height),R.latitude=k(R.latitude,p.latitude,g),R.longitude=k(R.longitude,p.longitude,g),t.eye.set(0,0,w),t.look.set(0,0,0)}else if(v&&n){const p=h?.kind==="object"?h.id:null;x=n(s,p,u,t.eye,t.look),p||(t.eye.x+=e.current.x*.055,t.eye.y+=e.current.y*.034)}else{const p=R;d==="contact"?C(j.overview,j.final,M.contact,p):s<=1?C(j.overview,j.close,s,p):s<=4?C(j.close,j.location,(s-1)/3,p):C(j.location,j.abuja,(s-4)/.5,p),d==="contact"&&u<1&&(p.distance+=M.contact*16),x=p.fov;const b=p.distance,y=p.horizon+e.current.y*.013+(u<.8?.045:0),w=ce(Math.asin(10/b)-Math.atan((.5-y)*2*Math.tan(x*Math.PI/360)),0,1.32);t.eye.set(0,0,b);const S=d==="contact"?_.smoothstep(u,1,1.5)*.16*u*M.contact:0;t.look.set(e.current.x*.007-S,Math.sin(w),b-Math.cos(w))}!m&&a.view?.enabled&&a.clearViewOffset();const A=v&&r.current?g:1;a.position.lerp(t.eye,A),t.smooth.lerp(t.look,A),a.lookAt(t.smooth),a.fov!==x&&(a.fov=k(a.fov,x,A),a.updateProjectionMatrix()),r.current=v},-2),null}const Z=`
vec3 linearize(vec3 c) {
 return pow(max(c,vec3(0.0)), vec3(2.2));
}
float hash(vec2 p) {
 vec3 p3=fract(vec3(p.xyx)*.1031);
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float noise2(vec2 p) {
 vec2 i=floor(p), f=fract(p);
 f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
float detail(vec2 p){
 #ifdef LITE
 return .75*noise2(p)+.25*noise2(p*3.);
 #else
 return .52*noise2(p)+.28*noise2(p*2.15)+.14*noise2(p*4.2)+.06*noise2(p*8.7);
 #endif
}
`,G=`
varying vec3 world;
varying vec2 tex;
void main(){
 tex=uv;
 world=(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}
`,de=`
uniform sampler2D atlas;
varying vec3 world;
varying vec2 tex;
uniform float time;
uniform float closing;
${Z}
void main(){
 vec3 normalW=normalize(world);
 float facing=clamp(dot(normalW,normalize(cameraPosition-world)),0.,1.);
 vec3 data=texture2D(atlas,tex).rgb;
 float land=smoothstep(.12,.28,data.r);
 float grain=detail(tex*vec2(3400.,1700.));
 float folds=detail(tex*vec2(480.,240.)+grain*.5);
 float edge=pow(1.-facing,3.);
 float topo=clamp((data.r-.29)*1.7,0.,1.);
 vec3 sea=mix(vec3(.002,.01,.042),vec3(.013,.096,.22),.45*folds+.4*grain);
 vec3 continent=vec3(.019,.055,.115)+vec3(.05,.185,.38)*(topo*.62+grain*.45+folds*.48);
 vec3 col=mix(sea,continent,land);
 vec3 light=normalize(vec3(-.28,.85,.14));
 float west=clamp(dot(light,normalW)*1.6,0.,1.);
 col*=.57+.64*west;
 col+=vec3(.025,.15,.40)*edge;
 // Fine-grained glints persist when a city spans many screen pixels.
 vec2 jitter=vec2(grain-.5,folds-.5)*.00075;
 float lum=smoothstep(.044,.96,texture2D(atlas,tex+jitter).g);
 vec2 cell=tex*vec2(47500.,23750.);
 float city=pow(lum,.88)*(.15+1.8*smoothstep(.42,.81,noise2(cell))+.57*hash(floor(cell)));
 float towns=smoothstep(.55,.87,detail(tex*vec2(920.,460.)));
 float sparkle=smoothstep(.8,1.,hash(floor(cell*.75)));
 float belt=(1.-smoothstep(.035,.08,abs(tex.y-.55)))*land;
 col+=vec3(1.,.65,.27)*city+vec3(.46,.21,.04)*lum;
 col+=vec3(1.,.6,.2)*(towns*1.1+.018)*sparkle*belt;
 float cloud=texture2D(atlas,tex+vec2(.000019*time,0.)).b;
 cloud=pow(smoothstep(.035,.92,cloud),1.12)*(.65+grain*.45);
 col+=vec3(.32,.48,.71)*cloud*(.4+.62*west)*(1.-lum*.72);
 // Fresnel band and thin ionised limb
 col=mix(col,vec3(.015,.24,.86),edge*.72);
 col+=vec3(.18,.67,1.)*exp(-facing*21.);
 col+=vec3(.58,.83,1.)*exp(-facing*55.);
 col+=vec3(.14,.4,.76)*pow(max(0.,1.-abs(world.x*.07+.23)),8.)*edge;
 col*=1.-.20*closing;
 gl_FragColor=vec4(linearize(col),1.);
 #include <colorspace_fragment>
}
`,pe=`
varying vec3 world;
uniform float time;
${Z}
void main(){
 vec3 ray=normalize(world-cameraPosition);
 float d=length(cameraPosition);
 float angle=acos(clamp(dot(ray,normalize(-cameraPosition)),-1.,1.));
 float h=max(0.,angle-asin(10./d));
 float sunrise=exp(-abs(ray.x+.21)*4.);
 float n=detail(ray.xy*13.)*.75+.25*detail(ray.xy*110.);
 vec3 col=vec3(.006,.015,.043)+vec3(.023,.059,.16)*n;
 col+=vec3(.00,.098,.32)*exp(-h*9.)*(.46+n);
 col+=vec3(.006,.23,.89)*exp(-h*45.)*(.65+.75*sunrise);
 col+=vec3(.11,.72,1.25)*exp(-h*184.);
 col+=vec3(.7,.87,1.)*exp(-h*470.);
 col+=vec3(.7,.9,1.)*exp(-h*29.)*pow(sunrise,4.);
 gl_FragColor=vec4(linearize(col),1.);
 #include <colorspace_fragment>
}
`,X=`
attribute float strength;
attribute float phase;
uniform float time;
uniform float density;
uniform float pulse;
varying float energy;
#ifndef STARS
attribute vec3 anchor;
uniform vec2 resolution;
varying vec2 local;
#endif
void main(){
 energy=strength*(.83+.17*sin(phase+time*1.6))*pulse;
 #ifdef STARS
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 gl_PointSize=density*max(1.,3.*strength);
 #else
 vec4 mv=modelViewMatrix*vec4(anchor,1.);
 gl_Position=projectionMatrix*mv;
 local=position.xy*2.;
 float extent=clamp(density*strength*91./max(1.,-mv.z),4.,95.);
 gl_Position.xy+=local*extent*gl_Position.w/resolution;
 #endif
}
`,q=`
varying float energy;
#ifndef STARS
varying vec2 local;
#endif
void main(){
 #ifdef STARS
 float r=length(gl_PointCoord-.5)*2.;
 #else
 float r=length(local);
 #endif
 if(r>1.)discard;
 #ifdef STARS
 gl_FragColor=vec4(vec3(.69,.83,1.)*energy,pow(1.-r,1.6));
 #else
 float core=1.-smoothstep(.015,.21,r);
 vec3 c=mix(vec3(.045,.42,1.),vec3(1.45,1.55,1.65),core);
 gl_FragColor=vec4(c,(core+.7*exp(-r*4.5)) *min(energy*1.55,1.));
 #endif
 #include <colorspace_fragment>
}
`,he=`
attribute float phase;
attribute float strength;
varying float t;
varying float a;
void main(){
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 t=phase; a=strength;
}
`,me=`
varying float t;
varying float a;
uniform float time;
uniform float pulse;
void main(){
 float p=fract(t-time*.29);
 float head=exp(-p*24.);
 gl_FragColor=vec4(mix(vec3(.058,.48,1.),vec3(.79,1.,1.15),head),min(1.,(a+.8*head)*pulse));
 #include <colorspace_fragment>
}
`,$=[[9.08,7.4],[6.52,3.38],[12,8.52],[4.82,7.04],[5.6,-.19],[12.6,-8],[14.7,-17.45],[15.5,32.56],[8.48,-13.2],[6.34,5.62],[13.51,2.1],[11.86,13.15],[10.51,7.43],[12.1,15.06],[3.86,11.52],[5.35,-4.02],[6.13,1.21],[7.4,3.9],[6.45,7.5],[12.36,-1.5],[9.31,12.46],[16.97,7.99],[13.8,8.98],[10.3,9.84],[19.75,10.3],[4.05,9.7],[5.54,5.76],[9.9,8.9],[13.04,5.24],[8.49,4.54],[10.6,14.3],[24.1,4.1],[26.5,16.3],[30.04,31.24],[19.3,-.1],[6.1,10.2],[7.7,-2.1],[-4.32,15.3],[16.25,-.05],[8.99,1.14],[11.1,4.2],[15.2,13.7],[15.3,5.5],[9.3,2.6],[3.73,8.78],[7.75,8.51]];function K(n,t,r=10.012){const e=_.degToRad(90-n),l=_.degToRad(t+90);return new T().setFromSphericalCoords(r,e,l)}function Q(){let n=36;return()=>(n=n*16807%2147483647,n/2147483647)}function J(n,t,r){const e=new ae;return e.setAttribute("position",new z(new Float32Array(n),3)),e.setAttribute("strength",new z(new Float32Array(t),1)),e.setAttribute("phase",new z(new Float32Array(r),1)),e}function ve(n,t,r){const e=new ne;return e.setAttribute("position",new z(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),e.setIndex([0,1,2,2,3,0]),e.instanceCount=n.length,e.setAttribute("anchor",new B(new Float32Array(n.flatMap(l=>l.toArray())),3).setUsage(re)),e.setAttribute("strength",new B(new Float32Array(t),1)),e.setAttribute("phase",new B(new Float32Array(r),1)),e}function ge(n){const t=Q(),r=$.map(([s,u])=>K(s,u)),e=[[0,1],[0,2],[0,10],[0,11],[0,14],[0,4],[0,3],[0,20],[0,32],[0,33],[0,6],[0,17],[0,25],[0,24],[1,4],[1,9],[1,2],[1,19],[1,3],[2,11],[2,13],[2,28],[3,18],[3,25],[4,8],[4,15],[4,19],[4,16],[5,6],[5,10],[5,34],[5,15],[6,15],[7,13],[7,33],[8,5],[9,18],[10,28],[10,21],[10,42],[10,19],[11,13],[11,20],[12,23],[13,14],[13,32],[13,41],[14,25],[14,37],[15,36],[16,17],[16,39],[17,29],[19,38],[19,39],[20,30],[21,22],[21,24],[21,31],[22,41],[24,32],[25,35],[25,44],[26,1],[28,40],[29,40],[30,35],[31,34],[32,33],[36,4],[37,3],[38,10],[39,43],[45,35]],l=[],o=[],i=[],a=n?32:64,d=e.map(([s,u],x)=>{const v=r[s],g=r[u],m=v.distanceTo(g)*(.05+t()*.115),A=t(),p=[],b=x<14?.87:.44+.39*t();for(let y=0;y<=a;y++){const w=y/a,S=v.clone().lerp(g,w).setLength(10.012+4*w*(1-w)*m);p.push(S);for(let F=0;F<(y===0||y===a?1:2);F++)l.push(S.x,S.y,S.z),o.push(b),i.push(A+w)}return{curve:p,shift:A}}),h=r.concat(e.map(()=>new T));return{arcs:J(l,o,i),curves:d,nodes:ve(h,h.map((s,u)=>u===0?5:u<r.length?1.6+t()*1.76:1.1),h.map(()=>t()*6)),count:a}}function xe(n){const t=Q(),r=[],e=[],l=[];for(let o=0;o<(n?8200:24500);o++){const i=new T(t()*2-1,t()*2-1,-t()).normalize().multiplyScalar(55);r.push(i.x,i.y,i.z),e.push(.25+Math.pow(t(),4)*.9),l.push(t()*6)}return J(r,e,l)}const I={transparent:!0,depthWrite:!1,blending:oe};function U({low:n,active:t,background:r=!1}){const e=f.useMemo(()=>r?null:ge(n),[n,r]),l=f.useMemo(()=>r?xe(n):null,[n,r]),o=f.useMemo(()=>({time:{value:0},pulse:{value:1},density:{value:1},resolution:{value:new te}}),[]);f.useEffect(()=>()=>{e?.nodes.dispose(),e?.arcs.dispose(),l?.dispose()},[e,l]);const i=f.useRef(null);return L(({gl:a,clock:d})=>{if(!t)return;const h=d.elapsedTime;if(o.time.value=h,o.density.value=a.getPixelRatio(),o.pulse.value=r?1:1+Math.min(M.current*.19,1.2),e){a.getDrawingBufferSize(o.resolution.value);const s=e.nodes.getAttribute("anchor");e.curves.forEach(({curve:u,shift:x},v)=>{const g=u[Math.floor((h*.29+1-x)%1*e.count)];s.setXYZ($.length+v,g.x,g.y,g.z)}),s.needsUpdate=!0}else i.current&&(i.current.rotation.z=h*.0015)}),c.jsxs(c.Fragment,{children:[e&&c.jsx("lineSegments",{geometry:e.arcs,children:c.jsx("shaderMaterial",{...I,uniforms:o,vertexShader:he,fragmentShader:me})}),e&&c.jsx("mesh",{geometry:e.nodes,frustumCulled:!1,children:c.jsx("shaderMaterial",{...I,uniforms:o,vertexShader:X,fragmentShader:q})}),l&&c.jsx("points",{ref:i,geometry:l,frustumCulled:!1,children:c.jsx("shaderMaterial",{...I,defines:{STARS:1},uniforms:o,vertexShader:X,fragmentShader:q})})]})}const ye=Y.map(n=>K(n.latitude,n.longitude,10));function we(n){const t=H(i=>i.gl),[r,e]=f.useState(null),[l,o]=f.useState(null);return f.useEffect(()=>{let i=!1;const a=new ie().load("/portfolio-3d/textures/earth/atlas.webp",()=>{i||(a.colorSpace=W,a.anisotropy=Math.min(t.capabilities.getMaxAnisotropy(),8),e(a),V(84))},void 0,()=>{i||N()});return()=>{i=!0,a.dispose()}},[t]),f.useEffect(()=>{if(!r||n||t.capabilities.maxTextureSize<8192)return;let i=!1,a;return O(()=>import("./KTX2Loader-DGU8bNnF.js"),__vite__mapDeps([0,1])).then(async({KTX2Loader:d})=>{if(i)return;const h=new d().setTranscoderPath("/portfolio-3d/basis/").setWorkerLimit(1).detectSupport(t);try{const s=await h.loadAsync("/portfolio-3d/textures/earth/atlas.ktx2");if(i){s.dispose();return}s.anisotropy=Math.min(t.capabilities.getMaxAnisotropy(),8),s.colorSpace=W,a=s,o(s)}finally{h.dispose()}}).catch(()=>{}),()=>{i=!0,a?.dispose(),o(null)}},[r,t,n]),l??r}function be({active:n,low:t}){const r=we(t),e=f.useRef(null),l=f.useMemo(()=>new T,[]),o=f.useMemo(()=>({atlas:{value:r},time:{value:0},closing:{value:0}}),[r]),i=f.useRef(0);return L(({clock:a,camera:d,size:h})=>{if(!r||(i.current<2&&(i.current++,i.current===2&&document.fonts.ready.then(()=>V(100))),!n||!e.current))return;const s=a.elapsedTime;o.time.value=s,o.closing.value=E.getState().mode==="contact"?M.contact:0;const u=D.viewport,x=u?0:Math.max(0,1-M.current*.24);if(e.current.rotation.set(_.degToRad(R.latitude),_.degToRad(-R.longitude-90)+x*(.014*Math.sin(s*.068)+M.mouseX*.006),0,"XYZ"),u){d.updateMatrixWorld();for(const[v,g]of ye.entries()){const m=D.pins[v];if(!m)continue;l.copy(g).applyQuaternion(e.current.quaternion);const A=l.dot(d.position)>100;l.project(d);const p=Math.round((1+l.x)*h.width/2-u.left),b=Math.round((1-l.y)*h.height/2-u.top),y=!A||p<(v===1?94:38)||p>u.width-(v===2?94:38)||b<(v>=3?75:38)||b>u.height-(v===0?75:38);if(m.hidden!==y&&(m.hidden=y),!y){const w="translate("+p+"px, "+b+"px)";m.style.transform!==w&&(m.style.transform=w)}}}}),r?c.jsxs("group",{visible:n,children:[c.jsxs("mesh",{renderOrder:1,children:[c.jsx("sphereGeometry",{args:[87,48,32]}),c.jsx("shaderMaterial",{side:se,depthWrite:!1,uniforms:o,vertexShader:G,fragmentShader:pe})]}),c.jsx(U,{active:n,low:t,background:!0}),c.jsxs("group",{ref:e,children:[c.jsxs("mesh",{children:[c.jsx("sphereGeometry",{args:[10,t?192:384,t?128:256]}),c.jsx("shaderMaterial",{defines:t?{LITE:1}:{},uniforms:o,vertexShader:G,fragmentShader:de},t?"low":"full")]}),c.jsx(U,{active:n,low:t})]})]}):null}const Me=f.lazy(()=>O(()=>import("./Effects-KYONrhZ6.js"),__vite__mapDeps([2,3,4,5,1,6])));class je extends f.Component{state={error:!1};static getDerivedStateFromError(){return{error:!0}}componentDidCatch(){P({officeFailed:!0})}render(){return this.state.error?null:this.props.children}}function Se(){return f.useEffect(()=>{P({officeReady:!0,officeFailed:!1})},[]),null}function _e(){const n=H(r=>r.gl),t=f.useRef({time:0,frames:0});return f.useEffect(()=>{const r=l=>{l.preventDefault(),N()},e=n.domElement;return e.addEventListener("webglcontextlost",r),()=>e.removeEventListener("webglcontextlost",r)},[n]),L((r,e)=>{const{loaded:l,level:o}=E.getState();if(!l||document.hidden||o==="low"||e>1)return;const i=t.current;i.time+=e,i.frames++,i.time>=3.5&&(i.frames/i.time<(o==="high"?40:24)&&P({level:o==="high"?"medium":"low"}),i.frames=i.time=0)}),null}function ke(){const[n,t]=f.useState(),r=E(s=>s.mode),e=E(s=>s.level),l=E(s=>s.loaded),o=E(s=>s.panel),i=o?.kind==="project"||o?.kind==="object"&&(["lab","recruiter","gallery","notes"].includes(o.id)||o.id.startsWith("note/")),a=e==="low",d=r==="office",h=!l||r!=="paper"&&!i;return f.useEffect(()=>{if(V(45),!l&&!d)return;let s=!1;return O(()=>import("./Office-Bno60E8t.js"),__vite__mapDeps([7,3,4,5,1,6])).then(u=>{s||t(u)}).catch(()=>{s||P({officeFailed:!0})}),()=>{s=!0}},[l,d]),c.jsxs(ee,{camera:{fov:43,near:.015,far:160,position:[0,0,11.42]},gl:{antialias:!a,alpha:!1,powerPreference:"high-performance",toneMapping:le},shadows:a?!1:"percentage",frameloop:h?"always":"never",dpr:a?Math.min(1,Math.max(.65,Math.sqrt(66e4/(innerWidth*innerHeight)))):[.8,e==="high"?1.65:1.25],onCreated:()=>V(60),children:[c.jsx("color",{attach:"background",args:["#030712"]}),c.jsx(_e,{}),c.jsx(ue,{officeCamera:n?.officeCamera}),c.jsx(be,{active:!d&&h,low:a}),n&&c.jsx(je,{children:c.jsxs(f.Suspense,{fallback:null,children:[c.jsx("group",{visible:d,children:c.jsx(n.default,{active:d&&h,beat:M,focus:o?.kind==="object"?o.id:null,onSelect:s=>P({panel:{kind:"object",id:s}}),low:a})}),c.jsx(Se,{})]})}),e==="high"&&!d&&c.jsx(f.Suspense,{fallback:null,children:c.jsx(Me,{})})]})}export{ke as default};
