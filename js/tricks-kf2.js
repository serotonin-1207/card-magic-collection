// 키프레임으로 적은 마술 2차분: 동전·생활 도구·숫자·트럼프·화투를 고르게.
(function () {
  const L0 = globalThis.Logic;
  const { add, stack, cards, pick, pickHw, names, nameKo } = globalThis.KF;
  const coinT = (t) => add({ deck: 'coin', ...t });
  const mindT = (t) => add({ deck: 'mind', ...t });
  const objT = (t) => add({ deck: 'object', ...t });
  const hwT = (t) => add({ deck: 'hwatu', ...t });
  const cardT = (t) => add(t);
  const hand = (side, x, z, y, o = {}) => ({ k: 'hand', side, x, z, y, ...o });
  const note = (txt, x, z, o = {}) => ({ k: 'note', txt, x, z, hide: true, ...o });
  const on = (o = {}) => ({ hide: false, ...o });
  const put = (objs, pos) => Object.keys(pos).forEach((k) => Object.assign(objs[k], pos[k]));

  function noteTrick({ lines, env, final, startSay, ...meta }) {
    const objs = {};
    lines.forEach(([txt], i) => { objs[`n${i}`] = note(txt, -0.15, -0.72 + i * 0.3, { w: 1.2, h: 0.26 }); });
    if (env) {
      objs.env = { k: 'note', txt: '예언', x: 1.05, z: -0.72, w: 0.42, h: 0.28 };
      objs.pred = note(env, 1.05, -0.72, { w: 0.42, h: 0.28 });
    }
    const last = `n${lines.length - 1}`;
    const show = [
      { say: startSay, at: {} },
      ...lines.map(([, say], i) => ({ say, at: { [`n${i}`]: on() } })),
      env ? { say: final, at: { env: { hide: true }, pred: on() }, hl: ['pred', last] } : { say: final, at: {}, hl: [last] },
    ];
    return { objs, show, marks: env ? ['pred'] : [last], ...meta };
  }

  // ════════ 동전 ════════

  coinT({
    id: 'coin-through-table',
    title: '테이블을 뚫는 동전',
    en: 'Coin Through Table',
    cats: ['손기술'],
    level: 2, mins: 40,
    need: '동전 1개, 테이블',
    hook: '손바닥으로 테이블을 탁 치면 동전이 테이블을 뚫고 아래로 떨어집니다.',
    effect: '오른손이 동전을 쥐고, 왼손은 테이블 아래로 갑니다. 오른손으로 테이블을 탁 치고 펴면 동전이 없고, 테이블 아래의 왼손에서 동전이 나옵니다.',
    principle: '오른손이 동전을 가져가는 척할 때 프렌치 드롭으로 동전을 왼손에 남깁니다. 왼손은 동전을 쥔 채 "받으러" 테이블 아래로 가므로, 관객은 동전이 처음부터 왼손에 있다는 생각을 하지 못합니다.',
    objs: {
      L: hand('L', -0.45, 0.15, 0.3),
      coin: { k: 'coin', x: -0.45, z: -0.15, y: 0.42 },
      R: hand('R', 0.55, 0.05, 0.45, { palm: 'down' }),
    },
    show: [
      { say: '왼손 손끝에 동전입니다. 오른손으로 가져갑니다.', at: { R: { x: -0.43, z: -0.05, closed: true }, coin: { y: 0.35, z: 0.12 } } },
      { say: '왼손은 동전을 받으러 테이블 아래로 갑니다.', at: { R: { x: 0.3, z: -0.1 }, L: { y: -0.25, z: 0.55, closed: true }, coin: { y: -0.28, z: 0.55 } }, label: [[-0.45, 0.85, '테이블 아래', 'plain']] },
      { say: '오른손으로 테이블을 탁!', at: { R: { y: 0.04, palm: 'down', closed: false } } },
      { say: '동전이 테이블을 뚫고 아래로 떨어졌습니다.', at: { L: { y: 0.3, z: 0.15, closed: false }, coin: { y: 0.35, z: 0.12 } }, hl: ['coin'] },
    ],
    steps: [
      { t: '프렌치 드롭으로 동전을 남깁니다',
        text: '왼손 손끝의 동전을 오른손이 덮어 가져가는 척하고, 덮는 순간 왼손이 동전을 놓아 손 안으로 떨어뜨립니다(프렌치 드롭 참고).',
        frames: [{ say: '동전은 왼손에 남습니다', at: { R: { x: -0.43, z: -0.05, closed: true }, coin: { y: 0.35, z: 0.12 } }, secret: ['coin'] }] },
      { t: '왼손이 테이블 아래로 갑니다',
        text: '"아래에서 받겠습니다"라며 동전을 쥔 왼손을 자연스럽게 테이블 아래로 넣습니다. 오른손은 동전을 쥔 척 테이블 위에 둡니다.',
        frames: [{ say: '동전은 처음부터 왼손에', at: { R: { x: 0.3, z: -0.1 }, L: { y: -0.25, z: 0.55, closed: true }, coin: { y: -0.28, z: 0.55 } }, secret: ['coin'], label: [[-0.45, 0.85, '테이블 아래']] }] },
      { t: '치고 나서 왼손을 꺼냅니다',
        text: '오른손을 테이블에 탁 치면서 아래의 왼손으로 동전을 테이블 밑면에 톡 부딪쳐 소리를 내면 더 실감 납니다. 오른손을 들어 비어 있음을 보여 주고, 왼손을 꺼내 동전을 보여 줍니다.',
        tip: '치는 소리와 아래에서 나는 소리가 동시에 나야 진짜처럼 들립니다.',
        frames: [{ say: '탁!', at: { R: { y: 0.04, closed: false } } }, { say: '동전이 아래에서 나옵니다', at: { L: { y: 0.3, z: 0.15, closed: false }, coin: { y: 0.35, z: 0.12 } }, hl: ['coin'] }] },
    ],
    marks: ['coin'],
    labels3d: [{ id: 'coin', text: '동전' }],
    mistakes: ['프렌치 드롭이 서툴면 시작부터 들킵니다. 그 기술을 먼저 익히세요.', '왼손을 테이블 아래로 넣는 동작이 급하면 의심받습니다.'],
    patter: '"동전은 생각보다 약해서, 세게 치면 테이블도 뚫고 지나갑니다."',
  });

  coinT({
    id: 'coin-from-ear',
    title: '귀에서 나오는 동전',
    en: 'Coin From Ear',
    cats: ['손기술'],
    level: 1, mins: 15,
    need: '동전 1개',
    hook: '빈손을 관객의 귀에 갖다 대면 동전이 나옵니다. 아이들이 가장 좋아하는 마술입니다.',
    effect: '빈 두 손을 보여 준 뒤 관객의 귀 뒤를 살짝 만지면 손끝에 동전이 나타납니다.',
    principle: '동전을 오른손 가운데 손가락과 약지의 둘째 마디 안쪽에 가볍게 끼워 둡니다(핑거 팜). 손을 자연스럽게 굽히면 동전이 보이지 않습니다. 귀 뒤에서 엄지로 동전을 손끝으로 밀어 올립니다.',
    objs: {
      ear: { k: 'note', txt: '관객의 귀', x: -0.75, z: -0.55, w: 0.5, h: 0.28 },
      L: hand('L', -0.35, 0.25, 0.3),
      R: hand('R', 0.4, 0.25, 0.3, { palm: 'down' }),
      coin: { k: 'coin', x: 0.4, z: 0.12, y: 0.25, hide: true },
    },
    show: [
      { say: '두 손 모두 비어 있습니다.', at: {} },
      { say: '그런데 귀 뒤에 뭔가 있네요.', at: { R: { x: -0.55, z: -0.4, y: 0.4 }, coin: { x: -0.55, z: -0.55, y: 0.36 } } },
      { say: '동전이 나왔습니다.', at: { coin: on({ y: 0.5, z: -0.62 }) }, hl: ['coin'] },
    ],
    steps: [
      { t: '동전을 손가락 안쪽에 숨깁니다',
        text: '오른손 가운데 손가락과 약지 둘째 마디 위에 동전을 올리고 손가락을 살짝 굽힙니다. 손등을 관객 쪽으로 하면 손이 비어 보입니다.',
        frames: [{ say: '핑거 팜: 손가락 안쪽에 동전', at: { coin: on() }, secret: ['coin'] }] },
      { t: '왼손을 먼저 보여 줍니다',
        text: '왼손을 활짝 펴 보여 주며 시선을 끌고, 오른손은 손등만 보이게 둡니다.',
        frames: [{ say: '왼손은 정말로 비어 있습니다', at: {}, secret: ['coin'] }] },
      { t: '귀 뒤에서 밀어 올립니다',
        text: '오른손을 관객의 귀 뒤로 가져가, 엄지로 동전을 손끝까지 밀어 올리며 꺼냅니다. "귀에 동전을 숨겨 두셨네요"라고 말합니다.',
        tip: '귀를 실제로 살짝 만져야 관객이 "거기서 나왔다"고 느낍니다.',
        frames: [{ say: '귀 뒤에서 나옵니다', at: { R: { x: -0.55, z: -0.4, y: 0.4 }, coin: { x: -0.55, z: -0.62, y: 0.5 } }, hl: ['coin'] }] },
    ],
    marks: ['coin'],
    mistakes: ['손가락을 쫙 펴면 동전이 떨어집니다. 자연스럽게 굽힌 손 모양을 유지하세요.', '어린이의 귀를 세게 만지지 마세요.'],
    patter: '"귀를 잘 씻으셨네요. 동전이 반짝입니다."',
  });

  coinT({
    id: 'coin-through-hand',
    title: '손등을 뚫는 동전',
    en: 'Coin Through Hand',
    cats: ['손기술'],
    level: 1, mins: 20,
    need: '같은 동전 2개',
    hook: '주먹 위에 올린 동전을 문지르면 손등을 뚫고 주먹 안으로 들어갑니다.',
    effect: '왼손 주먹을 엎어 두고 손등에 동전을 올립니다. 오른손으로 동전을 문지르고 손을 떼면 동전이 사라졌고, 왼손 주먹을 펴면 그 안에 동전이 있습니다.',
    principle: '같은 동전이 두 개입니다. 하나는 처음부터 왼손 주먹 안에 쥐고 있습니다. 손등의 동전은 오른손으로 문지르다가 손가락 안쪽에 쥐고 가져갑니다.',
    objs: {
      L: hand('L', -0.2, 0.15, 0.25, { palm: 'down', closed: true }),
      inner: { k: 'coin', x: -0.2, z: 0.0, y: 0.2, hide: true },
      top: { k: 'coin', x: -0.2, z: 0.12, y: 0.33 },
      R: hand('R', 0.55, 0.1, 0.45, { palm: 'down' }),
    },
    show: [
      { say: '주먹 위에 동전을 올립니다.', at: {} },
      { say: '오른손으로 문지릅니다.', at: { R: { x: -0.15, z: 0.08, y: 0.45 } } },
      { say: '동전이 사라졌습니다.', at: { R: { x: 0.55, z: 0.1, closed: true }, top: { hide: true } } },
      { say: '주먹을 펴면 안에 있습니다.', at: { L: { palm: 'up', closed: false, y: 0.3 }, inner: on({ y: 0.35, z: 0.1 }) }, hl: ['inner'] },
    ],
    steps: [
      { t: '주먹 안에 동전 하나를 숨겨 둡니다',
        text: '같은 동전 두 개 중 하나를 왼손에 쥐고 주먹을 엎어 둡니다. 관객은 이 동전을 모릅니다.',
        frames: [{ say: '주먹 안의 동전', at: { inner: on() }, secret: ['inner'] }] },
      { t: '손등의 동전을 문지르며 가져갑니다',
        text: '손등의 동전을 오른손 손가락으로 원을 그리며 문지르다가, 손가락 안쪽으로 쓸어 쥡니다. 오른손은 그대로 문지르는 척을 몇 번 더 하고 손을 뗍니다.',
        tip: '동전을 쥔 뒤에도 문지르는 동작을 멈추지 마세요. 멈추는 순간이 가장 수상합니다.',
        frames: [{ say: '문지르며 오른손에 쥡니다', at: { R: { x: -0.15, z: 0.08, y: 0.45 }, top: { x: -0.15, z: 0.0, y: 0.4 } }, secret: ['top', 'inner'] }, { say: '오른손은 동전을 쥔 채 떠납니다', at: { R: { x: 0.55, z: 0.1, closed: true }, top: { x: 0.55, z: -0.02, y: 0.4, hide: false } }, secret: ['top', 'inner'] }] },
      { t: '주먹을 펴고, 오른손 동전은 치웁니다',
        text: '왼손 주먹을 펴 동전을 보여 줍니다. 관객이 동전을 보는 사이 오른손의 동전은 주머니에 넣습니다.',
        frames: [{ say: '주먹 안에 동전', at: { L: { palm: 'up', closed: false, y: 0.3 }, inner: { y: 0.35, z: 0.1 }, top: { hide: true } }, hl: ['inner'] }] },
    ],
    marks: ['inner'],
    mistakes: ['두 동전의 연도나 모양이 다르면 눈치 빠른 관객이 알아챕니다. 같은 동전을 쓰세요.'],
    patter: '"손등은 생각보다 얇습니다. 문지르면 동전 하나쯤은 지나갑니다."',
  });

  coinT({
    id: 'jumping-coin',
    title: '건너뛰는 동전',
    en: 'Jumping Coin',
    cats: ['손기술'],
    level: 2, mins: 40,
    need: '동전 2개',
    hook: '양손에 하나씩 쥔 동전 중 하나가 손을 건너 다른 손으로 옮겨 갑니다.',
    effect: '양손 손바닥에 동전을 하나씩 올립니다. 두 손을 동시에 뒤집어 주먹을 쥐었다가 펴면, 오른손은 비었고 왼손에 동전이 두 개 있습니다.',
    principle: '손을 뒤집는 순간 오른손의 동전을 왼손 쪽으로 던집니다. 두 손이 가까이 있고 함께 움직이므로 동전이 건너가는 짧은 순간이 보이지 않습니다.',
    objs: {
      L: hand('L', -0.32, 0.15, 0.3),
      R: hand('R', 0.32, 0.15, 0.3),
      a: { k: 'coin', x: -0.32, z: 0.05, y: 0.35 },
      b: { k: 'coin', x: 0.32, z: 0.05, y: 0.35 },
    },
    show: [
      { say: '양손에 동전 하나씩입니다.', at: {} },
      { say: '두 손을 동시에 뒤집어 쥡니다.', at: { L: { palm: 'down', closed: true }, R: { palm: 'down', closed: true }, a: { y: 0.27 }, b: { x: -0.29, z: 0.08, y: 0.27 } } },
      { say: '손을 펴면…', at: { L: { palm: 'up', closed: false }, R: { palm: 'up', closed: false }, a: { y: 0.35 }, b: { x: -0.28, z: 0.15, y: 0.36 } }, hl: ['a', 'b'] },
    ],
    steps: [
      { t: '두 손을 가깝게 둡니다',
        text: '동전이 놓인 두 손바닥을 15cm쯤 떨어뜨려 나란히 둡니다. 오른손 동전은 손바닥 가운데보다 엄지 쪽에 둡니다.',
        frames: [{ say: '오른손 동전은 엄지 쪽', at: { b: { x: 0.25 } }, secret: ['b'] }] },
      { t: '뒤집는 순간 던집니다',
        text: '두 손을 동시에 안쪽으로 빠르게 뒤집으며 주먹을 쥡니다. 오른손이 뒤집힐 때 동전이 왼손 쪽으로 튕겨 나가고, 왼손은 뒤집히며 자기 동전과 날아온 동전을 함께 받습니다.',
        tip: '처음에는 동전 하나만으로 오른손에서 왼손으로 던져 받는 연습을 하세요. 손의 간격이 넓으면 실패합니다.',
        frames: [{ say: '오른손 동전이 왼손으로 날아갑니다', at: { L: { palm: 'down', closed: true }, R: { palm: 'down', closed: true }, a: { y: 0.27 }, b: { x: -0.29, z: 0.08, y: 0.27 } }, secret: ['b'] }] },
      { t: '펴서 보여 줍니다',
        text: '오른손을 먼저 펴 비어 있음을 보여 주고, 왼손을 펴 동전 두 개를 보여 줍니다.',
        frames: [{ say: '왼손에 두 개', at: { L: { palm: 'up', closed: false }, R: { palm: 'up', closed: false }, a: { y: 0.35 }, b: { x: -0.28, z: 0.15, y: 0.36 } }, hl: ['a', 'b'] }] },
    ],
    marks: ['b'],
    mistakes: ['동전이 떨어지는 소리가 나면 실패입니다. 테이블 위 낮은 곳에서 연습하세요.', '손을 뒤집는 속도가 두 손 모두 같아야 합니다.'],
    patter: '"동전은 혼자 있기 싫어서 친구에게 건너갑니다."',
  });

  coinT({
    id: 'coin-in-cloth',
    title: '손수건 속에서 사라지는 동전',
    en: 'Coin Vanish in Handkerchief',
    cats: ['심리', '2인 마술'],
    level: 1, mins: 15,
    need: '손수건, 동전, 미리 짠 친구 1명',
    hook: '여러 사람이 손수건 속 동전을 직접 만져 확인했는데, 손수건을 털면 동전이 사라져 있습니다.',
    effect: '동전을 손수건으로 덮어 쥡니다. 관객 몇 명이 손을 넣어 동전이 그대로 있는지 만져 봅니다. 손수건을 털면 동전이 사라졌습니다.',
    principle: '마지막으로 손을 넣어 확인하는 사람이 미리 짠 친구입니다. 친구는 동전을 만지는 척하며 그대로 가져가 버립니다. 모두 "직접 만져 봤다"는 사실 때문에 의심하지 않습니다.',
    objs: {
      coin: { k: 'coin', x: 0, z: 0.1, y: 0.36 },
      H: hand('R', 0, 0.2, 0.3),
      cloth: { k: 'cloth', x: 0, z: 0.1, y: 0.42, w: 0.6, hide: true },
      A: hand('L', -1.0, -0.4, 0.3, { palm: 'down' }),
      B: hand('L', 1.0, -0.4, 0.3, { palm: 'down' }),
    },
    show: [
      { say: '동전을 손수건으로 덮습니다.', at: { cloth: on() } },
      { say: '한 분씩 손을 넣어 동전을 만져 보세요.', at: { A: { x: -0.25, z: 0.05, y: 0.4 } } },
      { say: '그대로 있지요?', at: { A: { x: -1.0, z: -0.4, y: 0.3 } } },
      { say: '마지막 분도 확인해 주세요.', at: { B: { x: 0.2, z: 0.05, y: 0.4, closed: true }, coin: { x: 0.2, z: 0.0, y: 0.38 } } },
      { say: '손수건을 털면 동전이 사라졌습니다.', at: { B: { x: 1.0, z: -0.4, y: 0.3 }, coin: { x: 1.0, z: -0.45, y: 0.28, hide: true }, cloth: { x: 0, z: -0.1, y: 0.5 } } },
    ],
    steps: [
      { t: '친구와 미리 짭니다',
        text: '친구 한 명에게 "마지막에 확인하면서 동전을 가져가 달라"고 부탁해 둡니다. 공연에서는 서로 모르는 척합니다.',
        frames: [{ say: '오른쪽이 미리 짠 친구', at: { cloth: on() }, secret: ['B'] }] },
      { t: '여러 사람이 확인하게 합니다',
        text: '먼저 다른 관객들이 손수건 아래로 손을 넣어 동전을 만져 보게 합니다. 동전은 진짜로 그 자리에 있습니다.',
        frames: [{ say: '관객은 진짜 동전을 만집니다', at: { A: { x: -0.25, z: 0.05, y: 0.4 } } }, { say: '확인했습니다', at: { A: { x: -1.0, z: -0.4, y: 0.3 } } }] },
      { t: '친구가 마지막에 가져갑니다',
        text: '마지막에 친구가 손을 넣어 동전을 쥐고 그대로 손을 빼서 주머니에 넣습니다. 마술사는 그 사이 손수건을 들고 관객과 이야기합니다.',
        tip: '친구는 확인한 뒤 "있네요"라고 크게 말해 주면 더 좋습니다.',
        frames: [{ say: '친구가 동전을 가져갑니다', at: { B: { x: 0.2, z: 0.05, y: 0.4, closed: true }, coin: { x: 0.2, z: 0.0, y: 0.38 } }, secret: ['coin', 'B'] }, { say: '손을 빼서 주머니로', at: { B: { x: 1.0, z: -0.4, y: 0.3 }, coin: { x: 1.0, z: -0.45, y: 0.28 } }, secret: ['coin'] }] },
      { t: '손수건을 텁니다',
        text: '손수건 모서리를 잡고 털면 동전이 없습니다.',
        frames: [{ say: '사라졌습니다', at: { coin: { hide: true }, cloth: { x: 0, z: -0.1, y: 0.5 } } }] },
    ],
    marks: ['coin'],
    mistakes: ['친구가 너무 빨리 손을 빼면 어색합니다. 다른 사람처럼 1~2초 만지는 척하게 하세요.', '같은 친구와 자주 하면 사람들이 눈치챕니다.'],
    patter: '"여러분이 직접 만지셨으니 저는 속임수를 쓸 틈이 없었습니다."',
  });

  // ════════ 생활 도구 ════════

  objT({
    id: 'rope-restore',
    title: '잘라도 이어지는 끈',
    en: 'Cut and Restored Rope',
    cats: ['손기술'],
    level: 2, mins: 30,
    need: '부드러운 끈 1m, 가위',
    hook: '끈의 한가운데를 가위로 싹둑 잘랐는데, 주문을 걸고 펴면 한 줄로 이어져 있습니다.',
    effect: '긴 끈을 보여 주고 가운데를 집어 고리를 만든 뒤 가위로 자릅니다. 잘린 끝들을 손에 감았다가 펴면 끈은 다시 한 줄입니다.',
    principle: '가운데를 집는 척하며 실제로는 끈의 한쪽 끝 가까운 부분을 집어 올립니다. 그래서 자르는 곳은 끝에서 10cm쯤 되는 짧은 고리입니다. 잘린 짧은 조각을 손에 감는 척하며 몰래 빼내면 긴 끈만 남습니다.',
    objs: {
      rope: { k: 'rope', x: 0, z: 0.15, y: 0.3, len: 1.3 },
      loop: { k: 'rope', x: 0, z: -0.15, y: 0.5, len: 0.28, hide: true },
      L: hand('L', -0.68, 0.15, 0.3, { closed: true, palm: 'front' }),
      R: hand('R', 0.68, 0.15, 0.3, { closed: true, palm: 'front' }),
    },
    show: [
      { say: '긴 끈 하나입니다.', at: {} },
      { say: '가운데를 집어 고리를 만듭니다.', at: { loop: on(), R: { x: 0.05, z: -0.15, y: 0.5 }, rope: { len: 1.0, x: -0.15 } } },
      { say: '가위로 싹둑 자릅니다.', at: { loop: { len: 0.14, x: 0.12 } } },
      { say: '끝을 손에 감고 주문을 겁니다.', at: { loop: { hide: true }, R: { x: 0.68, z: 0.15, y: 0.3 }, rope: { len: 1.3, x: 0 } } },
      { say: '펴면 다시 한 줄입니다.', at: {}, hl: ['rope'] },
    ],
    steps: [
      { t: '가운데 대신 끝 가까이를 집습니다',
        text: '왼손에 끈을 걸고, 오른손이 가운데를 집으러 가는 척하며 실제로는 왼손 쪽 끝에서 10cm쯤을 집어 올립니다. 왼손 손가락이 그 부분을 가려 관객에게는 가운데로 보입니다.',
        tip: '왼손 안에서 짧은 고리가 위로 나오게 하는 동작을 거울로 연습하세요.',
        frames: [{ say: '자를 고리는 사실 끝의 짧은 부분', at: { loop: on(), R: { x: 0.05, z: -0.15, y: 0.5 }, rope: { len: 1.0, x: -0.15 } }, secret: ['loop'] }] },
      { t: '짧은 고리를 자릅니다',
        text: '보이는 고리를 가위로 자릅니다. 관객에게는 끈이 두 동강 난 것처럼 보이지만, 잘린 것은 끝의 짧은 조각입니다.',
        frames: [{ say: '잘린 것은 짧은 조각', at: { loop: { len: 0.14, x: 0.12 } }, secret: ['loop'] }] },
      { t: '감으며 조각을 빼냅니다',
        text: '끈을 왼손에 감으면서 짧은 조각을 오른손에 몰래 쥐고, 가위를 주머니에 넣을 때 함께 버립니다. 끈을 펴면 한 줄입니다.',
        frames: [{ say: '짧은 조각은 주머니로', at: { loop: { hide: true }, R: { x: 0.68, z: 0.15, y: 0.3 }, rope: { len: 1.3, x: 0 } }, hl: ['rope'] }] },
    ],
    marks: ['loop'],
    mistakes: ['뻣뻣한 끈은 고리가 어색하게 보입니다. 부드러운 면 끈을 쓰세요.', '끈을 펴서 보여 줄 때 너무 오래 끌면 길이가 줄어든 것을 알아챕니다.'],
    patter: '"끈은 잘려도 기억이 남아 있어서, 주문을 걸면 원래대로 돌아갑니다."',
  });

  objT({
    id: 'knot-vanish',
    title: '사라지는 매듭',
    en: 'Vanishing Knot',
    cats: ['손기술'],
    level: 1, mins: 15,
    need: '끈이나 손수건 1개',
    hook: '단단히 묶은 매듭에 바람을 훅 불면 매듭이 사라집니다.',
    effect: '끈 가운데에 매듭을 지어 보여 줍니다. 매듭에 입김을 불고 양 끝을 당기면 매듭이 사라지고 곧은 끈만 남습니다.',
    principle: '진짜 매듭이 아니라 "가짜 매듭(슬립 매듭)"을 묶습니다. 묶을 때 한쪽 끝을 고리 안으로 완전히 통과시키지 않고 접어서 넣으면 매듭처럼 보이지만, 당기면 풀립니다.',
    objs: {
      rope: { k: 'rope', x: 0, z: 0.15, y: 0.3, len: 1.2 },
      knot: { k: 'ball', x: 0, z: 0.15, y: 0.31, s: 0.7, hide: true },
      L: hand('L', -0.62, 0.15, 0.3, { closed: true, palm: 'front' }),
      R: hand('R', 0.62, 0.15, 0.3, { closed: true, palm: 'front' }),
    },
    show: [
      { say: '끈 가운데에 매듭을 묶습니다.', at: { knot: on(), rope: { len: 1.0 }, L: { x: -0.52 }, R: { x: 0.52 } } },
      { say: '단단하지요? 입김을 훅 불고…', at: {} },
      { say: '당기면 매듭이 사라집니다.', at: { knot: { hide: true }, rope: { len: 1.2 }, L: { x: -0.62 }, R: { x: 0.62 } }, hl: ['rope'] },
    ],
    steps: [
      { t: '가짜 매듭을 묶습니다',
        text: '보통 매듭처럼 고리를 만들되, 마지막에 끝을 고리 안으로 끝까지 빼지 않고 반쯤 접어 넣습니다. 그러면 매듭처럼 보이는 고리가 생깁니다.',
        tip: '매듭을 조일 때 접힌 쪽을 너무 세게 당기면 진짜 매듭이 됩니다. 살살 조이세요.',
        frames: [{ say: '접어 넣은 가짜 매듭', at: { knot: on(), rope: { len: 1.0 }, L: { x: -0.52 }, R: { x: 0.52 } }, secret: ['knot'] }] },
      { t: '매듭을 보여 줍니다',
        text: '매듭이 단단한 것처럼 끈을 살짝 당겨 보입니다. 접힌 쪽이 관객 반대편을 보게 합니다.',
        frames: [{ say: '관객에게는 진짜 매듭', at: {}, secret: ['knot'] }] },
      { t: '불고 당깁니다',
        text: '매듭에 입김을 불고 양 끝을 빠르게 당기면 접혀 있던 끝이 빠져나오며 매듭이 사라집니다.',
        frames: [{ say: '매듭이 사라집니다', at: { knot: { hide: true }, rope: { len: 1.2 }, L: { x: -0.62 }, R: { x: 0.62 } }, hl: ['rope'] }] },
    ],
    marks: ['knot'],
    mistakes: ['너무 미끄러운 끈은 당기기 전에 풀려 버립니다.', '관객에게 매듭을 만져 보게 하면 들킵니다.'],
    patter: '"매듭은 입김을 싫어합니다. 한 번만 불어 볼까요."',
  });

  objT({
    id: 'bill-flip',
    title: '저절로 거꾸로 서는 지폐',
    en: 'Upside-Down Bill',
    cats: ['셀프워킹', '수학 원리'],
    level: 1, mins: 15,
    need: '지폐 1장',
    hook: '지폐를 접었다 펴기만 했는데 지폐 그림이 거꾸로 뒤집혀 있습니다.',
    effect: '지폐를 반으로 접고 다시 반으로 접은 뒤 그대로 펴는 것처럼 보입니다. 펴진 지폐는 위아래가 거꾸로 되어 있습니다. 관객이 똑같이 해 보면 되지 않습니다.',
    principle: '지폐를 가로선으로 한 번, 세로선으로 한 번 뒤로 접습니다. 펼 때는 접은 쪽이 아니라 반대쪽 날개를 앞으로 펴서, 세로축으로 한 번, 가로축으로 한 번 뒤집은 셈이 됩니다. 두 번 뒤집기를 합치면 지폐가 제자리에서 반 바퀴 돈 것과 같아 앞면 그대로 위아래만 바뀝니다.',
    objs: {
      bill: { k: 'bill', x: 0, z: 0.1, y: 0.01 },
    },
    show: [
      { say: '지폐를 바로 놓습니다.', at: {} },
      { say: '위쪽 절반을 뒤로 접고,', at: { bill: { s: 0.75 } } },
      { say: '오른쪽 절반을 뒤로 접습니다.', at: { bill: { s: 0.5 } } },
      { say: '그대로 펴면…', at: { bill: { s: 0.75 } } },
      { say: '지폐가 거꾸로 서 있습니다.', at: { bill: { s: 1, r: 180 } }, hl: ['bill'] },
    ],
    steps: [
      { t: '가로로 한 번, 세로로 한 번 뒤로 접습니다',
        text: '지폐 그림이 바로 보이게 들고, 위쪽 절반을 뒤로 접어 내립니다. 이어서 오른쪽 절반을 뒤로 접습니다. 두 번 모두 "뒤로" 접습니다.',
        frames: [{ say: '위쪽을 뒤로', at: { bill: { s: 0.75 } } }, { say: '오른쪽을 뒤로', at: { bill: { s: 0.5 } } }] },
      { t: '반대쪽 날개를 앞으로 폅니다',
        text: '펼 때는 앞쪽에 보이는 왼쪽 날개를 앞(내 쪽)으로 펴고, 이어서 아래쪽 절반을 앞으로 들어 올려 폅니다. 접은 순서를 되돌리는 것처럼 보이지만 실제로는 반대쪽을 폅니다.',
        tip: '종이로 먼저 연습하세요. 뒤로 두 번, 앞으로 두 번. 이것만 지키면 됩니다.',
        frames: [{ say: '왼쪽 날개를 앞으로', at: { bill: { s: 0.75, r: 180 } }, secret: ['bill'] }, { say: '아래쪽을 앞으로 들어 올립니다', at: { bill: { s: 1, r: 180 } }, hl: ['bill'] }] },
      { t: '관객에게 따라 하게 합니다',
        text: '관객은 접은 그대로 되돌려 펴기 때문에 지폐가 바로 섭니다. 몇 번 보여 주면 더 신기해합니다.',
        frames: [{ say: '관객이 하면 바로 섭니다', at: { bill: { r: 360 } } }] },
    ],
    marks: ['bill'],
    mistakes: ['펼 때 접었던 날개를 그대로 펴면 원래대로 돌아옵니다.', '너무 빠르게 하면 관객이 따라 하지 못해 재미가 줄어듭니다.'],
    patter: '"이 지폐는 물구나무를 좋아합니다. 접어 주면 신나서 거꾸로 섭니다."',
  });

  objT({
    id: 'cloth-ball',
    title: '빈 손수건에서 나오는 공',
    en: 'Ball From Empty Handkerchief',
    cats: ['손기술'],
    level: 1, mins: 15,
    need: '손수건, 작은 공',
    hook: '앞뒤를 다 보여 준 빈 손수건 속에서 공이 나타납니다.',
    effect: '손수건의 앞뒤를 펼쳐 보여 줍니다. 손수건을 오므려 쥐었다가 펴면 그 안에서 빨간 공이 나옵니다.',
    principle: '공은 처음부터 오른손 엄지 밑동이나 손가락 안쪽에 숨겨 둡니다. 손수건을 그 손으로 잡고 앞뒤를 보여 주면 공은 손수건 뒤에 가려집니다. 손수건을 오므리면서 공을 그 안으로 밀어 넣습니다.',
    objs: {
      cloth: { k: 'cloth', x: 0, z: 0.0, y: 0.45, w: 0.62 },
      ball: { k: 'ball', x: 0.28, z: 0.25, y: 0.33 },
      R: hand('R', 0.3, 0.3, 0.3, { palm: 'down', closed: true }),
    },
    show: [
      { say: '손수건 앞면입니다.', at: {} },
      { say: '뒷면도 비어 있습니다.', at: { cloth: { r: 180 } } },
      { say: '오므려 쥐고 주문을 겁니다.', at: { cloth: { w: 0.62, s: 0.45, x: 0.15, z: 0.15 }, ball: { hide: true } } },
      { say: '공이 나왔습니다.', at: { cloth: { s: 1, x: -0.3, z: -0.1, y: 0.2 }, ball: on({ x: 0.1, z: 0.0, y: 0.45 }) }, hl: ['ball'] },
    ],
    steps: [
      { t: '공을 손에 숨깁니다',
        text: '오른손 가운데 손가락과 약지 안쪽에 공을 쥐고 손을 자연스럽게 굽힙니다.',
        frames: [{ say: '손안에 숨긴 공', at: {}, secret: ['ball'] }] },
      { t: '손수건을 앞뒤로 보여 줍니다',
        text: '오른손 엄지와 검지로 손수건 모서리를 잡고 앞뒤를 보여 줍니다. 공은 손수건 뒤에 늘 가려집니다.',
        frames: [{ say: '공은 손수건 뒤에 가려집니다', at: { cloth: { r: 180 } }, secret: ['ball'] }] },
      { t: '오므리며 넣고 꺼냅니다',
        text: '손수건 가운데를 왼손으로 오므려 쥐는 순간 오른손의 공을 그 안으로 밀어 넣습니다. 손수건을 펴며 공을 보여 줍니다.',
        frames: [{ say: '공을 손수건 안으로', at: { cloth: { s: 0.45, x: 0.15, z: 0.15 }, ball: { x: 0.15, z: 0.12, y: 0.47 } }, secret: ['ball'] }, { say: '공이 나왔습니다', at: { cloth: { s: 1, x: -0.3, z: -0.1, y: 0.2 }, ball: { x: 0.1, z: 0.0, y: 0.45 } }, hl: ['ball'] }] },
    ],
    marks: ['ball'],
    mistakes: ['얇은 손수건은 공이 비칩니다. 무늬가 있는 두꺼운 손수건을 쓰세요.'],
    patter: '"손수건은 주머니가 없는데도 가끔 물건을 숨겨 둡니다."',
  });

  // ════════ 숫자·마음 ════════

  {
    const f = L0.fibo10(3, 7);
    mindT({
      id: 'fibonacci-sum',
      title: '열 개의 합을 한눈에',
      en: 'Fibonacci Sum',
      cats: ['셀프워킹', '수학 원리'],
      level: 1, mins: 10,
      need: '종이, 펜',
      hook: '관객이 만든 숫자 열 개를 마술사가 1초 만에 모두 더합니다.',
      effect: '관객이 아무 수 두 개를 적고, 앞의 두 수를 더해 다음 수를 적는 일을 반복해 열 개를 만듭니다. 마술사는 슬쩍 보고 열 개의 합을 계산기보다 먼저 말합니다.',
      principle: '이렇게 만든 수 열 개의 합은 언제나 7번째 수 × 11입니다. 11을 곱하는 것은 "10배 하고 한 번 더하기"라 금방입니다.',
      ...noteTrick({
        startSay: '아무 수 두 개를 적으세요. 예: 3, 7',
        lines: [
          [f.seq.slice(0, 5).join(', '), '앞의 두 수를 더해 다음 수를 적습니다'],
          [f.seq.slice(5).join(', '), '열 개가 될 때까지 계속합니다'],
          [`7번째 ${f.seq[6]} × 11 = ${f.sum}`, '마술사는 7번째 수만 봅니다'],
        ],
        final: `열 개의 합은 ${f.sum}입니다`,
      }),
      steps: [
        { t: '열 개를 만들게 합니다',
          text: '첫 두 수는 관객 마음대로 정합니다. 셋째부터는 바로 앞 두 수의 합입니다.',
          frames: [{ say: '수열 열 개', at: { n0: on(), n1: on() } }] },
        { t: '7번째 수에 11을 곱합니다',
          text: `아래에서 네 번째, 곧 7번째 수(${f.seq[6]})를 봅니다. × 11은 ${f.seq[6]} × 10 + ${f.seq[6]} = ${f.sum}.`,
          tip: '관객이 마지막 줄을 적는 동안 계산을 끝내 두세요.',
          frames: [{ say: `${f.seq[6]} × 11`, at: { n2: on() }, secret: ['n2'] }] },
        { t: '합을 말합니다',
          text: '관객이 계산기로 열 개를 더하게 하면 같은 수가 나옵니다.',
          frames: [{ say: `${f.sum}`, at: {}, hl: ['n2'] }] },
      ],
      mistakes: ['관객이 덧셈을 틀리면 합이 어긋납니다. 계산기를 빌려주세요.', '7번째 수를 헷갈리지 않게 아래에서 4번째라고 기억하세요.'],
      patter: '"숫자 열 개쯤은 한눈에 더해집니다. 눈이 계산기거든요."',
    });
  }

  {
    const A = 4826, B = 3157, C = 6091;
    mindT({
      id: 'lightning-sum',
      title: '미리 적어 둔 덧셈 답',
      en: 'Lightning Addition Prediction',
      cats: ['셀프워킹', '수학 원리'],
      level: 1, mins: 15,
      need: '종이, 펜',
      hook: '다섯 개의 네 자리 수를 더하기도 전에, 그 답을 미리 적어 둡니다.',
      effect: '관객이 네 자리 수 하나를 적으면 마술사가 종이에 예언을 적어 접어 둡니다. 관객과 마술사가 번갈아 네 자리 수를 적어 다섯 개를 모은 뒤 모두 더하면 예언과 같습니다.',
      principle: '마술사는 관객의 수 밑에 늘 "9999에서 뺀 수"를 적습니다. 그러면 관객 수와 마술사 수의 합은 9999가 되고, 이런 짝이 둘이니 19998이 더해집니다. 예언은 첫 수 + 19998, 곧 앞에 2를 붙이고 끝에서 2를 뺀 수입니다.',
      ...noteTrick({
        startSay: `네 자리 수를 적어 주세요. 예: ${A}`,
        env: String(A + 19998),
        lines: [
          [`${A}`, `첫 수를 보고 예언(${A + 19998})을 적어 둡니다`],
          [`${B}`, '관객이 하나 더 적습니다'],
          [`${9999 - B}`, '마술사가 적습니다 (9999 − 관객 수)'],
          [`${C}`, '관객이 또 적습니다'],
          [`${9999 - C}`, '마술사가 적습니다'],
          [`합: ${A + 19998}`, '모두 더합니다'],
        ],
        final: '예언과 같습니다',
      }),
      steps: [
        { t: '첫 수로 예언을 정합니다',
          text: `첫 수 ${A}의 앞에 2를 붙이고 끝에서 2를 빼면 ${A + 19998}입니다. 이것을 예언으로 적습니다.`,
          frames: [{ say: `예언 ${A + 19998}`, at: { n0: on() }, secret: ['env'] }] },
        { t: '9999에서 뺀 수를 적습니다',
          text: '관객이 수를 적을 때마다 그 아래에 각 자리를 9에서 뺀 수를 적습니다. 3157이면 6842입니다. 계산이 아니라 자리마다 "합이 9"인 숫자를 쓰는 것이라 빠릅니다.',
          tip: '번갈아 쓰지 않고 관객이 두 개를 먼저 쓰게 해도 됩니다. 짝만 맞으면 됩니다.',
          frames: [{ say: '관객 수와 짝을 이루게', at: { n1: on(), n2: on(), n3: on(), n4: on() }, secret: ['n2', 'n4'] }] },
        { t: '더하고 예언을 엽니다',
          text: '관객이 계산기로 다섯 수를 더한 뒤 예언을 엽니다.',
          frames: [{ say: '예언과 같습니다', at: { n5: on(), env: { hide: true }, pred: on() }, hl: ['pred', 'n5'] }] },
      ],
      mistakes: ['관객 수가 0으로 시작하면(예: 0457) 네 자리로 맞춰 계산합니다.', '마술사의 수를 적을 때 자리마다 9가 되는지 확인하세요.'],
      patter: '"숫자를 고르기 전에 답이 정해져 있다면, 그게 바로 운명이죠."',
    });
  }

  {
    const codes = L0.monthCodes(2026);
    const ex = [[11, 5], [3, 1], [12, 25]];
    const DOW = ['일', '월', '화', '수', '목', '금', '토'];
    mindT({
      id: 'weekday-2026',
      title: '날짜만 들으면 요일',
      en: 'Day of the Week (2026)',
      cats: ['수학 원리'],
      level: 2, mins: 30,
      need: '없음 (달 코드 12개를 외움)',
      hook: '올해의 아무 날짜나 들으면 무슨 요일인지 바로 말합니다.',
      effect: '관객이 "3월 1일", "12월 25일"처럼 올해의 날짜를 부르면, 마술사가 곧바로 요일을 말합니다. 휴대폰 달력으로 확인하면 정확히 맞습니다.',
      principle: `한 해의 각 달에는 "달 코드"가 있습니다. (날짜 + 달 코드)를 7로 나눈 나머지가 요일입니다(0 일, 1 월 … 6 토). 2026년의 달 코드는 1월부터 ${codes.join(', ')}이고, 세 자리씩 "${codes.slice(0, 3).join('')} ${codes.slice(3, 6).join('')} ${codes.slice(6, 9).join('')} ${codes.slice(9).join('')}"로 외웁니다. 해가 바뀌면 코드도 바뀌므로 새해에 다시 외웁니다.`,
      ...noteTrick({
        startSay: '올해 날짜를 하나 불러 주세요',
        lines: ex.map(([m, d]) => [`${m}/${d}: ${d}+${codes[m - 1]} → ${(d + codes[m - 1]) % 7} → ${DOW[L0.weekdayOf(2026, m, d)]}요일`, `${m}월 ${d}일은? 날짜 ${d}에 ${m}월 코드 ${codes[m - 1]}을 더해 7로 나눈 나머지`]),
        final: '휴대폰 달력과 같습니다',
      }),
      steps: [
        { t: '달 코드 12개를 외웁니다',
          text: `2026년: ${codes.map((c, i) => `${i + 1}월 ${c}`).join(', ')}. 세 자리씩 끊어 "${codes.slice(0, 3).join('')}-${codes.slice(3, 6).join('')}-${codes.slice(6, 9).join('')}-${codes.slice(9).join('')}"로 외웁니다.`,
          list: ['요일 번호: 0 일, 1 월, 2 화, 3 수, 4 목, 5 금, 6 토'],
          frames: [{ say: `달 코드 ${codes.join(' ')}`, at: { n0: on() }, secret: ['n0'] }] },
        { t: '날짜 + 달 코드를 7로 나눈 나머지',
          text: '날짜에 그 달의 코드를 더하고 7로 나눈 나머지를 구합니다. 7의 배수(7, 14, 21, 28)를 먼저 빼면 쉽습니다.',
          tip: '25일이면 25 − 21 = 4로 줄인 뒤 코드를 더하면 계산이 작아집니다.',
          frames: [{ say: '나머지가 요일 번호', at: { n1: on() } }] },
        { t: '요일을 말합니다',
          text: '나머지를 요일로 바꿔 말합니다. 관객이 휴대폰 달력으로 확인하게 합니다.',
          frames: [{ say: '맞습니다', at: { n2: on() }, hl: ['n2'] }] },
      ],
      mistakes: ['해가 바뀌면 달 코드가 달라집니다. 2027년에는 새로 외워야 합니다.', '요일 번호를 일요일 0부터 세는 것을 헷갈리지 마세요.'],
      patter: '"달력은 제 머릿속에 한 장 들어 있습니다."',
    });
  }

  mindT({
    id: 'square-five',
    title: '5로 끝나는 수의 제곱',
    en: 'Squaring Numbers Ending in 5',
    cats: ['수학 원리'],
    level: 1, mins: 10,
    need: '계산기 (관객용)',
    hook: '35×35, 85×85 같은 계산을 계산기보다 먼저 답합니다.',
    effect: '관객이 5로 끝나는 두 자리 수를 부르면 마술사가 그 수의 제곱을 바로 말합니다. 관객이 계산기로 확인하면 맞습니다.',
    principle: '앞자리를 a라 하면 (10a + 5)² = 100 × a × (a + 1) + 25입니다. 앞자리에 그다음 수를 곱하고 끝에 25를 붙이면 됩니다. 85면 8 × 9 = 72, 끝에 25를 붙여 7225입니다.',
    ...noteTrick({
      startSay: '5로 끝나는 두 자리 수를 불러 주세요',
      lines: [
        ['35 → 3 × 4 = 12 → 1225', '35는 3 × 4 = 12, 끝에 25'],
        ['65 → 6 × 7 = 42 → 4225', '65는 6 × 7 = 42, 끝에 25'],
        [`85 → 8 × 9 = 72 → ${L0.square5(85)}`, '85는 8 × 9 = 72, 끝에 25'],
      ],
      final: '계산기와 같습니다',
    }),
    steps: [
      { t: '앞자리 × (앞자리 + 1)',
        text: '5를 뺀 앞자리에 그다음 수를 곱합니다. 35면 3 × 4 = 12입니다.',
        frames: [{ say: '3 × 4 = 12', at: { n0: on() }, secret: ['n0'] }] },
      { t: '끝에 25를 붙입니다',
        text: '곱한 수 뒤에 25를 붙이면 끝입니다. 12 → 1225.',
        tip: '익숙해지면 세 자리 수(105, 115…)에도 같은 방법이 통합니다. 115² = 11 × 12 = 132 → 13225.',
        frames: [{ say: '1225', at: { n1: on() } }] },
      { t: '여러 번 보여 줍니다',
        text: '관객이 연달아 불러도 바로 답합니다. 계산기보다 빠른 것이 핵심입니다.',
        frames: [{ say: '7225', at: { n2: on() }, hl: ['n2'] }] },
    ],
    mistakes: ['5로 끝나지 않는 수에는 쓸 수 없습니다. "5로 끝나는 수"라고 분명히 말하세요.'],
    patter: '"저는 숫자 5를 좋아해서, 5와 친한 수는 금방 계산됩니다."',
  });

  {
    const n = 47;
    const cube = n ** 3;
    mindT({
      id: 'cube-root',
      title: '세제곱근 바로 맞히기',
      en: 'Instant Cube Root',
      cats: ['수학 원리'],
      level: 2, mins: 20,
      need: '계산기 (관객용)',
      hook: '관객이 계산기로 만든 여섯 자리 수만 듣고, 어떤 수를 세 번 곱했는지 바로 맞힙니다.',
      effect: '관객이 두 자리 수 하나를 골라 계산기로 세 번 곱합니다(예: 47 × 47 × 47 = 103823). 결과만 불러 주면 마술사가 바로 47이라고 말합니다.',
      principle: '세제곱의 끝자리는 원래 수의 끝자리와 한 가지로 이어집니다(2↔8, 3↔7 서로 바뀌고 나머지는 같음). 앞자리는 결과의 천 단위 앞부분을 1, 8, 27, 64, 125, 216, 343, 512, 729와 비교해, 넘지 않는 가장 큰 수의 세제곱근입니다.',
      ...noteTrick({
        startSay: '두 자리 수를 골라 계산기로 세 번 곱하세요',
        lines: [
          [`${cube}`, '결과만 불러 주세요'],
          ['끝자리 3 → 7', '끝자리 3이면 원래 끝자리는 7'],
          ['103 → 64 ≤ 103 < 125 → 4', '천 단위 앞부분 103은 4³ = 64와 5³ = 125 사이'],
          [`답: ${n}`, '앞자리 4, 끝자리 7'],
        ],
        final: `세 번 곱한 수는 ${n}입니다`,
      }),
      steps: [
        { t: '끝자리 짝을 외웁니다',
          text: '0→0, 1→1, 4→4, 5→5, 6→6, 9→9는 그대로, 2↔8과 3↔7은 서로 바뀝니다.',
          list: ['세제곱 끝자리 → 원래 끝자리', '0 1 4 5 6 9 → 그대로', '2 → 8, 8 → 2, 3 → 7, 7 → 3'],
          frames: [{ say: '끝자리 3 → 7', at: { n0: on(), n1: on() }, secret: ['n1'] }] },
        { t: '앞자리는 세제곱 표로',
          text: '뒤 세 자리를 지우고 남은 수(103)를 1, 8, 27, 64, 125, 216, 343, 512, 729와 비교합니다. 넘지 않는 가장 큰 것이 64(=4³)이므로 앞자리는 4입니다.',
          frames: [{ say: '앞자리 4', at: { n2: on() }, secret: ['n2'] }] },
        { t: '합쳐서 말합니다',
          text: '앞자리 4와 끝자리 7을 합쳐 47입니다.',
          frames: [{ say: '47', at: { n3: on() }, hl: ['n3'] }] },
      ],
      mistakes: ['관객이 두 번만 곱하면 성립하지 않습니다. "세 번"을 강조하세요.', '두 자리 수로 한정해야 합니다.'],
      patter: '"숫자는 세 번 곱해도 원래 얼굴을 숨기지 못합니다."',
    });
  }

  // ════════ 트럼프·화투 공통 ════════

  // 주사위 두 개의 합 자리: n장을 한 장씩 세어 놓았다가 다시 올리면 맨 위가 n번째
  function dicePosition({ id, title, en, deckIds, known, d1, d2, hw, unit, deckName }) {
    const n = d1 + d2;
    const nm = names('d', deckIds.length);
    const objs = cards(deckIds, 'd');
    put(objs, stack(nm, 0, 0.15));
    objs.die1 = { k: 'die', v: d1, x: -0.95, z: -0.55 };
    objs.die2 = { k: 'die', v: d2, x: -0.7, z: -0.55 };
    objs.env = { k: 'note', txt: '예언', x: 1.15, z: -0.65, w: 0.42, h: 0.28 };
    objs.pred = note(`예언: ${nameKo(known)}`, 1.15, -0.65, { w: 0.62, h: 0.28 });
    const order = L0.dealBack(deckIds, n);
    const idx = (cid) => nm[deckIds.indexOf(cid)];
    const dealt = Object.fromEntries(deckIds.slice(0, n).map((cid, i) => [idx(cid), { x: 0.75, z: 0.15, y: 0.008 + i * 0.016 }]));
    const back = Object.fromEntries(order.map((cid, i) => [idx(cid), { x: 0, z: 0.15, y: 0.008 + (order.length - 1 - i) * 0.016 }]));
    const counted = Object.fromEntries(order.slice(0, n - 1).map((cid, i) => [idx(cid), { x: -0.8, z: 0.2, y: 0.008 + i * 0.016 }]));
    const k = idx(known);
    const t = {
      id, title, en,
      cats: ['셀프워킹', '수학 원리'],
      level: 1, mins: 10,
      need: hw ? '화투 1벌, 주사위 2개, 예언 메모' : '일반 덱, 주사위 2개, 예언 메모',
      hook: `관객이 굴린 주사위 두 개의 합만큼 세면 예언한 ${unit}가 나옵니다.`,
      effect: `관객이 주사위 두 개를 굴려 합을 구합니다. 마술사가 "그만큼 세어 보겠다"며 ${unit}를 한 장씩 내려놓았다가 다시 올립니다. 관객이 직접 그 수만큼 세면 예언한 ${unit}가 나옵니다.`,
      principle: `"아무 숫자 자리의 ${unit}"와 같은 원리입니다. 맨 위 ${unit}를 미리 알고, n장을 한 장씩 내려놓아 다시 올리면 그 ${unit}는 n번째로 갑니다. 숫자를 주사위로 정하면 우연에 맡긴 것처럼 보여 더 그럴듯합니다.`,
      objs,
      show: [
        { say: `주사위를 굴려 주세요. ${d1} + ${d2} = ${n}입니다.`, at: {} },
        { say: `${n}장이 맞는지 세어 보겠습니다.`, at: dealt },
        { say: `다시 위에 올립니다. 직접 ${n}장을 세어 주세요.`, at: back },
        { say: `${n}번째 ${unit}입니다.`, at: { ...counted, [k]: { x: -0.25, z: -0.5, y: 0.008, face: true } } },
        { say: '예언을 열어 보세요.', at: { env: { hide: true }, pred: on() }, hl: [k, 'pred'] },
      ],
      steps: [
        { t: `맨 위 ${unit}를 예언합니다`,
          text: `맨 위 ${unit}를 봐 두고 예언으로 적습니다.`,
          frames: [{ say: `맨 위가 예언 ${unit}`, at: {}, secret: [k] }] },
        { t: '주사위 합만큼 내려놓았다가 올립니다',
          text: `주사위 합(${n})만큼 한 장씩 테이블에 세어 놓고, 그 더미를 다시 ${deckName} 위에 올립니다. 예언 ${unit}는 ${n}번째로 갑니다.`,
          frames: [{ say: '한 장씩 세어 놓고', at: dealt, secret: [k] }, { say: '다시 위에 올립니다', at: back, secret: [k] }] },
        { t: '관객이 세게 합니다',
          text: `관객이 ${n}장을 세면 마지막 ${unit}가 예언과 같습니다.`,
          frames: [{ say: '예언과 같습니다', at: { ...counted, [k]: { x: -0.25, z: -0.5, y: 0.008, face: true }, env: { hide: true }, pred: on() }, hl: [k, 'pred'] }] },
      ],
      marks: [k],
      labels3d: [{ id: k, text: '예언' }],
      mistakes: ['주사위 합이 덱의 장수보다 크면 안 됩니다. 주사위 두 개면 12를 넘지 않습니다.'],
      patter: '"주사위는 거짓말을 못 합니다. 그리고 카드도요."',
    };
    return hw ? hwT(t) : cardT(t);
  }
  dicePosition({ id: 'dice-position', title: '주사위가 정한 자리', en: 'Dice Count Prediction', deckIds: ['QH', ...pick(13, ['QH'], 91)], known: 'QH', d1: 4, d2: 3, unit: '카드', deckName: '덱' });
  dicePosition({ id: 'hw-dice-position', title: '주사위가 정한 패', en: 'Hwatu Dice Count', deckIds: ['H8G', ...pickHw(13, ['H8G'], 92)], known: 'H8G', d1: 5, d2: 4, hw: true, unit: '패', deckName: '화투' });

  // 손바닥에 붙는 카드
  function magnetHand({ id, title, en, deckIds, hw, unit }) {
    const nm = names('m', deckIds.length);
    const objs = cards(deckIds, 'm');
    const fan = Object.fromEntries(nm.map((n, i) => {
      const a = (i / (nm.length - 1) - 0.5) * 1.6;
      return [n, { x: Math.sin(a) * 0.32, z: 0.05 - Math.cos(a) * 0.05, y: 0.27 + i * 0.006, r: (a * 180) / Math.PI, face: true }];
    }));
    put(objs, Object.fromEntries(nm.map((n, i) => [n, { x: -0.9 + i * 0.25, z: 0.55, y: 0.008, face: true }])));
    objs.R = hand('R', 0, 0.05, 0.33, { palm: 'down' });
    objs.L = hand('L', -0.05, 0.42, 0.3, { palm: 'down', closed: true, hide: true });
    const t = {
      id, title, en,
      cats: ['손기술'],
      level: 1, mins: 15,
      need: hw ? `화투 ${deckIds.length}장` : `카드 ${deckIds.length}장`,
      hook: `손바닥을 아래로 뒤집어도 ${unit}들이 자석처럼 손에 붙어 떨어지지 않습니다.`,
      effect: `오른손 손바닥 아래에 ${unit} 여러 장을 끼워 넣고 손을 뒤집습니다. ${unit}들이 손바닥에 붙어 떨어지지 않습니다. 주문을 풀면 한꺼번에 떨어집니다.`,
      principle: `왼손으로 오른 손목을 잡는 척하면서, 왼손 검지를 펴서 오른 손바닥 아래로 넣어 첫 ${unit}를 눌러 줍니다. 나머지 ${unit}는 그 ${unit}와 손바닥 사이에 끼워 넣어 서로 받치게 합니다.`,
      objs,
      show: [
        { say: `${unit} 몇 장입니다.`, at: {} },
        { say: `손바닥 아래에 ${unit}를 붙입니다.`, at: { ...fan, L: on() } },
        { say: '손을 흔들어도 떨어지지 않습니다.', at: { R: { x: 0.1 }, L: { x: 0.05 }, ...Object.fromEntries(nm.map((n) => [n, { ...fan[n], x: fan[n].x + 0.1 }])) } },
        { say: '주문을 풀면 떨어집니다.', at: { R: { x: 0 }, L: { hide: true }, ...Object.fromEntries(nm.map((n, i) => [n, { x: -0.9 + i * 0.25, z: 0.55, y: 0.008, r: 0 }])) }, hl: nm },
      ],
      steps: [
        { t: '왼손으로 손목을 잡습니다',
          text: `"힘을 모으겠다"며 왼손으로 오른 손목을 잡습니다. 이때 왼손 검지만 몰래 펴서 오른 손바닥 아래로 넣습니다.`,
          frames: [{ say: '왼손 검지가 손바닥 아래로', at: { L: on() }, secret: ['L'] }] },
        { t: `첫 ${unit}를 검지로 누릅니다`,
          text: `첫 ${unit}를 손바닥과 검지 사이에 끼웁니다. 나머지는 그 ${unit} 가장자리와 손바닥 사이에 부채꼴로 끼워 넣습니다.`,
          tip: `손등이 관객 쪽을 보게 하면 검지가 보이지 않습니다. ${unit}가 많을수록 서로 받쳐 더 잘 붙습니다.`,
          frames: [{ say: '서로 받치며 붙습니다', at: fan, secret: ['L'] }] },
        { t: '검지를 빼면 떨어집니다',
          text: `"주문을 풉니다"라며 왼손 검지를 거두면 ${unit}가 한꺼번에 떨어집니다.`,
          frames: [{ say: '떨어집니다', at: { L: { hide: true }, ...Object.fromEntries(nm.map((n, i) => [n, { x: -0.9 + i * 0.25, z: 0.55, y: 0.008, r: 0 }])) } }] },
      ],
      marks: [],
      mistakes: ['손을 너무 높이 들면 아래에서 검지가 보입니다.', `${unit}가 미끄러우면 잘 붙지 않습니다.`],
      patter: '"오늘따라 손에 정전기가 많네요."',
    };
    return hw ? hwT(t) : cardT(t);
  }
  magnetHand({ id: 'magnet-hand', title: '손바닥에 붙는 카드', en: 'Magnetic Hand', deckIds: pick(6, [], 93), unit: '카드' });
  magnetHand({ id: 'hw-magnet-hand', title: '손바닥에 붙는 화투', en: 'Magnetic Hand (Hwatu)', deckIds: pickHw(6, [], 94), hw: true, unit: '패' });

  // 열두 더미가 모두 같은 달
  {
    const deck = L0.cycleDeck();
    const cutAt = 19;
    const cutDeck = L0.cut(deck, cutAt);
    const nm = names('h', 48);
    const objs = cards(deck, 'h');
    const idx = (cid) => nm[deck.indexOf(cid)];
    put(objs, Object.fromEntries(deck.map((cid, i) => [idx(cid), { x: 0, z: 0.75, y: 0.008 + (47 - i) * 0.005 }])));
    const pileSpot = (j) => ({ x: -1.15 + (j % 6) * 0.46, z: -0.5 + Math.floor(j / 6) * 0.72 });
    const cutPos = Object.fromEntries(cutDeck.map((cid, i) => [idx(cid), { x: 0, z: 0.75, y: 0.008 + (47 - i) * 0.005 }]));
    const dealt = Object.fromEntries(cutDeck.map((cid, i) => { const j = i % 12; const p = pileSpot(j); return [idx(cid), { ...p, y: 0.008 + Math.floor(i / 12) * 0.016 }]; }));
    const reveal = Object.fromEntries(cutDeck.map((cid, i) => { const j = i % 12; const p = pileSpot(j); const k = Math.floor(i / 12); return [idx(cid), { x: p.x - 0.09 + k * 0.06, z: p.z, y: 0.008 + k * 0.012, face: true }]; }));
    hwT({
      id: 'hw-twelve-piles',
      title: '네 장씩 같은 달',
      en: 'Twelve Month Piles',
      cats: ['셀프워킹', '수학 원리'],
      level: 1, mins: 15,
      need: '화투 1벌 (1월~12월 순서로 네 바퀴 배열)',
      hook: '관객이 컷한 화투를 열두 더미로 돌려 놓으면, 모든 더미가 같은 달 네 장씩으로 갈립니다.',
      effect: '관객이 화투를 원하는 만큼 컷합니다. 열두 자리에 한 장씩 돌아가며 48장을 모두 놓고 더미마다 펼치면, 어느 더미나 같은 달 네 장입니다.',
      principle: '"열두 달 순환"처럼 화투를 1월~12월 순서로 네 바퀴 쌓아 둡니다. 컷은 순서를 돌리기만 하므로 열두 장마다 같은 달이 돌아옵니다. 열두 자리에 돌아가며 놓으면 같은 자리에는 언제나 열두 장 간격의 패, 곧 같은 달만 모입니다.',
      objs,
      show: [
        { say: '화투를 원하는 만큼 컷하세요.', at: cutPos },
        { say: '열두 자리에 한 장씩 돌아가며 놓습니다.', at: dealt, ms: 2600 },
        { say: '더미마다 펼쳐 보면…', at: reveal, ms: 2800 },
      ],
      steps: [
        { t: '네 바퀴 순서로 쌓습니다',
          text: '1월부터 12월까지 한 장씩 12장을 쌓고, 같은 순서로 세 번 더 쌓습니다.',
          frames: [{ say: '1~12월이 네 바퀴', at: {} }] },
        { t: '관객이 컷합니다',
          text: '컷은 몇 번이든 괜찮습니다. 섞지는 않게 합니다.',
          frames: [{ say: '컷해도 순환은 그대로', at: cutPos }] },
        { t: '열두 자리에 돌아가며 놓습니다',
          text: '왼쪽 위부터 열두 자리에 한 장씩 차례로 놓고, 열두 번째 다음에는 다시 첫 자리로 돌아옵니다. 네 바퀴면 48장이 끝납니다.',
          tip: '관객에게 직접 놓게 하면 더 놀랍습니다. 자리 순서만 지키게 하세요.',
          frames: [{ say: '자리마다 같은 달이 모입니다', at: dealt, ms: 2600 }] },
        { t: '더미를 펼칩니다',
          text: '더미마다 네 장을 펼치면 모두 같은 달입니다.',
          frames: [{ say: '네 장씩 같은 달', at: reveal, ms: 2800 }] },
      ],
      marks: [],
      mistakes: ['관객이 섞으면 깨집니다. 컷만 허용합니다.', '놓는 자리 순서를 건너뛰면 그 뒤가 모두 어긋납니다.'],
      patter: '"화투는 제 달을 기억합니다. 아무리 흩어도 고향을 찾아가죠."',
    });
  }

  // 화투 세 장 한 발 앞서 읽기
  {
    const three = ['H3G', 'H7Y', 'H11G'];
    const objs = cards(three, 'o');
    put(objs, { o0: { x: -0.6, z: 0.3 }, o1: { x: 0, z: 0.3 }, o2: { x: 0.6, z: 0.3 } });
    objs.s0 = note('"11월"', -0.6, -0.55, { w: 0.42, h: 0.24 });
    objs.s1 = note('"3월"', 0, -0.55, { w: 0.42, h: 0.24 });
    objs.s2 = note('"7월"', 0.6, -0.55, { w: 0.42, h: 0.24 });
    const inHand = (i) => ({ x: 1.1, z: 0.3 - i * 0.1, y: 0.008 + i * 0.016 });
    hwT({
      id: 'hw-one-ahead',
      title: '뒤집기 전에 부르는 달',
      en: 'Hwatu One-Ahead',
      cats: ['심리'],
      level: 2, mins: 20,
      need: '화투 1벌',
      hook: '엎어 놓은 화투 세 장의 달을 뒤집기 전에 하나씩 맞힙니다.',
      effect: '관객이 화투 세 장을 골라 뒷면으로 늘어놓습니다. 마술사는 한 장씩 손가락을 대고 달을 말한 뒤 그 패를 집어 확인하고 손에 모읍니다. 마지막에 손의 세 장을 펼치면 말한 세 달이 모두 있습니다.',
      principle: '"봉투 속 단어 읽기"와 같은 한 발 앞서기 원리입니다. 마술사는 셋째 패(11월)를 미리 봐 둡니다. 첫째 패에서 "11월"이라고 말하고 집어 보며 실제 달(3월)을 읽어 둡니다. 둘째 패에서는 "3월"이라 말하고 7월을 읽고, 마지막 패에서 "7월"이라 말합니다. 세 장을 모아 펼치면 순서는 섞여 있어도 말한 달이 다 있습니다.',
      objs,
      show: [
        { say: '세 장을 뒷면으로 놓았습니다.', at: {} },
        { say: '이 패는… 11월. 맞네요.', at: { s0: on(), o0: inHand(0) } },
        { say: '이 패는… 3월.', at: { s1: on(), o1: inHand(1) } },
        { say: '마지막은… 7월.', at: { s2: on(), o2: inHand(2) } },
        { say: '펼쳐 보면 말한 세 달이 모두 있습니다.', at: { o0: { x: 0.85, z: 0.3, face: true }, o1: { x: 1.1, z: 0.3, face: true }, o2: { x: 1.35, z: 0.3, face: true } }, hl: ['o0', 'o1', 'o2'] },
      ],
      steps: [
        { t: '셋째 패를 미리 봅니다',
          text: '관객이 패를 놓을 때 정리하는 척하며 셋째 패(11월)를 슬쩍 봅니다.',
          frames: [{ say: '셋째는 11월', at: {}, secret: ['o2'] }] },
        { t: '첫째 패에서 셋째 달을 말합니다',
          text: '첫째 패에 손가락을 대고 "11월"이라고 말한 뒤, 집어서 혼자 보며 "맞네요" 합니다. 실제로는 3월입니다. 손에 앞면이 보이지 않게 모읍니다.',
          tip: '패를 볼 때 관객이 보지 못하게 몸 쪽으로 기울여 봅니다.',
          frames: [{ say: '말한 것 11월 / 실제 3월', at: { s0: on(), o0: inHand(0) }, secret: ['o0'] }] },
        { t: '방금 읽은 달을 다음에 말합니다',
          text: '둘째 패에서 "3월"이라 말하고 7월을 읽어 둡니다. 셋째 패에서 "7월"이라 말합니다.',
          frames: [{ say: '늘 한 장 앞서', at: { s1: on(), o1: inHand(1), s2: on(), o2: inHand(2) }, secret: ['o1', 'o2'] }] },
        { t: '세 장을 함께 펼칩니다',
          text: '손의 세 장을 한꺼번에 펼쳐 보입니다. 순서를 따지는 관객은 거의 없습니다.',
          frames: [{ say: '말한 세 달이 모두 있습니다', at: { o0: { x: 0.85, z: 0.3, face: true }, o1: { x: 1.1, z: 0.3, face: true }, o2: { x: 1.35, z: 0.3, face: true } }, hl: ['o0', 'o1', 'o2'] }] },
      ],
      marks: ['o2'],
      mistakes: ['펼칠 때 한 장씩 천천히 보여 주면 순서가 다른 것을 알아챕니다. 한꺼번에 펼치세요.'],
      patter: '"화투는 뒷면에도 달빛이 비칩니다."',
    });
  }
})();
