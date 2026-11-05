// 키프레임으로 적은 마술 30차분: 새 원리 위주.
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

  // ════════ 콜드 덱: 섞인 덱을 정리된 덱으로 바꿔치기 ════════
  function coldDeck({ id, title, en, hw, mixed, stacked, unit, result }) {
    const n = mixed.length;
    const dy = 0.016;
    const objs = {};
    mixed.forEach((c, i) => { objs[`m${i}`] = { k: 'card', id: c, x: -0.3, z: 0.05, y: 0.008 + (n - 1 - i) * dy, face: false }; });
    stacked.forEach((c, i) => { objs[`s${i}`] = { k: 'card', id: c, x: -0.3, z: 0.75, y: 0.008 + (stacked.length - 1 - i) * dy, face: false, hide: true }; });
    objs.lap = note('무릎 위에 정리된 덱', -0.3, 0.75, { w: 0.65, h: 0.2 });
    objs.ask = note('"제 손을 보세요" (관객 시선을 위로)', 0.75, -0.55, { w: 0.95, h: 0.2 });
    const swap = {
      ...Object.fromEntries(mixed.map((_, i) => [`m${i}`, { z: 0.75, hide: true }])),
      ...Object.fromEntries(stacked.map((_, i) => [`s${i}`, { z: 0.05, hide: false }])),
    };
    const deal = Object.fromEntries(stacked.map((_, i) => [`s${i}`, { x: -0.6 + i * 0.3, z: -0.25, y: 0.008, face: true }]));
    const t = {
      id, title, en,
      cats: ['손기술'],
      level: 2, mins: 40,
      need: `${unit} 두 벌(뒷면이 같은 것), 하나는 미리 원하는 순서로 정리`,
      hook: `관객이 직접 마구 섞은 ${unit}를 받아 그대로 나눴을 뿐인데, ${result}가 나옵니다.`,
      effect: `관객이 ${unit}를 마음껏 섞어 마술사에게 돌려줍니다. 마술사는 ${unit}를 테이블 가장자리로 가져와 가지런히 한 뒤, 위에서부터 한 장씩 나눕니다. 뒤집어 보면 ${result}입니다.`,
      principle: `"콜드 덱(덱 바꿔치기)"입니다. 미리 원하는 순서로 정리한 두 번째 덱을 무릎 위(테이블 아래)나 주머니에 숨겨 둡니다. 관객이 섞은 덱을 받아 테이블 가장자리로 가져오는 순간 말이나 손짓으로 시선을 끌고, 섞인 덱을 무릎에 떨어뜨리며 정리된 덱을 들어 올립니다. 뒷면이 같아 관객은 바뀐 것을 알 수 없습니다.`,
      objs,
      show: [
        { say: `마음껏 섞으셨죠? 그대로 받겠습니다.`, at: {} },
        { say: '가지런히 하고…', at: swap },
        { say: `한 장씩 나누면… ${result}!`, at: deal, hl: Object.keys(deal) },
      ],
      steps: [
        { t: '정리된 덱을 숨겨 둡니다',
          text: `원하는 순서로 정리한 ${unit}를 무릎 위(냅킨 아래)나 테이블 가장자리 아래에 숨겨 둡니다. 두 덱은 뒷면 무늬가 같아야 합니다.`,
          frames: [{ say: '무릎 위', at: { lap: on(), ...Object.fromEntries(stacked.map((_, i) => [`s${i}`, { hide: false }])) }, secret: ['lap', ...stacked.map((_, i) => `s${i}`)] }] },
        { t: '시선을 끌고 바꿉니다',
          text: '관객이 섞은 덱을 받아 테이블 가장자리로 가져오며 "제 손을 잘 보세요"라고 다른 손을 들어 올립니다. 그 순간 덱을 무릎으로 떨어뜨리고 정리된 덱을 들어 올립니다.',
          tip: '바꾸는 동작은 1초도 걸리지 않아야 합니다. 앉은 자리에서 테이블 가장자리가 가슴 높이일 때 가장 자연스럽습니다.',
          frames: [{ say: '바꿔치기', at: { lap: { hide: true }, ask: on(), ...swap }, secret: ['ask'] }] },
        { t: '평범하게 나눕니다',
          text: `이제부터는 아무 기술 없이 위에서부터 나누기만 하면 ${result}가 나옵니다.`,
          frames: [{ say: '나누기', at: { ask: { hide: true }, ...deal }, hl: Object.keys(deal) }] },
      ],
      marks: stacked.map((_, i) => `s${i}`),
      mistakes: ['무릎에 떨어뜨린 덱이 바닥으로 떨어지면 끝입니다. 냅킨을 깔고 무릎을 모으세요.', '돈을 거는 놀이에서 쓰면 사기입니다. 마술로만 하세요.'],
      patter: '"섞은 건 당신, 운은 제 편이었네요."',
    };
    return hw ? hwT(t) : cardT(t);
  }
  coldDeck({ id: 'cold-deck', title: '관객이 섞은 덱에서 로열 스트레이트 플러시', en: 'Cold Deck Switch', mixed: ['7C', '2D', 'KS', '5H', '9S', '3C'], stacked: ['10S', 'JS', 'QS', 'KS~2', 'AS'], unit: '카드', result: '스페이드 로열 스트레이트 플러시' });
  coldDeck({ id: 'hw-cold-deck', title: '관객이 섞은 화투에서 오광', en: 'Hwatu Cold Deck', hw: true, mixed: ['H2P', 'H4P', 'H6P', 'H7P', 'H9P', 'H10P'], stacked: ['H1G', 'H3G', 'H8G', 'H11G', 'H12G'], unit: '패', result: '오광' });

  // ════════ 테이블을 뚫고 떨어지는 카드 ════════
  function throughTable({ id, title, en, hw, sel, ids, unit }) {
    const n = ids.length;
    const dy = 0.016;
    const D = { x: -0.3, z: 0.0 };
    const objs = {};
    ids.forEach((c, i) => { objs[`d${i}`] = { k: 'card', id: c, ...D, y: 0.008 + (n - 1 - i) * dy, face: false }; });
    objs.s = { k: 'card', id: sel, ...D, y: 0.008 + n * dy, face: false };
    objs.R = hand('R', 0.6, 0.15, 0.3, { palm: 'down', s: 0.85 });
    objs.L = hand('L', -0.9, 0.85, 0.05, { palm: 'up', s: 0.85, hide: true });
    objs.under = { k: 'note', txt: '테이블 아래', x: -0.3, z: 0.85, w: 0.6, h: 0.18 };
    objs.palm = note(`맨 위 ${unit}를 손바닥에 숨김`, 0.75, -0.55, { w: 0.85, h: 0.2 });
    const t = {
      id, title, en,
      cats: ['손기술'],
      level: 2, mins: 40,
      need: `${unit} 한 벌, 테이블`,
      hook: `관객의 ${unit}가 든 덱을 테이블 위에 놓고 손바닥으로 탁 내리치자, 그 ${unit}만 테이블을 뚫고 아래에 댄 마술사 손으로 떨어집니다.`,
      effect: `관객의 ${unit}를 덱 한가운데에 넣고 덱을 테이블 위에 놓습니다. 마술사는 한 손을 테이블 아래에 대고, 다른 손으로 덱을 탁 내리칩니다. 테이블 아래에서 손을 꺼내면 관객의 ${unit}가 들려 있습니다.`,
      principle: `관객의 ${unit}를 덱 맨 위로 컨트롤한 뒤 손바닥에 숨깁니다(탑 팜). 그 손을 "테이블 아래에 대겠다"며 테이블 밑으로 넣는 순간, 이미 ${unit}가 테이블 아래로 간 것입니다. 남은 손으로 덱을 내리치고, 테이블 아래 손에서 ${unit}를 꺼내 보입니다. 내리치는 소리와 동작이 "뚫고 지나갔다"는 느낌을 만듭니다.`,
      objs,
      show: [
        { say: `당신의 ${unit}가 든 덱입니다.`, at: {} },
        { say: '한 손은 테이블 아래에 대고…', at: { L: on(), s: { hide: true } } },
        { say: '탁!', at: { R: { x: D.x + 0.1, z: D.z + 0.15, y: 0.2 } }, label: [[D.x, -0.4, '탁!']] },
        { say: `테이블을 뚫고 떨어졌습니다!`, at: { R: { x: 0.6, z: 0.15, y: 0.3 }, L: { x: 0.2, z: 0.45, y: 0.3 }, s: { hide: false, x: 0.2, z: 0.35, y: 0.35, face: true } }, hl: ['s'] },
      ],
      steps: [
        { t: '맨 위로 컨트롤해 숨깁니다',
          text: `관객의 ${unit}를 덱 맨 위로 컨트롤하고, 덱을 가지런히 하며 오른손 손바닥에 숨깁니다(탑 팜).`,
          frames: [{ say: '팜', at: { palm: on(), s: { x: 0.6, z: 0.05, y: 0.3 } }, secret: ['s', 'palm'] }] },
        { t: '그 손을 먼저 테이블 아래로',
          text: `"한 손은 테이블 아래에서 받겠습니다"라며 ${unit}를 숨긴 손을 테이블 아래로 넣습니다. 덱은 다른 손으로 테이블 위에 놓습니다.`,
          tip: '손을 바꾸는 것이 자연스러워야 합니다. 덱은 처음부터 왼손으로 테이블에 놓고, 오른손이 아래로 가는 순서로 연습하세요.',
          frames: [{ say: '아래로', at: { palm: { hide: true }, s: { x: -0.3, z: 0.75, y: 0.03 }, under: on() }, secret: ['s'] }] },
        { t: '내리치고 꺼냅니다',
          text: `위의 손으로 덱을 탁 내리치는 순간 아래 손으로 테이블 밑면을 손가락으로 톡 쳐 소리를 맞춥니다. 그리고 천천히 손을 꺼내 ${unit}를 보여 줍니다.`,
          frames: [{ say: '탁', at: { R: { x: D.x + 0.1, z: D.z + 0.15, y: 0.2 } } }, { say: '꺼냄', at: { R: { x: 0.6, z: 0.15, y: 0.3 }, s: { x: 0.2, z: 0.35, y: 0.35, face: true } }, hl: ['s'] }] },
      ],
      marks: ['s'],
      labels3d: [{ id: 's', text: '먼저 아래로' }],
      mistakes: ['덱을 내리치기 전에 아래 손을 꺼내면 끝입니다.', '관객이 테이블 아래를 볼 수 있는 자리에 앉아 있으면 안 됩니다.'],
      patter: `"테이블도 ${unit} 한 장쯤은 통과시켜 줍니다."`,
    };
    return hw ? hwT(t) : cardT(t);
  }
  throughTable({ id: 'card-through-table', title: '테이블을 뚫고 떨어지는 카드', en: 'Card Through Table', sel: '8C', ids: ['3H', '6S', '10D', 'JC', '2S'], unit: '카드' });
  throughTable({ id: 'hw-through-table', title: '테이블을 뚫고 떨어지는 화투', en: 'Hwatu Through Table', hw: true, sel: 'H8G', ids: ['H2P', 'H5P', 'H7P', 'H9P', 'H10P'], unit: '패' });

  // ════════ 동전 ════════

  coinT({
    id: 'okito-box',
    title: '뚜껑 덮은 상자에서 빠져나간 동전',
    en: 'Okito Coin Box',
    cats: ['손기술'],
    level: 2, mins: 30,
    need: '"오키토 박스"(뚜껑과 몸통이 서로 겹쳐 끼워지는 작은 동전 상자, 마술용품점), 동전 1개',
    hook: '동전을 넣고 뚜껑까지 덮은 작은 상자를 주먹 위에 올려놓았는데, 주먹을 펴면 동전이 상자를 빠져나와 손안에 있습니다. 상자는 비어 있습니다.',
    effect: '작은 상자에 동전을 넣고 뚜껑을 덮습니다. 상자를 왼손 주먹 위에 올려놓고 오른손으로 상자를 톡 칩니다. 왼손을 펴면 동전이 손바닥에 있고, 상자를 열면 비어 있습니다.',
    principle: '"오키토 박스"는 뚜껑이 몸통 바깥에도, 몸통 바닥에도 똑같이 끼워지는 상자입니다. 상자를 손에 쥐고 주먹 위에 올리는 동작에서 상자를 몰래 뒤집으면, 동전이 담긴 쪽이 아래(주먹 쪽)를 향하게 됩니다. 몸통만 살짝 들면 동전이 주먹 안으로 떨어지고, 뚜껑은 반대쪽 바닥에 그대로 붙어 있어 상자는 닫힌 것처럼 보입니다.',
    objs: {
      box: { k: 'cup', x: 0, z: -0.1, y: 0.3, down: false, s: 0.8 },
      c: { k: 'coin', x: 0, z: -0.1, y: 0.32 },
      L: hand('L', 0, 0.15, 0.25, { closed: true, s: 0.9 }),
      R: hand('R', 0.7, -0.35, 0.35, { palm: 'down', s: 0.85 }),
      flip: note('올려놓으며 상자를 몰래 뒤집음', 0, -0.62, { w: 1.0, h: 0.2 }),
    },
    show: [
      { say: '동전을 넣고 뚜껑을 덮었습니다.', at: { c: { hide: true } } },
      { say: '주먹 위에 올려놓고 톡!', at: { R: { x: 0.15, z: -0.2, y: 0.4 } } },
      { say: '동전이 상자를 빠져나와 손안에!', at: { R: { x: 0.7, z: -0.35, y: 0.35 }, L: { closed: false, palm: 'up' }, c: on({ x: 0, z: 0.15, y: 0.3 }), box: { x: 0.5, z: 0.35, y: 0.02 } }, hl: ['c'] },
    ],
    steps: [
      { t: '상자의 비밀',
        text: '오키토 박스는 뚜껑이 몸통 위에도, 몸통 바닥 쪽에도 똑같이 꼭 맞게 끼워집니다. 뒤집어도 겉모양이 같아 보입니다.',
        frames: [{ say: '뒤집어도 같음', at: { flip: on() }, secret: ['flip'] }] },
      { t: '올려놓으며 뒤집습니다',
        text: '오른손 손가락으로 상자를 쥐어 주먹 위에 올려놓는 동안, 손가락 안에서 상자를 반 바퀴 뒤집습니다. 이제 동전이 든 쪽이 주먹을 향합니다.',
        tip: '뒤집는 동작은 상자를 손가락 끝으로 굴리듯 합니다. 거울 앞에서 손등 쪽에서만 보이도록 연습하세요.',
        frames: [{ say: '뒤집기', at: { flip: { hide: true }, c: { y: 0.27 } }, secret: ['c'] }] },
      { t: '몸통만 들어 떨어뜨립니다',
        text: '상자를 톡 치는 척하며 몸통을 살짝 들면 동전이 주먹 안으로 떨어집니다. 주먹을 펴 동전을 보여 주고, 상자를 열어 비었음을 보여 줍니다.',
        frames: [{ say: '빠져나옴', at: { L: { closed: false, palm: 'up' }, c: { x: 0, z: 0.15, y: 0.3 }, box: { x: 0.5, z: 0.35, y: 0.02 } }, hl: ['c'] }] },
    ],
    marks: ['c'],
    mistakes: ['상자를 뒤집는 것이 보이면 끝입니다. 상자는 늘 손가락으로 감싸 쥐세요.', '동전이 상자 안에서 덜그럭거리면 들킵니다. 상자에 꼭 맞는 동전을 쓰세요.'],
    patter: '"상자도 동전을 가둘 수 없습니다."',
  });

  {
    const n = 880;
    const r = L0.fewestCoins(n);
    const objs = {
      ask: { k: 'note', txt: `거스름돈 ${n}원`, x: 0, z: -0.6, w: 0.6, h: 0.24, big: true },
      ...Object.fromEntries([...Array(r.coins[500]).keys()].map((i) => [`a${i}`, { k: 'coin', x: -0.8 + i * 0.3, z: -0.1, gold: true, s: 1.2, hide: true }])),
      ...Object.fromEntries([...Array(r.coins[100]).keys()].map((i) => [`b${i}`, { k: 'coin', x: -0.8 + i * 0.27, z: 0.2, hide: true }])),
      ...Object.fromEntries([...Array(r.coins[50]).keys()].map((i) => [`c${i}`, { k: 'coin', x: -0.8 + i * 0.27, z: 0.45, s: 0.9, hide: true }])),
      ...Object.fromEntries([...Array(r.coins[10]).keys()].map((i) => [`d${i}`, { k: 'coin', x: 0.15 + i * 0.22, z: 0.45, s: 0.75, hide: true }])),
      cnt: note(`동전 ${r.count}개`, 0.85, -0.1, { w: 0.45, h: 0.24, big: true }),
      rule: note('큰 동전부터 넣을 수 있는 만큼', 0.75, 0.75, { w: 0.9, h: 0.2 }),
    };
    const allCoins = Object.fromEntries(Object.keys(objs).filter((k) => /^[abcd]\d$/.test(k)).map((k) => [k, on()]));
    coinT({
      id: 'fewest-coins',
      title: '거스름돈 동전 개수 바로 말하기',
      en: 'Fewest Coins',
      cats: ['수학 원리'],
      level: 1, mins: 5,
      need: '동전 한 줌 (관객용)',
      hook: '관객이 10원부터 990원 사이 금액을 부르면, 마술사는 그 돈을 가장 적은 동전으로 거슬러 줄 때 동전이 몇 개인지 곧바로 말합니다.',
      effect: `관객이 "${n}원"이라고 부르면 마술사가 "${r.count}개"라고 말합니다. 관객이 동전으로 직접 만들어 보면 그보다 적게는 만들 수 없습니다.`,
      principle: '한국 동전(500·100·50·10원)은 "큰 동전부터 넣을 수 있는 만큼 넣는" 방법이 늘 가장 적은 개수가 됩니다. 그래서 백의 자리를 5로 나눈 몫(500원)과 나머지(100원), 십의 자리를 5로 나눈 몫(50원)과 나머지(10원)를 더하면 됩니다. 880원이면 백의 자리 8 → 500원 1개 + 100원 3개, 십의 자리 8 → 50원 1개 + 10원 3개, 모두 8개입니다.',
      objs,
      show: [
        { say: `${n}원을 가장 적은 동전으로?`, at: {} },
        { say: `${r.count}개입니다.`, at: { cnt: on() } },
        { say: '직접 만들어 보면…', at: allCoins, hl: Object.keys(allCoins) },
      ],
      steps: [
        { t: '자리마다 5로 나눕니다',
          text: '백의 자리 숫자를 5로 나누면 몫이 500원 개수, 나머지가 100원 개수입니다. 십의 자리도 같은 방법으로 50원과 10원 개수가 나옵니다.',
          frames: [{ say: '자리별로', at: { rule: on() }, secret: ['rule'] }] },
        { t: '더해서 말합니다',
          text: `${n}원: 500원 ${r.coins[500]}, 100원 ${r.coins[100]}, 50원 ${r.coins[50]}, 10원 ${r.coins[10]}. 모두 ${r.count}개.`,
          tip: '자리 숫자가 d이면 그 자리에서 필요한 동전 수는 (d ÷ 5의 몫) + (d ÷ 5의 나머지)입니다. 0~9를 외워 두면 순식간입니다: 0,1,2,3,4,1,2,3,4,5.',
          frames: [{ say: `${r.count}개`, at: { rule: { hide: true }, cnt: on() } }] },
        { t: '직접 세어 보게 합니다',
          text: '관객이 동전으로 만들어 보게 하고, 더 적게 만들 수 있는지 도전하게 합니다.',
          frames: [{ say: '확인', at: allCoins, hl: Object.keys(allCoins) }] },
      ],
      marks: ['cnt'],
      mistakes: ['1원·5원 동전은 요즘 쓰지 않으니 10원 단위로만 받으세요.', '외국 동전(예: 25센트가 있는 동전 체계)에서는 이 방법이 맞지 않을 수 있습니다.'],
      patter: '"주머니가 가벼워지는 계산법입니다."',
    });
  }

  // ════════ 마음 읽기 ════════

  {
    const n = 12;
    const objs = {};
    const pos = (i) => { const a = (i / n) * Math.PI * 2; return { x: Math.cos(a) * 0.6, z: Math.sin(a) * 0.5 + 0.05 }; };
    for (let i = 0; i < n; i++) objs[`p${i}`] = { k: 'note', txt: String(i + 1), ...pos(i), w: 0.18, h: 0.16 };
    objs.ans = note(`${L0.handshakes(n)}번`, 0, 0.05, { w: 0.45, h: 0.26, big: true });
    objs.f = note(`${n} × ${n - 1} ÷ 2`, 0, -0.62, { w: 0.6, h: 0.2 });
    mindT({
      id: 'handshakes',
      title: '모두 한 번씩 악수하면 몇 번?',
      en: 'Handshake Problem',
      cats: ['수학 원리'],
      level: 1, mins: 5,
      need: '모임 인원 (없어도 됨)',
      hook: '열두 명이 모두 서로 한 번씩 악수를 하면 몇 번일까요? 관객이 손가락을 꼽는 사이 마술사는 "66번"이라고 답합니다. 30명이든 100명이든 바로 말합니다.',
      effect: `모임 인원을 묻고(예: ${n}명), 모두가 서로 딱 한 번씩 악수하면 모두 몇 번인지 바로 말합니다. 관객이 직접 세 보거나 계산기로 확인하면 맞습니다.`,
      principle: '한 사람은 자기를 뺀 나머지 모두(n − 1명)와 악수합니다. n명이 모두 그렇게 하면 n × (n − 1)번인데, 악수 한 번에 두 사람이 함께하므로 두 번씩 센 셈이라 2로 나눕니다. 12명이면 12 × 11 ÷ 2 = 66번, 100명이면 4950번입니다.',
      objs,
      show: [
        { say: `${n}명이 모두 서로 한 번씩 악수하면?`, at: {} },
        { say: '…', at: { f: on() } },
        { say: `${L0.handshakes(n)}번입니다!`, at: { ans: on() }, hl: ['ans'] },
      ],
      steps: [
        { t: '한 사람의 악수',
          text: '한 사람은 나머지 n − 1명과 악수합니다.',
          frames: [{ say: 'n − 1', at: {}, hl: ['p0'] }] },
        { t: '두 번 센 것을 반으로',
          text: `n명 모두 그렇게 세면 n × (n − 1)인데 악수 한 번을 두 사람이 함께 하므로 2로 나눕니다. ${n} × ${n - 1} ÷ 2 = ${L0.handshakes(n)}.`,
          tip: '짝수 쪽을 먼저 반으로 나누면 암산이 쉽습니다(12 ÷ 2 = 6, 6 × 11 = 66).',
          frames: [{ say: '공식', at: { f: on() }, secret: ['f'] }] },
        { t: '바로 말합니다',
          text: '이 공식은 "건배 횟수", "리그전 경기 수"에도 똑같이 쓸 수 있다고 덧붙이면 좋습니다.',
          frames: [{ say: '답', at: { ans: on() }, hl: ['ans'] }] },
      ],
      marks: ['ans'],
      mistakes: ['2로 나누는 것을 잊으면 두 배가 됩니다.', '"자기 자신과는 악수하지 않는다"는 것을 분명히 하세요.'],
      patter: '"악수는 둘이 하니까 반으로 나눕니다."',
    });
  }

  mindT({
    id: 'rps-psychology',
    title: '가위바위보를 자주 이기는 심리',
    en: 'Rock-Paper-Scissors Psychology',
    cats: ['심리'],
    level: 1, mins: 10,
    need: '없음',
    hook: '마술사가 관객과 가위바위보를 열 판 하는데, 우연보다 훨씬 자주 이깁니다. 관객의 손이 무엇을 낼지 "마음을 읽는" 것처럼 보입니다.',
    effect: '관객과 가위바위보를 여러 판 합니다. 마술사는 매번 무엇을 낼지 고민하는 척하지만, 관객의 습관을 이용해 반 이상을 이깁니다.',
    principle: '사람은 가위바위보에서 무작위로 내지 못하고 습관이 있습니다. 연구에 따르면 ① 처음에는 바위를 많이 내고(특히 남성), ② 이긴 사람은 같은 것을 다시 내는 경향이, ③ 진 사람은 "자기를 이긴 것"으로 바꾸는 경향이 있습니다. 또 같은 것을 세 번 연속 내는 일은 드뭅니다. 마술사는 이 습관을 거꾸로 이용합니다. 늘 이기는 것은 아니지만 우연(3분의 1)보다 확실히 자주 이깁니다.',
    objs: {
      me: { k: 'note', txt: '마술사', x: -0.6, z: -0.5, w: 0.45, h: 0.2 },
      you: { k: 'note', txt: '관객', x: 0.6, z: -0.5, w: 0.4, h: 0.2 },
      r1: note('1판: 관객 ✊ → 마술사 ✋ 승', 0, -0.15, { w: 1.05, h: 0.22 }),
      r2: note('2판: 진 관객은 ✋로 바꿈 → 마술사 ✌ 승', 0, 0.15, { w: 1.2, h: 0.22 }),
      rule: note('처음엔 ✋, 상대가 지면 "상대를 이겼던 것"을 이기는 것을', 0, 0.55, { w: 1.5, h: 0.22 }),
    },
    show: [
      { say: '가위바위보! 첫 판은…', at: { r1: on() } },
      { say: '둘째 판은…', at: { r2: on() } },
      { say: '마음이 보입니다.', at: {}, hl: ['r1', 'r2'] },
    ],
    steps: [
      { t: '첫 판은 보',
        text: '처음에는 바위를 내는 사람이 많으므로 보를 냅니다.',
        frames: [{ say: '보', at: { r1: on() }, secret: ['r1'] }] },
      { t: '진 사람은 바꿉니다',
        text: '진 사람은 자기를 이긴 손(방금 마술사가 낸 것)으로 바꾸는 경향이 있습니다. 그러니 그것을 이기는 손을 냅니다. 보에 진 사람은 다음에 보를 내기 쉬우니 가위를 냅니다.',
        tip: '이긴 사람은 같은 손을 다시 내는 경향이 있으니, 관객이 이겼다면 관객이 방금 낸 것을 이기는 손을 내세요.',
        frames: [{ say: '습관 이용', at: { rule: on(), r2: on() }, secret: ['rule'] }] },
      { t: '여러 판 하며 기록합니다',
        text: '열 판쯤 하며 승패를 기록하면 마술사가 우연보다 자주 이긴 것이 보입니다. 마지막에 이 심리를 알려 주면 관객도 다음부터 이 방법을 쓸 수 있습니다.',
        frames: [{ say: '기록', at: { rule: { hide: true } }, hl: ['r1', 'r2'] }] },
    ],
    marks: ['rule'],
    mistakes: ['이 방법은 확률을 조금 높일 뿐 늘 이기지는 못합니다. "100% 이긴다"고 장담하지 마세요.', '상대가 이 원리를 알면 거꾸로 당할 수 있습니다.'],
    patter: '"손이 마음보다 먼저 말합니다."',
  });

  // ════════ 물건 ════════

  objT({
    id: 'ice-melt-race',
    title: '차가운 쪽에서 더 빨리 녹는 얼음',
    en: 'Ice Melting Race',
    cats: ['셀프워킹'],
    level: 1, mins: 10,
    need: '금속판(냄비 뚜껑, 프라이팬 바닥)과 플라스틱 도마, 같은 크기의 얼음 2개',
    hook: '손으로 만지면 금속판은 차갑고 플라스틱판은 따뜻하게 느껴집니다. 그런데 얼음을 올리면 "차가운" 금속판 위의 얼음이 훨씬 빨리 녹습니다.',
    effect: '관객에게 두 판을 만져 보게 하면 금속이 더 차갑다고 합니다. 각 판에 얼음을 하나씩 올리고 어느 쪽이 먼저 녹을지 물으면 대부분 플라스틱이라고 합니다. 1~2분 뒤 보면 금속판 위 얼음이 물웅덩이가 되어 있습니다.',
    principle: '"열의 전도"입니다. 두 판은 사실 방의 온도로 똑같습니다. 금속은 열을 아주 잘 전해서, 손을 대면 손의 열을 빠르게 빼앗아 차갑게 느껴지고, 얼음에는 방의 열을 빠르게 넘겨줘 빨리 녹입니다. 플라스틱은 열을 잘 전하지 못해 따뜻하게 느껴지고 얼음도 천천히 녹습니다.',
    objs: {
      metal: { k: 'note', txt: '금속판', x: -0.5, z: 0.05, w: 0.75, h: 0.6 },
      plastic: { k: 'note', txt: '플라스틱판', x: 0.5, z: 0.05, w: 0.75, h: 0.6 },
      i1: { k: 'note', txt: '얼음', x: -0.5, z: 0.05, y: 0.02, w: 0.26, h: 0.26 },
      i2: { k: 'note', txt: '얼음', x: 0.5, z: 0.05, y: 0.02, w: 0.26, h: 0.26 },
      w1: note('물웅덩이', -0.5, 0.45, { w: 0.4, h: 0.2 }),
      feel: note('만지면: 금속 "차갑다", 플라스틱 "따뜻하다"', 0, -0.62, { w: 1.3, h: 0.2 }),
      why: note('실제 온도는 같음 · 금속이 열을 빨리 전함', 0, 0.75, { w: 1.3, h: 0.2 }),
    },
    show: [
      { say: '어느 쪽이 더 차갑나요?', at: { feel: on() } },
      { say: '얼음을 올리면 어느 쪽이 먼저 녹을까요?', at: {} },
      { say: '"차가운" 금속 쪽이 먼저 녹았습니다!', at: { i1: { hide: true }, w1: on({ z: 0.05 }) }, hl: ['w1', 'i2'] },
    ],
    steps: [
      { t: '만져 보게 합니다',
        text: '두 판을 손바닥으로 만져 보게 하면 금속이 차갑게 느껴집니다. 두 판은 같은 방에 오래 둬서 온도가 같아야 합니다.',
        frames: [{ say: '느낌', at: { feel: on() } }] },
      { t: '얼음을 동시에 올립니다',
        text: '같은 크기의 얼음을 동시에 올리고 관객에게 예측하게 합니다.',
        tip: '금속판이 두꺼울수록 차이가 큽니다. 알루미늄 프라이팬 바닥이 아주 잘 됩니다.',
        frames: [{ say: '열의 전도', at: { feel: { hide: true }, why: on() }, secret: ['why'] }] },
      { t: '결과를 보여 줍니다',
        text: '1~2분이면 금속 위 얼음이 눈에 띄게 녹습니다. "차갑게 느끼는 것"과 "실제 온도"가 다르다는 것을 이야기합니다.',
        frames: [{ say: '금속 승', at: { why: { hide: true }, i1: { hide: true }, w1: on({ z: 0.05 }) }, hl: ['w1', 'i2'] }] },
    ],
    marks: ['w1'],
    mistakes: ['금속판을 막 냉장고에서 꺼내면 결과가 반대가 됩니다. 꼭 방 온도로 두세요.', '얼음 크기가 다르면 비교가 안 됩니다.'],
    patter: '"차갑게 느껴지는 쪽이 사실은 더 뜨거운 손입니다."',
  });

  objT({
    id: 'density-tower',
    title: '세 겹으로 나뉘어 뜨는 액체 탑',
    en: 'Density Tower',
    cats: ['셀프워킹'],
    level: 1, mins: 10,
    need: '투명한 컵, 꿀(또는 시럽), 물(식용 색소), 식용유, 작은 물건(포도알, 플라스틱 조각, 방울토마토)',
    hook: '컵에 꿀, 물, 기름을 차례로 부었더니 섞이지 않고 세 층으로 나뉩니다. 작은 물건을 떨어뜨리면 물건마다 다른 층에서 멈춰 둥둥 뜹니다.',
    effect: '투명한 컵에 꿀, 색깔 물, 식용유를 천천히 차례로 붓습니다. 세 액체가 섞이지 않고 층을 이룹니다. 포도알, 플라스틱 조각, 코르크를 떨어뜨리면 각각 다른 층의 경계에 멈춥니다.',
    principle: '"밀도"입니다. 같은 부피일 때 꿀이 가장 무겁고, 물이 그다음, 기름이 가장 가볍습니다. 무거운 액체는 아래로, 가벼운 액체는 위로 가서 층이 됩니다. 물체도 자기보다 무거운 액체 위에는 뜨고 가벼운 액체 속으로는 가라앉아, 자기 밀도와 같은 높이에서 멈춥니다.',
    objs: {
      g: { k: 'glass', x: 0, z: 0.05, s: 2.0 },
      honey: note('꿀', -0.65, 0.4, { w: 0.3, h: 0.2 }),
      water: note('물', -0.65, 0.1, { w: 0.3, h: 0.2 }),
      oil: note('기름', -0.65, -0.2, { w: 0.35, h: 0.2 }),
      grape: { k: 'ball', x: 0.05, z: -0.3, y: 0.6, s: 0.9, color: '#6b2d5c', hide: true },
      cork: { k: 'ball', x: -0.08, z: -0.3, y: 0.6, s: 0.8, color: '#c8a46a', hide: true },
      dens: note('무거운 것 아래 · 가벼운 것 위', 0.75, -0.6, { w: 0.9, h: 0.2 }),
    },
    show: [
      { say: '꿀, 물, 기름을 차례로 부으면…', at: { honey: on(), water: on(), oil: on(), g: { water: true } } },
      { say: '세 층으로 나뉩니다. 물건을 떨어뜨리면…', at: { grape: on(), cork: on() } },
      { say: '각자 다른 층에 멈춥니다!', at: { grape: { z: 0.25, y: 0.15 }, cork: { z: -0.1, y: 0.35 } }, hl: ['grape', 'cork'] },
    ],
    steps: [
      { t: '무거운 것부터 붓습니다',
        text: '꿀을 먼저 붓고, 물은 숟가락 등을 타고 천천히 흘려 넣고, 마지막에 기름을 천천히 붓습니다. 빨리 부으면 섞입니다.',
        tip: '물에 식용 색소를 넣으면 층이 훨씬 잘 보입니다. 주방 세제나 우유를 층으로 더 넣어도 됩니다.',
        frames: [{ say: '층 쌓기', at: { honey: on(), water: on(), oil: on(), g: { water: true } } }] },
      { t: '밀도의 순서',
        text: '같은 부피에서 무거운 순서대로 아래에 깔립니다. 꿀 > 물 > 기름.',
        frames: [{ say: '밀도', at: { dens: on() }, secret: ['dens'] }] },
      { t: '물건을 띄웁니다',
        text: '포도알은 물보다 무거워 꿀 위에, 코르크는 기름보다 가벼워 맨 위에 뜹니다. 관객에게 어디서 멈출지 예측하게 하면 재미있습니다.',
        frames: [{ say: '멈춤', at: { dens: { hide: true }, grape: on({ z: 0.25, y: 0.15 }), cork: on({ z: -0.1, y: 0.35 }) }, hl: ['grape', 'cork'] }] },
    ],
    marks: ['g'],
    mistakes: ['흔들거나 저으면 꿀과 물이 섞입니다.', '먹을 수 있는 재료지만 다 쓴 뒤에는 마시지 말고 버리세요.'],
    patter: '"액체들도 자리를 압니다."',
  });
})();
