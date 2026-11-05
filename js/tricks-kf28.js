// 키프레임으로 적은 마술 28차분: 새 원리 위주.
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

  // ════════ 마크드 덱: 뒷면의 작은 표시 ════════
  function marked({ id, title, en, hw, ids, unit, code }) {
    const n = ids.length;
    const pos = (i) => ({ x: -0.9 + i * 0.45, z: -0.05 });
    const objs = {};
    ids.forEach((c, i) => {
      objs[`c${i}`] = { k: 'card', id: c, ...pos(i), y: 0.008, face: false };
      objs[`m${i}`] = note('•', pos(i).x - 0.1 + (i % 3) * 0.08, -0.32, { w: 0.12, h: 0.12 });
    });
    objs.code = note(code, 0, 0.62, { w: 1.6, h: 0.3 });
    const say = Object.fromEntries(ids.map((c, i) => [`s${i}`, note(nameKo(c).replace(/ /g, '\n'), pos(i).x, 0.32, { w: 0.42, h: 0.3 })]));
    Object.assign(objs, say);
    const t = {
      id, title, en,
      cats: ['심리'],
      level: 1, mins: 60,
      need: `${unit} 한 벌, 가는 연필 (표시용)`,
      hook: `관객이 섞어 엎어 둔 ${unit}를 마술사가 뒷면만 보고 한 장씩 이름을 말합니다. 뒤집어 보면 모두 맞습니다.`,
      effect: `관객이 ${unit}를 섞어 몇 장을 테이블에 엎어 놓습니다. 마술사는 ${unit}를 만지지도 않고 뒷면을 가만히 바라보다가 왼쪽부터 차례로 이름을 말합니다. 관객이 하나씩 뒤집어 보면 전부 맞습니다.`,
      principle: `"마크드 덱"입니다. 미리 ${unit}마다 뒷면 무늬 속 정해진 자리에 연필로 아주 작은 점을 찍어 두었습니다. ${code.replace(/\n/g, ' ')} 관객은 무늬 속에 숨은 점을 알아채지 못하고, 마술사는 그 위치만 보면 ${unit}를 압니다. 공연 뒤에는 지우개로 지우면 됩니다.`,
      objs,
      show: [
        { say: `섞은 ${unit}를 엎어 두었습니다. 뒷면만 보겠습니다.`, at: {} },
        { say: '…', at: Object.fromEntries(Object.keys(say).map((k) => [k, on()])) },
        { say: '뒤집어 보세요. 모두 맞습니다!', at: Object.fromEntries(ids.map((_, i) => [`c${i}`, { face: true }])), hl: ids.map((_, i) => `c${i}`) },
      ],
      steps: [
        { t: '뒷면에 점을 찍습니다',
          text: `${code.replace(/\n/g, ' ')} 연필로 아주 작게, 무늬의 선 위에 찍으면 거의 보이지 않습니다.`,
          tip: `가장 쉬운 방법은 ${unit} 몇 장(예언에 쓸 몇 장)만 표시하는 것입니다. 한 벌 전체를 표시할 때는 규칙을 단순하게 만드세요.`,
          frames: [{ say: '작은 점', at: { code: on(), ...Object.fromEntries(ids.map((_, i) => [`m${i}`, on()])) }, secret: ['code', ...ids.map((_, i) => `m${i}`)] }] },
        { t: '점의 위치를 읽습니다',
          text: `관객이 섞은 뒤 엎어 놓은 ${unit}의 같은 귀퉁이를 슬쩍 보고 점의 위치로 ${unit}를 알아냅니다. 오래 쳐다보지 말고, 생각하는 척 눈을 감았다 뜨며 봅니다.`,
          frames: [{ say: '읽기', at: { code: { hide: true }, ...Object.fromEntries(Object.keys(say).map((k) => [k, on()])) }, secret: ids.map((_, i) => `m${i}`) }] },
        { t: '하나씩 뒤집게 합니다',
          text: `관객이 직접 하나씩 뒤집게 해서 확인합니다.`,
          frames: [{ say: '모두 맞음', at: { ...Object.fromEntries(ids.map((_, i) => [`m${i}`, { hide: true }])), ...Object.fromEntries(ids.map((_, i) => [`c${i}`, { face: true }])) }, hl: ids.map((_, i) => `c${i}`) }] },
      ],
      marks: ids.map((_, i) => `c${i}`),
      mistakes: ['점을 진하게 찍으면 관객 눈에도 보입니다. 아주 연하게 찍으세요.', '돈을 거는 놀이에서 표시한 패를 쓰면 사기입니다. 마술로만 쓰세요.'],
      patter: '"뒷면에도 얼굴이 있습니다."',
    };
    return hw ? hwT(t) : cardT(t);
  }
  marked({
    id: 'marked-deck', title: '뒷면만 보고 이름을 대는 카드', en: 'Marked Deck', ids: ['AS', '7H', 'QC', '3D', '10S'], unit: '카드',
    code: '왼쪽 위 귀퉁이 무늬에서 점의 가로 위치 = 숫자(A~K, 13칸),\n세로 위치 = 무늬(♠ ♥ ♣ ♦, 4칸)',
  });
  marked({
    id: 'hw-marked', title: '뒷면만 보고 이름을 대는 화투', en: 'Marked Hwatu', hw: true, ids: ['H1G', 'H5P', 'H8G', 'H10Y', 'H12G'], unit: '패',
    code: '뒷면 가장자리를 시계 문자판처럼 12칸으로 나눠\n점의 자리 = 달(1~12월), 점 하나/둘 = 광·열끗/피',
  });

  // ════════ 기름과 물: 섞어도 다시 갈라지는 두 색 ════════
  function oilWater({ id, title, en, hw, ids, unit, a, b }) {
    const n = ids.length;
    const pos = (i) => ({ x: -0.9 + i * 0.36, z: -0.3, y: 0.008 });
    const objs = {};
    ids.forEach((c, i) => { objs[`c${i}`] = { k: 'card', id: c, ...pos(i), face: true }; });
    const cut = 3; // 관객의 컷
    const order = [...ids.keys()].slice(cut).concat([...ids.keys()].slice(0, cut));
    const stack = Object.fromEntries(order.map((i, k) => [`c${i}`, { x: -0.2, z: 0.05, y: 0.008 + (n - 1 - k) * 0.016, face: false }]));
    const [p1, p2] = L0.dealTwo(order);
    const piles = { ...Object.fromEntries(p1.map((i, k) => [`c${i}`, { x: -0.55, z: 0.45, y: 0.008 + k * 0.016, face: false }])), ...Object.fromEntries(p2.map((i, k) => [`c${i}`, { x: 0.55, z: 0.45, y: 0.008 + k * 0.016, face: false }])) };
    const spread = { ...Object.fromEntries(p1.map((i, k) => [`c${i}`, { x: -0.95 + k * 0.3, z: 0.45, face: true }])), ...Object.fromEntries(p2.map((i, k) => [`c${i}`, { x: 0.25 + k * 0.3, z: 0.45, face: true }])) };
    objs.alt = note(`${a}와 ${b}를 한 장씩 번갈아`, 0, -0.62, { w: 0.9, h: 0.2 });
    const t = {
      id, title, en,
      cats: ['셀프워킹'],
      level: 1, mins: 10,
      need: `${a} 3장, ${b} 3장`,
      hook: `${a}와 ${b}를 섞고 관객이 마음대로 컷까지 했는데, 두 더미로 나눠 놓자 마치 기름과 물처럼 ${a}는 ${a}끼리, ${b}는 ${b}끼리 갈라져 있습니다.`,
      effect: `${a} 세 장과 ${b} 세 장을 한 장씩 섞어 보인 뒤 모읍니다. 관객이 원하는 만큼 몇 번이고 컷합니다. 마술사가 위에서부터 한 장씩 두 더미로 번갈아 나누고 뒤집으면, 한 더미는 모두 ${a}, 다른 더미는 모두 ${b}입니다.`,
      principle: `"번갈아 놓인 순서"입니다. ${a}와 ${b}를 한 장씩 번갈아 놓으면, 컷은 순서를 빙 돌리기만 하므로 번갈아 있는 상태가 그대로입니다. 그 상태에서 두 더미로 번갈아 나누면 홀수 번째는 한쪽, 짝수 번째는 다른 쪽으로 가므로 저절로 색이 갈라집니다. 관객은 "섞었다"고 믿지만 실제로는 정확히 번갈아 놓은 것입니다.`,
      objs,
      show: [
        { say: `${a}와 ${b}를 섞어 놓았습니다.`, at: {} },
        { say: '모아서 마음껏 컷하세요.', at: stack },
        { say: '두 더미로 번갈아 나누면…', at: piles },
        { say: `${a}는 ${a}끼리, ${b}는 ${b}끼리!`, at: spread, hl: ids.map((_, i) => `c${i}`) },
      ],
      steps: [
        { t: '정확히 번갈아 놓습니다',
          text: `"섞는다"며 늘어놓을 때 ${a}, ${b}, ${a}, ${b} … 처럼 정확히 번갈아 놓습니다.`,
          frames: [{ say: '번갈아', at: { alt: on() }, secret: ['alt'] }] },
        { t: '컷은 몇 번이든',
          text: '관객이 한 덩어리씩 떼어 올리는 컷을 몇 번 해도 번갈아 있는 순서는 깨지지 않습니다(섞기는 안 됩니다).',
          tip: '관객에게 "컷"만 하게 하세요. 리플 셔플을 하면 순서가 깨집니다.',
          frames: [{ say: '컷해도 그대로', at: { alt: { hide: true }, ...stack }, secret: ids.map((_, i) => `c${i}`) }] },
        { t: '두 더미로 번갈아 나눕니다',
          text: '위에서부터 왼쪽, 오른쪽, 왼쪽, 오른쪽 … 번갈아 내려놓으면 색이 저절로 갈라집니다.',
          frames: [{ say: '나누기', at: piles }, { say: '갈라짐', at: spread, hl: ids.map((_, i) => `c${i}`) }] },
      ],
      marks: ids.map((_, i) => `c${i}`),
      mistakes: ['처음 늘어놓을 때 한 곳이라도 같은 색이 붙으면 실패합니다.', '나눌 때 한 장을 건너뛰면 섞여 버립니다. 천천히 하세요.'],
      patter: `"${a}와 ${b}는 섞이기를 싫어합니다."`,
    };
    return hw ? hwT(t) : cardT(t);
  }
  oilWater({ id: 'oil-water', title: '섞어도 다시 갈라지는 빨강과 검정', en: 'Oil and Water', ids: ['2H', '3S', '4D', '5C', '6H', '7S'], unit: '카드', a: '빨강', b: '검정' });
  oilWater({ id: 'hw-oil-water', title: '섞어도 다시 갈라지는 광과 피', en: 'Hwatu Oil and Water', hw: true, ids: ['H1G', 'H2P', 'H3G', 'H4P', 'H8G', 'H5P'], unit: '패', a: '광', b: '피' });

  // ════════ 동전 ════════

  coinT({
    id: 'full-glass-coins',
    title: '가득 찬 물컵에 들어가는 동전 개수',
    en: 'Coins into a Full Glass',
    cats: ['셀프워킹'],
    level: 1, mins: 10,
    need: '유리컵, 물, 동전 30~50개',
    hook: '물이 찰랑찰랑 넘치기 직전인 컵에 동전을 몇 개나 더 넣을 수 있을까요? 관객은 "두세 개"라고 하지만, 마술사는 서른 개가 넘게 넣어도 넘치지 않습니다.',
    effect: '컵에 물을 가장자리까지 가득 채웁니다. 관객에게 동전 몇 개를 넣으면 넘칠지 짐작하게 합니다. 마술사가 동전을 하나씩 살며시 넣으면, 물이 컵 위로 볼록하게 솟아오르기만 하고 넘치지 않습니다. 30개, 40개를 넣어도 버팁니다.',
    principle: '"표면 장력"입니다. 물 분자들은 서로 끌어당겨 수면에 얇은 막 같은 힘이 생깁니다. 그래서 물이 컵 가장자리보다 높이 볼록하게 솟아도 막이 버티며 흘러내리지 않습니다. 동전은 얇아 하나가 밀어내는 물이 아주 적어서, 생각보다 훨씬 많이 들어갑니다.',
    objs: {
      g: { k: 'glass', x: 0, z: 0.1, water: true, s: 1.8 },
      bulge: note('수면이 볼록하게 솟음', 0, -0.6, { w: 0.7, h: 0.2 }),
      guess: note('관객 짐작: 3개', -0.85, -0.3, { w: 0.5, h: 0.2 }),
      count: note('35개!', 0.85, -0.3, { w: 0.4, h: 0.24, big: true }),
      ...Object.fromEntries(Array.from({ length: 6 }, (_, i) => [`c${i}`, { k: 'coin', x: -0.95 + (i % 3) * 0.25, z: 0.55 + Math.floor(i / 3) * 0.2, y: 0.012, s: 0.8 }])),
    },
    show: [
      { say: '찰랑찰랑 가득 찬 물입니다. 동전 몇 개면 넘칠까요?', at: { guess: on() } },
      { say: '하나씩 살며시…', at: Object.fromEntries(Array.from({ length: 6 }, (_, i) => [`c${i}`, { x: 0, z: 0.15, y: 0.1 + i * 0.01, hide: i > 0 }])) },
      { say: '서른다섯 개째, 아직도 넘치지 않습니다!', at: { count: on(), bulge: on() }, hl: ['g'] },
    ],
    steps: [
      { t: '가장자리까지 채웁니다',
        text: '컵에 물을 가장자리와 딱 맞게 채웁니다. 컵 가장자리가 깨끗하고 마른 상태여야 잘 됩니다.',
        frames: [{ say: '가득', at: {}, hl: ['g'] }] },
      { t: '옆으로 살며시 넣습니다',
        text: '동전을 세워 수면에 닿게 한 뒤 살며시 놓아 미끄러져 들어가게 합니다. 떨어뜨리면 물이 튀어 넘칩니다.',
        tip: '세제가 묻은 컵은 표면 장력이 약해 금방 넘칩니다. 깨끗이 헹군 컵을 쓰세요.',
        frames: [{ say: '살며시', at: Object.fromEntries(Array.from({ length: 6 }, (_, i) => [`c${i}`, { x: 0, z: 0.15, y: 0.1 + i * 0.01, hide: i > 0 }])) }] },
      { t: '볼록한 수면을 보여 줍니다',
        text: '옆에서 보면 물이 컵 위로 둥글게 솟아 있습니다. 관객에게 몇 개째 넘칠지 맞히는 내기를 해도 재미있습니다.',
        frames: [{ say: '표면 장력', at: { bulge: on(), count: on() }, secret: ['bulge'], hl: ['g'] }] },
    ],
    marks: ['g'],
    mistakes: ['컵을 건드리거나 테이블이 흔들리면 막이 깨져 넘칩니다.', '동전을 위에서 떨어뜨리면 바로 넘칩니다.'],
    patter: '"물에도 피부가 있습니다."',
  });

  {
    const a = 3;
    const d = 2.4;
    const p = L0.gridSafeProb(a, d);
    const objs = {
      grid: { k: 'cloth', x: 0, z: 0.05, w: 1.5, y: 0.003, color: '#c9b78f' },
      c0: { k: 'coin', x: -0.9, z: 0.6, y: 0.03, s: 1.2 },
      c1: { k: 'coin', x: -0.6, z: 0.65, y: 0.03, s: 1.2 },
      c2: { k: 'coin', x: -0.3, z: 0.62, y: 0.03, s: 1.2 },
      rule: note(`칸 ${a}cm, 동전 지름 ${d}cm\n선에 안 닿을 확률 = ((${a}−${d})/${a})² = ${(p * 100).toFixed(0)}%`, 0.85, -0.55, { w: 0.85, h: 0.32 }),
      bet: note('"선에 안 닿으면 상품!"', -0.7, -0.6, { w: 0.75, h: 0.2 }),
    };
    coinT({
      id: 'grid-toss',
      title: '바둑판 칸 안에 던져 넣기 내기의 비밀',
      en: 'Coin Toss on a Grid',
      cats: ['수학 원리'],
      level: 1, mins: 10,
      need: '칸이 동전보다 조금 큰 격자 무늬 천(또는 타일), 동전 여러 개',
      hook: '동전을 던져 격자 칸 안에 선에 닿지 않게 쏙 들어가면 이기는 놀이입니다. 칸이 동전보다 커 보여 쉬울 것 같지만, 관객은 거의 이기지 못합니다. 마술사는 미리 성공률을 예언합니다.',
      effect: `한 칸이 ${a}cm인 격자 위에 지름 ${d}cm 동전을 던집니다. 관객은 "반은 들어가겠다"고 하지만, 마술사는 "스무 번 중 한두 번"이라고 예언합니다. 실제로 던져 보면 대부분 선에 걸립니다.`,
      principle: `동전이 선에 닿지 않으려면 "동전의 중심"이 칸 안의 작은 정사각형(한 변 = 칸 − 동전 지름) 안에 떨어져야 합니다. 그 작은 정사각형의 넓이는 칸 넓이의 ((${a}−${d})/${a})², 곧 ${(p * 100).toFixed(0)}%뿐입니다. 칸이 동전보다 조금만 크면 확률이 급격히 작아집니다. 축제의 동전 던지기 놀이가 이 원리를 씁니다.`,
      objs,
      show: [
        { say: '선에 닿지 않게 칸 안에 넣으면 이깁니다. 쉬워 보이죠?', at: { bet: on() } },
        { say: '던져 보세요…', at: { c0: { x: -0.25, z: 0.05 }, c1: { x: 0.18, z: -0.12 }, c2: { x: 0.3, z: 0.3 } } },
        { say: '모두 선에 걸렸습니다. 확률은 겨우 4%입니다.', at: { rule: on() }, hl: ['rule'] },
      ],
      steps: [
        { t: '동전 중심이 들어갈 자리',
          text: `동전이 선에 닿지 않으려면 동전의 중심이 칸 가장자리에서 반지름(${d / 2}cm) 이상 떨어져야 합니다. 그 자리는 한 변이 ${(a - d).toFixed(1)}cm인 작은 정사각형입니다.`,
          frames: [{ say: '작은 정사각형', at: { rule: on() }, secret: ['rule'] }] },
        { t: '넓이 비율이 확률',
          text: `작은 정사각형 넓이 ÷ 칸 넓이 = (${(a - d).toFixed(1)} ÷ ${a})² = ${(p * 100).toFixed(0)}%. 스무 번 던지면 한 번쯤 들어갑니다.`,
          tip: '칸을 동전 지름의 두 배로 키우면 확률이 25%로 뛰어오릅니다. 칸 크기를 바꿔 가며 예언해 보세요.',
          frames: [{ say: '4%', at: {} , hl: ['rule'] }] },
        { t: '직접 던져 확인합니다',
          text: '관객과 함께 스무 번쯤 던져 성공 횟수를 세어 예언과 비교합니다.',
          frames: [{ say: '던지기', at: { rule: { hide: true }, c0: { x: -0.25, z: 0.05 }, c1: { x: 0.18, z: -0.12 }, c2: { x: 0.3, z: 0.3 } }, hl: ['c0', 'c1', 'c2'] }] },
      ],
      marks: ['rule'],
      mistakes: ['돈을 걸고 하지 마세요. 원리를 알려 주는 놀이로만 하세요.', '동전이 튀어 칸 밖으로 나가면 다시 던지게 하세요.'],
      patter: '"쉬워 보이는 것이 가장 어렵습니다."',
    });
  }

  // ════════ 마음 읽기 ════════

  {
    const n = 19;
    const f = L0.binaryFingers(n);
    const names = ['엄지', '검지', '중지', '약지', '새끼'];
    const objs = {};
    for (let i = 0; i < 5; i++) {
      objs[`f${i}`] = { k: 'pencil', x: 0.15 + i * 0.2, z: 0.05, y: 0.02, r: 90, s: 0.45 };
      objs[`v${i}`] = { k: 'note', txt: String(2 ** i), x: 0.15 + i * 0.2, z: -0.4, w: 0.18, h: 0.16 };
    }
    objs.hand = { k: 'note', txt: '오른손', x: 0.55, z: 0.5, w: 0.4, h: 0.18 };
    objs.ans = note(`${f.map((v, i) => (v ? 2 ** i : 0)).filter(Boolean).join(' + ')} = ${n}`, -0.65, -0.1, { w: 0.75, h: 0.24, big: true });
    objs.max = note('두 손이면 1023까지!', -0.65, 0.45, { w: 0.65, h: 0.2 });
    mindT({
      id: 'binary-fingers',
      title: '손가락 열 개로 1023까지 세기',
      en: 'Binary Finger Counting',
      cats: ['수학 원리', '셀프워킹'],
      level: 1, mins: 10,
      need: '두 손',
      hook: '보통 손가락으로는 10까지밖에 못 세지만, 마술사는 손가락을 펴고 접는 모양만으로 1023까지 셉니다. 관객이 숫자를 부르면 그 숫자를 손으로 만들어 보입니다.',
      effect: `관객이 숫자(예: ${n})를 부르면 마술사가 몇 손가락만 펴서 보여 줍니다. 손가락마다 정해진 값을 더하면 정확히 그 숫자입니다. 두 손이면 0부터 1023까지 모두 만들 수 있습니다.`,
      principle: `"2진법"입니다. 오른손 엄지부터 1, 2, 4, 8, 16, 왼손으로 이어서 32, 64, 128, 256, 512의 값을 주고, 편 손가락의 값만 더합니다. 모든 수는 두 배씩 커지는 수들의 합으로 꼭 한 가지 방법으로 나타낼 수 있으므로, 열 손가락으로 1024가지(0~1023) 모양을 만들 수 있습니다. ${n} = ${f.map((v, i) => (v ? 2 ** i : 0)).filter(Boolean).join(' + ')}이므로 ${f.slice(0, 5).map((v, i) => (v ? names[i] : null)).filter(Boolean).join(', ')}를 폅니다.`,
      objs,
      show: [
        { say: `${n}이요? 손가락으로 만들어 보겠습니다.`, at: Object.fromEntries([0, 1, 2, 3, 4].map((i) => [`f${i}`, f[i] ? {} : { hide: true }])) },
        { say: '편 손가락 값을 더하면…', at: { ans: on() }, hl: [0, 1, 2, 3, 4].filter((i) => f[i]).map((i) => `f${i}`) },
        { say: '두 손이면 1023까지 셀 수 있습니다.', at: { max: on() } },
      ],
      steps: [
        { t: '손가락마다 값을 줍니다',
          text: '오른손 엄지 1, 검지 2, 중지 4, 약지 8, 새끼 16. 왼손 엄지 32, 검지 64, 중지 128, 약지 256, 새끼 512.',
          frames: [{ say: '1, 2, 4, 8, 16', at: {}, hl: [0, 1, 2, 3, 4].map((i) => `v${i}`) }] },
        { t: '큰 값부터 뺍니다',
          text: `${n}에서 넣을 수 있는 가장 큰 값 16을 빼면 3, 2를 빼면 1, 1을 빼면 0. 그래서 새끼, 검지, 엄지를 폅니다.`,
          tip: '중지만 펴는 4는 장난스러운 모양이 됩니다. 관객 앞에서는 웃음 포인트로 쓰거나 피하세요.',
          frames: [{ say: '빼기', at: Object.fromEntries([0, 1, 2, 3, 4].map((i) => [`f${i}`, f[i] ? {} : { hide: true }])), hl: [0, 1, 2, 3, 4].filter((i) => f[i]).map((i) => `f${i}`) }] },
        { t: '더해서 확인합니다',
          text: '관객이 편 손가락의 값을 더해 보게 합니다.',
          frames: [{ say: String(n), at: { ans: on(), max: on() }, hl: ['ans'] }] },
      ],
      marks: ['ans'],
      mistakes: ['손가락을 반쯤 펴면 헷갈립니다. 확실히 펴고 확실히 접으세요.', '처음에는 한 손(0~31)으로만 연습하세요.'],
      patter: '"손가락 열 개면 천까지 셉니다."',
    });
  }

  {
    const N = 4;
    const total = L0.squaresInGrid(N);
    const objs = {};
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) objs[`q${r}${c}`] = { k: 'note', txt: '', x: -0.6 + c * 0.3, z: -0.45 + r * 0.3, w: 0.28, h: 0.28 };
    objs.guess = note('"16개요!"', 0.85, -0.5, { w: 0.42, h: 0.22 });
    objs.sum = note(`1×1: 16\n2×2: 9\n3×3: 4\n4×4: 1\n합: ${total}`, 0.85, 0.15, { w: 0.5, h: 0.62 });
    objs.ans = note(`${total}개`, -0.1, 0.72, { w: 0.4, h: 0.24, big: true });
    mindT({
      id: 'count-squares',
      title: '4×4 칸 속 정사각형은 모두 몇 개?',
      en: 'Counting Squares',
      cats: ['수학 원리'],
      level: 1, mins: 5,
      need: '4×4 칸을 그린 종이',
      hook: '4×4 칸 그림을 보여 주며 "정사각형이 몇 개일까요?" 하고 물으면 대부분 16이라고 답합니다. 마술사는 미리 30이라고 적어 둔 예언을 펼칩니다.',
      effect: '4×4 격자를 보여 주고 정사각형 개수를 묻습니다. 관객은 16 또는 17이라고 답합니다. 마술사가 크기별로 함께 세어 보면 30개이고, 미리 적어 둔 예언도 30입니다.',
      principle: '정사각형은 작은 칸만 있는 것이 아닙니다. 1×1이 16개, 2×2가 9개, 3×3이 4개, 4×4가 1개입니다. 크기 k인 정사각형은 (n − k + 1)²개이므로 모두 1 + 4 + 9 + 16 = 30개입니다. n×n 격자면 1² + 2² + … + n²개이고, 8×8 바둑판이면 204개입니다.',
      objs,
      show: [
        { say: '정사각형이 모두 몇 개일까요?', at: { guess: on() } },
        { say: '크기별로 세어 보면…', at: { sum: on() } },
        { say: `${total}개입니다. 예언과 같습니다!`, at: { ans: on() }, hl: ['ans'] },
      ],
      steps: [
        { t: '크기별로 셉니다',
          text: '1×1, 2×2, 3×3, 4×4 정사각형을 따로 셉니다. 2×2는 가로 3자리 × 세로 3자리 = 9개입니다.',
          frames: [{ say: '크기별', at: { sum: on() }, secret: ['sum'] }] },
        { t: '제곱수의 합',
          text: '16 + 9 + 4 + 1 = 30. 1부터 n까지 제곱을 더하면 됩니다.',
          tip: '관객이 맞히면 "그럼 바둑판(8×8)은?"이라고 물어보세요. 답은 204입니다.',
          frames: [{ say: String(total), at: { ans: on() }, hl: ['ans'] }] },
        { t: '예언을 펼칩니다',
          text: '미리 접어 둔 예언 "30"을 펼칩니다.',
          frames: [{ say: '예언', at: {}, hl: ['ans'] }] },
      ],
      marks: ['ans'],
      mistakes: ['격자가 반듯하지 않으면 큰 정사각형이 정사각형처럼 보이지 않습니다. 자로 그리세요.', '관객이 직사각형까지 세면 다른 답이 나옵니다. "정사각형만"이라고 말해 주세요.'],
      patter: '"보이는 것보다 숨은 것이 더 많습니다."',
    });
  }

  // ════════ 물건 ════════

  objT({
    id: 'siphon',
    title: '관 하나로 저절로 옮겨 가는 물',
    en: 'Siphon',
    cats: ['셀프워킹'],
    level: 1, mins: 10,
    need: '컵 2개(높이가 다르게 놓음), 투명한 호스나 긴 빨대',
    hook: '높은 곳의 컵 물에 호스를 넣어 한 번 빨아 주기만 하자, 물이 컵 가장자리를 넘어 위로 올라갔다가 아래 컵으로 저절로 계속 흘러 내려갑니다.',
    effect: '책 위에 물 컵을 올리고 그 옆 낮은 곳에 빈 컵을 둡니다. 호스 한쪽을 물 컵에 넣고 다른 쪽을 입으로 살짝 빨아 물이 올라오면 빈 컵에 꽂습니다. 그러면 물이 컵 벽을 타고 올라갔다 내려가며 위 컵이 빌 때까지 계속 흐릅니다.',
    principle: '"사이펀"입니다. 호스가 물로 가득 차면, 아래로 내려가는 쪽 물기둥이 더 길어 더 무겁습니다. 그 무게가 물을 끌어내리면 위쪽 컵 수면을 누르는 공기 압력이 물을 호스 안으로 밀어 올려 줍니다. 그래서 출구가 입구보다 낮은 한 계속 흐릅니다. 어항 물갈이에 쓰는 방법입니다.',
    objs: {
      book: { k: 'note', txt: '책', x: -0.55, z: 0.15, w: 0.6, h: 0.4 },
      g1: { k: 'glass', x: -0.55, z: -0.05, y: 0.1, water: true, s: 1.3 },
      g2: { k: 'glass', x: 0.6, z: 0.25, s: 1.3 },
      tube: { k: 'rope', x: 0.0, z: -0.25, y: 0.35, len: 1.2, r: 15 },
      flow: note('물이 계속 흐름 →', 0.25, 0.6, { w: 0.6, h: 0.2 }),
      why: note('출구가 입구보다 낮으면 계속 흐름', 0, -0.65, { w: 1.0, h: 0.2 }),
    },
    show: [
      { say: '호스를 넣고 한 번만 살짝 빨면…', at: {} },
      { say: '물이 올라갔다 내려가며 흐릅니다.', at: { flow: on(), g2: { water: true } } },
      { say: '위 컵이 빌 때까지 저절로!', at: { g1: { water: false } }, hl: ['g2'] },
    ],
    steps: [
      { t: '높이를 다르게 둡니다',
        text: '물 컵은 책 위에, 빈 컵은 그보다 낮은 테이블에 둡니다. 출구가 입구 수면보다 낮아야 합니다.',
        frames: [{ say: '높이 차', at: {}, hl: ['g1', 'g2'] }] },
      { t: '호스를 물로 채웁니다',
        text: '호스 한쪽을 물속에 넣고 다른 쪽을 빨거나, 호스 전체를 물에 담가 물을 채운 뒤 한쪽 끝을 손가락으로 막고 빈 컵으로 옮깁니다.',
        tip: '입으로 빨 때 물을 마시지 않게, 물이 올라오는 것이 보이면 바로 빈 컵에 꽂으세요. 손가락으로 막는 방법이 더 위생적입니다.',
        frames: [{ say: '채우기', at: { why: on() }, secret: ['why'] }] },
      { t: '저절로 흐릅니다',
        text: '손을 떼면 물이 계속 흐릅니다. 빈 컵을 위로 들어 올려 높이를 바꾸면 흐름이 멈추거나 거꾸로 흐르는 것도 보여 줄 수 있습니다.',
        frames: [{ say: '흐름', at: { why: { hide: true }, flow: on(), g2: { water: true }, g1: { water: false } }, hl: ['g2'] }] },
    ],
    marks: ['tube'],
    mistakes: ['호스 안에 공기가 크게 남으면 흐르지 않습니다.', '바닥에 물이 넘칠 수 있으니 쟁반 위에서 하세요.'],
    patter: '"물이 언덕을 넘어갑니다."',
  });

  objT({
    id: 'glass-rainbow',
    title: '물컵 하나로 만드는 무지개',
    en: 'Water Glass Rainbow',
    cats: ['셀프워킹'],
    level: 1, mins: 10,
    need: '물을 가득 채운 투명한 유리컵, 흰 종이, 햇빛(또는 휴대폰 손전등)',
    hook: '창가에 물컵을 놓고 아래에 흰 종이를 깔자, 종이 위에 작은 무지개가 피어납니다. 컵을 살짝 움직이면 무지개가 따라 움직입니다.',
    effect: '햇빛이 드는 창가 탁자 가장자리에 물을 가득 채운 컵을 놓고, 아래 바닥(또는 탁자)에 흰 종이를 깝니다. 컵의 위치를 조금씩 바꾸면 종이 위에 빨강부터 보라까지 무지개 띠가 나타납니다.',
    principle: '"빛의 분산"입니다. 햇빛은 여러 색의 빛이 섞인 것인데, 물을 지날 때 색마다 꺾이는 정도가 조금씩 다릅니다(보라가 가장 많이, 빨강이 가장 적게 꺾임). 그래서 물컵을 지난 빛이 색깔별로 나뉘어 무지개가 됩니다. 하늘의 무지개는 빗방울 하나하나가 이 컵 역할을 합니다.',
    objs: {
      g: { k: 'glass', x: 0, z: -0.15, water: true, s: 1.6 },
      sun: { k: 'note', txt: '햇빛 ↘', x: -0.9, z: -0.6, w: 0.45, h: 0.2 },
      paper: { k: 'note', txt: '흰 종이', x: 0.45, z: 0.45, w: 0.95, h: 0.45 },
      ...Object.fromEntries(['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5', '#8e24aa'].map((col, i) => [`r${i}`, { k: 'rope', x: 0.45, z: 0.3 + i * 0.05, y: 0.04, len: 0.6, color: col, hide: true }])),
      why: note('색마다 꺾이는 정도가 다름', 0.4, -0.62, { w: 0.85, h: 0.2 }),
    },
    show: [
      { say: '햇빛이 드는 곳에 물컵을 놓으면…', at: {} },
      { say: '종이 위에…', at: Object.fromEntries([0, 1, 2].map((i) => [`r${i}`, on()])) },
      { say: '무지개가 피어납니다!', at: Object.fromEntries([3, 4, 5].map((i) => [`r${i}`, on()])), hl: ['paper'] },
    ],
    steps: [
      { t: '햇빛이 비스듬히 들게',
        text: '해가 낮게 비치는 아침이나 오후에, 컵을 탁자 가장자리에 놓아 빛이 컵을 비스듬히 지나게 합니다.',
        frames: [{ say: '햇빛', at: {}, hl: ['sun', 'g'] }] },
      { t: '종이 위치를 찾습니다',
        text: '컵 아래쪽 바닥이나 옆에 흰 종이를 대고 이리저리 움직여 무지개가 또렷한 곳을 찾습니다.',
        tip: '햇빛이 없으면 어두운 방에서 휴대폰 손전등을 컵에 비스듬히 비춰도 됩니다. 빛이 좁을수록 색이 또렷합니다.',
        frames: [{ say: '분산', at: { why: on(), ...Object.fromEntries([0, 1, 2, 3, 4, 5].map((i) => [`r${i}`, on()])) }, secret: ['why'] }] },
      { t: '무지개를 보여 줍니다',
        text: '컵을 살짝 움직이면 무지개도 따라 움직입니다. 빨강이 한쪽 끝, 보라가 다른 쪽 끝에 늘 같은 순서로 나타납니다.',
        frames: [{ say: '무지개', at: { why: { hide: true } }, hl: ['paper'] }] },
    ],
    marks: ['paper'],
    mistakes: ['햇빛을 직접 쳐다보지 마세요.', '컵 표면에 물방울이 묻으면 빛이 흩어져 흐려집니다. 겉을 닦으세요.'],
    patter: '"물컵 속에 무지개가 숨어 있었습니다."',
  });
})();
