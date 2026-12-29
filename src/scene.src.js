import {
 WebGLRenderer,Scene,PerspectiveCamera,Group,Mesh,Points,InstancedMesh,Color,Vector3,Matrix4,Euler,Quaternion,CatmullRomCurve3,Shape,Fog,
 BufferGeometry,BufferAttribute,Float32BufferAttribute,PlaneGeometry,BoxGeometry,CylinderGeometry,ConeGeometry,SphereGeometry,IcosahedronGeometry,TorusGeometry,CapsuleGeometry,LatheGeometry,TubeGeometry,ExtrudeGeometry,CircleGeometry,Vector2,
 MeshStandardMaterial,MeshBasicMaterial,PointsMaterial,HemisphereLight,DirectionalLight,DoubleSide,CanvasTexture,SRGBColorSpace,AdditiveBlending,Sprite,SpriteMaterial
} from 'three';

const C={magenta:0xb53c7c,rose:0xe0699f,mint:0x7fe0d2,teal:0x1f8f88,peach:0xffc48c,cream:0xfff2dc,plum:0x4a2266,orange:0xf0704f,steel:0xd8cfe0,skin:0xe2996d,lilac:0xb978cf};
const cache={};
const mat=(c,o)=>o?new MeshStandardMaterial({color:c,roughness:.55,metalness:.05,...o}):(cache[c]??=new MeshStandardMaterial({color:c,roughness:.5,metalness:.08}));
function part(g,geo,c,x=0,y=0,z=0,rx=0,ry=0,rz=0,o){const m=new Mesh(geo,mat(c,o));m.position.set(x,y,z);m.rotation.set(rx,ry,rz);g.add(m);return m;}
const box=(w,h,d)=>new BoxGeometry(w,h,d),cyl=(a,b,h,n=28)=>new CylinderGeometry(a,b,h,n),ball=r=>new SphereGeometry(r,28,20),tor=(r,t,a)=>new TorusGeometry(r,t,14,40,a),cap=(r,l)=>new CapsuleGeometry(r,l,8,20);
const tube=(pts,r)=>new TubeGeometry(new CatmullRomCurve3(pts.map(p=>new Vector3(...p))),48,r,12);
const foot=(g,c,y)=>{const m=part(g,cap(.2,.62),c,.24,y,0,0,0,Math.PI/2);m.scale.set(.75,1,1.05);};

/* Low-poly therapy objects, each about two units tall and centred on the origin. */
const MODELS={
 'Orthosis'(g){part(g,cap(.21,1.15),C.skin,-.08,.28,0);foot(g,C.skin,-.62);
  part(g,new CylinderGeometry(.33,.27,1.35,32,1,true,Math.PI*.95,Math.PI*1.1),C.mint,-.08,.12,0,0,0,0,{side:DoubleSide});
  part(g,box(1.15,.08,.5),C.mint,.2,-.88,0);part(g,tor(.33,.045),C.magenta,-.08,.6,0,Math.PI/2);part(g,tor(.3,.045),C.magenta,-.08,-.2,0,Math.PI/2);},
 'Prosthesis'(g){part(g,new LatheGeometry([[.16,0],[.25,.15],[.33,.5],[.38,.95]].map(p=>new Vector2(...p)),32),C.magenta,-.1,.1,0,0,0,0,{side:DoubleSide});
  part(g,ball(.36),C.skin,-.1,1.02,0);part(g,cyl(.14,.14,.12),C.teal,-.1,.04,0);part(g,cyl(.07,.07,.72),C.steel,-.1,-.34,0);part(g,cyl(.12,.12,.1),C.teal,-.1,-.68,0);foot(g,C.cream,-.86);},
 'Modalitas'(g){part(g,box(1.25,.85,.6),C.cream,-.2,-.35,0);part(g,box(.75,.42,.03),C.plum,-.38,-.25,.31);part(g,cyl(.1,.1,.08),C.magenta,.2,-.2,.32,Math.PI/2);part(g,cyl(.1,.1,.08),C.mint,.2,-.5,.32,Math.PI/2);
  part(g,tube([[.4,-.1,0],[.85,.1,.1],[.75,.6,.1],[.3,.62,.1]],.035),C.plum);const h=new Group();part(h,cyl(.1,.13,.6),C.steel);part(h,cyl(.26,.26,.12),C.mint,0,-.36);h.position.set(.05,.68,.15);h.rotation.z=-.9;g.add(h);},
 'Exercise'(g){part(g,cyl(.09,.09,1.5),C.steel,0,0,0,0,0,Math.PI/2);for(const s of[-1,1]){part(g,cyl(.5,.5,.2),C.magenta,s*.55,0,0,0,0,Math.PI/2);part(g,cyl(.36,.36,.18),C.mint,s*.76,0,0,0,0,Math.PI/2);}g.rotation.z=.35;},
 'Alat Bantu Jalan'(g){for(const z of[-.35,.35]){part(g,tube([[-.6,-.95,z],[-.42,.5,z],[-.3,.72,z],[.3,.72,z],[.42,.5,z],[.6,-.95,z]],.05),C.steel);part(g,cap(.085,.42),C.magenta,0,.73,z,0,0,Math.PI/2);for(const s of[-1,1])part(g,cyl(.09,.1,.14),C.plum,s*.6,-.95,z);}
  part(g,cyl(.045,.045,.7),C.mint,-.47,.12,0,Math.PI/2);part(g,cyl(.045,.045,.7),C.mint,-.52,-.35,0,Math.PI/2);},
 'Kursi Roda'(g){for(const z of[-.42,.42]){part(g,tor(.55,.055),C.plum,-.15,-.3,z);part(g,tor(.44,.025),C.mint,-.15,-.3,z*1.12);for(let i=0;i<4;i++)part(g,cyl(.014,.014,1.06),C.steel,-.15,-.3,z,0,0,i*Math.PI/4);part(g,tor(.13,.045),C.plum,.62,-.74,z*.85);part(g,cap(.05,.55),C.cream,.05,.32,z,0,0,Math.PI/2);}
  part(g,box(.8,.13,.74),C.magenta,.08,-.02,0);part(g,box(.12,.95,.74),C.magenta,-.4,.5,0,0,0,.1);part(g,box(.34,.06,.6),C.teal,.72,-.62,0,0,0,.15);part(g,cyl(.04,.04,.68),C.steel,.52,-.3,0,0,0,.35);},
 'Terapi Okupasi'(g){part(g,box(1.7,.16,.8),C.peach,0,-.75,0);[[.5,C.magenta,-.55],[.8,C.mint,0],[1.1,C.orange,.55]].forEach(([h,c,x])=>{part(g,cyl(.05,.05,1.45),C.cream,x,0,0);for(let y=0;y<h;y+=.27)part(g,tor(.17,.09),c,x,-.57+y,0,Math.PI/2);});},
 'Skrining Menelan dan Feeding'(g){part(g,new CylinderGeometry(.5,.37,1.15,32,1,true),C.mint,0,-.3,0,0,0,0,{side:DoubleSide,transparent:true,opacity:.75});part(g,cyl(.44,.36,.75),C.rose,0,-.45,0);part(g,tor(.5,.035),C.cream,0,.28,0,Math.PI/2);part(g,cyl(.055,.055,1.6),C.orange,.18,.3,0,0,0,-.25);},
 'Prosedur Respirasi'(g){part(g,cyl(.09,.09,.75),C.cream,0,.6,0);for(const s of[-1,1]){const l=part(g,ball(.5),C.rose,s*.45,-.22,0,0,0,s*.2);l.scale.set(.72,1.35,.62);part(g,tube([[0,.3,0],[s*.16,.12,.1],[s*.36,-.05,.28]],.06),C.cream);}g.userData.breathe=true;},
 'Taping'(g){part(g,cyl(.72,.72,.42,40),C.magenta,0,0,0,Math.PI/2);part(g,cyl(.4,.4,.44,40),C.cream,0,0,0,Math.PI/2);part(g,cyl(.32,.32,.46,40),C.plum,0,0,0,Math.PI/2);part(g,box(1.1,.04,.42),C.rose,.55,-.7,0);},
 'Injeksi'(g){part(g,cyl(.24,.24,1,28),C.cream,0,.05,0,0,0,0,{transparent:true,opacity:.55});part(g,cyl(.2,.2,.55),C.mint,0,-.17,0);part(g,cyl(.07,.07,.75),C.steel,0,.68,0);part(g,cyl(.24,.24,.07),C.magenta,0,1.05,0);part(g,cyl(.38,.38,.06),C.magenta,0,.56,0);part(g,cyl(.09,.13,.16),C.magenta,0,-.52,0);part(g,cyl(.018,.006,.6),C.steel,0,-.88,0);g.rotation.z=-.6;},
 clipboard(g){part(g,box(1.2,1.6,.09),C.teal);part(g,box(1,1.32,.03),C.cream,0,-.06,.06);part(g,box(.5,.17,.1),C.steel,0,.76,.07);for(let i=0;i<4;i++){part(g,box(.12,.12,.03),i<3?C.magenta:C.peach,-.33,.4-i*.28,.09);part(g,box(.5,.055,.02),C.lilac,.1,.4-i*.28,.08);}},
 stopwatch(g){part(g,cyl(.75,.75,.24,44),C.magenta,0,-.12,0,Math.PI/2);part(g,cyl(.62,.62,.27,44),C.cream,0,-.12,0,Math.PI/2);part(g,cyl(.1,.1,.24),C.steel,0,.74,0);part(g,cyl(.16,.16,.12),C.mint,0,.9,0);for(let i=0;i<12;i++){const a=i*Math.PI/6;part(g,box(.04,.11,.02),C.plum,Math.sin(a)*.5,-.12+Math.cos(a)*.5,.14,0,0,-a);}
  const h=new Group();part(h,box(.05,.44,.03),C.orange,0,.2,0);h.position.set(0,-.12,.17);g.add(h);g.userData.hand=h;part(g,cyl(.06,.06,.06),C.plum,0,-.12,.17,Math.PI/2);},
 bars(g){part(g,box(1.8,.1,.7),C.cream,0,-.85,0);[[.6,C.mint],[1,C.magenta],[1.5,C.orange]].forEach(([h,c],i)=>part(g,box(.4,h,.4),c,(i-1)*.55,-.8+h/2,0));},
 disks(g){[C.magenta,C.lilac,C.mint].forEach((c,i)=>{part(g,cyl(.68,.68,.4,40),c,0,-.55+i*.5,0);part(g,tor(.68,.025),C.cream,0,-.35+i*.5,0,Math.PI/2);});},
 gear(g){const one=(r,n,c,x,y)=>{const w=new Group();part(w,cyl(r,r,.26,36),c,0,0,0,Math.PI/2);part(w,cyl(r*.4,r*.4,.3,28),C.cream,0,0,0,Math.PI/2);for(let i=0;i<n;i++){const a=i/n*Math.PI*2;part(w,box(r*.32,r*.36,.26),c,Math.sin(a)*r*1.08,Math.cos(a)*r*1.08,0,0,0,-a);}w.position.set(x,y,0);g.add(w);return w;};g.userData.gears=[one(.55,10,C.magenta,-.3,.15),one(.34,8,C.mint,.62,-.42)];},
 book(g){for(const s of[-1,1]){const p=new Group();part(p,box(.95,1.25,.07),C.magenta,s*.48,0,-.05);part(p,box(.86,1.14,.11),C.cream,s*.45,0,.02);for(let i=0;i<4;i++)part(p,box(.6,.05,.02),i?C.lilac:C.orange,s*.45,.34-i*.2,.085);p.rotation.y=-s*.35;g.add(p);}}
};
const DASH=['Orthosis','Prosthesis','Kursi Roda','Exercise','Modalitas','Prosedur Respirasi','Alat Bantu Jalan','Terapi Okupasi','Taping','Injeksi'];
const VIEW={dash:[0,'Orthosis'],all:[1,'clipboard'],learn:[2,'book'],exam:[3,'stopwatch'],results:[4,'bars'],data:[5,'disks'],settings:[6,'gear'],guide:[7,'book'],valid:[8,'clipboard']};

const ease=t=>1-Math.pow(1-t,4),smooth=t=>t*t*(3-2*t);
function seeded(a){return()=>(a=Math.imul(a^a>>>15,1|a),a=a+Math.imul(a^a>>>7,61|a)^a,((a^a>>>14)>>>0)/4294967296);}
function glowTexture(){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),r=x.createRadialGradient(64,64,4,64,64,64);r.addColorStop(0,'rgba(255,240,190,1)');r.addColorStop(.3,'rgba(255,190,110,.55)');r.addColorStop(1,'rgba(255,130,90,0)');x.fillStyle=r;x.fillRect(0,0,128,128);const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;return t;}
function ridge(rand,w,h,z,c,seed,seg){
 const g=new PlaneGeometry(w,h,seg,5),p=g.attributes.position;
 for(let i=0;i<p.count;i++){const x=p.getX(i),v=(p.getY(i)+h/2)/h;const top=.42+.3*Math.sin(x*.075+seed)+.17*Math.sin(x*.19+seed*2.3)+.08*Math.sin(x*.53+seed*4);p.setY(i,-2+v*h*Math.max(.12,top)+(v>0&&v<1?(rand()-.5)*.9:0));p.setX(i,x+(rand()-.5)*w/seg*.6);p.setZ(i,(1-v)*7+(rand()-.5)*2.2);}
 const flat=g.toNonIndexed();flat.computeVertexNormals();const m=new Mesh(flat,new MeshStandardMaterial({color:c,flatShading:true,roughness:1}));m.position.z=z;return m;
}

export function create(){
 const el=document.createElement('div');el.className='scene3d';el.setAttribute('aria-hidden','true');
 const renderer=new WebGLRenderer({antialias:true,powerPreference:'low-power'});
 el.append(renderer.domElement);renderer.outputColorSpace=SRGBColorSpace;
 const scene=new Scene(),cam=new PerspectiveCamera(30,2,.1,400),rand=seeded(83);
 scene.fog=new Fog(0xd9567a,45,190);scene.add(cam);

 // dusk sky: vertex-coloured dome
 const sky=new SphereGeometry(180,24,24),n=sky.attributes.position,col=[],stops=[[-.05,'#ffc27c'],[.05,'#ff9a5c'],[.13,'#ee6a5c'],[.24,'#b23f7e'],[.42,'#64297a'],[1,'#2c1646']].map(([a,c])=>[a,new Color(c)]);
 for(let i=0;i<n.count;i++){const y=n.getY(i)/180;let k=0;while(k<stops.length-2&&y>stops[k+1][0])k++;const c=stops[k][1].clone().lerp(stops[k+1][1],Math.min(1,Math.max(0,(y-stops[k][0])/(stops[k+1][0]-stops[k][0]))));col.push(c.r,c.g,c.b);}
 sky.setAttribute('color',new Float32BufferAttribute(col,3));scene.add(new Mesh(sky,new MeshBasicMaterial({vertexColors:true,side:1,fog:false})));
 const sun=new Mesh(new CircleGeometry(7,48),new MeshBasicMaterial({color:0xfff0b8,fog:false}));sun.position.set(26,13,-150);scene.add(sun);
 const glow=new Sprite(new SpriteMaterial({map:glowTexture(),blending:AdditiveBlending,depthWrite:false,fog:false,transparent:true}));glow.position.set(26,13,-149);glow.scale.setScalar(64);scene.add(glow);
 scene.add(ridge(rand,300,34,-120,0xa24b86,1.1,46),ridge(rand,240,22,-82,0x74346f,3.9,46),ridge(rand,190,12,-52,0x4c2358,5.7,48));

 const field=new Mesh(new PlaneGeometry(320,110),new MeshStandardMaterial({color:0x5e2a5a,roughness:1}));field.rotation.x=-Math.PI/2;field.position.set(0,-2,-65);scene.add(field);

 const clouds=new Group();for(let i=0;i<9;i++){const c=new Group(),m=new MeshStandardMaterial({color:[0xffb08a,0xf28a92,0xd9689c][i%3],flatShading:true,roughness:1,fog:false,emissive:0x7a2f58,emissiveIntensity:.35});for(let k=0;k<4;k++){const s=new Mesh(new IcosahedronGeometry(1.6+rand()*1.8,1),m);s.position.set(k*2.7-4+rand(),rand()*.9,rand()*2);s.scale.y=.42;c.add(s);}c.position.set(-90+i*23,24+rand()*17,-105+rand()*26);c.userData.v=.35+rand()*.5;clouds.add(c);}scene.add(clouds);

 const trees=new InstancedMesh(new ConeGeometry(.9,3.4,6),new MeshStandardMaterial({color:0x351a45,flatShading:true,roughness:1}),130),M=new Matrix4(),q=new Quaternion();
 for(let i=0;i<130;i++){const s=.6+rand()*.95;M.compose(new Vector3((rand()-.5)*120,-1.2+s,-24-rand()*18),q.setFromEuler(new Euler(0,rand()*6,0)),new Vector3(s,s,s));trees.setMatrixAt(i,M);}scene.add(trees);

 // the gym: window frame, floor and parallel bars that the opening shot travels past
 const gym=new Group(),frame=new MeshStandardMaterial({color:0x2c1738,roughness:.8});
 const bar=(w,h,x,y)=>{const m=new Mesh(box(w,h,.3),frame);m.position.set(x,y,-9);gym.add(m);};
 for(let x=-40;x<=40;x+=5)bar(.18,16,x,5);bar(90,.14,0,5.6);bar(90,.5,0,-1.5);bar(90,.5,0,13);
 const floor=new Mesh(new PlaneGeometry(90,40),new MeshStandardMaterial({color:0x9a4b5e,roughness:.45}));floor.rotation.x=-Math.PI/2;floor.position.set(0,-2.6,11);gym.add(floor);
 const wall=new Mesh(box(90,1.1,.2),new MeshStandardMaterial({color:0x5a2b52}));wall.position.set(0,-2.1,-9);gym.add(wall);
 for(const x of[-1.7,1.7]){const r=new Mesh(cyl(.09,.09,13),mat(C.mint));r.rotation.x=Math.PI/2;r.position.set(x,-.6,14);gym.add(r);for(const z of[9,14,19]){const p=new Mesh(cyl(.07,.07,2),mat(C.steel));p.position.set(x,-1.6,z);gym.add(p);}}
 scene.add(gym);

 const N=90,pos=new Float32Array(N*3);for(let i=0;i<N;i++)pos.set([(rand()-.5)*46,rand()*9-2,-7+rand()*12],i*3);
 const dust=new Points(new BufferGeometry().setAttribute('position',new BufferAttribute(pos,3)),new PointsMaterial({color:0xffe3a8,size:.055,transparent:true,opacity:.8,depthWrite:false}));scene.add(dust);

 const B=48,bp=new Float32Array(B*3),bv=[];for(let i=0;i<B;i++){const a=rand()*6.283,e=rand()*2-1,s=1.4+rand()*2.4;bv.push([Math.cos(a)*s*Math.sqrt(1-e*e),e*s+1.2,Math.sin(a)*s*Math.sqrt(1-e*e)]);}
 const burst=new Points(new BufferGeometry().setAttribute('position',new BufferAttribute(bp,3)),new PointsMaterial({color:C.mint,size:.12,transparent:true,opacity:0,depthWrite:false}));burst.frustumCulled=false;

 scene.add(new HemisphereLight(0xffd9c4,0x4a2266,1.5));
 const key=new DirectionalLight(0xfff1e0,2.1);key.position.set(-6,9,12);scene.add(key);
 const rim=new DirectionalLight(0xff9d5c,2.6);rim.position.set(14,7,-20);scene.add(rim);

 // foreground object rides with the camera so it keeps its place in every header
 const stage=new Group();stage.add(burst);cam.add(stage);
 const built={};function model(k){if(!MODELS[k])k='clipboard';if(!built[k]){const g=new Group(),inner=new Group();MODELS[k](inner);g.add(inner);g.userData.inner=inner;built[k]=g;}return[k,built[k]];}
 let now=null,nowKey='',old=null,swapAt=-9,view='dash',camX=0,fromX=0,toX=0,moveAt=-9,hop=-9,intro=null,W=0,H=0,t=0,last=0,cycle=0,cycleAt=0,held=false,raf=0,dead=false;
 function show(k){const[key,g]=model(k);if(key===nowKey)return;if(old)stage.remove(old);old=now;now=g;nowKey=key;swapAt=t;stage.add(now);}
 function layout(){
  const wide=W/H,phone=W<700,full=intro!==null;
  cam.aspect=wide;cam.fov=full?46:Math.min(46,2*Math.atan(Math.tan(.6)/Math.max(1,wide*.62))*57.3);cam.updateProjectionMatrix();
  const d=10,hh=Math.tan(cam.fov/114.6)*d,hw=hh*wide,dash=view==='dash';
  const size=hh*(dash?(phone?.46:.56):(phone?.3:.42));
  stage.scale.setScalar(size);stage.position.set(hw-size*(dash?(phone?1.5:2.3):(phone?3.7:5.2)),hh*(dash?(phone?.28:.06):(phone?.56:.16)),-d);
 }
 function size(w,h){w=Math.round(w);h=Math.round(h);if(!w||!h||(w===W&&h===H))return;W=w;H=h;renderer.setPixelRatio(Math.min(devicePixelRatio||1,intro?1.25:2));renderer.setSize(W,H,false);layout();}
 function draw(){
  const m=ease(Math.min(1,(t-moveAt)/1.3));camX=fromX+(toX-fromX)*m;
  const depth=intro?1-smooth(intro.k):0,sway=Math.sin(t*.22)*.25;
  cam.position.set(camX+sway*(1-depth),1.6+depth*.4,6+depth*22);cam.rotation.set(.1-depth*.06,(camX*-.006)+Math.sin(m*Math.PI)*(toX-fromX)*-.012,0);
  clouds.children.forEach(c=>{c.position.x+=c.userData.v*.016;if(c.position.x>110)c.position.x=-110;});
  glow.scale.setScalar(62+Math.sin(t*.8)*4);dust.rotation.y=Math.sin(t*.05)*.12;dust.position.y=Math.sin(t*.3)*.3;
  const s=Math.min(1,(t-swapAt)/.75),e=1+2.2*Math.pow(s-1,3)+1.2*Math.pow(s-1,2),j=Math.min(1,(t-hop)/.9);
  if(now){now.scale.setScalar(Math.max(.001,e)*(intro?smooth(Math.max(0,intro.k*2-1)):1)+.0001);now.rotation.set(.16,Math.sin(t*.55)*.55-.35+(1-ease(s))*4.6+(j<1?ease(j)*6.283:0),0);now.position.set(0,Math.sin(t*1.3)*.06+(j<1?Math.sin(j*Math.PI)*.45:0),0);
   const u=now.userData.inner.userData;if(u.hand)u.hand.rotation.z=-t*1.05;if(u.gears){u.gears[0].rotation.z=t*.5;u.gears[1].rotation.z=-t*.625;}if(u.breathe)now.userData.inner.scale.setScalar(1+Math.sin(t*1.6)*.045);}
  if(old){const o=Math.min(1,(t-swapAt)/.35);old.scale.setScalar(Math.max(.001,1-o));old.rotation.y+=.22;if(o>=1){stage.remove(old);old=null;}}
  if(j<1){for(let i=0;i<B;i++)bp.set([bv[i][0]*j,bv[i][1]*j-1.6*j*j,bv[i][2]*j],i*3);burst.geometry.attributes.position.needsUpdate=true;}burst.material.opacity=j<1?1-j:0;
  renderer.render(scene,cam);
 }
 function busy(){return intro||t-swapAt<.9||t-moveAt<1.4||t-hop<1;}
 function visible(){if(intro)return true;const p=el.parentElement;return !!p&&p.scrollTop<H&&!document.hidden;}
 function loop(ms){
  if(dead)return;raf=requestAnimationFrame(loop);
  const dt=(ms-last)/1000;if(!visible()){last=ms;return;}
  if(!busy()&&dt<.031)return; // idle scenery runs at about 30 fps to spare the battery
  last=ms;t+=Math.min(dt,.06);
  if(intro){intro.k=Math.min(1,intro.k+Math.min(dt,.06)/1.7);intro.step(intro.k);if(intro.k>=1){const f=intro.done;intro=null;f();W=0;fit();}}
  else if(view==='dash'&&!held&&t-cycleAt>4.5){cycleAt=t;cycle=(cycle+1)%DASH.length;show(DASH[cycle]);}
  draw();
 }
 function fit(){if(!intro&&el.parentElement)size(el.clientWidth,el.clientHeight);}
 new ResizeObserver(fit).observe(el);
 renderer.domElement.addEventListener('webglcontextlost',()=>{dead=true;cancelAnimationFrame(raf);el.remove();});
 raf=requestAnimationFrame(loop);
 return{
  el,
  set(v,k){const c=VIEW[v]||VIEW.dash;if(v!==view||moveAt<0){fromX=camX;toX=c[0]*3.4-13;moveAt=t;}if(v==='dash'&&v!==view){held=false;cycleAt=t;}view=v;if(W)layout();show(k||(v==='dash'?DASH[cycle]:c[1]));},
  preview(k){held=!!k;cycleAt=t;if(k)show(k);},
  pulse(){hop=t;},
  // full-screen flight through the gym that settles into the page header
  enter(rect){return new Promise(done=>{const w0=innerWidth,h0=innerHeight;el.classList.add('flying');document.body.append(el);
   intro={k:0,step(k){const e=smooth(Math.max(0,(k-.45)/.55)),l=rect.left*e,w=w0+(rect.width-w0)*e,h=h0+(rect.height-h0)*e;el.style.cssText='left:'+l+'px;top:0;width:'+w+'px;height:'+h+'px';size(w,h);},done(){el.classList.remove('flying');el.style.cssText='';done();}};intro.step(0);});},
  get dead(){return dead;},get model(){return nowKey;}
 };
}
