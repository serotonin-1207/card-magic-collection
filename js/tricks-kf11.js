// 키프레임으로 적은 마술 11차분: 새 원리 위주.
(function () {
  const L0 = globalThis.Logic;
  const { add, pick, pickHw } = globalThis.KF;
  const coinT = (t) => add({ deck: 'coin', ...t });
  const mindT = (t) => add({ deck: 'mind', ...t });
  const objT = (t) => add({ deck: 'object', ...t });
  const hwT = (t) => add({ deck: 'hwatu', ...t });
  const cardT = (t) => add(t);
  const hand = (side, x, z, y, o = {}) => ({ k: 'hand', side, x, z, y, ...o });
  const note = (txt, x, z, o = {}) => ({ k: 'note', txt, x, z, hide: true, ...o });
  const on = (o = {}) => ({ hide: false, ...o });

  // ════════ 마술사에게만 좋은 패가 가는 돌리기 ════════
  function dealTrick({ id, title, en, hw, want, filler, players, unit, prize, need }) {
    const deck = L0.stackForDealer(want, players, filler);
    const rounds = want.length;
    const objs = {};
    deck.forEach((cid, i) => { objs[`p${i}`] = { k: 'card', id: cid, x: 0, z: 0.6, y: 0.008 + (deck.length - 1 - i) * 0.012, face: false }; });
    const seatX = (p) => -1.05 + p * (2.1 / (players - 1));
    const dealt = (upto) => Object.fromEntries(deck.slice(0, upto).map((c, i) => {
      const p = i % players, r = Math.floor(i / players);
      return [`p${i}`, { x: seatX(p), z: -0.45 + r * 0.02, y: 0.008 + r * 0.016 }];
    }));
    const mine = deck.map((c, i) => i).filter((i) => i % players === players - 1).map((i) => `p${i}`);
    const fan = Object.fromEntries(mine.map((n, k) => [n, { x: -0.6 + k * 0.3, z: 0.3, y: 0.008 + k * 0.004, face: true }]));
    const t = {
      id, title, en,
      cats: ['셀프워킹'],
      level: 1, mins: 15,
      need,
      hook: `관객들과 ${unit}를 돌렸는데, 마술사에게만 ${prize}이 들어옵니다.`,
      effect: `${players - 1}명의 관객과 마술사가 둘러앉아 ${unit}를 한 장씩 ${rounds}바퀴 돌립니다. 각자 받은 ${unit}를 보면 관객들은 평범한 ${unit}뿐인데, 마술사는 ${prize}을 펼쳐 보입니다.`,
      principle: `덱을 미리 쌓아 둔 것입니다. 한 장씩 돌리면 ${players}번째 ${unit}마다 마술사(마지막 자리)에게 갑니다. 그래서 ${players}번째, ${players * 2}번째, ${players * 3}번째 … 자리에 원하는 ${unit}를 넣어 두면 모두 마술사 손에 들어옵니다. 사람 수가 정해져 있어야 합니다.`,
      objs,
      show: [
        { say: `${players}명이 ${unit}를 돌립니다.`, at: {} },
        ...Array.from({ length: rounds }, (_, r) => ({ say: `${r + 1}바퀴`, at: dealt((r + 1) * players), ms: 900 })),
        { say: `마술사의 ${unit}는… ${prize}입니다.`, at: fan, hl: mine },
      ],
      steps: [
        { t: `${players}번째마다 넣어 둡니다`,
          text: `원하는 ${unit} ${rounds}장을 덱 위에서 ${players}번째, ${players * 2}번째 … 자리에 둡니다. 그 사이에는 아무 ${unit}나 넣습니다. 이 덱을 맨 위에 올려 둡니다.`,
          frames: [{ say: `${players}장마다 하나`, at: Object.fromEntries(mine.map((n) => [n, { face: true }])), secret: mine }] },
        { t: '마술사는 마지막 자리',
          text: `왼쪽 사람부터 한 장씩 돌리고 마술사가 마지막에 받습니다. ${players}명이 아니면 순서가 어긋나니, 사람 수를 미리 정해 두세요.`,
          tip: '돌리기 전에 덱을 섞는 시늉을 하고 싶으면, 쌓아 둔 부분을 건드리지 않는 섞기(가짜 컷)를 쓰세요.',
          frames: [{ say: '한 장씩 돌리기', at: dealt(deck.length), secret: mine }] },
        { t: '펼쳐 보입니다',
          text: `관객들에게 먼저 패를 보게 한 뒤, 마술사가 ${prize}을 천천히 펼칩니다.`,
          frames: [{ say: prize, at: fan, hl: mine }] },
      ],
      marks: mine,
      labels3d: [{ id: mine[0], text: '마술사 몫' }],
      mistakes: ['한 번에 두 장을 돌리면 순서가 어긋납니다.', '"제가 먼저 받겠습니다"라고 하면 안 됩니다. 마술사는 늘 마지막입니다.'],
      patter: '"오늘은 운이 좋은 날인가 봅니다."',
    };
    return hw ? hwT(t) : cardT(t);
  }
  {
    const want = ['10S', 'JS', 'QS', 'KS', 'AS'];
    dealTrick({ id: 'royal-deal', title: '마술사에게만 오는 로열 플러시', en: 'Royal Flush Deal', want, filler: pick(15, want, 171), players: 4, unit: '카드', prize: '스페이드 로열 플러시', need: '일반 덱 (미리 쌓은 20장)' });
  }
  {
    const want = ['H1G', 'H3G', 'H8G', 'H11G', 'H12G'];
    dealTrick({ id: 'hw-gwang-deal', title: '마술사에게만 오는 오광', en: 'Five Gwang Deal', hw: true, want, filler: pickHw(10, want, 172), players: 3, unit: '패', prize: '오광', need: '화투 1벌 (미리 쌓은 15장)' });
  }

  // ════════ 글자 수 따라 걷기 ════════
  {
    const text = '옛날 어느 작은 마을에 마술을 좋아하는 아이가 살았습니다 아이는 날마다 동전과 카드를 들고 친구들 앞에서 연습했습니다 처음에는 자꾸 떨어뜨렸지만 포기하지 않았습니다 어느 날 마을 잔치에서 아이가 손을 펴자 빈손에서 꽃이 피어났습니다 사람들은 박수를 치며 크게 웃었고 그날부터 아이는 마을의 마술사가 되었습니다';
    const words = text.split(' ');
    const start = 2;
    const path = L0.wordWalk(words, start);
    const target = words[path.at(-1)];
    const lineOf = [0, 8, 16, 24, 32, words.length];
    const objs = {};
    for (let l = 0; l < 5; l++) objs[`t${l}`] = { k: 'note', txt: words.slice(lineOf[l], lineOf[l + 1]).join(' '), x: -0.25, z: -0.8 + l * 0.22, w: 1.95, h: 0.18 };
    path.forEach((i, k) => { objs[`w${k}`] = note(`${words[i]} (${words[i].length})`, -1.05 + (k % 5) * 0.5, 0.35 + Math.floor(k / 5) * 0.25, { w: 0.46, h: 0.2 }); });
    objs.env = { k: 'note', txt: '봉투', x: 1.2, z: -0.3, w: 0.42, h: 0.3 };
    objs.pred = note(target, 1.2, -0.3, { w: 0.42, h: 0.3, big: true });
    const shown = (n) => Object.fromEntries(path.slice(0, n).map((_, k) => [`w${k}`, on()]));
    const last = `w${path.length - 1}`;
    mindT({
      id: 'word-walk',
      title: '글자 수 따라 걷기',
      en: 'Word Walk (Kruskal Count)',
      cats: ['수학 원리', '셀프워킹'],
      level: 1, mins: 10,
      need: '짧은 이야기를 적은 종이, 봉투',
      hook: '관객이 첫 줄에서 아무 단어나 골라 글자 수만큼 건너뛰기를 되풀이했는데, 마지막에 멈춘 단어가 봉투 속 예언과 같습니다.',
      effect: `짧은 이야기를 보여 줍니다. 관객은 첫 줄의 여덟 단어 중 하나를 마음속으로 고르고, 그 단어의 글자 수만큼 앞으로 세어 다음 단어로 갑니다. 이것을 이야기 끝까지 되풀이해 더 갈 수 없는 단어에서 멈춥니다. 봉투를 열면 그 단어 "${target}"가 적혀 있습니다.`,
      principle: '"크루스칼 카운트"의 글자판입니다. 서로 다른 단어에서 출발해도 걸음이 한 번 같은 단어에 닿으면 그 뒤로는 똑같이 걸어갑니다. 이야기가 길수록 모든 길이 어느 지점에서 합쳐질 확률이 높아집니다. 마술사는 미리 첫 단어부터 걸어 보고 마지막 단어를 예언으로 적어 두며, 첫 줄 여덟 단어 어디서 출발해도 같은 단어에 닿는지 확인해 둡니다.',
      objs,
      show: [
        { say: '첫 줄에서 단어 하나를 마음속으로 고르세요.', at: {}, hl: ['t0'] },
        { say: '그 단어의 글자 수만큼 앞으로 가세요. 띄어쓰기마다 한 단어입니다.', at: shown(2) },
        { say: '닿은 단어의 글자 수만큼 또 갑니다.', at: shown(Math.ceil(path.length / 2)) },
        { say: '더 갈 수 없으면 멈추세요.', at: shown(path.length), hl: [last] },
        { say: `"${target}"? 봉투를 열어 보세요.`, at: { env: { hide: true }, pred: on() }, hl: [last, 'pred'] },
      ],
      steps: [
        { t: '이야기를 준비하고 미리 걸어 봅니다',
          text: '짧은 이야기를 적고, 첫 줄의 여덟 단어에서 각각 출발해 끝까지 걸어 봅니다. 모두 같은 단어에서 멈추면 그 단어를 예언으로 적습니다. 다르면 단어를 조금 바꿔 다시 해 봅니다.',
          tip: '이 앱에 나온 이야기는 첫 줄 여덟 단어 어디서 출발해도 모두 같은 단어에 닿도록 확인해 두었습니다.',
          frames: [{ say: '모든 길이 한 단어로', at: shown(path.length), secret: [last] }] },
        { t: '관객이 혼자 걷게 합니다',
          text: '관객이 속으로 세게 하고 마술사는 고개를 돌립니다. "습니다"도 한 단어, 띄어쓰기마다 한 단어라고 미리 알려 줍니다.',
          frames: [{ say: '혼자 세기', at: shown(Math.ceil(path.length / 2)) }] },
        { t: '예언을 엽니다',
          text: '"마지막 단어를 떠올리세요"라고 하고 봉투를 열게 합니다.',
          frames: [{ say: target, at: { ...shown(path.length), env: { hide: true }, pred: on() }, hl: [last, 'pred'] }] },
      ],
      marks: [last],
      mistakes: ['관객이 한 번 잘못 세면 다른 길로 빠질 수 있습니다. 천천히 세게 하세요.', '이야기를 바꾸면 반드시 다시 걸어 확인해야 합니다.'],
      patter: '"어떤 길로 와도 결국 같은 곳에 닿습니다. 이야기 속 아이처럼요."',
    });
  }

  // ════════ 기호 표 ════════
  {
    const others = [10, 13, 16, 20, 24, 29, 33, 40, 47, 50, 58, 61, 67, 75, 88];
    const sym = ['♣', '◆', '♥', '☆', '♠', '●', '▲', '■'];
    const nums = [...[9, 18, 27, 36, 45, 54, 63, 72, 81], ...others].sort((a, b) => a - b);
    const objs = {};
    nums.forEach((n, i) => { objs[`s${n}`] = { k: 'note', txt: `${n} ${n % 9 === 0 ? '★' : sym[(n * 7) % sym.length]}`, x: -1.1 + (i % 6) * 0.38, z: -0.65 + Math.floor(i / 6) * 0.26, w: 0.34, h: 0.2 }; });
    const n = 73, r = L0.minusDigits(n);
    objs.calc = note(`${n} − (7 + 3) = ${r}`, -0.2, 0.55, { w: 1.2, h: 0.22 });
    objs.pred = note('★', 1.15, 0.0, { w: 0.4, h: 0.4, big: true });
    const stars = nums.filter((v) => v % 9 === 0).map((v) => `s${v}`);
    mindT({
      id: 'symbol-chart',
      title: '기호 표 마음 읽기',
      en: 'Symbol Chart',
      cats: ['수학 원리', '셀프워킹'],
      level: 1, mins: 5,
      need: '숫자와 기호를 적은 표',
      hook: '관객이 고른 수로 계산한 결과를 표에서 찾아 그 기호를 떠올리면, 마술사가 바로 그 기호를 말합니다.',
      effect: '두 자리 수 하나를 생각하고, 그 수에서 두 숫자의 합을 빼게 합니다(예: 73 − 10 = 63). 결과를 표에서 찾아 옆에 있는 기호를 마음속으로 그리게 합니다. 마술사가 "별이군요"라고 말합니다.',
      principle: '두 자리 수에서 자릿수의 합을 빼면 언제나 9의 배수(9, 18, 27 … 81)가 됩니다. 표에는 9의 배수 옆에만 모두 같은 기호(★)를 적고, 나머지 수에는 여러 기호를 섞어 둡니다. 관객은 수가 많아 규칙을 알아채지 못합니다.',
      objs,
      show: [
        { say: '두 자리 수를 생각하고, 두 숫자의 합을 빼세요.', at: { calc: on() } },
        { say: '그 결과를 표에서 찾아 기호를 떠올리세요.', at: {}, hl: [`s${r}`] },
        { say: '별이군요.', at: { pred: on() }, hl: ['pred'] },
      ],
      steps: [
        { t: '언제나 9의 배수',
          text: '두 자리 수 10a + b에서 a + b를 빼면 9a. 그래서 결과는 9, 18, 27 … 81 중 하나입니다.',
          frames: [{ say: '결과는 9의 배수', at: { calc: on() }, secret: stars }] },
        { t: '9의 배수에는 같은 기호',
          text: '표의 9의 배수 옆에는 모두 같은 기호를 적고, 다른 수에는 기호를 뒤섞어 적습니다. 표에 수를 많이 넣을수록 들키지 않습니다.',
          tip: '같은 사람에게 다시 할 때는 9의 배수 기호를 바꾼 새 표를 쓰세요.',
          frames: [{ say: '★ = 9의 배수', at: {}, hl: stars, secret: stars }] },
        { t: '기호를 맞힙니다',
          text: '관객이 표를 보며 떠올릴 시간을 준 뒤, 기호를 말합니다. 표를 치워 두고 말하면 더 신기합니다.',
          frames: [{ say: '★', at: { pred: on() }, hl: ['pred'] }] },
      ],
      marks: stars,
      mistakes: ['한 자리 수를 고르면 결과가 0이 됩니다. "두 자리 수"를 꼭 말하세요.', '표를 오래 보여 주면 별이 많은 것을 알아챕니다.'],
      patter: '"숫자는 바꿀 수 있어도 마음속 그림은 숨길 수 없습니다."',
    });
  }

  // ════════ 동전 ════════

  coinT({
    id: 'thumb-palm',
    title: '엄지 사이에 숨기는 동전',
    en: 'Thumb Palm Vanish',
    cats: ['손기술'],
    level: 2, mins: 40,
    need: '동전 1개',
    hook: '오른손 손끝의 동전을 왼손에 쥐여 주었는데, 왼손을 펴면 없습니다.',
    effect: '오른손 검지와 가운뎃손가락 끝에 동전을 올려 보여 주고 왼손에 넣는 시늉을 합니다. 왼손을 펴면 비어 있습니다.',
    principle: '"엄지 사이에 숨기기"(썸 팜)입니다. 오른손을 왼손 쪽으로 가져가면서 손가락을 안으로 구부려, 손가락 끝의 동전을 엄지 밑동과 검지 사이의 살에 끼웁니다. 손가락을 다시 펴도 동전은 엄지 사이에 남고, 손바닥 쪽에서만 보입니다.',
    objs: {
      L: hand('L', -0.45, 0.15, 0.3, { palm: 'up' }),
      R: hand('R', 0.45, 0.1, 0.35, { palm: 'down' }),
      coin: { k: 'coin', x: 0.45, z: -0.2, y: 0.4 },
    },
    show: [
      { say: '손가락 끝의 동전입니다.', at: {} },
      { say: '왼손에 넣습니다.', at: { R: { x: -0.15 }, coin: { x: -0.05, z: 0.05, hide: true }, L: { closed: true } } },
      { say: '왼손을 펴면… 없습니다.', at: { R: { x: 0.45 }, coin: { x: 0.35, z: 0.05 }, L: { closed: false } }, hl: ['L'] },
    ],
    steps: [
      { t: '손가락 끝에 올립니다',
        text: '오른손 손바닥을 아래로 하고 검지와 가운뎃손가락을 펴서 그 끝 안쪽에 동전을 올려 보여 줍니다.',
        frames: [{ say: '손가락 끝의 동전', at: {}, secret: ['coin'] }] },
      { t: '구부려 엄지 사이에 끼웁니다',
        text: '왼손으로 가는 동안 두 손가락을 안으로 구부려 동전을 엄지 밑동에 대고, 엄지를 살짝 눌러 엄지와 검지 사이에 끼웁니다. 손가락은 바로 다시 펴서 왼손에 넣는 시늉을 합니다.',
        tip: '구부렸다 펴는 동작이 왼손으로 가는 움직임에 묻혀야 합니다. 거울 앞에서 손등 쪽만 보이도록 연습하세요.',
        frames: [{ say: '엄지 사이에 끼움', at: { R: { x: -0.15 }, coin: { x: -0.05, z: 0.05 }, L: { closed: true } }, secret: ['coin'] }] },
      { t: '왼손을 폅니다',
        text: '오른손은 자연스럽게 내리고 왼손을 천천히 폅니다. 동전은 오른손 엄지 사이에 있습니다.',
        frames: [{ say: '엄지 사이에 남음', at: { R: { x: 0.45 }, coin: { x: 0.35, z: 0.05 }, L: { closed: false } }, secret: ['coin'], hl: ['L'] }] },
    ],
    marks: ['coin'],
    mistakes: ['손바닥이 관객 쪽으로 향하면 동전이 보입니다.', '엄지에 힘을 너무 주면 손 모양이 어색해집니다.'],
    patter: '"동전은 손가락 사이로 증발했습니다."',
  });

  {
    const row = [-0.6, -0.2, 0.2, 0.6].map((x) => [x, -0.3]);
    const col = [[-0.6, 0.1], [-0.6, 0.5]];
    const start = [...row, ...col];
    const objs = Object.fromEntries(start.map(([x, z], i) => [`c${i}`, { k: 'coin', x, z }]));
    const after = start.map((p, i) => (i === 3 ? [-0.6, -0.3] : p));
    const horiz = (x, z) => Math.abs(z + 0.3) < 1e-9;
    const vert = (x, z) => Math.abs(x + 0.6) < 1e-9;
    const counts = [L0.lineCount(after, horiz), L0.lineCount(after, vert)];
    coinT({
      id: 'coin-cross-puzzle',
      title: '하나만 옮겨 양쪽 모두 넷',
      en: 'Six Coin L Puzzle',
      cats: ['수학 원리'],
      level: 1, mins: 3,
      need: '동전 6개',
      hook: '가로 4개, 세로 3개인 동전 ㄱ자에서 동전 하나만 옮겨 가로도 넷, 세로도 넷으로 만듭니다.',
      effect: '동전 6개를 ㄱ자 모양(가로 4개, 모서리부터 세로 3개)으로 놓고 "하나만 옮겨서 가로도 세로도 4개가 되게 해 보세요"라고 합니다. 관객이 고민하는 동안 마술사는 끝의 동전 하나를 모서리 동전 위에 올립니다.',
      principle: '"한 줄에 있는 동전 수"를 셀 때 겹쳐 놓은 동전도 셉니다. 모서리 동전은 가로줄과 세로줄 모두에 속하므로, 그 위에 하나를 올리면 두 줄 모두 하나씩 늘어납니다. 사람들은 평면에서만 생각하기 때문에 "쌓기"를 떠올리지 못합니다.',
      objs,
      show: [
        { say: '가로 4개, 세로 3개입니다.', at: {}, label: [[0.0, -0.6, '가로 4'], [-1.0, 0.3, '세로 3']] },
        { say: '하나만 옮겨 둘 다 4개로 만들 수 있을까요?', at: {} },
        { say: '오른쪽 끝을 모서리 위에 올리면…', at: { c3: { x: -0.6, z: -0.3, y: 0.05 } }, hl: ['c3'] },
        { say: `가로도 ${counts[0]}, 세로도 ${counts[1]}!`, at: {}, hl: ['c3', 'c0'], label: [[0.0, -0.6, `가로 ${counts[0]}`], [-1.0, 0.3, `세로 ${counts[1]}`]] },
      ],
      steps: [
        { t: '모서리는 두 줄에 모두 속합니다',
          text: '모서리 동전은 가로줄에도, 세로줄에도 세어집니다.',
          frames: [{ say: '모서리', at: {}, secret: ['c0'], label: [[-0.6, -0.6, '두 줄에 모두']] }] },
        { t: '끝 동전을 모서리 위에 올립니다',
          text: '가로줄 오른쪽 끝 동전을 모서리 동전 위에 겹쳐 올립니다. 가로는 4개(모서리 2 + 2), 세로도 4개(모서리 2 + 2)가 됩니다.',
          tip: '관객이 "그건 반칙"이라고 하면 "옮기지 말라고 하지 않았고, 겹치지 말라고도 안 했죠"라고 웃으며 답하세요.',
          frames: [{ say: '겹치기', at: { c3: { x: -0.6, z: -0.3, y: 0.05 } }, hl: ['c3'] }] },
        { t: '세어 보입니다',
          text: '가로줄과 세로줄을 손가락으로 짚으며 하나씩 세어 보입니다.',
          frames: [{ say: '모두 4', at: { c3: { x: -0.6, z: -0.3, y: 0.05 } }, hl: ['c3', 'c0'], label: [[0.0, -0.6, '가로 4'], [-1.0, 0.3, '세로 4']] }] },
      ],
      marks: ['c3'],
      mistakes: ['문제를 낼 때 "겹치면 안 된다"고 말하지 않도록 주의하세요.'],
      patter: '"생각을 한 층 위로 올려 보세요."',
    });
  }

  {
    const turns = L0.rollingTurns(1, 1);
    const R = 0.42;
    const at = (deg) => { const a = (deg * Math.PI) / 180; return { b: { x: R * Math.sin(a), z: -R * Math.cos(a), r: deg * turns } }; };
    coinT({
      id: 'coin-rotation',
      title: '한 바퀴 굴렸는데 두 바퀴',
      en: 'Coin Rotation Paradox',
      cats: ['수학 원리', '착시'],
      level: 1, mins: 3,
      need: '같은 동전 2개',
      hook: '같은 동전 둘레를 한 바퀴 굴린 동전이 두 바퀴 돌아 있습니다.',
      effect: '동전 하나를 테이블에 고정하고, 다른 동전을 그 둘레로 미끄러지지 않게 굴려 제자리로 돌아오게 합니다. 굴린 동전은 몇 바퀴 돌았을까요? 대부분 "한 바퀴"라고 답하지만, 그림의 방향을 보면 두 바퀴를 돌았습니다.',
      principle: `동전 회전의 역설입니다. 굴리는 동전은 둘레를 따라 굴러가며 한 바퀴, 그리고 둘레를 한 바퀴 "도는" 것 때문에 또 한 바퀴 더 돕니다. 반지름이 R인 동전 둘레를 반지름 r인 동전이 굴러 한 바퀴 돌면 (R + r) ÷ r 바퀴, 같은 동전이면 ${turns}바퀴입니다.`,
      objs: {
        a: { k: 'coin', x: 0, z: 0, s: 1.6, gold: true },
        b: { k: 'coin', x: 0, z: -R, s: 1.6 },
      },
      views: ['top', 'diag', 'side'],
      show: [
        { say: '같은 동전 두 개. 위 동전의 그림은 위를 보고 있습니다.', at: {} },
        { say: '오른쪽으로 굴립니다.', at: at(90) },
        { say: '반 바퀴 굴렸을 뿐인데 그림은 벌써 한 바퀴.', at: at(180) },
        { say: '계속…', at: at(270) },
        { say: `제자리. 그림은 ${turns}바퀴를 돌았습니다.`, at: at(360), hl: ['b'] },
      ],
      steps: [
        { t: '미끄러지지 않게 굴립니다',
          text: '아래 동전을 손가락으로 꾹 누르고, 위 동전을 맞닿은 채로 미끄러지지 않게 둘레를 따라 굴립니다.',
          frames: [{ say: '맞닿은 채 굴리기', at: at(90), secret: ['a'] }] },
        { t: '반 바퀴에서 멈춰 봅니다',
          text: '아래쪽(반 바퀴)에 왔을 때 멈추면 그림이 이미 똑바로 서 있습니다. 한 바퀴를 다 돈 것입니다.',
          tip: '그림이 뚜렷한 동전(500원의 학)을 쓰면 방향이 잘 보입니다.',
          frames: [{ say: '반 바퀴 = 한 바퀴 회전', at: at(180), hl: ['b'] }] },
        { t: '두 바퀴인 이유',
          text: '굴러간 길이만큼 한 바퀴, 그리고 가운데 동전 둘레를 한 바퀴 "공전"하는 만큼 또 한 바퀴. 지구가 1년 동안 해를 기준으로는 약 365번, 먼 별을 기준으로는 약 366번 도는 것도 같은 원리입니다.',
          frames: [{ say: `${turns}바퀴`, at: at(360), hl: ['b'] }] },
      ],
      marks: ['b'],
      mistakes: ['미끄러지면 바퀴 수가 줄어듭니다. 천천히 굴리세요.'],
      patter: '"동전도 한 바퀴를 돌려면 두 바퀴가 필요합니다."',
    });
  }

  coinT({
    id: 'blow-coin',
    title: '입김으로 컵에 넣는 동전',
    en: 'Blow Coin Into Glass',
    cats: ['수학 원리'],
    level: 1, mins: 10,
    need: '가벼운 동전(10원), 유리컵',
    hook: '손대지 않고 입김만 불었는데, 테이블 위 동전이 날아올라 컵 속으로 들어갑니다.',
    effect: '테이블 가장자리 가까이에 동전을 놓고, 몇 뼘 앞에 컵을 둡니다. 동전 바로 위를 세게 "훅" 불면 동전이 튀어 올라 컵으로 날아 들어갑니다.',
    principle: '베르누이의 원리입니다. 빠르게 움직이는 공기는 압력이 낮아집니다. 동전 위를 세게 불면 동전 위쪽 압력이 낮아지고, 아래쪽 공기가 동전을 들어 올립니다. 떠오른 동전은 바람에 실려 앞으로 날아갑니다.',
    objs: {
      coin: { k: 'coin', x: -0.6, z: 0.15 },
      glass: { k: 'glass', x: 0.45, z: 0.15 },
      blow: note('훅!', -1.15, 0.1, { w: 0.34, h: 0.2, big: true }),
    },
    show: [
      { say: '동전과 컵입니다. 손대지 않고 넣어 보겠습니다.', at: {} },
      { say: '훅!', at: { blow: on(), coin: { x: -0.1, y: 0.45 } } },
      { say: '들어갔습니다.', at: { blow: { hide: true }, coin: { x: 0.45, y: 0.04 } }, hl: ['coin'] },
    ],
    steps: [
      { t: '동전과 컵 자리',
        text: '가벼운 동전(10원이 좋습니다)을 테이블에 놓고, 동전에서 15~20cm 앞에 컵을 둡니다. 처음에는 컵 대신 넓은 접시로 연습하세요.',
        frames: [{ say: '가까운 거리부터', at: {}, secret: ['coin'] }] },
      { t: '동전 바로 위를 세게',
        text: '턱을 테이블 높이에 가깝게 대고 동전 앞쪽 가장자리 바로 위를 짧고 세게 붑니다. 동전에 직접 바람을 대는 것이 아니라 위를 스치듯 붑니다.',
        tip: '"후~"가 아니라 "훅!"처럼 짧고 강하게 부세요.',
        frames: [{ say: '위를 스치는 바람', at: { blow: on(), coin: { x: -0.1, y: 0.45 } }, secret: ['blow'] }] },
      { t: '컵으로 들어갑니다',
        text: '떠오른 동전이 바람을 타고 날아가 컵에 떨어집니다. 거리를 조금씩 늘려 가며 연습하세요.',
        frames: [{ say: '베르누이', at: { coin: { x: 0.45, y: 0.04 } }, hl: ['coin'] }] },
    ],
    marks: ['coin'],
    mistakes: ['무거운 동전(500원)은 잘 뜨지 않습니다.', '침이 튀지 않게 조심하세요.'],
    patter: '"제 입김에는 날개가 달려 있습니다."',
  });

  // ════════ 착시·과학 ════════

  objT({
    id: 'finger-sausage',
    title: '손가락 사이에 뜨는 소시지',
    en: 'Floating Finger Illusion',
    cats: ['착시', '셀프워킹'],
    level: 1, mins: 2,
    need: '없음 (두 손)',
    hook: '두 검지 사이에 작은 "손가락 소시지"가 둥둥 떠 있습니다.',
    effect: '관객에게 두 검지 끝을 눈앞 20cm에서 1cm쯤 떨어지게 마주 보게 하고, 손가락이 아니라 멀리 있는 벽을 보라고 합니다. 두 손가락 사이에 양 끝이 손톱인 작은 손가락 토막이 떠 보입니다. 손가락을 벌리면 토막이 작아집니다.',
    principle: '두 눈의 시차입니다. 먼 곳에 초점을 맞추면 가까운 손가락은 두 눈에 서로 다른 자리에 보여 겹쳐 보입니다(복시). 왼쪽 눈의 오른손가락 끝과 오른쪽 눈의 왼손가락 끝이 가운데에서 겹쳐 "떠 있는 토막"이 됩니다.',
    objs: {
      L: hand('L', -0.4, 0.25, 0.2, { palm: 'front', r: -90, s: 0.8 }),
      R: hand('R', 0.4, 0.25, 0.2, { palm: 'front', r: 90, s: 0.8 }),
      saus: { k: 'rope', x: 0, z: 0.25, y: 0.22, len: 0.2, hide: true },
      wall: note('멀리 있는 벽을 보세요', 0, -0.7, { w: 1.2, h: 0.24 }),
    },
    show: [
      { say: '두 검지 끝을 눈앞에서 살짝 떨어뜨려 마주 보게 하세요.', at: {} },
      { say: '손가락 말고 멀리 있는 벽을 보세요.', at: { wall: on() } },
      { say: '손가락 사이에 소시지가 떠 있습니다!', at: { saus: on() }, hl: ['saus'] },
      { say: '손가락을 벌리면 작아집니다.', at: { L: { x: -0.5 }, R: { x: 0.5 }, saus: { len: 0.1 } } },
    ],
    steps: [
      { t: '손가락은 가깝게, 눈은 멀리',
        text: '두 검지 끝을 눈에서 20cm쯤 앞에 1cm 간격으로 둡니다. 손가락이 아니라 그 너머의 벽에 눈의 초점을 맞춥니다.',
        frames: [{ say: '초점은 먼 곳', at: { wall: on() }, secret: ['wall'] }] },
      { t: '두 눈이 본 그림이 겹칩니다',
        text: '먼 곳을 볼 때 가까운 물건은 두 개로 겹쳐 보입니다. 두 손가락 끝의 겹친 그림이 가운데에 토막처럼 보입니다.',
        tip: '한쪽 눈을 감으면 소시지가 바로 사라집니다. 원리를 보여 주기 좋습니다.',
        frames: [{ say: '겹쳐 보이는 끝', at: { saus: on() }, hl: ['saus'], secret: ['L', 'R'] }] },
      { t: '손가락을 움직여 봅니다',
        text: '손가락을 벌리면 토막이 작아지고 가까이 하면 길어집니다. 아이들과 함께하기 좋습니다.',
        frames: [{ say: '벌리면 작아짐', at: { L: { x: -0.5 }, R: { x: 0.5 }, saus: { len: 0.1 } } }] },
    ],
    marks: ['saus'],
    mistakes: ['손가락을 보면 소시지가 사라집니다. 꼭 먼 곳을 보게 하세요.'],
    patter: '"배고플 때 보면 더 크게 보입니다."',
  });

  objT({
    id: 'hand-hole',
    title: '손바닥에 뚫린 구멍',
    en: 'Hole in the Hand',
    cats: ['착시', '셀프워킹'],
    level: 1, mins: 2,
    need: '종이 한 장',
    hook: '종이를 말아 들여다보면 손바닥 한가운데에 구멍이 뚫려 보입니다.',
    effect: '종이를 말아 관을 만들고 오른쪽 눈에 댑니다. 왼손 손바닥을 관 옆에 붙여 두 눈을 모두 뜬 채 멀리 보면, 손바닥 한가운데에 구멍이 뚫려 그 너머가 보입니다.',
    principle: '두 눈이 본 그림을 뇌가 하나로 합칩니다. 오른쪽 눈은 관 속의 먼 풍경을, 왼쪽 눈은 손바닥을 보는데, 뇌는 두 그림을 겹쳐서 손바닥 가운데에 관 속 풍경이 있는 것처럼 보여 줍니다.',
    objs: {
      tube: { k: 'rope', x: 0.25, z: 0.0, y: 0.3, len: 0.7, r: 90 },
      L: hand('L', -0.2, 0.1, 0.35, { palm: 'front' }),
      tubeLbl: { k: 'note', txt: '종이 관', x: 0.65, z: -0.4, w: 0.42, h: 0.22 },
      hole: { k: 'coin', x: -0.2, z: 0.1, y: 0.38, s: 0.9, hide: true },
      eye: note('두 눈을 모두 뜨고 멀리 보기', 0, 0.65, { w: 1.3, h: 0.22 }),
    },
    show: [
      { say: '종이를 말아 오른쪽 눈에 댑니다.', at: {} },
      { say: '왼손 손바닥을 관 옆에 붙이고 두 눈으로 멀리 보세요.', at: { L: { x: 0.0 }, hole: { x: 0.0 }, eye: on() } },
      { say: '손바닥에 구멍이 뚫렸습니다!', at: { hole: on() }, hl: ['hole'] },
    ],
    steps: [
      { t: '관을 만듭니다',
        text: 'A4 종이를 길게 말아 지름 2~3cm의 관을 만들고 오른쪽 눈에 댑니다.',
        frames: [{ say: '관은 오른쪽 눈', at: {}, secret: ['tube'] }] },
      { t: '손바닥을 관 옆에',
        text: '왼손 손바닥을 관의 가운데쯤, 관에 붙여 얼굴 쪽으로 향하게 둡니다. 두 눈을 다 뜨고 관 너머 먼 곳을 봅니다.',
        tip: '손바닥을 관의 앞뒤로 움직여 구멍이 가장 또렷한 자리를 찾게 하세요.',
        frames: [{ say: '두 눈으로 먼 곳', at: { L: { x: 0.0 }, hole: { x: 0.0 }, eye: on() }, secret: ['eye'] }] },
      { t: '뇌가 그림을 합칩니다',
        text: '오른쪽 눈의 "관 속 풍경"과 왼쪽 눈의 "손바닥"이 겹쳐 손바닥에 구멍이 난 것처럼 보입니다. 한쪽 눈을 감으면 바로 사라집니다.',
        frames: [{ say: '두 그림의 합성', at: { L: { x: 0.0 }, hole: on({ x: 0.0 }), eye: on() }, hl: ['hole'] }] },
    ],
    marks: ['hole'],
    mistakes: ['한쪽 눈을 감으면 보이지 않습니다. 반드시 두 눈을 뜨게 하세요.', '관이 너무 굵으면 효과가 약합니다.'],
    patter: '"아프지 않은 구멍입니다."',
  });

  objT({
    id: 'arrow-flip',
    title: '물을 부으면 뒤집히는 화살표',
    en: 'Arrow Reversal',
    cats: ['착시', '수학 원리'],
    level: 1, mins: 3,
    need: '투명한 유리컵, 물, 화살표를 그린 종이',
    hook: '컵 뒤의 화살표가 물을 붓는 순간 반대 방향을 가리킵니다.',
    effect: '오른쪽을 가리키는 화살표 종이를 세워 두고, 그 앞에 빈 유리컵을 놓습니다. 컵을 통해 봐도 화살표는 오른쪽입니다. 컵에 물을 부으면 화살표가 왼쪽을 가리킵니다.',
    principle: '물이 찬 둥근 컵은 볼록렌즈 역할을 합니다. 렌즈의 초점보다 멀리 있는 물체는 좌우가 뒤집혀 보입니다. 컵은 가로로만 둥글기 때문에 좌우만 바뀌고 위아래는 그대로입니다.',
    objs: {
      paper: { k: 'note', txt: '→', x: 0, z: -0.45, y: 0.2, w: 0.6, h: 0.3, big: true },
      glass: { k: 'glass', x: 0, z: 0.05 },
      seen: note('←', 0, 0.05, { y: 0.34, w: 0.3, h: 0.22, big: true }),
    },
    show: [
      { say: '화살표는 오른쪽입니다. 빈 컵 너머로도 오른쪽.', at: {} },
      { say: '물을 부으면…', at: { glass: { water: true } } },
      { say: '컵 속 화살표가 왼쪽을 가리킵니다!', at: { seen: on() }, hl: ['seen'] },
    ],
    steps: [
      { t: '화살표와 컵의 거리',
        text: '화살표를 컵 뒤 10~20cm에 세웁니다. 너무 가까우면 뒤집히지 않고 크게만 보입니다.',
        tip: '컵 뒤 거리를 천천히 늘리면, 어느 순간 화살표가 휙 뒤집힙니다. 그 거리를 미리 찾아 두세요.',
        frames: [{ say: '초점보다 멀리', at: {}, secret: ['paper'] }] },
      { t: '물을 붓습니다',
        text: '물을 화살표 높이까지 붓습니다. 물이 찬 컵이 볼록렌즈가 되어 그 뒤의 그림을 좌우로 뒤집어 보여 줍니다.',
        frames: [{ say: '물 = 볼록렌즈', at: { glass: { water: true } }, secret: ['glass'] }] },
      { t: '확인합니다',
        text: '컵 위로 넘겨다보면 화살표는 그대로 오른쪽입니다. 컵을 통해서 볼 때만 뒤집혀 보입니다.',
        frames: [{ say: '좌우만 뒤집힘', at: { glass: { water: true }, seen: on() }, hl: ['seen'] }] },
    ],
    marks: ['seen'],
    mistakes: ['네모난 컵은 렌즈가 되지 않습니다. 둥근 컵을 쓰세요.', '화살표가 위아래를 가리키면 뒤집히지 않습니다.'],
    patter: '"물은 고집이 세서 늘 반대로 말합니다."',
  });
})();
