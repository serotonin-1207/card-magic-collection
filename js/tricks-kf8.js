// 키프레임으로 적은 마술 8차분: 새 원리 위주.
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
  const stackAt = (nm, x, z, dy = 0.016) => Object.fromEntries(nm.map((n, i) => [n, { x, z, y: 0.008 + (nm.length - 1 - i) * dy, face: false }]));

  // ════════ 힌두 글림프스 ════════
  function hinduGlimpse({ id, title, en, sel, ids, hw, unit, deckName, variant }) {
    // ids: 덱 위에서부터. 오른손이 아래쪽 덩어리(rightPart)를 쥐고, 왼손으로 위쪽을 끌어내린다.
    const nm = names('g', ids.length);
    const objs = cards(ids, 'g');
    const nameOf = (cid) => nm[ids.indexOf(cid)];
    const left = ids.slice(0, 6), right = ids.slice(7);
    const key = right[right.length - 1];
    put(objs, stackAt(nm, 0.4, 0.1));
    objs[nameOf(sel)].x = 1.0; objs[nameOf(sel)].z = 0.6; objs[nameOf(sel)].y = 0.008;
    const leftPos = Object.fromEntries(left.map((cid, i, a) => [nameOf(cid), { x: -0.4, z: 0.15, y: 0.008 + (a.length - 1 - i) * 0.016 }]));
    const rightPos = Object.fromEntries(right.map((cid, i) => [nameOf(cid), { x: 0.4, z: 0.1, y: 0.3 + (right.length - 1 - i) * 0.016 }]));
    const selOn = { [nameOf(sel)]: { x: -0.4, z: 0.15, y: 0.008 + left.length * 0.016, face: false } };
    const tilt = { [nameOf(key)]: { x: 0.4, z: 0.1, y: 0.3, face: true } };
    const t = {
      id, title, en,
      cats: ['손기술'],
      level: 2, mins: 40,
      need: hw ? '화투 1벌' : '일반 덱',
      hook: `관객이 ${unit}를 섞는 도중에 돌려놓았는데, 마술사는 그 ${unit}를 찾아냅니다.`,
      effect: `마술사가 ${deckName}를 힌두 셔플로 섞다가 멈추고, 관객이 고른 ${unit}를 왼손 덩어리 위에 올리게 합니다. 오른손 덩어리를 그 위에 얹고 계속 섞습니다. 그래도 마술사는 관객의 ${unit}를 찾아냅니다.`,
      principle: `힌두 글림프스라는 기술입니다. 오른손 덩어리를 관객 ${unit} 위에 얹기 직전, 오른손을 살짝 기울여 그 덩어리의 맨 아래 ${unit}를 슬쩍 봅니다. 이 ${unit}가 "열쇠"가 되어 관객 ${unit} 바로 위에 놓입니다.${variant ? ' 트럼프판과 같은 원리입니다.' : ' "열쇠 카드"를 섞는 동작 속에 숨긴 것입니다.'}`,
      objs,
      show: [
        { say: `${deckName}를 섞습니다. 멈추면 고른 ${unit}를 왼손 덩어리 위에 올리세요.`, at: { ...leftPos, ...rightPos } },
        { say: '올려 주세요.', at: selOn },
        { say: '그 위에 나머지를 얹고 계속 섞습니다.', at: Object.fromEntries(right.map((cid, i) => [nameOf(cid), { x: -0.4, z: 0.15, y: 0.008 + (left.length + 1 + right.length - 1 - i) * 0.016 }])) },
        { say: `당신의 ${unit}는 이것입니다.`, at: { [nameOf(sel)]: { x: 0.6, z: 0.55, y: 0.008, face: true } }, hl: [nameOf(sel)] },
      ],
      steps: [
        { t: '힌두 셔플로 섞다가 멈춥니다',
          text: `오른손으로 ${deckName}를 쥐고 왼손으로 위쪽을 조금씩 끌어내립니다. 관객이 멈추라고 하면 멈추고, 관객 ${unit}를 왼손 덩어리 위에 올리게 합니다.`,
          frames: [{ say: '왼손 덩어리 위에 관객 패', at: { ...leftPos, ...rightPos, ...selOn }, secret: [nameOf(sel)] }] },
        { t: '얹기 직전 바닥을 봅니다',
          text: `오른손 덩어리를 관객 ${unit} 위로 가져가면서 손목을 살짝 돌려 덩어리 맨 아래 ${unit}(${nameKo(key)})를 봅니다. 시선은 관객에게 두고 눈만 아주 잠깐 내립니다.`,
          tip: '"잘 섞이게 다시 하겠습니다"라는 말과 함께 하면 자연스럽습니다.',
          frames: [{ say: '맨 아래를 슬쩍 봅니다', at: tilt, secret: [nameOf(key)] }] },
        { t: '열쇠 다음 패를 찾습니다',
          text: `얹고 나서 계속 힌두 셔플을 해도 됩니다. 덩어리째 옮기는 동안 열쇠와 관객 ${unit}는 붙어 있습니다. 앞면을 훑어 열쇠 바로 다음 ${unit}를 찾습니다.`,
          frames: [{ say: '열쇠 다음이 관객 패', at: { ...Object.fromEntries(right.map((cid, i) => [nameOf(cid), { x: -0.4, z: 0.15, y: 0.008 + (left.length + 1 + right.length - 1 - i) * 0.016, face: false }])), [nameOf(sel)]: { x: 0.6, z: 0.55, y: 0.008, face: true } }, hl: [nameOf(sel)] }] },
      ],
      marks: [nameOf(key)],
      labels3d: [{ id: nameOf(key), text: '열쇠' }],
      mistakes: ['힌두 셔플은 덩어리째 옮기므로 두 장이 떨어지지 않지만, 리플 셔플을 하면 떨어집니다.', '바닥을 볼 때 고개를 숙이면 들킵니다.'],
      patter: '"섞으면 섞을수록 카드는 제게 더 가까워집니다."',
    };
    return hw ? hwT(t) : cardT(t);
  }
  hinduGlimpse({ id: 'hindu-glimpse', title: '섞는 중에 엿보기', en: 'Hindu Glimpse', sel: '8D', ids: (() => { const r = pick(12, ['8D'], 151); return [...r.slice(0, 6), '8D', ...r.slice(6)]; })(), unit: '카드', deckName: '덱' });
  hinduGlimpse({ id: 'hw-hindu-glimpse', title: '섞는 중에 엿보는 화투', en: 'Hwatu Hindu Glimpse', sel: 'H11G', ids: (() => { const r = pickHw(12, ['H11G'], 153); return [...r.slice(0, 6), 'H11G', ...r.slice(6)]; })(), hw: true, unit: '패', deckName: '화투', variant: true });

  // ════════ 더블 언더컷 ════════
  {
    const top = 'AC';
    const ids = [top, ...pick(9, [top], 154)];
    const r = L0.doubleUndercut(ids, 4);
    const nm = names('u', ids.length);
    const nameOf = (cid) => nm[ids.indexOf(cid)];
    const objs = cards(ids, 'u');
    put(objs, stackAt(nm, 0, 0.15));
    const pos = (order, gapAbove) => Object.fromEntries(order.map((cid, i) => [nameOf(cid), { x: 0, z: 0.15, y: 0.008 + (order.length - 1 - i) * 0.016 + (gapAbove && i < order.indexOf(gapAbove) + 1 ? 0.03 : 0), face: false }]));
    const k = nameOf(top);
    cardT({
      id: 'double-undercut',
      title: '두 번 떼어 올리기',
      en: 'Double Undercut',
      cats: ['손기술'],
      level: 2, mins: 40,
      need: '일반 덱',
      hook: '덱을 평범하게 두 번 컷했을 뿐인데, 맨 위의 관객 카드가 맨 아래로 가 있습니다.',
      effect: '관객 카드를 덱 맨 위에 올리고 덱을 손에서 두 번 컷합니다. 관객은 카드가 섞였다고 생각하지만, 마술사는 그 카드가 맨 아래에 있다는 것을 압니다. 다른 마술의 준비 동작으로 쓰입니다.',
      principle: '맨 위 카드 바로 아래에 왼손 새끼손가락 살로 틈을 잡습니다. ① 틈 아래 덩어리의 아래쪽 절반을 오른손으로 떼어 맨 위에 올리고, ② 틈 아래에 남은 덩어리를 전부 떼어 맨 위에 올립니다. 그러면 틈 위에 있던 맨 위 카드가 맨 아래로 갑니다.',
      objs,
      show: [
        { say: '당신의 카드를 맨 위에 둡니다.', at: { [k]: { face: true } } },
        { say: '한 번 컷하고,', at: { ...pos(r.step1), [k]: { ...pos(r.step1)[k], face: false } } },
        { say: '한 번 더 컷합니다.', at: pos(r.step2) },
        { say: '관객 카드는 맨 아래에 있습니다.', at: { [k]: { x: 0.7, z: 0.5, y: 0.008, face: true } }, hl: [k] },
      ],
      steps: [
        { t: '맨 위 카드 아래에 틈을 잡습니다',
          text: '관객 카드를 맨 위에 올린 뒤, 덱을 가지런히 하면서 그 카드 바로 아래에 왼손 새끼손가락 살을 끼웁니다.',
          frames: [{ say: '맨 위 한 장 아래 틈', at: pos(ids, top), secret: [k] }] },
        { t: '아래쪽 절반을 떼어 올립니다',
          text: '오른손으로 틈 아래 덩어리의 아래쪽 절반쯤을 떼어 맨 위에 올립니다. 틈은 그대로 유지합니다.',
          frames: [{ say: '① 아래 절반을 위로', at: pos(r.step1, top), secret: [k] }] },
        { t: '틈 아래를 전부 떼어 올립니다',
          text: '이번에는 틈 아래에 남은 덩어리를 전부 떼어 맨 위에 올립니다. 관객 카드가 맨 아래로 갑니다.',
          tip: '두 번의 컷을 같은 리듬으로 하세요. 평범한 컷 두 번처럼 보여야 합니다.',
          frames: [{ say: '② 틈 아래 전부를 위로', at: pos(r.step2), secret: [k] }] },
      ],
      marks: [k],
      labels3d: [{ id: k, text: '관객 카드' }],
      mistakes: ['첫 번째 컷에서 틈을 놓치면 실패합니다.', '두 번째 컷을 빠르게 하면 틈이 보입니다.'],
      patter: '"그냥 잘 섞어 두겠습니다."',
    });
  }

  // ════════ 동전 ════════

  coinT({
    id: 'coin-from-bill',
    title: '지폐 속에서 나오는 동전',
    en: 'Coin From Bill',
    cats: ['손기술'],
    level: 1, mins: 15,
    need: '지폐 1장, 동전 1개',
    hook: '앞뒤를 보여 준 빈 지폐를 접었다 펴면 그 안에서 동전이 나옵니다.',
    effect: '지폐의 앞뒤를 보여 주고 세 번 접습니다. 손가락으로 톡 두드리고 펴면 지폐 안에 동전이 있습니다.',
    principle: '동전은 처음부터 지폐 뒤에 엄지로 눌러 붙여 두었습니다. 앞뒤를 보여 줄 때는 지폐를 돌리는 손이 동전을 늘 관객 반대쪽에 둡니다. 지폐를 접으면서 동전이 접힌 안쪽에 들어가게 합니다.',
    objs: {
      bill: { k: 'bill', x: 0, z: 0.0, y: 0.32, txt: '1000' },
      coin: { k: 'coin', x: 0.05, z: 0.02, y: 0.3, hide: true },
      R: hand('R', 0.32, 0.1, 0.28, { palm: 'front' }),
    },
    show: [
      { say: '빈 지폐입니다. 앞도 뒤도 비어 있습니다.', at: { bill: { r: 180 } } },
      { say: '세 번 접습니다.', at: { bill: { r: 0, s: 0.35 } } },
      { say: '톡 두드리고 펴면…', at: { bill: { s: 1 }, coin: on({ y: 0.34 }) } },
      { say: '동전이 나왔습니다.', at: { coin: { y: 0.35 } }, hl: ['coin'] },
    ],
    steps: [
      { t: '동전을 지폐 뒤에 붙여 둡니다',
        text: '지폐를 엄지와 손가락으로 쥐고, 엄지로 동전을 지폐 뒤 가운데에 눌러 붙입니다.',
        frames: [{ say: '지폐 뒤의 동전', at: { coin: on() }, secret: ['coin'] }] },
      { t: '앞뒤를 보여 줍니다',
        text: '지폐를 돌려 뒤를 보여 줄 때 동전을 쥔 손이 함께 돌아 동전이 늘 관객 반대쪽에 있게 합니다.',
        tip: '거울 앞에서 지폐를 돌릴 때 동전이 보이지 않는 각도를 찾아 연습하세요.',
        frames: [{ say: '동전은 늘 뒤쪽', at: { bill: { r: 180 } }, secret: ['coin'] }] },
      { t: '접고 펼칩니다',
        text: '지폐를 위에서, 아래에서, 옆에서 접으면 동전이 안쪽에 갇힙니다. 두드린 뒤 펼치면 동전이 나옵니다.',
        frames: [{ say: '안쪽에 갇힌 동전', at: { bill: { r: 0, s: 0.35 } }, secret: ['coin'] }, { say: '동전이 나옵니다', at: { bill: { s: 1 }, coin: { y: 0.35 } }, hl: ['coin'] }] },
    ],
    marks: ['coin'],
    mistakes: ['동전이 크면 지폐 너머로 비칩니다. 작은 동전을 쓰세요.'],
    patter: '"지폐는 동전을 낳습니다. 이자라고 하죠."',
  });

  coinT({
    id: 'bobo-switch',
    title: '던지는 사이 바뀌는 동전',
    en: 'Bobo Switch',
    cats: ['손기술'],
    level: 2, mins: 60,
    need: '100원, 500원 동전 하나씩',
    hook: '오른손의 100원을 왼손으로 던졌는데, 왼손에 떨어진 것은 500원입니다.',
    effect: '오른손 손끝의 100원을 보여 주고 왼손으로 톡 던집니다. 왼손을 펴면 500원이 되어 있습니다.',
    principle: '보보 스위치라는 기술입니다. 500원은 오른손 손바닥에 숨겨 둡니다. 던지는 동작을 하는 순간 손끝의 100원은 손가락 안쪽으로 감추고, 손바닥의 500원을 놓아 왼손으로 떨어뜨립니다. 동전이 날아가는 짧은 순간에는 무엇이 날아가는지 보이지 않습니다.',
    objs: {
      L: hand('L', -0.45, 0.2, 0.25),
      R: hand('R', 0.4, 0.0, 0.45, { palm: 'down' }),
      a: { k: 'coin', x: 0.4, z: -0.3, y: 0.48 },
      b: { k: 'coin', x: 0.4, z: 0.0, y: 0.4, gold: true, hide: true },
    },
    show: [
      { say: '100원입니다.', at: {} },
      { say: '왼손으로 던집니다.', at: { R: { x: -0.15, z: 0.0, y: 0.5 }, a: { x: -0.15, z: -0.05, y: 0.45, hide: true }, b: on({ x: -0.45, z: 0.15, y: 0.3 }) } },
      { say: '500원이 되었습니다.', at: { R: { x: 0.4, z: 0.0, y: 0.45 }, a: { x: 0.4, z: -0.02, y: 0.4 } }, hl: ['b'] },
    ],
    steps: [
      { t: '500원을 손바닥에 숨깁니다',
        text: '500원을 오른손 손바닥에 숨기고(손바닥에 숨기기), 100원은 엄지와 검지 끝으로 들어 보여 줍니다.',
        frames: [{ say: '손바닥의 500원', at: { b: on() }, secret: ['b'] }] },
      { t: '던지는 순간 바꿉니다',
        text: '왼손 쪽으로 손을 휘두르며 손가락을 오므려 100원을 손가락 안쪽으로 감추고, 동시에 손바닥 힘을 빼 500원을 왼손으로 떨어뜨립니다.',
        tip: '처음에는 동전 하나로 손바닥에서 던지는 연습부터 하세요. 던지는 소리가 실제 던질 때와 같아야 합니다.',
        frames: [{ say: '100원은 손가락 안, 500원은 날아감', at: { R: { x: -0.15, z: 0.0, y: 0.5 }, a: { x: -0.15, z: -0.05, y: 0.45 }, b: { x: -0.45, z: 0.15, y: 0.3 } }, secret: ['a', 'b'] }] },
      { t: '왼손을 펴서 보여 줍니다',
        text: '왼손을 펴면 500원입니다. 오른손의 100원은 기회를 봐서 주머니에 넣습니다.',
        frames: [{ say: '500원', at: { R: { x: 0.4, z: 0.0, y: 0.45 }, a: { x: 0.4, z: -0.02, y: 0.4 } }, hl: ['b'], secret: ['a'] }] },
    ],
    marks: ['b'],
    mistakes: ['동전 두 개가 부딪히는 소리가 나면 들킵니다.', '"100원이 500원으로"(문지르기)와 함께 하면 같은 효과를 두 가지 방법으로 보여 줄 수 있습니다.'],
    patter: '"동전은 하늘을 날면 몸값이 오릅니다."',
  });

  // ════════ 시계 두드리기 ════════
  {
    const n = 5;
    const c = L0.clockTap(n);
    const objs = {};
    for (let h = 1; h <= 12; h++) {
      const a = (h / 12) * Math.PI * 2 - Math.PI / 2;
      objs[`h${h}`] = { k: 'note', txt: String(h), x: Math.cos(a) * 0.62, z: Math.sin(a) * 0.62, w: 0.22, h: 0.2, big: true };
    }
    objs.pen = { k: 'pencil', x: 1.0, z: 0.75, r: 30 };
    const at = (h) => { const a = (h / 12) * Math.PI * 2 - Math.PI / 2; return { pen: { x: Math.cos(a) * 0.95, z: Math.sin(a) * 0.95, y: 0.06, r: (Math.atan2(Math.sin(a), Math.cos(a)) * 180) / Math.PI, s: 0.6 } }; };
    const random = [9, 3, 7, 1, 10, 4, 6];
    const taps = [...random, ...Array.from({ length: c.stopAt - 7 }, (_, i) => 12 - i)];
    mindT({
      id: 'clock-tap',
      title: '시계 위를 두드려 맞히기',
      en: 'Clock Tap Prediction',
      cats: ['셀프워킹', '수학 원리'],
      level: 1, mins: 15,
      need: '시계 그림 (종이에 1~12)',
      hook: '마술사가 시계 숫자를 아무렇게나 두드리는 것 같은데, 관객이 "멈춰"라고 할 때 펜이 정확히 관객이 생각한 숫자 위에 있습니다.',
      effect: '관객이 시계의 숫자 하나를 생각합니다. 마술사가 펜으로 숫자를 하나씩 두드릴 때마다 관객은 생각한 수의 다음 수부터 속으로 하나씩 세다가, 20이 되면 "멈춰"라고 말합니다. 그때 펜은 관객이 생각한 숫자 위에 있습니다.',
      principle: '관객은 생각한 수 n에서 시작해 20까지 세므로 (20 − n)번째 두드림에서 멈춥니다. 마술사는 처음 7번은 아무 곳이나 두드리고, 8번째에 12를, 그 뒤로는 11, 10, 9 … 순서로 시계 반대 방향으로 두드립니다. 그러면 (20 − n)번째 두드림은 언제나 n 위에 있습니다.',
      objs,
      show: [
        { say: '시계의 숫자 하나를 생각하세요. 두드릴 때마다 그다음 수부터 속으로 세다가 20에서 "멈춰"라고 하세요.', at: {} },
        ...taps.map((h, i) => ({ say: `${i + 1}번째 두드림`, at: at(h), hl: [`h${h}`], ms: 800 })),
        { say: `"멈춰!" 펜은 ${n} 위에 있습니다.`, at: {}, hl: [`h${n}`] },
      ],
      steps: [
        { t: '처음 7번은 아무 곳이나',
          text: '관객이 세기 시작하면 처음 7번은 아무 숫자나 두드립니다. 관객이 몇에서 시작했든 7번 안에는 멈추지 않습니다(12에서 시작해도 8번째에 멈춤).',
          frames: random.map((h, i) => ({ say: `${i + 1}번째: 아무 곳`, at: at(h), hl: [`h${h}`], ms: 700 })) },
        { t: '8번째는 12, 그다음은 거꾸로',
          text: '8번째에 12를 두드리고, 9번째 11, 10번째 10 … 이렇게 시계 반대 방향으로 하나씩 두드립니다.',
          tip: '두드리는 소리와 리듬을 처음부터 끝까지 일정하게 하세요. 7번째 이후 규칙이 바뀐 것을 느끼지 못하게 합니다.',
          frames: taps.slice(7).map((h, i) => ({ say: `${8 + i}번째: ${h}`, at: at(h), hl: [`h${h}`], ms: 800 })) },
        { t: '"멈춰"에서 끝납니다',
          text: `관객이 생각한 수가 ${n}이면 ${c.stopAt}번째에 "멈춰"라고 하고, 그때 펜은 ${c.hour} 위에 있습니다.`,
          frames: [{ say: `펜은 ${n} 위`, at: {}, hl: [`h${n}`] }] },
      ],
      marks: [`h${n}`],
      mistakes: ['관객이 생각한 수부터 세면(다음 수가 아니라) 한 칸 어긋납니다. "다음 수부터"를 꼭 말하세요.', '처음 7번 안에 12를 두드려도 괜찮지만, 8번째는 반드시 12입니다.'],
      patter: '"시계는 당신의 마음과 같은 속도로 갑니다."',
    });
  }

  // ════════ 물리 마술 ════════

  objT({
    id: 'coin-under-glass',
    title: '물컵 아래로 사라지는 동전',
    en: 'Vanishing Coin Under Glass',
    cats: ['착시', '수학 원리'],
    level: 1, mins: 5,
    need: '투명한 유리컵, 물, 접시나 뚜껑, 동전',
    hook: '물컵 아래 놓인 동전이 옆에서 보면 감쪽같이 사라집니다.',
    effect: '동전을 테이블에 놓고 그 위에 빈 유리컵을 올립니다. 동전이 컵 옆으로 잘 보입니다. 컵에 물을 붓고 접시로 덮으면, 옆에서 아무리 봐도 동전이 보이지 않습니다. 컵을 들면 동전은 그대로 있습니다.',
    principle: '빛의 전반사입니다. 컵에 물이 차면 동전에서 나온 빛이 컵 옆면을 지나가지 못하고 물과 유리의 경계에서 다시 안쪽으로 꺾여 버립니다. 그래서 옆에서는 동전이 보이지 않고, 위에서만 보이는데 그 위를 접시로 막았기 때문에 사라진 것처럼 보입니다.',
    objs: {
      coin: { k: 'coin', x: 0, z: 0.0 },
      glass: { k: 'glass', x: 0, z: 0.0 },
      lid: note('접시', 0, 0.0, { y: 0.34, w: 0.42, h: 0.42 }),
    },
    show: [
      { say: '동전 위에 빈 컵을 올립니다. 동전이 보입니다.', at: {} },
      { say: '물을 붓고 접시로 덮습니다.', at: { glass: { water: true }, lid: on() } },
      { say: '옆에서 보면 동전이 사라졌습니다.', at: { coin: { hide: true } } },
      { say: '컵을 들면 그대로 있습니다.', at: { glass: { y: 0.5, water: false }, lid: { hide: true }, coin: { hide: false } }, hl: ['coin'] },
    ],
    steps: [
      { t: '빈 컵으로는 보입니다',
        text: '빈 컵 아래의 동전은 옆에서도 잘 보입니다. 관객에게 옆에서 보게 합니다.',
        frames: [{ say: '보입니다', at: {} }] },
      { t: '물을 채우고 위를 막습니다',
        text: '컵에 물을 가득 붓고 접시나 뚜껑으로 위를 덮습니다. 이제 옆에서 보면 동전이 사라집니다. 앱 화면에서는 이해를 돕기 위해 동전을 숨겨 표시합니다.',
        tip: '컵 바닥이 평평하고 두꺼운 유리컵일수록 잘 됩니다. 집에 있는 컵으로 미리 시험해 보세요.',
        frames: [{ say: '빛이 옆으로 나오지 못합니다', at: { glass: { water: true }, lid: on(), coin: { hide: true } }, secret: ['glass'] }] },
      { t: '컵을 들어 보여 줍니다',
        text: '컵을 들면 동전이 그대로 있습니다. 왜 그런지 원리를 설명해 주면 과학 시간처럼 즐길 수 있습니다.',
        frames: [{ say: '그대로 있습니다', at: { glass: { y: 0.5, water: false }, lid: { hide: true }, coin: { hide: false } }, hl: ['coin'] }] },
    ],
    marks: ['coin'],
    mistakes: ['위를 막지 않으면 위에서 동전이 보입니다.', '얇고 바닥이 오목한 컵은 효과가 약합니다.'],
    patter: '"물은 동전을 숨겨 주는 커튼입니다."',
  });

  objT({
    id: 'glass-paper',
    title: '거꾸로 들어도 쏟아지지 않는 물',
    en: 'Upside-Down Water Glass',
    cats: ['수학 원리'],
    level: 1, mins: 10,
    need: '유리컵, 물, 엽서나 두꺼운 종이 (싱크대 위에서 연습)',
    hook: '물을 가득 담은 컵을 종이 한 장으로 덮고 거꾸로 들어도 물이 쏟아지지 않습니다.',
    effect: '컵에 물을 가득 채우고 엽서를 덮습니다. 엽서를 손으로 누른 채 컵을 거꾸로 뒤집고 손을 떼면, 엽서가 붙어 물이 쏟아지지 않습니다.',
    principle: '대기압입니다. 공기는 사방에서 누르고 있어서, 아래에서 엽서를 미는 힘이 컵 안 물의 무게보다 훨씬 큽니다. 물과 엽서 사이의 표면장력이 틈을 막아 공기가 들어가지 못하게 합니다.',
    objs: {
      glass: { k: 'glass', x: 0, z: 0.0, water: true },
      card: { k: 'note', txt: '엽서', x: 0, z: 0.0, y: 0.33, w: 0.42, h: 0.42 },
      H: hand('R', 0.0, 0.0, 0.45, { palm: 'down', hide: true }),
    },
    show: [
      { say: '물을 가득 채우고 엽서를 덮습니다.', at: {} },
      { say: '엽서를 누른 채 뒤집습니다.', at: { glass: { flip: true, y: 0.5 }, card: { y: 0.33 }, H: on({ y: 0.25, palm: 'up' }) } },
      { say: '손을 떼어도 쏟아지지 않습니다.', at: { H: { hide: true } }, hl: ['card'] },
    ],
    steps: [
      { t: '물을 가득 채웁니다',
        text: '컵에 물을 넘칠 듯 가득 채웁니다. 공기가 적을수록 잘 됩니다.',
        frames: [{ say: '가득', at: {} }] },
      { t: '엽서로 덮고 뒤집습니다',
        text: '엽서를 덮고 손바닥으로 꾹 누른 채 컵을 재빨리 뒤집습니다.',
        tip: '처음에는 꼭 싱크대나 대야 위에서 연습하세요.',
        frames: [{ say: '누른 채 뒤집기', at: { glass: { flip: true, y: 0.5 }, card: { y: 0.33 }, H: on({ y: 0.25, palm: 'up' }) } }] },
      { t: '손을 뗍니다',
        text: '엽서에서 손을 천천히 떼면 엽서가 붙어 있습니다. 컵을 기울이지 않고 똑바로 들고 있어야 합니다.',
        frames: [{ say: '대기압이 받칩니다', at: { H: { hide: true } }, hl: ['card'] }] },
    ],
    marks: ['card'],
    mistakes: ['컵을 기울이면 공기가 들어가 쏟아집니다.', '얇은 종이는 젖어서 휘어집니다. 엽서나 코팅된 종이를 쓰세요.'],
    patter: '"하늘이 이 종이를 받쳐 주고 있습니다."',
  });
})();
