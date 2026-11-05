// 키프레임으로 적은 마술 10차분: 새 원리 위주.
(function () {
  const L0 = globalThis.Logic;
  const { add, cards } = globalThis.KF;
  const coinT = (t) => add({ deck: 'coin', ...t });
  const mindT = (t) => add({ deck: 'mind', ...t });
  const objT = (t) => add({ deck: 'object', ...t });
  const hwT = (t) => add({ deck: 'hwatu', ...t });
  const cardT = (t) => add(t);
  const hand = (side, x, z, y, o = {}) => ({ k: 'hand', side, x, z, y, ...o });
  const note = (txt, x, z, o = {}) => ({ k: 'note', txt, x, z, hide: true, ...o });
  const on = (o = {}) => ({ hide: false, ...o });

  // ════════ 직감으로 나누기 ════════
  function intuitionTrick({ id, title, en, hw, A, B, leadA, leadB, nameA, nameB, unit }) {
    // A색 4장 → B색 4장 순서로 쌓인 덱. 관객이 고르는 쪽
    const deck = [...A, ...B];
    const choices = ['L', 'R', 'R', 'L', 'R', 'L', 'L', 'R'];
    const half = A.length;
    const sp = L0.intuitionSplit(deck.map((c) => (A.includes(c) ? 'A' : 'B')), choices, half);
    const objs = {
      ...cards(deck, 'd'),
      la1: { k: 'card', id: leadA[0], x: 1.25, z: -0.2, face: true, y: 0.008 },
      lb1: { k: 'card', id: leadB[0], x: 1.25, z: -0.2, face: true, y: 0.024 },
      lb2: { k: 'card', id: leadB[1], x: 1.25, z: -0.2, face: true, y: 0.04 },
      la2: { k: 'card', id: leadA[1], x: 1.25, z: -0.2, face: true, y: 0.056 },
    };
    deck.forEach((c, i) => Object.assign(objs[`d${i}`], { x: 1.25, z: 0.55, y: 0.008 + (deck.length - 1 - i) * 0.016 }));
    const X = { L: -0.55, R: 0.45 };
    const zAt = (k) => -0.72 + k * 0.2;
    // 각 줄에 놓이는 순서대로 자리를 정한다
    const slot = {};
    const count = { L: 0, R: 0 };
    const place = (n, side) => { slot[n] = { x: X[side], z: zAt(count[side]), y: 0.008 + count[side] * 0.004 }; count[side]++; };
    place('la1', 'L'); place('lb1', 'R');
    deck.slice(0, half).forEach((c, i) => place(`d${i}`, choices[i]));
    place('lb2', 'L'); place('la2', 'R');
    deck.slice(half).forEach((c, i) => place(`d${half + i}`, choices[half + i]));
    const pos = (list) => Object.fromEntries(list.map((n) => [n, { ...slot[n], face: n.startsWith('l') }]));
    const dealt1 = deck.slice(0, half).map((c, i) => `d${i}`);
    const dealt2 = deck.slice(half).map((c, i) => `d${half + i}`);
    const leftNames = Object.keys(slot).filter((n) => slot[n].x === X.L);
    const rightNames = Object.keys(slot).filter((n) => slot[n].x === X.R);
    const faceUp = (list) => Object.fromEntries(list.map((n) => [n, { face: true }]));
    // 오른쪽 줄: 두 리더의 자리를 바꾼다
    const swap = { lb1: { ...slot.la2, face: true }, la2: { ...slot.lb1, face: true } };
    const t = {
      id, title, en,
      cats: ['셀프워킹'],
      level: 1, mins: 15,
      need: hw ? '화투 12장 (미리 순서를 맞춘 것)' : `${unit} 12장 (미리 순서를 맞춘 것)`,
      hook: `관객이 뒷면만 보고 "느낌대로" ${nameA}과 ${nameB}로 나눴는데, 뒤집어 보니 하나도 틀리지 않았습니다.`,
      effect: `마술사가 ${nameA} 리더와 ${nameB} 리더 ${unit}를 앞면으로 놓습니다. 관객은 엎어진 ${unit}를 한 장씩 보지 않고 느낌대로 두 리더 아래로 나눕니다. 절반쯤에서 마술사가 "리더를 바꿔 볼까요?" 하고 새 리더를 놓습니다. 끝나고 펼치면 모든 ${unit}가 자기 리더 아래에 정확히 나뉘어 있습니다.`,
      principle: `덱의 위 절반은 모두 ${nameA}, 아래 절반은 모두 ${nameB}입니다. 그래서 앞 절반에서 관객이 어디에 놓든 모두 ${nameA}이고, 뒤 절반은 모두 ${nameB}입니다. 리더를 바꿀 때 왼쪽에는 ${nameB} 리더, 오른쪽에는 ${nameA} 리더를 놓으면, 왼쪽 줄은 저절로 다 맞습니다. 오른쪽 줄은 ${nameA}들 위에 ${nameB} 리더가, ${nameB}들 위에 ${nameA} 리더가 있는 꼴이라, 펼칠 때 두 리더의 자리만 바꿔 놓습니다. 리더는 처음부터 앞면이라 관객은 그 순서를 기억하지 못합니다.`,
      objs,
      show: [
        { say: `${nameA} 리더와 ${nameB} 리더입니다.`, at: pos(['la1', 'lb1']) },
        { say: '보지 말고 느낌대로 왼쪽, 오른쪽에 놓으세요.', at: pos(dealt1) },
        { say: '리더를 바꿔 보겠습니다.', at: pos(['lb2', 'la2']) },
        { say: '나머지도 느낌대로.', at: pos(dealt2) },
        { say: '왼쪽 줄을 뒤집으면… 모두 맞습니다.', at: faceUp(leftNames) },
        { say: '오른쪽 줄도 모두 맞습니다!', at: { ...faceUp(rightNames), ...swap }, hl: [...dealt1, ...dealt2] },
      ],
      steps: [
        { t: '덱을 색깔별로 나눠 둡니다',
          text: `미리 위 절반은 ${nameA}, 아래 절반은 ${nameB}만 오도록 쌓아 둡니다. 리더 ${unit} 네 장은 따로 앞면으로 둡니다.`,
          frames: [{ say: `위 절반 ${nameA}, 아래 절반 ${nameB}`, at: faceUp(deck.map((c, i) => `d${i}`)), secret: deck.map((c, i) => `d${i}`) }] },
        { t: '앞 절반: 어디에 놓아도 같은 색',
          text: `관객이 왼쪽, 오른쪽 아무 데나 놓게 합니다. 앞 절반은 모두 ${nameA}입니다.`,
          frames: [{ say: '앞 절반', at: pos(['la1', 'lb1', ...dealt1]), secret: dealt1 }] },
        { t: '리더를 "바꿔서" 놓습니다',
          text: `"이번엔 반대로 해 볼까요?" 하며 왼쪽 줄에는 ${nameB} 리더, 오른쪽 줄에는 ${nameA} 리더를 놓습니다. 그다음 뒤 절반(${nameB})을 나누게 합니다.`,
          tip: '리더를 바꾸는 이유를 말하지 말고 자연스럽게 "한 번 섞어 보죠"처럼 넘어가세요.',
          frames: [{ say: '왼쪽 B, 오른쪽 A', at: pos(['lb2', 'la2', ...dealt2]), secret: ['lb2', 'la2'] }] },
        { t: '오른쪽 줄은 리더만 바꿔 펼칩니다',
          text: `왼쪽 줄은 그대로 뒤집습니다. 오른쪽 줄은 리더 두 장을 집어 들면서 서로 자리를 바꿔 내려놓고 뒤집습니다. 그러면 오른쪽도 모두 맞습니다.`,
          frames: [{ say: '왼쪽 그대로', at: { ...pos([...leftNames, ...rightNames]), ...faceUp(leftNames) } }, { say: '오른쪽은 리더 자리 바꿈', at: { ...faceUp(rightNames), ...swap }, secret: ['lb1', 'la2'] }] },
      ],
      marks: ['lb2', 'la2'],
      labels3d: [{ id: 'la2', text: '바꿔 놓는 리더' }],
      mistakes: ['리더를 바꿀 때 순서를 거꾸로 놓으면 왼쪽 줄이 틀립니다. 왼쪽에는 늘 뒤 절반 색의 리더입니다.', '덱 가운데를 정확히 알아야 합니다. 장수를 세면서 나누게 하세요.'],
      patter: '"눈은 속아도 손끝은 속지 않습니다."',
    };
    if (!sp.leftOk || !sp.rightOk) throw new Error(`${id} 나누기 계산 틀림`);
    return hw ? hwT(t) : cardT(t);
  }
  intuitionTrick({ id: 'intuition-split', title: '느낌대로 나누는 빨강 검정', en: 'Intuition Color Split', A: ['3H', '9D', '6H', 'JD'], B: ['5S', 'QC', '2S', '8C'], leadA: ['KH', 'KD'], leadB: ['KS', 'KC'], nameA: '빨강', nameB: '검정', unit: '카드' });
  intuitionTrick({ id: 'hw-intuition-split', title: '느낌대로 나누는 그림패와 피', en: 'Hwatu Intuition Split', hw: true, A: ['H2Y', 'H4T', 'H5Y', 'H6T'], B: ['H2P', 'H4Q', 'H5P', 'H6Q'], leadA: ['H1G', 'H3G'], leadB: ['H1P', 'H3P'], nameA: '그림패', nameB: '피', unit: '패' });

  // ════════ 도미노 사슬 ════════
  {
    const removed = [1, 3];
    const tiles = L0.dominoSet(4).filter(([a, b]) => !(a === removed[0] && b === removed[1]));
    const chain = L0.dominoChain(tiles);
    const key = (a, b) => `t${Math.min(a, b)}${Math.max(a, b)}`;
    const objs = {};
    tiles.forEach(([a, b], i) => { objs[key(a, b)] = { k: 'note', txt: `${a}|${b}`, x: -1.2 + (i % 7) * 0.36, z: 0.45 + Math.floor(i / 7) * 0.26, w: 0.3, h: 0.2 }; });
    objs.env = { k: 'note', txt: '봉투', x: 1.15, z: -0.55, w: 0.42, h: 0.3 };
    objs.pred = note(`${removed[0]}과 ${removed[1]}`, 1.15, -0.55, { w: 0.42, h: 0.3, big: true });
    objs.pocket = note(`${removed[0]}|${removed[1]}\n(주머니)`, 1.2, 0.0, { w: 0.42, h: 0.3 });
    // 사슬을 뱀 모양으로 놓는다: 5개씩 세 줄
    const chainPos = (k, [a, b]) => {
      const row = Math.floor(k / 5), j = k % 5;
      const col = row % 2 ? 4 - j : j;
      return { [key(a, b)]: { x: -0.95 + col * 0.42, z: -0.6 + row * 0.3 } };
    };
    // 3D에서도 같은 글자가 보이도록, 처음부터 사슬에 놓일 방향으로 적어 둔다
    chain.forEach(([a, b], k) => { objs[key(a, b)].txt = Math.floor(k / 5) % 2 ? `${b}|${a}` : `${a}|${b}`; });
    const build = (from, to) => Object.assign({}, ...chain.slice(from, to).map((d, k) => chainPos(from + k, d)));
    const ends = [key(...chain[0]), key(...chain.at(-1))];
    mindT({
      id: 'domino-chain',
      title: '도미노 사슬의 두 끝',
      en: 'Domino Chain Prediction',
      cats: ['수학 원리', '셀프워킹'],
      level: 1, mins: 10,
      need: '도미노 한 벌 (또는 종이에 0|0~4|4를 적은 15장)',
      hook: '관객이 도미노를 마음대로 이어 긴 사슬을 만들었는데, 사슬 양 끝의 숫자가 봉투 속 예언과 같습니다.',
      effect: `도미노를 섞어 관객에게 줍니다. 관객은 같은 숫자끼리 맞닿게 마음대로 이어 한 줄 사슬을 만듭니다. 다 이으면 사슬 양 끝의 숫자는 ${removed[0]}과 ${removed[1]}. 봉투 속 예언에도 "${removed[0]}과 ${removed[1]}"이라고 적혀 있습니다.`,
      principle: `0부터 4까지 숫자가 있는 도미노 한 벌(15개)에서는 각 숫자가 짝수 번 나와서, 모두 이으면 고리처럼 끝과 끝이 같은 숫자로 맞물립니다. 마술사가 미리 ${removed[0]}|${removed[1]} 하나를 몰래 빼 두면 그 고리가 그 자리에서 끊어지므로, 사슬을 어떻게 이어도 두 끝은 반드시 ${removed[0]}과 ${removed[1]}입니다. 오일러가 밝힌 "한붓그리기"의 원리입니다.`,
      objs,
      show: [
        { say: '도미노를 섞었습니다. 같은 숫자끼리 마음대로 이어 보세요.', at: {} },
        { say: '이어 가고…', at: build(0, 5) },
        { say: '계속…', at: build(5, 10) },
        { say: '다 이었습니다.', at: build(10, 14) },
        { say: `양 끝은 ${removed[0]}과 ${removed[1]}. 봉투를 열어 보세요.`, at: { env: { hide: true }, pred: on() }, hl: [...ends, 'pred'] },
      ],
      steps: [
        { t: '한 개를 몰래 뺍니다',
          text: `공연 전에 ${removed[0]}|${removed[1]} 도미노 하나를 주머니에 넣고, 봉투에 "${removed[0]}과 ${removed[1]}"이라고 적어 둡니다. 쌍둥이(같은 숫자 두 개)가 아닌 것이면 어느 것이든 됩니다.`,
          frames: [{ say: '빠진 하나', at: { pocket: on() }, secret: ['pocket'] }] },
        { t: '관객이 마음대로 잇게 합니다',
          text: '같은 숫자끼리 맞닿게만 하면 어떤 순서로 이어도 됩니다. 마술사는 손대지 않습니다.',
          frames: [{ say: '자유롭게 잇기', at: build(0, 14) }] },
        { t: '끝은 정해져 있습니다',
          text: `각 숫자가 짝수 번 나오는 한 벌은 고리가 되는데, 하나를 뺐으니 그 자리에서 끊긴 사슬이 됩니다. 두 끝은 뺀 도미노의 두 숫자입니다.`,
          tip: '사슬이 막혀 더 이을 수 없는 것처럼 보이면, 중간을 떼어 다른 곳에 끼워도 된다고 알려 주세요.',
          frames: [{ say: '끝 = 뺀 도미노의 숫자', at: { env: { hide: true }, pred: on() }, hl: ends, secret: ['pocket'] }] },
      ],
      marks: ends,
      mistakes: ['쌍둥이 도미노(2|2 같은 것)를 빼면 고리가 끊기지 않아 예언이 맞지 않습니다.', '한 벌에서 다른 도미노가 빠져 있으면 실패합니다. 미리 개수를 세어 두세요.'],
      patter: '"아무리 자유롭게 골라도 끝은 이미 정해져 있습니다."',
    });
  }

  // ════════ 37 심리 강요 ════════
  {
    const lines = [
      ['① 1~50 사이 두 자리 수', '1부터 50 사이의 두 자리 수를 생각하세요.'],
      ['② 두 숫자 모두 홀수', '두 숫자가 모두 홀수여야 합니다.'],
      ['③ 두 숫자는 서로 다르게', '두 숫자는 서로 달라야 합니다. 11은 안 됩니다.'],
    ];
    const objs = Object.fromEntries(lines.map(([txt], i) => [`l${i}`, note(txt, -0.4, -0.6 + i * 0.32, { w: 1.3, h: 0.24 })]));
    objs.env = { k: 'note', txt: '봉투', x: 1.0, z: 0.0, w: 0.5, h: 0.32 };
    objs.pred = note('37', 1.0, 0.0, { w: 0.5, h: 0.4, big: true });
    objs.alt = note('35면 "거의 맞혔네요"', -0.4, 0.55, { w: 1.3, h: 0.24 });
    mindT({
      id: 'think-37',
      title: '조건을 붙이면 모두 37',
      en: 'Psychological Force 37',
      cats: ['셀프워킹'],
      level: 1, mins: 5,
      need: '종이, 봉투',
      hook: '관객이 조건에 맞는 수를 "자유롭게" 골랐는데, 봉투에는 미리 그 수가 적혀 있습니다.',
      effect: '1~50 사이에서 두 숫자가 모두 홀수이고 서로 다른 두 자리 수를 생각하게 합니다. 봉투를 열면 "37"이라고 적혀 있습니다.',
      principle: '조건을 붙이면 고를 수 있는 수가 13, 15, 17, 19, 31, 35, 37, 39 여덟 개로 줄어듭니다. 그중 사람들은 "너무 뻔한" 13·15 같은 수나 5가 들어간 수를 피하고, 가장 "무작위해 보이는" 37을 가장 많이 고릅니다. 수학이 아니라 심리라서 가끔 빗나갑니다(다음으로 많은 것은 35).',
      objs,
      show: [
        ...lines.map(([, say], i) => ({ say, at: { [`l${i}`]: on() } })),
        { say: '정했으면 말해 주세요. 37? 봉투를 열어 보세요.', at: { env: { hide: true }, pred: on() }, hl: ['pred'] },
      ],
      steps: [
        { t: '조건으로 범위를 좁힙니다',
          text: '1~50, 두 자리, 두 숫자 모두 홀수, 서로 다름. 이 조건이면 13, 15, 17, 19, 31, 35, 37, 39만 남습니다.',
          frames: [{ say: '남는 수는 여덟 개', at: { l0: on(), l1: on(), l2: on() }, secret: ['l1', 'l2'] }] },
        { t: '빨리 말하게 합니다',
          text: '조건을 빠르게 말하고 "바로 떠오른 수"를 고르게 합니다. 오래 생각할수록 예상에서 벗어납니다.',
          tip: '말투를 가볍게 하세요. 시험 문제처럼 느끼면 일부러 이상한 수를 고릅니다.',
          frames: [{ say: '바로 떠오른 수', at: { pred: on(), env: { hide: true } }, hl: ['pred'] }] },
        { t: '빗나갔을 때의 대비',
          text: '35라고 하면 "숫자 하나만 빼고 맞혔네요"라고 웃으며 넘깁니다. 이 마술은 여러 마음 읽기 중 하나로 섞어 하는 것이 좋습니다.',
          frames: [{ say: '빗나가도 웃으며', at: { alt: on() }, secret: ['alt'] }] },
      ],
      marks: ['pred'],
      mistakes: ['이 마술은 늘 맞지 않습니다. 맞으면 크게, 틀리면 가볍게 넘기세요.', '같은 사람에게 두 번 하면 안 됩니다.'],
      patter: '"아무 수나 고르셔도 됩니다. 단, 조건이 세 개 있습니다."',
    });
  }

  // ════════ 동전 ════════

  {
    const xs = [-0.8, -0.4, 0, 0.4, 0.8];
    const objs = Object.fromEntries(xs.map((x, i) => [`c${i}`, { k: 'coin', x, z: 0.1 }]));
    objs.S = hand('L', -0.3, 0.6, 0.25, { hide: true });
    objs.R = hand('R', 1.1, -0.5, 0.35, { palm: 'down' });
    objs.away = note('마술사는 뒤돌아 있음', 0.6, -0.6, { w: 0.9, h: 0.22 });
    const mixed = { c0: { x: 0.4 }, c1: { x: -0.8 }, c2: { x: 0.8 }, c3: { x: 0 }, c4: { x: -0.4 } };
    coinT({
      id: 'warm-coin',
      title: '관객이 쥐었던 동전 찾기',
      en: 'The Warm Coin',
      cats: ['셀프워킹'],
      level: 1, mins: 5,
      need: '같은 동전 5개',
      hook: '마술사가 뒤돌아 있는 사이 관객이 동전 하나를 골라 쥐었다가 다시 섞었는데, 마술사는 그 동전을 찾아냅니다.',
      effect: '테이블에 같은 동전 다섯 개를 놓습니다. 마술사가 뒤돌아 있는 동안 관객은 하나를 골라 주먹에 꼭 쥐고 그 동전을 "마음에 새깁니다". 다시 내려놓고 섞은 뒤 마술사가 돌아서서 동전들을 만져 보더니, 관객이 쥐었던 동전을 집어 냅니다.',
      principle: '체온입니다. 금속은 열을 빨리 받아들여, 주먹에 30초쯤 쥐고 있던 동전은 다른 동전보다 확실히 따뜻합니다. 마술사는 손등이나 손목 안쪽처럼 온도에 예민한 곳으로 동전을 하나씩 대 봅니다.',
      objs,
      show: [
        { say: '뒤돌아 있을 테니 하나를 골라 꼭 쥐세요.', at: { away: on() } },
        { say: '그 동전을 마음에 새기세요. 30초 동안.', at: { c2: { hide: true }, S: on({ closed: true }) } },
        { say: '내려놓고 섞어 주세요.', at: { c2: { hide: false }, S: { hide: true }, ...mixed } },
        { say: '하나씩 만져 보면…', at: { away: { hide: true }, R: { x: 0.4, z: 0.1, y: 0.2 } } },
        { say: '이것입니다.', at: { R: { x: 0.8, z: 0.1, y: 0.2 }, c2: { y: 0.3 } }, hl: ['c2'] },
      ],
      steps: [
        { t: '오래 쥐게 합니다',
          text: '"동전에 마음을 새기세요"라며 주먹에 꼭 쥔 채 30초쯤 기다리게 합니다. 이 시간이 동전을 따뜻하게 합니다.',
          tip: '추운 날이나 동전이 차가울수록 차이가 큽니다.',
          frames: [{ say: '체온이 옮겨 감', at: { c2: { hide: true }, S: on({ closed: true }) }, secret: ['S'] }] },
        { t: '섞게 합니다',
          text: '동전을 내려놓고 섞게 합니다. 오래 기다리면 식으니 바로 돌아섭니다.',
          frames: [{ say: '섞어도 따뜻함은 남음', at: { c2: { hide: false }, S: { hide: true }, ...mixed }, secret: ['c2'] }] },
        { t: '손등으로 온도를 느낍니다',
          text: '"기운을 읽는다"며 손가락 끝이나 손등을 동전 위에 하나씩 대 봅니다. 가장 따뜻한 동전이 관객의 동전입니다.',
          frames: [{ say: '가장 따뜻한 동전', at: { R: { x: 0.8, z: 0.1, y: 0.2 }, c2: { y: 0.3 } }, hl: ['c2'] }] },
      ],
      marks: ['c2'],
      mistakes: ['관객이 동전을 짧게 쥐면 차이가 작습니다. 30초는 쥐게 하세요.', '모든 동전을 마술사 손으로 먼저 만지면 안 됩니다.'],
      patter: '"동전은 주인의 마음을 기억합니다."',
    });
  }

  coinT({
    id: 'sleeve-vanish',
    title: '소매 속으로 사라지는 동전',
    en: 'Sleeve Vanish',
    cats: ['손기술'],
    level: 2, mins: 60,
    need: '동전 1개, 소매가 있는 옷',
    hook: '오른손 동전을 왼손으로 던졌는데, 왼손에도 오른손에도 없습니다.',
    effect: '오른손 손바닥 위의 동전을 보여 주고 왼손으로 던지는 시늉을 합니다. 왼손을 펴면 비어 있고, 오른손도 비어 있습니다.',
    principle: '"슬리빙"이라는 기술입니다. 팔꿈치를 굽혀 손을 조금 들고, 손을 앞으로 휙 내밀었다가 멈추는 순간 손바닥의 동전을 놓으면 동전이 팔 쪽으로 미끄러져 소매 속으로 들어갑니다. 손이 앞으로 가는데 동전은 뒤로 가니, 관객의 눈은 손을 따라갑니다.',
    objs: {
      L: hand('L', -0.5, 0.15, 0.3),
      R: hand('R', 0.5, 0.15, 0.3),
      coin: { k: 'coin', x: 0.5, z: 0.12, y: 0.34 },
      sleeve: note('소매', 1.15, 0.5, { w: 0.35, h: 0.2 }),
    },
    show: [
      { say: '동전 하나입니다.', at: {} },
      { say: '왼손으로 던집니다.', at: { R: { x: 0.15, z: 0.1, closed: true }, L: { closed: true }, coin: { hide: true, x: 1.15, z: 0.5 } } },
      { say: '왼손은… 비었습니다.', at: { L: { closed: false } } },
      { say: '오른손도 비었습니다.', at: { R: { x: 0.5, closed: false } }, hl: ['L', 'R'] },
    ],
    steps: [
      { t: '팔꿈치를 굽혀 손을 듭니다',
        text: '오른손 손바닥에 동전을 올리고 팔꿈치를 굽혀 손을 가슴 높이로 듭니다. 손끝이 조금 위를 향하면 소매 입구가 아래를 봅니다.',
        frames: [{ say: '소매 입구가 가까이', at: { sleeve: on() }, secret: ['sleeve'] }] },
      { t: '앞으로 내밀며 놓습니다',
        text: '왼손으로 던지는 것처럼 오른손을 앞으로 휙 내밀었다가 멈춥니다. 멈추기 직전 손바닥을 살짝 기울이면 동전이 손목 쪽으로 미끄러져 소매 속으로 들어갑니다.',
        tip: '처음엔 소매가 넉넉한 옷으로 연습하세요. 동전이 팔꿈치까지 내려가 소리 나지 않게 팔을 약간 굽힌 채로 둡니다.',
        frames: [{ say: '동전은 소매로', at: { sleeve: on(), R: { x: 0.15, z: 0.1, closed: true }, coin: { x: 1.15, z: 0.5, hide: false } }, secret: ['coin'] }] },
      { t: '두 손을 보여 줍니다',
        text: '왼손을 천천히 펴고, 오른손도 폅니다. 동전은 팔을 내릴 때 소매에서 꺼내 주머니로 보냅니다.',
        frames: [{ say: '두 손 모두 빔', at: { L: { closed: false }, R: { x: 0.5, closed: false } }, hl: ['L', 'R'], secret: ['coin'] }] },
    ],
    marks: ['coin'],
    mistakes: ['반팔 옷에서는 할 수 없습니다.', '팔을 곧게 내리면 동전이 소매 밖으로 떨어집니다.'],
    patter: '"동전은 날아가는 도중 생각이 바뀌었습니다."',
  });

  {
    const tri = L0.coinTriangle();
    const d = 0.32, z0 = -0.65;
    const P = ([x, y]) => ({ x: x * d, z: z0 + y * d });
    const objs = Object.fromEntries(tri.start.map((p, i) => [`c${i}`, { k: 'coin', ...P(p) }]));
    const mv = (k) => { const [i, p] = tri.moves[k]; return { [`c${i}`]: P(p) }; };
    const moved = tri.moves.map(([i]) => `c${i}`);
    coinT({
      id: 'coin-triangle',
      title: '세 개만 옮겨 뒤집는 동전 삼각형',
      en: 'Coin Triangle Flip',
      cats: ['수학 원리', '셀프워킹'],
      level: 1, mins: 5,
      need: '동전 10개',
      hook: '동전 10개로 만든 삼각형을 단 세 개만 옮겨 거꾸로 뒤집습니다.',
      effect: '위에서부터 1, 2, 3, 4개로 동전 삼각형을 만들고 "동전 세 개만 옮겨서 삼각형을 거꾸로 만들어 보세요"라고 합니다. 관객이 고민하는 동안 마술사는 세 번만에 뒤집어 보입니다.',
      principle: '삼각형 가운데에 있는 일곱 개(둘째 줄 2개, 셋째 줄 3개, 넷째 줄 가운데 2개)는 이미 뒤집힌 삼각형의 일부입니다. 그래서 꼭짓점 세 개만 옮기면 됩니다. 맨 위 동전을 맨 아래로, 맨 아래 줄 양 끝 동전을 둘째 줄 양 끝으로 옮깁니다.',
      objs,
      show: [
        { say: '동전 삼각형입니다. 세 개만 옮겨 거꾸로 만들 수 있을까요?', at: {} },
        { say: '맨 위를 맨 아래로,', at: mv(0), hl: [moved[0]] },
        { say: '왼쪽 아래 끝을 둘째 줄 왼쪽으로,', at: mv(1), hl: [moved[1]] },
        { say: '오른쪽 아래 끝을 둘째 줄 오른쪽으로. 뒤집혔습니다!', at: mv(2), hl: moved },
      ],
      steps: [
        { t: '가운데 일곱 개는 그대로',
          text: '삼각형 가운데 일곱 개는 이미 뒤집힌 삼각형 모양입니다. 꼭짓점 세 개만 바꾸면 됩니다.',
          frames: [{ say: '움직일 것은 꼭짓점 셋', at: {}, secret: moved }] },
        { t: '맨 위를 맨 아래로',
          text: '맨 위 꼭짓점 동전을 맨 아래 줄 아래 가운데로 옮깁니다.',
          frames: [{ say: '① 꼭짓점을 아래로', at: mv(0), hl: [moved[0]] }] },
        { t: '아래 양 끝을 위로',
          text: '맨 아래 줄 양 끝의 동전을 둘째 줄 양옆에 붙입니다. 이제 위에서부터 4, 3, 2, 1개입니다.',
          tip: '관객에게 먼저 실컷 시도하게 한 뒤 보여 주세요. 답을 보고 나면 다들 "아!" 합니다.',
          frames: [{ say: '② ③ 양 끝을 위로', at: { ...mv(1), ...mv(2) }, hl: moved }] },
      ],
      marks: moved,
      mistakes: ['동전 간격이 고르지 않으면 뒤집힌 모양이 잘 보이지 않습니다.'],
      patter: '"삼각형은 사실 처음부터 거꾸로 서 있었습니다."',
    });
  }

  // ════════ 물리·도구 마술 ════════

  objT({
    id: 'inertia-coin',
    title: '카드를 튕기면 컵에 쏙',
    en: 'Inertia Coin Drop',
    cats: ['수학 원리'],
    level: 1, mins: 5,
    need: '유리컵, 엽서나 카드 한 장, 동전',
    hook: '컵 위 엽서에 올려 둔 동전을, 엽서만 튕겨 내자 동전이 컵 속으로 쏙 떨어집니다.',
    effect: '유리컵 위에 엽서를 덮고 그 가운데에 동전을 올립니다. 손가락으로 엽서 옆을 세게 튕기면 엽서만 날아가고 동전은 그대로 컵 안으로 떨어집니다.',
    principle: '관성입니다. 가만히 있던 물체는 계속 가만히 있으려고 합니다. 엽서를 아주 빠르게 튕기면 엽서와 동전 사이의 마찰이 동전을 옆으로 끌고 갈 시간이 없어서, 동전은 제자리에 남았다가 받침이 사라지자 아래로 떨어집니다.',
    objs: {
      glass: { k: 'glass', x: 0, z: 0.0 },
      card: { k: 'note', txt: '엽서', x: 0, z: 0.0, y: 0.33, w: 0.46, h: 0.34 },
      coin: { k: 'coin', x: 0, z: 0.0, y: 0.35 },
      R: hand('R', -0.65, 0.05, 0.33, { palm: 'down' }),
    },
    show: [
      { say: '컵 위 엽서에 동전을 올립니다.', at: {} },
      { say: '엽서 옆을 세게 튕기면…', at: { R: { x: -0.38 }, card: { x: 1.15, y: 0.008, r: 25 } } },
      { say: '동전은 컵 속으로!', at: { coin: { y: 0.04 } }, hl: ['coin'] },
    ],
    steps: [
      { t: '동전을 컵 입구 한가운데에',
        text: '엽서를 컵 위에 덮고, 동전을 컵 입구 바로 위 한가운데에 올립니다.',
        frames: [{ say: '입구 한가운데', at: {}, secret: ['coin'] }] },
      { t: '수평으로 빠르게 튕깁니다',
        text: '가운뎃손가락을 엄지에 걸었다가 엽서 옆 가장자리를 수평으로 세게 튕깁니다. 위로 쳐 올리면 동전도 함께 튑니다.',
        tip: '천천히 밀면 동전이 엽서와 함께 갑니다. 빠를수록 잘 됩니다.',
        frames: [{ say: '엽서만 날아감', at: { R: { x: -0.38 }, card: { x: 1.15, y: 0.008, r: 25 } }, secret: ['card'] }] },
      { t: '동전이 떨어집니다',
        text: '동전은 제자리에 남았다가 컵 안으로 떨어집니다. 동전 대신 달걀과 물컵으로 하는 큰 버전도 있습니다(꼭 어른과 함께).',
        frames: [{ say: '관성', at: { coin: { y: 0.04 } }, hl: ['coin'] }] },
    ],
    marks: ['coin'],
    mistakes: ['엽서가 미끄러운 코팅지면 더 잘 됩니다.', '컵이 가벼우면 함께 넘어지니 무거운 컵을 쓰세요.'],
    patter: '"동전은 게을러서 움직이기 싫어합니다."',
  });

  objT({
    id: 'floating-cup',
    title: '두 손 사이에 뜨는 컵',
    en: 'Floating Cup',
    cats: ['손기술'],
    level: 1, mins: 15,
    need: '종이컵 (뒤에 작은 구멍 하나)',
    hook: '두 손을 컵 양옆에 대고 살살 떼자 종이컵이 공중에 둥실 떠오릅니다.',
    effect: '종이컵을 두 손바닥으로 양옆에서 감싸 듭니다. 주문을 걸고 손가락을 조금씩 펴면 컵이 손에 닿지 않은 채 공중에서 오르내립니다.',
    principle: '컵 뒤(마술사 쪽)에 엄지가 들어갈 만한 구멍을 미리 뚫어 둡니다. 두 손으로 컵을 감싸는 동안 한쪽 엄지를 구멍에 끼우면 컵이 엄지에 걸려 있게 됩니다. 관객 쪽에서는 손바닥과 손가락만 보이니 컵이 떠 있는 것 같습니다.',
    objs: {
      cup: { k: 'cup', down: false, x: 0, z: 0.0, y: 0.3 },
      L: hand('L', -0.3, 0.0, 0.3, { palm: 'front' }),
      R: hand('R', 0.3, 0.0, 0.3, { palm: 'front' }),
      hole: note('뒤쪽 구멍 + 엄지', 0, -0.55, { w: 0.8, h: 0.22 }),
    },
    show: [
      { say: '빈 종이컵입니다.', at: {} },
      { say: '손을 살짝 떼면…', at: { L: { x: -0.4 }, R: { x: 0.4 } } },
      { say: '떠오릅니다.', at: { cup: { y: 0.55 }, L: { y: 0.55 }, R: { y: 0.55 } }, hl: ['cup'] },
      { say: '내려옵니다.', at: { cup: { y: 0.3 }, L: { y: 0.3, x: -0.3 }, R: { y: 0.3, x: 0.3 } } },
    ],
    steps: [
      { t: '컵 뒤에 구멍을 뚫습니다',
        text: '종이컵의 마술사 쪽 옆면, 가운데보다 조금 아래에 엄지가 들어갈 크기의 구멍을 뚫어 둡니다.',
        frames: [{ say: '구멍은 마술사 쪽', at: { hole: on() }, secret: ['hole', 'cup'] }] },
      { t: '감싸면서 엄지를 넣습니다',
        text: '두 손으로 컵을 감싸 들 때 오른손 엄지를 구멍에 끼웁니다. 다른 손가락은 모두 컵에서 떼어 펴 보입니다.',
        tip: '관객이 정면에만 있을 때 하세요. 옆이나 뒤에서 보면 엄지가 보입니다.',
        frames: [{ say: '엄지 하나로 듦', at: { hole: on(), L: { x: -0.4 }, R: { x: 0.4 } }, secret: ['hole'] }] },
      { t: '손을 함께 움직입니다',
        text: '두 손을 같은 높이로 천천히 올렸다 내리면 컵이 떠다니는 것처럼 보입니다. 끝나면 손을 모아 컵을 쥐고 구겨 버립니다.',
        frames: [{ say: '함께 오르내림', at: { cup: { y: 0.55 }, L: { y: 0.55 }, R: { y: 0.55 } }, hl: ['cup'], secret: ['hole'] }] },
    ],
    marks: ['cup'],
    mistakes: ['컵을 관객에게 건네면 구멍이 보입니다. 끝나면 구겨서 치우세요.', '손이 따로 움직이면 엄지가 드러납니다.'],
    patter: '"이 컵은 중력보다 제 손을 더 좋아합니다."',
  });

  objT({
    id: 'dry-tissue',
    title: '물속에서도 젖지 않는 휴지',
    en: 'Dry Tissue Under Water',
    cats: ['수학 원리'],
    level: 1, mins: 5,
    need: '유리컵, 휴지, 물을 담은 넓은 그릇',
    hook: '휴지를 넣은 컵을 물속에 푹 담갔다 꺼냈는데, 휴지가 바싹 말라 있습니다.',
    effect: '휴지를 구겨 유리컵 바닥에 꼭 끼워 넣습니다. 컵을 거꾸로 세워 그대로 물그릇에 끝까지 담갔다가 똑바로 꺼냅니다. 휴지를 꺼내 보면 전혀 젖지 않았습니다.',
    principle: '컵 안의 공기가 물을 막습니다. 컵을 기울이지 않고 똑바로 누르면 공기가 빠져나갈 곳이 없어서, 물은 컵 입구 근처까지만 조금 들어오고 휴지가 있는 바닥까지는 올라가지 못합니다.',
    objs: {
      bowl: { k: 'note', txt: '물그릇', x: 0, z: 0.1, w: 1.1, h: 0.75 },
      glass: { k: 'glass', x: -0.95, z: -0.4, flip: false },
      tissue: { k: 'note', txt: '휴지', x: -0.95, z: -0.4, y: 0.06, w: 0.22, h: 0.16 },
    },
    show: [
      { say: '컵 바닥에 휴지를 끼웁니다.', at: {} },
      { say: '거꾸로 뒤집어 물속에 담급니다.', at: { glass: { x: 0, z: 0.1, flip: true }, tissue: { x: 0, z: 0.1, y: 0.28 } } },
      { say: '똑바로 꺼내면…', at: { glass: { x: -0.95, z: -0.4, flip: false }, tissue: { x: -0.95, z: -0.4, y: 0.06 } } },
      { say: '휴지는 말라 있습니다.', at: { tissue: { x: -0.45, z: -0.55, y: 0.008 } }, hl: ['tissue'] },
    ],
    steps: [
      { t: '휴지가 빠지지 않게 끼웁니다',
        text: '휴지를 뭉쳐 컵 바닥에 꼭 끼웁니다. 뒤집었을 때 떨어지지 않아야 합니다.',
        frames: [{ say: '바닥에 꼭', at: {}, secret: ['tissue'] }] },
      { t: '똑바로 담급니다',
        text: '컵을 거꾸로 뒤집어 기울이지 않고 똑바로 물에 누릅니다. 공기가 갇혀 물이 휴지까지 오지 못합니다.',
        tip: '기울이면 공기 방울이 빠져나가고 그 자리에 물이 들어옵니다.',
        frames: [{ say: '공기가 물을 막음', at: { glass: { x: 0, z: 0.1, flip: true }, tissue: { x: 0, z: 0.1, y: 0.28 } }, secret: ['glass'] }] },
      { t: '똑바로 꺼냅니다',
        text: '넣을 때와 똑같이 기울이지 않고 꺼낸 뒤, 휴지를 꺼내 관객에게 만져 보게 합니다.',
        frames: [{ say: '말라 있음', at: { glass: { x: -0.95, z: -0.4, flip: false }, tissue: { x: -0.45, z: -0.55, y: 0.008 } }, hl: ['tissue'] }] },
    ],
    marks: ['tissue'],
    mistakes: ['그릇이 얕으면 효과가 작습니다. 컵이 다 잠길 만큼 깊은 그릇을 쓰세요.', '꺼낼 때 컵 입구의 물방울이 휴지에 닿지 않게 바로 뒤집지 마세요.'],
    patter: '"이 컵 안에는 보이지 않는 우산이 있습니다."',
  });
})();
