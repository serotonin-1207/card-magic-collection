import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
// 3D 소품: 동전, 주사위, 컵, 공, 고무줄, 메모지, 손, 연필, 클립, 지폐.
// 각 소품은 Group 하나이고, 원점은 소품의 가운데다. 장면은 위치(x, y, z)와 회전(rx, ry, rz)만 정한다.
import {
  BoxGeometry, CatmullRomCurve3, TubeGeometry, Vector3, PlaneGeometry,
  CapsuleGeometry,
  CircleGeometry,
  ConeGeometry,
  CylinderGeometry,
  DoubleSide,
  Group,
  Mesh,
  MeshStandardMaterial,
  SphereGeometry,
  TorusGeometry, TorusKnotGeometry,
} from 'three';

const canvas = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });

// 소품 크기(테이블 위에 놓일 때 가운데 높이). 장면에서 y를 정할 때 쓴다.
export const PROP_H = { coin: 0.011, die: 0.085, cup: 0.16, ball: 0.055, band: 0.012, note: 0.004, hand: 0.035, pencil: 0.018, clip: 0.003, bill: 0.002, rope: 0.014, cloth: 0.003, glass: 0.16 };

function coinCanvas(side, gold) {
  const c = canvas(256, 256);
  const g = c.getContext('2d');
  const tones = gold ? ['#976021','#ffe8a5','#d79b40','#fff0ad','#b27427'] : ['#777980','#fefefa','#afb4be','#fffdf0','#9499a3'];
  const metal = g.createLinearGradient(24, 20, 240, 230);
  tones.forEach((col,i)=>metal.addColorStop(i/4,col));
  g.fillStyle = metal;
  g.fillRect(0,0,256,256);
  g.translate(128,128);
  g.rotate(side==='t' ? Math.PI/2 : -Math.PI/2);
  g.strokeStyle = g.fillStyle = gold ? '#825018' : '#515563';
  for (const r of [100,118,125]) {
    g.beginPath();
    g.arc(0,0,r,0,Math.PI*2);
    g.lineWidth = r===118 ? 5 : 2;
    g.stroke();
  }
  for (let i=0;i<72;i++) {
    g.fillRect(-1.6,104,3.2,8);
    g.rotate(Math.PI/36);
  }
  g.shadowColor='#fff5d8';
  g.shadowOffsetY=3;
  if (side==='t') {
    g.font='bold 97px Georgia,serif';
    g.textAlign='center';
    g.fillText(gold?'500':'100',0,31);
  } else {
    // 돋을새김 초상과 월계수
    g.fill(new Path2D('M-46 56 Q-12 36 -22 15 C-67 -25 -33 -80 9 -63 Q42 -53 34 -21 L46 -4 L35 0 Q34 24 15 22 Q6 32 42 56 Z'));
    for (const sign of [-1,1]) {
      g.save();
      g.scale(sign,1);
      for (let i=0;i<9;i++) {
        g.beginPath();
        g.ellipse(76,-10,5,13,.45,0,Math.PI*2);
        g.fill();
        g.rotate(.23);
      }
      g.restore();
    }
  }
  return c;
}

const PIPS = { 1: [[64, 64]], 2: [[34, 34], [94, 94]], 3: [[34, 34], [64, 64], [94, 94]], 4: [[34, 34], [94, 34], [34, 94], [94, 94]], 5: [[34, 34], [94, 34], [64, 64], [34, 94], [94, 94]], 6: [[34, 30], [94, 30], [34, 64], [94, 64], [34, 98], [94, 98]] };
function dieCanvas(v) {
  const c = canvas(128, 128);
  const g = c.getContext('2d');
  g.fillStyle = '#fbf8f1';
  g.fillRect(0, 0, 128, 128);
  g.fillStyle = v === 1 ? '#c8263a' : '#2b2320';
  PIPS[v].forEach(([x, y]) => {
    g.beginPath();
    g.arc(x, y, v === 1 ? 17 : 12, 0, Math.PI * 2);
    g.fill();
  });
  return c;
}

function noteCanvas(txt, w, h) {
  // 긴 수식 한 줄 때문에 거대한 GPU 텍스처를 만들지 않는다.
  const c = canvas(Math.min(2048,Math.round(384 * w / h)), 384);
  const g = c.getContext('2d');
  g.fillStyle = '#fbf5e4';
  g.fillRect(0, 0, c.width, c.height);
  g.strokeStyle = '#e4d8b8';
  g.lineWidth = 8;
  g.strokeRect(4, 4, c.width - 8, c.height - 8);
  const lines = String(txt).split('\n');
  g.strokeStyle='#bb904e';
  g.lineWidth=3;
  g.strokeRect(13,13,c.width-26,c.height-26);
  for (const x of [14,c.width-14]) for (const y of [14,c.height-14]) {
    g.fillStyle='#956b30';
    g.beginPath(); g.arc(x,y,8,0,Math.PI*2); g.fill();
  }
  g.fillStyle = '#182c29';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  // 가장 긴 줄이 종이 너비의 85%를 넘지 않게 글자 크기를 정한다
  let size = Math.min(239, 280 / lines.length);
  g.font = `700 ${size}px "Gowun Batang", serif`;
  const widest = Math.max(...lines.map((l) => g.measureText(l).width));
  if (widest > c.width * 0.85) size *= (c.width * 0.85) / widest;
  g.font = `700 ${size}px "Gowun Batang", serif`;
  lines.forEach((l, i) => g.fillText(l, c.width / 2, c.height / 2 + (i - (lines.length - 1) / 2) * size * 1.15));
  return c;
}

function billCanvas(txt = '1000', color = '#9fc3d8') {
  const c = canvas(512, 240);
  const g = c.getContext('2d');
  g.fillStyle = color;
  g.fillRect(0, 0, 512, 240);
  g.strokeStyle = '#5f8aa3';
  g.lineWidth = 8;
  g.strokeRect(8, 8, 496, 224);
  g.fillStyle = 'rgba(255,255,255,0.4)';
  g.beginPath();
  g.arc(370, 120, 64, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle='#28495388';
  g.lineWidth=1.4;
  for (let i=0; i<36; i++) {
    g.beginPath(); g.ellipse(370,120,76,38,i*Math.PI/36,0,2*Math.PI); g.stroke();
  }
  g.strokeRect(17,17,478,206);
  g.fillStyle = '#2b2f3a';
  g.font = '700 72px "Gowun Batang", serif';
  g.fillText(txt, 60, 146);
  return c;
}

// 손: 손바닥이 위(+y)를 보고 손가락이 앞(-z)으로 뻗은 오른손. 왼손은 좌우를 뒤집는다.
function handGroup(skin, skinDark, side, mat) {
  const g = new Group();
  const inner = new Group();
  if (side === 'L') inner.scale.x = -1;
  g.add(inner);
  // 손목으로 갈수록 좁아지는 손바닥. 손등 중앙과 엄지두덩을 약간 볼록하게 만든다.
  const handShape = new RoundedBoxGeometry(.279,.078,.30,6,.038);
  const pos=handShape.attributes.position;
  for(let i=0;i<pos.count;i++){
    const z=pos.getZ(i), u=(z+.15)/.30, x=pos.getX(i), y=pos.getY(i);
    pos.setXYZ(i,x*(1-.28*u*u)+.011*u,y*(1.18-.22*(x/.14)**2),z+.016*(x/.14)**2);
  }
  handShape.computeVertexNormals();
  const palm = new Mesh(handShape, skin);
  palm.position.z=.016;
  inner.add(palm);
  const wrist = new Mesh(new CapsuleGeometry(.07,.096,5,12),skin);
  wrist.rotation.x=Math.PI/2;
  wrist.position.z=.202;
  wrist.scale.z=.7;
  inner.add(wrist);
  const cuff = new Mesh(new RoundedBoxGeometry(.184,.115,.069,3,.024),mat({color:'#fff4d9'}));
  cuff.position.set(0,-.005,.225);
  const jacket = new Mesh(new RoundedBoxGeometry(.21,.13,.097,3,.026),mat({color:'#1e2934'}));
  jacket.position.set(0,-.008,.295);
  const button = new Mesh(new SphereGeometry(.013,12,8),mat({color:'#ffcc6b',metalness:.4,roughness:.26}));
  button.position.set(.061,.055,.283);
  inner.add(cuff,jacket,button);
  const thenar = new Mesh(new SphereGeometry(.074,16,12),skinDark);
  thenar.scale.set(1,.65,1.37);
  thenar.position.set(-.084,.002,.045);
  inner.add(thenar);
  const nail=mat({color:'#eac2ac',roughness:.45});
  function nailAt(parent, z, y, size){
    const n=new Mesh(new RoundedBoxGeometry(size,.006,size*1.26,2,.003),nail);
    n.position.set(0,y,z);
    parent.add(n);
  }
  const fingers=[];
  // 마디마다 회전축을 앞 마디 끝에 연결한다.
  for (const [i,len] of [.188,.21,.195,.154].entries()) {
    let parent = inner;
    const chain=[];
    for (const [j,portion] of [.46,.31,.23].entries()) {
      const joint=new Group();
      if (!j) joint.position.set((i-1.5)*.068,.003,i===3?-.095:-.114);
      else joint.position.z=-len*(j===1?.46:.31);
      parent.add(joint);
      const segment=new Mesh(new CapsuleGeometry(.033-j*.002-(i===3?.003:0),len*portion,4,10), skin);
      segment.rotation.x=Math.PI/2;
      segment.position.z=-len*portion/2;
      joint.add(segment);
      if(j===2) nailAt(joint,-len*portion*.81,i===3?-.025:-.028,i===3?.031:.038);
      chain.push(joint);
      parent=joint;
    }
    fingers.push(chain);
  }
  const thumb = new Group();
  thumb.position.set(-.108,.008,.085);
  inner.add(thumb);
  const distal=new Group();
  distal.position.z=-.084;
  thumb.add(distal);
  for(const [parent,len,r] of [[thumb,.084,.038],[distal,.072,.033]]){
    const digit=new Mesh(new CapsuleGeometry(r,len,5,12),skin);
    digit.rotation.x=Math.PI/2;
    digit.position.z=-len/2;
    parent.add(digit);
  }
  nailAt(distal,-.055,-.032,.045);
  const sat=x=>Math.max(0,Math.min(1,x));
  const ease=x=>x*x*(3-2*x);
  // 약지와 소지부터 접고, 엄지는 손가락 뒤에 따라온다.
  g.userData.curl=(amount, pose='rest', load=0, trick='')=>{
    const v=sat(amount), hold=pose==='pinch', fist=pose==='fist';
    const roll=pose==='roll';
    fingers.forEach((chain,i)=>{
      const fold=trick==='nine-fingers' ? i===0 : trick==='binary-fingers' ? i===1||i===2 : true;
      const flex=fold && ease(sat((v-(3-i)*.056)/.832));
      const relaxed=[.048,.066,.095,.142][i];
      const grip=hold && !i ? .52 : fist ? .94 : 1;
      const touching=trick==='finger-multiply' && i===(side==='L'?2:1);
      const rock=roll ? .32*Math.exp(-((i-load)**2)*2.8) : 0;
      for(let k=0;k<3;k++) {
        const j=chain[k];
        const bend=trick==='finger-multiply' ? (touching ? .03 : .43) : relaxed*(1-flex)+grip*flex;
        j.rotation.x=[1.12,1.64,1.05][k]*bend + rock*(k?-.60:1);
        if(!k) {
          const cross=trick==='aristotle-illusion' ? [-.4,.4,0,0][i] : 0;
          j.rotation.y=(1.5-i)*.105*(1-flex)+cross;
          if(cross && i===0) j.rotation.x+=.31;
        }
      }
    });
    const u=['nine-fingers','binary-fingers'].includes(trick)?0:ease(sat((v-.17)/.83));
    thumb.position.set(-.099+.016*u,.006+.045*u,.076-.027*u);
    thumb.rotation.set(.16+.7*u,(hold ? .74:.92)-(hold ? .98:1.44)*u,-.66*u);
    distal.rotation.x=.12+.4*u;
    distal.rotation.y=-.12-.55*u;
    g.userData.grip=v;
  };
  g.userData.curl(0);
  return g;
}

// spec.kind에 맞는 Group을 만든다. keep은 정리할 자원을 모으고, texture는 캔버스를 텍스처로 바꾼다.
export function buildProp(spec, keep, texture) {
  const mat = (o) => keep(new MeshStandardMaterial({ roughness: 0.55, ...o }));
  const g = new Group();
  const add = (m) => { m.castShadow = true; m.receiveShadow = true; g.add(m); return m; };
  switch (spec.kind) {
    case 'coin': {
      const rim = mat({ color: spec.gold ? '#f1bb58' : '#d6d3cc', metalness: .48, roughness: .24 });
      for (const y of [-.01,.01]) {
        const bead=add(new Mesh(keep(new TorusGeometry(.124,.005,6,48)),rim));
        bead.rotation.x=Math.PI/2; bead.position.y=y;
      }
      add(new Mesh(keep(new CylinderGeometry(0.13, 0.13, 0.022, 40)), [rim, mat({ map: texture(coinCanvas('h', spec.gold)), metalness: .22, roughness: .37 }), mat({ map: texture(coinCanvas('t', spec.gold)), metalness: .22, roughness: .37 })]));
      break;
    }
    case 'die': {
      const faces = [3, 4, 1, 6, 2, 5].map((v) => mat({ map: texture(dieCanvas(v)), roughness: 0.27 }));
      add(new Mesh(keep(new RoundedBoxGeometry(.17,.17,.17,3,.022)), faces));
      break;
    }
    case 'cup': {
      const brass=mat({color:'#f4b657',metalness:.46,roughness:.27});
      for(const [y,r] of [[.156,.12],[-.155,.17],[-.073,.156],[.105,.13]]) {
        const lip=add(new Mesh(keep(new TorusGeometry(r,.006,8,48)),brass));
        lip.rotation.x=Math.PI/2; lip.position.y=y;
      }
      // 원통을 따라 번지는 길쭉한 반사광과 안쪽의 짙은 음영
      const lacquer=canvas(256,16), ctx=lacquer.getContext('2d');
      const highlight=ctx.createLinearGradient(0,0,256,0);
      for (const [t,c] of [[0,'#a9686c'],[.13,'#ffeee1'],[.21,'#bda3a1'],[.49,'#594946'],[.68,'#71535d'],[.87,'#ffe8ce'],[.92,'#fff8ea'],[1,'#a9686c']]) highlight.addColorStop(t,c);
      ctx.fillStyle=highlight; ctx.fillRect(0,0,256,16);
      const red = mat({ color: spec.color || '#c92e3a', map:texture(lacquer), side: DoubleSide, roughness: .26, metalness:.12 });
      add(new Mesh(keep(new CylinderGeometry(0.12, 0.17, 0.32, 32, 1, true)), red));
      const top = add(new Mesh(keep(new CircleGeometry(0.12, 32)), mat({ color: '#8e221b', side: DoubleSide })));
      top.rotation.x = -Math.PI / 2;
      top.position.y = 0.16;
      const stripe = add(new Mesh(keep(new TorusGeometry(0.152, 0.006, 6, 40)), mat({ color: '#e0a81c', metalness: 0.4 })));
      stripe.rotation.x = Math.PI / 2;
      stripe.position.y = -0.05;
      break;
    }
    case 'ball':
      if(['one-hand-knot','self-knot'].includes(spec.trick)){
        const tied=add(new Mesh(keep(new TorusKnotGeometry(.054,.021,90,10,2,3)),mat({color:spec.color||'#d9c49a'})));
        tied.rotation.x=-Math.PI/2;
        break;
      }
      add(new Mesh(keep(new SphereGeometry(0.055, 24, 16)), mat({ color: spec.color || '#d23a2e', roughness: 0.8 })));
      break;
    case 'band':
      if (spec.trick==='paddle-move') {
        const wrap=add(new Mesh(keep(new CylinderGeometry(.088,.088,.053,24)),mat({color:'#b7202e'})));
        wrap.rotation.z=Math.PI/2;
        for (const x of [-.03,.03]){
          const rim=add(new Mesh(keep(new TorusGeometry(.085,.008,8,24)),mat({color:'#ffe7ae'})));
          rim.position.x=x;rim.rotation.y=Math.PI/2;
        }
        break;
      }
      add(new Mesh(keep(new TorusGeometry(spec.r || 0.11, 0.012, 10, 48)), mat({ color: spec.color || '#e8892b', roughness: 0.7 })));
      break;
    case 'note': {
      if(spec.trick==='glass-rainbow' && spec.txt==='흰 종이')spec={...spec,txt:''};
      const w = spec.w || 0.46, h = spec.h || 0.28;
      const paper = mat({ color: '#efe6cf' });
      if(['newton-disk','benham-disk'].includes(spec.trick) && h>.23 && w<.92){
        const plate=canvas(256,256),ctx=plate.getContext('2d');
        const colors=spec.trick==='benham-disk'?['#161616','#fff6e4']:['#c83e4c','#fa9247','#fad05f','#44a872','#3da0ce','#4454aa','#85429e'];
        ctx.fillStyle='#fff9ed';ctx.fillRect(0,0,256,256);
        if(!String(spec.txt).includes('하얗')) for(let i=0;i<colors.length;i++){
          ctx.beginPath();ctx.moveTo(128,128);ctx.arc(128,128,127,i*Math.PI*2/colors.length,(i+1)*Math.PI*2/colors.length+.01);
          ctx.fillStyle=colors[i];ctx.fill();
        }
        ctx.fillStyle='#dab36b';ctx.beginPath();ctx.arc(128,128,13,0,Math.PI*2);ctx.fill();
        const disk=add(new Mesh(keep(new CylinderGeometry(.5,.5,.01,56)),[paper,mat({map:texture(plate)}),paper]));
        disk.scale.set(w,1,h);
        break;
      }
      if(spec.trick==='polarized-screen' && !spec.txt) {
        add(new Mesh(keep(new BoxGeometry(w,.009,h)),mat({color:'#10131a'})));
        break;
      }
      add(new Mesh(keep(new BoxGeometry(w, 0.008, h)), [paper, paper, mat({ map: texture(noteCanvas(spec.txt || '', w, h)), roughness: 0.8 }), paper, paper, paper]));
      break;
    }
    case 'hand': {
      const hand = handGroup(mat({ color: '#dba988', roughness: 0.75 }), mat({ color: '#d7a584', roughness: 0.75 }), spec.side, mat);
      hand.traverse((m) => { if (m.isMesh) { m.castShadow = true; keep(m.geometry); } });
      g.add(hand);
      g.userData = hand.userData;
      break;
    }
    case 'pencil': {
      const body = add(new Mesh(keep(new CylinderGeometry(0.018, 0.018, 0.5, 6)), mat({ color: '#f2c230' })));
      body.rotation.z = Math.PI / 2;
      const tip = add(new Mesh(keep(new ConeGeometry(0.018, 0.07, 6)), mat({ color: '#e9cfa3' })));
      tip.rotation.z = Math.PI / 2;
      tip.position.x = -0.285;
      for (const [x,r,h,color] of [[-.315,.006,.021,'#222124'],[.242,.02,.036,'#ced2d5']]) {
        const cap=add(new Mesh(keep(new CylinderGeometry(r,r,h,12)),mat({color})));
        cap.rotation.z=Math.PI/2; cap.position.x=x;
      }
      const eraser = add(new Mesh(keep(new CylinderGeometry(0.019, 0.019, 0.05, 12)), mat({ color: '#e58a9a' })));
      eraser.rotation.z = Math.PI / 2;
      eraser.position.x = 0.275;
      break;
    }
    case 'clip': {
      const curve = new CatmullRomCurve3([[-33,70],[-33,-45],[-27,-70],[0,-80],[27,-70],[33,-45],[33,52],[13,75],[-10,54],[-10,-40]].map(([x,z])=>new Vector3(x*.001,0,z*.001)));
      add(new Mesh(keep(new TubeGeometry(curve,48,.006,8,false)),mat({color:'#ecedea',metalness:.38,roughness:.27})));
      break;
    }
    case 'glass': {
      // 투명한 유리컵 (위가 열림). water면 물을 채운다.
      const glass = mat({ color: '#dcebf5', transparent: true, opacity: 0.28, roughness: 0.05, metalness: 0.1, side: DoubleSide, depthWrite: false });
      const organ=spec.trick==='bottle-organ';
      const depth=organ ? .065+.067*Number(spec.slot.slice(-1)) : .24;
      const surfaceY=depth-.15;
      for (const [y,r] of [[.16,.15],[-.15,.12],[surfaceY,.12+.088*depth]]) {
        if (y===surfaceY && !spec.water) continue;
        const edge=add(new Mesh(keep(new TorusGeometry(r,.004,6,40)),mat({ color:y===surfaceY?'#99deff':'#ddffff',transparent:true,opacity:.8 })));
        edge.position.y=y; edge.rotation.x=Math.PI/2; edge.castShadow=false;
      }
      const body = add(new Mesh(keep(new CylinderGeometry(0.15, 0.12, 0.32, 32, 1, true)), glass));
      body.castShadow = false;
      const base = add(new Mesh(keep(new CylinderGeometry(0.12, 0.12, 0.012, 32)), glass));
      base.position.y = -0.154;
      if (spec.trick==='density-tower'){
        ['#d77a32','#3e9dd3','#f4d64d'].forEach((color,i)=>{
          const layer=add(new Mesh(keep(new CylinderGeometry(.125+i*.009,.117+i*.009,.092,40)),mat({color,opacity:.66,transparent:true,depthWrite:false})));
          layer.position.y=-.099+i*.093;
          layer.castShadow=false;
        });
      } else if (spec.water) {
        const w = add(new Mesh(keep(new CylinderGeometry(.12+depth*.088, 0.12, depth, 32)), mat({ color: '#5aa0dc', transparent: true, opacity: organ ? .73 : .35, roughness: 0.1, depthWrite: false })));
        w.position.y = depth/2-.15;
        w.castShadow = false;
      }
      break;
    }
    case 'rope': {
      // 길이 len인 끈. x축을 따라 눕는다.
      const len = spec.len || 0.8;
      const cord=canvas(64,512), ctx=cord.getContext('2d');
      ctx.fillStyle='#eed7a3'; ctx.fillRect(0,0,64,512);
      ctx.strokeStyle='#966d40'; ctx.lineWidth=5;
      for (let i=-64;i<=512;i+=24) { ctx.beginPath(); ctx.moveTo(0,i); ctx.lineTo(64,i+48); ctx.stroke(); }
      const r = add(new Mesh(keep(new CylinderGeometry(.014,.014,len,16)),mat(spec.color ? {color:spec.color,roughness:.6} : {map:texture(cord),roughness:.87})));
      r.rotation.z = Math.PI / 2;
      // 장면에서 len을 바꾸면 길이 방향으로 늘이고 줄인다
      g.userData.rope = r;
      g.userData.ropeBase = len;
      g.userData.curLen = len;
      break;
    }
    case 'cloth': {
      // 손수건: 얇은 정사각형. 덮을 때는 높이(y)를 올려 물건 위에 둔다.
      const w = spec.w || 0.55;
      const c = canvas(256, 256);
      const g = c.getContext('2d');
      g.fillStyle = spec.color || '#2f6fa8';
      g.fillRect(0, 0, 256, 256);
      g.strokeStyle = 'rgba(255,255,255,0.35)';
      g.lineWidth = 8;
      [85, 171].forEach((p) => { g.beginPath(); g.moveTo(p, 0); g.lineTo(p, 256); g.moveTo(0, p); g.lineTo(256, p); g.stroke(); });
      const m = mat({ map: texture(c), roughness: 0.95, side: DoubleSide });
      g.strokeStyle='#fae5b2'; g.lineWidth=3;
      g.strokeRect(9,9,238,238); g.strokeRect(15,15,226,226);
      const sheet=keep(new PlaneGeometry(w,w,30,30).rotateX(-Math.PI/2));
      const points=sheet.attributes.position;
      for(let i=0;i<points.count;i++) {
        const a=points.getX(i)/w, b=points.getZ(i)/w;
        points.setY(i,.008*(1+Math.sin(26*a+3*Math.sin(6*b))*.7+.3*Math.cos(25*b+3*a)));
      }
      sheet.computeVertexNormals();
      add(new Mesh(sheet,m));
      break;
    }
    case 'bill': {
      const edge = mat({ color: spec.color || '#9fc3d8' });
      add(new Mesh(keep(new BoxGeometry(0.7, 0.004, 0.33)), [edge, edge, mat({ map: texture(billCanvas(spec.txt, spec.color)) }), edge, edge, edge]));
      break;
    }
    default:
      throw new Error(`모르는 소품 ${spec.kind}`);
  }
  if (spec.mark) {
    g.traverse((m) => {
      if (!m.isMesh) return;
      const set = (x) => { const c = keep(x.clone()); c.emissive.set('#6a4a12'); c.emissiveIntensity = 0.55; return c; };
      m.material = Array.isArray(m.material) ? m.material.map(set) : set(m.material);
    });
  }
  return g;
}
