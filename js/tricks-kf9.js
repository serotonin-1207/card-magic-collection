// 키프레임으로 적은 마술 9차분: 새 원리 위주.
(function () {
  const L0 = globalThis.Logic;
  const { add, cards, pick, names, nameKo } = globalThis.KF;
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

  // ════════ 완벽하게 섞으면 돌아오는 순서 (아웃 파로) ════════
  function faroTrick({ id, title, en, ids, hw, unit, label }) {
    const nm = names('f', ids.length);
    const objs = cards(ids, 'f', { face: true });
    const nameOf = (cid) => nm[ids.indexOf(cid)];
    const row = (order) => Object.fromEntries(order.map((cid, i) => [nameOf(cid), { x: -1.05 + i * 0.3, z: 0.05, y: 0.008 + i * 0.004 }]));
    const halves = (order) => {
      const h = order.length / 2;
      return Object.fromEntries(order.map((cid, i) => [nameOf(cid), i < h
        ? { x: -1.05 + i * 0.6, z: -0.35, y: 0.008 + i * 0.004 }
        : { x: -0.75 + (i - h) * 0.6, z: 0.45, y: 0.008 + i * 0.004 }]));
    };
    put(objs, row(ids));
    const orders = [ids];
    for (let k = 0; k < 3; k++) orders.push(L0.outFaro(orders[k]));
    const n = ids.length;
    const t = {
      id, title, en,
      cats: ['수학 원리', '셀프워킹'],
      level: 2, mins: 30,
      need: hw ? '화투 8장 (1~8월 한 장씩)' : '카드 8장 (A~8)',
      hook: `${unit} ${n}장을 빈틈없이 엇갈려 세 번 섞었는데, 처음 순서 그대로 돌아옵니다.`,
      effect: `${label} 순서대로 놓인 ${unit} ${n}장을 반으로 나눠 한 장씩 엇갈려 끼웁니다. 순서가 뒤죽박죽이 됩니다. 한 번 더, 또 한 번 더 섞습니다. 그런데 세 번째가 끝나자 ${unit}가 처음 순서로 돌아와 있습니다.`,
      principle: `"파로 셔플"이라는 완벽한 섞기입니다. 정확히 반으로 나눠 위 덩어리의 ${unit}가 맨 위에 오도록 한 장씩 엇갈려 끼우면(아웃 파로), ${n}장은 3번 만에 처음 순서로 돌아옵니다. 52장 트럼프 한 벌도 아웃 파로를 8번 하면 처음 순서로 돌아옵니다. 섞기는 정해진 규칙대로 자리를 바꾸는 일이라서 같은 섞기를 되풀이하면 언젠가 반드시 제자리로 돌아옵니다.`,
      objs,
      show: [
        { say: `${label} 순서대로 놓습니다.`, at: {} },
        ...[0, 1, 2].flatMap((k) => [
          { say: `${k + 1}번째: 반으로 나눠서`, at: halves(orders[k]) },
          { say: k < 2 ? '한 장씩 엇갈려 끼웁니다.' : '엇갈려 끼우면… 처음 순서입니다!', at: row(orders[k + 1]), ...(k === 2 ? { hl: nm } : {}) },
        ]),
      ],
      steps: [
        { t: '정확히 반으로 나눕니다',
          text: `${unit} ${n}장을 앞에서부터 4장, 뒤에서부터 4장으로 정확히 나눕니다. 위 덩어리는 위쪽 줄, 아래 덩어리는 아래쪽 줄입니다.`,
          frames: [{ say: '위 4장 / 아래 4장', at: halves(orders[0]), secret: [nm[0], nm[n / 2]] }] },
        { t: '위 덩어리부터 한 장씩 엇갈려 끼웁니다',
          text: `위 덩어리 첫 ${unit}, 아래 덩어리 첫 ${unit}, 위 덩어리 둘째, 아래 덩어리 둘째 … 순서로 한 장씩 번갈아 놓습니다. 맨 앞은 언제나 위 덩어리의 ${unit}입니다(아웃 파로).`,
          tip: `손으로 하는 파로 셔플은 어렵지만, 테이블 위에서 한 장씩 번갈아 놓으면 누구나 정확히 할 수 있습니다. 관객에게 직접 시켜도 됩니다.`,
          frames: [{ say: '1번째 섞기', at: row(orders[1]), secret: [nm[0]] }] },
        { t: '세 번 되풀이합니다',
          text: `같은 방법으로 두 번 더 섞으면 처음 순서로 돌아옵니다. ${n}장은 3번, 52장은 8번입니다.`,
          frames: [{ say: '2번째 섞기', at: row(orders[2]) }, { say: '3번째: 제자리', at: row(orders[3]), hl: nm }] },
      ],
      marks: [nm[0]],
      labels3d: [{ id: nm[0], text: '맨 앞은 그대로' }],
      mistakes: ['아래 덩어리부터 끼우면(인 파로) 돌아오는 횟수가 달라집니다. 늘 위 덩어리가 맨 앞입니다.', '한 번이라도 두 장을 겹쳐 놓으면 순서가 돌아오지 않습니다.'],
      patter: '"섞을수록 엉망이 될 것 같지요? 그런데 완벽한 혼돈은 질서로 돌아옵니다."',
    };
    return hw ? hwT(t) : cardT(t);
  }
  faroTrick({ id: 'faro-restore', title: '세 번 섞으면 제자리', en: 'Faro Restore', ids: ['AS', '2S', '3S', '4S', '5S', '6S', '7S', '8S'], unit: '카드', label: 'A부터 8까지' });
  {
    const first = (m) => L0.hwatuDeck().find((c) => parseInt(c.slice(1), 10) === m);
    faroTrick({ id: 'hw-faro', title: '세 번 섞으면 제자리인 화투', en: 'Hwatu Faro Restore', ids: [1, 2, 3, 4, 5, 6, 7, 8].map(first), hw: true, unit: '패', label: '1월부터 8월까지' });
  }

  // ════════ 구부린 카드 ════════
  {
    const sel = 'QD';
    const crimp = '4C';
    const deck = [sel, ...pick(8, [sel, crimp], 161), crimp];
    const r = L0.crimpLocate(deck, 4);
    const nm = names('k', deck.length);
    const nameOf = (cid) => nm[deck.indexOf(cid)];
    const objs = cards(deck, 'k');
    const pile = (order, x = 0, z = 0.1) => Object.fromEntries(order.map((cid, i) => [nameOf(cid), { x, z, y: 0.008 + (order.length - 1 - i) * 0.016, face: false }]));
    put(objs, pile(deck.slice(1)));
    objs[nameOf(sel)].x = 0.8; objs[nameOf(sel)].z = 0.55; objs[nameOf(sel)].face = true;
    const s = nameOf(sel), c = nameOf(crimp);
    const cutOut = (order, k) => ({ ...pile(order.slice(0, k), -0.7, 0.1), ...pile(order.slice(k), 0, 0.1) });
    cardT({
      id: 'crimp-locate',
      title: '구부린 모서리의 비밀',
      en: 'Corner Crimp Locator',
      cats: ['손기술'],
      level: 1, mins: 15,
      need: '일반 덱 (구부려도 되는 것)',
      hook: '관객이 카드를 덱 위에 올리고 마음대로 컷했는데, 마술사가 한 번 컷하자 그 카드가 맨 위에 있습니다.',
      effect: '관객이 고른 카드를 덱 맨 위에 올리고 원하는 만큼 컷합니다. 마술사는 덱을 받아 한 번 컷하고 맨 위 카드를 뒤집습니다. 관객의 카드입니다.',
      principle: '"크림프"라는 방법입니다. 미리 덱 맨 아래 카드의 한쪽 모서리를 살짝 구부려 둡니다. 관객 카드를 맨 위에 올리고 컷하면, 맨 아래였던 구부린 카드가 관객 카드 바로 위에 붙어 오게 됩니다. 마술사는 엄지로 덱 모서리를 훑어 구부린 카드에서 생기는 틈을 느끼고, 그 아래에서 컷하면 관객 카드가 맨 위로 옵니다.',
      objs,
      show: [
        { say: '카드를 고르셨으면 덱 맨 위에 올려 주세요.', at: { [s]: { x: 0, z: 0.1, y: 0.008 + 9 * 0.016, face: false } } },
        { say: '마음대로 컷하세요.', at: cutOut(deck, 4) },
        { say: '합칩니다.', at: pile(r.afterCut) },
        { say: '제가 한 번 컷하면…', at: cutOut(r.afterCut, r.afterCut.indexOf(crimp) + 1) },
        { say: '맨 위가 당신의 카드입니다.', at: { ...pile(r.final), [s]: { x: 0.7, z: 0.55, y: 0.008, face: true } }, hl: [s] },
      ],
      steps: [
        { t: '맨 아래 카드 모서리를 구부립니다',
          text: '공연 전에 덱 맨 아래 카드의 오른쪽 아래 모서리를 손톱으로 살짝 위로 구부려 둡니다. 덱을 가지런히 놓으면 그 모서리 아래로 아주 작은 틈이 생깁니다.',
          tip: '구부린 정도는 옆에서 봐서 거의 보이지 않을 만큼이면 충분합니다. 엄지로 훑으면 걸리는 느낌이 납니다.',
          frames: [{ say: '맨 아래의 구부린 카드', at: {}, secret: [c] }] },
        { t: '관객 카드를 위에 올리고 컷하게 합니다',
          text: '관객 카드를 덱 맨 위에 올리게 하고 컷하게 합니다. 아래 덩어리를 위로 올리면, 덱 맨 아래였던 구부린 카드가 관객 카드 바로 위에 놓입니다. 여러 번 컷해도 둘은 붙어 있습니다.',
          frames: [{ say: '맨 위에 관객 카드', at: { [s]: { x: 0, z: 0.1, y: 0.008 + 9 * 0.016, face: false } }, secret: [s, c] }, { say: '컷하면 둘이 붙음', at: pile(r.afterCut), secret: [s, c] }] },
        { t: '구부린 카드 아래에서 컷합니다',
          text: '덱을 받아 오른손 엄지로 뒤쪽 모서리를 훑어 틈을 찾고, 구부린 카드 바로 아래에서 컷합니다. 이제 구부린 카드는 맨 아래, 관객 카드는 맨 위입니다.',
          frames: [{ say: '틈 아래에서 컷', at: cutOut(r.afterCut, r.afterCut.indexOf(crimp) + 1), secret: [c] }, { say: '맨 위가 관객 카드', at: pile(r.final), hl: [s], secret: [c] }] },
      ],
      marks: [c],
      labels3d: [{ id: c, text: '구부린 카드' }],
      mistakes: ['많이 구부리면 관객이 봅니다.', '공연이 끝나면 구부린 카드를 펴 두세요. 다른 사람이 같은 방법을 알 수도 있습니다.'],
      patter: '"카드가 저에게 신호를 보내 줍니다. 아주 작은 목소리로요."',
    });
  }

  // ════════ 러시아의 곰 ════════
  {
    const lines = [
      ['① 1~10 중 수 하나', '1부터 10까지 수 하나를 생각하세요.'],
      ['② ×9', '9를 곱하세요.'],
      ['③ 자릿수 더하기', '두 자리면 두 숫자를 더하세요.'],
      ['④ −5', '5를 빼세요.'],
      ['⑤ ㄱ1 ㄴ2 ㄷ3 ㄹ4…', '그 수 번째 자음을 떠올리세요. ㄱ이 1, ㄴ이 2입니다.'],
      ['⑥ 그 자음의 나라', '그 자음으로 시작하는 나라를 하나 떠올리세요.'],
      ['⑦ 그 나라의 동물', '그 나라 하면 떠오르는 동물을 생각하세요.'],
    ];
    const objs = Object.fromEntries(lines.map(([txt], i) => [`l${i}`, note(txt, -0.4, -0.78 + i * 0.25, { w: 1.2, h: 0.2 })]));
    objs.env = { k: 'note', txt: '봉투', x: 1.0, z: 0.0, w: 0.5, h: 0.32 };
    objs.pred = note('러시아\n곰', 1.0, 0.0, { w: 0.5, h: 0.4, big: true });
    mindT({
      id: 'russia-bear',
      title: '러시아의 곰',
      en: 'Russian Bear (Denmark Force)',
      cats: ['수학 원리', '셀프워킹'],
      level: 1, mins: 5,
      need: '종이, 봉투',
      hook: '관객이 마음대로 고른 수에서 시작했는데, 마지막에 떠올린 나라와 동물이 봉투 속 예언과 같습니다.',
      effect: '관객이 1부터 10까지 수 하나를 생각하고 몇 가지 계산을 합니다. 나온 수로 자음을 떠올리고, 그 자음으로 시작하는 나라와 그 나라의 동물을 생각합니다. 봉투를 열면 "러시아, 곰"이라고 적혀 있습니다.',
      principle: '1~10의 어떤 수에 9를 곱해도 자릿수의 합은 9입니다(9, 18, 27 … 90). 5를 빼면 언제나 4, 네 번째 자음은 ㄹ입니다. ㄹ로 시작하는 나라를 물으면 대부분 "러시아"를 떠올리고, 러시아 하면 대부분 "곰"을 떠올립니다. 앞은 수학이고 뒤는 심리입니다.',
      objs,
      show: [
        ...lines.map(([, say], i) => ({ say, at: { [`l${i}`]: on() } })),
        { say: '봉투를 열어 보세요.', at: { env: { hide: true }, pred: on() }, hl: ['pred'] },
      ],
      steps: [
        { t: '어떤 수든 4가 됩니다',
          text: '9를 곱한 수의 자릿수 합은 언제나 9입니다. 5를 빼면 4. 관객이 무엇을 골랐든 이제 모두 4를 생각하고 있습니다.',
          frames: [{ say: '9의 배수 → 자릿수 합 9 → 4', at: { l0: on(), l1: on(), l2: on(), l3: on() }, secret: ['l2', 'l3'] }] },
        { t: '4는 ㄹ, ㄹ은 러시아',
          text: 'ㄱ, ㄴ, ㄷ, ㄹ — 네 번째 자음은 ㄹ입니다. ㄹ로 시작하는 나라는 많지 않아 대부분 러시아를 떠올립니다.',
          tip: '말을 빨리 이어 가세요. 오래 생각할 틈을 주면 루마니아나 라오스가 나옵니다.',
          frames: [{ say: 'ㄹ → 러시아', at: { l4: on(), l5: on() }, secret: ['l4', 'l5'] }] },
        { t: '봉투를 엽니다',
          text: '동물까지 물은 뒤 봉투를 열게 합니다. 예언에는 미리 "러시아, 곰"이라고 적어 둡니다.',
          frames: [{ say: '러시아, 곰', at: { l6: on(), env: { hide: true }, pred: on() }, hl: ['pred'] }] },
      ],
      marks: ['pred'],
      mistakes: ['나라와 동물은 심리라서 가끔 빗나갑니다. 그럴 때는 "ㄹ로 시작하는 나라를 생각하셨죠?"라고 자음까지만 맞혀도 충분히 놀랍습니다.', '자릿수를 더할 때 계산이 틀리지 않게 천천히 시키세요.'],
      patter: '"당신 머릿속은 지금 아주 추운 곳에 가 있습니다."',
    });
  }

  // ════════ 동전 ════════

  coinT({
    id: 'coin-into-glass',
    title: '컵 속으로 날아가는 동전',
    en: 'Coin Into Glass',
    cats: ['손기술'],
    level: 2, mins: 30,
    need: '동전 2개, 유리컵',
    hook: '오른손의 동전을 컵 쪽으로 던지는 시늉만 했는데, 컵 안에서 "딸그락" 소리가 나고 동전이 들어 있습니다.',
    effect: '왼손으로 빈 유리컵을 위에서 쥐고, 오른손 손끝의 동전을 보여 줍니다. 오른손으로 컵을 향해 던지는 시늉을 하면 컵 안에 동전이 떨어집니다. 오른손은 비어 있습니다.',
    principle: '같은 동전이 두 개입니다. 하나는 처음부터 왼손 손바닥에 숨겨 둔 채 컵을 위에서 쥡니다. 오른손이 던지는 시늉을 하며 동전을 손가락 안쪽에 감추는 순간, 왼손이 손바닥 힘을 빼 숨긴 동전을 컵에 떨어뜨립니다. 소리가 "날아온 증거"가 됩니다.',
    objs: {
      glass: { k: 'glass', x: -0.45, z: 0.1 },
      b: { k: 'coin', x: -0.45, z: 0.1, y: 0.42, hide: true },
      L: hand('L', -0.45, 0.1, 0.45, { palm: 'down' }),
      R: hand('R', 0.55, 0.15, 0.4),
      a: { k: 'coin', x: 0.55, z: -0.15, y: 0.45 },
    },
    show: [
      { say: '빈 컵과 동전 하나입니다.', at: {} },
      { say: '컵을 향해 던집니다!', at: { R: { x: 0.2, closed: true }, a: { x: 0.2, z: 0.05, hide: true } } },
      { say: '딸그락!', at: { b: on({ y: 0.04 }) } },
      { say: '동전은 컵 안에, 오른손은 비었습니다.', at: { R: { closed: false, x: 0.55 }, L: { y: 0.6 } }, hl: ['b'] },
    ],
    steps: [
      { t: '왼손에 동전을 숨기고 컵을 쥡니다',
        text: '동전 하나를 왼손 손바닥에 숨긴 채(손바닥에 숨기기), 컵 입구를 위에서 손가락으로 감싸 쥡니다. 숨긴 동전은 컵 입구 바로 위에 있습니다.',
        frames: [{ say: '왼손 손바닥의 동전', at: { b: on() }, secret: ['b'] }] },
      { t: '던지는 시늉을 합니다',
        text: '오른손으로 동전을 보여 준 뒤 컵을 향해 던지는 시늉을 하며 동전을 손가락 안쪽에 감춥니다(손가락에 숨기기).',
        tip: '오른손이 멈추는 순간과 왼손이 동전을 놓는 순간이 같아야 합니다.',
        frames: [{ say: '오른손 동전은 손가락 안', at: { R: { x: 0.2, closed: true }, a: { x: 0.2, z: 0.05 } }, secret: ['a', 'b'] }] },
      { t: '왼손이 동전을 떨어뜨립니다',
        text: '같은 순간 왼손 손바닥 힘을 빼 숨긴 동전을 컵에 떨어뜨립니다. 소리가 나면 컵을 들어 흔들어 보여 줍니다. 오른손 동전은 주머니에 손을 넣을 때 버립니다.',
        frames: [{ say: '컵 안으로 떨어짐', at: { b: { y: 0.04 } }, hl: ['b'], secret: ['a'] }] },
    ],
    marks: ['b'],
    mistakes: ['왼손이 동전을 놓을 때 손이 움직이면 들킵니다. 손바닥 힘만 뺍니다.', '오른손을 너무 빨리 펴면 감춘 동전이 보입니다.'],
    patter: '"동전은 물 냄새를 맡으면 그쪽으로 날아갑니다."',
  });

  {
    // 네 모서리의 동전이 한 모서리로 모인다 (매트릭스)
    const A = { x: -0.5, z: -0.3 }, B = { x: 0.5, z: -0.3 }, C = { x: -0.5, z: 0.4 }, D = { x: 0.5, z: 0.4 };
    const ids = ['3H', '6S', '9D', 'JC'];
    const objs = {};
    const cn = { A: 'ca', B: 'cb', C: 'cc', D: 'cd' };
    ids.forEach((id, i) => { objs[Object.values(cn)[i]] = { k: 'card', id, x: 1.25, z: 0.65, y: 0.008 + i * 0.016, face: false }; });
    objs.a = { k: 'coin', ...A };
    objs.b = { k: 'coin', ...B };
    objs.c = { k: 'coin', ...C };
    objs.d = { k: 'coin', ...D };
    objs.e = { k: 'coin', x: 0.95, z: 0.1, y: 0.4, hide: true };
    objs.R = hand('R', 0.95, 0.1, 0.42, { palm: 'down' });
    const cover = (P, n, up = false) => ({ [n]: up ? { x: P.x + (P.x < 0 ? -0.42 : 0.42), z: P.z, y: 0.12 } : { x: P.x, z: P.z, y: 0.03 } });
    const hAt = (P) => ({ x: P.x + (P.x < 0 ? -0.42 : 0.42), z: P.z + 0.55 });
    const atA = (list) => Object.fromEntries(list.map((c, i) => [c, { x: A.x - 0.12 * (list.length - 1) / 2 + i * 0.12, z: A.z, y: 0.011 + i * 0.002, hide: false }]));
    const palm = (c, P) => ({ [c]: { ...hAt(P), y: 0.28, hide: true }, R: { ...hAt(P), y: 0.3 } });
    const covered = { ...cover(A, 'ca'), ...cover(B, 'cb'), ...cover(C, 'cc'), ...cover(D, 'cd') };
    coinT({
      id: 'coin-matrix',
      title: '한 모서리로 모이는 동전',
      en: 'Coin Matrix',
      cats: ['손기술'],
      level: 3, mins: 90,
      need: '같은 동전 5개, 카드 4장',
      hook: '네 모서리에 하나씩 놓고 카드로 덮은 동전이 하나씩 한 모서리로 옮겨 가 마지막에는 네 개가 모두 한곳에 모입니다.',
      effect: '테이블 네 모서리에 동전을 하나씩 놓고 카드로 덮습니다. 오른쪽 위 카드를 들면 동전이 없고, 왼쪽 위 카드를 들면 두 개가 있습니다. 이렇게 하나씩 옮겨 가서 마지막에는 왼쪽 위에 네 개가 모입니다.',
      principle: '동전이 하나 더 있습니다. 오른손 손바닥에 숨긴 다섯 번째 동전을 처음 카드를 덮을 때 왼쪽 위에 몰래 놓습니다. 그 뒤로는 카드를 들어 올릴 때마다 그 밑의 동전을 손바닥으로 집어 숨기고, 다음에 왼쪽 위 카드를 다시 덮을 때 그 동전을 놓습니다. 마지막에 집은 동전 하나는 손에 남습니다.',
      objs,
      show: [
        { say: '네 모서리에 동전 하나씩.', at: {} },
        { say: '카드로 덮습니다.', at: covered },
        { say: '오른쪽 위 카드를 들면… 없습니다.', at: { ...cover(B, 'cb', true), ...palm('b', B) } },
        { say: '왼쪽 위를 들면 두 개.', at: { ...cover(B, 'cb'), ...cover(A, 'ca', true), ...atA(['a', 'e']), R: hAt(A) } },
        { say: '왼쪽 아래도… 없습니다.', at: { ...cover(A, 'ca'), b: { x: A.x + 0.06, z: A.z, y: 0.012 }, ...cover(C, 'cc', true), ...palm('c', C) } },
        { say: '왼쪽 위는 세 개.', at: { ...cover(C, 'cc'), ...cover(A, 'ca', true), ...atA(['a', 'e', 'b']), R: hAt(A) } },
        { say: '오른쪽 아래도… 없습니다.', at: { ...cover(A, 'ca'), c: { x: A.x + 0.06, z: A.z, y: 0.012 }, ...cover(D, 'cd', true), ...palm('d', D) } },
        { say: '네 개가 모두 모였습니다.', at: { ...cover(D, 'cd'), ...cover(A, 'ca', true), ...atA(['a', 'e', 'b', 'c']), R: { x: 0.95, z: 0.1 }, d: { x: 0.95, z: 0.1 } }, hl: ['a', 'e', 'b', 'c'] },
      ],
      steps: [
        { t: '다섯 번째 동전을 숨깁니다',
          text: '동전 하나를 오른손 손바닥에 숨겨 둡니다(손바닥에 숨기기). 나머지 넷을 모서리에 놓습니다.',
          frames: [{ say: '손바닥의 다섯 번째 동전', at: { e: on() }, secret: ['e'] }] },
        { t: '덮으면서 하나를 놓습니다',
          text: '카드로 네 모서리를 덮을 때, 왼쪽 위를 마지막으로 덮으면서 손바닥 힘을 빼 숨긴 동전을 카드 아래에 놓습니다.',
          frames: [{ say: '왼쪽 위에 몰래 하나', at: { ...covered, ...atA(['a', 'e']), R: hAt(A) }, secret: ['e', 'ca'] }] },
        { t: '들 때 집고, 덮을 때 놓습니다',
          text: '오른쪽 위 카드를 오른손으로 들어 올리면서 손가락으로 동전을 끌어 손바닥에 숨깁니다. 카드를 내려놓고 왼쪽 위 카드를 들어 두 개를 보여 준 뒤, 다시 덮으면서 숨긴 동전을 그 아래에 놓습니다. 이것을 되풀이합니다.',
          tip: '카드는 늘 손바닥을 아래로 한 채 손가락 끝으로 들어 올립니다. 동전을 집는 손과 카드를 드는 손이 같은 동작이 되도록 연습하세요.',
          frames: [
            { say: '들면서 집기', at: { ...cover(B, 'cb', true), ...palm('b', B) }, secret: ['b'] },
            { say: '덮으면서 놓기', at: { ...cover(B, 'cb'), ...cover(A, 'ca'), b: { x: A.x + 0.06, z: A.z, y: 0.012, hide: false }, R: hAt(A) }, secret: ['b'] },
          ] },
        { t: '마지막 하나는 손에 남습니다',
          text: '마지막 모서리에서 집은 동전은 놓지 않고 손에 남깁니다. 왼쪽 위에는 이미 네 개가 있습니다. 남은 동전은 카드를 정리하며 주머니로 보냅니다.',
          frames: [{ say: '손에 하나 남음', at: { ...cover(C, 'cc'), ...cover(D, 'cd'), ...cover(A, 'ca', true), ...atA(['a', 'e', 'b', 'c']), d: { x: 0.95, z: 0.1, y: 0.4, hide: true }, R: { x: 0.95, z: 0.1 } }, secret: ['d'], hl: ['a', 'e', 'b', 'c'] }] },
      ],
      marks: ['e'],
      labels3d: [{ id: 'e', text: '다섯 번째 동전' }],
      mistakes: ['동전 소리가 나면 들킵니다. 테이블에 천을 깔고 하세요.', '모서리 카드를 들 때마다 같은 손, 같은 속도로 들어야 합니다.'],
      patter: '"동전들도 혼자 있으면 외로운가 봅니다."',
    });
  }

  coinT({
    id: 'wobble-flip',
    title: '언제나 앞면이 나오는 동전 던지기',
    en: 'Wobble Coin Flip',
    cats: ['손기술'],
    level: 2, mins: 30,
    need: '동전 1개',
    hook: '동전을 몇 번을 던져도 마술사가 말한 면이 나옵니다.',
    effect: '마술사가 "앞면"이라고 말하고 동전을 엄지로 튕겨 던져 받습니다. 손을 펴면 앞면입니다. 다섯 번을 던져도 모두 앞면입니다.',
    principle: '동전은 사실 뒤집히지 않습니다. 엄지로 동전 가운데가 아니라 가장자리 한쪽을 살짝 쳐 올리면 동전이 공중에서 빙글빙글 도는 대신 "흔들리며" 올라갔다 내려옵니다. 빛이 반짝여 도는 것처럼 보이지만 처음 위를 보던 면이 그대로 위입니다.',
    objs: {
      R: hand('R', 0.3, 0.1, 0.25),
      L: hand('L', -0.3, 0.1, 0.25, { hide: true }),
      coin: { k: 'coin', x: 0.3, z: 0.05, y: 0.3 },
      call: note('앞면!', -0.6, -0.55, { w: 0.5, h: 0.22, big: true }),
    },
    show: [
      { say: '"앞면!"이라고 말합니다.', at: { call: on() } },
      { say: '튕겨 올립니다.', at: { coin: { y: 0.7, r: 30 } } },
      { say: '받아서…', at: { coin: { y: 0.3, r: 0, x: 0.0 }, R: { x: 0.0 } } },
      { say: '앞면입니다. 몇 번을 해도 앞면입니다.', at: {}, hl: ['coin'] },
    ],
    steps: [
      { t: '엄지 위에 동전을 얹습니다',
        text: '주먹을 가볍게 쥐고 엄지손톱 위에 동전을 얹습니다. 앞면이 위로 오게 둡니다.',
        frames: [{ say: '앞면이 위', at: {}, secret: ['coin'] }] },
      { t: '가장자리를 쳐서 흔들리게 올립니다',
        text: '엄지로 동전 가운데가 아니라 바깥쪽 가장자리만 살짝 튕깁니다. 동전이 뒤집히지 않고 흔들리며 올라갑니다. 손목을 함께 튕기면 도는 것처럼 보입니다.',
        tip: '처음에는 낮게 던지며 연습하세요. 반짝이는 정도가 진짜 던질 때와 비슷해야 합니다.',
        frames: [{ say: '흔들리며 올라감', at: { coin: { y: 0.7, r: 30 } }, secret: ['coin'] }, { say: '흔들리며 내려옴', at: { coin: { y: 0.6, r: -20 } }, secret: ['coin'] }] },
      { t: '뒤집지 말고 받습니다',
        text: '손바닥으로 받아 그대로 보여 줍니다. 손등에 엎어 받으면 면이 바뀌니, 손바닥에서 바로 보여 주세요.',
        frames: [{ say: '앞면 그대로', at: { coin: { y: 0.3, r: 0, x: 0.0 }, R: { x: 0.0 } }, hl: ['coin'] }] },
    ],
    marks: ['coin'],
    mistakes: ['너무 높이 던지면 흔들림이 보입니다.', '내기에 쓰면 안 됩니다. 마술로만 보여 주세요.'],
    patter: '"이 동전은 제 말을 아주 잘 듣습니다."',
  });

  // ════════ 물리·도구 마술 ════════

  objT({
    id: 'clip-float',
    title: '물 위에 뜨는 클립',
    en: 'Floating Paper Clip',
    cats: ['수학 원리'],
    level: 1, mins: 10,
    need: '물컵, 클립, 휴지 조각',
    hook: '쇠로 만든 클립이 물 위에 둥둥 떠 있습니다.',
    effect: '클립을 물에 떨어뜨리면 가라앉습니다. 그런데 마술사가 "주문"을 걸고 다시 올려놓으면 클립이 물 위에 떠 있습니다.',
    principle: '표면장력입니다. 물 표면은 얇은 막처럼 서로 끌어당기고 있어서, 가벼운 물건을 아주 살살 올리면 막이 받쳐 줍니다. 휴지 조각 위에 클립을 올려 물에 띄우면, 휴지가 젖어 가라앉으면서 클립만 살며시 표면에 남습니다.',
    objs: {
      glass: { k: 'glass', x: 0, z: 0.0, water: true },
      tissue: note('휴지', 0, 0.0, { y: 0.29, w: 0.28, h: 0.2 }),
      clip: { k: 'clip', x: 0.55, z: 0.25, r: 90, s: 1.6 },
    },
    show: [
      { say: '쇠 클립은 물에 가라앉습니다.', at: { clip: { x: 0, z: 0.0, y: 0.05 } } },
      { say: '주문을 걸고 다시 올리면…', at: { clip: { x: 0, z: 0.0, y: 0.3 }, tissue: on() } },
      { say: '휴지가 가라앉고,', at: { tissue: { y: 0.05 } } },
      { say: '클립은 물 위에 떠 있습니다.', at: { tissue: { hide: true } }, hl: ['clip'] },
    ],
    steps: [
      { t: '휴지 조각 위에 클립을 올립니다',
        text: '휴지를 클립보다 조금 크게 뜯어 물 위에 띄우고, 그 위에 클립을 살며시 올립니다.',
        frames: [{ say: '휴지 위의 클립', at: { tissue: on(), clip: { x: 0, z: 0.0, y: 0.3 } }, secret: ['tissue'] }] },
      { t: '휴지가 가라앉기를 기다립니다',
        text: '휴지가 물을 먹어 천천히 가라앉으면 클립은 물의 표면에 남습니다. 연필 끝으로 휴지 가장자리를 살짝 눌러 주면 더 빨리 가라앉습니다.',
        tip: '물에 세제가 섞이면 표면장력이 약해져 실패합니다. 깨끗한 컵을 쓰세요.',
        frames: [{ say: '휴지만 가라앉음', at: { tissue: { y: 0.05 } }, secret: ['tissue'] }] },
      { t: '떠 있는 클립을 보여 줍니다',
        text: '클립 주변의 물 표면이 살짝 눌려 있는 것이 보입니다. 표면장력을 설명해 주면 과학 마술이 됩니다. 마지막에 세제를 한 방울 떨어뜨리면 클립이 바로 가라앉습니다.',
        frames: [{ say: '표면장력', at: { tissue: { hide: true }, clip: { y: 0.3 } }, hl: ['clip'] }] },
    ],
    marks: ['clip'],
    mistakes: ['클립을 손으로 바로 올리면 거의 가라앉습니다.', '큰 클립은 너무 무거워 뜨지 않습니다.'],
    patter: '"물에도 피부가 있습니다."',
  });

  {
    const t = L0.fallTime(6.8);
    objT({
      id: 'bill-catch',
      title: '잡을 수 없는 지폐',
      en: 'Uncatchable Bill',
      cats: ['수학 원리'],
      level: 1, mins: 5,
      need: '지폐 1장',
      hook: '떨어지는 지폐를 잡으면 가져가라고 했는데, 아무도 잡지 못합니다.',
      effect: '마술사가 지폐의 위 끝을 쥐고, 관객은 지폐 가운데 양옆에 엄지와 검지를 벌리고 기다립니다. 마술사가 예고 없이 놓으면 관객은 손가락을 오므리지만 지폐는 이미 빠져나간 뒤입니다.',
      principle: `반응 시간입니다. 사람이 보고 손가락을 움직이기까지 보통 0.2초쯤 걸립니다. 그런데 지폐가 반쯤(약 6.8cm) 떨어지는 데는 ${t.toFixed(2)}초밖에 걸리지 않습니다. 눈으로 보고 잡으려 하면 늘 늦습니다.`,
      objs: {
        bill: { k: 'bill', x: 0, z: -0.2, y: 0.4, r: 90, txt: '1000' },
        R: hand('R', 0.0, -0.55, 0.45, { palm: 'down', closed: true }),
        L: hand('L', 0.3, -0.15, 0.3),
      },
      show: [
        { say: '이 지폐를 잡으면 드립니다. 가운데에 손가락을 벌리고 기다리세요.', at: {} },
        { say: '놓습니다!', at: { R: { closed: false }, bill: { y: 0.008, z: 0.45 } } },
        { say: '손가락이 오므려졌을 때는 이미 늦었습니다.', at: { L: { closed: true } }, hl: ['bill'] },
      ],
      steps: [
        { t: '지폐 위 끝을 쥡니다',
          text: '지폐를 세로로 세워 위 끝을 쥡니다. 관객은 지폐 가운데 높이에서 엄지와 검지를 2~3cm 벌리고 기다리게 합니다. 지폐에 손가락이 닿으면 안 됩니다.',
          frames: [{ say: '가운데에서 기다림', at: {}, secret: ['L'] }] },
        { t: '예고 없이 놓습니다',
          text: '"하나, 둘, 셋" 같은 신호 없이 그냥 놓습니다. 신호가 있으면 미리 손을 움직여 잡을 수 있습니다.',
          tip: `지폐가 반쯤 떨어지는 데 ${t.toFixed(2)}초, 사람의 반응은 약 0.2초입니다.`,
          frames: [{ say: '놓는 순간', at: { R: { closed: false }, bill: { y: 0.2, z: 0.15 } }, secret: ['bill'] }] },
        { t: '이미 빠져나갑니다',
          text: '관객의 손가락이 닫힐 때 지폐는 이미 아래로 빠져나갔습니다. 마술사가 직접 잡을 때는 놓는 순간을 알고 있으므로 쉽게 잡습니다.',
          frames: [{ say: '늦었습니다', at: { R: { closed: false }, bill: { y: 0.008, z: 0.45 }, L: { closed: true } }, hl: ['bill'] }] },
      ],
      marks: ['bill'],
      mistakes: ['관객이 지폐를 잡고 있는 손을 보고 있으면 조금 빨라집니다. 지폐 가운데를 보라고 하세요.', '긴 지폐(만 원권)일수록 잘 됩니다.'],
      patter: '"이 돈은 너무 빨라서 아무도 못 가져갑니다."',
    });
  }

  objT({
    id: 'arms-knot',
    title: '두 끝을 놓지 않고 묶는 매듭',
    en: 'Crossed-Arms Knot',
    cats: ['수학 원리', '셀프워킹'],
    level: 1, mins: 5,
    need: '끈 (1m쯤)',
    hook: '끈의 양 끝을 한 번도 놓지 않았는데, 가운데에 매듭이 생깁니다.',
    effect: '관객에게 끈 양 끝을 쥐고 놓지 않은 채 매듭을 만들어 보라고 하면 아무도 못 합니다. 마술사는 팔짱을 낀 채 양 끝을 집고 팔을 풀어 단숨에 매듭을 만듭니다.',
    principle: '위상수학입니다. 끈의 두 끝을 놓지 않으면 끈에 매듭을 새로 만들 수 없습니다. 그런데 팔짱을 끼면 팔이 이미 "매듭" 모양입니다. 그 상태로 끈을 집고 팔을 풀면, 팔에 있던 매듭이 끈으로 옮겨 갑니다.',
    objs: {
      rope: { k: 'rope', x: 0, z: 0.3, len: 1.2 },
      L: hand('L', -0.75, -0.2, 0.3),
      R: hand('R', 0.75, -0.2, 0.3),
      knot: { k: 'ball', x: 0, z: 0.3, y: 0.32, s: 0.75, color: '#d9c49a', hide: true },
    },
    show: [
      { say: '양 끝을 놓지 않고 매듭을 만들 수 있을까요?', at: {} },
      { say: '팔짱을 끼고,', at: { L: { x: 0.45, z: 0.0 }, R: { x: -0.45, z: -0.1, y: 0.35 } } },
      { say: '끈의 양 끝을 집습니다.', at: { L: { x: 0.6, z: 0.3, y: 0.3, closed: true }, R: { x: -0.6, z: 0.3, y: 0.35, closed: true } } },
      { say: '팔을 풀면 매듭이 생깁니다.', at: { L: { x: -0.7, z: 0.3 }, R: { x: 0.7, z: 0.3 }, rope: { y: 0.32 }, knot: on() }, hl: ['knot'] },
    ],
    steps: [
      { t: '팔짱을 낍니다',
        text: '끈을 테이블에 가로로 놓고, 끈 앞에서 팔짱을 낍니다. 한 손은 다른 팔 위로, 한 손은 다른 팔 아래로 나옵니다.',
        frames: [{ say: '팔이 이미 매듭 모양', at: { L: { x: 0.45, z: 0.0 }, R: { x: -0.45, z: -0.1, y: 0.35 } }, secret: ['L', 'R'] }] },
      { t: '팔짱을 낀 채 양 끝을 집습니다',
        text: '팔짱을 풀지 말고 오른손으로 왼쪽 끝을, 왼손으로 오른쪽 끝을 집습니다. 한쪽 손이 팔 아래로 나와 있어서 집기가 조금 어색하지만 괜찮습니다.',
        frames: [{ say: '양 끝을 집음', at: { L: { x: 0.6, z: 0.3, y: 0.3, closed: true }, R: { x: -0.6, z: 0.3, y: 0.35, closed: true } }, secret: ['L', 'R'] }] },
      { t: '끝을 쥔 채 팔을 풉니다',
        text: '끈 끝을 놓지 말고 팔을 양옆으로 쭉 풉니다. 팔에 있던 꼬임이 끈으로 넘어가 가운데에 매듭이 생깁니다.',
        tip: '관객에게 먼저 실컷 시도하게 한 뒤에 보여 주면 효과가 큽니다.',
        frames: [{ say: '매듭이 옮겨 감', at: { L: { x: -0.7, z: 0.3 }, R: { x: 0.7, z: 0.3 }, rope: { y: 0.32 }, knot: on() }, hl: ['knot'] }] },
    ],
    marks: ['knot'],
    mistakes: ['팔을 풀기 전에 끝을 놓으면 매듭이 안 생깁니다.', '끈이 짧으면 팔을 다 풀 수 없습니다. 1m 이상이 좋습니다.'],
    patter: '"매듭은 끈이 아니라 제 팔에 있었습니다."',
  });
})();
