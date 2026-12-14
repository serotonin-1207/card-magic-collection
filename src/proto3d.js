// 3D 보기. three.js로 그리고, npm run build:3d 로 js/proto3d.js 한 파일에 묶는다.
// 장면(scenes3d.js)은 "카드 상태가 이렇게 바뀐다"는 단계 목록이고, 이 엔진은 바뀌기 전과 후의 위치 사이를 움직여 보여 준다.
import {
  Box3,
  CanvasTexture,
  CircleGeometry,
  Color,
  DirectionalLight,
  Fog,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  PCFShadowMap,
  PerspectiveCamera,
  Scene,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from 'three';
import { CARD_T, apply, isHwatu, newState, pileOf } from './core3d.js';
import { studyDirection, handPose } from './choreography.js';
import { buildProp } from './props3d.js';
import { SCENARIOS, cardsOf } from './scenes3d.js';

import { hwatuCanvas, hwatuBackCanvas, cardGeometry } from './card3d.js';
export { createPerformance } from './performance.js';
export { SCENARIOS };
export const studyTip = key => studyDirection(key,SCENARIOS[key]).note;

const CARD_W = 0.63;
const HWATU_W = 0.54;
const VIEWS = {
  diag: { az: 0, el: 0.62 },
  side: { az: 0, el: 0.2 },
  top: { az: 0, el: 1.45 },
  below: { az: 0, el: -0.5 },
};
const VIEW_LABEL = { diag: '비스듬히', side: '옆에서', top: '위에서', below: '아래에서' };

export const viewsOf = (key) => (SCENARIOS[key].views || ['diag', 'side', 'top']).map((n) => [n, VIEW_LABEL[n]]);

// 단계마다 상태를 내놓는다 (검증용)
export function* run(key) {
  const sc = SCENARIOS[key];
  const s = newState(sc);
  for (const ev of sc.plan(sc)) {
    apply(s, ev);
    yield { ev, state: s };
  }
}

export function simulate(key) {
  let last = null;
  for (const step of run(key)) last = step.state;
  return { state: last, ok: SCENARIOS[key].check(last) };
}

// ── 위치 계산 ──
function rotateAboutX(v, c, a) {
  const y = v.y - c.y;
  const z = v.z - c.z;
  v.y = c.y + y * Math.cos(a) - z * Math.sin(a);
  v.z = c.z + y * Math.sin(a) + z * Math.cos(a);
  return v;
}

function pileCenter(sc, s, p) {
  const spec = sc.piles[p];
  const t = sc.t || CARD_T;
  return new Vector3(spec.x ?? 0, (spec.y ?? 0) + (s.piles[p].length * t) / 2, spec.z ?? 0);
}

function transformOf(sc, s, id) {
  const faceRot = s.face[id] ? Math.PI : 0;
  if (s.free[id]) {
    const f = s.free[id];
    return { pos: new Vector3(f.x, f.y, f.z), rotX: faceRot, rotY: f.rotY || 0 };
  }
  const p = pileOf(s, id);
  const spec = sc.piles[p];
  const list = s.piles[p];
  const t = sc.t || CARD_T;
  const k = list.length - 1 - list.indexOf(id);
  const o = s.offset[id] || { dy: 0, dz: 0 };
  const pos = new Vector3(spec.x ?? 0, (spec.y ?? 0) + t / 2 + k * t + o.dy, (spec.z ?? 0) + o.dz);
  const tilt = s.tilt[p];
  if (tilt) rotateAboutX(pos, pileCenter(sc, s, p), tilt);
  return { pos, rotX: faceRot + tilt, rotY: s.yaw[id] || 0 };
}

const ease = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const clamp01 = (k) => Math.min(1, Math.max(0, k));

// ── 무대 ──────────────────────────────────
// host 안에 key 장면의 3D 무대를 만든다. WebGL을 쓸 수 없으면 예외를 던진다.
export async function mount(host, key, { onSay = () => {}, onView = () => {}, slow = false, onPosition = () => {}, signal } = {}) {
  const sc = SCENARIOS[key];
  const T = sc.t || CARD_T;
  const d=studyDirection(key,sc);
  function transform(state,id){
    const out=transformOf(sc,state,id);
    if ((d.id==='standing-card'||d.id==='hw-standing') && out.pos.y>.25) {
      out.pos.y=.442;
      out.rotX+=1.42;
    }
    return out;
  }
  try {
    await document.fonts.load('700 40px "Gowun Batang"');
  } catch (e) { /* 글꼴이 없으면 기본 세리프로 그린다 */ }

  const allIds = cardsOf(sc);
  const hwCanvases = {};
  await Promise.all(allIds.filter(isHwatu).map(async (id) => { hwCanvases[id] = await hwatuCanvas(id); }));

  signal?.throwIfAborted();
  const renderer = new WebGLRenderer({ antialias: true });
  // 고해상도 휴대폰에서도 부드럽게 돌도록 렌더링 배율을 1.5로 제한한다
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  host.appendChild(renderer.domElement);

  // 테이블 끝이 보이지 않게 배경과 안개를 펠트의 가장 어두운 색으로 맞춘다
  const scene = new Scene();
  scene.background = new Color('#041b14');
  scene.fog = new Fog('#041b14', 5, 11);
  const camera = new PerspectiveCamera(36, 1, 0.05, 40);

  scene.add(new HemisphereLight('#fff6e6', '#6e7a72', 1.6));
  const sun = new DirectionalLight('#fff6e3', 2.45);
  sun.position.set(-1.6, 3.4, 1.4);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -2.6, right: 2.6, top: 2.6, bottom: -2.6, near: 0.5, far: 10 });
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = .003;
  sun.shadow.radius = 3;
  scene.add(sun);
  // 덱을 기울이거나 아래에서 볼 때 카드 앞면이 어둡지 않도록 아래쪽에서 약한 빛을 비춘다
  const rim = new DirectionalLight('#c5e8ff', 1.26);
  rim.position.set(2,1,-4);
  scene.add(rim);
  const under = new DirectionalLight('#fff6e6', 1.3);
  under.position.set(0.6, -3, 2.2);
  scene.add(under);

  const disposables = [];
  const keep = (x) => (disposables.push(x), x);
  const texture = (c) => {
    const t = keep(new CanvasTexture(c));
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    return t;
  };

  // 테이블은 윗면만 그려서, 아래에서 볼 때는 보이지 않는다
  const art = globalThis.DeckArt;
  const felt = texture(art.velvet());
  felt.repeat.set(6,6);
  felt.offset.set(-2.5,-2.5);
  const table = new Mesh(keep(new CircleGeometry(20, 96)), keep(new MeshStandardMaterial({ map: felt, roughness: .97 })));
  table.rotation.x = -Math.PI / 2;
  table.receiveShadow = true;
  scene.add(table);

  // 카드는 얇은 상자. 윗면이 뒷면, 아랫면이 앞면이다. 앞면으로 놓으려면 x축으로 반 바퀴 돌린다.
  const cardGeo = keep(cardGeometry(CARD_W, T, .045));
  const hwatuGeo = keep(cardGeometry(HWATU_W, T, .018));
  const backs = {
    red: keep(new MeshStandardMaterial({ map: texture(art.back(sc.blue ? 'ruby' : 'emerald')), roughness: 0.55 })),
    blue: keep(new MeshStandardMaterial({ map: texture(art.back('blue')), roughness: 0.55 })),
    hwatu: keep(new MeshStandardMaterial({ map: texture(hwatuBackCanvas()), roughness: 0.5 })),
  };
  const edgeMat = keep(new MeshStandardMaterial({ color: '#ead6ab', roughness: 0.8 }));
  const edgeShade = keep(new MeshStandardMaterial({ color: '#baa077', roughness: 0.8 }));
  const hwEdgeMat = keep(new MeshStandardMaterial({ color: '#5a0f18', roughness: 0.7 }));
  const goldMat = keep(new MeshStandardMaterial({ color: '#dcb76f', emissive: '#5a3f10', emissiveIntensity: 0.5, roughness: 0.4 }));
  const meshes = {};
  allIds.forEach((id, i) => {
    const hw = isHwatu(id);
    const faceMat = keep(new MeshStandardMaterial({ map: texture(hw ? hwCanvases[id] : art.face(id)), roughness: 0.55 }));
    const edge = sc.marks.includes(id) ? goldMat : hw ? hwEdgeMat : i % 2 ? edgeShade : edgeMat;
    const back = hw ? backs.hwatu : sc.blue && sc.blue(id) ? backs.blue : backs.red;
    const m = new Mesh(hw ? hwatuGeo : cardGeo, [faceMat, back, edge]);
    m.castShadow = true;
    m.receiveShadow = true;
    scene.add(m);
    meshes[id] = m;
  });

  // 소품: 장면이 정한 모양으로 한 번 만들고, 위치·회전·크기만 바꾼다
  const propSpecs = sc.props ? sc.props() : {};
  const propIds = Object.keys(propSpecs);
  const props = {};
  propIds.forEach((id) => {
    const g = buildProp({ trick:d.id, slot:id, ...propSpecs[id], mark: (sc.marks || []).includes(id) }, keep, texture);
    scene.add(g);
    props[id] = g;
  });
  const setProp = (g, p) => {
    g.position.set(p.x, p.y, p.z);
    g.rotation.set(p.rx, p.ry, p.rz);
    g.scale.setScalar(Math.max(0.0001, p.s * p.vis));
    g.visible = p.vis > 0.001;
    if (g.userData.rope && p.len) {
      g.userData.rope.scale.y = p.len / g.userData.ropeBase;
      g.userData.curLen = p.len;
    }
    g.userData.curl?.(Number(p.closed || 0),handPose(d.mode),0,d.id);
  };
  const meshOf = (id) => meshes[id] || props[id];

  const labels = sc.labels.map((l) => {
    const el = document.createElement('span');
    el.className = `gl-label${l.plain ? ' plain' : ''}`;
    host.appendChild(el);
    return { ...l, el };
  });

  // ── 단계대로 움직이기 ──
  const firstView = d.view;
  const studyViews = {...VIEWS,diag:{az:0,el:Math.min(1.09,d.angle*.78)}};
  const want = { ...studyViews[firstView] };
  const now = { ...studyViews[firstView] };
  const setView = (name) => {
    Object.assign(want, studyViews[name] || studyViews.diag);
    onView(name);
  };

  let state;
  let events;
  let index;
  let current;
  let wait;
  let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let slowMul = slow ? 1.8 : 1;

  function report() { onPosition(index, events.length, playing); }
  function reset() {
    state = newState(sc);
    events = sc.plan(sc);
    allIds.forEach((id) => {
      const t = transform(state, id);
      meshes[id].position.copy(t.pos);
      meshes[id].rotation.set(t.rotX, t.rotY, 0);
    });
    propIds.forEach((id) => setProp(props[id], state.props[id]));
    index = 0;
    current = null;
    wait = 1400 * slowMul;
    setView(firstView);
    onSay(sc.intro);
    report();
  }

  function begin(ev) {
    if (ev.say) onSay(ev.say);
    const before = {};
    allIds.forEach((id) => { before[id] = { pos: meshes[id].position.clone(), rotX: meshes[id].rotation.x, rotY: meshes[id].rotation.y }; });
    let pivot = null;
    const hint = apply(state, ev);
    if (hint.view) setView(hint.view);
    if (hint.pivot === 'cards') {
      pivot = new Vector3();
      hint.cards.forEach((c) => pivot.add(before[c.id].pos));
      pivot.multiplyScalar(1 / hint.cards.length);
    } else if (hint.pivot) {
      pivot = pileCenter(sc, state, hint.pivot);
    }
    const dur = hint.dur * slowMul;
    const parts = hint.cards.map((c) => ({ ...c, m: meshes[c.id], from: before[c.id], to: transform(state, c.id), delay: (c.delay || 0) * slowMul }));
    // 소품은 이전 모양에서 새 상태로 옮겨 간다. 손을 쥐고 펴는 것은 중간에 바꾼다.
    const propParts = (hint.props || []).map((c) => {
      const g = props[c.id];
      const vis = g.visible ? 1 : 0;
      return { ...c, g, delay: (c.delay || 0) * slowMul, to: { ...state.props[c.id] }, from: { x: g.position.x, y: g.position.y, z: g.position.z, rx: g.rotation.x, ry: g.rotation.y, rz: g.rotation.z, sv: g.scale.x * vis, closed: g.userData.grip || 0, len: g.userData.curLen } };
    });
    const tmp = new Vector3();
    return {
      t: 0,
      update(t) {
        let done = t >= dur;
        propParts.forEach((p) => {
          const k = clamp01((t - p.delay) / dur);
          if (k < 1) done = false;
          const e = ease(k);
          const L = (a, b) => a + (b - a) * e;
          const sv = L(p.from.sv, p.to.s * p.to.vis);
          const hand=!!p.g.userData.curl;
          const swing=hand ? Math.sin(2*Math.PI*e)*Math.sin(Math.PI*e) : 0;
          const grip=clamp01(p.from.closed < p.to.closed ? (k-.16)/.84 : k/.83);
          setProp(p.g, { x: L(p.from.x, p.to.x), y: L(p.from.y, p.to.y) + Math.sin(Math.PI * e) * (p.lift || (hand ? .052:0)), z: L(p.from.z, p.to.z), rx: L(p.from.rx, p.to.rx)+swing*.17, ry: L(p.from.ry, p.to.ry)+swing*.108, rz: L(p.from.rz, p.to.rz), s: 1, vis: sv, closed:p.from.closed+(Number(p.to.closed||0)-p.from.closed)*grip, len: p.to.len ? L(p.from.len, p.to.len) : undefined });
        });
        parts.forEach((p) => {
          const k = clamp01((t - p.delay) / dur);
          if (k < 1) done = false;
          const e = ease(k);
          const m = p.m;
          if (pivot) {
            const a = e * hint.delta;
            m.position.copy(rotateAboutX(tmp.copy(p.from.pos), pivot, a));
            m.position.y += Math.sin(Math.PI * e) * (p.lift || 0);
            m.rotation.x = p.from.rotX + a;
          } else if (p.slideOut) {
            // 덱 앞쪽으로 빼낸 다음 옮긴다
            const out = tmp.copy(p.from.pos);
            out.z += p.slideOut;
            if (e < 0.4) {
              m.position.lerpVectors(p.from.pos, out, e / 0.4);
            } else {
              const q = (e - 0.4) / 0.6;
              m.position.lerpVectors(out, p.to.pos, q);
              m.position.y += Math.sin(Math.PI * q) * (p.lift || 0);
            }
            m.rotation.x = p.from.rotX + (p.to.rotX - p.from.rotX) * e;
            m.rotation.y = p.from.rotY + (p.to.rotY - p.from.rotY) * e;
          } else {
            m.position.lerpVectors(p.from.pos, p.to.pos, e);
            m.position.y += Math.sin(Math.PI * e) * (p.lift || 0);
            m.position.z += Math.sin(Math.PI * e) * (p.zArc || 0);
            m.rotation.x = p.from.rotX + (p.to.rotX - p.from.rotX) * e;
            m.rotation.y = p.from.rotY + (p.to.rotY - p.from.rotY) * e;
            m.rotation.z = Math.sin(Math.PI * e) * (p.tiltZ || 0);
          }
        });
        return done;
      },
      finish() {
        propParts.forEach((p) => setProp(p.g, p.to));
        parts.forEach((p) => {
          p.m.position.copy(p.to.pos);
          p.m.rotation.set(p.to.rotX, p.to.rotY, 0);
        });
      },
    };
  }

  function step(dt) {
    if (!playing) return;
    if (wait > 0) {
      wait -= dt;
      return;
    }
    if (!current) {
      current = begin(events[index]);
    }
    current.t += dt;
    if (current.update(current.t)) {
      current.finish();
      current = null;
      wait = (events[index].gap ?? 450) * slowMul;
      index += 1;
      if (index >= events.length) playing = false;
      report();
    }
  }

  // 처음부터 해당 동작까지 상태만 계산한다. 중간 프레임이나 이전 시점은 재생하지 않는다.
  function seek(target) {
    const end = Math.max(0, Math.min(events.length, Math.trunc(target)));
    playing = false;
    state = newState(sc);
    current = null;
    index = 0;
    while (index < end) apply(state, events[index++]);
    for (const id of allIds) {
      const t = transform(state, id);
      meshes[id].position.copy(t.pos);
      meshes[id].rotation.set(t.rotX,t.rotY,0);
    }
    for (const id of propIds) setProp(props[id], state.props[id]);
    wait = 0;
    onSay(events.slice(0,index).reverse().find(ev=>ev.say)?.say || sc.intro);
    report();
    placeCamera(1000);
    draw();
  }

  // ── 카메라: 손가락으로 끌어 돌리고, 버튼으로 각도를 고른다 ──
  const lookAt = new Vector3(...(sc.lookAt || [0, 0.12, 0]));
  let radius = 3.2;
  let zoom = 1;
  let width = 1;
  let height = 1;

  // 프레임 안에서 실제로 보이는 물체의 여덟 모서리로 카메라 거리를 정한다.
  // 뒤집는 중간의 각도와 돌출부도 포함하고, 수동 확대는 이 거리에서 시작한다.
  const bounds = new Box3(), point = new Vector3(), axis = new Vector3();
  const horizontal = new Vector3(), vertical = new Vector3();
  let fitRadius=0;
  // 줄의 양 끝을 실제 소품 좌표에 고정한다. 손목을 기울이거나 중간에서 정지해도 유지된다.
  const up=new Vector3(0,1,0), startPoint=new Vector3(), endPoint=new Vector3();
  function connect(rod,fixed,moving,offset){
    const cord=rod.userData.rope;
    startPoint.copy(fixed.position);
    startPoint.x+=offset;
    endPoint.copy(moving.position);
    rod.worldToLocal(startPoint);
    rod.worldToLocal(endPoint);
    cord.position.lerpVectors(startPoint,endPoint,.5);
    endPoint.sub(startPoint);
    cord.scale.y=endPoint.length()/rod.userData.ropeBase;
    cord.quaternion.setFromUnitVectors(up,endPoint.normalize());
  }
  function placeCamera(dt) {
    if(d.id==='coupled-pendulums'){
      connect(props.sa,props.bar,props.a,-.4);
      connect(props.sb,props.bar,props.b,.4);
    }
    if(d.id==='chevreul-pendulum')connect(props.st,props.R,props.bob,0);
    if(d.id==='paddle-move'){
      for(const band of [props.b1,props.b2])band.quaternion.copy(props.pen.quaternion);
    }
    if(d.id==='one-hand-knot'||d.id==='self-knot'){
      const rope=props.rope||props.cloth;
      rope.rotation.set(0,0,Math.PI/2);
      rope.position.y=props.R.position.y-rope.userData.curLen/2;
    }
    const k=Math.min(1,dt*.005);
    now.az+=(want.az-now.az)*k;
    now.el+=(want.el-now.el)*k;
    axis.set(Math.cos(now.el)*Math.sin(now.az),Math.sin(now.el),Math.cos(now.el)*Math.cos(now.az));
    horizontal.set(Math.cos(now.az),0,-Math.sin(now.az));
    vertical.crossVectors(axis,horizontal);
    const v=Math.tan(camera.fov*Math.PI/360)*.9;
    let needed=radius;
    for(const obj of [...Object.values(meshes),...Object.values(props)]){
      if (!obj.visible || obj.position.y<-.4) continue;
      bounds.setFromObject(obj);
      if (bounds.isEmpty()) continue;
      for(let i=0;i<8;i++){
        point.set((i&1 ? bounds.min:bounds.max).x,(i&2 ? bounds.min:bounds.max).y,(i&4 ? bounds.min:bounds.max).z).sub(lookAt);
        const dist=Math.max(Math.abs(point.dot(horizontal))/camera.aspect,Math.abs(point.dot(vertical)))/v;
        needed=Math.max(needed,point.dot(axis)+dist);
      }
    }
    fitRadius=Math.max(needed,fitRadius+(needed-fitRadius)*k*.25);
    if(dt>=999) fitRadius=needed;
    camera.position.copy(lookAt).addScaledVector(axis,fitRadius/zoom);
    scene.fog.near=fitRadius/zoom+1.5;
    scene.fog.far=fitRadius/zoom+10;
    camera.lookAt(lookAt);
  }

  const el = renderer.domElement;
  let drag = null;
  const onDown = (e) => {
    drag = { x: e.clientX, y: e.clientY };
    el.setPointerCapture(e.pointerId);
  };
  const onMove = (e) => {
    if (!drag) return;
    want.az -= (e.clientX - drag.x) * 0.009;
    want.el = Math.min(1.5, Math.max(-0.9, want.el + (e.clientY - drag.y) * 0.007));
    onView('');
    drag = { x: e.clientX, y: e.clientY };
  };
  const onUp = () => { drag = null; };
  el.addEventListener('pointerdown', onDown);
  el.addEventListener('pointermove', onMove);
  el.addEventListener('pointerup', onUp);
  el.addEventListener('pointercancel', onUp);

  function resize() {
    width = host.clientWidth || 1;
    height = host.clientHeight || 1;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // 장면의 카드가 잘리지 않을 거리
    const tan = Math.tan((camera.fov * Math.PI) / 360);
    radius = Math.max(sc.minR || 2.4, (sc.fit || 1.02) / (tan * camera.aspect), (sc.fitV || 0) / tan);
    if (d.view==='top') radius=Math.max(radius, (sc.fitV || sc.fit || 1.02)*1.08/tan);
    // 안개는 카드보다 먼 테이블 끝만 가리도록 카메라 거리에 맞춘다
    scene.fog.near = radius + 1.5;
    scene.fog.far = radius + 9;
    camera.updateProjectionMatrix();
    if (state) { placeCamera(1000); draw(); }
  }
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();

  // 더미 속에 묻혀도 그 카드의 높이를 가리키도록 카드 옆에 붙인다. 주 표시는 화면 가운데 쪽 옆에,
  // 보조 표시(plain)는 반대쪽 옆에 붙여 두 표시가 겹치지 않게 한다.
  const tmp = new Vector3();
  function placeLabels() {
    labels.forEach((l) => {
      const m = meshOf(l.id);
      l.el.hidden = !m.visible || m.position.y < -.3;
      if (l.el.hidden) return;
      const side = (m.position.x < lookAt.x ? 1 : -1) * (l.plain ? -1 : 1);
      tmp.copy(m.position);
      tmp.x += side * (props[l.id] ? 0.16 : (isHwatu(l.id) ? HWATU_W : CARD_W) / 2 + 0.03);
      tmp.project(camera);
      const x = (tmp.x * 0.5 + 0.5) * width;
      const y = (-tmp.y * 0.5 + 0.5) * height;
      const text = side > 0 ? `◂ ${l.text}` : `${l.text} ▸`;
      if (l.el.textContent !== text) l.el.textContent = text;
      const left = Math.max(7, Math.min(width-l.el.offsetWidth-7, x - (side>0?0:l.el.offsetWidth)));
      l.el.style.transform = `translate(${left.toFixed(1)}px, ${Math.max(18, Math.min(height-18,y)).toFixed(1)}px) translateY(-50%)`;
    });
  }

  function draw() {
    renderer.render(scene, camera);
    placeLabels();
  }

  let last = performance.now();
  let raf = 0;
  function frame(t) {
    const dt = Math.min(64, t - last);
    last = t;
    if (playing || Math.abs(want.az-now.az)+Math.abs(want.el-now.el)>.0001) {
      const moving = playing && wait <= 0;
      step(dt);
      if (moving || Math.abs(want.az-now.az)+Math.abs(want.el-now.el)>.00001) { placeCamera(dt); draw(); }
    }
    raf = requestAnimationFrame(frame);
  }

  reset();
  placeCamera(1000);
  draw();
  raf = requestAnimationFrame(frame);

  return {
    // 시간을 ms만큼 앞으로 돌리고 그 장면을 그린다 (점검용)
    advance(ms) {
      for (let left = ms; left > 0; left -= 32) step(Math.min(32, left));
      placeCamera(1000);
      draw();
    },
    get position() {
      return { index, total: events.length };
    },
    get canvas() {
      return el;
    },
    seek,
    setView,
    setZoom(value) {
      zoom=Math.max(.75, Math.min(2.5,value));
      placeCamera(1000);
      draw();
    },
    setSlow(on) {
      slowMul = on ? 1.8 : 1;
    },
    toggle() {
      if (index === events.length) reset();
      playing = !playing;
      report();
      return playing;
    },
    restart() {
      playing = true;
      reset();
      placeCamera(1000);
      draw();
    },
    destroy() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointercancel', onUp);
      disposables.forEach((d) => d.dispose());
      sun.shadow.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      labels.forEach((l) => l.el.remove());
      el.remove();
    },
  };
}
