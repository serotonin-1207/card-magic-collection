// 키프레임으로 적은 마술 25차분: 새 원리 위주.
(function () {
  const L0 = globalThis.Logic;
  const { add, nameKo } = globalThis.KF;
  const coinT = (t) => add({ deck: 'coin', ...t });
  const mindT = (t) => add({ deck: 'mind', ...t });
  const objT = (t) => add({ deck: 'object', ...t });
  const hwT = (t) => add({ deck: 'hwatu', ...t });
  const cardT = (t) => add(t);
  const hand = (side, x, z, y, o = {}) => ({ k: 'hand', side, x, z, y, ...o });
  const note = (txt, x, z, o = {}) => ({ k: 'note', txt, x, z, hide: true, ...o });
  const on = (o = {}) => ({ hide: false, ...o });

  // ════════ 스프레드 컬: 펼치는 사이 네 장을 모아 오기 ════════
  function spreadCull({ id, title, en, hw, ids, keys, unit, group }) {
    const n = ids.length;
    const pos = (i) => ({ x: -1.1 + i * 0.2, z: -0.1, y: 0.008 + i * 0.002 });
    const objs = {};
    ids.forEach((c, i) => { objs[`c${i}`] = { k: 'card', id: c, ...pos(i), face: true }; });
    const keyIdx = ids.map((c, i) => (keys.includes(c) ? i : -1)).filter((i) => i >= 0);
    const others = ids.map((_, i) => i).filter((i) => !keyIdx.includes(i));
    // 컬: 네 장이 펼친 줄 밑에 숨어 오른쪽 끝으로
    const culled = Object.fromEntries(keyIdx.map((i, k) => [`c${i}`, { x: pos(n - 1).x - 0.06 * k, y: 0.002 + k * 0.001 }]));
    const squared = Object.fromEntries(ids.map((_, i) => [`c${i}`, { x: -0.3, z: 0.1, face: false }]));
    const stackY = Object.fromEntries([...others.map((i, k) => [`c${i}`, { y: 0.008 + (keyIdx.length + k) * 0.016 }]), ...keyIdx.map((i, k) => [`c${i}`, { y: 0.008 + k * 0.016 }])]);
    const sq = Object.fromEntries(Object.keys(squared).map((k) => [k, { ...squared[k], ...stackY[k] }]));
    const produce = Object.fromEntries(keyIdx.map((i, k) => [`c${i}`, { x: -0.3 + k * 0.32, z: 0.6, y: 0.008, face: true }]));
    const deckAt = Object.fromEntries(others.map((i) => [`c${i}`, { x: -0.95 }]));
    objs.how = note(`펼치며 오른손 손가락으로 ${group}을 하나씩 줄 밑으로 끌어 모음`, 0, -0.6, { w: 1.6, h: 0.2 });
    const t = {
      id, title, en,
      cats: ['손기술'],
      level: 3, mins: 120,
      need: `${unit} 한 벌`,
      hook: `${group}이 덱 여기저기 흩어진 것을 앞면으로 펼쳐 보여 준 다음, 덱을 모아 손가락을 튕기자 ${group}이 한꺼번에 나타납니다.`,
      effect: `덱을 앞면이 보이게 테이블 위에 넓게 펼쳐 ${group}이 여기저기 흩어져 있음을 보여 줍니다. 덱을 모아 뒤집고 손가락을 튕긴 뒤, 덱 맨 아래에서 ${group}을 차례로 꺼냅니다.`,
      principle: `"스프레드 컬"입니다. ${unit}를 두 손 사이로 펼쳐 보이며 이야기하는 동안, 오른손 손가락으로 원하는 ${unit}를 하나씩 펼친 줄 아래로 끌어당겨 모아 둡니다. 관객에게는 그냥 ${unit}를 넘겨 보는 것처럼 보입니다. 다 모은 뒤 덱을 합치면 모은 ${unit}들이 맨 아래(또는 맨 위)에 모입니다.`,
      objs,
      show: [
        { say: `${group}이 여기저기 흩어져 있습니다.`, at: {}, hl: keyIdx.map((i) => `c${i}`) },
        { say: '덱을 모아서…', at: sq },
        { say: '손가락을 튕기면…', at: deckAt },
        { say: `${group}이 모였습니다!`, at: produce, hl: keyIdx.map((i) => `c${i}`) },
      ],
      steps: [
        { t: '펼치며 끌어 모읍니다',
          text: `${unit}를 왼손에서 오른손으로 펼쳐 넘기면서, 원하는 ${unit}가 오면 오른손 가운뎃손가락으로 그 ${unit}를 아래로 살짝 눌러 펼친 줄 밑으로 끌어당깁니다. 다음 ${unit}도 같은 방법으로 그 아래에 모읍니다.`,
          tip: '처음에는 한 장씩 천천히 연습하세요. 펼치는 리듬이 끊기면 안 되므로, 말하는 것과 손을 함께 움직여야 합니다.',
          frames: [{ say: '줄 밑으로', at: { how: on(), ...culled }, secret: keyIdx.map((i) => `c${i}`) }] },
        { t: '모아서 맨 아래로',
          text: `펼친 ${unit}를 모으면 끌어 모은 ${unit}들이 덱 맨 아래에 함께 놓입니다.`,
          frames: [{ say: '맨 아래', at: { how: { hide: true }, ...sq }, secret: keyIdx.map((i) => `c${i}`) }] },
        { t: '하나씩 꺼냅니다',
          text: `손가락을 튕기는 등 마법의 순간을 만든 뒤 덱 맨 아래에서 ${group}을 하나씩 꺼내 늘어놓습니다.`,
          frames: [{ say: '나타남', at: { ...deckAt, ...produce }, hl: keyIdx.map((i) => `c${i}`) }] },
      ],
      marks: keyIdx.map((i) => `c${i}`),
      mistakes: [`끌어 모은 ${unit}가 펼친 줄 밖으로 삐져나오면 바로 보입니다.`, '관객이 가까이서 내려다보면 손가락 움직임이 보일 수 있습니다. 조금 떨어져 앉게 하세요.'],
      patter: `"흩어진 ${group}도 부르면 모입니다."`,
    };
    return hw ? hwT(t) : cardT(t);
  }
  spreadCull({ id: 'spread-cull', title: '펼쳐 보인 뒤 모여 나오는 네 에이스', en: 'Spread Cull', ids: ['5C', 'AS', '9D', '3H', 'AH', 'KC', '7S', 'AD', '2C', '8H', 'AC', 'QS'], keys: ['AS', 'AH', 'AD', 'AC'], unit: '카드', group: '에이스 네 장' });
  spreadCull({ id: 'hw-spread-cull', title: '펼쳐 보인 뒤 모여 나오는 네 광', en: 'Hwatu Spread Cull', hw: true, ids: ['H2P', 'H1G', 'H4P', 'H5P', 'H3G', 'H6P', 'H7P', 'H8G', 'H9P', 'H10P', 'H12G', 'H11P'], keys: ['H1G', 'H3G', 'H8G', 'H12G'], unit: '패', group: '광 네 장' });

  // ════════ 핑키 카운트: 부른 장수를 손끝으로 정확히 ════════
  function pinkyCount({ id, title, en, hw, ids, want, unit }) {
    const n = ids.length;
    const dy = 0.016;
    const DX = -0.45;
    const objs = {};
    ids.forEach((c, i) => { objs[`d${i}`] = { k: 'card', id: c, x: DX, z: 0.1, y: 0.008 + (n - 1 - i) * dy, face: false }; });
    objs.ask = note(`"${want}장!"`, 0.75, -0.55, { w: 0.45, h: 0.22 });
    objs.feel = note('새끼손가락으로 모서리를 한 장씩 "톡톡" 떨어뜨리며 셈', DX, -0.62, { w: 1.4, h: 0.2 });
    const moved = Object.fromEntries(ids.slice(0, want).map((_, i) => [`d${i}`, { x: 0.45 }]));
    const spread = Object.fromEntries(ids.slice(0, want).map((_, i) => [`d${i}`, { x: 0.05 + i * 0.16, z: 0.55, y: 0.008 + i * 0.002 }]));
    const t = {
      id, title, en,
      cats: ['손기술'],
      level: 2, mins: 60,
      need: `${unit} 한 벌`,
      hook: `관객이 1부터 10 사이 숫자를 부르면, 마술사가 덱을 보지도 않고 한 번에 정확히 그만큼의 ${unit}를 떼어 냅니다.`,
      effect: `관객이 "${want}장"이라고 부릅니다. 마술사는 덱을 쥔 손을 내려다보지도 않고 위에서 한 덩어리를 떼어 테이블에 놓습니다. 관객이 세어 보면 정확히 ${want}장입니다.`,
      principle: `"핑키 카운트"입니다. 덱을 왼손에 쥐고 엄지로 위쪽을 살짝 누른 채, 새끼손가락 끝으로 덱 오른쪽 아래 모서리를 한 장씩 아래로 "톡, 톡" 떨어뜨리듯 넘기며 셉니다. 원하는 장수가 되면 그 자리에 새끼손가락을 넣어 틈을 잡고, 그 위를 들어 올립니다. 관객과 이야기하는 동안 손안에서 조용히 세는 것이 요령입니다.`,
      objs,
      show: [
        { say: '1부터 10 사이 숫자를 불러 주세요.', at: { ask: on() } },
        { say: '…한 번에 떼어 냅니다.', at: moved },
        { say: `세어 보세요. 정확히 ${want}장!`, at: spread, hl: Object.keys(spread) },
      ],
      steps: [
        { t: '모서리를 한 장씩 넘깁니다',
          text: `덱을 왼손에 쥐고, 새끼손가락 끝 살을 덱 오른쪽 아래 모서리에 댑니다. 손가락 끝을 살짝 당기면 맨 위부터 ${unit}가 한 장씩 손가락 끝을 넘어 떨어집니다. 그 느낌을 한 장씩 셉니다.`,
          tip: '처음에는 눈으로 보며 한 장씩 넘기는 연습을 하고, 익숙해지면 눈을 감고도 셀 수 있게 연습하세요. 새 덱이 넘기기 쉽습니다.',
          frames: [{ say: '톡톡', at: { feel: on() }, secret: Object.keys(moved) }] },
        { t: '틈을 잡고 떼어 냅니다',
          text: '원하는 장수가 되면 새끼손가락으로 틈을 잡아 두고, 오른손으로 그 위 덩어리를 들어 올립니다.',
          frames: [{ say: '떼어 냄', at: { feel: { hide: true }, ...moved } }] },
        { t: '관객이 세게 합니다',
          text: `떼어 낸 ${unit}를 관객이 직접 세게 하면 더 놀랍습니다.`,
          frames: [{ say: '정확히', at: spread, hl: Object.keys(spread) }] },
      ],
      marks: Object.keys(moved),
      mistakes: [`${unit}가 두 장씩 붙어 넘어가면 틀립니다. 덱을 미리 잘 풀어 두세요.`, '세는 동안 손가락이 크게 움직이면 보입니다. 아주 작게 움직이세요.'],
      patter: '"손가락이 숫자를 압니다."',
    };
    return hw ? hwT(t) : cardT(t);
  }
  pinkyCount({ id: 'pinky-count', title: '부른 장수를 한 번에 떼어 내기', en: 'Pinky Count', ids: ['2D', '7C', '4S', '9H', 'JS', '3C', '6D', '10C', 'QH', '5S'], want: 7, unit: '카드' });
  pinkyCount({ id: 'hw-pinky-count', title: '부른 장수의 화투를 한 번에 떼어 내기', en: 'Hwatu Pinky Count', hw: true, ids: ['H2P', 'H3P', 'H4P', 'H5P', 'H6P', 'H7P', 'H9P', 'H10P', 'H11P', 'H12P'], want: 6, unit: '패' });

  // ════════ 동전 ════════

  {
    const p = 0.7;
    const v = L0.vonNeumann(p);
    const flips = ['HH', 'TT', 'HT'];
    const objs = {
      bent: { k: 'coin', x: -0.9, z: -0.4, y: 0.03, s: 1.3, r: 20 },
      tag: { k: 'note', txt: '휜 동전 (앞이 70%)', x: -0.9, z: -0.1, w: 0.62, h: 0.2 },
      rule: note('두 번 던져서\n앞-뒤 → 관객 승\n뒤-앞 → 마술사 승\n같으면 다시', 0.85, -0.3, { w: 0.62, h: 0.5 }),
      math: note(`앞뒤 확률 = ${p} × ${(1 - p).toFixed(1)} = 뒤앞 확률`, 0, 0.75, { w: 1.2, h: 0.2 }),
    };
    flips.forEach((f, k) => {
      objs[`a${k}`] = note(f[0] === 'H' ? '앞' : '뒤', -0.35, -0.45 + k * 0.32, { w: 0.25, h: 0.22 });
      objs[`b${k}`] = note(f[1] === 'H' ? '앞' : '뒤', -0.05, -0.45 + k * 0.32, { w: 0.25, h: 0.22 });
      objs[`r${k}`] = note(f === 'HT' ? '관객 승!' : '다시', 0.3, -0.45 + k * 0.32, { w: 0.35, h: 0.22 });
    });
    coinT({
      id: 'fair-bent-coin',
      title: '휜 동전으로 하는 공평한 내기',
      en: "Von Neumann's Fair Coin",
      cats: ['수학 원리'],
      level: 1, mins: 10,
      need: '동전 1개 (한쪽이 잘 나오게 휜 것이라고 소개)',
      hook: '앞이 훨씬 잘 나오는 "휜 동전"을 보여 주고, 이 동전으로 완벽하게 공평한 내기를 만들어 보이겠다고 합니다.',
      effect: '관객이 보기에도 앞이 자주 나오는 동전입니다. 마술사는 "두 번씩 던져서 앞-뒤면 당신이, 뒤-앞이면 제가 이기고, 같으면 다시"라는 규칙을 냅니다. 여러 번 해 보면 두 사람이 이기는 횟수가 거의 같습니다.',
      principle: `수학자 폰 노이만이 생각해 낸 방법입니다. 앞이 나올 확률이 얼마이든(여기서는 ${p}), 두 번 던져 "앞-뒤"가 나올 확률은 ${p} × ${(1 - p).toFixed(1)}이고 "뒤-앞"은 ${(1 - p).toFixed(1)} × ${p}로 정확히 같습니다. 곱하는 순서만 다를 뿐이기 때문입니다. "앞-앞"과 "뒤-뒤"는 버리고 다시 던지면 됩니다.`,
      objs,
      show: [
        { say: '앞이 잘 나오는 휜 동전입니다. 그래도 공평한 내기를 만들 수 있습니다.', at: { rule: on() } },
        ...flips.map((f, k) => ({ say: `${k + 1}번째: ${f === 'HH' ? '앞, 앞 → 다시' : f === 'TT' ? '뒤, 뒤 → 다시' : '앞, 뒤 → 관객 승!'}`, at: { [`a${k}`]: on(), [`b${k}`]: on(), [`r${k}`]: on() } })),
      ],
      steps: [
        { t: '두 번씩 던집니다',
          text: '동전을 두 번 던져 순서대로 적습니다. 앞-뒤면 한쪽, 뒤-앞이면 다른 쪽이 이기고, 같은 면이 두 번 나오면 버리고 다시 던집니다.',
          frames: [{ say: '규칙', at: { rule: on() }, secret: ['rule'] }] },
        { t: '왜 공평한가',
          text: `"앞-뒤"와 "뒤-앞"은 같은 두 확률을 순서만 바꿔 곱한 것이라 늘 같습니다(${(v.ht * 100).toFixed(0)}% 대 ${(v.th * 100).toFixed(0)}%). 남은 ${(v.again * 100).toFixed(0)}%는 다시 던지는 경우입니다.`,
          tip: '동전이 많이 휠수록 "다시"가 자주 나와 오래 걸립니다. 그래도 결과는 늘 공평합니다.',
          frames: [{ say: '같은 확률', at: { math: on() }, secret: ['math'] }] },
        { t: '여러 번 해 봅니다',
          text: '스무 판쯤 해서 승수를 비교하면 거의 비슷하게 나옵니다.',
          frames: flips.map((f, k) => ({ say: f, at: { math: { hide: true }, [`a${k}`]: on(), [`b${k}`]: on(), [`r${k}`]: on() } })) },
      ],
      marks: ['r2'],
      mistakes: ['"앞-앞"을 무승부로 세지 말고 꼭 버려야 합니다.', '두 번 던지는 사이 동전을 바꾸면 안 됩니다.'],
      patter: '"비뚤어진 동전도 공평하게 쓸 수 있습니다."',
    });
  }

  coinT({
    id: 'water-drop-lens',
    title: '물 한 방울 돋보기로 커지는 동전 글씨',
    en: 'Water Drop Magnifier',
    cats: ['셀프워킹'],
    level: 1, mins: 5,
    need: '동전 1개, 투명한 비닐(랩)이나 투명 필름, 물, 빨대',
    hook: '동전 위에 투명한 랩을 덮고 물 한 방울을 떨어뜨리자, 그 아래 동전의 숫자와 그림이 돋보기를 댄 것처럼 커져 보입니다.',
    effect: '동전 위에 투명한 랩을 살짝 띄워 덮습니다. 빨대로 물 한 방울을 랩 위에 떨어뜨리면 물방울 아래의 동전 글씨가 크게 확대되어 보입니다. 물방울을 옮기면 확대되는 곳도 따라 움직입니다.',
    principle: '"볼록렌즈"입니다. 물방울은 표면 장력 때문에 둥글게 부풀어 가운데가 볼록한 렌즈 모양이 됩니다. 볼록렌즈는 빛을 모아 가까이 있는 물체를 크게 보이게 합니다. 물방울이 작고 둥글수록 더 크게 확대됩니다. 옛날 과학자 레이우엔훅은 이렇게 작은 구슬 렌즈로 세균을 처음 보았습니다.',
    objs: {
      c: { k: 'coin', x: 0, z: 0.05, y: 0.012, s: 2.2 },
      film: { k: 'note', txt: '', x: 0, z: 0.05, y: 0.15, w: 0.9, h: 0.7 },
      drop: { k: 'ball', x: 0, z: 0.0, y: 0.2, s: 0.9, color: '#7fb3e0', hide: true },
      big: note('100 ← 크게!', 0.65, -0.45, { w: 0.55, h: 0.22, big: true }),
      straw: { k: 'pencil', x: 0.55, z: -0.35, y: 0.45, r: 60, s: 0.5 },
      why: note('둥근 물방울 = 볼록렌즈', -0.75, 0.65, { w: 0.75, h: 0.2 }),
    },
    show: [
      { say: '동전 위에 투명한 랩을 덮었습니다.', at: {} },
      { say: '물 한 방울을 떨어뜨리면…', at: { drop: on(), straw: { x: 0.15, z: -0.15 } } },
      { say: '글씨가 크게 보입니다!', at: { big: on(), straw: { x: 0.55, z: -0.35 } }, hl: ['drop', 'big'] },
    ],
    steps: [
      { t: '랩을 살짝 띄웁니다',
      text: '동전 양옆에 지우개 두 개를 놓고 그 위에 랩을 걸쳐, 동전과 랩 사이를 1cm쯤 띄웁니다.',
        frames: [{ say: '띄우기', at: {}, hl: ['film'] }] },
      { t: '물방울을 떨어뜨립니다',
        text: '빨대 끝에 물을 묻혀 작고 동그란 물방울 하나를 떨어뜨립니다. 물방울이 둥글게 서 있어야 합니다.',
        tip: '랩에 기름기가 있으면 물방울이 퍼집니다. 새 랩을 쓰고, 물방울은 작을수록 더 크게 확대됩니다.',
        frames: [{ say: '볼록렌즈', at: { drop: on(), why: on(), straw: { x: 0.15, z: -0.15 } }, secret: ['why'] }] },
      { t: '확대된 글씨를 보여 줍니다',
        text: '위에서 내려다보면 물방울 아래 글씨가 커집니다. 랩 높이를 바꾸면 확대 정도가 달라집니다.',
        frames: [{ say: '확대', at: { why: { hide: true }, big: on(), straw: { x: 0.55, z: -0.35 } }, hl: ['drop', 'big'] }] },
    ],
    marks: ['drop'],
    mistakes: ['물방울이 납작하면 확대가 거의 되지 않습니다.', '랩이 동전에 닿으면 초점이 맞지 않습니다. 조금 띄우세요.'],
    patter: '"물 한 방울도 돋보기가 됩니다."',
  });

  // ════════ 마음 읽기 ════════

  {
    const A = { first: [1, 5], second: [60, 100] };
    const B = { first: [30, 100], second: [4, 5] };
    const tot = (x) => [x.first[0] + x.second[0], x.first[1] + x.second[1]];
    const pct = (r) => `${Math.round(L0.rate(r) * 100)}%`;
    const objs = {
      h: { k: 'note', txt: '     전반      후반      전체', x: 0, z: -0.55, w: 1.5, h: 0.2 },
      a: { k: 'note', txt: `A  ${A.first.join('/')} ${pct(A.first)}   ${A.second.join('/')} ${pct(A.second)}   ?`, x: 0, z: -0.25, w: 1.5, h: 0.22 },
      b: { k: 'note', txt: `B  ${B.first.join('/')} ${pct(B.first)}   ${B.second.join('/')} ${pct(B.second)}   ?`, x: 0, z: 0.05, w: 1.5, h: 0.22 },
      ta: note(`A 전체 ${tot(A).join('/')} = ${pct(tot(A))}`, -0.45, 0.45, { w: 0.75, h: 0.22 }),
      tb: note(`B 전체 ${tot(B).join('/')} = ${pct(tot(B))}`, 0.45, 0.45, { w: 0.75, h: 0.22 }),
      why: note('B는 성공률이 낮은 전반에 많이 던졌고,\nA는 성공률이 높은 후반에 많이 던짐', 0, 0.75, { w: 1.3, h: 0.3 }),
    };
    mindT({
      id: 'simpson-paradox',
      title: '전반도 후반도 졌는데 전체로는 이긴 선수',
      en: "Simpson's Paradox",
      cats: ['수학 원리'],
      level: 1, mins: 10,
      need: '종이와 펜 (표)',
      hook: '두 선수의 슛 기록표를 보여 줍니다. B가 전반에도 후반에도 성공률이 더 높은데, 마술사는 "전체로는 A가 이겼다"고 예언하고, 계산해 보면 정말 그렇습니다.',
      effect: `농구 두 선수의 기록입니다. 전반 성공률은 A ${pct(A.first)}, B ${pct(B.first)}으로 B가 높고, 후반도 A ${pct(A.second)}, B ${pct(B.second)}으로 B가 높습니다. 그런데 전체를 합쳐 보면 A ${pct(tot(A))}, B ${pct(tot(B))}로 A가 훨씬 높습니다.`,
      principle: '"심슨의 역설"입니다. 평균을 낼 때 각 부분의 크기(시도 횟수)가 다르면, 부분마다의 결과와 전체의 결과가 거꾸로 될 수 있습니다. B는 성공률이 낮은 전반에 100번이나 던져 전체 평균이 끌려 내려갔고, A는 성공률이 높은 후반에 100번을 던져 전체 평균이 올라갔습니다. 실제 야구 기록, 병원 치료 성적 등에서도 자주 나타납니다.',
      objs,
      show: [
        { say: '전반도 후반도 B가 성공률이 높습니다.', at: {}, hl: ['b'] },
        { say: '그런데 전체로 합치면…', at: { ta: on(), tb: on() } },
        { say: 'A가 이겼습니다!', at: {}, hl: ['ta'] },
      ],
      steps: [
        { t: '부분마다 B가 높습니다',
          text: `전반 A ${A.first.join('/')}(${pct(A.first)}) < B ${B.first.join('/')}(${pct(B.first)}), 후반 A ${A.second.join('/')}(${pct(A.second)}) < B ${B.second.join('/')}(${pct(B.second)}).`,
          frames: [{ say: '부분', at: {}, hl: ['a', 'b'] }] },
        { t: '시도 횟수가 다릅니다',
          text: '성공률만 보지 말고 시도 횟수를 보면 비밀이 보입니다. B는 어려운 전반에 많이, A는 쉬운 후반에 많이 던졌습니다.',
          tip: '표를 직접 만들 때는 "적은 시도에서는 B가 높고, 많은 시도에서 둘 다 높은 쪽과 낮은 쪽이 갈리도록" 숫자를 고르면 됩니다.',
          frames: [{ say: '시도 횟수', at: { why: on() }, secret: ['why'] }] },
        { t: '전체로 합칩니다',
          text: `성공 수와 시도 수를 각각 더하면 A ${tot(A).join('/')}(${pct(tot(A))}), B ${tot(B).join('/')}(${pct(tot(B))})입니다.`,
          frames: [{ say: 'A 승', at: { why: { hide: true }, ta: on(), tb: on() }, hl: ['ta'] }] },
      ],
      marks: ['ta'],
      mistakes: ['성공률(%)끼리 평균을 내면 안 됩니다. 꼭 성공 수와 시도 수를 각각 더하세요.', '숫자가 복잡하면 관객이 따라오지 못합니다. 표는 크게, 천천히 보여 주세요.'],
      patter: '"부분이 모두 지면 전체도 진다? 꼭 그렇지는 않습니다."',
    });
  }

  {
    const objs = {
      p1: { k: 'note', txt: '관객 1', x: -0.75, z: -0.5, w: 0.42, h: 0.22 },
      p2: { k: 'note', txt: '관객 2', x: 0.75, z: -0.5, w: 0.42, h: 0.22 },
      q: { k: 'note', txt: '질문: 서로 상의하지 않고\n같은 답을 쓰면 성공!', x: 0, z: -0.1, w: 1.1, h: 0.32 },
      a1: note('"앞면"', -0.75, 0.3, { w: 0.42, h: 0.22 }),
      a2: note('"앞면"', 0.75, 0.3, { w: 0.42, h: 0.22 }),
      list: note('동전 앞뒤 → 앞면 / 1~10 → 1이나 7\n서울에서 만날 곳 → 서울역 / 시간 → 정오', 0, 0.68, { w: 1.4, h: 0.3 }),
    };
    mindT({
      id: 'schelling-point',
      title: '말하지 않아도 같은 답을 쓰는 두 사람',
      en: 'Schelling Point',
      cats: ['심리', '2인 마술'],
      level: 1, mins: 10,
      need: '종이와 펜 2세트',
      hook: '처음 만난 두 관객이 서로 보지 않고 각자 답을 적는데, 대부분의 질문에서 둘의 답이 똑같습니다. 마술사는 둘의 "마음이 통하게" 해 줬다고 말합니다.',
      effect: '두 관객을 등지고 앉혀 종이를 줍니다. "동전 앞이냐 뒤냐", "서울에서 약속 없이 만나야 한다면 어디서?", "몇 시에?" 같은 질문을 하면 두 사람이 따로 적은 답이 놀랍게도 자주 같습니다.',
      principle: '"셸링 포인트(초점)"입니다. 상대와 같은 답을 내야 할 때 사람들은 "상대도 떠올릴 만한 가장 눈에 띄는 답"을 고릅니다. 그래서 동전은 앞면, 시간은 정오, 장소는 서울역처럼 누구나 떠올리는 답으로 모입니다. 경제학자 셸링이 처음 실험으로 보여 주었습니다.',
      objs,
      show: [
        { say: '서로 보지 말고, 상대와 같은 답을 쓰세요. "동전 앞이냐 뒤냐?"', at: {} },
        { say: '답을 공개합니다.', at: { a1: on(), a2: on() } },
        { say: '같은 답! 마음이 통했습니다.', at: {}, hl: ['a1', 'a2'] },
      ],
      steps: [
        { t: '"상대와 같은 답"을 쓰라고 합니다',
          text: '"정답은 없고, 상대와 같은 답을 쓰면 이깁니다"라고 분명히 말해야 합니다. 그래야 둘 다 "가장 뻔한 답"을 찾습니다.',
          frames: [{ say: '같은 답 찾기', at: {}, hl: ['q'] }] },
        { t: '초점이 있는 질문을 고릅니다',
          text: '답이 자연스럽게 모이는 질문이 좋습니다. 동전 앞뒤(앞면), 1~10(1이나 7), 서울의 약속 장소(서울역, 광화문), 시간(정오), 색깔(빨강) 등.',
          tip: '마지막 질문은 일부러 어려운 것(예: "아무 단어나")으로 해서 틀리면 "마음의 연결이 끊겼다"며 웃음으로 넘기세요.',
          frames: [{ say: '모이는 답', at: { list: on() }, secret: ['list'] }] },
        { t: '답을 맞춰 봅니다',
          text: '한 문제씩 동시에 종이를 펼치게 합니다. 같은 답이 나올 때마다 박수를 유도하세요.',
          frames: [{ say: '같음', at: { list: { hide: true }, a1: on(), a2: on() }, hl: ['a1', 'a2'] }] },
      ],
      marks: ['a1'],
      mistakes: ['"자유롭게 쓰세요"라고 하면 답이 흩어집니다. 꼭 "상대와 같은 답"이 목표라고 말하세요.', '두 사람이 서로 아는 사이면 너무 쉽습니다. 처음 만난 사람끼리 하면 더 놀랍습니다.'],
      patter: '"서로 모르는 두 사람도 같은 곳을 바라봅니다."',
    });
  }

  // ════════ 물건 ════════

  objT({
    id: 'bottle-tornado',
    title: '병 속에 생기는 회오리',
    en: 'Tornado in a Bottle',
    cats: ['셀프워킹'],
    level: 1, mins: 15,
    need: '같은 페트병 2개(하나에 물 3분의 2), 두꺼운 테이프, 와셔(구멍 난 동전 모양 쇠)',
    hook: '물 든 병을 거꾸로 세우면 물이 꾸르륵거리며 느리게 떨어지는데, 마술사가 한 번 빙글 돌리자 병 속에 회오리가 생기며 물이 순식간에 쏟아져 내려갑니다.',
    effect: '두 페트병의 입구를 맞대 테이프로 붙여, 물이 든 병이 위로 오게 세웁니다. 그냥 두면 물이 꾸르륵 소리를 내며 아주 천천히 내려갑니다. 마술사가 위 병을 원을 그리며 몇 번 돌리자, 병 속에 깔때기 모양 회오리가 생기고 물이 빠르게 쏟아집니다.',
    principle: '"소용돌이"입니다. 그냥 두면 물이 내려가는 길과 공기가 올라오는 길이 같은 입구에서 부딪쳐 번갈아 막힙니다. 병을 돌려 물이 회전하면 가운데에 빈 통로(소용돌이의 눈)가 생겨 공기는 가운데로 올라가고 물은 가장자리로 내려가 막힘 없이 빠져나갑니다.',
    objs: {
      top: { k: 'glass', x: 0, z: -0.25, water: true, flip: true, s: 1.5 },
      bot: { k: 'glass', x: 0, z: 0.4, s: 1.5 },
      twist: note('회오리 (가운데로 공기)', 0.75, -0.2, { w: 0.7, h: 0.2 }),
      glug: note('꾸르륵… 꾸르륵…', -0.75, -0.2, { w: 0.6, h: 0.2 }),
      R: hand('R', 0.6, -0.4, 0.4, { palm: 'front', s: 0.85, hide: true }),
    },
    show: [
      { say: '그냥 두면 꾸르륵, 아주 느리게 내려갑니다.', at: { glug: on() } },
      { say: '병을 빙글빙글 돌리면…', at: { glug: { hide: true }, R: on(), top: { r: 20 } } },
      { say: '회오리! 순식간에 내려갑니다.', at: { top: { water: false, r: 0 }, bot: { water: true }, twist: on(), R: { hide: true } }, hl: ['top', 'bot'] },
    ],
    steps: [
      { t: '두 병을 잇습니다',
        text: '한 병에 물을 3분의 2쯤 채우고, 두 입구 사이에 와셔를 끼운 채 테이프로 단단히 감아 붙입니다.',
        frames: [{ say: '잇기', at: {}, hl: ['top', 'bot'] }] },
      { t: '그냥 두면 막힙니다',
        text: '물이 든 병을 위로 세우면 물과 공기가 좁은 입구에서 서로 길을 막아 꾸르륵거리며 천천히 내려갑니다.',
        frames: [{ say: '꾸르륵', at: { glug: on() }, secret: ['glug'] }] },
      { t: '돌려서 회오리를 만듭니다',
        text: '위 병을 잡고 작은 원을 그리듯 몇 번 돌립니다. 물이 돌기 시작하면 가운데로 공기 길이 생기며 회오리가 보입니다.',
        tip: '물에 반짝이 가루나 식용 색소를 넣으면 회오리가 더 잘 보입니다.',
        frames: [{ say: '회오리', at: { glug: { hide: true }, R: on(), top: { r: 20 } } }, { say: '쏟아짐', at: { top: { water: false, r: 0 }, bot: { water: true }, twist: on(), R: { hide: true } }, hl: ['top', 'bot'] }] },
    ],
    marks: ['top'],
    mistakes: ['테이프를 대충 감으면 물이 샙니다. 싱크대 위에서 하세요.', '너무 세게 돌리면 회오리가 깨집니다. 부드럽게 원을 그리세요.'],
    patter: '"병 속에 작은 태풍을 만들어 보겠습니다."',
  });

  objT({
    id: 'straw-oboe',
    title: '자를수록 높아지는 빨대 피리',
    en: 'Straw Oboe',
    cats: ['셀프워킹'],
    level: 1, mins: 10,
    need: '종이나 플라스틱 빨대, 가위',
    hook: '빨대 끝을 납작하게 눌러 V자로 자르고 불자 "뿌우" 피리 소리가 납니다. 불면서 가위로 빨대를 조금씩 자르자 음이 점점 높아집니다.',
    effect: '빨대 한쪽 끝을 이로 납작하게 누른 뒤 가위로 양쪽 모서리를 잘라 V자 끝을 만듭니다. 그 끝을 입에 물고 세게 불면 오보에 같은 소리가 납니다. 계속 불면서 다른 쪽 끝을 가위로 조금씩 잘라 내면 소리가 "도레미"처럼 점점 높아집니다.',
    principle: '"떨림판(리드)과 관의 길이"입니다. V자로 자른 납작한 끝이 바람에 빠르게 열렸다 닫혔다 하며 떨리고(리드), 그 떨림이 빨대 안의 공기를 울립니다. 빨대가 짧을수록 안의 공기 기둥이 짧아져 더 빨리 떨리므로 소리가 높아집니다. 오보에, 클라리넷 같은 악기의 원리입니다.',
    objs: {
      straw: { k: 'pencil', x: 0, z: 0.05, y: 0.05, s: 1.4 },
      v: note('V자로 자른 끝 = 떨림판', -0.85, -0.35, { w: 0.75, h: 0.2 }),
      snd: note('뿌우~', -0.95, 0.35, { w: 0.35, h: 0.2 }),
      snd2: note('삐이~ (더 높게)', -0.85, 0.35, { w: 0.55, h: 0.2 }),
      cut: note('✂ 조금씩 자름', 0.95, -0.35, { w: 0.5, h: 0.2 }),
    },
    show: [
      { say: '납작하게 V자로 자른 빨대를 불면…', at: { snd: on() } },
      { say: '불면서 끝을 잘라 가면…', at: { snd: { hide: true }, cut: on(), straw: { s: 1.0, x: -0.2 } } },
      { say: '소리가 점점 높아집니다!', at: { snd2: on(), straw: { s: 0.7, x: -0.35 } }, hl: ['snd2'] },
    ],
    steps: [
      { t: 'V자 떨림판을 만듭니다',
        text: '빨대 끝 2cm를 이로 꾹 눌러 납작하게 만들고, 가위로 양쪽 모서리를 비스듬히 잘라 V자로 만듭니다.',
        frames: [{ say: '떨림판', at: { v: on() }, secret: ['v'] }] },
      { t: '입술로 물고 세게 붑니다',
        text: 'V자 부분을 입술 안쪽에 물고, 입술로 살짝 누른 채 세게 붑니다. 처음엔 소리가 안 나도 입술 누르는 힘을 바꿔 가며 시도하세요.',
        tip: '종이 빨대보다 얇은 플라스틱 빨대가 소리가 잘 납니다. 침이 많이 묻으면 떨림판이 눅눅해지니 새로 만드세요.',
        frames: [{ say: '뿌우', at: { v: { hide: true }, snd: on() } }] },
      { t: '잘라서 음을 높입니다',
        text: '불면서 다른 사람이 반대쪽 끝을 가위로 1cm씩 잘라 내면 소리가 점점 높아집니다. 길이가 다른 빨대 여러 개로 간단한 음계를 만들 수도 있습니다.',
        frames: [{ say: '높아짐', at: { snd: { hide: true }, cut: on(), straw: { s: 0.7, x: -0.35 }, snd2: on() }, hl: ['snd2'] }] },
    ],
    marks: ['straw'],
    mistakes: ['V자를 너무 깊게 자르면 떨림판이 약해 소리가 안 납니다.', '불면서 자를 때 입술 가까이를 자르지 않도록 조심하세요.'],
    patter: '"가위가 작곡을 합니다."',
  });
})();
