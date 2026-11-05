// 키프레임으로 적은 마술 29차분: 새 원리 위주.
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

  // ════════ 리플 셔플 속에서 맨 위를 지키기 ════════
  function riffleKeep({ id, title, en, hw, top, left, right, unit }) {
    const dy = 0.016;
    const objs = {};
    const L = [top, ...left];
    const keys = { [top]: 't' };
    left.forEach((c, i) => { keys[c] = `l${i}`; });
    right.forEach((c, i) => { keys[c] = `r${i}`; });
    const n = L.length + right.length;
    L.forEach((c, i) => { objs[keys[c]] = { k: 'card', id: c, x: -0.45, z: 0.1, y: 0.008 + (L.length - 1 - i) * dy, face: false }; });
    right.forEach((c, i) => { objs[keys[c]] = { k: 'card', id: c, x: 0.45, z: 0.1, y: 0.008 + (right.length - 1 - i) * dy, face: false }; });
    const out = L0.riffle(L, right, ['R', 'L', 'L', 'R', 'L', 'R', 'R', 'L'], 1);
    const merged = Object.fromEntries(out.map((c, k) => [keys[c], { x: 0, z: 0.1, y: 0.008 + (n - 1 - k) * dy }]));
    objs.how = note(`왼손 엄지로 맨 위 ${unit}를 붙잡아 두고 마지막에 떨어뜨림`, 0, -0.6, { w: 1.4, h: 0.2 });
    objs.pre = note(`맨 위 = ${nameKo(top)}`, -0.45, 0.6, { w: 0.6, h: 0.2 });
    const t = {
      id, title, en,
      cats: ['손기술'],
      level: 2, mins: 60,
      need: `${unit} 한 벌`,
      hook: `덱을 두 덩어리로 나눠 탁탁 리플 셔플을 했는데도, 맨 위의 ${unit}는 그대로 맨 위에 있습니다. 관객이 보기에는 확실히 섞였습니다.`,
      effect: `관객이 고른 ${unit}(${nameKo(top)})를 덱 맨 위에 올려 둡니다. 마술사는 덱을 반으로 갈라 테이블 위에서 리플 셔플을 몇 번 합니다. 그래도 맨 위 ${unit}를 뒤집으면 관객의 ${unit}입니다.`,
      principle: `"리플 셔플 컨트롤"입니다. 리플 셔플은 두 덩어리의 ${unit}를 아래에서부터 번갈아 떨어뜨려 섞는 방법입니다. 맨 위 ${unit}가 있는 쪽 덩어리를 쥔 엄지로 그 ${unit}만 살짝 붙잡아 두었다가 가장 마지막에 떨어뜨리면, 다른 ${unit}들은 모두 섞여도 그 ${unit}는 맨 위에 그대로 남습니다.`,
      objs,
      show: [
        { say: `당신의 ${unit}는 맨 위에 있습니다.`, at: { pre: on() } },
        { say: '두 덩어리로 나눠 탁탁 섞습니다.', at: { pre: { hide: true }, ...merged } },
        { say: `맨 위는… 그대로 ${nameKo(top)}!`, at: { t: { x: 0.55, z: 0.55, y: 0.05, face: true } }, hl: ['t'] },
      ],
      steps: [
        { t: '맨 위가 있는 쪽을 쥡니다',
          text: `덱을 반으로 가를 때 맨 위 ${unit}가 있는 덩어리를 왼손으로 쥡니다.`,
          frames: [{ say: '맨 위 쪽 덩어리', at: { pre: on() }, secret: ['t'] }] },
        { t: '맨 위만 붙잡아 둡니다',
          text: `두 엄지로 모서리를 들어 아래에서부터 ${unit}를 번갈아 떨어뜨리되, 왼손 엄지는 맨 위 ${unit} 한 장을 끝까지 붙잡고 있다가 오른쪽 ${unit}가 다 떨어진 뒤에 마지막으로 놓습니다.`,
          tip: '맨 위 몇 장을 한꺼번에 지킬 수도 있습니다(예: 네 장의 에이스). 엄지 끝의 감각으로 장수를 조절하세요.',
          frames: [{ say: '마지막에 떨어뜨림', at: { pre: { hide: true }, how: on(), ...merged }, secret: ['t', 'how'] }] },
        { t: '맨 위를 뒤집습니다',
          text: `섞기를 두세 번 되풀이한 뒤 맨 위 ${unit}를 뒤집어 보여 줍니다.`,
          frames: [{ say: '그대로', at: { how: { hide: true }, t: { x: 0.55, z: 0.55, y: 0.05, face: true } }, hl: ['t'] }] },
      ],
      marks: ['t'],
      labels3d: [{ id: 't', text: '끝까지 붙잡음' }],
      mistakes: [`${unit}가 빳빳하면 리플이 잘 안 됩니다. 몇 번 휘어 풀어 두세요.`, '마지막 장이 너무 늦게 떨어지면 티가 납니다. 리듬을 일정하게 하세요.'],
      patter: `"섞어도 섞어도 제자리를 지키는 ${unit}입니다."`,
    };
    return hw ? hwT(t) : cardT(t);
  }
  riffleKeep({ id: 'riffle-keep', title: '리플 셔플에도 그대로인 맨 위 카드', en: 'Riffle Shuffle Control', top: 'KH', left: ['2C', '5S', '9D', '4H'], right: ['7C', 'JS', '3D', '8H'], unit: '카드' });
  riffleKeep({ id: 'hw-riffle-keep', title: '섞어도 그대로인 맨 위 화투', en: 'Hwatu Shuffle Control', hw: true, top: 'H3G', left: ['H2P', 'H5P', 'H7P', 'H9P'], right: ['H4P', 'H6P', 'H10P', 'H12P'], unit: '패' });

  // ════════ 양면 뒷면 카드: 덱에서 사라진 한 장 ════════
  function doubleBacker({ id, title, en, hw, sel, ids, unit }) {
    const n = ids.length;
    const pos = (i) => ({ x: -1.0 + i * 0.25, z: 0.05, y: 0.008 + i * 0.002 });
    const objs = {};
    ids.forEach((c, i) => { objs[`c${i}`] = { k: 'card', id: c, ...pos(i), face: true }; });
    const db = Math.floor(n / 2);
    delete objs[`c${db}`];
    objs.db = { k: 'card', id: hw ? 'H6P' : 'AD', ...pos(db), y: 0.009 + db * 0.002, face: false };
    objs.s = { k: 'card', id: sel, x: 0.9, z: 0.55, y: 0.008, face: true };
    objs.gaff = note(`앞뒤 모두 뒷면인 ${unit}`, pos(db).x, -0.45, { w: 0.7, h: 0.2 });
    objs.pocket = { k: 'note', txt: '주머니', x: 1.05, z: -0.5, w: 0.42, h: 0.2 };
    const t = {
      id, title, en,
      cats: ['손기술'],
      level: 2, mins: 30,
      need: `${unit} 한 벌, 앞뒤 모두 뒷면 무늬인 "양면 뒷면 ${unit}" 1장(마술용품점)`,
      hook: `관객이 고른 ${unit}를 앞면이 보이게 덱에 넣고 섞었는데, 덱을 앞면으로 쭉 펼치자 그 ${unit}만 사라지고 그 자리에 뒷면 한 장이 있습니다. 관객의 ${unit}는 주머니에서 나옵니다.`,
      effect: `관객의 ${unit}를 뒷면이 위로 오게 덱 한가운데에 넣습니다. 덱을 앞면이 보이게 펼치면 한 장만 뒤집힌 듯 뒷면이 보입니다. "저게 당신 ${unit}죠?" 하고 뽑아 뒤집으면 앞뒤가 모두 뒷면인 이상한 ${unit}이고, 관객의 ${unit}는 마술사의 주머니에서 나옵니다.`,
      principle: `"양면 뒷면 ${unit}"라는 도구와 바꿔치기입니다. 덱에 넣는 척하며 관객 ${unit}는 손바닥에 숨겨 주머니로 보내고, 미리 덱 속에 넣어 둔 양면 뒷면 ${unit}가 "뒤집혀 들어간 관객 ${unit}"처럼 보이게 합니다. 펼쳤을 때 뒤집힌 ${unit}를 보면 관객은 당연히 자기 ${unit}라고 믿습니다.`,
      objs,
      show: [
        { say: `당신의 ${unit}를 뒤집어 한가운데에 넣습니다.`, at: { s: { hide: true } } },
        { say: '앞면으로 펼치면 한 장만 뒤집혀 있죠?', at: {}, hl: ['db'] },
        { say: `뒤집으면… 앞도 뒤도 뒷면! 당신 ${unit}는 제 주머니에 있습니다.`, at: { db: { y: 0.3 }, s: on({ x: 0.9, z: -0.2, y: 0.05 }) }, hl: ['db', 's'] },
      ],
      steps: [
        { t: `양면 뒷면 ${unit}를 미리 넣어 둡니다`,
          text: `양면 뒷면 ${unit}를 덱 한가운데에 넣어 둡니다. 덱을 앞면으로 펼치면 이 ${unit}만 뒷면이 보입니다.`,
          frames: [{ say: '도구', at: { gaff: on() }, secret: ['db', 'gaff'] }] },
        { t: `관객 ${unit}를 몰래 빼냅니다`,
          text: `관객의 ${unit}를 덱에 넣는 척하며 손바닥에 숨기고(탑 팜), 덱을 섞는 사이 그 손을 주머니에 넣어 ${unit}를 두고 나옵니다.`,
          tip: `팜이 어려우면 관객 ${unit}를 덱 맨 아래로 컨트롤해 두었다가, 나중에 덱을 주머니 근처로 가져가며 빼내도 됩니다.`,
          frames: [{ say: '주머니로', at: { gaff: { hide: true }, s: { x: 1.05, z: -0.5, y: 0.03, face: false } }, secret: ['s', 'pocket'] }] },
        { t: '뒤집힌 한 장을 보여 줍니다',
          text: `덱을 앞면으로 펼쳐 뒤집힌 ${unit}를 보여 줍니다. 관객이 자기 ${unit}라고 하면 뽑아 뒤집어 양면 뒷면임을 보이고, 주머니에서 진짜 ${unit}를 꺼냅니다.`,
          frames: [{ say: '뒷면뿐', at: { db: { y: 0.3 }, s: { hide: false, x: 0.9, z: -0.2, y: 0.05, face: true } }, hl: ['db', 's'] }] },
      ],
      marks: ['db'],
      labels3d: [{ id: 'db', text: '양면 뒷면' }],
      mistakes: [`양면 뒷면 ${unit}를 관객이 오래 만지게 하면 다른 마술을 할 때 의심받습니다. 보여 준 뒤 바로 치우세요.`, `덱을 앞면으로 펼칠 때 너무 넓게 펼치면 양면 ${unit}의 두께 차이가 보일 수 있습니다.`],
      patter: `"${unit}가 뒷모습만 남기고 사라졌습니다."`,
    };
    return hw ? hwT(t) : cardT(t);
  }
  doubleBacker({ id: 'double-backer', title: '뒷모습만 남기고 사라진 카드', en: 'Double Backer', sel: '6S', ids: ['2H', '9C', 'QD', '4S', '8H', 'JC', '3D'], unit: '카드' });
  doubleBacker({ id: 'hw-double-backer', title: '뒷모습만 남기고 사라진 화투', en: 'Hwatu Double Backer', hw: true, sel: 'H11G', ids: ['H1G', 'H3P', 'H5Y', 'H7P', 'H9Y', 'H10P', 'H12P'], unit: '패' });

  // ════════ 동전 ════════

  coinT({
    id: 'projectile-coins',
    title: '떨어뜨린 동전과 튕긴 동전이 동시에',
    en: 'Drop vs Launch',
    cats: ['셀프워킹'],
    level: 1, mins: 5,
    need: '자 1개, 동전 2개, 테이블',
    hook: '하나는 그대로 툭 떨어지고 하나는 멀리 날아가는데, 바닥에 떨어지는 "딱" 소리는 정확히 한 번만 납니다. 두 동전이 동시에 떨어지기 때문입니다.',
    effect: '테이블 가장자리에 동전 하나는 자 끝 위에, 다른 하나는 테이블 끝 바로 앞에 놓습니다. 자를 손가락으로 축으로 삼아 휙 돌려 치면, 한 동전은 앞으로 멀리 날아가고 다른 동전은 그 자리에서 바로 아래로 떨어집니다. 바닥에 닿는 소리는 "딱" 한 번뿐입니다.',
    principle: '"가로 움직임과 세로 움직임은 따로"입니다. 옆으로 빠르게 날아가는 동전도, 아래로 떨어지는 속도는 그냥 떨어뜨린 동전과 똑같습니다. 중력은 가로 속도와 상관없이 똑같이 아래로 당기기 때문입니다. 그래서 같은 높이에서 동시에 출발하면 동시에 바닥에 닿습니다.',
    objs: {
      table: { k: 'note', txt: '테이블', x: -0.6, z: 0.05, w: 1.0, h: 0.7 },
      ruler: { k: 'pencil', x: -0.2, z: -0.05, y: 0.45, s: 0.9, r: 0 },
      a: { k: 'coin', x: 0.05, z: -0.15, y: 0.5 },
      b: { k: 'coin', x: 0.05, z: 0.1, y: 0.5 },
      floor: { k: 'note', txt: '바닥', x: 0.6, z: 0.75, w: 1.0, h: 0.15 },
      tick: note('"딱" 한 번!', 0.85, 0.35, { w: 0.45, h: 0.22 }),
      why: note('아래로 떨어지는 속도는 똑같음', 0, -0.62, { w: 0.95, h: 0.2 }),
    },
    show: [
      { say: '자를 휙 돌려 치면…', at: { ruler: { r: 25 } } },
      { say: '하나는 날아가고, 하나는 떨어지고…', at: { a: { x: 0.6, z: 0.15, y: 0.25 }, b: { x: 0.1, z: 0.35, y: 0.25 } } },
      { say: '바닥에 동시에 "딱"!', at: { a: { x: 1.05, z: 0.7, y: 0.02 }, b: { x: 0.15, z: 0.7, y: 0.02 }, tick: on() }, hl: ['a', 'b'] },
    ],
    steps: [
      { t: '두 동전을 놓습니다',
        text: '테이블 끝에 자를 반쯤 걸쳐 놓고, 자 끝(테이블 밖) 위에 동전 하나를, 테이블 끝 바로 앞 자 옆에 다른 동전을 놓습니다.',
        frames: [{ say: '배치', at: {}, hl: ['a', 'b'] }] },
      { t: '자를 휙 돌립니다',
        text: '자의 테이블 쪽 끝을 손가락으로 누른 채 반대쪽을 빠르게 쳐서 자를 돌립니다. 자가 한 동전을 앞으로 쳐 내고, 다른 동전은 받침이 사라져 바로 떨어집니다.',
        tip: '조용한 방에서 해야 "딱" 소리가 한 번인 것이 잘 들립니다. 바닥에 쟁반을 깔면 소리가 커집니다.',
        frames: [{ say: '출발', at: { ruler: { r: 25 }, a: { x: 0.6, z: 0.15, y: 0.25 }, b: { x: 0.1, z: 0.35, y: 0.25 }, why: on() }, secret: ['why'] }] },
      { t: '소리를 듣게 합니다',
        text: '관객에게 눈을 감고 소리만 들어 보게 하면 한 번밖에 들리지 않습니다.',
        frames: [{ say: '동시에', at: { why: { hide: true }, a: { x: 1.05, z: 0.7, y: 0.02 }, b: { x: 0.15, z: 0.7, y: 0.02 }, tick: on() }, hl: ['a', 'b'] }] },
    ],
    marks: ['a'],
    mistakes: ['자가 동전을 위로 쳐 올리면 날아간 동전이 늦게 떨어집니다. 자는 수평으로 휘둘러야 합니다.', '사람 쪽으로 동전이 날아가지 않게 방향을 정하세요.'],
    patter: '"빨리 가든 천천히 가든 떨어지는 건 같이 떨어집니다."',
  });

  {
    const h = 30;
    const count = L0.stackCount(h, 500);
    const objs = {
      ...Object.fromEntries(Array.from({ length: 8 }, (_, i) => [`c${i}`, { k: 'coin', x: -0.4, z: 0.3 - i * 0.06, y: 0.012 + i * 0.04, gold: true, s: 1.2 }])),
      ruler: { k: 'pencil', x: 0.05, z: 0.0, y: 0.02, r: 90, s: 0.6 },
      mm: note(`높이 ${h}mm ÷ 500원 두께 2.0mm = ${count}개`, 0.6, -0.55, { w: 1.05, h: 0.22 }),
      ans: note(`${count}개 = ${(count * 500).toLocaleString('ko-KR')}원`, 0.6, 0.45, { w: 0.85, h: 0.26, big: true }),
      thick: note('500원 2.0mm · 100원 1.42mm\n50원 1.45mm · 10원 1.2mm', -0.6, -0.6, { w: 0.85, h: 0.3 }),
    };
    coinT({
      id: 'stack-height',
      title: '동전 탑 높이만 재고 금액 맞히기',
      en: 'Coin Stack by Height',
      cats: ['수학 원리'],
      level: 1, mins: 10,
      need: '같은 동전 여러 개, 자',
      hook: '관객이 500원짜리를 몰래 쌓아 만든 탑에 마술사가 자를 한 번 대 보고는, 세지도 않고 "7,500원"이라고 맞힙니다.',
      effect: `관객이 500원 동전을 아무렇게나 쌓아 탑을 만듭니다. 마술사는 탑 옆에 자를 세워 높이만 재고 곧바로 금액을 말합니다(예: ${h}mm → ${count}개 → ${(count * 500).toLocaleString('ko-KR')}원). 관객이 세어 보면 맞습니다.`,
      principle: '동전은 종류마다 두께가 일정합니다. 500원은 약 2.0mm라서 탑 높이(mm)를 2로 나누면 개수가 나옵니다. 100원은 1.42mm, 50원은 1.45mm, 10원은 1.2mm입니다. 마술사는 두께만 외우고 나눗셈만 하면 됩니다.',
      objs,
      show: [
        { say: '동전 탑에 자를 한 번 대 보겠습니다.', at: {} },
        { say: `${h}mm… `, at: { mm: on() } },
        { say: `${(count * 500).toLocaleString('ko-KR')}원입니다!`, at: { ans: on() }, hl: ['ans'] },
      ],
      steps: [
        { t: '동전 두께를 외웁니다',
          text: '500원 2.0mm, 100원 1.42mm(약 1.4), 50원 1.45mm, 10원(현행) 1.2mm. 500원이 가장 계산하기 쉽습니다.',
          frames: [{ say: '두께', at: { thick: on() }, secret: ['thick'] }] },
        { t: '높이를 두께로 나눕니다',
          text: `${h}mm ÷ 2.0mm = ${count}개. 탑이 기울지 않게 똑바로 세운 뒤 재야 정확합니다.`,
          tip: '자 대신 "손가락 한 마디 = 약 2cm"처럼 몸으로 재는 법을 익혀 두면 자 없이도 할 수 있습니다.',
          frames: [{ say: '나누기', at: { thick: { hide: true }, mm: on() }, secret: ['mm'] }] },
        { t: '금액으로 말합니다',
          text: `${count}개 × 500원 = ${(count * 500).toLocaleString('ko-KR')}원.`,
          frames: [{ say: '금액', at: { ans: on() }, hl: ['ans'] }] },
      ],
      marks: ['ans'],
      mistakes: ['여러 종류 동전을 섞으면 맞지 않습니다. 한 종류만 쌓게 하세요.', '오래된 동전은 닳아 조금 얇을 수 있으니 한두 개 차이는 웃으며 넘기세요.'],
      patter: '"돈은 세지 않아도 재면 압니다."',
    });
  }

  // ════════ 마음 읽기 ════════

  {
    const objs = {
      ...Object.fromEntries(Array.from({ length: 5 }, (_, i) => [`h${i}`, { k: 'coin', x: -0.9 + i * 0.3, z: -0.2, y: 0.012 }])),
      q: { k: 'note', txt: '여섯 번째는 앞? 뒤?', x: 0.75, z: -0.2, w: 0.55, h: 0.4 },
      guess: note('관객: "이번엔 뒤가 나올 차례!"', -0.3, 0.35, { w: 1.0, h: 0.2 }),
      truth: note('동전은 기억이 없다 → 앞 50%, 뒤 50%', 0, 0.68, { w: 1.2, h: 0.2 }),
    };
    mindT({
      id: 'gamblers-fallacy',
      title: '다섯 번 연속 앞면, 다음은?',
      en: "Gambler's Fallacy",
      cats: ['심리', '수학 원리'],
      level: 1, mins: 5,
      need: '동전 1개',
      hook: '동전이 다섯 번 연속 앞면이 나왔습니다. 관객 대부분이 "이번엔 뒤가 나올 차례"라고 확신하지만, 마술사는 그 생각이 착각이라는 것을 보여 줍니다.',
      effect: '동전을 던져 앞면이 다섯 번 연속 나오면(또는 그렇게 나왔다고 하고) 다음이 무엇일지 관객에게 걸게 합니다. 대부분 "뒤"에 겁니다. 마술사는 "동전은 앞에 무엇이 나왔는지 모른다"고 말하며, 여러 번 반복해 기록하면 다음 면은 여전히 반반이라는 것을 보여 줍니다.',
      principle: '"도박사의 오류"입니다. 사람은 운이 "균형을 맞추려 한다"고 느끼지만, 동전 던지기는 매번 따로 일어나는 일이라 앞의 결과가 다음 결과에 영향을 주지 않습니다. 다섯 번 연속 앞면이 나온 뒤에도 여섯 번째가 앞일 확률은 그대로 2분의 1입니다. 이 착각 때문에 도박에서 "이번엔 이길 차례"라며 돈을 잃는 사람이 많습니다.',
      objs,
      show: [
        { say: '앞, 앞, 앞, 앞, 앞! 다음은?', at: { guess: on() } },
        { say: '"뒤가 나올 차례"라고요?', at: {} },
        { say: '동전은 앞에 뭐가 나왔는지 기억하지 못합니다. 여전히 반반!', at: { truth: on() }, hl: ['q'] },
      ],
      steps: [
        { t: '연속을 만듭니다',
          text: '실제로 던져 연속이 나오면 좋지만, 미리 휜 동전이나 양면 앞면 동전(마술용품)을 쓰면 확실히 연속을 만들 수 있습니다.',
          frames: [{ say: '연속', at: {}, hl: Object.keys(objs).filter((k) => /^h\d$/.test(k)) }] },
        { t: '관객의 확신을 듣습니다',
          text: '"다음엔 뭐가 나올 것 같나요? 확신이 몇 퍼센트인가요?"라고 물어 관객의 생각을 끌어냅니다.',
          tip: '여기서 정상 동전으로 바꿔 수십 번 던져 기록하면, "앞이 다섯 번 나온 직후"에도 앞뒤가 반반쯤 나오는 것을 보여 줄 수 있습니다.',
          frames: [{ say: '착각', at: { guess: on() } }] },
        { t: '진실을 알려 줍니다',
          text: '"동전은 기억이 없습니다"라는 말로 정리합니다. 이 마술은 사람의 직감이 얼마나 쉽게 속는지 보여 주는 이야기입니다.',
          frames: [{ say: '반반', at: { truth: on() }, secret: ['truth'] }] },
      ],
      marks: ['q'],
      mistakes: ['돈을 걸게 하지 마세요. 원리를 알려 주는 것이 목적입니다.', '휜 동전이나 양면 동전을 썼다면 마지막에 꼭 밝혀 주세요.'],
      patter: '"동전은 기억력이 없습니다. 우리만 있죠."',
    });
  }

  mindT({
    id: 'muller-lyer',
    title: '같은 길이인데 달라 보이는 두 선',
    en: 'Müller-Lyer Illusion',
    cats: ['착시'],
    level: 1, mins: 3,
    need: '종이와 펜, 자',
    hook: '두 선 중 어느 쪽이 더 긴지 물으면 모두 아래쪽이라고 합니다. 자를 대 보면 두 선은 정확히 같은 길이입니다.',
    effect: '종이에 같은 길이의 선 두 개를 그리고, 한 선 양 끝에는 안쪽을 향한 화살촉(<—>)을, 다른 선에는 바깥을 향한 꼬리(>—<)를 붙입니다. 관객에게 더 긴 선을 고르게 하면 대부분 꼬리가 바깥으로 벌어진 선을 고릅니다. 자로 재면 같습니다.',
    principle: '"뮐러-리어 착시"입니다. 뇌는 선 끝의 모양을 보고 거리와 깊이를 짐작하는 습관이 있습니다. 바깥으로 벌어진 꼬리는 "방 안쪽 모서리처럼 멀리 있는" 느낌을, 안으로 오므린 화살촉은 "건물 바깥 모서리처럼 가까이 있는" 느낌을 주어, 뇌가 길이를 다르게 보정해 버립니다.',
    objs: {
      a: { k: 'note', txt: '<———————>', x: 0, z: -0.3, w: 1.2, h: 0.22, big: true },
      b: { k: 'note', txt: '>———————<', x: 0, z: 0.15, w: 1.2, h: 0.22, big: true },
      ruler: { k: 'pencil', x: 0, z: 0.45, y: 0.02, s: 1.0, hide: true },
      same: note('자로 재면 같은 길이!', 0, 0.72, { w: 0.65, h: 0.2 }),
    },
    show: [
      { say: '어느 쪽 선이 더 길까요?', at: {} },
      { say: '아래쪽이요? 자를 대 보면…', at: { ruler: on() } },
      { say: '정확히 같은 길이입니다!', at: { same: on() }, hl: ['a', 'b'] },
    ],
    steps: [
      { t: '같은 길이로 그립니다',
        text: '자로 정확히 같은 길이의 선 두 개를 그립니다.',
        frames: [{ say: '같은 선', at: {}, hl: ['a', 'b'] }] },
      { t: '끝 모양만 다르게',
        text: '한 선은 끝에 안쪽을 향한 화살촉을, 다른 선은 바깥으로 벌어진 꼬리를 붙입니다. 화살촉과 꼬리의 길이와 각도는 같게 합니다.',
        tip: '화살촉을 길게, 각도를 크게 할수록 착시가 강해집니다.',
        frames: [{ say: '끝 모양', at: { ruler: { hide: true } } }] },
      { t: '자로 확인합니다',
        text: '관객이 고른 뒤 자를 대 보입니다. 화살촉을 손가락으로 가리면 착시가 사라지는 것도 보여 주세요.',
        frames: [{ say: '같음', at: { ruler: on(), same: on() }, hl: ['a', 'b'] }] },
    ],
    marks: ['same'],
    mistakes: ['선을 대충 그리면 실제로 길이가 달라질 수 있습니다. 꼭 자로 그리세요.', '관객이 이미 아는 착시라면 "그럼 이건?" 하며 다른 착시로 넘어가세요.'],
    patter: '"눈은 길이보다 모양을 먼저 봅니다."',
  });

  // ════════ 물건 ════════

  objT({
    id: 'newspaper-ruler',
    title: '신문지 한 장에 눌려 꼼짝 못 하는 자',
    en: 'Newspaper Ruler Break',
    cats: ['셀프워킹'],
    level: 1, mins: 5,
    need: '얇은 나무 자(부러져도 되는 것)나 나무 막대, 신문지 두 장',
    hook: '테이블 끝에 반쯤 걸친 자 위에 신문지 한 장을 덮고 튀어나온 끝을 손으로 탁 내리치자, 신문지는 꿈쩍도 하지 않고 자가 뚝 부러집니다.',
    effect: '얇은 나무 막대를 테이블 가장자리에 3분의 1쯤 튀어나오게 놓고, 그 위를 신문지로 평평하게 덮습니다. 튀어나온 끝을 천천히 누르면 신문지가 쉽게 들립니다. 이번에는 손날로 탁 내리치면, 신문지는 그대로이고 막대가 부러집니다.',
    principle: '"공기의 누르는 힘"입니다. 신문지 위에는 넓은 면적에 걸쳐 공기가 누르고 있습니다(신문지 전체에 수백 kg에 해당하는 힘). 천천히 누르면 공기가 신문지 아래로 들어갈 시간이 있어 쉽게 들리지만, 빠르게 치면 공기가 들어갈 틈이 없어 신문지 위의 공기 압력이 막대를 붙잡아 버립니다. 그래서 막대가 버티지 못하고 부러집니다.',
    objs: {
      table: { k: 'note', txt: '테이블', x: -0.4, z: 0.1, w: 1.3, h: 0.8 },
      stick: { k: 'pencil', x: 0.2, z: 0.1, y: 0.03, s: 1.0 },
      paper: { k: 'cloth', x: -0.25, z: 0.1, y: 0.05, w: 0.9, color: '#e8e4d8' },
      R: hand('R', 0.95, -0.25, 0.4, { palm: 'down', s: 0.85 }),
      snap: note('뚝!', 0.75, 0.45, { w: 0.3, h: 0.2 }),
      air: note('신문지 위를 누르는 공기의 무게', -0.3, -0.6, { w: 1.0, h: 0.2 }),
    },
    show: [
      { say: '천천히 누르면 신문지가 들립니다.', at: { R: { x: 0.75, z: 0.0, y: 0.3 }, paper: { y: 0.15 }, stick: { r: -8 } } },
      { say: '이번엔 손날로 탁!', at: { paper: { y: 0.05 }, stick: { r: 0 }, R: { x: 0.75, z: 0.05, y: 0.15 } } },
      { say: '신문지는 그대로, 자만 부러졌습니다!', at: { snap: on(), stick: { s: 0.6, x: 0.05 } }, hl: ['stick', 'paper'] },
    ],
    steps: [
      { t: '신문지를 평평하게',
        text: '막대 위에 신문지를 덮고 손바닥으로 쓸어 테이블과 신문지 사이의 공기를 최대한 빼냅니다. 신문지가 넓을수록 잘 됩니다.',
        frames: [{ say: '공기 빼기', at: { air: on() }, secret: ['air'] }] },
      { t: '빠르게 내리칩니다',
        text: '튀어나온 끝을 손날로 순간적으로 세게 칩니다. 천천히 누르면 실패합니다.',
        tip: '쉽게 부러지는 얇은 막대(아이스크림 막대 등)를 쓰고, 막대 파편이 튀지 않게 얼굴을 떨어뜨리세요. 손이 다치지 않게 끝부분만 칩니다.',
        frames: [{ say: '탁', at: { air: { hide: true }, R: { x: 0.75, z: 0.05, y: 0.15 } } }, { say: '뚝', at: { snap: on(), stick: { s: 0.6, x: 0.05 } }, hl: ['stick', 'paper'] }] },
      { t: '천천히와 비교합니다',
        text: '같은 실험을 천천히 누르는 방법과 비교해 보여 주면 공기의 힘이 더 잘 느껴집니다.',
        frames: [{ say: '비교', at: {}, hl: ['paper'] }] },
    ],
    marks: ['paper'],
    mistakes: ['단단한 플라스틱 자는 부러지지 않고 손을 다칠 수 있습니다. 얇은 나무 막대를 쓰세요.', '신문지에 주름이 많으면 공기가 쉽게 들어가 실패합니다.'],
    patter: '"신문지 한 장 위에 공기 수백 킬로그램이 앉아 있습니다."',
  });

  objT({
    id: 'one-finger-chair',
    title: '손가락 하나로 의자에서 못 일어나게 하기',
    en: 'One-Finger Chair Hold',
    cats: ['셀프워킹', '심리'],
    level: 1, mins: 3,
    need: '등받이 의자 1개',
    hook: '의자에 등을 기대고 앉은 관객의 이마에 마술사가 손가락 하나만 대었을 뿐인데, 아무리 힘을 써도 일어나지 못합니다.',
    effect: '관객이 의자에 등을 대고 바르게 앉아 발을 바닥에 붙입니다. 마술사가 검지 하나를 관객의 이마에 가볍게 대고 "일어나 보세요"라고 하면, 관객은 끙끙대지만 일어나지 못합니다. 손가락을 떼면 쉽게 일어납니다.',
    principle: '"무게중심"입니다. 앉아 있다가 일어나려면 먼저 상체를 앞으로 숙여 무게중심을 발 위로 옮겨야 합니다. 이마를 손가락으로 막으면 상체를 숙일 수 없어 무게중심이 엉덩이 위에 남고, 다리 힘만으로는 일어날 수 없습니다. 힘이 센 사람도 마찬가지입니다.',
    objs: {
      chair: { k: 'note', txt: '의자', x: -0.2, z: 0.2, w: 0.7, h: 0.6 },
      head: { k: 'ball', x: -0.2, z: -0.25, y: 0.3, s: 2.2, color: '#e5b48a' },
      F: hand('R', 0.35, -0.3, 0.32, { palm: 'front', s: 0.75 }),
      com: note('무게중심이 발 위로 못 감', -0.2, 0.68, { w: 0.85, h: 0.2 }),
      try: note('끙…!', 0.6, 0.25, { w: 0.3, h: 0.2 }),
    },
    show: [
      { say: '등을 기대고 앉으세요. 손가락 하나만 이마에 대겠습니다.', at: { F: { x: 0.05, z: -0.28 } } },
      { say: '일어나 보세요!', at: { try: on(), head: { z: -0.3 } } },
      { say: '못 일어납니다. 손가락을 떼면…', at: { F: { x: 0.35, z: -0.3 }, head: { z: -0.45, y: 0.4 }, try: { hide: true } }, hl: ['head'] },
    ],
    steps: [
      { t: '바르게 앉힙니다',
        text: '관객이 등을 등받이에 붙이고, 발은 의자 앞 바닥에 두게 합니다. 발을 의자 밑으로 넣으면 일어날 수 있으니 앞에 두게 하세요.',
        frames: [{ say: '자세', at: {}, hl: ['chair'] }] },
      { t: '이마를 막습니다',
        text: '검지 끝을 이마 한가운데에 가볍게 댑니다. 세게 밀 필요는 없고, 상체가 앞으로 숙여지지 않게 막기만 하면 됩니다.',
        tip: '"제 손가락에는 특별한 힘이 있습니다"라고 말하면 더 재미있습니다. 힘센 사람에게 하면 반응이 큽니다.',
        frames: [{ say: '무게중심', at: { F: { x: 0.05, z: -0.28 }, com: on() }, secret: ['com'] }] },
      { t: '떼면 쉽게 일어납니다',
        text: '손가락을 떼면 상체를 숙여 쉽게 일어납니다. 관객에게도 다른 사람에게 해 보게 하세요.',
        frames: [{ say: '일어남', at: { com: { hide: true }, F: { x: 0.35, z: -0.3 }, head: { z: -0.45, y: 0.4 } }, hl: ['head'] }] },
    ],
    marks: ['F'],
    mistakes: ['관객이 몸을 옆으로 비틀면 일어날 수도 있습니다. 바르게 앉게 하세요.', '손가락으로 세게 밀면 목이 다칠 수 있습니다. 가볍게 대기만 하세요.'],
    patter: '"제 손가락 하나가 당신의 다리보다 셉니다."',
  });
})();
