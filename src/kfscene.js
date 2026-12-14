// js/kf.js로 적은 마술(키프레임)을 3D 장면으로 바꾼다.
// 카드는 테이블 위 자유 위치(free)로, 나머지 물건은 소품(props)으로 옮긴다.
import { CARD_T, dieRot } from './core3d.js';
import { PROP_H } from './props3d.js';

const RAD = Math.PI / 180;
const isCard = (o) => o.k === 'card';

const card3 = (o) => ({ x: o.x || 0, z: o.z || 0, y: o.hide ? -0.6 : (o.y ?? CARD_T / 2), rotY: -(o.r || 0) * RAD, face: !!o.face });

function prop3(o) {
  const p = { x: o.x || 0, y: o.y ?? PROP_H[o.k], z: o.z || 0, rx: 0, ry: -(o.r || 0) * RAD, rz: 0, s: o.s || 1, vis: o.hide ? 0 : 1 };
  if (o.k === 'coin' && o.face === false) p.rx = Math.PI;
  // 세운 동전 (지폐 모서리 위 등)
  if (o.k === 'coin' && o.stand) p.rx = Math.PI / 2;
  if (o.k === 'die') Object.assign(p, dieRot(o.v || 1));
  if (o.k === 'cup' && o.down === false) p.rx = Math.PI;
  if (o.k === 'glass' && o.flip) p.rx = Math.PI;
  if (o.k === 'hand') {
    p.closed = o.closed ? 1 : 0;
    if (o.palm === 'down') p.rz = Math.PI;
    if (o.palm === 'front') p.rx = Math.PI / 2;
  }
  if (o.k === 'band' || o.k === 'clip') p.rx = o.k === 'band' ? Math.PI / 2 : 0;
  if (o.k === 'rope') p.len = o.len || 0.8;
  return p;
}

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// 손가락 계산 마술에서 2D 자릿수 막대를 3D 손가락 관절로 표시한다.
function countingHands(kf,id){
  const nine=id==='nine-fingers';
  function pose(st) {
    const out={};
    for(const [name,o] of Object.entries(st)){
      if(o.k==='pencil') continue;
      if(o.txt==='왼손'||o.txt==='오른손')out[name]={...o,z:.69};
      else if(id!=='finger-multiply' && o.z<-.32)out[name]={...o,z:-.76};
      else out[name]=o;
    }
    if(id==='finger-multiply'){
      out.left={k:'hand',side:'L',x:-.41,z:-.04,y:.14,r:90,palm:'down',s:1.22};
      out.right={k:'hand',side:'R',x:.41,z:.06,y:.14,r:-90,palm:'down',s:1.22};
      return out;
    }
    if(nine)out.left={k:'hand',side:'L',x:-.62,s:1.45,y:.085};
    out.right={k:'hand',side:'R',x:nine?.72:.6,s:1.45,y:.085,closed:!!st[nine?'f7':'f2'].hide};
    return out;
  }
  return {...kf,start:pose(kf.start),steps:kf.steps.map(s=>({...s,state:pose(s.state)}))};
}

export function kfScene(kf,id) {
  if(['nine-fingers','binary-fingers','finger-multiply'].includes(id)) kf=countingHands(kf,id);
  if(id==='paddle-move'||id==='chevreul-pendulum'){
    // 해설 카메라를 돌려도 집는 손이 소품의 끝에 닿도록 기준점을 맞춘다.
    const grip=st=>id==='paddle-move'
      ? {...st,H:{...st.H,x:.268,y:.239,z:.076}}
      : {...st,R:{...st.R,r:180,closed:true}};
    kf={...kf,start:grip(kf.start),steps:kf.steps.map(s=>({...s,state:grip(s.state)}))};
  }
  const { start, steps } = kf;
  const names = Object.keys(start);
  const cardNames = names.filter((n) => isCard(start[n]));
  const propNames = names.filter((n) => !isCard(start[n]));
  const idOf = (n) => (isCard(start[n]) ? start[n].id : n);

  // 화면 범위: 모든 장면에서 물건이 놓인 곳을 감싼다
  const all = [start, ...steps.map((s) => s.state)].flatMap((st) => names.filter((n) => !st[n].hide).map((n) => st[n]));
  // 물건마다 가운데에서 가장자리까지의 거리(가로, 세로)
  const HALF = { card: [0.32, 0.44], note: null, hand: [0.2, 0.3], coin: [0.13, 0.13], die: [0.09, 0.09], cup: [0.17, 0.17], ball: [0.06, 0.06], band: [0.12, 0.12], pencil: [0.3, 0.05], clip: [0.05, 0.08], bill: [0.35, 0.17], cloth: [0.3, 0.3], glass: [0.16, 0.16] };
  const half = (o) => (o.k === 'note' ? [(o.w || 0.46) / 2, (o.h || 0.28) / 2] : o.k === 'rope' ? [(o.len || 0.8) / 2, 0.05] : o.k === 'cloth' ? [(o.w || 0.55) / 2, (o.w || 0.55) / 2] : HALF[o.k] || [0.2, 0.2]);
  const xs = all.flatMap((o) => [(o.x || 0) - half(o)[0], (o.x || 0) + half(o)[0]]);
  const zs = all.flatMap((o) => [(o.z || 0) - half(o)[1], (o.z || 0) + half(o)[1]]);
  const ys = all.map((o) => o.y || 0);
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
  const cz = (Math.min(...zs) + Math.max(...zs)) / 2;

  const startState = (n) => start[n];
  return {
    piles: {},
    start: () => ({}),
    startFree: () => Object.fromEntries(cardNames.map((n) => {
      const c = card3(startState(n));
      return [start[n].id, { x: c.x, y: c.y, z: c.z, rotY: c.rotY }];
    })),
    startFace: () => Object.fromEntries(cardNames.map((n) => [start[n].id, !!start[n].face])),
    props: () => Object.fromEntries(propNames.map((n) => {
      const o = start[n];
      return [n, { kind: o.k, side: o.side, gold: o.gold, txt: o.txt, w: o.w, h: o.h, len: o.len, color: o.color, water: o.water, r: o.k === 'band' ? o.ring : undefined, ...prop3(o) }];
    })),
    minR: 1.3,
    fit: (Math.max(...xs) - Math.min(...xs)) / 2 + 0.18,
    fitV: (Math.max(...zs) - Math.min(...zs)) / 2 + 0.22,
    lookAt: [cx, Math.min(0.3, Math.max(...ys) * 0.45), cz],
    views: kf.views || ['diag', 'top', 'side'],
    marks: (kf.marks || []).map(idOf),
    labels: (kf.labels3d || []).map((l) => ({ ...l, id: idOf(l.id) })),
    intro: steps[0] ? steps[0].say : '',
    plan: () => {
      const ev = [];
      let prev = start;
      steps.forEach((s) => {
        const st = s.state;
        const cardsMoved = cardNames.filter((n) => !same(card3(prev[n]), card3(st[n])));
        const propsMoved = propNames.filter((n) => !same(prop3(prev[n]), prop3(st[n])));
        if (cardsMoved.length) ev.push({ type: 'place', cards: cardsMoved.map((n) => ({ id: start[n].id, ...card3(st[n]) })), stagger: cardsMoved.length > 6 ? 50 : 120, dur: 800, say: s.say });
        if (propsMoved.length) ev.push({ type: 'prop', set: Object.fromEntries(propsMoved.map((n) => [n, prop3(st[n])])), dur: 900, say: s.say, lift: 0 });
        ev.push({ type: 'hold', ms: s.ms || Math.max(1500, (s.say || '').length * 55), say: s.say });
        prev = st;
      });
      return ev;
    },
    check: (state) => {
      const last = steps[steps.length - 1].state;
      const cardsOk = cardNames.every((n) => {
        const want = card3(last[n]);
        const f = state.free[start[n].id];
        return f && Math.abs(f.x - want.x) < 1e-9 && Math.abs(f.z - want.z) < 1e-9 && !!state.face[start[n].id] === want.face;
      });
      const propsOk = propNames.every((n) => {
        const want = prop3(last[n]);
        const p = state.props[n];
        return Math.abs(p.x - want.x) < 1e-9 && Math.abs(p.z - want.z) < 1e-9 && p.vis === want.vis;
      });
      return cardsOk && propsOk;
    },
  };
}
