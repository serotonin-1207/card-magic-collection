// 키프레임으로 적은 마술 23차분: 새 원리 위주.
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

  // ════════ 똑같은 카드 두 장: 찢었다 붙는 카드 ════════
  function tornRestored({ id, title, en, hw, card, unit }) {
    const C = { x: 0, z: 0.0 };
    const objs = {
      a: { k: 'card', id: card, ...C, y: 0.3, face: true },
      p0: note('조각', -0.35, 0.05, { w: 0.25, h: 0.35 }),
      p1: note('조각', -0.05, 0.1, { w: 0.25, h: 0.35 }),
      p2: note('조각', 0.25, 0.0, { w: 0.25, h: 0.35 }),
      dup: note(`접어 둔 같은 ${unit}`, 0.95, 0.55, { w: 0.45, h: 0.3 }),
      L: hand('L', -0.55, 0.35, 0.25, { palm: 'up', s: 0.85 }),
      R: hand('R', 0.55, 0.35, 0.25, { palm: 'up', s: 0.85 }),
      fold: note(`똑같은 ${unit}를 네 번 접어\n손바닥에 숨겨 둠`, 0.9, -0.55, { w: 0.85, h: 0.3 }),
    };
    const torn = { a: { hide: true }, p0: on(), p1: on(), p2: on() };
    const t = {
      id, title, en,
      cats: ['손기술'],
      level: 2, mins: 40,
      need: `같은 ${unit} 2장 (다른 한 벌에서 하나 더)`,
      hook: `관객이 보는 앞에서 ${unit}를 갈기갈기 찢었는데, 조각을 손안에 모아 문지르자 찢어진 자국 하나 없는 ${unit}로 돌아옵니다.`,
      effect: `${unit} 한 장(${nameKo(card)})을 보여 주고 반으로, 또 반으로 찢습니다. 조각들을 겹쳐 손안에 쥐고 입김을 불어 문지른 뒤 펼치면, ${unit}가 접힌 자국만 남은 채 하나로 이어져 있습니다.`,
      principle: `"똑같은 ${unit} 두 장"입니다. 두 번째 ${unit}를 미리 네 번 접어 작게 만들어 손바닥에 숨겨 둡니다. 보여 주는 ${unit}를 찢은 뒤 조각을 접어 겹치면서 숨겨 둔 접힌 ${unit}와 크기를 맞추고, 문지르는 동안 두 뭉치를 바꿉니다. 찢은 조각은 손에 숨겨 주머니로 치우고, 접힌 온전한 ${unit}를 펼쳐 보입니다.`,
      objs,
      show: [
        { say: `${unit} 한 장입니다.`, at: {}, hl: ['a'] },
        { say: `반으로, 또 반으로 찢습니다.`, at: torn },
        { say: '조각을 모아 손안에서 문지르면…', at: { p0: { hide: true }, p1: { hide: true }, p2: { hide: true }, L: { closed: true }, R: { x: -0.2, closed: true } } },
        { say: '다시 붙었습니다!', at: { L: { closed: false }, R: { x: 0.55, closed: false }, a: on({ y: 0.3 }) }, hl: ['a'] },
      ],
      steps: [
        { t: `똑같은 ${unit}를 접어 숨깁니다`,
          text: `두 번째 ${unit}를 반, 또 반으로 접어 손톱만 하게 만들어 왼손 손가락 안쪽에 숨겨 둡니다.`,
          frames: [{ say: `접은 ${unit}`, at: { fold: on(), dup: on({ x: -0.55, z: 0.25, y: 0.29 }) }, secret: ['dup', 'fold'] }] },
        { t: '찢어서 접어 겹칩니다',
          text: `보여 주는 ${unit}를 반으로 찢고, 겹쳐서 또 찢습니다. 조각들을 겹쳐 반으로 접어, 숨겨 둔 뭉치와 비슷한 크기로 만듭니다.`,
          frames: [{ say: '찢기', at: { fold: { hide: true }, ...torn }, secret: ['dup'] }] },
        { t: '문지르는 사이 바꿉니다',
          text: '두 손으로 뭉치를 감싸 문지르는 동안 찢은 뭉치를 오른손 손가락 안쪽에 남기고, 숨겨 둔 온전한 뭉치를 손끝으로 올립니다. 온전한 쪽을 천천히 펼쳐 보이고, 찢은 뭉치는 손을 내리며 주머니에 넣습니다.',
          tip: '펼칠 때 접힌 자국이 보이는 것은 괜찮습니다. 오히려 "다시 붙은 흔적"처럼 보입니다.',
          frames: [{ say: '바꾸기', at: { p0: { hide: true }, p1: { hide: true }, p2: { hide: true }, L: { closed: true }, R: { x: -0.2, closed: true } }, secret: ['dup'] }, { say: '복원', at: { L: { closed: false }, R: { x: 0.55, closed: false }, dup: { hide: true }, a: on({ y: 0.3 }) }, hl: ['a'] }] },
      ],
      marks: ['a'],
      labels3d: [{ id: 'a', text: `두 번째 ${unit}` }],
      mistakes: [`복원한 ${unit}를 바로 덱에 섞으면 같은 ${unit}가 두 장이 됩니다. 덱에서 원래 한 장을 미리 빼 두세요.`, '찢은 조각이 바닥에 떨어지면 끝입니다. 조각은 꼭 쥐고 있으세요.'],
      patter: '"찢어진 마음도 다시 붙습니다."',
    };
    return hw ? hwT(t) : cardT(t);
  }
  tornRestored({ id: 'torn-restored-card', title: '찢었다 다시 붙는 카드', en: 'Torn and Restored Card', card: '5S', unit: '카드' });
  tornRestored({ id: 'hw-torn-restored', title: '찢었다 다시 붙는 화투', en: 'Torn and Restored Hwatu', hw: true, card: 'H9Y', unit: '패' });

  // ════════ 짧은 카드: 넘기면 멈추는 표시 카드 ════════
  function shortCard({ id, title, en, hw, ids, sel, unit }) {
    const n = ids.length;
    const dy = 0.016;
    const DX = -0.3;
    const keyAt = 3; // 짧은 카드는 위에서 넷째
    const objs = {};
    ids.forEach((c, i) => { objs[`d${i}`] = { k: 'card', id: c, x: DX, z: 0.05, y: 0.008 + (n - i) * dy, face: false }; });
    objs.s = { k: 'card', id: sel, x: 0.8, z: 0.45, y: 0.008, face: true };
    objs.k = note(`짧은 ${unit} (1mm 잘라 냄)`, DX, -0.55, { w: 0.8, h: 0.2 });
    // 관객 카드는 짧은 카드 바로 아래(위에서 다섯째)로
    const put = { s: { x: DX, z: 0.05, y: 0.008 + (n - keyAt - 0.5) * dy, face: false } };
    const cutAbove = Object.fromEntries(ids.slice(0, keyAt + 1).map((_, i) => [`d${i}`, { x: DX + 0.6 }]));
    const t = {
      id, title, en,
      cats: ['셀프워킹'],
      level: 1, mins: 15,
      need: `${unit} 한 벌 (한 장만 끝을 1mm 잘라 둔 "짧은 ${unit}")`,
      hook: `관객의 ${unit}를 덱에 넣고 여러 번 컷했는데, 마술사가 덱 모서리를 엄지로 "드르륵" 넘기다 딱 멈춘 곳에 관객의 ${unit}가 있습니다.`,
      effect: `관객이 ${unit}를 뽑아 기억하고 덱 위에 올린 뒤 마음껏 여러 번 컷합니다. 마술사가 덱의 짧은 끝을 엄지로 드르륵 넘기다 한 곳에서 멈추고 그 자리를 갈라 보이면, 갈라진 자리 바로 아래가 관객의 ${unit}입니다.`,
      principle: `"짧은 ${unit}"입니다. 덱 속 한 장의 끝을 1mm쯤 잘라 둡니다. 엄지로 모서리를 넘기면 짧은 ${unit} 다음에서 "탁" 하고 걸려 멈춥니다. 관객의 ${unit}를 짧은 ${unit} 바로 아래에 오게 해 두면(예: 짧은 ${unit}를 맨 아래에 두고 관객 ${unit}를 맨 위에 올린 뒤 컷), 컷을 아무리 해도 둘은 붙어 다닙니다.`,
      objs,
      show: [
        { say: `한 장 기억하고 덱 위에 올려 컷하세요.`, at: put },
        { say: '드르륵… 탁! 여기서 멈췄습니다.', at: cutAbove, label: [[DX + 0.3, -0.45, '드르륵… 탁']] },
        { say: `바로 아래가 당신의 ${unit}입니다!`, at: { s: { x: 0.8, z: 0.45, y: 0.05, face: true } }, hl: ['s'] },
      ],
      steps: [
        { t: `짧은 ${unit}를 맨 아래에`,
          text: `한 장의 짧은 끝을 가위로 1mm 잘라 둡니다. 공연할 때는 그 ${unit}를 맨 아래에 둡니다. 관객 ${unit}를 맨 위에 올리고 컷하면, 짧은 ${unit} 바로 아래에 관객 ${unit}가 오게 됩니다.`,
          frames: [{ say: `짧은 ${unit} 아래`, at: { k: on(), ...put }, secret: ['s', `d${keyAt}`, 'k'] }] },
        { t: '컷은 몇 번이든 괜찮습니다',
          text: '한 번에 떼어 올리는 컷은 순서를 빙 돌릴 뿐이라, 두 장이 붙은 관계는 그대로입니다. 관객이 몇 번이고 컷하게 하세요(섞기는 안 됩니다).',
          tip: `짧은 ${unit}는 오래 쓰면 모서리가 닳아 걸리는 느낌이 약해집니다. 새 덱으로 만들어 두세요.`,
          frames: [{ say: '컷해도 붙어 있음', at: { k: { hide: true } }, secret: ['s'] }] },
        { t: '넘겨서 멈춘 곳을 가릅니다',
          text: `덱을 왼손에 쥐고 오른손 엄지로 짧은 끝 모서리를 천천히 넘기면 짧은 ${unit}에서 "탁" 걸립니다. 거기서 갈라 아래 덩어리 맨 위를 뒤집습니다.`,
          frames: [{ say: '탁', at: cutAbove }, { say: `관객 ${unit}`, at: { s: { x: 0.8, z: 0.45, y: 0.05, face: true } }, hl: ['s'] }] },
      ],
      marks: ['s'],
      labels3d: [{ id: 's', text: `짧은 ${unit} 아래` }],
      mistakes: ['관객이 리플 셔플을 하면 두 장이 떨어집니다. "컷만" 하게 하세요.', '너무 많이 자르면 눈으로 보입니다. 1mm면 충분합니다.'],
      patter: `"${unit}가 저를 부르는 소리가 들립니다. 탁!"`,
    };
    return hw ? hwT(t) : cardT(t);
  }
  shortCard({ id: 'short-card', title: '드르륵 넘기면 멈추는 자리', en: 'Short Card Locator', ids: ['3D', '8C', 'JC', '2S', '6H', '9D', '4S', 'KC'], sel: '10H', unit: '카드' });
  shortCard({ id: 'hw-short-card', title: '드르륵 넘기면 멈추는 화투', en: 'Hwatu Short Card', hw: true, ids: ['H2P', 'H4P', 'H6P', 'H7P', 'H9P', 'H10P', 'H12P', 'H5P'], sel: 'H11G', unit: '패' });

  // ════════ 동전 ════════

  coinT({
    id: 'coin-paper-drop',
    title: '동전 위에 올린 종이는 함께 떨어진다',
    en: 'Coin and Paper Drop',
    cats: ['셀프워킹'],
    level: 1, mins: 3,
    need: '동전 1개, 동전보다 작게 오린 종이 1장',
    hook: '종이와 동전을 따로 떨어뜨리면 종이는 팔랑팔랑 늦게 떨어지는데, 종이를 동전 위에 올려 떨어뜨리면 종이가 동전에 붙은 듯 똑같이 뚝 떨어집니다.',
    effect: '한 손에 동전, 다른 손에 동전보다 작은 종이 조각을 들고 동시에 떨어뜨리면 동전이 먼저 떨어집니다. 이번에는 종이를 동전 위에 올려놓고(붙이지 않고) 떨어뜨리면 종이가 동전과 함께 뚝 떨어집니다.',
    principle: '"공기 저항"입니다. 무거운 것과 가벼운 것은 공기가 없다면 똑같이 떨어집니다. 종이가 늦는 것은 넓고 가벼워 공기에 많이 밀리기 때문입니다. 종이를 동전 위에 올리면 동전이 앞에서 공기를 헤쳐 주어, 종이가 받는 공기 저항이 거의 없어져 함께 떨어집니다. 갈릴레이의 "모든 물체는 똑같이 떨어진다"를 보여 주는 실험입니다.',
    objs: {
      c: { k: 'coin', x: -0.45, z: -0.35, y: 0.6, s: 1.4 },
      p: { k: 'note', txt: '종이', x: 0.45, z: -0.35, y: 0.6, w: 0.3, h: 0.24 },
      floor: { k: 'note', txt: '바닥', x: 0, z: 0.7, w: 1.8, h: 0.12 },
      air: note('동전이 앞에서 공기를 헤쳐 줌', 0.75, -0.62, { w: 0.9, h: 0.2 }),
    },
    show: [
      { say: '따로 떨어뜨리면…', at: { c: { z: 0.55, y: 0.02 }, p: { z: 0.1, y: 0.3, r: 25 } }, label: [[0.45, -0.1, '팔랑팔랑']] },
      { say: '종이가 늦습니다. 이번엔 종이를 동전 위에 올려서…', at: { c: { x: 0, z: -0.35, y: 0.6 }, p: { x: 0, z: -0.37, y: 0.62, r: 0 } } },
      { say: '함께 뚝!', at: { c: { z: 0.55, y: 0.02 }, p: { z: 0.53, y: 0.04 } }, hl: ['c', 'p'] },
    ],
    steps: [
      { t: '종이를 작게 오립니다',
        text: '종이를 동전보다 조금 작게 동그랗게 오립니다. 동전 밖으로 삐져나오면 공기에 걸려 떨어져 나갑니다.',
        frames: [{ say: '동전보다 작게', at: {}, hl: ['p'] }] },
      { t: '따로 떨어뜨려 비교합니다',
        text: '먼저 따로 떨어뜨려 종이가 늦게 떨어지는 것을 보여 줍니다.',
        frames: [{ say: '종이가 늦음', at: { c: { z: 0.55, y: 0.02 }, p: { z: 0.1, y: 0.3, r: 25 } } }] },
      { t: '포개서 떨어뜨립니다',
        text: '종이를 동전 위에 살짝 올려 수평으로 들고 놓으면, 동전이 공기를 헤쳐 주어 종이도 같은 속도로 떨어집니다.',
        tip: '동전을 기울여 놓으면 종이가 미끄러집니다. 엄지와 검지로 동전 가장자리를 수평으로 잡고 놓으세요.',
        frames: [{ say: '함께', at: { air: on(), c: { x: 0, z: -0.35, y: 0.6 }, p: { x: 0, z: -0.37, y: 0.62, r: 0 } }, secret: ['air'] }, { say: '뚝', at: { c: { z: 0.55, y: 0.02 }, p: { z: 0.53, y: 0.04 } }, hl: ['c', 'p'] }] },
    ],
    marks: ['p'],
    mistakes: ['종이가 동전보다 크면 따로 떨어집니다.', '선풍기 바람이 있는 곳에서는 실패하기 쉽습니다.'],
    patter: '"동전이 종이의 우산이 되어 줍니다."',
  });

  coinT({
    id: 'straw-coin-lift',
    title: '빨대 끝에 붙어 올라오는 동전',
    en: 'Straw Suction Coin Lift',
    cats: ['셀프워킹'],
    level: 1, mins: 3,
    need: '빨대 1개, 가벼운 동전(10원이나 1원) 여러 개, 그릇',
    hook: '손을 대지 않고 빨대 하나로 동전을 하나씩 집어 그릇으로 옮깁니다. 동전이 빨대 끝에 자석처럼 붙어 따라옵니다.',
    effect: '테이블 위 동전들을 빨대로만 그릇에 옮기는 놀이입니다. 관객은 빨대로 밀거나 굴려 보다 포기하고, 마술사는 빨대 끝을 동전에 대자 동전이 착 붙어 들려 올라와 그릇까지 날아갑니다.',
    principle: '"공기의 누르는 힘"입니다. 빨대 끝을 동전에 대고 숨을 들이마시면 빨대 속 공기가 줄어 압력이 낮아집니다. 그러면 바깥 공기가 동전 아래에서 밀어 올리는 힘이 더 커서, 동전이 빨대 끝에 붙습니다. 숨을 멈추면(또는 내쉬면) 동전이 떨어집니다.',
    objs: {
      ...Object.fromEntries([0, 1, 2].map((i) => [`c${i}`, { k: 'coin', x: -0.75 + i * 0.3, z: 0.3, y: 0.012, s: 0.9 }])),
      bowl: { k: 'cup', x: 0.8, z: 0.1, down: false, s: 1.3 },
      straw: { k: 'pencil', x: -0.45, z: -0.25, y: 0.35, r: 90, s: 0.6 },
      suck: note('숨을 들이마셔 빨대 속 압력을 낮춤', -0.2, -0.62, { w: 1.1, h: 0.2 }),
    },
    show: [
      { say: '빨대로만 동전을 그릇에 옮겨 보세요.', at: {} },
      { say: '빨대 끝을 대고… 쓰읍.', at: { straw: { x: -0.75, z: 0.05 }, c0: { y: 0.15 } } },
      { say: '붙어서 따라옵니다!', at: { straw: { x: 0.8, z: -0.2 }, c0: { x: 0.8, z: 0.1, y: 0.2 } }, hl: ['c0'] },
      { say: '숨을 멈추면 쏙.', at: { c0: { y: 0.06 } }, hl: ['bowl'] },
    ],
    steps: [
      { t: '빨대 끝을 동전에 댑니다',
        text: '빨대를 수직으로 세워 끝을 동전 가운데에 꼭 붙입니다. 빨대 끝이 비뚤게 잘려 있으면 공기가 새니 반듯하게 자르세요.',
        frames: [{ say: '수직으로', at: { straw: { x: -0.75, z: 0.05 } }, hl: ['straw'] }] },
      { t: '숨을 들이마신 채 옮깁니다',
        text: '숨을 살짝 들이마시면 동전이 빨대 끝에 붙습니다. 계속 들이마시는 상태를 유지하며 그릇 위까지 옮깁니다.',
        tip: '세게 빨면 동전이 빨대 구멍을 막아 오히려 숨이 막힙니다. 살짝, 꾸준히 들이마시세요.',
        frames: [{ say: '압력 차', at: { suck: on(), c0: { y: 0.15 } }, secret: ['suck'] }, { say: '옮기기', at: { straw: { x: 0.8, z: -0.2 }, c0: { x: 0.8, z: 0.1, y: 0.2 } } }] },
      { t: '숨을 멈춰 떨어뜨립니다',
        text: '그릇 위에서 숨을 멈추면 압력이 같아져 동전이 떨어집니다. 시간을 재며 몇 개를 옮기는지 내기를 해도 재미있습니다.',
        frames: [{ say: '떨어뜨림', at: { suck: { hide: true }, c0: { y: 0.06 } }, hl: ['bowl'] }] },
    ],
    marks: ['c0'],
    mistakes: ['무거운 500원은 잘 안 붙습니다. 가벼운 10원이나 1원 동전으로 하세요.', '동전을 빨아들이지 않게 조심하세요. 어린이와 할 때는 큰 동전이나 종이 원으로 하세요.'],
    patter: '"이 빨대는 동전 낚싯대입니다."',
  });

  // ════════ 마음 읽기 ════════

  {
    const a = 37;
    const b = 24;
    const r = L0.peasantMultiply(a, b);
    const objs = {};
    r.rows.forEach((row, i) => {
      objs[`l${i}`] = { k: 'note', txt: String(row.x), x: -0.5, z: -0.55 + i * 0.22, w: 0.32, h: 0.18 };
      objs[`r${i}`] = { k: 'note', txt: String(row.y), x: 0.05, z: -0.55 + i * 0.22, w: 0.4, h: 0.18 };
      objs[`x${i}`] = note('✗ 짝수', 0.6, -0.55 + i * 0.22, { w: 0.35, h: 0.18 });
    });
    const evens = r.rows.map((row, i) => (row.keep ? null : `x${i}`)).filter(Boolean);
    const odds = r.rows.map((row, i) => (row.keep ? `r${i}` : null)).filter(Boolean);
    objs.sum = note(`${r.rows.filter((x) => x.keep).map((x) => x.y).join(' + ')} = ${r.sum}`, 0.15, 0.8, { w: 1.0, h: 0.24, big: true });
    mindT({
      id: 'peasant-multiply',
      title: '반으로, 두 배로 하는 곱셈',
      en: 'Russian Peasant Multiplication',
      cats: ['수학 원리'],
      level: 1, mins: 10,
      need: '종이와 펜',
      hook: '구구단을 하나도 몰라도, "반으로 나누기"와 "두 배 하기"만으로 두 자리 곱셈을 정확히 해냅니다.',
      effect: `관객이 두 수(예: ${a}와 ${b})를 부르면, 마술사는 종이에 두 줄을 적어 왼쪽은 계속 반으로, 오른쪽은 계속 두 배로 만듭니다. 몇 줄을 지운 뒤 남은 수를 더하면 ${a} × ${b} = ${r.sum}입니다.`,
      principle: '"러시아 농부의 곱셈"이라는 오래된 계산법이며, 사실은 2진법입니다. 왼쪽 수를 반씩 줄이며 홀수인 줄을 고르는 것은 그 수를 1, 2, 4, 8 … 의 합으로 나누는 것과 같습니다(37 = 1 + 4 + 32). 오른쪽은 그만큼 두 배씩 커진 값이므로, 골라낸 줄을 더하면 곱이 됩니다. 컴퓨터도 이 방법으로 곱셈을 합니다.',
      objs,
      show: [
        { say: `${a} × ${b}, 반으로와 두 배로만 해 보겠습니다.`, at: {} },
        { say: '왼쪽이 짝수인 줄은 지웁니다.', at: Object.fromEntries(evens.map((k) => [k, on()])) },
        { say: `남은 오른쪽을 더하면 ${r.sum}!`, at: { sum: on() }, hl: [...odds, 'sum'] },
      ],
      steps: [
        { t: '반으로, 두 배로',
          text: `왼쪽에 ${a}, 오른쪽에 ${b}를 적고, 왼쪽은 반으로 나누며(나머지는 버림) 1이 될 때까지, 오른쪽은 같은 줄 수만큼 두 배씩 적습니다.`,
          frames: [{ say: '두 줄', at: {}, hl: r.rows.map((_, i) => `l${i}`) }] },
        { t: '왼쪽이 짝수인 줄을 지웁니다',
          text: '왼쪽 수가 짝수인 줄은 통째로 지웁니다. 남은 줄의 오른쪽 수만 봅니다.',
          frames: [{ say: '짝수 지우기', at: Object.fromEntries(evens.map((k) => [k, on()])), secret: evens }] },
        { t: '남은 오른쪽을 더합니다',
          text: `${r.rows.filter((x) => x.keep).map((x) => x.y).join(' + ')} = ${r.sum}. 계산기로 ${a} × ${b}를 해 보게 하세요.`,
          tip: '왜 되는지 궁금해하면 "37은 1 + 4 + 32"라는 2진법 이야기를 해 주세요.',
          frames: [{ say: String(r.sum), at: { sum: on() }, hl: [...odds, 'sum'] }] },
      ],
      marks: ['sum'],
      mistakes: ['반으로 나눌 때 나머지를 버리는 것을 잊으면 틀립니다(37 → 18).', '지울 때 오른쪽이 아니라 왼쪽 수가 짝수인지를 봐야 합니다.'],
      patter: '"구구단을 몰라도 곱셈은 됩니다."',
    });
  }

  {
    const n = 7;
    const r = L0.nineFingers(n);
    const objs = {};
    for (let i = 1; i <= 10; i++) objs[`f${i}`] = { k: 'pencil', x: -1.1 + (i - 1) * 0.24 + (i > 5 ? 0.12 : 0), z: 0.05, y: 0.02, r: 90, s: 0.45 };
    objs.L = { k: 'note', txt: '왼손', x: -0.62, z: 0.45, w: 0.35, h: 0.18 };
    objs.R = { k: 'note', txt: '오른손', x: 0.72, z: 0.45, w: 0.4, h: 0.18 };
    objs.t = note(`접은 손가락 왼쪽 ${r.tens}개`, -0.55, -0.55, { w: 0.65, h: 0.2 });
    objs.o = note(`오른쪽 ${r.ones}개`, 0.7, -0.55, { w: 0.45, h: 0.2 });
    objs.ans = note(`9 × ${n} = ${r.value}`, 0.1, 0.72, { w: 0.6, h: 0.24, big: true });
    mindT({
      id: 'nine-fingers',
      title: '손가락만 접으면 나오는 9단',
      en: 'Finger Nines',
      cats: ['수학 원리', '셀프워킹'],
      level: 1, mins: 3,
      need: '열 손가락',
      hook: '9단을 외우지 않아도, 손가락 하나만 접으면 답이 손에 그대로 나타납니다.',
      effect: `두 손을 펴고 왼쪽부터 손가락에 1부터 10까지 번호를 붙입니다. 9 × ${n}이 궁금하면 ${n}번째 손가락을 접습니다. 접은 손가락 왼쪽에 ${r.tens}개, 오른쪽에 ${r.ones}개가 남아 답은 ${r.value}입니다.`,
      principle: `9 × n은 10 × n − n이라서, 십의 자리는 n − 1이고 일의 자리는 10 − n입니다. n번째 손가락을 접으면 왼쪽에 n − 1개, 오른쪽에 10 − n개가 남으니 손가락이 그대로 답을 보여 줍니다. 그래서 9단의 답은 십의 자리와 일의 자리를 더하면 늘 9입니다.`,
      objs,
      show: [
        { say: `9 × ${n}은? ${n}번째 손가락을 접으면…`, at: { [`f${n}`]: { hide: true } } },
        { say: `왼쪽 ${r.tens}개, 오른쪽 ${r.ones}개.`, at: { t: on(), o: on() } },
        { say: `답은 ${r.value}!`, at: { ans: on() }, hl: ['ans'] },
      ],
      steps: [
        { t: '번호를 붙입니다',
          text: '두 손을 손바닥이 아래로 가게 펴고, 왼손 새끼손가락부터 오른손 새끼손가락까지 1부터 10까지 번호를 붙입니다.',
          frames: [{ say: '1~10', at: {}, hl: Object.keys(objs).filter((k) => /^f\d+$/.test(k)) }] },
        { t: '곱할 수 번째를 접습니다',
          text: `9 × ${n}이면 ${n}번째 손가락을 접습니다.`,
          frames: [{ say: '접기', at: { [`f${n}`]: { hide: true } } }] },
        { t: '왼쪽은 십, 오른쪽은 일',
          text: `접은 손가락 왼쪽의 손가락 수(${r.tens})가 십의 자리, 오른쪽(${r.ones})이 일의 자리입니다. 아이들에게 가르쳐 주면 아주 좋아합니다.`,
          tip: '9 × 10까지만 됩니다. 9 × 10은 10번째를 접어 왼쪽 9개, 오른쪽 0개 = 90입니다.',
          frames: [{ say: String(r.value), at: { t: on(), o: on(), ans: on() }, hl: ['ans'] }] },
      ],
      marks: ['ans'],
      mistakes: ['번호를 오른손부터 붙이면 답이 뒤집힙니다. 꼭 왼손 새끼손가락이 1번입니다.', '접은 손가락은 세지 않습니다.'],
      patter: '"계산기는 손에 늘 달려 있습니다."',
    });
  }

  {
    const a = 13;
    const b = 17;
    const r = L0.teenMultiply(a, b);
    const objs = {
      q: { k: 'note', txt: `${a} × ${b}`, x: 0, z: -0.55, w: 0.7, h: 0.28, big: true },
      s1: note(`${a} + ${b % 10} = ${r.left}  → ${r.left * 10}`, -0.5, 0.0, { w: 0.85, h: 0.22 }),
      s2: note(`${a % 10} × ${b % 10} = ${r.right}`, 0.55, 0.0, { w: 0.55, h: 0.22 }),
      ans: note(`${r.left * 10} + ${r.right} = ${r.value}`, 0, 0.5, { w: 0.95, h: 0.26, big: true }),
    };
    mindT({
      id: 'teen-multiply',
      title: '11~19끼리 곱셈 3초 암산',
      en: 'Teens Multiplication',
      cats: ['수학 원리'],
      level: 1, mins: 10,
      need: '계산기 (관객용)',
      hook: '11부터 19 사이 두 수를 부르면, 계산기를 두드리는 관객보다 먼저 답을 말합니다.',
      effect: `관객이 11~19 사이 두 수(예: ${a}, ${b})를 부르면 마술사가 곧바로 "${r.value}"라고 말합니다. 관객이 계산기로 확인하면 맞습니다.`,
      principle: '(10 + a)(10 + b) = (10 + a + b) × 10 + a × b 입니다. 그래서 한 수에 다른 수의 끝자리를 더해 10을 곱하고, 두 끝자리끼리 곱한 값을 더하면 됩니다. 13 × 17이면 13 + 7 = 20 → 200, 3 × 7 = 21, 합해서 221입니다.',
      objs,
      show: [
        { say: '11부터 19 사이 두 수를 불러 주세요.', at: {} },
        { say: `${a} × ${b}요? …`, at: {} },
        { say: `${r.value}!`, at: { ans: on() }, hl: ['ans'] },
      ],
      steps: [
        { t: '한 수 + 다른 수의 끝자리',
          text: `${a} + ${b % 10} = ${r.left}. 여기에 10을 곱하면 ${r.left * 10}입니다.`,
          frames: [{ say: '더하기', at: { s1: on() }, secret: ['s1'] }] },
        { t: '끝자리끼리 곱합니다',
          text: `${a % 10} × ${b % 10} = ${r.right}.`,
          tip: '끝자리끼리 곱이 두 자리여도 그냥 더하면 됩니다(19 × 18 = 270 + 72 = 342).',
          frames: [{ say: '곱하기', at: { s2: on() }, secret: ['s2'] }] },
        { t: '더합니다',
          text: `${r.left * 10} + ${r.right} = ${r.value}.`,
          frames: [{ say: String(r.value), at: { ans: on() }, hl: ['ans'] }] },
      ],
      marks: ['ans'],
      mistakes: ['더하는 것은 "끝자리"만입니다. 13 + 17 = 30으로 하면 틀립니다.', '두 수가 모두 11~19일 때만 됩니다.'],
      patter: '"계산기보다 손가락이 느리면 지는 겁니다."',
    });
  }

  // ════════ 물건 ════════

  objT({
    id: 'pepper-soap',
    title: '손가락을 대자 도망가는 후추',
    en: 'Pepper Scatter',
    cats: ['셀프워킹'],
    level: 1, mins: 3,
    need: '넓은 접시, 물, 후추, 주방 세제 조금',
    hook: '물 위에 후추를 뿌리고 관객이 손가락을 넣으면 아무 일도 없는데, 마술사가 손가락을 대자 후추가 순식간에 가장자리로 도망칩니다.',
    effect: '접시에 물을 붓고 후추를 고루 뿌립니다. 관객이 손가락을 물 가운데에 넣으면 후추는 그대로입니다. 마술사가 "후추가 저를 무서워합니다" 하며 손가락을 대면, 후추가 한순간에 가장자리로 확 밀려납니다.',
    principle: '"표면 장력"입니다. 물 표면은 얇은 막처럼 사방으로 당기고 있고, 그 위에 후추가 떠 있습니다. 마술사의 손가락 끝에는 주방 세제가 몰래 묻어 있습니다. 세제가 닿은 곳은 표면 장력이 약해져, 주변의 더 센 표면이 후추를 바깥쪽으로 확 당겨 가 버립니다.',
    objs: {
      plate: { k: 'cloth', x: 0, z: 0.05, w: 1.4, y: 0.003, color: '#4b86b8' },
      ...Object.fromEntries(Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2;
        const rr = 0.12 + (i % 3) * 0.08;
        return [`p${i}`, { k: 'ball', x: Math.cos(a) * rr, z: 0.05 + Math.sin(a) * rr * 0.8, y: 0.02, s: 0.35, color: '#2b2320' }];
      })),
      F: hand('R', 0.45, -0.35, 0.3, { palm: 'down', s: 0.75 }),
      soap: note('손가락 끝에 세제를 몰래 묻힘', 0.75, 0.7, { w: 0.95, h: 0.2 }),
    },
    show: [
      { say: '관객이 손가락을 넣으면… 그대로.', at: { F: { x: 0.12, z: -0.1 } } },
      { say: '제가 손가락을 대면…', at: { F: { x: 0.45, z: -0.35 }, soap: { hide: true } } },
      { say: '후추가 도망칩니다!', at: { F: { x: 0.12, z: -0.1 }, ...Object.fromEntries(Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return [`p${i}`, { x: Math.cos(a) * 0.62, z: 0.05 + Math.sin(a) * 0.5 }]; })) }, hl: ['F'] },
    ],
    steps: [
      { t: '세제를 몰래 묻힙니다',
        text: '공연 전에 손가락 끝에 주방 세제를 아주 조금 묻혀 둡니다. 관객 손가락은 깨끗하니 아무 일도 일어나지 않습니다.',
        frames: [{ say: '세제', at: { soap: on() }, secret: ['soap'] }] },
      { t: '가운데에 댑니다',
        text: '물 한가운데에 손가락 끝을 살짝 댑니다. 세제가 닿은 곳의 표면 장력이 약해지며 후추가 바깥으로 밀려갑니다.',
        tip: '한 번 하면 물에 세제가 퍼져 다시는 되지 않습니다. 다시 하려면 물을 새로 바꾸세요.',
        frames: [{ say: '도망', at: { soap: { hide: true }, F: { x: 0.12, z: -0.1 }, ...Object.fromEntries(Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return [`p${i}`, { x: Math.cos(a) * 0.62, z: 0.05 + Math.sin(a) * 0.5 }]; })) }, hl: ['F'] }] },
      { t: '이야기를 붙입니다',
        text: '"후추는 비누 냄새를 싫어한다", "후추가 제 손가락을 무서워한다"처럼 이야기를 붙이면 아이들이 아주 좋아합니다.',
        frames: [{ say: '이야기', at: {}, hl: ['plate'] }] },
    ],
    marks: ['F'],
    mistakes: ['세제를 많이 묻히면 손가락에 거품이 보입니다. 아주 조금만 묻히세요.', '관객이 마술사 손가락을 따라 하기 전에 물을 바꾸지 않으면 원리가 드러납니다.'],
    patter: '"후추는 저를 무서워합니다."',
  });
})();
