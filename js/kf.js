// 장면 순서(키프레임)로 마술을 적는 틀. 한 번 적으면 2D 애니메이션과 3D 보기가 함께 만들어진다.
//
// 좌표는 테이블 기준이다: x는 왼쪽(-) 오른쪽(+), z는 안쪽(-) 관객 쪽(+), y는 높이.
// 대략 x는 -1.4~1.4, z는 -0.9~0.9 안에 둔다.
//
// objs: 처음 상태. { 이름: { k: 'card', id: 'AS', x, z, face } } 또는 { k: 'coin' | 'die' | 'cup' | 'ball' | 'band' | 'note' | 'hand' | 'pencil' | 'clip' | 'bill', … }
//   카드: id(실제 카드 이름), face(앞면이면 true)
//   동전: face(앞면이면 true), gold   주사위: v   컵: down(엎으면 true, 기본)   손: side('L'|'R'), closed, palm('up'|'down'|'front')
//   메모지: txt, w, h   공통: x, z, y, r(돌린 각도, 도), hide(숨김), s(크기)
// 키프레임: { say, at: { 이름: { 바꿀 값 } }, secret: [이름…](비법 표시), hl: [이름…](강조), label: [[x, z, '글'], …], ms }
(function () {
  const { C, T } = globalThis.TrickKit;
  const L0 = globalThis.Logic;
  const TRICKS = globalThis.TRICKS;
  const isCardId = (id) => /^(10|[2-9AJQK])[SHDC](~\d)?$/.test(id) || /^H\d+[GYTPQR]$/.test(id);
  const isHw = (id) => /^H\d+[GYTPQR]$/.test(id);

  // 테이블 좌표 → 2D 무대 좌표(%)
  const X2 = (x) => 50 + x * 31;
  const Y2 = (z, y = 0) => 52 + z * 44 - y * 46;
  const clampPct = (v) => Math.max(1, Math.min(99, v));

  const clone = (o) => JSON.parse(JSON.stringify(o));

  // 한 키프레임의 상태를 2D 장면으로 그린다
  function draw(state, kf, inSteps) {
    const secret = new Set(inSteps ? kf.secret || [] : []);
    const hl = new Set(kf.hl || []);
    const items = [];
    // 높이(y)가 낮은 것부터 그려 위의 것이 덮게 한다. 같은 높이면 적힌 순서대로.
    const names = Object.keys(state).filter((n) => !state[n].hide);
    names.sort((a, b) => (state[a].y || 0) - (state[b].y || 0) || (state[a].order || 0) - (state[b].order || 0));
    names.forEach((n) => {
      const o = state[n];
      const base = { r: o.r || 0, ...(hl.has(n) ? { hl: 1 } : {}), ...(secret.has(n) ? { xr: 1 } : {}) };
      const x = clampPct(X2(o.x || 0));
      const y = clampPct(Y2(o.z || 0, o.y || 0));
      if (o.k === 'card') {
        items.push(C(o.id, x, y, { s: o.s || 0.62, ...(o.face ? { up: 1 } : {}), ...(isHw(o.id) ? { hw: 1 } : {}), ...base }));
      } else {
        const p = { p: o.k, s: o.s || 1, ...base };
        if (o.k === 'coin') Object.assign(p, { side: o.face === false ? 't' : 'h', gold: o.gold, stand:o.stand });
        if (o.k === 'die') p.v = o.v;
        if (o.k === 'cup') p.down = o.down !== false;
        if (o.k === 'hand') Object.assign(p, { side: o.side, palm:o.palm, closed: o.closed ? 1 : 0 });
        if (o.k === 'note') Object.assign(p, { txt: o.txt, big: o.big, pwp: (o.w || 0.46) * 31, php: (o.h || 0.28) * 44 });
        if (o.k === 'band' || o.k === 'ball' || o.k === 'rope') p.color = o.color;
        if (o.k === 'rope') Object.assign(p, { pwp: (o.len || 0.8) * 31, php: 4 });
        if (o.k === 'cloth') Object.assign(p, { color: o.color, pwp: (o.w || 0.55) * 31, php: (o.w || 0.55) * 44 });
        if (o.k === 'bill') Object.assign(p, { color: o.color, txt: o.txt });
        if (o.k === 'glass') { p.water = o.water ? 1 : 0; if (o.flip) p.r = (p.r || 0) + 180; }
        // 2D 무대의 소품 id는 '영문 소문자+숫자' 형식이어야 해서 그리는 순서 번호로 붙인다
        items.push(C(`ob${o.order}`, x, y, p));
      }
    });
    const labels = (kf.label || []).map(([x, z, t, tone]) => T(clampPct(X2(x)), clampPct(Y2(z)), t, tone || (inSteps && kf.labelSecret !== false ? 'secret' : undefined)));
    const f = globalThis.TrickKit.F(kf.say, items, labels);
    if (kf.ms) f.ms = kf.ms;
    return f;
  }

  // 키프레임을 차례로 적용하며 상태 목록을 만든다
  function run(start, list) {
    let state = clone(start);
    return list.map((kf) => {
      state = clone(state);
      Object.entries(kf.at || {}).forEach(([n, v]) => {
        if (!state[n]) throw new Error(`장면에 없는 물건: ${n}`);
        Object.assign(state[n], v);
      });
      return { kf, state };
    });
  }

  // 이름을 붙여 객체 목록을 만든다. order는 그리는 순서(나중이 위).
  function prep(objs) {
    const out = {};
    Object.entries(objs).forEach(([n, o], i) => { out[n] = { order: i, ...o }; });
    return out;
  }

  function add(spec) {
    const start = prep(spec.objs);
    // 실제 카드 이름이 아닌 카드가 있으면 바로 알린다
    Object.values(start).forEach((o) => { if (o.k === 'card' && !isCardId(o.id)) throw new Error(`${spec.id}: 카드 이름 ${o.id}`); });
    const showRun = run(start, spec.show);
    const stepFrames = [];
    const stepRun = run(start, spec.steps.flatMap((s) => s.frames));
    let k = 0;
    const steps = spec.steps.map((s) => {
      const frames = s.frames.map(() => draw(stepRun[k].state, stepRun[k++].kf, true));
      stepFrames.push(...frames);
      const { frames: _f, ...rest } = s;
      return { ...rest, frames };
    });
    const t = {
      ...spec,
      proto3d: `kf-${spec.id}`,
      show: showRun.map((r) => draw(r.state, r.kf, false)),
      steps,
      kf: { start, steps: stepRun.map((r) => ({ say: r.kf.say, state: r.state, ms: r.kf.ms })), marks: spec.marks || [], views: spec.views, labels3d: spec.labels3d || [] },
    };
    delete t.objs;
    TRICKS.push(t);
    return t;
  }

  // ── 쓰기 도우미 ──
  // 카드 여러 장을 한 자리에 쌓는다(앞쪽이 맨 위). 3D에서는 높이가, 2D에서는 살짝 어긋난 모양이 된다.
  const stack = (names, x, z, o = {}) => {
    const dy = names.length > 16 ? 0.006 : 0.016;
    return Object.fromEntries(names.slice().reverse().map((n, i) => [n, { x: x + i * 0.002, z: z - i * 0.004, y: 0.008 + i * dy, hide: false, ...o }]));
  };
  // 카드를 한 줄로 펼친다
  const rowAt = (names, x0, z, dx, o = {}) => Object.fromEntries(names.map((n, i) => [n, { x: x0 + i * dx, z, y: 0.008 + i * 0.012, hide: false, ...o }]));
  // 실제 카드 이름 n장을 objs 형식으로 만든다 (prefix로 이름을 붙인다)
  const cards = (ids, prefix, o = {}) => Object.fromEntries(ids.map((id, i) => [`${prefix}${i}`, { k: 'card', id, x: 0, z: 0, face: false, ...o }]));
  const pick = (n, exclude = [], seed = 7) => L0.shuffle(L0.fullDeck().filter((c) => !exclude.includes(c)), L0.seeded(seed)).slice(0, n);
  const pickHw = (n, exclude = [], seed = 7) => L0.shuffle(L0.hwatuDeck().filter((c) => !exclude.includes(c)), L0.seeded(seed)).slice(0, n);
  const names = (prefix, n) => Array.from({ length: n }, (_, i) => `${prefix}${i}`);

  // 카드 이름: "스페이드 K", 화투는 "11월 오동 광"
  const SUIT = { S: '스페이드', H: '하트', D: '다이아', C: '클럽' };
  const MONTH = ['', '송학', '매조', '벚꽃', '흑싸리', '난초', '모란', '홍싸리', '공산', '국화', '단풍', '오동', '비'];
  const KIND = { G: '광', Y: '열끗', T: '띠', P: '피', Q: '피', R: '쌍피' };
  const nameKo = (id) => {
    const h = /^H(\d+)([GYTPQR])$/.exec(id);
    if (h) return `${h[1]}월 ${MONTH[h[1]]} ${KIND[h[2]]}`;
    return `${SUIT[id.slice(-1)]} ${id.slice(0, -1)}`;
  };

  globalThis.KF = { add, stack, rowAt, cards, pick, pickHw, names, nameKo, X2, Y2 };
})();
