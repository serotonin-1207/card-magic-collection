// 키프레임으로 적은 마술 31차분: 새 원리 위주.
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

  // ════════ 팜 체인지: 손이 스치면 바뀌는 맨 위 카드 ════════
  function palmChange({ id, title, en, hw, shown, sel, ids, unit }) {
    const n = ids.length;
    const dy = 0.016;
    const D = { x: -0.2, z: 0.05 };
    const objs = {};
    ids.forEach((c, i) => { objs[`d${i}`] = { k: 'card', id: c, ...D, y: 0.008 + (n - 1 - i) * dy, face: false }; });
    objs.w = { k: 'card', id: shown, ...D, y: 0.008 + n * dy, face: true };
    objs.s = { k: 'card', id: sel, x: 0.6, z: 0.05, y: 0.32, face: true, hide: true };
    objs.R = hand('R', 0.6, 0.1, 0.3, { palm: 'down', s: 0.9 });
    objs.how = note(`관객 ${unit}를 손바닥에 숨긴 채 스치며 맨 위에 내려놓음`, 0, -0.62, { w: 1.5, h: 0.2 });
    const t = {
      id, title, en,
      cats: ['손기술'],
      level: 3, mins: 120,
      need: `${unit} 한 벌`,
      hook: `덱 맨 위에 앞면으로 놓인 엉뚱한 ${unit} 위로 손바닥을 한 번 스치기만 했는데, 그 ${unit}가 관객의 ${unit}로 바뀌어 있습니다.`,
      effect: `마술사가 "당신 ${unit}는 이거죠?"라며 덱 맨 위의 ${nameKo(shown)}를 앞면으로 보여 줍니다. 관객이 아니라고 하면, 손바닥으로 그 위를 천천히 한 번 쓸어 지나갑니다. 맨 위는 이제 ${nameKo(sel)}, 관객의 ${unit}입니다.`,
      principle: `"팜 체인지"입니다. 관객의 ${unit}를 미리 오른손 손바닥에 숨겨 둡니다(탑 팜). 손바닥으로 맨 위 ${unit}를 덮듯 쓸고 지나가는 순간, 숨긴 ${unit}를 그 위에 그대로 내려놓습니다. 손이 지나간 자리에 새 ${unit}가 나타나 마치 바뀐 것처럼 보입니다. 원래 ${unit}는 그 아래에 그대로 있습니다.`,
      objs,
      show: [
        { say: `당신 ${unit}가 이거죠? 아니라고요?`, at: {}, hl: ['w'] },
        { say: '손을 한 번 스치면…', at: { R: { x: D.x + 0.05, z: D.z + 0.05, y: 0.25 } } },
        { say: '바뀌었습니다!', at: { R: { x: 0.6, z: 0.1, y: 0.3 }, s: { hide: false, ...D, y: 0.008 + (n + 1) * dy } }, hl: ['s'] },
      ],
      steps: [
        { t: `관객 ${unit}를 손바닥에`,
          text: `관객의 ${unit}를 덱 맨 위로 컨트롤한 뒤 오른손 손바닥에 숨깁니다(탑 팜). 그리고 엉뚱한 ${unit}를 앞면으로 맨 위에 올립니다.`,
          frames: [{ say: '팜', at: { s: { hide: false }, how: on() }, secret: ['s', 'how'] }] },
        { t: '스치며 내려놓습니다',
          text: `손바닥을 덱 위로 천천히 쓸어 지나가며, 덮는 순간 숨긴 ${unit}를 맨 위 ${unit} 위에 정확히 겹쳐 놓습니다. 손은 멈추지 않고 그대로 지나갑니다.`,
          tip: '손이 지나가는 속도를 처음부터 끝까지 같게 하세요. 내려놓을 때 멈칫하면 들킵니다.',
          frames: [{ say: '내려놓기', at: { how: { hide: true }, R: { x: D.x + 0.05, z: D.z + 0.05, y: 0.25 }, s: { ...D, y: 0.008 + (n + 1) * dy } }, secret: ['s'] }] },
        { t: `바뀐 ${unit}를 보여 줍니다`,
          text: `손을 거두면 맨 위에 관객의 ${unit}가 보입니다. 바로 덱을 정리해 아래 깔린 원래 ${unit}가 보이지 않게 합니다.`,
          frames: [{ say: '바뀜', at: { R: { x: 0.6, z: 0.1, y: 0.3 } }, hl: ['s'] }] },
      ],
      marks: ['s'],
      labels3d: [{ id: 's', text: '손바닥에서' }],
      mistakes: [`숨긴 ${unit}가 비뚤게 놓이면 아래 ${unit} 모서리가 보입니다.`, `관객이 바로 덱을 펼쳐 보면 원래 ${unit}가 아래에 있습니다. 덱은 곧바로 거두세요.`],
      patter: '"손바닥이 지우개입니다."',
    };
    return hw ? hwT(t) : cardT(t);
  }
  palmChange({ id: 'palm-change', title: '손이 스치면 바뀌는 카드', en: 'Palm Change', shown: '3C', sel: 'QH', ids: ['5D', '8S', '2H', 'JC'], unit: '카드' });
  palmChange({ id: 'hw-palm-change', title: '손이 스치면 바뀌는 화투', en: 'Hwatu Palm Change', hw: true, shown: 'H2P', sel: 'H12G', ids: ['H4P', 'H6P', 'H9P', 'H10P'], unit: '패' });

  // ════════ 덱 옆면의 비스듬한 선 ════════
  function edgeLine({ id, title, en, hw, ids, pickAt, unit }) {
    const n = ids.length;
    const pos = (i) => ({ x: -1.0 + i * 0.25, z: 0.0 });
    const objs = {};
    ids.forEach((c, i) => { objs[`c${i}`] = { k: 'card', id: c, ...pos(i), y: 0.008 + i * 0.002, face: false }; });
    ids.forEach((_, i) => { objs[`m${i}`] = note('/', pos(i).x, -0.3 + (i / (n - 1)) * 0.15 - 0.08, { w: 0.1, h: 0.12 }); });
    const pk = `c${pickAt}`;
    objs.line = note(`덱 옆면에 연필로 비스듬한 선 하나`, 0, -0.62, { w: 1.1, h: 0.2 });
    objs.gap = note('선이 끊긴 자리!', pos(pickAt).x, 0.45, { w: 0.55, h: 0.2 });
    const t = {
      id, title, en,
      cats: ['셀프워킹'],
      level: 1, mins: 15,
      need: `순서를 정해 둔 ${unit} 한 벌, 연필`,
      hook: `관객이 덱 아무 곳에서 한 장을 몰래 빼 가져갔는데, 마술사는 덱 옆면을 한 번 흘끗 보고 몇 번째 ${unit}가 빠졌는지, 무슨 ${unit}인지 맞힙니다.`,
      effect: `${unit} 한 벌을 가지런히 놓습니다. 마술사가 뒤돌아 있는 동안 관객이 아무 곳에서나 ${unit} 한 장을 빼서 숨깁니다. 마술사는 덱을 들어 잠깐 살펴본 뒤 빠진 ${unit}의 이름을 말합니다.`,
      principle: `"옆면 표시"입니다. 미리 덱을 순서대로 정리해 두고, 가지런히 쌓은 덱의 옆면(두께 쪽)에 연필로 위에서 아래까지 비스듬한 선을 하나 그어 둡니다. 한 장이 빠지면 그 자리에서 선이 끊기거나 어긋나 보이므로, 끊긴 높이로 몇 번째인지 알 수 있고 순서를 외워 두었으니 무슨 ${unit}인지도 압니다. 관객이 컷을 해도 선이 이어지는 모양으로 위치를 찾을 수 있습니다.`,
      objs,
      show: [
        { say: `뒤돌아 있을 테니 아무 ${unit}나 한 장 빼서 숨기세요.`, at: { [pk]: { hide: true } } },
        { say: '덱을 잠깐 보면…', at: {} },
        { say: `빠진 ${unit}는 ${nameKo(ids[pickAt])}입니다!`, at: { [pk]: { hide: false, x: 0.85, z: 0.55, y: 0.05, face: true } }, hl: [pk] },
      ],
      steps: [
        { t: '옆면에 선을 긋습니다',
          text: `순서를 정해 둔 덱을 가지런히 하고, 옆면에 연필로 위에서 아래로 비스듬한 선을 가늘게 하나 긋습니다. 공연 때는 선이 있는 쪽이 마술사를 향하게 둡니다.`,
          frames: [{ say: '비스듬한 선', at: { line: on(), ...Object.fromEntries(ids.map((_, i) => [`m${i}`, on()])) }, secret: ['line', ...ids.map((_, i) => `m${i}`)] }] },
        { t: '끊긴 자리를 찾습니다',
          text: `한 장이 빠지면 선이 그 높이에서 살짝 어긋납니다. 위에서 몇 번째쯤인지 보고, 외운 순서로 ${unit}를 알아냅니다.`,
          tip: '선을 아주 가늘게 그어야 관객이 눈치채지 못합니다. 쓰고 난 뒤에는 지우개로 지우세요.',
          frames: [{ say: '끊김', at: { line: { hide: true }, [pk]: { hide: true }, [`m${pickAt}`]: { hide: true }, gap: on() }, secret: ['gap'] }] },
        { t: '이름을 말합니다',
          text: `생각하는 척 잠시 뜸을 들인 뒤 ${unit} 이름을 말합니다.`,
          frames: [{ say: '맞힘', at: { gap: { hide: true }, ...Object.fromEntries(ids.map((_, i) => [`m${i}`, { hide: true }])), [pk]: { hide: false, x: 0.85, z: 0.55, y: 0.05, face: true } }, hl: [pk] }] },
      ],
      marks: [pk],
      mistakes: ['관객이 섞으면 선이 흩어져 쓸 수 없습니다. 섞지 말고 한 장만 빼게 하세요.', '선이 진하면 관객도 봅니다.'],
      patter: '"빈자리는 늘 티가 납니다."',
    };
    return hw ? hwT(t) : cardT(t);
  }
  edgeLine({ id: 'edge-line', title: '덱 옆면만 보고 빠진 카드 맞히기', en: 'Edge-Marked Deck', ids: ['AS', '2H', '3C', '4D', '5S', '6H', '7C'], pickAt: 4, unit: '카드' });
  edgeLine({ id: 'hw-edge-line', title: '화투 옆면만 보고 빠진 패 맞히기', en: 'Edge-Marked Hwatu', hw: true, ids: ['H1G', 'H2Y', 'H3G', 'H4Y', 'H5Y', 'H6Y', 'H7Y'], pickAt: 2, unit: '패' });

  // ════════ 동전 ════════

  {
    const fake = 7;
    const r = L0.oneWeighing(fake);
    const objs = {};
    for (let k = 1; k <= 10; k++) {
      objs[`s${k}`] = { k: 'note', txt: `${k}`, x: -1.1 + (k - 1) * 0.24, z: -0.5, w: 0.2, h: 0.16 };
      objs[`c${k}`] = { k: 'coin', x: -1.1 + (k - 1) * 0.24, z: -0.25, y: 0.012, s: 0.8 };
    }
    objs.scale = { k: 'note', txt: '저울', x: 0.3, z: 0.45, w: 0.6, h: 0.3 };
    objs.read = note(`${r.weight}g (정상이면 ${r.expected}g)`, 0.3, 0.75, { w: 0.85, h: 0.2 });
    objs.ans = note(`${r.expected - r.weight}g 모자람 → ${r.found}번 더미!`, -0.6, 0.55, { w: 0.85, h: 0.24 });
    objs.rule = note('1번 더미에서 1개, 2번에서 2개 … 10번에서 10개', 0, 0.05, { w: 1.4, h: 0.2 });
    const take = Object.fromEntries(Array.from({ length: 10 }, (_, i) => [`c${i + 1}`, { x: 0.3 + ((i % 5) - 2) * 0.1, z: 0.45, y: 0.04 + Math.floor(i / 5) * 0.03 }]));
    coinT({
      id: 'one-weighing',
      title: '저울 한 번으로 가짜 동전 더미 찾기',
      en: 'One Weighing Fake Stack',
      cats: ['수학 원리'],
      level: 2, mins: 15,
      need: '동전 더미 10개(그중 한 더미는 가짜로 정함), 디지털 저울(또는 그렇게 가정)',
      hook: '동전 더미 열 개 중 한 더미만 모두 가짜(한 개에 1g씩 가벼움)입니다. 마술사는 저울을 딱 한 번만 쓰고 가짜 더미를 맞힙니다.',
      effect: `진짜 동전은 한 개 5g, 가짜는 4g이라고 정합니다. 관객이 몰래 가짜 더미를 정합니다. 마술사는 1번 더미에서 1개, 2번에서 2개 … 10번에서 10개를 꺼내 한꺼번에 저울에 올립니다. 눈금을 보자마자 "${fake}번 더미가 가짜"라고 말합니다.`,
      principle: '더미마다 다른 개수를 꺼내는 것이 비밀입니다. 모두 진짜라면 1 + 2 + … + 10 = 55개 × 5g = 275g입니다. 가짜 더미에서 꺼낸 개수만큼 1g씩 모자라므로, 모자란 무게(g)가 곧 가짜 더미의 번호입니다.',
      objs,
      show: [
        { say: '더미마다 번호만큼 꺼내 한 번에 답니다.', at: { rule: on(), ...take } },
        { say: '저울 눈금은…', at: { read: on() } },
        { say: `${fake}번 더미가 가짜입니다!`, at: { ans: on() }, hl: ['ans', `s${fake}`] },
      ],
      steps: [
        { t: '번호만큼 꺼냅니다',
          text: '1번 더미에서 1개, 2번에서 2개 … 10번에서 10개, 모두 55개를 꺼냅니다.',
          frames: [{ say: '1, 2, …, 10개', at: { rule: on(), ...take }, secret: ['rule'] }] },
        { t: '모자란 무게를 봅니다',
          text: `모두 진짜면 275g이어야 합니다. 눈금이 ${r.weight}g이면 ${r.expected - r.weight}g 모자라므로 ${fake}번 더미에서 꺼낸 ${fake}개가 가짜입니다.`,
          tip: '실제 동전으로는 무게 차이를 만들기 어렵습니다. 종이컵에 "1개 = 5g"이라고 적은 쪽지를 넣는 식으로 숫자 놀이로 해도 충분히 놀랍습니다.',
          frames: [{ say: '모자람 = 번호', at: { rule: { hide: true }, read: on() }, secret: ['read'] }] },
        { t: '맞힙니다',
          text: '모자란 그램 수를 말하는 대신 "몇 번 더미"라고 말하면 계산 과정이 감춰져 더 신비롭습니다.',
          frames: [{ say: '가짜 더미', at: { ans: on() }, hl: ['ans', `s${fake}`] }] },
      ],
      marks: ['ans'],
      mistakes: ['꺼내는 개수를 하나라도 틀리면 답이 틀립니다.', '가짜가 무거운 경우라면 "남는 무게"가 번호가 됩니다. 규칙을 먼저 정하세요.'],
      patter: '"저울은 한 번이면 충분합니다."',
    });
  }

  coinT({
    id: 'green-patina',
    title: '하룻밤에 초록 녹이 피는 10원',
    en: 'Green Patina Coin',
    cats: ['셀프워킹'],
    level: 1, mins: 10,
    need: '10원 동전, 키친타월, 식초, 소금, 접시',
    hook: '반짝이는 10원짜리를 "마법 손수건"에 싸 두었다가 다음 날 열어 보니, 동전이 초록색 이끼처럼 변해 있습니다.',
    effect: '식초를 적신 키친타월에 소금을 조금 뿌리고 그 위에 10원 동전을 올려 덮어 둡니다. 몇 시간에서 하룻밤 뒤 열어 보면 동전에 청록색 녹이 피어 있습니다. 자유의 여신상이 초록색인 이유를 함께 이야기합니다.',
    principle: '"구리의 녹(녹청)"입니다. 구리는 식초(아세트산)와 소금, 공기 중 산소를 만나면 청록색의 구리 화합물이 생깁니다. 오래된 구리 지붕이나 자유의 여신상이 초록색인 것도 같은 녹 때문입니다. 앞의 "식초로 빛나는 10원"과는 반대로, 이번에는 식초에 오래 두고 공기를 통하게 해서 녹을 키우는 것입니다.',
    objs: {
      towel: { k: 'cloth', x: 0, z: 0.05, w: 0.9, y: 0.003, color: '#f1ede4' },
      c: { k: 'coin', x: 0, z: 0.05, y: 0.012, s: 1.6, gold: true },
      green: { k: 'ball', x: 0, z: 0.05, y: 0.02, s: 2.2, color: '#3f9b86', hide: true },
      t: note('식초 + 소금 + 공기', 0.85, -0.55, { w: 0.6, h: 0.2 }),
      night: note('몇 시간 ~ 하룻밤', -0.75, -0.55, { w: 0.55, h: 0.2 }),
    },
    show: [
      { say: '반짝이는 10원을 마법 손수건에 재워 둡니다.', at: { night: on() } },
      { say: '다음 날 열어 보면…', at: { night: { hide: true } } },
      { say: '초록 녹이 피었습니다!', at: { green: on() }, hl: ['green'] },
    ],
    steps: [
      { t: '식초 타월을 준비합니다',
        text: '키친타월을 식초에 적셔 접시에 깔고 소금을 한 꼬집 뿌립니다. 동전을 올리고 타월 한쪽을 살짝 덮어 둡니다(완전히 밀봉하지 않음).',
        frames: [{ say: '준비', at: { t: on() }, secret: ['t'] }] },
      { t: '기다립니다',
        text: '몇 시간이면 색이 변하기 시작하고, 하룻밤 두면 청록색 녹이 뚜렷해집니다.',
        tip: '공기가 통해야 녹이 잘 생깁니다. 비닐로 꽁꽁 싸면 잘 안 됩니다.',
        frames: [{ say: '기다림', at: { t: { hide: true }, night: on() } }] },
      { t: '꺼내 보여 줍니다',
        text: '녹 핀 동전을 꺼내 보여 주고, 물로 씻지 말고 휴지 위에서 말려 관찰합니다. 녹은 만진 뒤 손을 꼭 씻으세요.',
        frames: [{ say: '녹청', at: { night: { hide: true }, green: on() }, hl: ['green'] }] },
    ],
    marks: ['green'],
    mistakes: ['녹은 먹으면 해롭습니다. 만진 뒤 손을 씻고, 어린아이 손이 닿지 않게 하세요.', '오래된 10원(구리가 많은 동전)이 더 잘 변합니다.'],
    patter: '"동전도 하룻밤이면 이끼 옷을 입습니다."',
  });

  // ════════ 마음 읽기 ════════

  {
    const [y, m, d] = [2026, 11, 6];
    const doy = L0.dayOfYear(y, m, d);
    const objs = {
      q: { k: 'note', txt: `${m}월 ${d}일은 1년 중 몇 번째 날?`, x: 0, z: -0.55, w: 1.1, h: 0.26, big: true },
      tab: note('달마다 앞까지 쌓인 날\n1월 0 · 2월 31 · 3월 59 · 4월 90\n5월 120 · 6월 151 · 7월 181 · 8월 212\n9월 243 · 10월 273 · 11월 304 · 12월 334', 0, 0.1, { w: 1.4, h: 0.5 }),
      ans: note(`${doy}번째 날`, 0, 0.62, { w: 0.6, h: 0.26, big: true }),
    };
    mindT({
      id: 'day-of-year',
      title: '오늘이 1년 중 몇 번째 날인지 바로',
      en: 'Day of the Year',
      cats: ['수학 원리'],
      level: 1, mins: 15,
      need: '없음 (관객용 계산기)',
      hook: '관객이 아무 날짜나 부르면, 그날이 1년 중 몇 번째 날인지(올해 들어 며칠째인지) 곧바로 말합니다.',
      effect: `관객이 "${m}월 ${d}일"이라고 부르면 마술사가 "${doy}번째 날"이라고 답합니다. 관객이 달력으로 세어 보거나 계산기로 확인하면 맞습니다.`,
      principle: '달마다 "그달 앞까지 쌓인 날 수"를 외워 두면 됩니다(평년 기준: 1월 0, 2월 31, 3월 59, 4월 90, 5월 120, 6월 151, 7월 181, 8월 212, 9월 243, 10월 273, 11월 304, 12월 334). 여기에 날짜만 더하면 끝입니다. 윤년이면 3월부터 하루를 더합니다.',
      objs,
      show: [
        { say: '아무 날짜나 불러 주세요.', at: {} },
        { say: '…', at: {} },
        { say: `${doy}번째 날입니다!`, at: { ans: on() }, hl: ['ans'] },
      ],
      steps: [
        { t: '쌓인 날 수를 외웁니다',
          text: '12개의 숫자만 외우면 됩니다. 30·31일이 번갈아 가는 규칙을 알면 금방 외워집니다.',
          tip: '"0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334"를 노래처럼 외우세요.',
          frames: [{ say: '표', at: { tab: on() }, secret: ['tab'] }] },
        { t: '날짜를 더합니다',
          text: `${m}월 앞까지 304일, 여기에 ${d}일을 더하면 ${doy}번째입니다.`,
          frames: [{ say: '더하기', at: { tab: { hide: true } } }] },
        { t: '말합니다',
          text: '"올해가 끝나려면 며칠 남았나요?"라는 질문에도 365에서 빼면 바로 답할 수 있습니다.',
          frames: [{ say: '답', at: { ans: on() }, hl: ['ans'] }] },
      ],
      marks: ['ans'],
      mistakes: ['윤년(2028년 등)에는 3월부터 하루를 더해야 합니다.', '"며칠째"와 "며칠 지났나"는 하루 차이입니다. 질문을 정확히 하세요.'],
      patter: '"달력 한 장 없이도 날짜를 셉니다."',
    });
  }

  mindT({
    id: 'blind-spot',
    title: '한쪽 눈으로 보면 사라지는 점',
    en: 'Blind Spot',
    cats: ['착시'],
    level: 1, mins: 3,
    need: '종이에 그린 + 와 ● (8cm 간격)',
    hook: '종이에 그린 까만 점이 마술사의 "주문"에 따라 감쪽같이 사라집니다. 종이를 앞뒤로 움직이기만 했을 뿐입니다.',
    effect: '종이 왼쪽에 +, 오른쪽에 ●를 8cm쯤 떨어뜨려 그립니다. 관객이 왼쪽 눈을 감고 오른쪽 눈으로 +만 보며 종이를 천천히 얼굴 쪽으로 가져오면, 어느 순간 ●가 완전히 사라졌다가 더 가까이 오면 다시 나타납니다.',
    principle: '"맹점"입니다. 눈 안쪽 망막에는 시신경이 빠져나가는 자리가 있는데, 그곳에는 빛을 느끼는 세포가 없습니다. ●의 상이 정확히 그 자리에 맺히면 보이지 않습니다. 평소에는 두 눈이 서로의 맹점을 채워 주고, 뇌가 주변 색으로 빈자리를 메워서 알아채지 못합니다.',
    objs: {
      plus: { k: 'note', txt: '+', x: -0.55, z: 0.0, w: 0.3, h: 0.3, big: true },
      dot: { k: 'note', txt: '●', x: 0.55, z: 0.0, w: 0.3, h: 0.3, big: true },
      eye: note('왼눈 감고, 오른눈으로 + 만 보기', 0, -0.6, { w: 1.0, h: 0.2 }),
      far: note('30cm쯤에서 ● 사라짐', 0, 0.55, { w: 0.7, h: 0.2 }),
    },
    show: [
      { say: '왼쪽 눈을 감고 + 만 보세요.', at: { eye: on() } },
      { say: '종이를 천천히 가까이…', at: {} },
      { say: '점이 사라졌습니다!', at: { dot: { hide: true }, far: on() }, hl: ['plus'] },
    ],
    steps: [
      { t: '그림을 그립니다',
        text: '흰 종이에 왼쪽 +, 오른쪽 ●를 같은 높이에 8cm쯤 떨어뜨려 그립니다.',
        frames: [{ say: '+ 와 ●', at: {}, hl: ['plus', 'dot'] }] },
      { t: '한쪽 눈으로 + 만',
        text: '왼쪽 눈을 감고 오른쪽 눈으로 + 를 계속 바라보게 합니다. ●를 쳐다보면 안 됩니다.',
        tip: '종이를 팔 길이에서 시작해 천천히 얼굴 쪽으로 가져오세요. 보통 25~35cm에서 사라집니다.',
        frames: [{ say: '+ 만 보기', at: { eye: on() }, secret: ['eye'] }] },
      { t: '사라졌다 다시 나타납니다',
        text: '● 가 사라지는 거리를 지나 더 가까이 가져오면 다시 나타납니다. 줄무늬 종이 위에서 하면 빈자리가 줄무늬로 채워지는 것도 볼 수 있습니다.',
        frames: [{ say: '사라짐', at: { eye: { hide: true }, dot: { hide: true }, far: on() }, hl: ['plus'] }] },
    ],
    marks: ['dot'],
    mistakes: ['두 눈을 뜨면 사라지지 않습니다.', '● 를 직접 보면 맹점에서 벗어납니다. + 만 보게 하세요.'],
    patter: '"눈에도 보이지 않는 자리가 있습니다."',
  });

  // ════════ 물건 ════════

  objT({
    id: 'polarized-screen',
    title: '선글라스를 돌리면 까매지는 화면',
    en: 'Polarized Sunglasses',
    cats: ['착시', '셀프워킹'],
    level: 1, mins: 5,
    need: '편광 선글라스, 휴대폰(또는 LCD 계산기)',
    hook: '선글라스를 쓰고 휴대폰 화면을 보다가 고개를 옆으로 기울이자, 밝던 화면이 순식간에 새까맣게 사라집니다.',
    effect: '관객에게 편광 선글라스를 씌우고 휴대폰 화면을 보게 합니다. 선글라스(또는 휴대폰)를 90° 돌리면 화면이 까맣게 되고, 다시 돌리면 밝아집니다. 선글라스 두 개를 겹쳐 돌려도 같은 일이 일어납니다.',
    principle: '"편광"입니다. 빛은 물결처럼 떨리며 나아가는데, 휴대폰 LCD 화면에서 나오는 빛은 한 방향으로만 떨리도록 걸러져 있습니다. 편광 선글라스도 한 방향의 떨림만 통과시킵니다. 두 방향이 같으면 빛이 통과하고, 90° 엇갈리면 빛이 막혀 까맣게 보입니다.',
    objs: {
      phone: { k: 'note', txt: '휴대폰 화면', x: 0.3, z: 0.05, w: 0.6, h: 0.8 },
      dark: note('', 0.3, 0.05, { y: 0.02, w: 0.6, h: 0.8 }),
      gl: { k: 'note', txt: '선글라스', x: -0.55, z: -0.2, w: 0.6, h: 0.22, r: 0 },
      why: note('떨림 방향이 엇갈리면 빛이 막힘', 0, -0.65, { w: 1.0, h: 0.2 }),
    },
    show: [
      { say: '선글라스로 휴대폰 화면을 봅니다.', at: {} },
      { say: '선글라스를 옆으로 돌리면…', at: { gl: { r: 90 } } },
      { say: '화면이 까맣게!', at: { dark: on() }, hl: ['phone', 'gl'] },
    ],
    steps: [
      { t: '편광 선글라스인지 확인',
        text: '모든 선글라스가 편광은 아닙니다. 휴대폰 화면 앞에서 돌려 봐서 어두워지면 편광 선글라스입니다.',
        frames: [{ say: '확인', at: {}, hl: ['gl'] }] },
      { t: '90° 돌립니다',
        text: '선글라스나 휴대폰 중 하나를 천천히 90° 돌립니다. 45°에서는 반쯤 어두워지고 90°에서 가장 까매집니다.',
        tip: '선글라스 두 개를 겹쳐 하나를 돌리면 화면 없이도 까매지는 것을 보여 줄 수 있습니다.',
        frames: [{ say: '편광', at: { why: on(), gl: { r: 90 }, dark: on() }, secret: ['why'] }] },
      { t: '다시 돌려 밝게',
        text: '다시 돌리면 화면이 밝아집니다. 물 위 반사광이 편광 선글라스로 줄어드는 이유도 같은 원리라고 덧붙입니다.',
        frames: [{ say: '다시 밝게', at: { why: { hide: true }, gl: { r: 0 }, dark: { hide: true } }, hl: ['phone'] }] },
    ],
    marks: ['gl'],
    mistakes: ['OLED 화면 휴대폰은 효과가 약할 수 있습니다. LCD 계산기나 모니터로 해 보세요.', '편광이 아닌 선글라스로는 아무 일도 일어나지 않습니다.'],
    patter: '"빛에도 방향이 있습니다."',
  });

  objT({
    id: 'magnet-copper-pipe',
    title: '구리관 속에서 천천히 떨어지는 자석',
    en: "Lenz's Law Magnet Drop",
    cats: ['셀프워킹'],
    level: 1, mins: 10,
    need: '구리관(또는 알루미늄관) 30cm, 강한 네오디뮴 자석, 같은 크기의 쇠붙이(너트 등)',
    hook: '쇠붙이를 구리관에 떨어뜨리면 순식간에 빠져나오는데, 자석을 떨어뜨리면 관 속에서 마치 낙하산을 탄 것처럼 한참 뒤에야 천천히 나옵니다. 구리는 자석에 붙지도 않는데 말입니다.',
    effect: '구리관을 세워 들고 먼저 쇠 너트를 떨어뜨리면 "쑥" 바로 빠집니다. 이번에는 같은 크기의 자석을 떨어뜨리면 관 속에서 몇 초 동안 천천히 내려와 아래로 나옵니다. 자석이 구리관에 붙지 않는다는 것도 보여 줍니다.',
    principle: '"렌츠의 법칙(맴돌이 전류)"입니다. 자석이 구리관 속을 움직이면 관 벽에 빙글빙글 도는 전류가 생기고, 그 전류가 다시 자석의 움직임을 방해하는 자기장을 만듭니다. 그래서 자석이 떨어지려 할수록 브레이크가 걸려 천천히 내려옵니다. 구리는 자석에 붙지 않지만 전기가 잘 통해서 생기는 일입니다.',
    objs: {
      pipe: { k: 'rope', x: 0, z: 0.0, y: 0.3, len: 1.1, r: 90, color: '#b87333' },
      nut: { k: 'coin', x: -0.15, z: -0.6, y: 0.5, s: 0.8 },
      mag: { k: 'coin', x: 0.15, z: -0.6, y: 0.5, s: 0.8, gold: true },
      t1: note('쑥! (0.3초)', -0.75, 0.5, { w: 0.45, h: 0.2 }),
      t2: note('스르르… (3초)', 0.75, 0.5, { w: 0.5, h: 0.2 }),
      why: note('움직이는 자석 → 관에 전류 → 브레이크', 0, -0.65, { w: 1.2, h: 0.2 }),
    },
    show: [
      { say: '쇠 너트를 떨어뜨리면…', at: { nut: { x: 0, z: 0.6, y: 0.05 }, t1: on() } },
      { say: '이번엔 자석을…', at: { mag: { x: 0, z: 0.0, y: 0.3 } } },
      { say: '스르르… 천천히 내려옵니다!', at: { mag: { z: 0.6, y: 0.05, x: 0.05 }, t2: on() }, hl: ['mag'] },
    ],
    steps: [
      { t: '붙지 않음을 보여 줍니다',
        text: '자석을 구리관에 대 보여 붙지 않는다는 것을 확인시킵니다. "자석이 관에 붙어서 느린 게 아닙니다."',
        frames: [{ say: '붙지 않음', at: {}, hl: ['pipe', 'mag'] }] },
      { t: '둘을 차례로 떨어뜨립니다',
        text: '관을 세워 들고 먼저 쇠 너트, 다음에 자석을 떨어뜨립니다. 관 아래를 손바닥으로 받으세요.',
        tip: '자석이 강하고 관 벽이 두꺼울수록, 자석과 관 사이 틈이 좁을수록 더 천천히 떨어집니다.',
        frames: [{ say: '맴돌이 전류', at: { why: on(), nut: { x: 0, z: 0.6, y: 0.05 }, mag: { x: 0, z: 0.0, y: 0.3 } }, secret: ['why'] }] },
      { t: '느린 낙하를 보여 줍니다',
        text: '관 위에서 들여다보면 자석이 관 속에서 천천히 내려가는 모습이 보입니다.',
        frames: [{ say: '천천히', at: { why: { hide: true }, mag: { z: 0.6, y: 0.05, x: 0.05 }, t2: on() }, hl: ['mag'] }] },
    ],
    marks: ['mag'],
    mistakes: ['네오디뮴 자석은 아주 강해서 손가락이 끼면 다칩니다. 두 개를 가까이 두지 마세요.', '플라스틱 관에서는 일어나지 않습니다. 구리나 알루미늄이어야 합니다.'],
    patter: '"이 관 속에는 보이지 않는 낙하산이 있습니다."',
  });
})();
