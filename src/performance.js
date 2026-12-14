// 공연에서는 관객용 프레임만 읽는다. 해설의 숨은 카드·라벨은 공연 데이터에 섞지 않는다.
import {
  Color, DirectionalLight, Group, HemisphereLight, Mesh, MeshStandardMaterial, OrthographicCamera,
  PCFShadowMap, PlaneGeometry, Scene, ShadowMaterial, SRGBColorSpace, CanvasTexture, WebGLRenderer,
} from 'three';
import { cardGeometry, hwatuBackCanvas, hwatuCanvas } from './card3d.js';
import { buildProp } from './props3d.js';
import { direction, compose, visualFrame, gesture, handPose, delayOf } from './choreography.js';
import { dieRot, isHwatu } from './core3d.js';

const PI = Math.PI;
const WIDTH = .63 / .155;
const clamp = x => Math.max(0,Math.min(1,x));
const dims = {
  coin:[.26,.26,.03], die:[.17,.17,.17], cup:[.34,.34,.32], ball:[.11,.11,.11],
  band:[.244,.244,.024], note:[.46,.28,.008], hand:[.45,.61,.18], pencil:[.63,.036,.038],
  clip:[.076,.17,.012], bill:[.7,.33,.004], rope:[.8,.028,.028], cloth:[.55,.55,.017], glass:[.3,.3,.32],
};

// 화면의 위치와 글자 크기는 기존 장면의 백분율을 유지한다. 높이는 별도로 쌓고 투영을 보정한다.
export function blocking(frame, aspect, tilt, sizes) {
  const height = WIDTH / aspect, sin=Math.sin(tilt), cos=Math.cos(tilt);
  const result=[];
  for (const item of frame.cards) {
    const {p, id} = item;
    const [w,d,h] = p ? dims[p] : [.63,.88,.014];
    const [pw,ph] = p ? sizes[p] : [1,1.4];
    const s=item.s || 1;
    const width=(p==='coin' ? .91 : item.hw ? .84:1)*(item.pwp ? item.pwp*WIDTH/100 : pw*.63)*s;
    const depth=(item.php ? item.php*height/100 : ph*.63)*s;
    const sx=width/w;
    const solid = ['die','cup','glass','ball','coin'].includes(p);
    const sz = solid ? sx : depth/(d*sin);
    const sy = p==='rope' ? Math.min(sx,1.65) : sx;
    let x=(item.x-50)*WIDTH/100, y=(item.y-50)*height/100;
    // 두 손가락에 고무줄을 거는 동작은 손의 실제 마디 위치에 맞춘다.
    const hand = result.find(o=>o.item.p==='hand');
    const grip = hand && p==='band' && item.r===90 && item.s===.55;
    if (grip) {
      x=hand.x+Math.sign(x-hand.x)*hand.sx*.069;
      y=hand.y-hand.depth*.218;
    }
    let floor=.002;
    for (const old of result) {
      const overlap = p === 'coin' && old.item.p === 'coin' ? .4 : .47;
      if (Math.abs(x-old.x)<(width+old.width)*overlap && Math.abs(y-old.y)<(depth+old.depth)*overlap)
        floor=Math.max(floor,old.top);
    }
    const top=floor+h*sy;
    const level=(top+floor)/2;
    const z=(y+level*cos)/sin;
    let rx=0, rz=0;
    if (!p && (item.up || item.xr)) rx=PI;
    if (p==='coin' && item.side==='t' || p==='cup' && item.down===false) rx=PI;
    if (p==='band') rx=PI/2;
    if (p==='die') ({rx,rz}=dieRot(item.v||1));
    if (p==='glass' && item.r===180) rx=PI;
    const yaw=grip ? 0 : p==='glass' && item.r===180 ? 0 : -(item.r||0)*PI/180;
    result.push({id,item,width,depth,top,x,y,z,level,rx,rz,yaw,sx:grip ? 1.24 : sx,sy,sz:grip ? .56 : sz,closed:+!!item.closed});
  }
  return result;
}

export async function createPerformance(host, trick, signal, onFailure) {
  const art=globalThis.DeckArt;
  const d=direction(trick.id);
  const frames=[...trick.show,...trick.steps.flatMap(step=>step.frames)];
  const items=frames.flatMap(f=>f.cards);
  const multi=items.some(i=>i.blue);
  const hw=new Map();
  await Promise.all([...new Set(items.filter(i=>isHwatu(i.id)).map(i=>i.id))].map(async id=>hw.set(id,await hwatuCanvas(id))));
  signal.throwIfAborted();
  const renderer=new WebGLRenderer({alpha:true,antialias:true});
  const el=renderer.domElement;
  el.className='live-table';
  el.setAttribute('aria-hidden','true');
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=PCFShadowMap;
  renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));
  const scene=new Scene();
  const camera=new OrthographicCamera(-WIDTH/2,WIDTH/2,1,-1,.05,30);
  // 위에서는 숫자가 잘 보이고, 입체 소품은 낮은 카메라에서 옆면이 드러난다.
  const tilt=d.angle;
  camera.position.set(0,10*Math.sin(tilt),10*Math.cos(tilt));
  camera.lookAt(0,0,0);
  const sun=new DirectionalLight('#fff1d9',2.18);
  sun.position.set(-2.8,5,-1.5);
  sun.castShadow=true;
  sun.shadow.mapSize.set(1024,1024);
  sun.shadow.radius=3;
  sun.shadow.normalBias=.003;
  sun.shadow.bias=-.00035;
  Object.assign(sun.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:.2,far:14});
  const rim=new DirectionalLight('#e0f4ff',1.45);
  rim.position.set(2,1,2);
  scene.add(sun,rim,new HemisphereLight('#fff9ec','#b8b4aa',1.4));
  const resources=new Set();
  const keep=v=>(resources.add(v),v);
  const texture=c=>{
    const t=keep(new CanvasTexture(c));
    t.colorSpace=SRGBColorSpace;
    t.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
    return t;
  };
  const receiver=new Mesh(keep(new PlaneGeometry(12,12)),keep(new ShadowMaterial({opacity:.56,color:new Color('#00140c')})));
  receiver.rotation.x=-PI/2;
  receiver.receiveShadow=true;
  scene.add(receiver);
  const geo=keep(cardGeometry(.63,.014,.043)), hwGeo=keep(cardGeometry(.63,.014,.021));
  const materials=new Map(), objects=new Map();
  const surface=(key,draw)=>{
    if (!materials.has(key)) materials.set(key,keep(new MeshStandardMaterial({map:texture(draw()),roughness:.64})));
    return materials.get(key);
  };
  const edge=keep(new MeshStandardMaterial({color:'#c3a676',roughness:.78}));
  const hwEdge=keep(new MeshStandardMaterial({color:'#6b1015'}));
  const backArt=hwatuBackCanvas();
  const make=(item)=>{
    const {id,p,side,txt,gold,color,water}=item;
    // 글자·색이 바뀌는 소품은 새 표면을 쓰고, 회전과 크기는 기존 물체에서 보간한다.
    const key=JSON.stringify([id,p,p==='hand'?side:'',txt,gold,color,water,item.pwp,item.php]);
    let obj=objects.get(key);
    if (!obj) {
      const ratio = item.pwp && item.php ? item.pwp*aspect/item.php : .46/.28;
      const body=p ? buildProp({trick:trick.id,slot:id,kind:p,side,txt,gold,color,water,...(p==='note'?{w:.28*ratio,h:.28}:{})},keep,texture)
        : new Mesh(hw.has(id)?hwGeo:geo,[edge,edge,edge]);
      if (p==='note') body.scale.x=.46/(.28*ratio);
      body.castShadow=body.receiveShadow=true;
      const root=new Group();
      root.add(body); scene.add(root);
      obj={body,root};
      objects.set(key,obj);
    }
    if (!p) {
      const tone=item.blue?'blue':multi?'ruby':'emerald';
      const back=hw.has(id)||item.hw ? surface('hw',()=>backArt) : surface(tone,()=>art.back(tone));
      const style=item.strip?'strip':item.s<.7?'small':'';
      const face=hw.has(id) ? surface(id,()=>hw.get(id)) : item.up||item.xr ? surface(id+style,()=>art.face(id,style)) : obj.face || back;
      if (item.up||item.xr) obj.face=face;
      obj.body.material=[face,back,hw.has(id)||item.hw?hwEdge:edge];
    }
    return obj;
  };
  // 손이 따로 배치되지 않은 덱 장면에서는 실제로 이동하는 카드 가장자리를 짚는다.
  const guide=items.some(i=>!i.p) && !items.some(i=>i.p==='hand') &&
    ['cut','glide','rise','flip','snap','fan','pinch','deal','count','cascade'].includes(d.mode)
    ? buildProp({kind:'hand',side:'R'},keep,texture) : null;
  if (guide) { scene.add(guide); guide.scale.setScalar(.99); guide.visible=false; }
  let raf=0, last, aspect, active=true;
  let previous=new Map();
  function render(frame, instant=false, slow=false) {
    if (!active || !host.clientWidth || !host.clientHeight) return;
    cancelAnimationFrame(raf);
    const w=host.clientWidth, h=host.clientHeight;
    if (!last || w!==last.w || h!==last.h) {
      renderer.setSize(w,h,false);
      aspect=w/h;
      camera.top=WIDTH/aspect/2; camera.bottom=-camera.top;
      camera.updateProjectionMatrix();
    }
    const first=!last;
    if (last?.frame===frame && last.w===w && last.h===h) instant=true;
    last={w,h,frame};
    const next=new Map();
    objects.forEach(({root})=>root.visible=false);
    const poses=blocking(visualFrame(trick,frame),aspect,tilt,globalThis.CardUI.PROP_SIZE);
    compose(poses,d,WIDTH,WIDTH/aspect);
    // 비법 테두리도 보정된 물체와 같은 좌표에 둔다.
    for (const node of host.querySelectorAll('.pc')) {
      const b=poses.find(o=>o.id===node.dataset.id);
      const original=frame.cards.find(c=>c.id===node.dataset.id);
      node.classList.toggle('stage-replaced',!b && !!original);
      if (!b || !original) continue;
      node.style.setProperty('--dx',(50+b.x*100/WIDTH-original.x)+'%');
      node.style.setProperty('--dy',(50+b.y*aspect*100/WIDTH-original.y)+'%');
    }
    const moving=poses.map((to,i)=>{
      const obj=make(to.item);
      obj.root.visible=true;
      const origin = first && trick.id==='finger-multiply' && to.item.p==='hand' ? {...to,x:to.x*1.9} :
        first && !to.item.p ? {...to,x:0,z:.28,level:.26+i*.007,yaw:-.18} :
        to.item.p==='note' ? {...to,item:{...to.item,txt:null},level:to.level+.042} : to;
      const from=previous.get(to.id) || (first && to.id==='right0' && to.closed ? {...origin,closed:0} : to.item.hl ? {...origin,item:{...to.item,hl:false}} : origin);
      const delay=delayOf(d,to,i,poses.length);
      next.set(to.id,to);
      return {obj,from,to,delay};
    });
    const lead=guide && moving.filter(o=>!o.to.item.p && previous.has(o.to.id))
      .map(o=>({...o,dist:Math.hypot(o.from.x-o.to.x,o.from.z-o.to.z)+Math.abs(o.from.rx-o.to.rx)*.17}))
      .sort((a,b)=>b.dist-a.dist)[0];
    previous=next;
    const duration=instant || matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 :
      Math.min(Math.max(frame.mv||(['snap','switch'].includes(d.mode)?530:810),slow?1290:0),(frame.ms||2000)*.78*(slow?1.8:1));
    const start=performance.now();
    function draw(time) {
      let done=true;
      for(const {obj:{body,root},from:a,to:b,delay} of moving) {
        const t=duration?clamp(((time-start)/duration-delay)/(1-delay)):1;
        if(t<1) done=false;
        const u=d.mode==='drop' && b.item.p!=='hand' ? t*t : t;
        const k=u*u*(3-2*u), arc=Math.sin(k*PI);
        const mix=key=>a[key]+(b[key]-a[key])*k;
        const travel=Math.min(1,Math.hypot(a.x-b.x,a.z-b.z));
        const flip=Math.abs(a.rx-b.rx)>.5 || Math.abs(a.rz-b.rz)>.5;
        const delta=gesture(d,a,b,k,travel,flip);
        // 이동 중 가장자리가 빛을 받도록 손목으로 카드를 살짝 돌리듯 기울인다.
        const featured=b.item.hl && !a.item.hl && !b.item.strip;
        const tip=b.item.p?0:arc*((b.x-a.x)*.077 + (featured ? .19 : 0));
        const flourish=featured && ['coin','note',undefined].includes(b.item.p) ? .087*arc : 0;
        root.position.set(mix('x')+delta.x,mix('level')+delta.y+flourish,mix('z')+delta.z);
        root.rotation.y=mix('yaw')+delta.ry;
        root.scale.set(mix('sx'),mix('sy'),mix('sz'));
        root.scale.multiplyScalar(1+flourish);
        body.rotation.set(mix('rx')+delta.rx,0,mix('rz')+tip+delta.rz);
        const close=a.closed<b.closed ? clamp((t-.15)/.85) : clamp(t/.82);
        body.userData.curl?.(a.closed+(b.closed-a.closed)*close,handPose(d.mode),mix('roll'),trick.id);
      }
      if (guide) {
        const phase=duration ? clamp((time-start)/duration) : 1;
        guide.visible=lead?.dist>.31 && phase>0 && phase<1;
        if (guide.visible) {
          const contact=lead.obj.root.position;
          const reach=Math.min(1,phase*4,(1-phase)*4);
          const rest=1-reach*reach*(3-2*reach);
          const side=contact.x>1 ? -1:1;
          const edge=lead.to.depth*.45;
          guide.position.set(contact.x+side*(.12+rest*.18),contact.y+.27,
            contact.z+edge+.46+rest*(WIDTH/aspect+1));
          guide.rotation.set(-.06,-side*.23,PI,'YXZ');
          guide.userData.curl(.48*reach,'pinch');
        }
      }
      renderer.render(scene,camera);
      if(!done) raf=requestAnimationFrame(tick);
    }
    function tick(time) {
      try { draw(time); } catch { onFailure(); }
    }
    draw(start);
    if (!el.isConnected) host.prepend(el);
    host.classList.add('in-3d');
  }
  function destroy() {
    if(!active) return;
    active=false;
    cancelAnimationFrame(raf);
    el.removeEventListener('webglcontextlost',onFailure);
    host.classList.remove('in-3d');
    el.remove();
    resources.forEach(v=>v.dispose());
    sun.shadow.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
  }
  el.addEventListener('webglcontextlost',onFailure);
  signal.addEventListener('abort',destroy,{once:true});
  return {render,destroy,reset(){ previous.clear(); }};
}
