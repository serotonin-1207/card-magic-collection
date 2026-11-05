// 키프레임으로 적은 마술 33차분: 새 원리 위주.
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

  // ════════ 떨어지는 덱에서 한 장만 붙잡기 ════════
  function dropCatch({ id, title, en, hw, sel, ids, unit }) {
    const n = ids.length;
    const dy = 0.016;
    const H = { x: 0, z: -0.35 };
    const objs = {};
    ids.forEach((c, i) => { objs[`d${i}`] = { k: 'card', id: c, ...H, y: 0.5 + (n - 1 - i) * dy, face: false }; });
    objs.s = { k: 'card', id: sel, ...H, y: 0.5 - dy, face: false };
    objs.R = hand('R', 0.05, -0.55, 0.62, { palm: 'down', s: 0.85 });
    const fall = Object.fromEntries(ids.map((_, i) => [`d${i}`, { x: -0.6 + (i % 4) * 0.4 + (i * 0.07), z: 0.35 + Math.floor(i / 4) * 0.25, y: 0.008 + i * 0.002, r: (i * 37) % 60 - 30 }]));
    objs.grip = note(`관객 ${unit}를 맨 아래로, 엄지와 손가락 끝으로 그 한 장만 꽉`, 0, 0.8, { w: 1.5, h: 0.2 });
    const t = {
      id, title, en,
      cats: ['손기술'],
      level: 2, mins: 40,
      need: `${unit} 한 벌`,
      hook: `덱을 위에서 바닥으로 우수수 떨어뜨렸는데, 마술사 손가락에 딱 한 장만 걸려 남습니다. 바로 관객이 고른 ${unit}입니다.`,
      effect: `관객의 ${unit}를 덱에 넣어 섞습니다. 마술사는 덱의 긴 쪽 양 끝을 엄지와 손가락으로 위에서 쥐고 테이블 위에서 손을 놓습니다. ${unit}가 우수수 쏟아지는데, 마술사의 손가락 사이에 한 장이 남아 있고, 뒤집으면 관객의 ${unit}입니다.`,
      principle: `관객의 ${unit}를 덱 맨 아래로 컨트롤해 두는 것이 비밀입니다. 덱을 위에서 쥘 때 엄지와 가운뎃손가락 끝을 덱 아래 모서리 가까이 대어, 맨 아래 ${unit}의 양 끝만 손가락 살로 살짝 눌러 둡니다. 손의 힘을 풀면 위쪽 ${unit}들은 미끄러져 떨어지고, 마찰로 붙잡힌 맨 아래 ${unit}만 남습니다.`,
      objs,
      show: [
        { say: `당신의 ${unit}를 덱에 넣고 섞었습니다.`, at: {} },
        { say: '손을 놓으면…', at: fall },
        { say: `손가락에 한 장! 당신의 ${unit}입니다.`, at: { s: { face: true, y: 0.55 } }, hl: ['s'] },
      ],
      steps: [
        { t: `관객 ${unit}를 맨 아래로`,
          text: `관객의 ${unit}를 컨트롤해 덱 맨 아래에 둡니다.`,
          frames: [{ say: '맨 아래', at: {}, secret: ['s'] }] },
        { t: '맨 아래만 붙잡습니다',
          text: `덱을 위에서 쥐고, 엄지와 가운뎃손가락 끝 살을 덱 짧은 양 끝의 맨 아래쪽에 댑니다. 맨 아래 ${unit}만 손가락에 걸리게 살짝 누릅니다. 테이블 위 20cm쯤에서 손의 힘을 빼면 나머지가 떨어집니다.`,
          tip: '처음에는 침대 위에서 연습하세요. 덱이 새것이면 미끄러워 잘 떨어지고, 너무 낡으면 여러 장이 함께 걸립니다.',
          frames: [{ say: '붙잡기', at: { grip: on(), ...fall }, secret: ['s', 'grip'] }] },
        { t: '남은 한 장을 뒤집습니다',
          text: `손가락에 남은 ${unit}를 천천히 뒤집어 보여 줍니다.`,
          frames: [{ say: `관객 ${unit}`, at: { grip: { hide: true }, s: { face: true, y: 0.55 } }, hl: ['s'] }] },
      ],
      marks: ['s'],
      labels3d: [{ id: 's', text: '맨 아래 한 장' }],
      mistakes: [`관객 ${unit}가 맨 아래가 아니면 엉뚱한 ${unit}가 걸립니다.`, '너무 세게 쥐면 여러 장이 함께 남습니다.'],
      patter: `"쏟아지는 비 속에서도 당신의 ${unit}는 잡힙니다."`,
    };
    return hw ? hwT(t) : cardT(t);
  }
  dropCatch({ id: 'drop-catch', title: '떨어지는 덱에서 한 장만 잡기', en: 'Drop and Catch', sel: '10H', ids: ['2C', '5D', '8S', 'JC', '4H', '7S', 'QD', '3S'], unit: '카드' });
  dropCatch({ id: 'hw-drop-catch', title: '떨어지는 화투에서 한 장만 잡기', en: 'Hwatu Drop and Catch', hw: true, sel: 'H8G', ids: ['H2P', 'H3P', 'H4P', 'H5P', 'H6P', 'H7P', 'H9P', 'H10P'], unit: '패' });

  // ════════ 비밀 칸 지갑 ════════
  function walletLoad({ id, title, en, hw, sel, unit }) {
    const objs = {
      wallet: { k: 'note', txt: '지퍼 지갑', x: 0.55, z: 0.25, w: 0.75, h: 0.5 },
      zip: { k: 'note', txt: '지퍼', x: 0.55, z: 0.02, w: 0.6, h: 0.08 },
      s: { k: 'card', id: sel, x: -0.65, z: 0.05, y: 0.008, face: true },
      R: hand('R', -0.7, 0.45, 0.3, { palm: 'down', s: 0.85 }),
      secret: note('지갑 겉의 숨은 칸(바깥쪽 틈)으로 밀어 넣음', 0.55, 0.65, { w: 1.2, h: 0.2 }),
    };
    const t = {
      id, title, en,
      cats: ['손기술'],
      level: 2, mins: 30,
      need: `${unit} 한 벌, "숨은 칸 지갑"(겉에서 속 칸으로 이어진 틈이 있는 지퍼 지갑, 마술용품점)`,
      hook: `처음부터 테이블 위에 지퍼까지 꼭 닫혀 있던 지갑을 열자, 그 안의 작은 칸에서 관객이 방금 고른 ${unit}가 나옵니다.`,
      effect: `마술사는 시작할 때부터 지갑을 테이블에 놓아 둡니다. 관객이 ${unit}를 골라 덱에 넣어 섞습니다. 관객이 직접 지갑의 지퍼를 열고 속 칸을 열어 보면 관객의 ${unit}가 들어 있습니다.`,
      principle: `"숨은 칸 지갑"입니다. 지갑 겉면에 좁은 틈이 있어 바깥에서 ${unit}를 밀어 넣으면 지퍼 속 칸으로 들어갑니다. 관객의 ${unit}를 손바닥에 숨긴(팜) 뒤, 지갑을 집어 관객에게 건네는 순간 그 틈으로 ${unit}를 밀어 넣습니다. 관객은 지갑이 처음부터 닫혀 있었다고 기억합니다.`,
      objs,
      show: [
        { say: '지갑은 처음부터 닫혀 있었습니다.', at: { s: { hide: true } } },
        { say: '직접 지퍼를 열어 보세요.', at: { zip: { hide: true } } },
        { say: `안에서 당신의 ${unit}가!`, at: { s: { hide: false, x: 0.55, z: 0.25, y: 0.05 } }, hl: ['s'] },
      ],
      steps: [
        { t: `관객 ${unit}를 손바닥에`,
          text: `관객의 ${unit}를 덱 맨 위로 컨트롤한 뒤 손바닥에 숨깁니다(탑 팜).`,
          frames: [{ say: '팜', at: { s: { x: -0.7, z: 0.35, y: 0.3, face: false } }, secret: ['s'] }] },
        { t: '건네는 순간 밀어 넣습니다',
          text: `지갑을 집어 관객에게 건네며, 손바닥의 ${unit}를 지갑 겉의 틈으로 밀어 넣습니다. 지갑을 쥐는 자연스러운 동작에 섞어 합니다.`,
          tip: '지갑을 관객에게 "직접 열어 보라"고 건네는 순간이 가장 자연스러운 때입니다. 틈은 늘 손바닥 쪽으로 가게 쥐세요.',
          frames: [{ say: '숨은 칸으로', at: { secret: on(), R: { x: 0.4, z: 0.3 }, s: { x: 0.55, z: 0.25, y: 0.03 } }, secret: ['s', 'secret'] }] },
        { t: '관객이 직접 엽니다',
          text: `관객이 지퍼와 속 칸을 직접 열어 ${unit}를 꺼내게 합니다.`,
          frames: [{ say: '발견', at: { secret: { hide: true }, R: { x: -0.7, z: 0.45 }, zip: { hide: true }, s: { face: true, y: 0.05 } }, hl: ['s'] }] },
      ],
      marks: ['s'],
      labels3d: [{ id: 's', text: '숨은 칸으로' }],
      mistakes: ['관객이 지갑을 뒤집어 보면 틈이 보일 수 있습니다. 바로 돌려받으세요.', `${unit}를 밀어 넣을 때 소리가 나지 않게 천천히 넣으세요.`],
      patter: `"당신이 고를 ${unit}를 지갑은 이미 알고 있었습니다."`,
    };
    return hw ? hwT(t) : cardT(t);
  }
  walletLoad({ id: 'wallet-load', title: '닫힌 지갑 속에서 나오는 카드', en: 'Card to Wallet', sel: '4S', unit: '카드' });
  walletLoad({ id: 'hw-wallet-load', title: '닫힌 지갑 속에서 나오는 화투', en: 'Hwatu to Wallet', hw: true, sel: 'H3G', unit: '패' });

  // ════════ 동전 ════════

  {
    const p = L0.pegTriangle(0);
    const pos = (i) => { const [r, c] = p.rc[i]; return { x: (c - r / 2) * 0.3, z: -0.55 + r * 0.26 }; };
    const objs = {};
    for (let i = 0; i < 15; i++) objs[`c${i}`] = { k: 'coin', ...pos(i), y: 0.012, hide: i === 0 };
    // 동전은 이름을 바꾸지 않고 자리를 옮긴다: 칸 → 동전 이름 지도
    const at = Array.from({ length: 15 }, (_, i) => (i === 0 ? null : `c${i}`));
    const moves = p.path.map(([a, m, t]) => {
      const coin = at[a];
      const eaten = at[m];
      at[t] = coin; at[a] = null; at[m] = null;
      return { [coin]: { ...pos(t) }, [eaten]: { hide: true } };
    });
    const last = at.find(Boolean);
    objs.rule = note('옆 동전을 하나 건너뛰어 빈칸으로, 건너뛴 동전은 빼냄', 0.15, 0.78, { w: 1.5, h: 0.2 });
    coinT({
      id: 'peg-triangle',
      title: '동전 15개 건너뛰기, 하나만 남기기',
      en: 'Triangle Peg Solitaire',
      cats: ['수학 원리'],
      level: 2, mins: 20,
      need: '동전 14개, 삼각형 15칸을 그린 종이',
      hook: '삼각형으로 놓인 동전들 사이에서 꼭대기 한 칸만 비우고, 동전으로 동전을 건너뛰어 하나씩 빼 갑니다. 관객은 늘 서너 개가 남는데, 마술사는 마지막에 딱 하나만 남깁니다.',
      effect: '삼각형 15칸에 동전 14개를 놓고 꼭대기를 비웁니다. 규칙은 "옆 동전 하나를 건너뛰어 빈칸으로 가고, 건너뛴 동전은 빼낸다". 관객이 해 보면 옴짝달싹 못 하게 막히지만, 마술사는 열세 번 만에 동전 하나만 남깁니다.',
      principle: '"페그 솔리테어"라는 퍼즐입니다. 아무렇게나 두면 금방 막히지만, 끝까지 가는 수순이 정해져 있습니다. 앱의 수순을 외우거나, "가장자리 동전부터 안쪽으로 모으고 한가운데를 오래 비워 두지 않는다"는 요령으로 풀 수 있습니다. 컴퓨터로 모든 경우를 따져 찾은 수순을 그대로 보여 줍니다.',
      objs,
      show: [
        { say: '꼭대기만 비웠습니다. 하나씩 건너뛰어 빼 가면…', at: { rule: on() } },
        ...moves.map((mv, k) => ({ say: `${k + 1}번째`, at: mv })),
        { say: '딱 하나만 남았습니다!', at: {}, hl: [last] },
      ],
      steps: [
        { t: '규칙',
          text: '동전 하나가 바로 옆 동전을 건너뛰어 그 너머 빈칸으로 갑니다(가로·대각선 방향). 건너뛴 동전은 판에서 빼냅니다.',
          frames: [{ say: '건너뛰기', at: { rule: on() }, secret: ['rule'] }] },
        { t: '정해진 수순',
          text: '처음 몇 수가 중요합니다. 꼭대기 빈칸을 아래쪽 동전으로 채우며 시작하고, 가장자리 동전부터 정리해 갑니다. 앱이 보여 주는 열세 수를 순서대로 따라 해 보세요.',
          tip: '관객에게는 "하나만 남기면 천재"라고 소개하세요. 둘이 남으면 "아주 잘했다", 셋이면 "보통"입니다.',
          frames: moves.slice(0, 6).map((mv, k) => ({ say: `${k + 1}`, at: { rule: { hide: true }, ...mv } })) },
        { t: '마지막 하나',
          text: '수순대로 끝까지 가면 동전 하나만 남습니다.',
          frames: [...moves.slice(6).map((mv, k) => ({ say: `${k + 7}`, at: mv })), { say: '하나', at: {}, hl: [last] }] },
      ],
      marks: [last],
      mistakes: ['한 수라도 다르게 두면 끝까지 갈 수 없을 수 있습니다. 처음엔 앱을 보며 따라 하세요.', '건너뛴 동전을 빼는 것을 잊지 마세요.'],
      patter: '"동전들이 마지막 한 명을 뽑습니다."',
    });
  }

  coinT({
    id: 'coin-in-ice',
    title: '얼음 속에 갇혀 나타난 동전',
    en: 'Coin in Ice Cube',
    cats: ['손기술'],
    level: 1, mins: 15,
    need: '얼음 틀, 같은 동전 2개, 컵, 손수건',
    hook: '관객 앞에서 사라진 동전이, 방금 냉동실에서 꺼낸 컵 속 얼음 한가운데에 꽁꽁 얼어붙은 채 나타납니다.',
    effect: '동전 하나를 손수건 속에서 사라지게 합니다(또는 관객이 동전을 손에 쥐었다 펴면 사라짐). 마술사가 컵 속 얼음들을 쏟아 보이면 그중 하나에 똑같은 동전이 갇혀 있습니다. 얼음을 녹이면 동전이 나옵니다.',
    principle: '"미리 준비한 얼음"입니다. 전날 얼음 틀에 동전 하나를 넣어 얼려 둡니다(물을 반만 채워 얼린 뒤 동전을 올리고 다시 물을 부어 얼리면 동전이 가운데에 박힙니다). 공연에서는 똑같은 동전을 다른 방법으로 사라지게 하고, 미리 얼린 동전을 "나타난 동전"으로 보여 줍니다.',
    objs: {
      c: { k: 'coin', x: -0.6, z: 0.1, y: 0.012, s: 1.2 },
      cup: { k: 'cup', x: 0.5, z: -0.1, down: false, s: 1.3 },
      ice: { k: 'note', txt: '얼음', x: 0.5, z: 0.45, w: 0.35, h: 0.3, hide: true },
      inIce: { k: 'coin', x: 0.5, z: 0.45, y: 0.02, s: 0.9, hide: true },
      prep: note('전날: 반만 얼리고 동전 올리고 다시 얼림', 0, -0.62, { w: 1.3, h: 0.2 }),
    },
    show: [
      { say: '이 동전을 사라지게 합니다.', at: { c: { hide: true } } },
      { say: '컵 속 얼음을 쏟아 보면…', at: { ice: on() } },
      { say: '얼음 속에 동전이!', at: { inIce: on() }, hl: ['inIce', 'ice'] },
    ],
    steps: [
      { t: '얼음을 준비합니다',
        text: '얼음 틀에 물을 반만 넣어 얼리고, 그 위에 동전을 올린 뒤 물을 채워 다시 얼립니다. 동전이 얼음 한가운데에 박힙니다.',
        frames: [{ say: '준비', at: { prep: on(), ice: on(), inIce: on() }, secret: ['prep', 'inIce'] }] },
      { t: '같은 동전을 사라지게',
        text: '똑같은 동전 하나를 프렌치 드롭이나 손수건 속 사라지기 등 아는 방법으로 사라지게 합니다.',
        tip: '사라진 동전이 얼음 속으로 "순간 이동"했다고 이야기하세요. 연도가 같은 동전을 고르면 더 그럴듯합니다.',
        frames: [{ say: '사라짐', at: { prep: { hide: true }, ice: { hide: true }, inIce: { hide: true }, c: { hide: true } } }] },
      { t: '얼음을 쏟아 보여 줍니다',
        text: '컵에 담아 둔 얼음을 접시에 쏟으면 동전이 갇힌 얼음이 나옵니다. 따뜻한 물을 부어 녹여 꺼내 보여 줍니다.',
        frames: [{ say: '나타남', at: { ice: on(), inIce: on() }, hl: ['inIce', 'ice'] }] },
    ],
    marks: ['inIce'],
    mistakes: ['얼음이 녹기 시작하면 동전이 미리 보일 수 있습니다. 공연 직전에 꺼내세요.', '동전을 처음부터 물과 함께 얼리면 바닥에 가라앉습니다. 두 번에 나눠 얼리세요.'],
    patter: '"동전이 추웠나 봅니다. 얼음 속에 숨었네요."',
  });

  // ════════ 마음 읽기 ════════

  {
    const n = 57;
    const r = L0.reverseAdd(n);
    const objs = {
      q: { k: 'note', txt: `${n}`, x: -0.75, z: -0.4, w: 0.4, h: 0.26, big: true },
      pred: note('예언: 두 번 만에 앞뒤가 같은 수', 0.55, -0.55, { w: 1.0, h: 0.22 }),
    };
    r.seq.slice(1).forEach((v, i) => { objs[`s${i}`] = note(`+ ${[...String(r.seq[i])].reverse().join('')} = ${v}`, -0.3 + i * 0.6, 0.1 + i * 0.25, { w: 0.6, h: 0.22 }); });
    const lastK = `s${r.seq.length - 2}`;
    mindT({
      id: 'reverse-add',
      title: '거꾸로 더하면 앞뒤가 같아지는 수',
      en: 'Reverse-and-Add Palindrome',
      cats: ['수학 원리'],
      level: 1, mins: 10,
      need: '종이와 펜',
      hook: '관객이 고른 두 자리 수에 그 수를 거꾸로 뒤집은 수를 더하고, 또 뒤집어 더하기를 되풀이하면 곧 "앞뒤가 같은 수"(회문)가 됩니다. 마술사는 몇 번 만에 그렇게 될지 예언합니다.',
      effect: `관객이 두 자리 수(예: ${n})를 고릅니다. ${n} + 75 = 132, 132 + 231 = 363처럼 뒤집어 더하기를 되풀이하면 ${r.steps}번 만에 363처럼 앞뒤가 같은 수가 됩니다. 마술사는 미리 횟수를 예언해 둡니다.`,
      principle: '대부분의 두 자리 수는 뒤집어 더하기를 몇 번 하면 앞뒤가 같은 수가 됩니다. 두 숫자의 합이 9 이하인 수는 한 번 만에(예: 36 + 63 = 99) 되고, 다른 수도 두 숫자의 합만 알면 몇 번 걸릴지 정확히 정해져 있습니다. 마술사는 그 표를 외워 둡니다. 89와 98은 무려 24번이 걸리는 특이한 수입니다.',
      objs,
      show: [
        { say: `${n}을 고르셨습니다. 예언을 적어 두겠습니다.`, at: { pred: on() } },
        { say: '뒤집어 더하기를 해 보세요.', at: Object.fromEntries(r.seq.slice(1).map((_, i) => [`s${i}`, on()])) },
        { say: `${r.seq.at(-1)}! 예언대로 ${r.steps}번 만에 앞뒤가 같은 수입니다.`, at: {}, hl: [lastK, 'pred'] },
      ],
      steps: [
        { t: '두 숫자의 합을 봅니다',
          text: '두 자리 수의 두 숫자를 더한 값으로 횟수가 정해집니다. 합이 9 이하나 11이면 1번, 10·12·13이면 2번, 14면 3번, 15면 4번, 16이면 6번, 17(89와 98)이면 24번입니다(5와 7을 더하면 12 → 2번).',
          tip: '89, 98을 고르면 24번이나 걸립니다. "아주 특별한 숫자를 골랐다"며 계산기로 함께 해 보면 재미있습니다.',
          frames: [{ say: '합으로 짐작', at: { pred: on() }, secret: ['pred'] }] },
        { t: '함께 계산합니다',
          text: '관객이 직접 종이에 계산하게 합니다.',
          frames: [{ say: '계산', at: Object.fromEntries(r.seq.slice(1).map((_, i) => [`s${i}`, on()])) }] },
        { t: '예언을 펼칩니다',
          text: '회문이 나오면 예언을 펼쳐 횟수가 같은지 확인합니다.',
          frames: [{ say: '회문', at: {}, hl: [lastK, 'pred'] }] },
      ],
      marks: [lastK],
      mistakes: ['계산이 틀리면 회문이 늦게 나옵니다. 관객 계산을 함께 확인하세요.', '세 자리 수 중 196 같은 수는 아무리 해도 회문이 안 될 수 있다고 알려져 있습니다. 두 자리로만 하세요.'],
      patter: '"숫자도 거울을 보면 결국 같아집니다."',
    });
  }

  {
    const n = 7;
    const seq = L0.collatz(n);
    const objs = {
      rule: { k: 'note', txt: '짝수 → 반으로\n홀수 → 3배 하고 1 더하기', x: 0.85, z: -0.5, w: 0.75, h: 0.32 },
      end: note('4 → 2 → 1 (언제나!)', 0.75, 0.7, { w: 0.65, h: 0.22 }),
    };
    seq.forEach((v, i) => { objs[`v${i}`] = note(String(v), -1.05 + (i % 6) * 0.3, -0.45 + Math.floor(i / 6) * 0.3, { w: 0.26, h: 0.2 }); });
    mindT({
      id: 'collatz',
      title: '어떤 수로 시작해도 결국 1로 끝나는 규칙',
      en: 'Collatz Conjecture',
      cats: ['수학 원리'],
      level: 1, mins: 10,
      need: '종이와 펜',
      hook: '관객이 아무 수나 고르고 간단한 규칙 두 개만 되풀이하면, 수가 오르락내리락하다가 결국 4, 2, 1로 끝납니다. 마술사는 처음부터 "마지막은 1"이라고 예언합니다.',
      effect: `관객이 아무 자연수(예: ${n})를 고릅니다. 짝수면 반으로 나누고, 홀수면 3을 곱하고 1을 더합니다. 이것을 되풀이하면 ${seq.join(' → ')}처럼 결국 1이 됩니다. 27을 고르면 9232까지 올라갔다가 111번 만에 1이 됩니다.`,
      principle: '"콜라츠 추측"입니다. 지금까지 컴퓨터로 엄청나게 큰 수까지 확인했지만 모두 1로 끝났습니다. 그런데 "모든 수가 반드시 1로 끝난다"는 것은 아직 아무도 증명하지 못한, 유명한 미해결 문제입니다. 예언은 늘 맞지만 그 이유는 수학자들도 아직 모릅니다.',
      objs,
      show: [
        { say: '마지막은 1이 될 겁니다. 규칙대로 해 보세요.', at: {} },
        { say: '오르락내리락…', at: Object.fromEntries(seq.map((_, i) => [`v${i}`, on()])) },
        { say: '결국 4, 2, 1!', at: { end: on() }, hl: [`v${seq.length - 1}`, 'end'] },
      ],
      steps: [
        { t: '규칙 두 개',
          text: '짝수면 2로 나누고, 홀수면 3을 곱하고 1을 더합니다. 1이 될 때까지 되풀이합니다.',
          frames: [{ say: '규칙', at: {}, hl: ['rule'] }] },
        { t: '긴 여행을 하는 수',
          text: '7은 16번, 27은 111번 만에 1이 됩니다. 관객이 고른 수가 긴 여행을 할수록 더 놀랍습니다.',
          tip: '시간이 없으면 "아무 수나"가 아니라 "10보다 작은 수"를 고르게 하세요. 27을 고르면 계산기를 함께 쓰세요.',
          frames: [{ say: '여행', at: Object.fromEntries(seq.map((_, i) => [`v${i}`, on()])) }] },
        { t: '아직 아무도 증명 못 함',
          text: '이 규칙이 모든 수에서 1로 끝나는지는 아직 증명되지 않았다는 이야기로 마무리합니다.',
          frames: [{ say: '미해결', at: { end: on() }, secret: ['end'] }] },
      ],
      marks: ['end'],
      mistakes: ['계산을 한 번만 틀려도 이상한 수로 흘러갑니다. 천천히 확인하며 하세요.', '0이나 음수는 넣지 마세요.'],
      patter: '"모든 길은 1로 통합니다. 아마도요."',
    });
  }

  // ════════ 물건 ════════

  objT({
    id: 'funnel-airlock',
    title: '깔때기에 부어도 병에 들어가지 않는 물',
    en: 'Funnel Air Lock',
    cats: ['셀프워킹'],
    level: 1, mins: 10,
    need: '빈 병, 깔때기, 찰흙(또는 지점토), 물, 빨대',
    hook: '병 입구에 꽂은 깔때기로 물을 부었는데, 물이 깔때기에 고인 채 병 속으로 한 방울도 내려가지 않습니다. 빨대를 꽂는 순간 물이 쏴 하고 쏟아져 내려갑니다.',
    effect: '깔때기를 병 입구에 꽂고 그 둘레를 찰흙으로 꼭 막습니다. 깔때기에 물을 부으면 물이 거의 내려가지 않고 깔때기에 고입니다. 빨대를 깔때기 구멍으로 병 안까지 꽂으면 그제야 물이 쏟아져 내려갑니다.',
    principle: '"병 속은 공기로 차 있다"는 것입니다. 입구를 막으면 병 속 공기가 빠져나갈 곳이 없어서, 물이 들어갈 자리를 내주지 않습니다. 빨대를 꽂으면 공기가 빨대로 빠져나가는 길이 생겨 물이 그만큼 들어갈 수 있습니다.',
    objs: {
      b: { k: 'glass', x: 0, z: 0.3, s: 1.6 },
      funnel: { k: 'cup', x: 0, z: -0.2, y: 0.4, down: true, s: 0.9 },
      clay: { k: 'note', txt: '찰흙으로 꼭 막음', x: 0.75, z: -0.05, w: 0.55, h: 0.2 },
      water: { k: 'ball', x: 0, z: -0.3, y: 0.5, s: 1.4, color: '#7fb3e0', hide: true },
      straw: { k: 'pencil', x: 0.15, z: 0.0, y: 0.5, r: 90, s: 0.6, hide: true },
      why: note('병 속 공기가 나갈 길이 없음', 0, -0.68, { w: 0.9, h: 0.2 }),
    },
    show: [
      { say: '깔때기로 물을 부으면…', at: { water: on() } },
      { say: '내려가지 않습니다!', at: {}, hl: ['water'] },
      { say: '빨대를 꽂으면… 쏴!', at: { straw: on(), water: { z: 0.3, y: 0.1, s: 1.8 }, b: { water: true } }, hl: ['b'] },
    ],
    steps: [
      { t: '입구를 꼭 막습니다',
        text: '깔때기를 병 입구에 꽂고 그 틈을 찰흙으로 빈틈없이 막습니다.',
        frames: [{ say: '막기', at: {}, hl: ['clay'] }] },
      { t: '물을 부어 봅니다',
        text: '깔때기에 물을 부으면 처음에 조금 들어가다 멈춥니다. 병 속 공기가 눌려 더 이상 자리를 내주지 않기 때문입니다.',
        tip: '깔때기 구멍이 좁을수록 잘 됩니다. 물을 빨리 부으면 공기가 거품으로 올라오며 조금 들어갈 수 있습니다.',
        frames: [{ say: '공기', at: { why: on(), water: on() }, secret: ['why'] }] },
      { t: '공기 길을 엽니다',
        text: '빨대를 깔때기 구멍을 통해 병 안까지 꽂으면 공기가 빨대로 나가며 물이 내려갑니다.',
        frames: [{ say: '쏴', at: { why: { hide: true }, straw: on(), water: { z: 0.3, y: 0.1, s: 1.8 }, b: { water: true } }, hl: ['b'] }] },
    ],
    marks: ['water'],
    mistakes: ['찰흙에 틈이 있으면 공기가 새어 물이 그냥 들어갑니다.', '쟁반 위에서 하세요. 물이 넘칠 수 있습니다.'],
    patter: '"빈 병은 사실 빈 병이 아닙니다."',
  });

  objT({
    id: 'warm-rubber-band',
    title: '늘리면 따뜻해지는 고무줄',
    en: 'Rubber Band Thermodynamics',
    cats: ['셀프워킹'],
    level: 1, mins: 3,
    need: '굵은 고무줄 1개',
    hook: '고무줄을 입술에 대고 쭉 늘리면 따뜻해지고, 늘린 채 잠깐 두었다가 확 줄이면 시원해집니다. 고무줄 안에 난로와 냉장고가 숨어 있는 것 같습니다.',
    effect: '굵은 고무줄을 아랫입술(온도를 잘 느끼는 곳)에 대고 빠르게 쭉 늘리면 따뜻함이 느껴집니다. 늘린 채로 10초쯤 기다렸다가 빠르게 줄이면 이번엔 시원해집니다.',
    principle: '"고무의 열역학"입니다. 고무는 꼬불꼬불 엉킨 긴 분자로 되어 있는데, 늘리면 분자가 가지런히 펴지면서 열을 내놓고, 줄어들면 다시 엉키면서 주변의 열을 빼앗습니다. 그래서 늘리면 따뜻하고 줄이면 차가워집니다. 냉장고나 에어컨도 비슷하게 "늘리고 줄이며" 열을 옮깁니다.',
    objs: {
      band: { k: 'band', x: 0, z: 0.05, y: 0.02, s: 1.2, ring: 0.06 },
      L: hand('L', -0.5, 0.35, 0.25, { closed: true, s: 0.8 }),
      R: hand('R', 0.5, 0.35, 0.25, { closed: true, s: 0.8 }),
      warm: note('따뜻!', 0, -0.4, { w: 0.35, h: 0.2 }),
      cool: note('시원!', 0, -0.4, { w: 0.35, h: 0.2 }),
      why: note('늘리면 열을 내놓고, 줄이면 열을 빼앗음', 0, 0.75, { w: 1.2, h: 0.2 }),
    },
    show: [
      { say: '입술에 대고 쭉 늘리면…', at: { band: { s: 2.4 }, L: { x: -0.85 }, R: { x: 0.85 }, warm: on() } },
      { say: '늘린 채 10초 기다렸다가…', at: { warm: { hide: true } } },
      { say: '확 줄이면 시원해집니다!', at: { band: { s: 1.2 }, L: { x: -0.5 }, R: { x: 0.5 }, cool: on() }, hl: ['band'] },
    ],
    steps: [
      { t: '빠르게 늘립니다',
        text: '굵은 고무줄을 아랫입술에 대고 빠르게 쭉 늘립니다. 천천히 늘리면 열이 금방 흩어져 잘 느껴지지 않습니다.',
        frames: [{ say: '따뜻', at: { band: { s: 2.4 }, L: { x: -0.85 }, R: { x: 0.85 }, warm: on() } }] },
      { t: '기다렸다 줄입니다',
        text: '늘린 상태로 10초쯤 두어 방 온도로 식힌 뒤, 입술에 댄 채 빠르게 줄입니다.',
        tip: '두꺼운 고무줄일수록 효과가 큽니다. 고무줄이 끊어져 얼굴을 칠 수 있으니 너무 세게 늘리지 마세요.',
        frames: [{ say: '열역학', at: { warm: { hide: true }, why: on() }, secret: ['why'] }, { say: '시원', at: { band: { s: 1.2 }, L: { x: -0.5 }, R: { x: 0.5 }, cool: on() }, hl: ['band'] }] },
      { t: '관객도 해 보게 합니다',
        text: '관객에게 새 고무줄을 주고 직접 느껴 보게 합니다.',
        frames: [{ say: '체험', at: { why: { hide: true } }, hl: ['band'] }] },
    ],
    marks: ['band'],
    mistakes: ['낡은 고무줄은 끊어지기 쉽습니다.', '손가락으로는 잘 안 느껴집니다. 꼭 입술에 대세요.'],
    patter: '"고무줄 속에 작은 난로가 있습니다."',
  });
})();
