/*
 * The 3D models behind public/images/objects. Not part of the site: it is the source to change
 * and render again. Runs in a browser with three@0.170, three-gpu-pathtracer@0.0.23,
 * three-mesh-bvh@0.7.8 and Schibsted Grotesk as "Sch".
 *
 * 1. shoot({ w: 2400, h: 1200, focus: 0, only: 0, crop: [1160, 24, 1080, 1140] }) renders one object
 *    in the frame the site uses. `keep: "cap"` renders one moving part alone, `drop: ["cap"]` the rest.
 *    The parts are named cap, stamp, hand, sector and planet. The planet is rendered at t: { 3: 0.5 }.
 * 2. The same call with only: -1 gives the empty table, and with mask: true the outline.
 * 3. Denoise (Open Image Denoise), take the table out so only object and shadow are left, and trim.
 *    What was left of each part goes in `box` in src/features/stage/objects.ts, which also moves them.
 */
import * as T from "three";
import {WebGLPathTracer,GradientEquirectTexture} from "three-gpu-pathtracer";
import {RoundedBoxGeometry} from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
const C={ground:"#9db4c4",red:"#cf4327",ochre:"#efae3a",light:"#f3f1ea",dark:"#1f2a36",steel:"#c9d0d6"};
await document.fonts.load("600 20px Sch");await document.fonts.load("700 20px Sch");
const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.toneMapping=T.NoToneMapping;document.body.replaceChildren(r.domElement);
const m=(c,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:.5,side:2,...o});
const tex=(w,h,f)=>{const c=document.createElement("canvas");c.width=w;c.height=h;f(c.getContext("2d"),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
const lathe=(a,n=128)=>new T.LatheGeometry(a.map(p=>new T.Vector2(...p)),n);
/** Corner points of a rounded edge from angle a to b around (x,y). */
const arc=(x,y,q,a,b,n=8)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*Math.PI/180;return[x+q*Math.cos(t),y+q*Math.sin(t)]});
const plastic={roughness:.38};

const label=tex(3164,700,(g,w,h)=>{g.fillStyle=C.light;g.fillRect(0,0,w,h);g.fillStyle=C.ochre;g.fillRect(0,h-90,w,90);
  // the front is a quarter of the way round
  g.fillStyle=C.dark;g.textBaseline="alphabetic";const x=w*.25-290;g.font="700 150px Sch";g.letterSpacing="-5px";g.fillText("Collagen",x-6,215);g.letterSpacing="0px";g.font="600 58px Sch";g.fillText("Batch 24-031",x,315);g.fillText("Use by Mar 2027",x,385);
  const bars=[6,3,9,3,5,10,3,6,4,9,3,5,8,3,6,10,4,3,7,5,3,9];let b=x;bars.forEach((n,i)=>{if(i%2==0)g.fillRect(b,440,n*2.5,110);b+=n*2.5+7});});
const face=tex(1024,1024,(g,w)=>{g.fillStyle=C.light;g.fillRect(0,0,w,w);g.translate(w/2,w/2);g.fillStyle=C.dark;for(let i=0;i<60;i++){g.save();g.rotate(i/60*Math.PI*2);const L=i%5?22:52,B=i%5?5:12;g.fillRect(-B/2,-w*.475,B,L);g.restore()}
  g.font="600 92px Sch";g.textAlign="center";g.textBaseline="middle";for(const[n,a]of[[60,0],[15,90],[30,180],[45,270]]){const q=a*Math.PI/180;g.fillText(n,Math.sin(q)*w*.352,-Math.cos(q)*w*.352+6)}});
const saturn=tex(64,1024,(g,w,h)=>{const s=["#c98a2b","#dc9b34","#eab049","#e3a23a","#f0bd5f","#e7a93f","#f3c876","#eab049","#dd9c35","#efb955","#e2a03a","#d08f2d"];const e=[0,.12,.2,.27,.36,.43,.5,.57,.66,.72,.82,.9,1];const gr=g.createLinearGradient(0,0,0,h);s.forEach((c,i)=>{gr.addColorStop(Math.min(1,e[i]+.012),c);gr.addColorStop(Math.max(e[i],e[i+1]-.012),c)});g.fillStyle=gr;g.fillRect(0,0,w,h)});
const form=done=>tex(1200,780,(g,w,h)=>{g.fillStyle="#fbfaf6";g.fillRect(0,0,w,h);g.fillStyle="#c3cbd1";g.fillRect(90,100,520,34);g.fillRect(90,190,380,22);g.fillRect(90,240,440,22);g.fillRect(90,290,300,22);if(done){g.translate(810,420);g.rotate(-.12);g.strokeStyle=C.red;g.lineWidth=26;g.beginPath();g.arc(0,0,225,0,7);g.stroke();g.lineWidth=60;g.lineCap="butt";g.lineJoin="miter";g.beginPath();g.moveTo(-128,-2);g.lineTo(-32,98);g.lineTo(138,-108);g.stroke()}});

const add=(g,mat,p,x=0,y=0,z=0)=>{const e=new T.Mesh(g,mat);e.position.set(x,y,z);p.add(e);return e};
const ribs=(p,R,y,h,n,mat,d=.03)=>{for(let i=0;i<n;i++){const a=i/n*Math.PI*2,e=add(new RoundedBoxGeometry(d,h,d,2,d*.4),mat,p,Math.cos(a)*R,y,Math.sin(a)*R);e.rotation.y=-a}};

/** Each takes t from 0 (at rest) to 1 (it has done its thing). */
const OBJ={
 jar(o,t){const b=m(C.red,plastic);
  add(lathe([[0,.03],[.6,.03],...arc(.74,.1,.09,-90,0),[.83,1.62],...arc(.63,1.62,.2,0,72,14),[.52,1.86],[.5,1.88],[.5,2.02],[.44,2.02],[.44,1.5],[0,1.5]]),b,o);
  const g=new T.CylinderGeometry(.835,.835,1.16,128,1,true);add(g,m("#ffffff",{map:label,roughness:.62}),o,0,.88,0).rotation.y=-Math.PI/2+(window.face??.1);
  const cap=new T.Group();cap.name="cap";const l=1-(1-t)**2;cap.position.set(.0,1.9+l*.42,0);cap.rotation.y=l*2.2;cap.rotation.z=-l*.1;o.add(cap);const w=m(C.light,{roughness:.5});
  add(lathe([[0,.0],[.6,0],[.625,.025],[.625,.36],...arc(.575,.38,.05,0,90),[.5,.43],[.47,.415],[0,.415]]),w,cap);ribs(cap,.625,.19,.31,84,w,.022);
  const pills=[[.62,1.12,.35],[1.13,.86,-.75],[.16,1.42,-.18]];for(const[x,z,a]of pills){const c=new T.Group();c.position.set(x,.105,z);c.rotation.set(0,a,Math.PI/2);o.add(c);const s={roughness:.28};
   add(lathe([[0,-.3],...arc(0,-.2,.098,-90,0,10),[.098,.02],[0,.02]],48),m(C.light,s),c);add(lathe([[.098,-.05],[.105,-.045],...arc(0,.2,.105,0,90,10)],48),m(C.ochre,s),c)}},
 stamp(o,t){const s=new T.Group();s.name="stamp";
  // up, over to the paper, down, and back
  const k=(a,b)=>{const u=Math.min(1,Math.max(0,(t-a)/(b-a)));return u*u*(3-2*u)};const over=k(.08,.36)-k(.62,.95),up=k(0,.22)-k(.32,.46)+k(.54,.7)-k(.82,1);
  s.position.set(over*.3,up*.75+over*.02,over*1.42);s.rotation.y=-.42+over*.3;o.add(s);
  add(new RoundedBoxGeometry(1.5,.1,1,4,.03),m("#7e2a1a",{roughness:.8}),s,0,.05,0);add(new RoundedBoxGeometry(1.58,.34,1.08,8,.07),m(C.dark,{roughness:.42}),s,0,.27,0);
  add(lathe([[0,.43],[.3,.43],[.31,.45],[.31,.52],[.29,.54],[0,.54]]),m(C.steel,{metalness:1,roughness:.3}),s);
  const pr=new T.CatmullRomCurve3([[.25,.53],[.2,.68],[.155,.88],[.17,1.08],[.27,1.3],[.375,1.5],[.4,1.68],[.33,1.86],[.17,1.96],[0,1.98]].map(p=>new T.Vector3(p[0],p[1],0))).getPoints(60).map(p=>[Math.max(0,p.x),p.y]);add(lathe(pr),m(C.red,plastic),s);
  const pa=add(new RoundedBoxGeometry(1.75,.024,1.14,2,.01),m("#fbfaf6",{roughness:.85}),o,.2,.012,1.5);pa.rotation.y=-.1;const q=add(new T.PlaneGeometry(1.72,1.11),m("#ffffff",{map:form(t>.45),roughness:.85}),o,.2,.0255,1.5);q.rotation.set(-Math.PI/2,0,-.1)},
 watch(o,t){const f=new T.Group();f.position.set(0,1.0,0);f.rotation.x=-.2;o.add(f);const metal=m(C.dark,{roughness:.36});
  const body=add(lathe([[0,-.17],[.82,-.17],...arc(.86,-.07,.1,-90,0),...arc(.86,.1,.1,0,90),[.88,.19],[.86,.14],[0,.14]]),metal,f);body.rotation.x=Math.PI/2;
  add(new T.CircleGeometry(.865,128),m("#ffffff",{map:face,roughness:.7}),f,0,0,.15);
  const a=(.33+t*.5)*Math.PI*2;const sh=new T.Shape();sh.moveTo(0,0);sh.absarc(0,0,.44,Math.PI/2,Math.PI/2-Math.min(Math.max(a,.01),6.28),true);sh.lineTo(0,0);add(new T.ShapeGeometry(sh,96),m(C.ochre,{roughness:.7}),f,0,0,.153).name="sector";
  const hand=new T.Group();hand.name="hand";hand.rotation.z=-a;hand.position.z=.185;f.add(hand);const hs=new T.Shape();hs.moveTo(-.028,-.17);hs.lineTo(.028,-.17);hs.lineTo(.011,.76);hs.lineTo(-.011,.76);hs.closePath();add(new T.ExtrudeGeometry(hs,{depth:.014,bevelEnabled:false}),m(C.red,{roughness:.5}),hand);
  const hub=add(new T.CylinderGeometry(.058,.058,.05,48),m(C.red),f,0,0,.2);hub.rotation.x=Math.PI/2;hub.name="hand";
  const press=Math.sin(Math.min(1,t*5)*Math.PI)*.05;add(new T.CylinderGeometry(.12,.15,.12,48),metal,f,0,1.0,.02);add(new T.CylinderGeometry(.075,.075,.2,32),m(C.steel,{metalness:1,roughness:.3}),f,0,1.1,.02);
  const cr=new T.Group();cr.position.set(0,1.24-press,.02);f.add(cr);add(lathe([[0,-.09],[.17,-.09],[.185,-.075],[.185,.07],[.165,.09],[0,.09]]),m(C.red,plastic),cr);ribs(cr,.185,0,.13,36,m(C.red,plastic),.018);
  const sd=new T.Group();sd.rotation.z=-.72;f.add(sd);add(new T.CylinderGeometry(.05,.05,.16,32),m(C.steel,{metalness:1,roughness:.3}),sd,0,1.02,.02);add(new T.CylinderGeometry(.085,.085,.1,40),metal,sd,0,1.12,.02);
  // a foot behind, so it doesn't balance on its edge
  add(new RoundedBoxGeometry(.7,.1,.7,4,.03),metal,o,0,.05,-.28)},
 planet(o,t){const e=t*t*(3-2*t);const tilt=new T.Group();tilt.name="planet";tilt.position.y=1.38;tilt.rotation.set(.3-e*.05,0,-.36+e*.5);o.add(tilt);
  add(new T.SphereGeometry(.78,128,96),m("#ffffff",{map:saturn,roughness:.55}),tilt);
  for(const[a,b,c]of[[.98,1.16,C.light],[1.175,1.25,C.steel],[1.29,1.48,C.red]])add(lathe([[a,-.012],[b,-.012],[b,.012],[a,.012],[a,-.012]],200),m(c,{roughness:.5}),tilt);
  const k=m(C.dark,{roughness:.36});add(lathe([[0,0],...arc(.5,.04,.04,-90,90),[.2,.11],[.09,.16],[.05,.28],[.045,.66],[0,.66]]),k,o)}
 ,eggs(o){const f=new T.Group();f.position.set(.05,.89,0);f.rotation.y=.5;o.add(f);const steel=m(C.steel,{metalness:1,roughness:.28});
  const rod=add(new T.CylinderGeometry(.085,.085,2.6,48),steel,f);rod.rotation.z=Math.PI/2;
  const grip=add(lathe([[0,-.72],[.14,-.72],...arc(.14,-.69,.03,-90,0),[.15,-.4],[.18,0],[.15,.4],...arc(.14,.69,.03,0,90),[0,.72]]),m(C.red,plastic),f);grip.rotation.z=Math.PI/2;
  const white=(R,seed)=>{const p=Array.from({length:14},(_,i)=>{const a=i/14*Math.PI*2,k=R*(1+.075*Math.sin(a*3+seed)+.05*Math.sin(a*5+seed*2.3));return new T.Vector2(Math.cos(a)*k,Math.sin(a)*k)});const s=new T.Shape(new T.CatmullRomCurve3(p.map(q=>new T.Vector3(q.x,q.y,0)),true).getPoints(160).map(q=>new T.Vector2(q.x,q.y)));return new T.ExtrudeGeometry(s,{depth:.05,bevelEnabled:true,bevelThickness:.06,bevelSize:.07,bevelSegments:8})};
  for(const[x,R,seed]of[[-1.2,.78,1],[-.92,.55,2.4],[.92,.55,4],[1.2,.78,5.2]]){const side=Math.sign(x),e=new T.Group();e.position.x=x;e.rotation.y=side*Math.PI/2;f.add(e);add(white(R,seed),m("#f0ece1",{roughness:.34}),e,0,0,-.025);
   const y=add(new T.SphereGeometry(R*.42,64,48),m(C.ochre,{roughness:.22}),e,.04,.03,.07);y.scale.z=.62}}};
const NAMES=Object.keys(OBJ);
const X={wide:[[-4.35,0],[-1.55,0],[1.45,0],[4.3,0],null],tall:[[-1.25,-2.6],[1.1,-2.6],[-1.25,3],[1.25,3]]};

let pt;
/** Renders one picture and returns it as a data URL. */
window.shoot=async({mask,keep,drop,w,h,n=60,view="wide",focus,only,t={},crop,k})=>{
 window.face=focus===undefined?.02:-.14;const s=new T.Scene();const env=new GradientEquirectTexture();env.topColor.set(0xffffff);env.bottomColor.set(0xdfe8ee);env.update();s.environment=env;s.environmentIntensity=.82;s.background=new T.Color(C.ground);
 const l=new T.RectAreaLight(0xffffff,34,3.2,3.2);l.position.set(-7,8.5,6.5);l.lookAt(0,.8,0);s.add(l);
 const pts=[[14,0]];for(let i=0;i<=40;i++){const a=i/40*Math.PI/2;pts.push([-7-3*Math.sin(a),3-3*Math.cos(a)])}pts.push([-10,30]);const v=[],ix=[];pts.forEach(([z,y],i)=>{v.push(-40,y,z,40,y,z);if(i)ix.push(2*i-2,2*i-1,2*i,2*i-1,2*i+1,2*i)});const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(v,3));g.setAttribute("uv",new T.Float32BufferAttribute(new Float32Array(v.length/3*2),2));g.setIndex(ix);g.computeVertexNormals();s.add(new T.Mesh(g,m(C.ground,{roughness:.95})));
 const P=focus!==undefined?NAMES.map((_,i)=>i===focus?[0,0]:null):X[view],K=focus===undefined&&view==="tall"?.78:1;
 NAMES.forEach((name,i)=>{if(!P[i]||(only!==undefined&&only!==i))return;const o=new T.Group();o.position.set(P[i][0],0,P[i][1]);o.scale.setScalar(K);OBJ[name](o,t[i]||0);if(keep==="hand")o.children[0].children.filter(c=>c.name!=="hand").forEach(c=>c.parent.remove(c)),o.children.slice(1).forEach(c=>o.remove(c));else if(keep)o.children.filter(c=>c.name!==keep).forEach(c=>o.remove(c));if(drop)[...o.children,...o.children.flatMap(c=>c.children)].filter(c=>drop.includes(c.name)).forEach(c=>c.parent.remove(c));s.add(o)});
 const cam=new T.PerspectiveCamera(24,w/h,.1,100);
 if(focus!==undefined){const right=w>h?1.55:0;cam.position.set(-right,2.9,w>h?9.6:11.5);cam.lookAt(-right,w>h?1.12:1.9,0)}else if(view==="tall"){cam.fov=30;cam.position.set(0,13,21);cam.lookAt(0,2.2,0)}else{cam.position.set(0,4.8,18.6);cam.lookAt(0,2.12,0)}
 if(crop)cam.setViewOffset(w,h,...crop);cam.updateProjectionMatrix();cam.updateMatrixWorld(true);s.updateMatrixWorld(true);
 if(mask){s.environment=null;s.background=new T.Color(0);s.traverse(e=>{if(e.isMesh){e.material=new T.MeshBasicMaterial({color:e.parent===s?0x000000:0xffffff,side:2});if(e.parent===s)e.visible=false}});r.outputColorSpace=T.LinearSRGBColorSpace;r.setPixelRatio(2);r.setSize(crop?crop[2]:w,crop?crop[3]:h);r.render(s,cam);const d=r.domElement.toDataURL("image/png");r.outputColorSpace=T.SRGBColorSpace;return d}
 const W=crop?crop[2]:w,H=crop?crop[3]:h;r.setPixelRatio(k||1);r.setSize(W,H);if(!pt){pt=new WebGLPathTracer(r);pt.bounces=5;pt.minSamples=1;pt.fadeDuration=0;pt.renderDelay=0;pt.rasterizeScene=false;pt.filterGlossyFactor=.6;pt.tiles.set(1,1)}
 pt.setScene(s,cam);pt.reset();while(pt.samples<n){pt.renderSample();await new Promise(requestAnimationFrame)}
 window.lab=P.map(p=>{if(!p)return null;const q=new T.Vector3(p[0],0,p[1]).project(cam);return[(q.x+1)*50,(1-q.y)*50]});
 return r.domElement.toDataURL("image/png")};
document.title="ready";
