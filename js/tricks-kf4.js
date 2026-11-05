// 키프레임으로 적은 마술 4차분.
(function () {
  const L0 = globalThis.Logic;
  const { add, cards, pick, pickHw, names, nameKo } = globalThis.KF;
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
    lines.forEach(([txt], i) => { objs[`n${i}`] = note(txt, -0.15, -0.72 + i * 0.3, { w: 1.3, h: 0.26 }); });
    if (env) {
      objs.env = { k: 'note', txt: '예언', x: 1.1, z: -0.72, w: 0.42, h: 0.28 };
      objs.pred = note(env, 1.1, -0.72, { w: 0.5, h: 0.28 });
    }
    const last = `n${lines.length - 1}`;
    const show = [
      { say: startSay, at: {} },
      ...lines.map(([, say], i) => ({ say, at: { [`n${i}`]: on() } })),
      env ? { say: final, at: { env: { hide: true }, pred: on() }, hl: ['pred', last] } : { say: final, at: {}, hl: [last] },
    ];
    return { objs, show, marks: env ? ['pred'] : [last], ...meta };
  }

  // ════════ 16장 두 번 묻기 (트럼프·화투) ════════
  function sixteen({ id, title, en, deckIds, pickIndex, hw, unit }) {
    const r = L0.sixteen(deckIds, pickIndex);
    const nm = names('x', 16);
    const objs = cards(deckIds, 'x');
    const dx = hw ? 0.42 : 0.5;
    const spot = (row, col) => ({ x: -0.75 + col * dx, z: -0.66 + row * 0.42 });
    const first = Object.fromEntries(nm.map((n, i) => [n, { ...spot(Math.floor(i / 4), i % 4), y: 0.008, face: true }]));
    const pile = Object.fromEntries(nm.map((n, i) => [n, { x: 1.2, z: 0.6, y: 0.008 + (15 - i) * 0.012, face: false }]));
    const second = Object.fromEntries(nm.map((n, i) => [n, { ...spot(i % 4, Math.floor(i / 4)), y: 0.008, face: true }]));
    put(objs, pile);
    const k = nm[r.r1 * 4 + r.r2];
    const t = {
      id, title, en,
      cats: ['셀프워킹', '수학 원리'],
      level: 1, mins: 10,
      need: hw ? '화투 16장' : '카드 16장',
      hook: `${unit} 16장 중 생각한 한 장을, "몇째 줄?" 두 번만 묻고 맞힙니다.`,
      effect: `${unit} 16장을 네 줄로 펼치고 관객이 한 장을 마음속으로 고릅니다. 몇째 줄인지 묻고, 모아서 다시 펼친 뒤 한 번 더 묻습니다. 마술사는 그 ${unit}를 집어냅니다.`,
      principle: `처음에는 가로줄로, 두 번째는 세로줄로 놓습니다. 줄 순서대로 모아 한 장씩 네 줄에 돌아가며 놓으면, 처음 줄의 ${unit}들은 두 번째에 한 칸(세로)으로 모입니다. 그래서 두 번째 줄 번호는 처음 줄 안에서 몇째 칸인지를 알려 줍니다. 첫 대답이 줄, 두 번째 대답이 칸입니다.`,
      objs,
      show: [
        { say: '네 장씩 네 줄로 펼칩니다. 한 장을 마음속으로 고르세요.', at: first },
        { say: `몇째 줄인가요? ${r.r1 + 1}째 줄이군요.`, at: {} },
        { say: '줄 순서대로 모아서 다시 펼칩니다.', at: pile },
        { say: `이번에는 몇째 줄인가요? ${r.r2 + 1}째 줄.`, at: second },
        { say: `당신의 ${unit}는 이것입니다.`, at: { [k]: { x: 1.15, z: 0.0, y: 0.008, face: true } }, hl: [k] },
      ],
      steps: [
        { t: '가로로 네 줄을 놓습니다',
          text: `맨 위부터 네 장씩 왼쪽에서 오른쪽으로 놓아 네 줄을 만듭니다. 관객이 고른 ${unit}가 몇째 줄인지 기억합니다.`,
          frames: [{ say: `처음 대답: ${r.r1 + 1}째 줄`, at: first, secret: [k] }] },
        { t: '줄 순서대로 모아 세로로 놓습니다',
          text: '첫 줄부터 차례로 모아 쌓은 뒤, 이번에는 한 장씩 첫째 줄, 둘째 줄, 셋째 줄, 넷째 줄에 돌아가며 놓습니다. 처음 한 줄이 이제 한 칸(세로)이 됩니다.',
          frames: [{ say: '모읍니다', at: pile }, { say: `처음 ${r.r1 + 1}째 줄은 이제 ${r.r1 + 1}째 칸`, at: second, secret: [k], label: [[-0.75 + r.r1 * dx, -0.95, `${r.r1 + 1}째 칸`]] }] },
        { t: '두 번째 대답으로 찾습니다',
          text: `두 번째 대답(${r.r2 + 1}째 줄)과 처음 대답이 만든 칸(${r.r1 + 1}째)이 만나는 자리가 관객의 ${unit}입니다.`,
          tip: '바로 집지 말고 몇 장 위에서 손을 머뭇거리며 "느낌"을 찾는 척하면 더 신기합니다.',
          frames: [{ say: '만나는 자리', at: { [k]: { x: 1.15, z: 0.0, y: 0.008, face: true } }, hl: [k] }] },
      ],
      marks: [k],
      labels3d: [{ id: k, text: '고른 패' }],
      mistakes: ['모을 때 줄 순서를 바꾸면 안 됩니다.', '두 번째에는 한 장씩 돌아가며 놓아야 합니다.'],
      patter: '"두 번만 물으면 됩니다. 한 번은 가로로, 한 번은 세로로."',
    };
    return hw ? hwT(t) : cardT(t);
  }
  sixteen({ id: 'sixteen-two', title: '16장 두 번 묻기', en: 'Sixteen Card Trick', deckIds: pick(16, [], 111), pickIndex: 9, unit: '카드' });
  sixteen({ id: 'hw-sixteen-two', title: '화투 16장 두 번 묻기', en: 'Sixteen Hwatu Trick', deckIds: pickHw(16, [], 112), pickIndex: 6, hw: true, unit: '패' });

  // 몇 장 잘랐는지 맞히기 (새 덱 순서)
  {
    const order = ['AS', '2S', '3S', '4S', '5S', '6S', '7S', '8S', '9S', '10S', 'JS', 'QS', 'KS', 'AH'];
    const nm = names('c', order.length);
    const objs = cards(order, 'c');
    put(objs, Object.fromEntries(nm.map((n, i) => [n, { x: -0.3, z: 0.15, y: 0.008 + (order.length - 1 - i) * 0.016 }])));
    const cut = 7;
    const lifted = Object.fromEntries(nm.slice(0, cut).map((n, i) => [n, { x: 0.6, z: 0.15, y: 0.25 + (cut - 1 - i) * 0.016 }]));
    const glimpse = { [nm[cut - 1]]: { x: 0.6, z: 0.15, y: 0.25, face: true } };
    cardT({
      id: 'count-the-cut',
      title: '자른 장수 맞히기',
      en: 'Counting the Cut',
      cats: ['셀프워킹'],
      level: 1, mins: 10,
      need: '새 덱 (상자에서 막 꺼낸 순서 그대로)',
      hook: '관객이 덱을 아무렇게나 떼어 들어도, 몇 장을 떼었는지 정확히 말합니다.',
      effect: '관객이 덱 위쪽을 원하는 만큼 떼어 들고 있습니다. 마술사는 "무게로 압니다"라며 덩어리를 잠깐 받아 들어 보고, 정확히 몇 장인지 말합니다. 관객이 세어 보면 맞습니다.',
      principle: '새 덱은 스페이드 A부터 K까지 순서대로 들어 있습니다. 떼어 낸 덩어리를 받아 무게를 다는 척하며 맨 아래 카드를 슬쩍 보면, 그 카드의 순서가 곧 장수입니다(스페이드 7이면 7장). 13장이 넘으면 다음 무늬로 이어 셉니다.',
      objs,
      show: [
        { say: '위쪽을 원하는 만큼 떼어 들어 주세요.', at: lifted },
        { say: '무게를 달아 보겠습니다.', at: { ...glimpse } },
        { say: '7장이군요. 세어 보세요.', at: { [nm[cut - 1]]: { face: false } } },
        { say: '정확히 7장입니다.', at: Object.fromEntries(nm.slice(0, cut).map((n, i) => [n, { x: -0.9 + i * 0.27, z: -0.55, y: 0.008 + i * 0.01, face: true }])), hl: nm.slice(0, cut) },
      ],
      steps: [
        { t: '새 덱 순서를 씁니다',
          text: '상자에서 막 꺼낸 새 덱은 무늬마다 A부터 K까지 순서대로 들어 있습니다. 섞지 말고 그대로 씁니다. 가짜 컷(세 더미 가짜 컷)을 보여 주면 섞은 것처럼 보입니다.',
          frames: [{ say: 'A, 2, 3 … 순서대로', at: {}, secret: nm.slice(0, 7) }] },
        { t: '덩어리를 받아 바닥을 봅니다',
          text: '관객이 떼어 든 덩어리를 "무게를 단다"며 받아 손바닥에 올립니다. 손을 살짝 기울이는 순간 맨 아래 카드를 봅니다.',
          tip: '무게를 다는 연기를 진지하게 하세요. 눈은 관객을 보다가 아주 잠깐만 카드를 봅니다.',
          frames: [{ say: '맨 아래가 스페이드 7', at: { ...lifted, ...glimpse }, secret: [nm[cut - 1]] }] },
        { t: '장수를 말합니다',
          text: '바닥 카드의 순서가 장수입니다. 관객이 세게 합니다.',
          frames: [{ say: '7장입니다', at: Object.fromEntries(nm.slice(0, cut).map((n, i) => [n, { x: -0.9 + i * 0.27, z: -0.55, y: 0.008 + i * 0.01, face: true }])), hl: nm.slice(0, cut) }] },
      ],
      marks: [nm[cut - 1]],
      mistakes: ['새 덱이 아니면 순서가 맞지 않습니다.', '관객이 덱을 섞기 전에 해야 합니다.'],
      patter: '"카드 한 장은 1.8그램입니다. 저는 그 차이를 느낄 수 있죠."',
    });
  }

  // 빠진 화투의 달
  {
    const missing = 'H9Y';
    const rest = pickHw(14, [missing], 113);
    // 남은 47장 전체의 달 합 (화면에는 일부만 보인다)
    const sum = L0.hwatuDeck().filter((id) => id !== missing).reduce((s, id) => s + L0.monthOf(id), 0);
    hwT({
      id: 'hw-missing-month',
      title: '빠진 패의 달',
      en: 'Missing Month',
      cats: ['수학 원리'],
      level: 2, mins: 30,
      need: '화투 1벌',
      hook: '관객이 화투 한 장을 몰래 빼서 숨겨도, 남은 패를 훑어보기만 하고 빠진 패가 몇 월인지 맞힙니다.',
      effect: '관객이 화투 48장 중 한 장을 빼서 주머니에 넣습니다. 마술사는 남은 패를 빠르게 넘겨 보고 "빠진 패는 9월입니다"라고 말합니다.',
      principle: '1월부터 12월까지 네 장씩의 달을 모두 더하면 312이고, 312는 13으로 나누어떨어집니다. 남은 패의 달을 더하면서 13이 넘으면 13을 빼 나가고, 마지막에 남은 수를 13에서 빼면 빠진 패의 달입니다.',
      objs: {
        ...Object.fromEntries(rest.map((id, i) => [`r${i}`, { k: 'card', id, x: -1.15 + (i % 7) * 0.37, z: -0.35 + Math.floor(i / 7) * 0.62, face: true }])),
        miss: { k: 'card', id: missing, x: 1.25, z: 0.65, face: false },
        n0: note(`남은 합 ÷ 13의 나머지 = ${sum % 13} → 13 − ${sum % 13} = ${L0.missingMonth(sum)}`, 0, 0.7, { w: 1.6, h: 0.24 }),
      },
      show: [
        { say: '한 장을 몰래 빼서 숨기세요. 남은 패를 훑어보겠습니다.', at: {} },
        { say: '음… 빠진 패는 9월입니다.', at: { n0: on() } },
        { say: '꺼내 보세요.', at: { miss: { face: true, x: 0.9, z: 0.6 } }, hl: ['miss'] },
      ],
      steps: [
        { t: '13씩 덜어 내며 더합니다',
          text: '남은 패를 한 장씩 넘기며 달을 더합니다. 합이 13 이상이 되면 13을 뺍니다. 그러면 머릿속 숫자는 늘 0~12입니다. (이 화면에서는 패 일부만 보입니다.)',
          tip: '11월과 12월은 "−2", "−1"로 생각하면 빠릅니다(13을 더했다 빼는 것과 같음).',
          frames: [{ say: '13이 넘으면 13을 뺍니다', at: {}, secret: Object.keys(Object.fromEntries(rest.map((_, i) => [`r${i}`, 1]))).slice(0, 3) }] },
        { t: '13에서 뺍니다',
          text: '마지막에 남은 수를 13에서 빼면 빠진 패의 달입니다. 남은 수가 4면 9월입니다.',
          frames: [{ say: `13 − ${sum % 13} = ${L0.missingMonth(sum)}`, at: { n0: on() }, secret: ['n0'] }] },
        { t: '맞힙니다',
          text: '달을 말하고 관객이 꺼내 보게 합니다. 익숙해지면 종류(광·열끗·띠·피)도 따로 세어 맞힐 수 있습니다.',
          frames: [{ say: '9월입니다', at: { miss: { face: true, x: 0.9, z: 0.6 } }, hl: ['miss'] }] },
      ],
      marks: ['miss'],
      mistakes: ['한 장이라도 덜 세면 틀립니다. 천천히 연습해 속도를 올리세요.', '48장이 모두 있어야 합니다. 조커나 보너스 패는 빼세요.'],
      patter: '"화투는 열두 달이 모여야 한 해가 됩니다. 한 달이 빠지면 허전한 게 느껴지죠."',
    });
  }

  // ════════ 동전 ════════

  coinT({
    id: 'coin-cups-teleport',
    title: '컵을 건너가는 동전',
    en: 'Coin Transposition Under Cups',
    cats: ['손기술'],
    level: 1, mins: 15,
    need: '불투명한 컵 2개, 같은 동전 2개',
    hook: '왼쪽 컵 아래 동전이 주문 한 번에 오른쪽 컵 아래로 옮겨 갑니다.',
    effect: '빈 컵 두 개를 보여 주고 왼쪽 컵 아래에 동전을 둡니다. 주문을 걸고 컵을 들면 왼쪽은 비었고 오른쪽 컵 아래에 동전이 있습니다.',
    principle: '같은 동전이 두 개입니다. 하나는 처음부터 오른쪽 컵 안에 손가락으로 눌러 숨겨 두었다가, 컵을 엎을 때 그 아래에 놓습니다. 왼쪽 컵을 들어 보일 때 손가락으로 동전을 컵 안쪽에 끼워 함께 들어 올립니다.',
    objs: {
      c1: { k: 'cup', x: -0.45, z: 0.0 },
      c2: { k: 'cup', x: 0.45, z: 0.0 },
      a: { k: 'coin', x: -0.45, z: 0.35 },
      b: { k: 'coin', x: 0.45, z: 0.0, hide: true },
    },
    show: [
      { say: '동전을 왼쪽 컵 아래에 넣습니다.', at: { a: { z: 0.0 } } },
      { say: '주문을 겁니다.', at: {} },
      { say: '왼쪽 컵을 들면 비었고…', at: { c1: { y: 0.45 }, a: { y: 0.4, hide: true } } },
      { say: '동전은 오른쪽 컵 아래에 있습니다.', at: { c2: { y: 0.45 }, b: on() }, hl: ['b'] },
    ],
    steps: [
      { t: '두 번째 동전을 숨겨 둡니다',
        text: '오른쪽 컵을 엎을 때 미리 손에 숨긴 동전을 그 아래에 함께 놓습니다.',
        frames: [{ say: '오른쪽 컵 아래 숨은 동전', at: { b: on() }, secret: ['b'] }] },
      { t: '보이는 동전을 왼쪽 컵 아래에',
        text: '보이는 동전을 왼쪽 컵 아래에 넣습니다.',
        frames: [{ say: '왼쪽 컵 아래', at: { a: { z: 0.0 } } }] },
      { t: '컵과 함께 동전을 들어 올립니다',
        text: '왼쪽 컵을 들 때 손가락으로 동전을 컵 안쪽 벽에 눌러 함께 들어 올립니다. 컵은 비스듬히 들어 안이 보이지 않게 하고 곧바로 내려놓거나 치웁니다.',
        tip: '종이컵은 손가락으로 누르기 쉽습니다. 동전이 컵 벽에 닿는 소리가 나지 않게 천천히 하세요.',
        frames: [{ say: '동전은 컵과 함께 올라갑니다', at: { c1: { y: 0.45 }, a: { y: 0.4 } }, secret: ['a'] }] },
      { t: '오른쪽 컵을 듭니다',
        text: '오른쪽 컵을 들어 숨겨 둔 동전을 보여 줍니다.',
        frames: [{ say: '오른쪽에 있습니다', at: { c2: { y: 0.45 }, a: { hide: true } }, hl: ['b'] }] },
    ],
    marks: ['b'],
    mistakes: ['투명하거나 얇은 컵은 안이 비칩니다.'],
    patter: '"동전은 컵 사이에 있는 보이지 않는 터널을 압니다."',
  });

  coinT({
    id: 'paper-fold-vanish',
    title: '종이 속에서 사라지는 동전',
    en: 'Paper Fold Vanish',
    cats: ['손기술'],
    level: 1, mins: 15,
    need: '동전 1개, 손바닥만 한 종이',
    hook: '종이에 꼭꼭 싸서 관객이 만져 본 동전이, 종이를 찢으면 사라져 있습니다.',
    effect: '동전을 종이 가운데에 놓고 사방을 접어 감쌉니다. 관객이 동전이 든 것을 만져 확인합니다. 종이를 찢어 펼치면 동전이 없습니다.',
    principle: '종이를 접을 때 맨 위쪽 날개만 동전 뒤로 접어, 위쪽이 열린 주머니를 만듭니다. 감싼 종이를 세우면 동전이 열린 쪽으로 미끄러져 손안으로 떨어집니다. 손은 동전을 쥔 채 주머니로 들어갑니다.',
    objs: {
      paper: { k: 'note', txt: '', x: 0, z: 0.05, w: 0.7, h: 0.55 },
      coin: { k: 'coin', x: 0, z: 0.05, y: 0.012 },
      R: hand('R', 0.6, 0.35, 0.3, { palm: 'down' }),
    },
    show: [
      { say: '종이 가운데에 동전을 놓습니다.', at: {} },
      { say: '사방을 접어 감쌉니다. 만져 보세요.', at: { paper: { s: 0.5 } } },
      { say: '종이를 세워 들고…', at: { paper: { s: 0.5, y: 0.3, z: 0.2 }, coin: { y: 0.24, z: 0.32, hide: true }, R: { x: 0.05, z: 0.3, y: 0.22, closed: true } } },
      { say: '찢어 펼치면 동전이 없습니다.', at: { paper: { s: 1, y: 0.004, z: 0.05 }, R: { x: 0.7, z: 0.6, y: 0.2 }, coin: { x: 0.7, z: 0.55, y: 0.18 } } },
    ],
    steps: [
      { t: '세 방향은 앞으로, 위쪽은 뒤로 접습니다',
        text: '동전 아래쪽 날개를 위로, 양옆을 안쪽으로 접습니다. 마지막 위쪽 날개는 동전 쪽이 아니라 뒤로 접습니다. 그러면 위쪽이 열린 주머니가 됩니다.',
        frames: [{ say: '위쪽이 열린 주머니', at: { paper: { s: 0.5 } }, secret: ['coin'], label: [[0, -0.35, '열린 쪽']] }] },
      { t: '관객이 만져 보게 합니다',
        text: '종이 위로 동전이 만져지게 합니다. 관객은 동전이 단단히 싸였다고 믿습니다.',
        frames: [{ say: '동전이 만져집니다', at: {} }] },
      { t: '세워 들어 동전을 떨어뜨립니다',
        text: '종이를 열린 쪽이 아래로 오게 세워 들면 동전이 손안으로 미끄러져 나옵니다. 그 손으로 주머니에서 라이터나 펜을 꺼내는 척하며 동전을 두고 옵니다.',
        tip: '종이를 세우는 이유를 "잘 보이게"라고 말하면 자연스럽습니다.',
        frames: [{ say: '동전은 손안으로', at: { paper: { s: 0.5, y: 0.3, z: 0.2 }, coin: { y: 0.24, z: 0.32 }, R: { x: 0.05, z: 0.3, y: 0.22, closed: true } }, secret: ['coin'] }, { say: '종이를 찢어 펼칩니다', at: { paper: { s: 1, y: 0.004, z: 0.05 }, R: { x: 0.7, z: 0.6, y: 0.2 }, coin: { x: 0.7, z: 0.55, y: 0.18 } }, secret: ['coin'] }] },
    ],
    marks: ['coin'],
    mistakes: ['위쪽 날개를 앞으로 접으면 동전이 갇혀 버립니다.', '종이를 세우기 전에 관객이 너무 오래 만지면 열린 쪽을 알아챕니다.'],
    patter: '"종이는 비밀을 잘 지키지만, 동전은 비밀을 잘 지키지 않습니다."',
  });

  coinT({
    id: 'rubber-coin',
    title: '말랑해지는 동전',
    en: 'Rubber Coin Illusion',
    cats: ['착시'],
    level: 1, mins: 5,
    need: '동전 1개',
    hook: '딱딱한 동전이 손가락 사이에서 고무처럼 휘청거려 보입니다.',
    effect: '동전 양쪽 가장자리를 두 엄지와 검지로 잡고 빠르게 비비면, 동전이 말랑하게 휘어지는 것처럼 보입니다. 멈추고 건네주면 평범한 동전입니다.',
    principle: '"고무 연필"과 같은 눈의 잔상입니다. 두 손으로 동전을 위아래로 엇갈리게 아주 빠르게 문지르면, 동전의 위아래 가장자리가 서로 다른 순간에 보여 휜 것처럼 느껴집니다.',
    objs: {
      L: hand('L', -0.25, 0.1, 0.33, { palm: 'front', closed: true }),
      R: hand('R', 0.25, 0.1, 0.33, { palm: 'front', closed: true }),
      coin: { k: 'coin', x: 0, z: 0.0, y: 0.45, gold: true },
    },
    show: [
      { say: '평범한 500원입니다.', at: {} },
      { say: '비비면…', at: { L: { y: 0.36 }, R: { y: 0.3 }, coin: { r: 12 } }, ms: 500 },
      { say: '말랑말랑.', at: { L: { y: 0.3 }, R: { y: 0.36 }, coin: { r: -12 } }, ms: 500 },
      { say: '휘청휘청.', at: { L: { y: 0.36 }, R: { y: 0.3 }, coin: { r: 12 } }, ms: 500 },
      { say: '멈추면 그대로입니다.', at: { L: { y: 0.33 }, R: { y: 0.33 }, coin: { r: 0 } }, hl: ['coin'] },
    ],
    steps: [
      { t: '양쪽 가장자리를 잡습니다',
        text: '두 손 엄지와 검지로 동전의 왼쪽과 오른쪽 가장자리를 가볍게 잡고, 동전 앞면이 관객을 보게 합니다.',
        frames: [{ say: '가볍게 잡습니다', at: {} }] },
      { t: '엇갈리게 빠르게 비빕니다',
        text: '왼손은 위로, 오른손은 아래로, 그다음 반대로 아주 짧고 빠르게 비빕니다. 손목이 아니라 손가락 끝만 움직입니다.',
        tip: '1초에 여러 번, 아주 작게 움직일수록 잘 휘어 보입니다.',
        frames: [{ say: '엇갈리게', at: { L: { y: 0.36 }, R: { y: 0.3 }, coin: { r: 12 } }, ms: 500 }, { say: '반대로', at: { L: { y: 0.3 }, R: { y: 0.36 }, coin: { r: -12 } }, ms: 500 }] },
      { t: '건네줍니다',
        text: '멈추고 동전을 관객에게 건네 살펴보게 합니다.',
        frames: [{ say: '평범한 동전', at: { L: { y: 0.33 }, R: { y: 0.33 }, coin: { r: 0 } }, hl: ['coin'] }] },
    ],
    marks: [],
    mistakes: ['너무 크게 움직이면 그냥 흔드는 것처럼 보입니다.'],
    patter: '"요즘 동전은 물가 때문에 많이 물러졌습니다."',
  });

  // ════════ 숫자·마음 ════════

  {
    const a = 1234, b = 5678;
    mindT({
      id: 'phone-number',
      title: '전화번호 맞히기',
      en: 'Phone Number Calculation',
      cats: ['셀프워킹', '수학 원리'],
      level: 1, mins: 10,
      need: '계산기',
      hook: '관객이 전화번호로 계산한 결과 하나에서 전화번호 여덟 자리가 그대로 나옵니다.',
      effect: '관객이 휴대폰 번호 가운데 네 자리와 끝 네 자리로 마술사가 불러 주는 계산을 합니다. 결과를 보면 화면에 그 사람의 전화번호 여덟 자리가 나타나 있습니다.',
      principle: '(가운데 × 80 + 1) × 250 + 끝 + 끝 − 250을 2로 나누면 가운데 × 10000 + 끝이 됩니다. 80 × 250 = 20000이고 2로 나누면 10000이 되기 때문입니다. 계산이 복잡해 보여서 관객은 결과가 자기 번호인 것에 놀랍니다.',
      ...noteTrick({
        startSay: `휴대폰 번호 가운데 네 자리를 계산기에 넣으세요 (예: 010-${a}-${b})`,
        lines: [
          [`${a} × 80 + 1 = ${a * 80 + 1}`, '80을 곱하고 1을 더하세요'],
          [`× 250 = ${(a * 80 + 1) * 250}`, '250을 곱하세요'],
          [`+ ${b} + ${b} − 250 = ${(a * 80 + 1) * 250 + 2 * b - 250}`, '끝 네 자리를 두 번 더하고 250을 빼세요'],
          [`÷ 2 = ${L0.phoneCalc(a, b)}`, '2로 나누세요'],
        ],
        final: `010-${a}-${b}, 당신의 번호입니다`,
      }),
      steps: [
        { t: '계산을 불러 줍니다',
          text: '가운데 네 자리 × 80, + 1, × 250, + 끝 네 자리, + 끝 네 자리 한 번 더, − 250, ÷ 2.',
          frames: [{ say: '계산 순서', at: { n0: on(), n1: on(), n2: on() } }] },
        { t: '결과를 읽습니다',
          text: '계산기 화면의 여덟 자리가 곧 전화번호입니다. 마술사는 계산할 필요도 없습니다.',
          tip: '번호를 직접 말하기 부담스러운 자리라면 "화면을 보세요"라고만 하세요.',
          frames: [{ say: '번호가 나옵니다', at: { n3: on() }, hl: ['n3'] }] },
        { t: '다른 숫자로도 해 봅니다',
          text: '생일(월일 네 자리)과 좋아하는 네 자리 수처럼 다른 두 수로 해도 같은 결과가 나옵니다. 앞 수 × 10000 + 뒤 수가 나오는 계산이기 때문입니다.',
          frames: [{ say: '앞 수 × 10000 + 뒤 수', at: {}, hl: ['n3'] }] },
      ],
      mistakes: ['관객이 끝 네 자리를 한 번만 더하면 틀립니다.', '전화번호를 소리 내 읽지 않도록 배려하세요.'],
      patter: '"숫자는 아무리 돌려 말해도 결국 제 이름을 밝힙니다."',
    });
  }

  {
    const rows = [3, 7, 1, 5], cols = [10, 2, 8, 4];
    const M = L0.forceMatrix(rows, cols);
    const total = rows.reduce((s, v) => s + v, 0) + cols.reduce((s, v) => s + v, 0);
    const pickPath = [[0, 2], [1, 0], [2, 3], [3, 1]];
    const objs = {};
    M.forEach((r, i) => r.forEach((v, j) => { objs[`m${i}${j}`] = { k: 'note', txt: String(v), x: -0.55 + j * 0.36, z: -0.55 + i * 0.36, w: 0.3, h: 0.3 }; }));
    objs.env = { k: 'note', txt: '예언', x: 1.05, z: -0.55, w: 0.42, h: 0.28 };
    objs.pred = note(String(total), 1.05, -0.55, { w: 0.42, h: 0.28 });
    const chosen = (k) => Object.fromEntries(pickPath.slice(0, k).map(([i, j]) => [`m${i}${j}`, { y: 0.05 }]));
    mindT({
      id: 'force-matrix',
      title: '어떻게 골라도 같은 합',
      en: 'Force Matrix',
      cats: ['셀프워킹', '수학 원리'],
      level: 2, mins: 15,
      need: '숫자를 적은 4×4 표, 예언',
      hook: '관객이 표에서 숫자를 마음대로 네 개 골랐는데, 그 합이 미리 적은 예언과 같습니다.',
      effect: '4×4 숫자 표에서 관객이 숫자 하나에 동그라미를 치고 같은 줄과 같은 칸의 숫자를 지웁니다. 남은 숫자에서 또 고르고 지우기를 반복해 네 개를 고릅니다. 네 수의 합은 예언과 같습니다.',
      principle: '표의 각 칸은 "줄 숫자 + 칸 숫자"로 만들어져 있습니다(줄 숫자 3, 7, 1, 5와 칸 숫자 10, 2, 8, 4). 줄마다 하나씩, 칸이 겹치지 않게 고르면 모든 줄 숫자와 모든 칸 숫자를 한 번씩 더하게 되므로 합이 언제나 같습니다.',
      objs,
      show: [
        { say: '숫자 하나에 동그라미를 치고, 같은 줄과 칸을 지우세요.', at: chosen(1) },
        { say: '남은 곳에서 또 하나.', at: chosen(2) },
        { say: '또 하나.', at: chosen(3) },
        { say: '마지막 하나.', at: chosen(4) },
        { say: `${pickPath.map(([i, j]) => M[i][j]).join(' + ')} = ${total}. 예언도 ${total}입니다.`, at: { env: { hide: true }, pred: on() }, hl: ['pred', ...pickPath.map(([i, j]) => `m${i}${j}`)] },
      ],
      steps: [
        { t: '표를 만듭니다',
          text: `줄 숫자 4개(${rows.join(', ')})와 칸 숫자 4개(${cols.join(', ')})를 정하고, 각 칸에 "그 줄 숫자 + 그 칸 숫자"를 적습니다. 예언은 여덟 수의 합 ${total}입니다.`,
          frames: [{ say: `예언 ${total}`, at: {}, secret: ['env'] }] },
        { t: '고르고 지우기를 네 번',
          text: '관객이 숫자 하나를 고르면 같은 줄과 같은 칸을 모두 지웁니다. 네 번 하면 줄마다 하나씩, 칸마다 하나씩 고르게 됩니다.',
          tip: '표를 만들 때 줄 숫자와 칸 숫자를 섞어 두면 규칙이 보이지 않습니다.',
          frames: [{ say: '줄·칸마다 하나씩', at: chosen(4) }] },
        { t: '더하고 예언을 엽니다',
          text: '네 수를 더하면 언제나 예언한 수입니다.',
          frames: [{ say: `${total}`, at: { env: { hide: true }, pred: on() }, hl: ['pred'] }] },
      ],
      mistakes: ['같은 줄이나 칸에서 두 번 고르게 하면 성립하지 않습니다. 지우기를 꼭 시키세요.'],
      patter: '"고르는 건 당신, 결과를 아는 건 저입니다."',
    });
  }

  {
    const n = 37;
    mindT({
      id: 'age-thrice',
      title: '나이가 세 번 나오는 계산',
      en: 'Age Times 10101',
      cats: ['셀프워킹', '수학 원리'],
      level: 1, mins: 5,
      need: '계산기',
      hook: '관객의 나이에 7과 1443을 곱하면 계산기에 나이가 세 번 이어 나옵니다.',
      effect: '관객이 계산기에 자기 나이를 넣고 7을 곱한 뒤 1443을 곱합니다. 화면에 나이가 세 번 이어서 나옵니다(37이면 373737).',
      principle: '7 × 1443 = 10101입니다. 두 자리 수에 10101을 곱하면 그 수가 세 번 이어 쓰입니다. "두 번 쓴 숫자"(1001)와 같은 원리를 두 자리로 바꾼 것입니다.',
      ...noteTrick({
        startSay: `계산기에 나이를 넣으세요. 예: ${n}`,
        lines: [
          [`${n} × 7 = ${n * 7}`, '7을 곱하세요'],
          [`${n * 7} × 1443 = ${n * 10101}`, '1443을 곱하세요'],
        ],
        final: `${n}이 세 번 나옵니다`,
      }),
      steps: [
        { t: '7과 1443을 곱하게 합니다',
          text: '두 수로 나눠 곱하게 하면 10101을 곱한다는 것을 알아채기 어렵습니다.',
          frames: [{ say: '× 7 × 1443', at: { n0: on() } }] },
        { t: '결과를 보여 줍니다',
          text: '화면에 나이가 세 번 이어 나옵니다. 좋아하는 두 자리 수로 해도 됩니다.',
          frames: [{ say: `${n}${n}${n}`, at: { n1: on() }, hl: ['n1'] }] },
        { t: '예언처럼 연출합니다',
          text: '미리 종이에 "당신의 나이는 세 번 나타납니다"라고 적어 두고, 계산이 끝난 뒤 펼치면 예언처럼 보입니다.',
          frames: [{ say: '나이가 세 번', at: {}, hl: ['n1'] }] },
      ],
      mistakes: ['세 자리 수는 성립하지 않습니다. 두 자리 수로만 하세요.'],
      patter: '"나이는 숨기려 해도 메아리처럼 돌아옵니다."',
    });
  }

  // ════════ 생활 도구 ════════

  objT({
    id: 'shell-game',
    title: '컵 세 개 공 찾기',
    en: 'Shell Game',
    cats: ['손기술', '심리'],
    level: 3, mins: 90,
    need: '작은 컵이나 병뚜껑 3개, 작은 공',
    hook: '분명히 가운데 컵 밑으로 들어간 공이 들어 보면 없고, 다른 컵에서 나옵니다.',
    effect: '공을 컵 하나로 덮고 세 컵을 천천히 섞습니다. 관객이 공이 든 컵을 가리키면 그 컵은 비었고, 마술사가 원하는 컵에서 공이 나옵니다.',
    principle: '컵을 앞으로 미는 동안 공은 컵 뒤쪽 틈으로 빠져나와 마술사의 엄지와 검지 사이에 끼워집니다. 다른 컵을 들 때 공을 그 컵 아래로 슬쩍 놓습니다. 공이 컵을 따라 움직이는 것처럼 보이지만 실제로는 손가락 사이에 있습니다.',
    objs: {
      c0: { k: 'cup', x: -0.5, z: 0.0, s: 0.75 },
      c1: { k: 'cup', x: 0, z: 0.0, s: 0.75 },
      c2: { k: 'cup', x: 0.5, z: 0.0, s: 0.75 },
      ball: { k: 'ball', x: 0, z: 0.0, s: 0.7 },
      R: hand('R', 0.15, 0.35, 0.18, { palm: 'down' }),
    },
    show: [
      { say: '공을 가운데 컵으로 덮습니다.', at: {} },
      { say: '컵을 섞습니다.', at: { c1: { x: -0.5 }, c0: { x: 0 }, ball: { x: -0.2, z: 0.3, y: 0.15, hide: true }, R: { x: -0.25, z: 0.3 } } },
      { say: '공은 어디 있을까요? 여기라고요?', at: { c1: { y: 0.4 } } },
      { say: '비었네요. 공은 여기 있습니다.', at: { c1: { y: 0.12 }, R: { x: 0.5, z: 0.3 }, ball: { x: 0.5, z: 0.0, y: 0.04, hide: false }, c2: { y: 0.4 } }, hl: ['ball'] },
    ],
    steps: [
      { t: '컵을 밀며 공을 빼냅니다',
        text: '공이 든 컵 뒤쪽을 검지로 잡고 앞으로 밀면 공이 컵 뒤쪽 틈으로 빠져나옵니다. 그 공을 엄지와 검지 사이 살에 끼워 잡습니다.',
        tip: '컵은 바닥에서 아주 살짝 들어 미세요. 공이 빠져나올 틈만 있으면 됩니다.',
        frames: [{ say: '공은 손가락 사이로', at: { c1: { x: -0.5 }, c0: { x: 0 }, ball: { x: -0.2, z: 0.3, y: 0.15 }, R: { x: -0.25, z: 0.3 } }, secret: ['ball'] }] },
      { t: '관객이 고른 컵은 비어 있습니다',
        text: '관객이 공이 있다고 생각한 컵을 들게 하면 비어 있습니다.',
        frames: [{ say: '비었습니다', at: { c1: { y: 0.4 } }, secret: ['ball'] }] },
      { t: '다른 컵 아래에 공을 놓습니다',
        text: '다른 컵을 들어 올리기 직전, 손가락 사이의 공을 그 컵 앞쪽 아래로 슬쩍 밀어 넣고 컵을 들어 공을 보여 줍니다.',
        frames: [{ say: '공을 놓고 컵을 듭니다', at: { c1: { y: 0.12 }, R: { x: 0.5, z: 0.3 }, ball: { x: 0.5, z: 0.0, y: 0.04 }, c2: { y: 0.4 } }, hl: ['ball'] }] },
    ],
    marks: ['ball'],
    mistakes: ['돈을 걸면 도박입니다. 마술로만 보여 주세요.', '공이 손가락 사이에서 보이지 않도록 손등이 관객을 향해야 합니다.', '익히는 데 오래 걸리는 기술입니다. 천천히 연습하세요.'],
    patter: '"눈이 손보다 빠르다고들 하죠. 오늘은 반대입니다."',
  });

  objT({
    id: 'self-knot',
    title: '저절로 묶이는 손수건',
    en: 'Self-Tying Handkerchief',
    cats: ['손기술'],
    level: 1, mins: 15,
    need: '얇은 손수건',
    hook: '한쪽 모서리를 잡고 툭 털면 손수건 끝에 매듭이 저절로 생깁니다.',
    effect: '손수건을 길게 꼬아 한쪽 끝을 잡고 아래로 늘어뜨립니다. 손목을 툭 털면 늘어진 끝에 매듭이 생겨 있습니다.',
    principle: '매듭은 미리 다른 쪽 모서리에 묶어 두고 그 모서리를 손안에 쥐어 숨겨 둡니다. 털 때 쥐고 있던 모서리를 놓고 반대쪽 끝을 잡으면, 매듭이 아래로 떨어져 방금 생긴 것처럼 보입니다.',
    objs: {
      R: hand('R', 0, 0.0, 0.62, { palm: 'front', closed: true }),
      cloth: { k: 'rope', x: 0, z: 0.0, y: 0.35, len: 0.5, r: 90 },
      knot: { k: 'ball', x: 0, z: 0.0, y: 0.55, s: 0.8, color: '#2f6fa8' },
    },
    show: [
      { say: '손수건을 길게 꼬아 늘어뜨립니다.', at: { knot: { hide: true } } },
      { say: '툭!', at: { R: { y: 0.66 } }, ms: 700 },
      { say: '끝에 매듭이 생겼습니다.', at: { R: { y: 0.62 }, knot: { hide: false, y: 0.12 } }, hl: ['knot'] },
    ],
    steps: [
      { t: '한쪽 모서리에 미리 묶어 둡니다',
        text: '손수건 한쪽 모서리에 작은 매듭을 지어 두고, 그 모서리를 오른손 안에 쥐어 숨깁니다.',
        frames: [{ say: '손안에 숨긴 매듭', at: {}, secret: ['knot'] }] },
      { t: '털면서 쥔 모서리를 바꿉니다',
        text: '손수건을 위로 살짝 던지듯 털면서, 쥐고 있던 매듭 모서리를 놓고 늘어진 반대쪽 끝을 잡습니다. 매듭이 아래로 떨어집니다.',
        tip: '처음에는 실패한 척 한두 번 털다가 세 번째에 매듭을 보여 주면 더 그럴듯합니다.',
        frames: [{ say: '바꿔 잡습니다', at: { R: { y: 0.66 } }, ms: 700 }, { say: '매듭이 아래로', at: { R: { y: 0.62 }, knot: { y: 0.12 } }, hl: ['knot'] }] },
      { t: '매듭을 풀어 끝냅니다',
        text: '관객에게 매듭을 만져 보게 한 뒤, "다시 풀어 볼까요"라며 매듭에 입김을 불고 손으로 풀어 줍니다. "사라지는 매듭"으로 이어 가도 좋습니다.',
        frames: [{ say: '진짜 매듭입니다', at: {}, hl: ['knot'] }] },
    ],
    marks: ['knot'],
    mistakes: ['매듭이 너무 크면 손안에 숨기기 어렵습니다.'],
    patter: '"손수건도 연습하면 혼자 매듭을 지을 줄 압니다."',
  });

  objT({
    id: 'professors-nightmare',
    title: '같아지는 끈 세 가닥',
    en: "Professor's Nightmare",
    cats: ['손기술'],
    level: 2, mins: 40,
    need: '길이가 짧은·중간·긴 끈 3가닥 (짧은 + 긴 = 중간 × 2)',
    hook: '길이가 다른 끈 세 가닥이 손안에서 똑같은 길이가 되었다가, 다시 원래대로 돌아갑니다.',
    effect: '짧은 끈, 중간 끈, 긴 끈을 보여 줍니다. 세 끈의 끝을 모아 쥐고 당기면 세 가닥이 똑같은 길이입니다. 하나씩 세어 보인 뒤 다시 펴면 원래 길이로 돌아옵니다.',
    principle: '긴 끈의 끝과 짧은 끈의 끝을 손안에서 서로 걸어 고리로 만듭니다. 그러면 긴 끈과 짧은 끈이 어긋나게 맞물려 각각 중간 끈과 같은 길이로 보입니다. 세어 보일 때는 맞물린 고리를 손으로 가린 채 끈을 한 손에서 다른 손으로 옮깁니다.',
    objs: {
      s: { k: 'rope', x: -0.35, z: -0.45, y: 0.02, len: 0.4 },
      m: { k: 'rope', x: 0, z: 0.0, y: 0.02, len: 0.75 },
      l: { k: 'rope', x: 0.17, z: 0.45, y: 0.02, len: 1.1 },
      H: hand('L', -0.7, 0.0, 0.3, { palm: 'front', closed: true, hide: true }),
    },
    show: [
      { say: '짧은 끈, 중간 끈, 긴 끈입니다.', at: {} },
      { say: '세 끈의 끝을 모아 쥐고 당기면…', at: { H: on(), s: { x: -0.25, len: 0.75, z: -0.45 }, l: { x: -0.25, len: 0.75, z: 0.45 }, m: { x: -0.25 } } },
      { say: '세 가닥이 똑같은 길이입니다.', at: {}, hl: ['s', 'm', 'l'] },
      { say: '다시 펴면 원래대로.', at: { H: { hide: true }, s: { x: -0.35, len: 0.4, z: -0.45 }, l: { x: 0.17, len: 1.1, z: 0.45 }, m: { x: 0 } } },
    ],
    steps: [
      { t: '긴 끈과 짧은 끈을 손안에서 겁니다',
        text: '세 끈의 한쪽 끝을 왼손에 모아 쥘 때, 오른손으로 짧은 끈의 다른 쪽 끝을 가져와 긴 끈의 가운데쯤에 걸어 고리를 만들고 그 부분을 왼손 안에 숨깁니다.',
        frames: [{ say: '맞물린 고리는 손안에', at: { H: on(), s: { x: -0.25, len: 0.75, z: -0.45 }, l: { x: -0.25, len: 0.75, z: 0.45 }, m: { x: -0.25 } }, secret: ['s', 'l'] }] },
      { t: '끝을 당겨 같은 길이로 보입니다',
        text: '삐져나온 여섯 끝 중 위쪽 세 끝을 오른손으로 당기면, 세 가닥이 같은 길이로 늘어뜨려집니다.',
        tip: '짧은 끈 + 긴 끈 = 중간 끈의 두 배가 되게 길이를 미리 맞춰 둡니다.',
        frames: [{ say: '같은 길이', at: {}, hl: ['s', 'm', 'l'], secret: ['s', 'l'] }] },
      { t: '다시 펼칩니다',
        text: '손을 펴며 고리를 풀어 세 끈을 따로 늘어뜨리면 원래 길이로 돌아갑니다.',
        frames: [{ say: '원래대로', at: { H: { hide: true }, s: { x: -0.35, len: 0.4, z: -0.45 }, l: { x: 0.17, len: 1.1, z: 0.45 }, m: { x: 0 } } }] },
    ],
    marks: ['s', 'l'],
    mistakes: ['고리가 손 밖으로 보이면 실패입니다.', '끈 길이 비율이 맞지 않으면 같아 보이지 않습니다.'],
    patter: '"이 끈들은 키 재기를 좋아해서, 제 손안에서는 모두 키가 같아집니다."',
  });
})();
