// 3D 소품: 동전, 주사위, 컵, 공, 고무줄, 메모지, 손, 연필, 클립, 지폐.
// 각 소품은 Group 하나이고, 원점은 소품의 가운데다. 장면은 위치(x, y, z)와 회전(rx, ry, rz)만 정한다.
import {
  BoxGeometry,
  CapsuleGeometry,
  CircleGeometry,
  ConeGeometry,
  CylinderGeometry,
  DoubleSide,
  Group,
  Mesh,
  MeshStandardMaterial,
  SphereGeometry,
  TorusGeometry,
} from 'three';

const canvas = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });

// 소품 크기(테이블 위에 놓일 때 가운데 높이). 장면에서 y를 정할 때 쓴다.
export const PROP_H = { coin: 0.011, die: 0.085, cup: 0.16, ball: 0.055, band: 0.012, note: 0.004, hand: 0.035, pencil: 0.018, clip: 0.003, bill: 0.002, rope: 0.014, cloth: 0.003, glass: 0.16 };

function coinCanvas(side, gold) {
  const c = canvas(256, 256);
  const g = c.getContext('2d');
  const fill = gold ? '#d8b25a' : '#d6d2c8';
  const rim = gold ? '#8f6d22' : '#7f7a70';
  g.fillStyle = fill;
  g.fillRect(0, 0, 256, 256);
  g.strokeStyle = rim;
  g.lineWidth = 6;
  g.setLineDash([6, 6]);
  g.beginPath();
  g.arc(128, 128, 104, 0, Math.PI * 2);
  g.stroke();
  g.setLineDash([]);
  g.fillStyle = rim;
  if (side === 't') {
    g.font = '700 84px "Gowun Batang", serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(gold ? '500' : '100', 128, 134);
  } else {
    g.beginPath();
    g.arc(128, 96, 32, 0, Math.PI * 2);
    g.fill();
    g.beginPath();
    g.moveTo(66, 196);
    g.quadraticCurveTo(128, 112, 190, 196);
    g.closePath();
    g.fill();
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
  const c = canvas(Math.round(512 * w / h), 512);
  const g = c.getContext('2d');
  g.fillStyle = '#fbf5e4';
  g.fillRect(0, 0, c.width, c.height);
  g.strokeStyle = '#e4d8b8';
  g.lineWidth = 8;
  g.strokeRect(4, 4, c.width - 8, c.height - 8);
  const lines = String(txt).split('\n');
  g.fillStyle = '#2b2320';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  // 가장 긴 줄이 종이 너비의 85%를 넘지 않게 글자 크기를 정한다
  let size = Math.min(300, 420 / lines.length);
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
  g.fillStyle = '#2b2f3a';
  g.font = '700 72px "Gowun Batang", serif';
  g.fillText(txt, 60, 146);
  return c;
}

// 손: 손바닥이 위(+y)를 보고 손가락이 앞(-z)으로 뻗은 오른손. 왼손은 좌우를 뒤집는다.
function handGroup(skin, skinDark, side) {
  const g = new Group();
  const inner = new Group();
  if (side === 'L') inner.scale.x = -1;
  g.add(inner);
  const palm = new Mesh(new BoxGeometry(0.3, 0.07, 0.3), skin);
  palm.position.z = 0.02;
  inner.add(palm);
  const wrist = new Mesh(new CapsuleGeometry(0.075, 0.12, 6, 12), skin);
  wrist.rotation.x = Math.PI / 2;
  wrist.position.z = 0.24;
  inner.add(wrist);
  const open = new Group();
  [[-0.105, 0.15], [-0.035, 0.18], [0.035, 0.17], [0.1, 0.13]].forEach(([x, len]) => {
    const f = new Mesh(new CapsuleGeometry(0.028, len, 6, 10), skin);
    f.rotation.x = Math.PI / 2;
    f.position.set(x, 0, -0.13 - len / 2);
    open.add(f);
  });
  const thumbO = new Mesh(new CapsuleGeometry(0.032, 0.12, 6, 10), skinDark);
  thumbO.rotation.set(Math.PI / 2, 0, -0.9);
  thumbO.position.set(-0.2, 0, -0.02);
  open.add(thumbO);
  const closed = new Group();
  const knuckles = new Mesh(new CapsuleGeometry(0.06, 0.2, 6, 12), skin);
  knuckles.rotation.z = Math.PI / 2;
  knuckles.position.set(0, 0.04, -0.15);
  closed.add(knuckles);
  const thumbC = new Mesh(new CapsuleGeometry(0.032, 0.1, 6, 10), skinDark);
  thumbC.rotation.set(Math.PI / 2, 0, 0.5);
  thumbC.position.set(-0.12, 0.08, -0.09);
  closed.add(thumbC);
  inner.add(open, closed);
  g.userData.open = open;
  g.userData.closed = closed;
  return g;
}

// spec.kind에 맞는 Group을 만든다. keep은 정리할 자원을 모으고, texture는 캔버스를 텍스처로 바꾼다.
export function buildProp(spec, keep, texture) {
  const mat = (o) => keep(new MeshStandardMaterial({ roughness: 0.55, ...o }));
  const g = new Group();
  const add = (m) => { m.castShadow = true; m.receiveShadow = true; g.add(m); return m; };
  switch (spec.kind) {
    case 'coin': {
      const rim = mat({ color: spec.gold ? '#b8913a' : '#a9a49a', metalness: 0.6, roughness: 0.35 });
      add(new Mesh(keep(new CylinderGeometry(0.13, 0.13, 0.022, 40)), [rim, mat({ map: texture(coinCanvas('h', spec.gold)), metalness: 0.4, roughness: 0.4 }), mat({ map: texture(coinCanvas('t', spec.gold)), metalness: 0.4, roughness: 0.4 })]));
      break;
    }
    case 'die': {
      const faces = [3, 4, 1, 6, 2, 5].map((v) => mat({ map: texture(dieCanvas(v)), roughness: 0.4 }));
      add(new Mesh(keep(new BoxGeometry(0.17, 0.17, 0.17)), faces));
      break;
    }
    case 'cup': {
      const red = mat({ color: spec.color || '#b8322a', side: DoubleSide, roughness: 0.45 });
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
      add(new Mesh(keep(new SphereGeometry(0.055, 24, 16)), mat({ color: spec.color || '#d23a2e', roughness: 0.8 })));
      break;
    case 'band':
      add(new Mesh(keep(new TorusGeometry(spec.r || 0.11, 0.012, 10, 48)), mat({ color: spec.color || '#e8892b', roughness: 0.7 })));
      break;
    case 'note': {
      const w = spec.w || 0.46, h = spec.h || 0.28;
      const paper = mat({ color: '#efe6cf' });
      add(new Mesh(keep(new BoxGeometry(w, 0.008, h)), [paper, paper, mat({ map: texture(noteCanvas(spec.txt || '', w, h)), roughness: 0.8 }), paper, paper, paper]));
      break;
    }
    case 'hand': {
      const hand = handGroup(mat({ color: '#e5b48a', roughness: 0.75 }), mat({ color: '#d9a77c', roughness: 0.75 }), spec.side);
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
      const eraser = add(new Mesh(keep(new CylinderGeometry(0.019, 0.019, 0.05, 12)), mat({ color: '#e58a9a' })));
      eraser.rotation.z = Math.PI / 2;
      eraser.position.x = 0.275;
      break;
    }
    case 'clip': {
      const c = add(new Mesh(keep(new TorusGeometry(0.035, 0.005, 8, 28)), mat({ color: '#c9ccd2', metalness: 0.8, roughness: 0.3 })));
      c.scale.set(1, 2.3, 1);
      c.rotation.x = -Math.PI / 2;
      break;
    }
    case 'glass': {
      // 투명한 유리컵 (위가 열림). water면 물을 채운다.
      const glass = mat({ color: '#dcebf5', transparent: true, opacity: 0.28, roughness: 0.05, metalness: 0.1, side: DoubleSide, depthWrite: false });
      const body = add(new Mesh(keep(new CylinderGeometry(0.15, 0.12, 0.32, 32, 1, true)), glass));
      body.castShadow = false;
      const base = add(new Mesh(keep(new CylinderGeometry(0.12, 0.12, 0.012, 32)), glass));
      base.position.y = -0.154;
      if (spec.water) {
        const w = add(new Mesh(keep(new CylinderGeometry(0.14, 0.12, 0.24, 32)), mat({ color: '#5aa0dc', transparent: true, opacity: 0.35, roughness: 0.1, depthWrite: false })));
        w.position.y = -0.03;
        w.castShadow = false;
      }
      break;
    }
    case 'rope': {
      // 길이 len인 끈. x축을 따라 눕는다.
      const len = spec.len || 0.8;
      const r = add(new Mesh(keep(new CylinderGeometry(0.014, 0.014, len, 10)), mat({ color: '#d9c49a', roughness: 0.9 })));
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
      add(new Mesh(keep(new BoxGeometry(w, 0.006, w)), m));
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
