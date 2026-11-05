// 키프레임으로 적은 마술 36차분: 새 원리 위주.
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

  // ════════ 포싱 덱: 전부 같은 카드 ════════
  function forcingDeck({ id, title, en, hw, force, unit, look }) {
    const n = 7;
    const pos = (i) => ({ x: -0.9 + i * 0.3, z: 0.0, y: 0.008 + i * 0.002 });
    const objs = {};
    // 화투는 같은 패를 여러 장 그릴 수 없어, 뽑힐 한 장만 그 패로 두고 나머지는 뒷면으로만 보여 준다
    const fill = ['H1P', 'H2P', 'H3P', 'H4P', 'H5P', 'H6P', 'H7P'];
    for (let i = 0; i < n; i++) objs[`c${i}`] = { k: 'card', id: hw ? (i === 4 ? force : fill[i]) : `${force}~${i + 1}`, ...pos(i), face: false };
    objs.normal = { k: 'note', txt: `평범한 덱 (보여 주기용)`, x: 0.85, z: 0.6, w: 0.65, h: 0.2 };
    objs.pred = note(`예언: ${nameKo(force)}`, -0.6, -0.55, { w: 0.6, h: 0.22, big: true });
    objs.same = note(`실은 모두 ${nameKo(force)}`, 0, 0.55, { w: 0.7, h: 0.2 });
    const pick = 'c4';
    const t = {
      id, title, en,
      cats: ['셀프워킹'],
      level: 1, mins: 10,
      need: hw ? `같은 패만 모은 화투 덱(같은 그림 여러 벌에서 모음), 평범한 화투 한 벌` : `"포싱 덱"(같은 ${unit} 52장, 마술용품점), 평범한 덱 한 벌`,
      hook: `관객이 덱을 마음껏 섞고 아무 ${unit}나 골랐는데, 마술사가 시작 전에 적어 둔 예언과 똑같습니다.`,
      effect: `예언을 접어 둡니다. 관객이 덱을 마음대로 섞고 펼친 뒤 아무 ${unit}나 한 장 고릅니다. 예언을 펼치면 관객의 ${unit}와 같습니다.`,
      principle: `"포싱 덱"입니다. 덱의 모든 ${unit}가 사실 똑같은 ${unit}(${nameKo(force)})라서 무엇을 고르든 예언이 맞습니다. 관객이 ${unit} 앞면을 보지 않게 뒷면으로만 다루게 하고, 끝나면 관객 ${unit}만 보여 준 뒤 평범한 덱과 바꿔치기(주머니나 테이블 아래)합니다. ${look}`,
      objs,
      show: [
        { say: '예언을 적어 두었습니다. 마음껏 섞고 아무거나 고르세요.', at: { pred: { hide: true } } },
        { say: '이 장이요?', at: { [pick]: { z: 0.45, y: 0.03 } }, hl: [pick] },
        { say: '예언과 같습니다!', at: { [pick]: { face: true }, pred: on() }, hl: [pick, 'pred'] },
      ],
      steps: [
        { t: `같은 ${unit}로만 된 덱`,
          text: `포싱 덱은 모든 ${unit}가 똑같습니다. 관객은 뒷면만 보고 섞고 고르므로 알 수 없습니다.`,
          frames: [{ say: '모두 같음', at: { same: on(), ...(hw ? {} : Object.fromEntries(Array.from({ length: n }, (_, i) => [`c${i}`, { face: true }]))) }, secret: ['same'] }] },
        { t: '뒷면으로만 다루게 합니다',
          text: `"앞면은 보지 말고 뒷면으로만 섞으세요"라고 말합니다. 관객이 고른 ${unit} 한 장만 앞면을 보게 합니다.`,
          tip: '덱을 앞면으로 펼쳐 보여야 할 때는 미리 바꿔 둔 평범한 덱을 쓰세요. 포싱 덱은 앞면이 절대 보이면 안 됩니다.',
          frames: [{ say: '뒷면만', at: { same: { hide: true }, ...Object.fromEntries(Array.from({ length: n }, (_, i) => [`c${i}`, { face: false }])), [pick]: { z: 0.45, y: 0.03 } } }] },
        { t: '덱을 바꿔 둡니다',
          text: '예언을 펼쳐 관객이 놀라는 동안 포싱 덱을 주머니에 넣고 평범한 덱을 꺼내 둡니다.',
          frames: [{ say: '바꿈', at: { [pick]: { face: true }, pred: on() }, hl: [pick, 'pred'] }] },
      ],
      marks: [pick],
      mistakes: ['관객이 덱을 앞면으로 펼치려 하면 바로 막으세요.', '같은 관객 앞에서 두 번 하면 들킵니다.'],
      patter: '"자유로운 선택이 정해진 운명과 만납니다."',
    };
    return hw ? hwT(t) : cardT(t);
  }
  forcingDeck({ id: 'forcing-deck', title: '마음대로 고른 카드가 예언과 같다 (포싱 덱)', en: 'Forcing Deck', force: '3H', unit: '카드', look: '반만 같은 카드로 된 "반쪽 포싱 덱"을 쓰면 덱을 앞면으로 빠르게 넘겨 보여 줄 수도 있습니다.' });
  forcingDeck({ id: 'hw-forcing-deck', title: '마음대로 고른 화투가 예언과 같다 (포싱 덱)', en: 'Hwatu Forcing Deck', hw: true, force: 'H12G', unit: '패', look: '화투는 같은 그림의 화투를 여러 벌에서 모아 만듭니다.' });

  // ════════ 와일드 카드: 모두 하나로 변하는 카드 ════════
  function wildCard({ id, title, en, hw, target, faces, into, unit, goal }) {
    const n = faces.length;
    const pos = (i) => ({ x: -0.9 + i * 0.36, z: 0.0, y: 0.008 });
    const objs = {};
    faces.forEach((c, i) => {
      objs[`f${i}`] = { k: 'card', id: c, ...pos(i), face: true };
      objs[`w${i}`] = { k: 'card', id: into[i], ...pos(i), y: 0.009, face: true, hide: true };
    });
    objs.t = { k: 'card', id: target, x: 0.85, z: 0.55, y: 0.008, face: true };
    objs.df = note(`앞뒤 모두 앞면인 ${unit}(한쪽 ${goal})`, 0, -0.62, { w: 1.3, h: 0.2 });
    objs.turn = note('하나씩 뒤집으며 다른 면을 보여 줌', 0, 0.75, { w: 1.0, h: 0.2 });
    const t = {
      id, title, en,
      cats: ['손기술'],
      level: 2, mins: 40,
      need: `한 면은 ${goal}, 다른 면은 다른 ${unit}인 "양면 앞면 ${unit}" 몇 장(마술용품점), ${nameKo(target)} 한 장`,
      hook: `테이블에 늘어놓은 서로 다른 ${unit}들 위로 ${nameKo(target)}를 한 번씩 스치자, ${unit}들이 하나씩 ${goal}로 변해 결국 모두 ${goal}가 됩니다.`,
      effect: `서로 다른 ${unit} ${n}장을 앞면으로 늘어놓고, ${nameKo(target)} 한 장을 따로 둡니다. ${nameKo(target)}로 한 장씩 톡 건드리고 뒤집으면 그 ${unit}가 ${goal}로 바뀝니다. 마지막에는 모두 ${goal}입니다.`,
      principle: `"양면 앞면 ${unit}"입니다. 늘어놓은 ${unit}들은 앞뒤가 모두 앞면이라, 한쪽은 서로 다른 ${unit}, 다른 쪽은 모두 ${goal}입니다. 처음에는 서로 다른 면이 위를 보게 놓고, 건드릴 때마다 뒤집으면 ${goal} 면이 나옵니다. 관객이 ${unit} 뒷면을 볼 수 없도록 늘 테이블 위에서 다루고, 끝나면 바로 거둡니다.`,
      objs,
      show: [
        { say: `서로 다른 ${unit}들입니다.`, at: {} },
        ...faces.map((_, i) => ({ say: `톡… ${i + 1}`, at: { [`f${i}`]: { hide: true }, [`w${i}`]: { hide: false } } })),
        { say: `모두 ${goal}가 되었습니다!`, at: { turn: on() }, hl: ['t'] },
      ],
      steps: [
        { t: `양면 앞면 ${unit}`,
          text: `늘어놓은 ${unit}는 한쪽이 서로 다른 ${unit}, 다른 쪽이 모두 ${goal}입니다.`,
          frames: [{ say: '도구', at: { df: on() }, secret: ['df'] }] },
        { t: '하나씩 뒤집습니다',
          text: `${nameKo(target)}로 한 장을 톡 건드리고 그 ${unit}를 뒤집으면 ${goal} 면이 나옵니다. 뒤집는 동작을 빠르고 자연스럽게 합니다.`,
          tip: '뒤집을 때 뒷면이 보이면 안 되므로, 손가락으로 한쪽 끝을 들어 굴리듯 뒤집으세요.',
          frames: faces.map((_, i) => ({ say: `${i + 1}`, at: { df: { hide: true }, [`f${i}`]: { hide: true }, [`w${i}`]: { hide: false } } })) },
        { t: '바로 거둡니다',
          text: `다 바뀌면 ${unit}를 모아 주머니에 넣습니다. 관객이 만지게 하지 마세요.`,
          frames: [{ say: '모두 같음', at: { turn: on() }, hl: ['t'] }] },
      ],
      marks: ['t'],
      mistakes: [`양면 ${unit}를 관객이 집어 뒤집으면 끝입니다.`, '조명이 강하면 두께가 두 배인 것이 보일 수 있습니다.'],
      patter: `"${nameKo(target)}는 친구를 만드는 법을 압니다."`,
    };
    return hw ? hwT(t) : cardT(t);
  }
  wildCard({ id: 'wild-card', title: '모든 카드가 하나로 변하는 와일드 카드', en: 'Wild Card', target: 'AS', faces: ['5D', '9C', 'JH', '3S', '7D'], into: ['AS~1', 'AS~2', 'AS~3', 'AS~4', 'AS~5'], unit: '카드', goal: '스페이드 A' });
  wildCard({ id: 'hw-wild-card', title: '모든 화투가 12월 비로 변한다', en: 'Hwatu Wild Card', hw: true, target: 'H12G', faces: ['H2P', 'H4P', 'H6P'], into: ['H12Y', 'H12T', 'H12P'], unit: '패', goal: '12월 비 패' });

  // ════════ 동전 ════════

  coinT({
    id: 'heads-call',
    title: '"앞면!"을 부를 줄 알았다',
    en: 'Heads Call Psychology',
    cats: ['심리'],
    level: 1, mins: 5,
    need: '동전 1개, 예언 쪽지',
    hook: '마술사가 동전을 공중에 던지며 "부르세요!"라고 외칩니다. 관객이 무엇을 부를지 미리 예언 쪽지에 적어 두었는데, 대부분 맞힙니다.',
    effect: '예언 쪽지를 접어 둡니다. 동전을 튕겨 올리며 관객에게 "앞이냐 뒤냐, 빨리!"라고 외칩니다. 관객이 고른 면을 듣고 예언을 펼치면 "앞면"이라고 적혀 있습니다.',
    principle: '사람들은 급하게 고르라고 하면 대부분 "앞면"을 부릅니다. 여러 조사에서 70% 안팎이 앞면을 골랐습니다. 첫째, 앞이라는 말이 먼저 떠오르고, 둘째 "앞이냐 뒤냐" 순서로 물으면 앞을 고르기 쉽습니다. 예언이 틀릴 때를 대비해 쪽지 뒷면에 "뒷면"을 적어 두거나, "당신은 남과 다른 사람이군요"라고 받아칠 말을 준비해 둡니다.',
    objs: {
      c: { k: 'coin', x: 0, z: 0.0, y: 0.6, s: 1.4 },
      R: hand('R', 0.15, 0.4, 0.25, { palm: 'up', s: 0.85 }),
      pred: note('예언: "앞면"', -0.75, -0.5, { w: 0.55, h: 0.22, big: true }),
      call: note('"앞면!"', 0.75, -0.5, { w: 0.45, h: 0.22 }),
      stat: note('급하게 물으면 약 70%가 앞면', 0, 0.75, { w: 0.9, h: 0.2 }),
    },
    show: [
      { say: '앞이냐 뒤냐, 빨리 부르세요!', at: { c: { y: 0.9, r: 180 } } },
      { say: '"앞면!"', at: { call: on(), c: { y: 0.3, r: 360 } } },
      { say: '예언을 펼치면… "앞면"!', at: { pred: on() }, hl: ['pred', 'call'] },
    ],
    steps: [
      { t: '빠르게 묻습니다',
        text: '동전이 공중에 있을 때 "앞이냐 뒤냐, 빨리!"라고 다그칩니다. 생각할 시간이 짧을수록 앞면을 많이 부릅니다.',
        frames: [{ say: '다그치기', at: { stat: on() }, secret: ['stat'] }] },
      { t: '예언은 앞면',
        text: '쪽지에는 "앞면"이라고 적습니다. 실패할 때를 대비해 뒷면에 다른 말을 적어 두어도 됩니다.',
        tip: '실패해도 "당신은 남과 다르게 생각하는 분이군요"라고 받아치면 오히려 웃음이 납니다.',
        frames: [{ say: '예언', at: { stat: { hide: true }, pred: on() }, secret: ['pred'] }] },
      { t: '여러 사람에게',
        text: '여러 사람에게 차례로 하면 대부분 앞면을 불러 "마음이 다 보인다"는 인상을 줍니다.',
        frames: [{ say: '맞힘', at: { call: on() }, hl: ['pred', 'call'] }] },
    ],
    marks: ['pred'],
    mistakes: ['"뒤냐 앞이냐" 순서로 물으면 결과가 달라질 수 있습니다. 꼭 "앞이냐"를 먼저 말하세요.', '한 사람에게 여러 번 하면 일부러 반대로 부릅니다.'],
    patter: '"동전보다 사람이 더 예측하기 쉽습니다."',
  });

  {
    const pat = [[0, 0], [1, 0], [0, 1], [1, 1], [0.5, 0.5], [0.5, 1.5], [0, 2], [1, 2]];
    const objs = {};
    // 왼쪽: 아무렇게나 8개, 오른쪽: 주사위 모양 4 + 4
    const messy = [[-1.0, -0.4], [-0.7, -0.15], [-0.95, 0.15], [-0.55, 0.35], [-0.35, -0.35], [-0.8, 0.55], [-0.25, 0.1], [-0.5, -0.05]];
    messy.forEach(([x, z], i) => { objs[`m${i}`] = { k: 'coin', x, z, y: 0.012, s: 0.9 }; });
    const dice = [[0.25, -0.3], [0.55, -0.3], [0.25, 0.0], [0.55, 0.0], [0.85, -0.3], [1.15, -0.3], [0.85, 0.0], [1.15, 0.0]];
    dice.forEach(([x, z], i) => { objs[`d${i}`] = { k: 'coin', x, z, y: 0.012, s: 0.9, hide: true }; });
    objs.q = note('몇 개? (1초 만에!)', -0.6, -0.68, { w: 0.6, h: 0.2 });
    objs.a = note('네 개씩 두 묶음 → 8개', 0.7, 0.4, { w: 0.75, h: 0.2 });
    objs.why = note('사람은 4개까지는 세지 않고 한눈에 앎', 0, 0.75, { w: 1.2, h: 0.2 });
    coinT({
      id: 'subitizing',
      title: '한눈에 세어지는 동전, 안 세어지는 동전',
      en: 'Subitizing',
      cats: ['심리'],
      level: 1, mins: 5,
      need: '동전 8개',
      hook: '흩어진 동전 여덟 개를 1초만 보여 주면 관객은 개수를 못 맞힙니다. 그런데 같은 여덟 개를 주사위 눈처럼 놓으면 1초 만에 누구나 "8개!"라고 말합니다.',
      effect: '동전을 아무렇게나 흩어 놓고 1초 보여 준 뒤 가립니다. 관객은 "6개? 9개?"라며 헤맵니다. 이번엔 마술사가 같은 동전을 네 개씩 두 묶음(주사위 4처럼)으로 놓고 1초 보여 주면 모두 바로 "8개"라고 맞힙니다.',
      principle: '"한눈에 세기(서비타이징)"입니다. 사람의 뇌는 4개 정도까지는 하나씩 세지 않고 한눈에 개수를 압니다. 그보다 많으면 하나씩 세야 해서 1초로는 부족합니다. 그런데 4개씩 묶어 익숙한 모양(주사위 눈)으로 놓으면, 묶음 수만 세면 되어 순식간에 알 수 있습니다. 카드 무늬나 주사위가 그렇게 생긴 이유이기도 합니다.',
      objs,
      show: [
        { say: '1초만 보세요. 몇 개?', at: { q: on() } },
        { say: '이번엔 이렇게 놓으면…', at: { ...Object.fromEntries(messy.map((_, i) => [`m${i}`, { hide: true }])), ...Object.fromEntries(dice.map((_, i) => [`d${i}`, on()])) } },
        { say: '바로 8개라고 아시죠?', at: { a: on() }, hl: dice.map((_, i) => `d${i}`) },
      ],
      steps: [
        { t: '흩어 놓고 1초',
          text: '동전 여덟 개를 아무렇게나 흩어 1초만 보여 주고 가립니다. 대부분 정확히 맞히지 못합니다.',
          frames: [{ say: '흩어진 8개', at: { q: on() } }] },
        { t: '넷씩 묶어 놓습니다',
          text: '네 개씩 정사각형 두 묶음으로 놓아 1초만 보여 줍니다. 이번엔 누구나 바로 맞힙니다.',
          tip: '세 개씩 삼각형, 다섯 개는 주사위 5 모양처럼 다른 묶음으로도 해 보세요.',
          frames: [{ say: '묶음', at: { ...Object.fromEntries(messy.map((_, i) => [`m${i}`, { hide: true }])), ...Object.fromEntries(dice.map((_, i) => [`d${i}`, on()])), why: on() }, secret: ['why'] }] },
        { t: '이야기로 마무리',
          text: '뇌가 한눈에 셀 수 있는 수에는 한계가 있고, 모양으로 묶으면 그 한계를 넘을 수 있다는 이야기로 마무리합니다.',
          frames: [{ say: '8개', at: { why: { hide: true }, a: on() }, hl: dice.map((_, i) => `d${i}`) }] },
      ],
      marks: ['a'],
      mistakes: ['너무 오래 보여 주면 하나씩 세어 버립니다. 정말 1초만 보여 주세요.', '흩어 놓을 때 우연히 묶음처럼 놓이지 않게 하세요.'],
      patter: '"뇌는 넷까지만 한눈에 셉니다."',
    });
  }

  // ════════ 마음 읽기 ════════

  {
    const a = 7;
    const b = 8;
    const r = L0.fingerMult(a, b);
    const objs = {
      L: { k: 'note', txt: `왼손 ${a}`, x: -0.6, z: -0.55, w: 0.45, h: 0.2 },
      R: { k: 'note', txt: `오른손 ${b}`, x: 0.6, z: -0.55, w: 0.45, h: 0.2 },
      ...Object.fromEntries([0, 1, 2, 3, 4].map((i) => [`l${i}`, { k: 'pencil', x: -0.95 + i * 0.17, z: 0.0, y: 0.02, r: 90, s: 0.4, color: '#fff' }])),
      ...Object.fromEntries([0, 1, 2, 3, 4].map((i) => [`r${i}`, { k: 'pencil', x: 0.27 + i * 0.17, z: 0.0, y: 0.02, r: 90, s: 0.4 }])),
      up: note(`맞댄 손가락 ${a - 5} + ${b - 5} = ${r.up} → ${r.up}0`, -0.4, 0.45, { w: 0.95, h: 0.22 }),
      dn: note(`남은 손가락 ${10 - a} × ${10 - b} = ${r.down}`, 0.55, 0.45, { w: 0.75, h: 0.22 }),
      ans: note(`${a} × ${b} = ${r.value}`, 0, 0.75, { w: 0.6, h: 0.24, big: true }),
    };
    mindT({
      id: 'finger-multiply',
      title: '손가락으로 하는 6~10단 곱셈',
      en: 'Finger Multiplication',
      cats: ['수학 원리', '셀프워킹'],
      level: 1, mins: 10,
      need: '두 손',
      hook: '구구단 6단부터 9단이 헷갈려도, 두 손 손가락을 맞대기만 하면 답이 손에 나타납니다.',
      effect: `${a} × ${b}를 물으면 마술사는 왼손 엄지부터 6, 7, 8, 9, 10으로 번호를 매기고, 왼손 ${a}번 손가락과 오른손 ${b}번 손가락 끝을 맞댑니다. 맞댄 손가락과 그 아래 손가락 수, 위에 남은 손가락 수로 ${r.value}을 바로 말합니다.`,
      principle: `손가락 번호를 새끼부터(또는 엄지부터) 6~10으로 붙이면, 맞댄 손가락까지의 수는 (a − 5) + (b − 5)이고 위에 남은 손가락은 각각 (10 − a), (10 − b)개입니다. 계산하면 [(a − 5) + (b − 5)] × 10 + (10 − a)(10 − b) = a × b 가 됩니다. 옛날 유럽 농부들이 쓰던 방법이라고 전해집니다.`,
      objs,
      show: [
        { say: `${a} × ${b}? 손가락을 맞대면…`, at: { L: on(), R: on() } },
        { say: '아래쪽은 십의 자리, 위쪽은 곱해서 일의 자리.', at: { up: on(), dn: on() } },
        { say: `${r.value}!`, at: { ans: on() }, hl: ['ans'] },
      ],
      steps: [
        { t: '번호를 붙입니다',
          text: '양손 모두 새끼손가락을 6, 약지를 7, 중지를 8, 검지를 9, 엄지를 10으로 정합니다.',
          frames: [{ say: '6~10', at: {}, hl: ['l0', 'r0'] }] },
        { t: '맞대고 아래를 셉니다',
          text: `왼손 ${a}번과 오른손 ${b}번 손가락 끝을 맞댑니다. 맞댄 손가락과 그 아래(새끼 쪽) 손가락을 모두 세면 ${r.up}개 → ${r.up * 10}.`,
          tip: '맞댄 손가락도 아래쪽에 포함해서 셉니다.',
          frames: [{ say: '아래 = 십', at: { up: on() }, secret: ['up'] }] },
        { t: '위를 곱해 더합니다',
          text: `위에 남은 손가락은 왼손 ${10 - a}개, 오른손 ${10 - b}개 → ${10 - a} × ${10 - b} = ${r.down}. ${r.up * 10} + ${r.down} = ${r.value}.`,
          frames: [{ say: '위 = 곱', at: { dn: on(), ans: on() }, hl: ['ans'] }] },
      ],
      marks: ['ans'],
      mistakes: ['6 × 6처럼 위 손가락 곱이 10을 넘으면 받아올림이 생깁니다(20 + 16 = 36). 더하기만 정확히 하세요.', '번호를 엄지부터 붙이면 방법이 반대가 됩니다. 한 가지로만 연습하세요.'],
      patter: '"구구단은 손에 다 들어 있습니다."',
    });
  }

  {
    const D = L0.DURER;
    const objs = {};
    D.forEach((row, r) => row.forEach((v, c) => { objs[`q${r}${c}`] = { k: 'note', txt: String(v), x: -0.45 + c * 0.3, z: -0.45 + r * 0.28, w: 0.26, h: 0.24 }; }));
    objs.year = note('맨 아랫줄 가운데: 15 14 → 1514년', 0.85, 0.45, { w: 0.75, h: 0.3 });
    objs.sum = note('가로·세로·대각선·네 귀퉁이·가운데 넷… 모두 34', 0.85, -0.3, { w: 0.75, h: 0.42 });
    const corners = ['q00', 'q03', 'q30', 'q33'];
    const center = ['q11', 'q12', 'q21', 'q22'];
    mindT({
      id: 'durer-square',
      title: '어디를 더해도 34가 되는 뒤러의 마방진',
      en: "Dürer's Magic Square",
      cats: ['수학 원리'],
      level: 1, mins: 10,
      need: '4×4 숫자표(뒤러의 마방진)',
      hook: '500년 전 화가 뒤러의 그림 속 숫자표입니다. 관객이 가로든 세로든, 네 귀퉁이든, 가운데 네 칸이든 마음대로 네 칸을 골라 더하면 신기하게 34가 자주 나옵니다.',
      effect: '1부터 16까지 숫자가 든 4×4 표를 보여 줍니다. 가로줄, 세로줄, 대각선의 합이 모두 34입니다. 네 귀퉁이(16+13+4+1), 가운데 네 칸(10+11+6+7), 2×2 작은 사각형 네 개도 모두 34입니다. 맨 아랫줄 가운데에는 이 그림을 그린 해(1514)까지 숨어 있습니다.',
      principle: '"마방진"입니다. 1부터 16까지의 합은 136이고, 4줄로 나누면 한 줄이 34입니다. 뒤러의 표는 줄뿐 아니라 귀퉁이, 가운데, 작은 사각형 등 아주 많은 네 칸 묶음이 34가 되도록 특별히 짜여 있습니다. 마주 보는 자리(가운데를 지나 대칭)의 두 수를 더하면 늘 17이라서 생기는 성질입니다.',
      objs,
      show: [
        { say: '가로, 세로, 대각선… 모두 34입니다.', at: { sum: on() } },
        { say: '네 귀퉁이도 34!', at: {}, hl: corners },
        { say: '가운데 네 칸도 34, 그리고 1514년!', at: { year: on() }, hl: center },
      ],
      steps: [
        { t: '한 줄은 34',
          text: '1 + 2 + … + 16 = 136, 4줄이니 한 줄 34입니다.',
          frames: [{ say: '34', at: { sum: on() }, secret: ['sum'] }] },
        { t: '마주 보는 두 수는 17',
          text: '표의 가운데를 기준으로 대칭인 자리의 두 수를 더하면 늘 17입니다(16과 1, 3과 14 …). 그래서 대칭인 네 칸을 고르면 17 × 2 = 34가 됩니다.',
          tip: '관객에게 "34가 되는 네 칸 묶음"을 최대한 많이 찾게 하는 놀이로 해 보세요. 수십 가지가 있습니다.',
          frames: [{ say: '대칭 = 17', at: {}, hl: ['q00', 'q33', 'q03', 'q30'] }] },
        { t: '숨은 연도',
          text: '맨 아랫줄 가운데 두 칸 15, 14는 뒤러가 이 판화 "멜랑콜리아 I"을 만든 1514년입니다.',
          frames: [{ say: '1514', at: { year: on() }, hl: ['q31', 'q32'] }] },
      ],
      marks: ['q00'],
      mistakes: ['숫자를 잘못 옮겨 적으면 합이 깨집니다. 표를 정확히 쓰세요.', '모든 네 칸이 34인 것은 아닙니다. "많은" 묶음이라고 소개하세요.'],
      patter: '"500년 전 화가가 남긴 숫자 수수께끼입니다."',
    });
  }

  // ════════ 물건 ════════

  objT({
    id: 'newton-disk',
    title: '돌리면 하얗게 보이는 무지개 팽이',
    en: "Newton's Color Disk",
    cats: ['착시'],
    level: 1, mins: 15,
    need: '두꺼운 종이 원판, 색연필(빨주노초파남보), 연필(축)',
    hook: '일곱 빛깔 무지개를 칠한 팽이를 빠르게 돌리자, 색이 모두 사라지고 희뿌연 하얀 팽이가 됩니다.',
    effect: '원판을 일곱 조각으로 나눠 빨강부터 보라까지 칠하고 가운데에 연필을 꽂아 팽이를 만듭니다. 천천히 돌리면 색이 보이지만, 빠르게 돌리면 색이 섞여 하얗게(약간 회색빛으로) 보입니다.',
    principle: '"빛의 혼합과 잔상"입니다. 햇빛(흰빛)은 여러 색 빛이 합쳐진 것입니다. 팽이가 빠르게 돌면 눈에는 일곱 색이 아주 빠르게 번갈아 들어오고, 뇌가 이를 합쳐 흰색에 가깝게 느낍니다. 뉴턴이 흰빛이 여러 색으로 이루어졌음을 보여 줄 때 쓴 방법입니다. 물감은 섞으면 어두워지지만, 빛은 섞으면 밝아지는 것도 함께 이야기해 보세요.',
    objs: {
      disk: { k: 'note', txt: '빨 주 노 초 파 남 보', x: 0, z: 0, w: 0.8, h: 0.8, big: true },
      white: note('하얗게!', 0, 0, { w: 0.8, h: 0.8, big: true }),
      spin: note('빙글빙글', 0.85, -0.5, { w: 0.4, h: 0.2 }),
    },
    show: [
      { say: '무지개 팽이입니다.', at: {} },
      { say: '빠르게 돌리면…', at: { disk: { r: 360 }, spin: on() } },
      { say: '하얗게 변했습니다!', at: { disk: { hide: true }, white: on() }, hl: ['white'] },
    ],
    steps: [
      { t: '일곱 색을 칠합니다',
        text: '원판을 일곱 등분해 빨강, 주황, 노랑, 초록, 파랑, 남색, 보라를 칠합니다. 색을 진하게 칠할수록 좋습니다.',
        frames: [{ say: '칠하기', at: {}, hl: ['disk'] }] },
      { t: '빠르게 돌립니다',
        text: '가운데에 연필을 꽂아 팽이처럼 돌리거나, 실을 꿰어 당겨 돌립니다. 빠를수록 하얗게 보입니다.',
        tip: '완전히 하얗지 않고 회색빛이 도는 것은 물감이 빛을 일부 흡수하기 때문입니다. 정상입니다.',
        frames: [{ say: '돌리기', at: { disk: { r: 360 }, spin: on() } }] },
      { t: '색이 섞입니다',
        text: '천천히 멈추면 다시 무지개가 나타납니다.',
        frames: [{ say: '흰빛', at: { disk: { hide: true }, white: on() }, hl: ['white'] }] },
    ],
    marks: ['white'],
    mistakes: ['색 조각 크기가 다르면 특정 색이 강하게 남습니다.', '어두운 곳에서는 효과가 약합니다. 밝은 곳에서 하세요.'],
    patter: '"무지개를 섞으면 흰빛이 됩니다."',
  });

  objT({
    id: 'bottle-flip',
    title: '던져서 똑바로 세우는 물병',
    en: 'Water Bottle Flip',
    cats: ['셀프워킹'],
    level: 1, mins: 20,
    need: '작은 페트병(물 3분의 1)',
    hook: '물이 조금 든 병을 공중에 한 바퀴 휙 던지면, 탁 하고 바닥에 똑바로 섭니다. 빈 병이나 가득 찬 병으로는 거의 안 됩니다.',
    effect: '물을 3분의 1쯤 채운 병의 목을 잡고 아래에서 위로 한 바퀴 돌려 던지면, 병이 공중에서 돌다 바닥에 똑바로 착지합니다. 관객에게 빈 병과 가득 찬 병으로 해 보게 하면 잘 안 됩니다.',
    principle: '"출렁이는 물의 운동량"입니다. 던지는 순간 물이 병 바닥 쪽으로 쏠리며 병 전체로 퍼집니다. 그러면 병의 회전이 공중에서 급격히 느려져(무게가 바깥으로 퍼질수록 천천히 도는 피겨 선수의 원리), 바닥에 닿을 때 거의 똑바로 선 자세가 됩니다. 물이 바닥에 먼저 닿아 충격도 흡수합니다. 물의 양이 3분의 1일 때 가장 잘 됩니다.',
    objs: {
      b: { k: 'glass', x: -0.6, z: 0.3, s: 1.2, water: true },
      R: hand('R', -0.75, 0.0, 0.4, { closed: true, s: 0.8 }),
      third: note('물은 3분의 1', 0.75, -0.55, { w: 0.5, h: 0.2 }),
      land: note('탁!', 0.5, 0.65, { w: 0.25, h: 0.2 }),
    },
    show: [
      { say: '병 목을 잡고 휙!', at: { b: { x: -0.1, z: -0.2, y: 0.6, r: 180 } } },
      { say: '한 바퀴…', at: { b: { x: 0.3, z: 0.1, y: 0.3, r: 300 } } },
      { say: '탁! 똑바로 섰습니다!', at: { b: { x: 0.5, z: 0.35, y: 0, r: 360 }, land: on() }, hl: ['b'] },
    ],
    steps: [
      { t: '물은 3분의 1',
        text: '작은 페트병에 물을 3분의 1쯤 채웁니다. 너무 많거나 적으면 잘 안 됩니다.',
        frames: [{ say: '물 양', at: { third: on() }, secret: ['third'] }] },
      { t: '아래에서 위로 돌려 던집니다',
        text: '병 목을 잡고 팔을 아래에서 앞으로 휘두르며 손목을 튕겨, 병이 공중에서 딱 한 바퀴 돌게 놓습니다.',
        tip: '세게 던질 필요는 없습니다. 낮게, 부드럽게 한 바퀴만 돌리세요. 바닥이 단단한 곳이 좋습니다.',
        frames: [{ say: '휙', at: { third: { hide: true }, b: { x: -0.1, z: -0.2, y: 0.6, r: 180 } } }] },
      { t: '물이 회전을 늦춥니다',
        text: '물이 병 안에서 퍼지며 회전이 느려져 똑바로 착지합니다. 빈 병, 가득 찬 병과 비교해 보세요.',
        frames: [{ say: '착지', at: { b: { x: 0.5, z: 0.35, y: 0, r: 360 }, land: on() }, hl: ['b'] }] },
    ],
    marks: ['b'],
    mistakes: ['유리병은 깨집니다. 꼭 페트병으로 하세요.', '실내에서는 주변 물건에 맞지 않게 넓은 곳에서 하세요.'],
    patter: '"물이 병의 균형을 잡아 줍니다."',
  });
})();
