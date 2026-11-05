// 키프레임으로 적은 마술 3차분.
(function () {
  const L0 = globalThis.Logic;
  const { add, stack, cards, pick, pickHw, names, nameKo } = globalThis.KF;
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
      objs.pred = note(env, 1.1, -0.72, { w: 0.48, h: 0.28 });
    }
    const last = `n${lines.length - 1}`;
    const show = [
      { say: startSay, at: {} },
      ...lines.map(([, say], i) => ({ say, at: { [`n${i}`]: on() } })),
      env ? { say: final, at: { env: { hide: true }, pred: on() }, hl: ['pred', last] } : { say: final, at: {}, hl: [last] },
    ];
    return { objs, show, marks: env ? ['pred'] : [last], ...meta };
  }

  // ════════ 트럼프·화투 공통 ════════

  // 리플 포스: 강요할 카드 위에 새끼손가락 틈을 잡고, "멈춰"가 어디서 나오든 틈 위를 들어 올린다
  function riffleForce({ id, title, en, deckIds, force, hw, unit, deckName }) {
    const nm = names('r', deckIds.length);
    const objs = cards(deckIds, 'r');
    const at = 6; // 강요할 카드는 위에서 7번째(틈 아래)
    const order = [...deckIds.slice(1, at + 1), deckIds[0], ...deckIds.slice(at + 1)];
    put(objs, Object.fromEntries(deckIds.map((cid, i) => [nm[i], { x: 0, z: 0.15, y: 0.008 + (deckIds.length - 1 - i) * 0.016 }])));
    const idx = (cid) => nm[deckIds.indexOf(cid)];
    const mid = Object.fromEntries(order.map((cid, i) => [idx(cid), { x: 0, z: 0.15, y: 0.008 + (order.length - 1 - i) * 0.016 + (i < at ? 0.03 : 0) }]));
    const lifted = Object.fromEntries(order.slice(0, at).map((cid, i) => [idx(cid), { x: 0.8, z: 0.1, y: 0.008 + (at - 1 - i) * 0.016 }]));
    const k = idx(force);
    objs.env = { k: 'note', txt: '예언', x: -1.0, z: -0.6, w: 0.42, h: 0.28 };
    objs.pred = note(`예언: ${nameKo(force)}`, -1.0, -0.6, { w: 0.62, h: 0.28 });
    const t = {
      id, title, en,
      cats: ['손기술'],
      level: 3, mins: 60,
      need: hw ? '화투 1벌, 예언 메모' : '일반 덱, 예언 메모',
      hook: `${deckName} 모서리를 촤르르 넘기다 관객이 원할 때 "멈춰"라고 해도, 멈춘 자리에는 예언한 ${unit}가 있습니다.`,
      effect: `마술사가 예언을 적어 둡니다. ${deckName} 모서리를 엄지로 촤르르 넘기는 동안 관객이 아무 때나 "멈춰"라고 말합니다. 멈춘 자리에서 ${deckName}를 갈라 보면 그 ${unit}가 예언과 같습니다.`,
      principle: `맨 위의 예언 ${unit}를 ${deckName} 가운데로 옮기며 그 위에 왼손 새끼손가락 살로 틈(브레이크)을 잡아 둡니다("새끼손가락 브레이크" 참고). 넘기는 소리는 진짜지만, "멈춰"가 어디서 나오든 오른손은 틈 위의 덩어리를 들어 올립니다. 넘기는 속도와 손이 덮고 있어서 관객은 멈춘 자리와 들어 올린 자리가 다른 것을 알 수 없습니다.`,
      objs,
      show: [
        { say: `예언을 적어 두었습니다. ${deckName}를 넘길 테니 원할 때 "멈춰"라고 하세요.`, at: mid },
        { say: '촤르르… 멈췄습니다.', at: {} },
        { say: '그 자리에서 갈라 보면…', at: lifted },
        { say: `멈춘 자리의 ${unit}입니다.`, at: { [k]: { x: -0.3, z: 0.45, y: 0.008, face: true } } },
        { say: '예언과 같습니다.', at: { env: { hide: true }, pred: on() }, hl: [k, 'pred'] },
      ],
      steps: [
        { t: `예언 ${unit}를 가운데로 보내며 틈을 잡습니다`,
          text: `맨 위 ${unit}를 예언으로 적은 뒤, 위쪽 몇 장을 아래로 컷하듯 옮겨 그 ${unit}를 가운데로 보냅니다. 이때 옮긴 덩어리와 예언 ${unit} 사이에 왼손 새끼손가락 살을 끼워 틈을 잡습니다.`,
          frames: [{ say: '틈 바로 아래가 예언', at: mid, secret: [k] }] },
        { t: '모서리를 넘기고 "멈춰"를 기다립니다',
          text: `오른손 엄지로 ${deckName} 앞쪽 모서리를 위에서부터 촤르르 넘깁니다. 관객이 "멈춰"라고 하면 넘기기를 멈춥니다.`,
          tip: '처음 넘길 때는 일부러 끝까지 넘겨 "천천히 다시 할게요"라고 하면, 두 번째에 관객이 꼭 멈추게 됩니다.',
          frames: [{ say: '넘기는 곳과 상관없이', at: {}, secret: [k] }] },
        { t: '틈 위 덩어리를 들어 올립니다',
          text: '멈춘 자리가 아니라 틈 위의 덩어리를 오른손으로 들어 올립니다. 들어 올린 동작이 넘기던 동작과 이어져 보여야 합니다.',
          frames: [{ say: '틈 위를 들어 올립니다', at: lifted, secret: [k] }] },
        { t: '관객이 가져가 확인합니다',
          text: `남은 덩어리 맨 위 ${unit}를 관객이 가져가 보고, 예언과 비교합니다.`,
          frames: [{ say: '예언과 같습니다', at: { [k]: { x: -0.3, z: 0.45, y: 0.008, face: true }, env: { hide: true }, pred: on() }, hl: [k, 'pred'] }] },
      ],
      marks: [k],
      labels3d: [{ id: k, text: '예언' }],
      mistakes: ['틈을 놓치면 엉뚱한 카드가 나옵니다. 넘기는 동안 새끼손가락을 빼지 마세요.', '"멈춰" 소리가 났는데도 넘기던 손이 계속 움직이면 수상합니다. 바로 멈추세요.'],
      patter: '"멈추는 순간은 당신 마음입니다. 저는 손을 멈추기만 하겠습니다."',
    };
    return hw ? hwT(t) : cardT(t);
  }
  riffleForce({ id: 'riffle-force', title: '멈춘 자리의 예언 카드', en: 'Riffle Force', deckIds: ['9D', ...pick(13, ['9D'], 101)], force: '9D', unit: '카드', deckName: '덱' });
  riffleForce({ id: 'hw-riffle-force', title: '멈춘 자리의 예언 패', en: 'Hwatu Riffle Force', deckIds: ['H6Y', ...pickHw(13, ['H6Y'], 102)], force: 'H6Y', hw: true, unit: '패', deckName: '화투' });

  // 스냅 체인지: 더블 리프트로 둘째 카드를 보여 주고, 손가락을 튕긴 뒤 맨 위 한 장만 뒤집는다
  function snapChange({ id, title, en, top, second, rest, hw, unit, deckName, story }) {
    const ids = [top, second, ...rest];
    const nm = names('s', ids.length);
    const objs = cards(ids, 's');
    put(objs, Object.fromEntries(nm.map((n, i) => [n, { x: 0, z: 0.15, y: 0.008 + (ids.length - 1 - i) * 0.016 }])));
    const [a, b] = [nm[0], nm[1]];
    const H = ids.length;
    const double = { [a]: { x: 0, z: 0.15, y: 0.008 + H * 0.016 + 0.016, face: true }, [b]: { x: 0, z: 0.15, y: 0.008 + H * 0.016, face: true } };
    const down = { [a]: { x: 0, z: 0.15, y: 0.008 + (H - 1) * 0.016, face: false }, [b]: { x: 0, z: 0.15, y: 0.008 + (H - 2) * 0.016, face: false } };
    // 더블 리프트로 뒤집으면 순서가 바뀌어 둘째 카드가 위에 보인다
    double[b].y = 0.008 + H * 0.016 + 0.016;
    double[a].y = 0.008 + H * 0.016;
    const t = {
      id, title, en,
      cats: ['손기술'],
      level: 2, mins: 60,
      need: hw ? '화투 1벌' : '일반 덱',
      hook: `맨 위 ${unit}를 보여 주고 손가락을 튕기면 다른 ${unit}로 바뀌어 있습니다.`,
      effect: `${deckName} 맨 위의 ${nameKo(second)}를 보여 주고 다시 덮습니다. 손가락을 한 번 튕기고 맨 위를 뒤집으면 ${nameKo(top)}로 바뀌어 있습니다. ${story}`,
      principle: `"올라오는 카드"의 더블 리프트를 씁니다. 처음에 보여 준 것은 맨 위 두 장을 한 장처럼 뒤집은 것이어서 둘째 ${unit}가 보였습니다. 다시 덮은 뒤 맨 위 한 장만 뒤집으면 진짜 맨 위 ${unit}가 나옵니다.`,
      objs,
      show: [
        { say: `맨 위 ${unit}를 보여 드립니다. ${nameKo(second)}입니다.`, at: double },
        { say: '다시 덮습니다.', at: down },
        { say: '손가락을 튕기면…', at: {} },
        { say: `${nameKo(top)}로 바뀌었습니다.`, at: { [a]: { x: 0.75, z: 0.2, y: 0.008, face: true } }, hl: [a] },
      ],
      steps: [
        { t: '두 장을 한 장처럼 뒤집습니다',
          text: `맨 위 두 장 아래에 새끼손가락 틈을 잡고, 두 장을 한 장처럼 뒤집어 ${nameKo(second)}를 보여 줍니다.`,
          frames: [{ say: '보이는 것은 둘째 장', at: double, secret: [a] }] },
        { t: '두 장을 함께 덮습니다',
          text: `두 장을 함께 다시 뒷면으로 돌립니다. 이제 맨 위는 ${nameKo(top)}입니다.`,
          frames: [{ say: '맨 위는 다른 장', at: down, secret: [a] }] },
        { t: '튕기고 한 장만 뒤집습니다',
          text: `손가락을 튕기고 맨 위 한 장만 집어 테이블에 뒤집어 놓습니다. 관객이 기억하는 ${unit}와 다릅니다.`,
          tip: '튕기기 전 2~3초 이야기하며 시간을 두면 바뀐 느낌이 강해집니다.',
          frames: [{ say: '바뀌었습니다', at: { [a]: { x: 0.75, z: 0.2, y: 0.008, face: true } }, hl: [a] }] },
      ],
      marks: [a],
      labels3d: [{ id: a, text: nameKo(top) }],
      mistakes: ['더블 리프트가 어긋나면 바로 들킵니다. 먼저 "올라오는 카드"를 익히세요.'],
      patter: '"카드는 손가락 소리를 들으면 옷을 갈아입습니다."',
    };
    return hw ? hwT(t) : cardT(t);
  }
  snapChange({ id: 'snap-change', title: '튕기면 바뀌는 카드', en: 'Snap Change', top: '5C', second: 'QH', rest: pick(10, ['5C', 'QH'], 103), unit: '카드', deckName: '덱', story: '하트 퀸이 클럽 5로 바뀝니다.' });
  snapChange({ id: 'hw-snap-change', title: '튕기면 바뀌는 비광', en: 'Hwatu Snap Change', top: 'H12P', second: 'H12G', rest: pickHw(10, ['H12P', 'H12G'], 104), hw: true, unit: '패', deckName: '화투', story: '비광이 같은 달의 피로 내려앉습니다.' });

  // 주머니로 날아간 카드 (같은 카드 두 장)
  {
    const force = '8S';
    const deckIds = [force, ...pick(13, [force], 105)];
    const nm = names('p', deckIds.length);
    const objs = cards(deckIds, 'p');
    put(objs, Object.fromEntries(nm.map((n, i) => [n, { x: -0.1, z: 0.15, y: 0.008 + (deckIds.length - 1 - i) * 0.016 }])));
    objs.dup = { k: 'card', id: '8S~2', x: 1.05, z: -0.5, face: false };
    objs.pocket = { k: 'note', txt: '주머니', x: 1.05, z: -0.5, w: 0.62, h: 0.42 };
    const k = nm[0];
    const cutA = Object.fromEntries(nm.slice(0, 7).map((n, i) => [n, { x: 0.6, z: 0.2, y: 0.008 + (6 - i) * 0.016 }]));
    const cross = Object.fromEntries(nm.slice(7).map((n, i) => [n, { x: 0.6, z: 0.2, y: 0.13 + (deckIds.length - 8 - i) * 0.016, r: 90 }]));
    cardT({
      id: 'card-to-pocket',
      title: '주머니로 날아간 카드',
      en: 'Card to Pocket',
      cats: ['셀프워킹', '심리'],
      level: 1, mins: 15,
      need: '같은 무늬의 덱 2벌 (스페이드 8을 한 장 더), 주머니',
      hook: '관객이 고른 카드를 덱에 넣고 섞었는데, 마술사 주머니에서 그 카드가 나옵니다.',
      effect: '관객이 십자로 잘라 고른 스페이드 8을 기억하고 덱에 넣어 섞습니다. 마술사가 "카드가 주머니로 날아갔다"며 주머니에서 스페이드 8을 꺼냅니다.',
      principle: '똑같은 스페이드 8이 두 장입니다. 한 장은 처음부터 주머니에, 한 장은 덱 맨 위에 있습니다. "잘린 자리의 카드"(십자 컷)로 관객에게 맨 위 스페이드 8을 고르게 한 뒤, 덱을 섞고 주머니의 카드를 꺼냅니다. 덱 속의 스페이드 8은 마지막에 치우거나, 덱을 더 보여 주지 않습니다.',
      objs,
      show: [
        { say: '덱을 원하는 곳에서 잘라 십자로 올려 주세요.', at: { ...cutA, ...cross } },
        { say: '잘린 자리의 카드를 기억하세요. 스페이드 8입니다.', at: { [k]: { x: -0.6, z: 0.5, y: 0.008, face: true } } },
        { say: '덱에 넣고 섞습니다.', at: { [k]: { x: 0.62, z: 0.2, y: 0.07, face: false } } },
        { say: '카드가 주머니로 날아갔습니다.', at: { dup: { x: 0.3, z: -0.55, y: 0.008, face: true }, pocket: { hide: true } }, hl: ['dup'] },
      ],
      steps: [
        { t: '같은 카드를 주머니에 넣어 둡니다',
          text: '다른 덱에서 스페이드 8을 하나 꺼내 주머니에 넣고, 이 덱의 스페이드 8은 맨 위에 둡니다.',
          frames: [{ say: '주머니와 덱 맨 위에 스페이드 8', at: {}, secret: ['dup', k] }] },
        { t: '십자 컷으로 맨 위를 고르게 합니다',
          text: '관객이 위쪽을 내려놓고 아래쪽을 십자로 얹게 합니다. 잠깐 이야기한 뒤 십자 아래의 카드, 곧 원래 맨 위 카드를 기억하게 합니다(잘린 자리의 오동 참고).',
          frames: [{ say: '십자 아래는 원래 맨 위', at: { ...cutA, ...cross }, secret: [k] }, { say: '스페이드 8을 기억합니다', at: { [k]: { x: -0.6, z: 0.5, y: 0.008, face: true } } }] },
        { t: '섞고 주머니에서 꺼냅니다',
          text: '카드를 덱에 넣고 충분히 섞은 뒤 "카드가 사라졌다"며 주머니에서 스페이드 8을 꺼냅니다. 덱은 바로 케이스에 넣습니다.',
          tip: '두 덱의 뒷면 무늬와 색이 같아야 합니다.',
          frames: [{ say: '주머니에서 나옵니다', at: { [k]: { x: 0.62, z: 0.2, y: 0.07, face: false }, dup: { x: 0.3, z: -0.55, y: 0.008, face: true }, pocket: { hide: true } }, hl: ['dup'] }] },
      ],
      marks: ['dup'],
      labels3d: [{ id: 'dup', text: '주머니의 카드' }],
      mistakes: ['관객이 덱을 펼쳐 보겠다고 하면 같은 카드가 두 장 나옵니다. 덱은 곧바로 치우세요.'],
      patter: '"카드는 답답한 덱보다 따뜻한 주머니를 좋아합니다."',
    });
  }

  // 같은 순서의 두 묶음 (화투)
  {
    const months = [4, 9, 1, 12, 6, 3, 10, 7, 2, 11];
    const A = months.map((m) => `H${m}${L0.HWATU_KINDS[m][0]}`);
    const B = months.map((m) => `H${m}${L0.HWATU_KINDS[m][1]}`);
    const objs = { ...cards(A, 'a'), ...cards(B, 'b') };
    const na = names('a', 10), nb = names('b', 10);
    put(objs, Object.fromEntries(na.map((n, i) => [n, { x: -0.55, z: 0.15, y: 0.008 + (9 - i) * 0.016 }])));
    put(objs, Object.fromEntries(nb.map((n, i) => [n, { x: 0.55, z: 0.15, y: 0.008 + (9 - i) * 0.016 }])));
    const k = 6;
    const dealA = Object.fromEntries(na.slice(0, k).map((n, i) => [n, { x: -0.55, z: -0.55, y: 0.008 + i * 0.016 }]));
    const dealB = Object.fromEntries(nb.slice(0, k).map((n, i) => [n, { x: 0.55, z: -0.55, y: 0.008 + i * 0.016 }]));
    const flip = { [na[k]]: { x: -0.2, z: 0.6, y: 0.008, face: true }, [nb[k]]: { x: 0.2, z: 0.6, y: 0.008, face: true } };
    hwT({
      id: 'hw-twin-halves',
      title: '함께 멈춘 같은 달',
      en: 'Twin Stacks',
      cats: ['셀프워킹'],
      level: 1, mins: 10,
      need: '화투 20장 (두 묶음을 같은 달 순서로)',
      hook: '관객이 아무 데서나 멈춰도, 관객의 패와 마술사의 패가 같은 달입니다.',
      effect: '화투 두 묶음을 나눠 갖습니다. 관객이 자기 묶음에서 원하는 만큼 패를 내려놓고 멈추면, 마술사도 같은 만큼 내려놓습니다. 두 사람의 다음 패를 뒤집으면 같은 달입니다.',
      principle: '두 묶음은 패는 다르지만 달 순서가 똑같이 배열되어 있습니다(4월, 9월, 1월 …). 같은 장수를 내려놓으면 다음 패도 같은 자리이므로 같은 달입니다. 관객이 직접 장수를 정해서 우연처럼 보입니다.',
      objs,
      show: [
        { say: '한 묶음씩 나눠 가집니다.', at: {} },
        { say: '원하는 만큼 내려놓고 멈추세요. 저도 같은 만큼 내려놓겠습니다.', at: { ...dealA, ...dealB } },
        { say: '다음 패를 함께 뒤집으면…', at: flip, hl: [na[k], nb[k]] },
      ],
      steps: [
        { t: '두 묶음을 같은 달 순서로 맞춥니다',
          text: '화투에서 달마다 두 장씩 골라 두 묶음을 만들고, 두 묶음의 달 순서를 똑같이 맞춥니다. 겉으로는 서로 다른 패라 같은 순서인 것을 알기 어렵습니다.',
          frames: [{ say: '달 순서가 같은 두 묶음', at: {}, secret: [na[k], nb[k]] }] },
        { t: '관객이 장수를 정합니다',
          text: '관객이 자기 묶음에서 원하는 만큼 내려놓습니다. 마술사는 그 장수를 세며 똑같이 내려놓습니다.',
          tip: '장수를 직접 세지 말고 관객과 동시에 한 장씩 내려놓으면 더 자연스럽습니다.',
          frames: [{ say: '같은 장수를 내려놓습니다', at: { ...dealA, ...dealB }, secret: [na[k], nb[k]] }] },
        { t: '다음 패를 함께 뒤집습니다',
          text: '두 사람의 다음 패를 동시에 뒤집으면 같은 달입니다. 한 번 더 하려면 남은 패로 다시 하면 됩니다.',
          frames: [{ say: '같은 달입니다', at: flip, hl: [na[k], nb[k]] }] },
      ],
      marks: [na[k], nb[k]],
      mistakes: ['관객이 섞으면 깨집니다. 컷도 하지 않게 합니다.', '관객과 마술사의 장수가 다르면 실패합니다. 함께 세세요.'],
      patter: '"우리 둘의 마음이 같다면 멈추는 곳도 같겠죠."',
    });
  }

  // 기억력 대결: 엎은 화투 24장에서 같은 달 짝을 바로 찾기
  {
    const deck = L0.cut([0, 1].flatMap((r) => L0.MONTHS.map((m) => `H${m}${L0.HWATU_KINDS[m][r]}`)), 7);
    const nm = names('g', 24);
    const objs = cards(deck, 'g');
    const spot = (i) => ({ x: -1.05 + (i % 6) * 0.42, z: -0.62 + Math.floor(i / 6) * 0.42 });
    put(objs, Object.fromEntries(nm.map((n, i) => [n, { ...spot(i), y: 0.008 }])));
    const pairsUp = (cols) => Object.fromEntries(cols.flatMap((c) => [[nm[c], { ...spot(c), y: 0.008, face: true }], [nm[c + 12], { ...spot(c + 12), y: 0.008, face: true }]]));
    hwT({
      id: 'hw-memory-grid',
      title: '엎어 놓은 짝 단번에 찾기',
      en: 'Instant Memory Match',
      cats: ['셀프워킹', '수학 원리'],
      level: 1, mins: 10,
      need: '화투 24장 (1월~12월 두 바퀴 순서로)',
      hook: '뒷면으로 깔아 놓은 화투 24장에서 같은 달 짝을 한 번도 틀리지 않고 찾아냅니다.',
      effect: '관객이 컷한 화투 24장을 여섯 장씩 네 줄로 엎어 깝니다. 짝 맞추기 놀이처럼 두 장씩 뒤집는데, 마술사는 매번 같은 달을 뒤집습니다.',
      principle: '화투를 1월부터 12월까지 두 바퀴 순서로 쌓아 둡니다. 컷해도 열두 장마다 같은 달이 돌아오는 순서는 그대로입니다. 여섯 장씩 줄을 지어 깔면 첫째 줄과 셋째 줄, 둘째 줄과 넷째 줄의 같은 칸이 언제나 짝입니다.',
      objs,
      show: [
        { say: '여섯 장씩 네 줄로 엎어 깝니다.', at: {} },
        { say: '짝을 찾아볼까요. 이것과 이것.', at: pairsUp([0]) },
        { say: '이것과 이것도.', at: pairsUp([0, 4]) },
        { say: '모두 짝입니다.', at: pairsUp([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]), hl: nm, ms: 2800 },
      ],
      steps: [
        { t: '두 바퀴 순서로 쌓습니다',
          text: '1월~12월을 한 장씩 쌓고, 같은 순서로 한 번 더 쌓아 24장을 만듭니다. 관객이 컷은 몇 번 해도 됩니다.',
          frames: [{ say: '열두 장 간격으로 같은 달', at: {} }] },
        { t: '여섯 장씩 네 줄로 깝니다',
          text: '맨 위부터 왼쪽에서 오른쪽으로 여섯 장씩 네 줄을 깝니다. 열두 장 뒤의 패는 두 줄 아래 같은 칸에 놓입니다.',
          tip: '관객에게 "제가 외우는 동안 기다려 주세요"라며 잠시 패를 노려보면 기억력처럼 보입니다.',
          frames: [{ say: '1줄↔3줄, 2줄↔4줄이 짝', at: pairsUp([0]), secret: [nm[0], nm[12]], label: [[-1.05, -0.9, '같은 칸']] }] },
        { t: '짝을 차례로 뒤집습니다',
          text: '같은 칸, 두 줄 차이의 패를 짝으로 뒤집습니다. 순서를 바꿔 가며 뒤집어 규칙을 눈치채지 못하게 합니다.',
          frames: [{ say: '모두 짝입니다', at: pairsUp([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]), ms: 2800 }] },
      ],
      marks: [],
      mistakes: ['줄을 여섯 장이 아닌 다른 수로 깔면 짝의 자리가 달라집니다.', '관객이 섞으면 안 됩니다. 컷만 허용합니다.'],
      patter: '"화투는 한 번 본 얼굴을 잊지 않습니다. 저도요."',
    });
  }

  // ════════ 동전 ════════

  coinT({
    id: 'elbow-vanish',
    title: '팔꿈치로 사라지는 동전',
    en: 'Elbow Coin Vanish',
    cats: ['손기술', '심리'],
    level: 2, mins: 30,
    need: '동전 1개, 앉을 수 있는 테이블',
    hook: '팔에 문지른 동전이 두 번은 떨어지더니, 세 번째에는 감쪽같이 사라집니다.',
    effect: '테이블에 팔꿈치를 대고 앉아 오른손으로 동전을 왼팔에 문질러 넣으려 합니다. 동전이 두 번 테이블로 떨어지고, 세 번째에는 오른손을 펴도 동전이 없습니다.',
    principle: '두 번 떨어뜨리는 것은 일부러입니다. 두 번째로 떨어진 동전은 왼손으로 집어 오른손에 건네는 척하고 왼손에 남깁니다. 오른손은 빈손으로 계속 문지르는 척하고, 그동안 왼손은 동전을 옷깃 뒤로 떨어뜨립니다.',
    objs: {
      arm: { k: 'note', txt: '왼팔 팔꿈치', x: -0.15, z: -0.45, w: 0.55, h: 0.26 },
      collar: { k: 'note', txt: '옷깃', x: -0.95, z: -0.75, w: 0.36, h: 0.24 },
      L: hand('L', -0.85, -0.1, 0.32, { palm: 'down' }),
      R: hand('R', 0.4, 0.1, 0.3, { palm: 'down', closed: true }),
      coin: { k: 'coin', x: 0.4, z: 0.0, y: 0.27 },
    },
    show: [
      { say: '동전을 팔에 문질러 넣어 보겠습니다.', at: { R: { x: -0.05, z: -0.3, y: 0.35 }, coin: { x: -0.05, z: -0.38, y: 0.3 } } },
      { say: '앗, 떨어졌네요.', at: { coin: { x: 0.1, z: 0.25, y: 0.011 } } },
      { say: '다시 한 번. 또 떨어졌습니다.', at: { L: { x: 0.1, z: 0.3, y: 0.15, closed: true }, coin: { x: 0.1, z: 0.25, y: 0.12 } } },
      { say: '이번에는 꼭 넣겠습니다.', at: { L: { x: -0.95, z: -0.6, y: 0.4, closed: true }, coin: { x: -0.95, z: -0.68, y: 0.36, hide: true }, R: { x: -0.05, z: -0.3, y: 0.35, closed: false } } },
      { say: '동전이 팔 속으로 사라졌습니다.', at: { R: { x: 0.4, z: 0.1, y: 0.3, palm: 'up' } } },
    ],
    steps: [
      { t: '두 번 떨어뜨립니다',
        text: '오른손으로 동전을 왼팔 팔꿈치 근처에 문지르다가 일부러 테이블로 떨어뜨립니다. 처음에는 오른손으로 집어 다시 문지르고, 또 떨어뜨립니다.',
        frames: [{ say: '일부러 떨어뜨립니다', at: { R: { x: -0.05, z: -0.3, y: 0.35 }, coin: { x: 0.1, z: 0.25, y: 0.011 } } }] },
      { t: '왼손으로 집어 건네는 척합니다',
        text: '두 번째에는 왼손으로 동전을 집어 오른손에 건네는 척하고 왼손에 그대로 쥡니다. 오른손은 동전을 받은 것처럼 쥐고 다시 팔을 문지릅니다.',
        tip: '건네는 동작은 프렌치 드롭과 같은 감각입니다. 오른손을 보며 하세요.',
        frames: [{ say: '동전은 왼손에 남습니다', at: { L: { x: 0.1, z: 0.3, y: 0.15, closed: true }, coin: { x: 0.1, z: 0.25, y: 0.12 } }, secret: ['coin'] }] },
      { t: '왼손은 동전을 옷깃 뒤로',
        text: '왼손을 다시 턱 아래로 가져가 팔꿈치를 받치는 자세로 돌아갑니다. 이때 손에 쥔 동전을 옷깃 뒤로 떨어뜨립니다.',
        frames: [{ say: '옷깃 뒤로 떨어뜨립니다', at: { L: { x: -0.95, z: -0.6, y: 0.4, closed: true }, coin: { x: -0.95, z: -0.68, y: 0.36 }, R: { x: -0.05, z: -0.3, y: 0.35, closed: false } }, secret: ['coin'] }] },
      { t: '오른손을 펴서 보여 줍니다',
        text: '팔을 문지르던 오른손을 천천히 펴 보여 줍니다. 동전은 사라졌습니다.',
        frames: [{ say: '사라졌습니다', at: { R: { x: 0.4, z: 0.1, y: 0.3, palm: 'up' }, coin: { hide: true } } }] },
    ],
    marks: ['coin'],
    mistakes: ['떨어뜨리는 것이 연기처럼 보이면 안 됩니다. 진짜 실수처럼 웃으며 하세요.', '옷깃이 없는 옷이면 왼손을 무릎으로 내려 동전을 떨어뜨립니다.'],
    patter: '"동전이 팔 속으로 잘 안 들어가네요. 세 번째는 꼭 됩니다."',
  });

  coinT({
    id: 'coin-through-cloth',
    title: '손수건을 통과하는 동전',
    en: 'Coin Through Handkerchief',
    cats: ['손기술'],
    level: 2, mins: 30,
    need: '손수건, 동전',
    hook: '손수건으로 감싼 동전이 천을 뚫고 밖으로 빠져나옵니다.',
    effect: '동전을 손수건 한가운데에 덮어 쥐고 손수건을 돌려 감쌉니다. 손수건을 쓰다듬으면 동전이 천을 뚫고 밖으로 나오고, 손수건에는 구멍이 없습니다.',
    principle: '덮은 뒤 "동전이 그대로 있다"며 앞자락을 들어 보여 주고, 다시 덮을 때 앞자락과 뒷자락을 함께 뒤로 넘깁니다. 그러면 동전은 손수건 바깥, 접힌 자락 사이에 놓입니다. 손수건을 비틀면 바깥의 동전이 천 아래에서 밀려 나오는 것처럼 보입니다.',
    objs: {
      L: hand('L', 0, 0.15, 0.3, { palm: 'front' }),
      coin: { k: 'coin', x: 0, z: 0.0, y: 0.5, gold: true },
      cloth: { k: 'cloth', x: 0, z: 0.05, y: 0.52, w: 0.6, hide: true },
    },
    show: [
      { say: '동전을 손수건으로 덮습니다.', at: { cloth: on() } },
      { say: '동전이 그대로 있지요.', at: { cloth: { z: 0.25, s: 0.7 } } },
      { say: '다시 덮고 손수건을 비틀어 감쌉니다.', at: { cloth: { z: 0.05, s: 0.6 }, coin: { y: 0.46, z: -0.08 } } },
      { say: '쓰다듬으면 동전이 천을 뚫고 나옵니다.', at: { coin: { y: 0.62, z: -0.12 } }, hl: ['coin'] },
    ],
    steps: [
      { t: '동전을 덮고 앞자락을 들어 보입니다',
        text: '왼손 손끝에 동전을 세워 들고 손수건을 덮습니다. 오른손으로 앞자락만 들어 올려 동전이 그대로 있음을 보여 줍니다.',
        frames: [{ say: '동전은 손수건 안', at: { cloth: on() }, secret: ['coin'] }, { say: '앞자락을 들어 보여 줍니다', at: { cloth: { z: 0.25, s: 0.7 } } }] },
      { t: '두 자락을 함께 뒤로 넘깁니다',
        text: '앞자락을 내릴 때 뒷자락까지 함께 잡아 뒤로 넘깁니다. 동전은 이제 손수건 바깥, 접힌 자락 사이에 있습니다.',
        tip: '이 순간이 비법의 전부입니다. 자락을 내리는 동작처럼 보이도록 부드럽게 하세요.',
        frames: [{ say: '동전은 바깥으로', at: { cloth: { z: 0.05, s: 0.6 }, coin: { y: 0.46, z: -0.08 } }, secret: ['coin'] }] },
      { t: '비틀고 밀어 냅니다',
        text: '손수건을 동전 아래쪽에서 비틀면 바깥의 동전이 천에 감싸여 모양이 드러납니다. 천을 쓰다듬듯 밀면 동전이 "뚫고" 나옵니다.',
        frames: [{ say: '동전이 나옵니다', at: { coin: { y: 0.62, z: -0.12 } }, hl: ['coin'] }] },
    ],
    marks: ['coin'],
    mistakes: ['두 자락을 넘길 때 동전이 보이면 실패입니다. 관객이 정면에 있게 하세요.'],
    patter: '"손수건은 실로 짰으니, 실 사이로 동전 하나쯤은 지나갑니다."',
  });

  coinT({
    id: 'misers-dream',
    title: '허공에서 잡는 동전',
    en: "Miser's Dream",
    cats: ['손기술'],
    level: 3, mins: 90,
    need: '컵, 동전 5개',
    hook: '허공에서 동전을 하나씩 잡아 컵에 던져 넣으면 짤랑짤랑 동전이 쌓입니다.',
    effect: '빈 컵을 왼손에 듭니다. 오른손을 허공에 뻗을 때마다 동전이 나타나고, 그 동전을 컵에 던지면 짤랑 소리가 납니다. 마지막에 컵을 쏟으면 동전이 여러 개 나옵니다.',
    principle: '왼손은 컵과 함께 동전 몇 개를 몰래 쥐고, 오른손은 동전 한 개를 손바닥에 숨깁니다. 오른손이 허공에서 동전을 보여 주고 컵에 던지는 척할 때, 실제로는 그 동전을 다시 숨기고 왼손이 쥐고 있던 동전을 하나 컵 안으로 떨어뜨립니다. 같은 동전을 계속 "잡는" 것입니다.',
    objs: {
      L: hand('L', -0.45, 0.2, 0.25, { palm: 'front' }),
      cup: { k: 'cup', x: -0.45, z: 0.0, y: 0.38, down: false },
      h1: { k: 'coin', x: -0.5, z: 0.18, y: 0.26 },
      h2: { k: 'coin', x: -0.46, z: 0.18, y: 0.27 },
      h3: { k: 'coin', x: -0.42, z: 0.18, y: 0.28 },
      R: hand('R', 0.55, 0.1, 0.3, { palm: 'down' }),
      p: { k: 'coin', x: 0.55, z: 0.0, y: 0.26, hide: true },
    },
    show: [
      { say: '빈 컵입니다. 허공에 동전이 떠다니네요.', at: { R: { x: 0.6, z: -0.5, y: 0.7 }, p: on({ x: 0.6, z: -0.65, y: 0.75 }) } },
      { say: '하나 잡았습니다. 짤랑!', at: { R: { x: -0.2, z: -0.2, y: 0.6 }, p: { x: -0.2, z: -0.3, y: 0.58, hide: true }, h1: { x: -0.45, z: 0.0, y: 0.28 } } },
      { say: '또 하나. 짤랑!', at: { R: { x: 0.6, z: -0.5, y: 0.7 }, p: { x: 0.6, z: -0.65, y: 0.75, hide: false } } },
      { say: '컵에 넣습니다.', at: { R: { x: -0.2, z: -0.2, y: 0.6 }, p: { x: -0.2, z: -0.3, y: 0.58, hide: true }, h2: { x: -0.45, z: 0.02, y: 0.3 } } },
      { say: '컵을 쏟으면 동전이 가득합니다.', at: { cup: { x: 0.0, z: -0.3, y: 0.16, down: true }, h1: { x: 0.1, z: 0.35, y: 0.011 }, h2: { x: 0.35, z: 0.4, y: 0.011 } }, hl: ['h1', 'h2'] },
    ],
    steps: [
      { t: '두 손에 동전을 준비합니다',
        text: '왼손은 컵을 쥐면서 손가락 안쪽에 동전 몇 개를 겹쳐 쥡니다. 오른손은 동전 하나를 손바닥에 숨깁니다(손바닥에 숨기기 참고).',
        frames: [{ say: '왼손 동전 묶음, 오른손 숨긴 동전', at: { p: on() }, secret: ['h1', 'h2', 'h3', 'p'] }] },
      { t: '허공에서 보여 주고 던지는 척합니다',
        text: '오른손을 허공에 뻗으며 숨긴 동전을 손끝으로 밀어 보여 줍니다. 컵 위로 손을 가져가 던지는 동작을 하면서 동전을 다시 손바닥에 숨깁니다.',
        frames: [{ say: '허공에서 보여 줍니다', at: { R: { x: 0.6, z: -0.5, y: 0.7 }, p: { x: 0.6, z: -0.65, y: 0.75 } }, secret: ['p'] }, { say: '던지는 척하며 다시 숨깁니다', at: { R: { x: -0.2, z: -0.2, y: 0.6 }, p: { x: -0.2, z: -0.3, y: 0.58 } }, secret: ['p'] }] },
      { t: '같은 순간 왼손이 하나를 떨어뜨립니다',
        text: '오른손이 던지는 순간 왼손 엄지로 쥐고 있던 동전 하나를 컵 안으로 떨어뜨립니다. 짤랑 소리가 던진 동전처럼 들립니다.',
        tip: '던지는 손짓과 짤랑 소리의 박자가 맞아야 합니다. 거울과 녹음으로 연습하세요.',
        frames: [{ say: '짤랑 소리는 왼손 동전', at: { h1: { x: -0.45, z: 0.0, y: 0.28 } }, secret: ['h1'] }] },
      { t: '되풀이하고 쏟습니다',
        text: '같은 방법을 몇 번 되풀이한 뒤 컵을 쏟아 동전을 보여 줍니다.',
        frames: [{ say: '동전이 가득합니다', at: { h2: { x: -0.45, z: 0.02, y: 0.3 }, cup: { x: 0.0, z: -0.3, y: 0.16, down: true }, h1: { x: 0.1, z: 0.35, y: 0.011 } }, hl: ['h1', 'h2'] }] },
    ],
    marks: ['p'],
    mistakes: ['왼손 동전 묶음이 서로 부딪혀 소리 나지 않게 살짝 엇갈려 쥡니다.', '오른손의 동전이 보였다 사라지는 순간이 너무 빠르면 오히려 수상합니다.'],
    patter: '"이 방 공기에는 동전이 떠다닙니다. 부자가 되는 건 잡는 사람 몫이죠."',
  });

  {
    const left = 4, right = 3;
    coinT({
      id: 'odd-even-hands',
      title: '홀수를 쥔 손',
      en: 'Odd or Even Hand',
      cats: ['셀프워킹', '수학 원리'],
      level: 1, mins: 10,
      need: '동전 여러 개',
      hook: '관객이 두 손에 나눠 쥔 동전 중, 어느 손이 홀수 개인지 계산 한 번으로 맞힙니다.',
      effect: '관객이 등 뒤에서 한 손에는 짝수 개, 다른 손에는 홀수 개의 동전을 쥡니다. 왼손 개수에 2를, 오른손 개수에 3을 곱해 더한 수만 알려 주면, 마술사가 홀수 개를 쥔 손을 맞힙니다.',
      principle: '왼손 × 2는 언제나 짝수입니다. 그래서 합이 홀수면 오른손 × 3이 홀수, 곧 오른손이 홀수 개입니다. 합이 짝수면 왼손이 홀수 개입니다.',
      objs: {
        L: hand('L', -0.5, 0.15, 0.3, { closed: true, palm: 'down' }),
        R: hand('R', 0.5, 0.15, 0.3, { closed: true, palm: 'down' }),
        ...Object.fromEntries(Array.from({ length: left }, (_, i) => [`l${i}`, { k: 'coin', x: -0.62 + i * 0.08, z: 0.05, y: 0.24, hide: true }])),
        ...Object.fromEntries(Array.from({ length: right }, (_, i) => [`r${i}`, { k: 'coin', x: 0.42 + i * 0.08, z: 0.05, y: 0.24, hide: true }])),
        n0: note(`${left} × 2 + ${right} × 3 = ${left * 2 + right * 3}`, 0, -0.6, { w: 1.1, h: 0.26 }),
      },
      show: [
        { say: '한 손에는 짝수 개, 다른 손에는 홀수 개를 쥐세요.', at: {} },
        { say: '왼손 개수 × 2 + 오른손 개수 × 3은요?', at: { n0: on() } },
        { say: `${left * 2 + right * 3}이군요. 홀수는 오른손입니다.`, at: { R: { palm: 'up', closed: false }, ...Object.fromEntries(Array.from({ length: right }, (_, i) => [`r${i}`, { hide: false, y: 0.35 }])) }, hl: ['r0', 'r1', 'r2'] },
      ],
      steps: [
        { t: '계산을 시킵니다',
          text: '관객이 등 뒤에서 동전을 나눠 쥐게 하고, "왼손 개수에 2를, 오른손 개수에 3을 곱해 더하세요"라고 합니다.',
          frames: [{ say: '왼손 × 2 + 오른손 × 3', at: { n0: on() } }] },
        { t: '홀짝만 봅니다',
          text: '합이 홀수면 오른손, 짝수면 왼손이 홀수 개입니다. 왼손 × 2는 언제나 짝수라서 오른손만 결과의 홀짝을 정합니다.',
          tip: '계산 결과를 듣고 바로 말하지 말고, 관객의 손을 번갈아 보며 고민하는 척하세요.',
          frames: [{ say: `${left * 2 + right * 3}은 홀수 → 오른손`, at: {}, secret: ['n0'] }] },
        { t: '손을 펴게 합니다',
          text: '오른손을 펴게 하면 홀수 개가 나옵니다.',
          frames: [{ say: '오른손에 3개', at: { R: { palm: 'up', closed: false }, ...Object.fromEntries(Array.from({ length: right }, (_, i) => [`r${i}`, { hide: false, y: 0.35 }])) }, hl: ['r0', 'r1', 'r2'] }] },
      ],
      marks: ['n0'],
      mistakes: ['두 손 모두 홀수나 모두 짝수면 맞힐 수 없습니다. "한 손은 짝수, 한 손은 홀수"를 분명히 말하세요.'],
      patter: '"동전은 짝이 없으면 외로워서 티가 납니다."',
    });
  }

  // ════════ 생활 도구 ════════

  objT({
    id: 'paper-restore',
    title: '찢었다 붙는 종이',
    en: 'Torn and Restored Paper',
    cats: ['손기술'],
    level: 2, mins: 30,
    need: '같은 종이띠 2장 (휴지나 신문지)',
    hook: '잘게 찢어 뭉친 종이를 펴면 찢기 전처럼 한 장으로 돌아옵니다.',
    effect: '종이띠를 보여 주고 반, 또 반으로 찢어 작은 조각으로 만든 뒤 뭉칩니다. 뭉친 종이를 펴면 한 장의 종이띠로 돌아와 있습니다.',
    principle: '같은 종이띠가 두 장입니다. 한 장은 미리 작게 뭉쳐 왼손 손가락 안쪽에 숨겨 둡니다. 찢은 조각을 뭉치는 순간 두 뭉치를 바꿔, 찢은 뭉치는 숨기고 멀쩡한 뭉치를 폅니다.',
    objs: {
      strip: { k: 'note', txt: '', x: 0, z: 0.0, y: 0.35, w: 1.1, h: 0.18 },
      q1: note('', -0.32, 0.0, { y: 0.35, w: 0.26, h: 0.18 }), q2: note('', -0.1, 0.0, { y: 0.35, w: 0.26, h: 0.18 }), q3: note('', 0.12, 0.0, { y: 0.35, w: 0.26, h: 0.18 }), q4: note('', 0.34, 0.0, { y: 0.35, w: 0.26, h: 0.18 }),
      torn: { k: 'ball', x: 0.0, z: 0.1, y: 0.36, color: '#f3ecdc', hide: true },
      whole: { k: 'ball', x: -0.4, z: 0.3, y: 0.26, color: '#f3ecdc' },
      L: hand('L', -0.4, 0.35, 0.22, { palm: 'down' }),
    },
    show: [
      { say: '종이띠 한 장입니다.', at: {} },
      { say: '반으로, 또 반으로 찢습니다.', at: { strip: { hide: true }, q1: on(), q2: on(), q3: on(), q4: on() } },
      { say: '조각을 뭉칩니다.', at: { q1: { hide: true }, q2: { hide: true }, q3: { hide: true }, q4: { hide: true }, torn: { hide: false, x: -0.38, z: 0.32, y: 0.26 }, whole: { x: 0.0, z: 0.1, y: 0.36 } } },
      { say: '펴 보면… 한 장으로 돌아왔습니다.', at: { whole: { hide: true }, strip: on() }, hl: ['strip'] },
    ],
    steps: [
      { t: '뭉친 종이를 숨겨 둡니다',
        text: '같은 종이띠 한 장을 미리 작게 뭉쳐 왼손 가운데 손가락과 약지 안쪽에 숨겨 둡니다.',
        frames: [{ say: '숨긴 뭉치', at: {}, secret: ['whole'] }] },
      { t: '찢어서 뭉칩니다',
        text: '보이는 종이띠를 반, 또 반으로 찢어 겹치고 손끝으로 둥글게 뭉칩니다.',
        frames: [{ say: '찢고 뭉칩니다', at: { strip: { hide: true }, q1: on(), q2: on(), q3: on(), q4: on() } }] },
      { t: '두 뭉치를 바꿉니다',
        text: '찢은 뭉치를 왼손 손끝으로 옮기는 척하며 왼손 안쪽에 남기고, 숨겨 둔 멀쩡한 뭉치를 손끝으로 밀어 올립니다.',
        tip: '바꿀 때 "더 작게 뭉치겠습니다"라며 양손을 모으면 자연스럽습니다.',
        frames: [{ say: '찢은 뭉치는 숨기고, 멀쩡한 뭉치를 꺼냅니다', at: { q1: { hide: true }, q2: { hide: true }, q3: { hide: true }, q4: { hide: true }, torn: { hide: false, x: -0.38, z: 0.32, y: 0.26 }, whole: { x: 0.0, z: 0.1, y: 0.36 } }, secret: ['torn', 'whole'] }] },
      { t: '천천히 폅니다',
        text: '멀쩡한 뭉치를 천천히 펴서 보여 줍니다. 찢은 뭉치는 주머니에 넣을 때 함께 버립니다.',
        frames: [{ say: '한 장으로 돌아왔습니다', at: { whole: { hide: true }, strip: on() }, hl: ['strip'] }] },
    ],
    marks: ['whole'],
    mistakes: ['두 종이의 색과 크기가 다르면 들킵니다.', '숨긴 뭉치가 너무 크면 손가락 사이로 보입니다.'],
    patter: '"종이는 찢어져도 서로를 기억합니다."',
  });

  objT({
    id: 'cup-through-table',
    title: '테이블을 뚫는 컵',
    en: 'Cup Through Table',
    cats: ['손기술'],
    level: 2, mins: 30,
    need: '종이컵이나 작은 컵, 냅킨이나 종이, 앉을 수 있는 테이블',
    hook: '종이로 감싼 컵을 손으로 내리치면 컵이 테이블을 뚫고 아래로 떨어집니다.',
    effect: '컵을 종이로 감싸 모양을 잡습니다. 주문을 건 뒤 손바닥으로 탁 내리치면 종이는 납작해지고, 컵은 테이블 아래에서 나옵니다.',
    principle: '종이는 컵 모양을 그대로 기억합니다. 관객의 눈이 다른 곳에 있을 때 종이에 싸인 컵을 테이블 가장자리로 가져와 컵만 무릎 위로 떨어뜨립니다. 손에는 컵 모양의 빈 종이만 남고, 관객은 아직 컵이 그 안에 있다고 믿습니다.',
    objs: {
      cup: { k: 'cup', x: 0, z: 0.0 },
      cloth: { k: 'cloth', x: 0, z: 0.0, y: 0.33, w: 0.45, color: '#e9e2d0', hide: true },
      R: hand('R', 0.55, 0.1, 0.45, { palm: 'down' }),
      L: hand('L', -0.6, 0.6, -0.2, { palm: 'up', closed: true }),
      edge: { k: 'note', txt: '테이블 가장자리 · 무릎', x: 0, z: 0.85, w: 0.9, h: 0.22 },
    },
    show: [
      { say: '컵을 종이로 감싸 모양을 잡습니다.', at: { cloth: on() } },
      { say: '이 컵이 테이블을 뚫는지 볼까요.', at: { cup: { z: 0.75, y: -0.15 }, cloth: { z: 0.55, y: 0.3 } } },
      { say: '종이째 다시 가운데에.', at: { cloth: { z: 0.0, y: 0.33 } } },
      { say: '탁!', at: { R: { x: 0, z: 0.0, y: 0.1 }, cloth: { y: 0.01, s: 1.3 } } },
      { say: '컵은 테이블 아래에서 나옵니다.', at: { R: { x: 0.55, z: 0.1, y: 0.45 }, cup: { x: -0.6, z: 0.4, y: 0.2 }, L: { y: 0.1, z: 0.45 } }, hl: ['cup'] },
    ],
    steps: [
      { t: '종이로 컵 모양을 만듭니다',
        text: '컵을 엎어 두고 종이를 씌워 손으로 꾹꾹 눌러 컵 모양이 남게 합니다.',
        frames: [{ say: '종이가 컵 모양을 기억합니다', at: { cloth: on() } }] },
      { t: '컵을 무릎으로 떨어뜨립니다',
        text: '"잘 싸였는지 보세요"라며 종이째 컵을 들어 몸 쪽 테이블 가장자리로 가져옵니다. 관객이 종이를 보는 순간 컵만 무릎 위로 떨어뜨리고 빈 종이를 그대로 들어 올립니다.',
        tip: '컵을 떨어뜨리는 순간 반대 손으로 관객 쪽을 가리키면 시선이 그쪽으로 갑니다.',
        frames: [{ say: '컵은 무릎으로', at: { cup: { z: 0.75, y: -0.15 }, cloth: { z: 0.55, y: 0.3 } }, secret: ['cup'] }] },
      { t: '빈 종이를 내리칩니다',
        text: '빈 종이를 가운데에 내려놓고, 왼손은 무릎의 컵을 쥐러 테이블 아래로 갑니다. 오른손으로 종이를 탁 내리쳐 납작하게 합니다.',
        frames: [{ say: '종이 안은 비었습니다', at: { cloth: { z: 0.0, y: 0.33 } }, secret: ['cup'] }, { say: '탁!', at: { R: { x: 0, z: 0.0, y: 0.1 }, cloth: { y: 0.01, s: 1.3 } } }] },
      { t: '아래에서 컵을 꺼냅니다',
        text: '왼손으로 테이블 아래에서 컵을 꺼내 보입니다.',
        frames: [{ say: '컵이 나옵니다', at: { R: { x: 0.55, z: 0.1, y: 0.45 }, cup: { x: -0.6, z: 0.4, y: 0.2 }, L: { y: 0.1, z: 0.45 } }, hl: ['cup'] }] },
    ],
    marks: ['cup'],
    mistakes: ['서서 하면 무릎에 떨어뜨릴 수 없습니다. 꼭 앉아서 합니다.', '종이가 너무 얇으면 컵 모양이 유지되지 않습니다.'],
    patter: '"테이블은 생각보다 너그럽습니다. 세게 부탁하면 길을 열어 줍니다."',
  });

  objT({
    id: 'floating-pencil',
    title: '손에 붙어 뜨는 연필',
    en: 'Floating Pencil',
    cats: ['손기술'],
    level: 1, mins: 10,
    need: '연필 1자루',
    hook: '주먹을 펴도 연필이 손바닥에 붙어 떨어지지 않습니다.',
    effect: '오른손에 연필을 쥐고 왼손으로 손목을 잡습니다. 손가락을 하나씩 펴도 연필은 손바닥에 붙어 있습니다. 주문을 풀면 툭 떨어집니다.',
    principle: '"손바닥에 붙는 카드"와 같은 원리입니다. 손목을 잡은 왼손의 검지를 몰래 펴서 연필을 오른 손바닥에 눌러 줍니다. 손등이 관객 쪽을 보므로 검지가 보이지 않습니다.',
    objs: {
      R: hand('R', 0, 0.05, 0.38, { palm: 'down', closed: true }),
      pen: { k: 'pencil', x: 0, z: -0.05, y: 0.32, r: 90 },
      L: hand('L', -0.05, 0.4, 0.33, { palm: 'down', closed: true }),
    },
    show: [
      { say: '연필을 쥐고 손목을 잡습니다.', at: {} },
      { say: '손가락을 펴도 붙어 있습니다.', at: { R: { closed: false } } },
      { say: '흔들어도 떨어지지 않습니다.', at: { R: { x: 0.1 }, pen: { x: 0.1 }, L: { x: 0.05 } } },
      { say: '주문을 풀면 툭.', at: { pen: { y: 0.018, z: 0.3, r: 70 }, R: { x: 0 }, L: { x: -0.05 } }, hl: ['pen'] },
    ],
    steps: [
      { t: '왼손 검지를 숨겨 폅니다',
        text: '왼손으로 오른 손목을 잡을 때 검지만 펴서 오른 손바닥 아래로 넣습니다.',
        frames: [{ say: '검지가 연필을 받칩니다', at: {}, secret: ['L'] }] },
      { t: '손가락을 폅니다',
        text: '오른손 손가락을 하나씩 천천히 폅니다. 연필은 왼손 검지에 눌려 그대로 있습니다.',
        tip: '손등이 관객 정면을 보게 하세요. 옆에서 보면 검지가 보입니다.',
        frames: [{ say: '연필이 붙어 있습니다', at: { R: { closed: false } }, secret: ['L'] }] },
      { t: '검지를 거두면 떨어집니다',
        text: '주문을 푸는 척하며 검지를 거두면 연필이 떨어집니다.',
        frames: [{ say: '떨어집니다', at: { pen: { y: 0.018, z: 0.3, r: 70 } }, hl: ['pen'] }] },
    ],
    marks: ['L'],
    mistakes: ['관객이 옆이나 아래에 있으면 검지가 보입니다.'],
    patter: '"이 연필은 제 손을 좋아해서 떨어지려 하지 않습니다."',
  });

  objT({
    id: 'band-color-change',
    title: '색이 바뀌는 고무줄',
    en: 'Color-Changing Band',
    cats: ['손기술'],
    level: 2, mins: 20,
    need: '색이 다른 고무줄 2개',
    hook: '손가락에 건 주황 고무줄을 튕기면 순간 파란 고무줄로 바뀝니다.',
    effect: '왼손 검지와 엄지에 주황 고무줄을 겁니다. 오른손으로 고무줄을 쓸어내리듯 튕기면 고무줄이 파란색으로 바뀝니다.',
    principle: '파란 고무줄을 두 겹으로 접어 같은 손가락에 미리 걸고, 그 위에 주황 고무줄을 겹쳐 겁니다. 튕기는 순간 오른손이 주황 고무줄을 손가락에서 빼 쥐고, 접혀 있던 파란 고무줄이 풀려 드러납니다.',
    objs: {
      L: hand('L', -0.1, 0.1, 0.4, { palm: 'front' }),
      blue: { k: 'band', x: -0.1, z: 0.02, y: 0.55, color: '#3b7bd8', s: 0.5 },
      orange: { k: 'band', x: -0.1, z: 0.0, y: 0.55, color: '#e8892b' },
      R: hand('R', 0.55, 0.15, 0.4, { palm: 'down' }),
    },
    show: [
      { say: '주황 고무줄입니다.', at: {} },
      { say: '오른손으로 쓸어내리듯 튕기면…', at: { R: { x: -0.05, z: 0.0, y: 0.52 } } },
      { say: '파란 고무줄로 바뀌었습니다.', at: { R: { x: 0.55, z: 0.15, y: 0.4, closed: true }, orange: { x: 0.55, z: 0.05, y: 0.36, hide: true }, blue: { s: 1 } }, hl: ['blue'] },
    ],
    steps: [
      { t: '파란 고무줄을 접어 숨깁니다',
        text: '파란 고무줄을 두 겹으로 접어 왼손 검지와 엄지 밑동에 걸고, 그 위에 주황 고무줄을 걸어 파란 것을 가립니다.',
        frames: [{ say: '주황 아래에 접힌 파랑', at: {}, secret: ['blue'] }] },
      { t: '튕기며 주황을 빼냅니다',
        text: '오른손으로 고무줄을 위에서 아래로 쓸어내리면서 주황 고무줄만 손가락 끝으로 걸어 빼내 손안에 쥡니다. 동시에 파란 고무줄이 한 겹으로 풀립니다.',
        tip: '쓸어내리는 동작은 빠르게, 오른손은 그대로 주머니로 가져가 주황 고무줄을 버립니다.',
        frames: [{ say: '주황은 오른손으로', at: { R: { x: -0.05, z: 0.0, y: 0.52 } }, secret: ['orange'] }, { say: '파랑이 드러납니다', at: { R: { x: 0.55, z: 0.15, y: 0.4, closed: true }, orange: { x: 0.55, z: 0.05, y: 0.36 }, blue: { s: 1 } }, secret: ['orange'] }] },
      { t: '바뀐 색을 보여 줍니다',
        text: '왼손을 들어 파란 고무줄을 보여 주고, 관객이 살펴보게 해도 됩니다.',
        frames: [{ say: '파란 고무줄', at: { orange: { hide: true } }, hl: ['blue'] }] },
    ],
    marks: ['orange'],
    mistakes: ['두 고무줄 굵기가 많이 다르면 겹친 것이 보입니다.'],
    patter: '"고무줄도 기분에 따라 옷을 갈아입습니다."',
  });

  // ════════ 숫자·마음 ════════

  mindT({
    id: 'year-sum',
    title: '모두의 답은 같은 해',
    en: 'Age Plus Birth Year',
    cats: ['셀프워킹', '수학 원리'],
    level: 1, mins: 5,
    need: '종이, 펜 (여러 명일수록 좋음)',
    hook: '나이가 다른 여러 사람이 각자 계산했는데 답이 모두 예언한 수와 같습니다.',
    effect: '여러 사람이 각자 "올해 생일을 지난 나이"와 "태어난 해"를 더합니다. 모두 다른 숫자로 계산했는데 답이 전부 예언한 2026입니다.',
    principle: '태어난 해 + 올해 생일을 지난 나이 = 올해입니다. 계산이 너무 단순해서 오히려 사람들이 눈치채지 못합니다. 생일이 아직 안 지났다면 지금 나이에 1을 더하게 합니다.',
    ...noteTrick({
      startSay: '각자 올해 생일을 지난 나이와 태어난 해를 더하세요',
      env: '2026',
      lines: [
        ['1990 + 36 = 2026', '첫째 분'],
        ['2014 + 12 = 2026', '둘째 분'],
        ['1958 + 68 = 2026', '셋째 분'],
      ],
      final: '모두 예언한 2026입니다',
    }),
    steps: [
      { t: '올해 숫자를 예언합니다',
        text: '종이에 올해(2026)를 적어 접어 둡니다.',
        frames: [{ say: '예언 2026', at: {}, secret: ['env'] }] },
      { t: '"생일을 지난 나이"를 쓰게 합니다',
        text: '각자 태어난 해와 "올해 생일을 지난 나이"를 더하게 합니다. 생일이 아직이면 지금 나이에 1을 더하라고 합니다.',
        tip: '"계산을 어렵게 하자"며 전화번호 끝자리를 더했다가 빼게 하는 등 군더더기를 넣으면 단순함이 감춰집니다.',
        frames: [{ say: '모두 다른 숫자', at: { n0: on(), n1: on(), n2: on() } }] },
      { t: '예언을 엽니다',
        text: '모두의 답이 같다는 것을 확인하고 예언을 엽니다.',
        frames: [{ say: '2026', at: { env: { hide: true }, pred: on() }, hl: ['pred'] }] },
    ],
    mistakes: ['"생일을 지난 나이"를 빠뜨리면 1이 모자란 사람이 나옵니다.', '새해가 되면 예언을 그해로 바꿔야 합니다.'],
    patter: '"나이는 달라도 우리는 모두 같은 해를 살고 있습니다."',
  });

  {
    const [a, b, c] = [4, 2, 6];
    const v = L0.threeDice(a, b, c);
    mindT({
      id: 'three-dice-number',
      title: '주사위 세 개 숫자 맞히기',
      en: 'Three Dice Calculation',
      cats: ['셀프워킹', '수학 원리'],
      level: 1, mins: 10,
      need: '주사위 3개, 계산기',
      hook: '관객이 굴린 주사위 세 개로 계산한 수 하나만 들으면 세 주사위의 숫자를 순서대로 말합니다.',
      effect: '관객이 주사위 세 개를 굴려 순서를 정합니다. 첫째 × 2 + 5, × 5, + 둘째, × 10, + 셋째를 계산해 결과만 알려 줍니다. 마술사는 세 숫자를 차례로 말합니다.',
      principle: '((첫째 × 2 + 5) × 5 + 둘째) × 10 + 셋째 = 첫째 × 100 + 둘째 × 10 + 셋째 + 250입니다. 들은 수에서 250을 빼면 세 자리가 각각 주사위 숫자입니다. "계산으로 카드 맞히기"를 세 자리로 늘린 것입니다.',
      objs: {
        d1: { k: 'die', v: a, x: -0.4, z: 0.4 }, d2: { k: 'die', v: b, x: 0, z: 0.4 }, d3: { k: 'die', v: c, x: 0.4, z: 0.4 },
        n0: note(`((${a}×2+5)×5+${b})×10+${c} = ${v}`, 0, -0.5, { w: 1.4, h: 0.26 }),
        n1: note(`${v} − 250 = ${v - 250}`, 0, -0.2, { w: 1.0, h: 0.26 }),
      },
      show: [
        { say: '주사위 세 개를 굴리고 순서를 정하세요.', at: {} },
        { say: '말씀드리는 대로 계산해 결과만 알려 주세요.', at: { n0: on() } },
        { say: `${v}이군요. ${a}, ${b}, ${c}입니다.`, at: { n1: on() }, hl: ['d1', 'd2', 'd3'] },
      ],
      steps: [
        { t: '계산 순서를 불러 줍니다',
          text: '첫째 × 2, + 5, × 5, + 둘째, × 10, + 셋째.',
          frames: [{ say: '계산 순서', at: { n0: on() } }] },
        { t: '250을 뺍니다',
          text: `들은 수에서 250을 빼면 ${v - 250}. 백의 자리 ${a}, 십의 자리 ${b}, 일의 자리 ${c}가 세 주사위입니다.`,
          frames: [{ say: `${v - 250}`, at: { n1: on() }, secret: ['n1'] }] },
        { t: '하나씩 말합니다',
          text: '세 숫자를 한꺼번에 말하지 말고 하나씩 주사위를 가리키며 말합니다.',
          frames: [{ say: '맞습니다', at: {}, hl: ['d1', 'd2', 'd3'] }] },
      ],
      mistakes: ['관객이 계산 순서를 바꾸면 틀립니다. 한 단계씩 불러 주세요.'],
      patter: '"주사위가 굴러간 길을 숫자 하나로 거슬러 올라가 보겠습니다."',
    });
  }

  {
    const sq = L0.LO_SHU;
    const objs = {};
    sq.forEach((row, r) => row.forEach((v, c) => { objs[`q${v}`] = { k: 'note', txt: String(v), x: -0.38 + c * 0.38, z: -0.45 + r * 0.38, w: 0.32, h: 0.32 }; }));
    objs.rule = { k: 'note', txt: '1~9를 번갈아 가져가 세 수의 합 15를 먼저 만들면 승리', x: 0, z: 0.75, w: 1.6, h: 0.22 };
    // 관객 5 → 마술사 2 → 관객 8 → 마술사 6(막기) …
    const takeA = (v) => ({ [`q${v}`]: { y: 0.04 } });
    const takeM = (v) => ({ [`q${v}`]: { y: 0.08 } });
    mindT({
      id: 'fifteen-game',
      title: '15 만들기 내기',
      en: 'Game of Fifteen',
      cats: ['수학 원리', '심리'],
      level: 2, mins: 20,
      need: '1~9를 적은 카드나 종이 9장',
      hook: '숫자 1~9를 번갈아 가져가 합 15를 먼저 만드는 내기에서, 마술사는 절대 지지 않습니다.',
      effect: '1부터 9까지 숫자를 늘어놓고 관객과 번갈아 하나씩 가져갑니다. 자기가 가진 숫자 중 세 개의 합이 15가 되면 이깁니다. 관객이 아무리 머리를 써도 마술사를 이기지 못합니다.',
      principle: '이 내기는 사실 틱택토(삼목)와 같습니다. 1~9를 가로·세로·대각선 합이 모두 15인 마방진(2 7 6 / 9 5 1 / 4 3 8)에 놓으면, 합이 15인 세 수는 정확히 그 판의 한 줄입니다. 마술사는 머릿속 마방진에서 틱택토를 두므로 지지 않습니다.',
      objs,
      show: [
        { say: '숫자 1~9입니다. 번갈아 가져가 세 수의 합 15를 먼저 만들면 이깁니다.', at: {} },
        { say: '관객: 5', at: takeA(5) },
        { say: '마술사: 2', at: takeM(2) },
        { say: '관객: 8', at: takeA(8) },
        { say: '마술사: 6 (이제 7만 있으면 2 + 6 + 7 = 15)', at: takeM(6) },
        { say: '관객: 7로 막습니다 (이제 3이면 5 + 7 + 3 = 15)', at: takeA(7) },
        { say: '마술사: 3으로 막습니다. 아무도 15를 못 만들어 비깁니다.', at: takeM(3), hl: ['q2', 'q6', 'q3'] },
      ],
      steps: [
        { t: '마방진을 외웁니다',
          text: '2 7 6 / 9 5 1 / 4 3 8. 가로·세로·대각선의 합이 모두 15입니다. 1~9로 15를 만드는 세 수의 조합 8가지가 정확히 이 판의 8줄입니다.',
          frames: [{ say: '머릿속 판', at: {}, secret: ['q5'] }] },
        { t: '틱택토로 둡니다',
          text: '관객이 숫자를 가져가면 그 칸에 관객의 표시를 했다고 생각합니다. 마술사는 틱택토처럼 두 칸이 이어진 줄을 막고, 가운데(5)와 모서리를 먼저 차지합니다.',
          tip: '틱택토는 양쪽이 잘 두면 비깁니다. 마술사는 지지 않고, 관객이 실수하면 이깁니다.',
          frames: [{ say: '관객 5, 마술사 2', at: { ...takeA(5), ...takeM(2) } }, { say: '관객 8, 마술사 6 → 2·6·7 줄을 노림', at: { ...takeA(8), ...takeM(6) }, secret: ['q7'] }, { say: '관객 7, 마술사 3으로 막기', at: { ...takeA(7), ...takeM(3) }, secret: ['q3'] }] },
        { t: '판을 숨깁니다',
          text: '숫자는 일렬로 늘어놓고 마방진 판은 머릿속에만 둡니다. 판을 보여 주면 틱택토인 것이 들킵니다.',
          frames: [{ say: '관객은 판을 모릅니다', at: {}, hl: ['q2', 'q6', 'q3'] }] },
      ],
      marks: ['q5'],
      mistakes: ['판을 잘못 외우면 막아야 할 수를 놓칩니다.', '관객이 먼저 5를 가져가면 마술사는 모서리(2, 4, 6, 8)를 가져가야 합니다.'],
      patter: '"숫자 고르기는 운이 아니라 길을 아는 사람이 이깁니다."',
    });
  }
})();
