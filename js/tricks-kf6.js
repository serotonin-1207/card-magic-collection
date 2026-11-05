// 키프레임으로 적은 마술 6차분.
(function () {
  const L0 = globalThis.Logic;
  const { add, cards, pickHw, names } = globalThis.KF;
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

  // ════════ 짝짓기: 같은 순서로 두 번 반복된 8장을 컷하고 네 더미로 ════════
  function marriage({ id, title, en, ids, hw, unit, pairWord, cutAts }) {
    const nm = names('w', 8);
    const objs = cards(ids, 'w');
    put(objs, stackAt(nm, 0, 0.45));
    let order = ids.slice();
    cutAts.forEach((k) => { order = L0.cut(order, k); });
    const nameOf = (cid) => nm[ids.indexOf(cid)];
    const cutPos = Object.fromEntries(order.map((cid, i) => [nameOf(cid), { x: 0, z: 0.45, y: 0.008 + (7 - i) * 0.016, face: false }]));
    const pileX = [-0.9, -0.3, 0.3, 0.9];
    const dealt = Object.fromEntries(order.map((cid, i) => [nameOf(cid), { x: pileX[i % 4], z: -0.2, y: 0.008 + Math.floor(i / 4) * 0.016, face: false }]));
    const shown = Object.fromEntries(order.map((cid, i) => [nameOf(cid), { x: pileX[i % 4] + (Math.floor(i / 4) ? 0.12 : -0.12), z: -0.2, y: 0.008 + Math.floor(i / 4) * 0.012, face: true }]));
    const t = {
      id, title, en,
      cats: ['셀프워킹', '수학 원리'],
      level: 1, mins: 10,
      need: hw ? '화투 8장 (미리 배열)' : '킹 4장, 퀸 4장 (미리 배열)',
      hook: `관객이 몇 번을 컷해도, 네 더미로 나누면 모든 더미가 ${pairWord} 짝입니다.`,
      effect: `${unit} 8장을 관객이 원하는 만큼 컷합니다. 네 자리에 한 장씩 돌아가며 놓고 더미마다 뒤집으면, 모든 더미가 ${pairWord} 두 장씩입니다.`,
      principle: `8장을 "네 가지 순서를 두 번" 쌓아 둡니다. 컷은 순서를 돌리기만 하므로 네 장 간격으로 같은 짝이 오는 규칙은 그대로입니다. 네 자리에 돌아가며 놓으면 같은 자리에는 언제나 네 장 간격의 두 장, 곧 짝이 모입니다. "네 장씩 같은 달"을 작게 줄인 것입니다.`,
      objs,
      show: [
        { say: `${unit} 8장입니다. 원하는 만큼 컷하세요.`, at: cutPos },
        { say: '네 자리에 한 장씩 돌아가며 놓습니다.', at: dealt },
        { say: '더미마다 뒤집어 보면…', at: shown, hl: nm },
      ],
      steps: [
        { t: '네 가지 순서를 두 번 쌓습니다',
          text: hw ? '3월, 6월, 9월, 12월 순서로 네 장을 쌓고, 같은 순서로 네 장을 더 쌓습니다.' : '킹을 스페이드·하트·클럽·다이아 순서로 놓고, 그 아래에 퀸을 같은 무늬 순서로 놓습니다.',
          frames: [{ say: '같은 순서로 두 번', at: {}, secret: nm }] },
        { t: '관객이 컷합니다',
          text: '컷은 몇 번을 해도 됩니다. 섞지는 않게 합니다.',
          frames: [{ say: '컷해도 네 장 간격은 그대로', at: cutPos }] },
        { t: '네 자리에 돌아가며 놓고 뒤집습니다',
          text: '왼쪽부터 네 자리에 한 장씩 돌아가며 놓습니다. 더미마다 두 장을 뒤집으면 짝입니다.',
          tip: '관객에게 직접 놓게 하면 더 놀랍습니다. 자리 순서만 지키게 하세요.',
          frames: [{ say: '돌아가며 놓습니다', at: dealt }, { say: '모두 짝입니다', at: shown, hl: nm }] },
      ],
      marks: [],
      mistakes: ['관객이 섞으면 깨집니다. 컷만 허용합니다.'],
      patter: hw ? '"계절은 섞어도 짝을 찾아갑니다."' : '"왕과 왕비는 아무리 떨어뜨려 놓아도 다시 만납니다."',
    };
    return hw ? hwT(t) : cardT(t);
  }
  marriage({ id: 'royal-marriage', title: '왕과 왕비의 결혼', en: 'Royal Marriages', ids: ['KS', 'KH', 'KC', 'KD', 'QS', 'QH', 'QC', 'QD'], unit: '카드', pairWord: '같은 무늬의 킹과 퀸', cutAts: [3, 6, 1] });
  marriage({ id: 'hw-season-marriage', title: '계절끼리 짝짓기', en: 'Season Pairs', ids: ['H3G', 'H6Y', 'H9Y', 'H12G', 'H3T', 'H6T', 'H9T', 'H12Y'], hw: true, unit: '화투', pairWord: '같은 달', cutAts: [5, 2] });

  // ════════ 청단 모으기 (고도리 모으기와 같은 원리) ════════
  {
    const blue = ['H6T', 'H9T', 'H10T'];
    const rest = pickHw(15, blue, 131);
    const start = [rest.slice(0, 5), rest.slice(5, 10), [...blue, ...rest.slice(10)]];
    const snaps = L0.fourAces(start);
    const all = start.flat();
    const nm = names('b', all.length);
    const objs = cards(all, 'b');
    const nameOf = (cid) => nm[all.indexOf(cid)];
    const X = [-0.75, 0, 0.75];
    const posOf = (piles) => Object.fromEntries(piles.flatMap((p, j) => p.map((cid, i) => [nameOf(cid), { x: X[j], z: 0.1, y: 0.008 + (p.length - 1 - i) * 0.016, face: false }])));
    put(objs, posOf(start));
    const last = snaps[snaps.length - 1].piles;
    const reveal = posOf(last);
    last.forEach((p) => { reveal[nameOf(p[0])].face = true; });
    const names3 = ['왼쪽', '가운데', '오른쪽'];
    const sayOf = (s) => (s.kind === 'under' ? `${names3[s.pile]} 더미: 위 2장을 아래로` : `${names3[s.pile]} 더미: 다음 2장을 다른 더미에 한 장씩`);
    hwT({
      id: 'hw-cheongdan',
      title: '청단 모으기',
      en: 'Blue Ribbon Gathering',
      cats: ['셀프워킹'],
      level: 1, mins: 15,
      need: '화투 1벌 (청단 띠 세 장을 미리 맨 위에)',
      hook: '관객이 나눈 세 더미 위에 6월·9월·10월의 파란 띠, 청단 세 장이 내려앉습니다.',
      effect: '관객이 화투를 세 더미로 나누고 정해진 대로 패를 옮깁니다. 세 더미의 맨 위를 뒤집으면 모란·국화·단풍의 파란 띠, 청단이 나옵니다.',
      principle: '"고도리 모으기"와 같은 원리입니다. 청단 세 장이 든 더미를 마지막에 처리하면, 앞의 두 더미에서 얹힌 2장이 아래로 내려간 뒤 청단이 각 더미로 한 장씩 나뉩니다.',
      objs,
      show: [
        { say: '세 더미로 나눴습니다.', at: {} },
        ...snaps.map((s) => ({ say: sayOf(s), at: posOf(s.piles), ms: 1500 })),
        { say: '맨 위를 뒤집으면 청단 세 장입니다.', at: reveal, hl: blue.map(nameOf) },
      ],
      steps: [
        { t: '청단을 맨 위에 둡니다',
          text: '공연 전에 6월 모란, 9월 국화, 10월 단풍의 파란 띠 세 장을 화투 맨 위에 모아 둡니다. 관객이 위쪽을 오른쪽에 내려놓게 하면 청단은 오른쪽 더미 위에 갑니다.',
          frames: [{ say: '오른쪽 더미 위 청단', at: {}, secret: blue.map(nameOf) }] },
        { t: '왼쪽부터 처리합니다',
          text: '더미를 집어 위 2장을 아래로 보내고, 다음 2장을 다른 두 더미에 한 장씩 얹습니다. 왼쪽, 가운데, 오른쪽 순서입니다.',
          frames: snaps.map((s) => ({ say: sayOf(s), at: posOf(s.piles), secret: blue.map(nameOf), ms: 1500 })) },
        { t: '맨 위를 뒤집습니다',
          text: '세 더미 맨 위가 청단입니다. 홍단(1·2·3월 붉은 띠)이나 초단(4·5·7월 띠)으로 바꿔 해도 같습니다.',
          frames: [{ say: '청단입니다', at: reveal, hl: blue.map(nameOf) }] },
      ],
      marks: blue.map(nameOf),
      mistakes: ['청단 더미를 먼저 처리하면 청단이 바닥으로 갑니다.'],
      patter: '"고스톱에서 청단은 3점이죠. 오늘은 판 없이 띠만 불러 모으겠습니다."',
    });
  }

  // ════════ 동전 ════════

  coinT({
    id: 'lapping-vanish',
    title: '테이블 위에서 사라지는 동전',
    en: 'Lapping Vanish',
    cats: ['손기술'],
    level: 2, mins: 30,
    need: '동전 1개, 앉을 수 있는 테이블',
    hook: '테이블 위의 동전을 손으로 쓸어 집었는데, 손을 펴면 동전이 없습니다.',
    effect: '테이블 가장자리 가까이에 놓인 동전을 손바닥으로 덮어 쓸어 집습니다. 주먹을 들어 올려 펴면 동전이 사라졌습니다.',
    principle: '"래핑"이라는 기술입니다. 손바닥으로 동전을 덮은 채 몸 쪽으로 끌어오면서 테이블 가장자리 너머로 떨어뜨려 무릎 위에 받습니다. 손은 동전을 쥔 모양을 유지한 채 들어 올리므로 관객은 동전이 손안에 있다고 믿습니다.',
    objs: {
      edge: { k: 'note', txt: '테이블 가장자리 · 무릎', x: 0, z: 0.85, w: 1.0, h: 0.2 },
      coin: { k: 'coin', x: 0.1, z: 0.25 },
      R: hand('R', 0.55, -0.1, 0.35, { palm: 'down' }),
    },
    show: [
      { say: '동전을 손으로 덮습니다.', at: { R: { x: 0.1, z: 0.25, y: 0.06 } } },
      { say: '쓸어 집습니다.', at: { R: { x: 0.1, z: 0.6, y: 0.06, closed: true }, coin: { z: 0.95, y: -0.2, hide: true } } },
      { say: '손을 들어 올리고…', at: { R: { x: 0.1, z: 0.1, y: 0.45 } } },
      { say: '펴면 사라졌습니다.', at: { R: { closed: false, palm: 'up' } } },
    ],
    steps: [
      { t: '동전을 가장자리 가까이에 둡니다',
        text: '동전을 몸 쪽 테이블 가장자리에서 한 뼘 안쪽에 둡니다. 앉아서 무릎을 테이블 아래에 붙여 둡니다.',
        frames: [{ say: '가장자리 가까이', at: {}, secret: ['coin'] }] },
      { t: '덮고 끌어와 떨어뜨립니다',
        text: '손바닥으로 동전을 덮고 몸 쪽으로 끌어오며 주먹을 쥡니다. 가장자리를 지나는 순간 동전이 무릎 위로 떨어집니다. 손은 동전을 쥔 모양 그대로입니다.',
        tip: '끌어오는 동작은 "집기 편하게 당긴다"는 느낌으로 자연스럽게 합니다. 무릎에 냅킨을 펴 두면 소리가 나지 않습니다.',
        frames: [{ say: '동전은 무릎으로', at: { R: { x: 0.1, z: 0.6, y: 0.06, closed: true }, coin: { z: 0.95, y: -0.2 } }, secret: ['coin'] }] },
      { t: '주먹을 들어 천천히 폅니다',
        text: '주먹을 관객 쪽으로 들어 올려 주문을 걸고 천천히 폅니다.',
        frames: [{ say: '사라졌습니다', at: { R: { x: 0.1, z: 0.1, y: 0.45, closed: false, palm: 'up' } } }] },
    ],
    marks: ['coin'],
    mistakes: ['서서 하면 무릎이 없어 실패합니다.', '동전이 떨어지는 소리가 나면 들킵니다.'],
    patter: '"동전이 손안에서 녹아 버렸네요."',
  });

  coinT({
    id: 'coin-through-hole',
    title: '작은 구멍을 빠져나가는 큰 동전',
    en: 'Coin Through a Small Hole',
    cats: ['수학 원리'],
    level: 1, mins: 10,
    need: '종이 한 장, 100원과 500원 동전, 가위',
    hook: '100원 크기로 뚫은 구멍에 500원이 들어갈 리 없는데, 종이를 찢지 않고 그대로 통과시킵니다.',
    effect: '종이에 100원 크기의 동그란 구멍을 뚫습니다. 500원은 분명히 걸려 들어가지 않습니다. 종이를 접고 살짝 구부리자 500원이 구멍을 쏙 빠져나갑니다. 종이는 찢어지지 않았습니다.',
    principle: '구멍의 둘레는 지름의 약 3.14배입니다. 100원(지름 24mm) 구멍의 둘레는 약 75mm이고, 종이를 반으로 접어 구멍을 길게 펴면 틈의 길이가 둘레의 절반인 약 37mm가 됩니다. 500원의 지름 26.5mm보다 길어서 빠져나갈 수 있습니다.',
    objs: {
      paper: { k: 'note', txt: '( 100원 크기 구멍 )', x: 0, z: 0.0, y: 0.3, w: 0.8, h: 0.6 },
      small: { k: 'coin', x: 0.75, z: 0.5 },
      big: { k: 'coin', x: 0, z: -0.05, y: 0.33, gold: true },
    },
    show: [
      { say: '100원 크기의 구멍입니다. 500원은 걸립니다.', at: {} },
      { say: '종이를 반으로 접고 살짝 구부립니다.', at: { paper: { s: 0.6 }, big: { y: 0.32 } } },
      { say: '500원이 구멍을 빠져나갑니다.', at: { big: { y: 0.011, z: 0.25 } } },
      { say: '종이는 찢어지지 않았습니다.', at: { paper: { s: 1 } }, hl: ['big', 'paper'] },
    ],
    steps: [
      { t: '100원 크기의 구멍을 뚫습니다',
        text: '종이 가운데에 100원을 대고 따라 그려 동그랗게 오려 냅니다. 500원이 들어가지 않는 것을 보여 줍니다.',
        frames: [{ say: '구멍 지름 24mm', at: {}, label: [[0, -0.6, '둘레 ≈ 75mm']] }] },
      { t: '구멍 한가운데를 지나게 반으로 접습니다',
        text: '500원을 접힌 종이 안 구멍 자리에 넣고, 종이 양 끝을 위로 모으듯 살짝 구부립니다. 둥근 구멍이 길쭉한 틈으로 펴집니다.',
        tip: '종이를 세게 당기면 찢어집니다. 동전 무게로 천천히 빠져나가게 하세요.',
        frames: [{ say: '틈 길이 ≈ 37mm > 26.5mm', at: { paper: { s: 0.6 }, big: { y: 0.32 } }, secret: ['paper'] }] },
      { t: '동전이 빠져나갑니다',
        text: '동전이 틈으로 빠져 아래로 떨어집니다. 종이를 펴서 구멍이 그대로인 것을 보여 줍니다.',
        frames: [{ say: '찢어지지 않았습니다', at: { big: { y: 0.011, z: 0.25 }, paper: { s: 1 } }, hl: ['big'] }] },
    ],
    marks: ['big'],
    mistakes: ['구멍이 100원보다 작으면 빠져나가지 않습니다.', '빳빳한 두꺼운 종이는 잘 구부러지지 않습니다.'],
    patter: '"동전도 마음먹으면 몸을 줄일 수 있습니다."',
  });

  // ════════ 숫자·마음 ════════

  {
    const d = [3, 8, 1, 6, 2];
    const tri = L0.digitTriangle(d);
    mindT({
      id: 'digit-triangle',
      title: '숫자 삼각형의 끝',
      en: 'Digit Triangle Prediction',
      cats: ['수학 원리'],
      level: 2, mins: 15,
      need: '종이, 펜',
      hook: '관객이 숫자 다섯 개로 삼각형을 다 계산하기도 전에 맨 아래 숫자를 맞힙니다.',
      effect: '관객이 숫자 다섯 개를 한 줄로 적습니다. 이웃한 두 숫자를 더해 끝자리만 아랫줄에 적기를 반복하면 삼각형이 됩니다. 관객이 계산을 시작하자마자 마술사가 맨 아래 숫자를 적어 둡니다.',
      principle: '맨 아래 숫자는 첫째 + 4 × 둘째 + 6 × 셋째 + 4 × 넷째 + 다섯째의 끝자리입니다(1, 4, 6, 4, 1은 파스칼 삼각형의 숫자). 마술사는 이 식 하나만 계산하면 됩니다.',
      ...noteTrick({
        startSay: `숫자 다섯 개를 적으세요: ${d.join(' ')}`,
        env: String(tri.bottom),
        lines: tri.rows.map((r, i) => [r.join('  '), i === 0 ? '이웃끼리 더해 끝자리만 아래에 적습니다' : '계속합니다']),
        final: `맨 아래는 ${tri.bottom}, 예언과 같습니다`,
      }),
      steps: [
        { t: '1, 4, 6, 4, 1을 곱해 더합니다',
          text: `${d[0]} + 4×${d[1]} + 6×${d[2]} + 4×${d[3]} + ${d[4]} = ${d[0] + 4 * d[1] + 6 * d[2] + 4 * d[3] + d[4]}. 끝자리 ${tri.quick}가 맨 아래입니다.`,
          tip: '끝자리만 필요하므로 곱하면서 바로 10을 덜어 내면 빠릅니다.',
          frames: [{ say: `예언 ${tri.bottom}`, at: { n0: on() }, secret: ['env'] }] },
        { t: '관객이 삼각형을 계산합니다',
          text: '관객이 한 줄씩 계산하는 동안 예언을 접어 둡니다.',
          frames: [{ say: '삼각형', at: Object.fromEntries(tri.rows.map((_, i) => [`n${i}`, on()])) }] },
        { t: '예언을 엽니다',
          text: '맨 아래 숫자가 나오면 예언을 펼칩니다.',
          frames: [{ say: '맞습니다', at: { env: { hide: true }, pred: on() }, hl: ['pred'] }] },
      ],
      mistakes: ['관객이 받아올림을 적으면 틀립니다. "끝자리만"을 강조하세요.'],
      patter: '"숫자들은 아래로 흘러내리며 결국 한 방울로 모입니다."',
    });
  }

  mindT({
    id: 'times-eleven',
    title: '11 곱하기 바로 하기',
    en: 'Multiply by Eleven',
    cats: ['수학 원리'],
    level: 1, mins: 10,
    need: '계산기 (관객용)',
    hook: '관객이 부르는 두 자리 수에 11을 곱한 답을 계산기보다 먼저 말합니다.',
    effect: '관객이 두 자리 수를 부르면 마술사가 곧바로 11을 곱한 답을 말합니다. 계산기로 확인하면 맞습니다.',
    principle: '두 자리 수 ab × 11은 a × 100 + (a + b) × 10 + b입니다. 두 숫자 사이에 두 숫자의 합을 끼우면 됩니다. 합이 10 이상이면 앞자리에 1을 올립니다.',
    ...noteTrick({
      startSay: '두 자리 수를 불러 주세요',
      lines: [
        ['72 × 11 → 7 (7+2) 2 → 792', '사이에 합 9를 끼웁니다'],
        ['45 × 11 → 4 (9) 5 → 495', '45면 495'],
        ['78 × 11 → 7 (15) 8 → 858', '합이 15면 1을 앞으로 올려 858'],
      ],
      final: '계산기와 같습니다',
    }),
    steps: [
      { t: '두 숫자 사이에 합을 끼웁니다',
        text: '72면 7과 2 사이에 7 + 2 = 9를 끼워 792입니다.',
        frames: [{ say: '792', at: { n0: on() }, secret: ['n0'] }] },
      { t: '합이 10을 넘으면 올립니다',
        text: '78이면 7 + 8 = 15이므로 5를 끼우고 1을 앞자리에 더해 858입니다.',
        tip: '세 자리 수(예: 123 × 11 = 1353)도 이웃한 두 숫자의 합을 차례로 끼우면 됩니다.',
        frames: [{ say: '858', at: { n1: on(), n2: on() }, secret: ['n2'] }] },
      { t: '연달아 보여 줍니다',
        text: '관객이 연달아 불러도 바로 답합니다.',
        frames: [{ say: '맞습니다', at: {}, hl: ['n2'] }] },
    ],
    mistakes: ['받아올림을 잊으면 틀립니다.'],
    patter: '"11은 사이좋은 숫자라서, 두 숫자 사이에 끼어들기를 좋아합니다."',
  });

  mindT({
    id: 'gauss-sum',
    title: '1초 만에 하는 큰 덧셈',
    en: "Gauss's Sum",
    cats: ['수학 원리'],
    level: 1, mins: 10,
    need: '계산기 (관객용)',
    origin: '수학자 가우스가 어린 시절 1부터 100까지를 순식간에 더했다는 이야기',
    hook: '"23부터 77까지 다 더하면?" 같은 덧셈을 계산기보다 먼저 답합니다.',
    effect: '관객이 시작 수와 끝 수를 부르면, 그 사이의 모든 수를 더한 값을 마술사가 바로 말합니다. 계산기로 하나씩 더하면 한참 걸립니다.',
    principle: '처음과 끝, 둘째와 끝에서 둘째처럼 짝을 지으면 짝마다 합이 같습니다. 그래서 합은 (처음 + 끝) × (개수) ÷ 2입니다. 1부터 100까지면 101 × 100 ÷ 2 = 5050입니다.',
    ...noteTrick({
      startSay: '시작 수와 끝 수를 불러 주세요',
      lines: [
        [`1 ~ 100: 101 × 100 ÷ 2 = ${L0.gaussSum(1, 100)}`, '1부터 100까지'],
        [`23 ~ 77: 100 × 55 ÷ 2 = ${L0.gaussSum(23, 77)}`, '23부터 77까지는 55개'],
      ],
      final: '계산기로 하나씩 더해도 같습니다',
    }),
    steps: [
      { t: '처음 + 끝을 구합니다',
        text: '23 + 77 = 100. 짝마다 합이 100입니다.',
        frames: [{ say: '짝의 합', at: { n0: on() } }] },
      { t: '개수를 세고 곱한 뒤 반으로',
        text: '개수는 끝 − 처음 + 1 = 55개입니다. 100 × 55 ÷ 2 = 2750.',
        tip: '개수나 합 중 짝수인 쪽을 먼저 반으로 나누면 계산이 쉽습니다.',
        frames: [{ say: '2750', at: { n1: on() }, secret: ['n1'] }] },
      { t: '답을 말합니다',
        text: '관객이 계산기로 더하는 동안 답을 종이에 적어 두었다가 보여 주면 더 극적입니다.',
        frames: [{ say: '맞습니다', at: {}, hl: ['n1'] }] },
    ],
    mistakes: ['개수를 셀 때 1을 더하는 것을 잊지 마세요.'],
    patter: '"숫자들도 짝을 지어 주면 줄을 잘 섭니다."',
  });

  // ════════ 생활 도구 ════════

  objT({
    id: 'bill-change',
    title: '천 원이 만 원으로',
    en: 'Bill Change',
    cats: ['손기술'],
    level: 2, mins: 30,
    need: '천 원짜리와 만 원짜리 지폐 한 장씩',
    hook: '천 원짜리를 작게 접었다 펴면 만 원짜리로 바뀌어 있습니다.',
    effect: '천 원짜리 지폐를 앞뒤로 보여 준 뒤 작게 접습니다. 주문을 걸고 펴면 만 원짜리 지폐가 되어 있습니다.',
    principle: '만 원짜리를 미리 작게 접어 천 원짜리 뒤에 엄지로 눌러 숨겨 둡니다. 천 원짜리를 같은 크기로 접은 뒤 손안에서 두 뭉치를 뒤집어 바꾸고, 만 원짜리를 펼칩니다. 접힌 천 원짜리는 그 뒤에 숨겨집니다.',
    objs: {
      a: { k: 'bill', x: 0, z: 0.0, y: 0.32, txt: '1000' },
      b: { k: 'bill', x: 0.05, z: 0.03, y: 0.3, txt: '10000', color: '#c9d88a', s: 0.25, hide: true },
      R: hand('R', 0.3, 0.2, 0.25, { palm: 'front' }),
    },
    show: [
      { say: '천 원짜리 지폐입니다.', at: {} },
      { say: '작게 접습니다.', at: { a: { s: 0.25, x: 0.05 } } },
      { say: '주문을 걸고 펴면…', at: { a: { hide: true, y: 0.29 }, b: { hide: false, y: 0.33 } } },
      { say: '만 원짜리가 되었습니다.', at: { b: { s: 1, x: 0 } }, hl: ['b'] },
    ],
    steps: [
      { t: '만 원짜리를 접어 숨깁니다',
        text: '만 원짜리를 여덟 번에 접히도록 작게 접어, 천 원짜리 뒤 가운데에 엄지로 눌러 둡니다. 천 원짜리 앞면을 보여 줄 때 뒤에 가려집니다.',
        frames: [{ say: '뒤에 숨긴 만 원', at: { b: on() }, secret: ['b'] }] },
      { t: '천 원짜리를 같은 크기로 접습니다',
        text: '천 원짜리를 숨긴 뭉치와 같은 방법으로 접어 겹칩니다.',
        frames: [{ say: '두 뭉치가 겹칩니다', at: { a: { s: 0.25, x: 0.05 } }, secret: ['b'] }] },
      { t: '뒤집어 바꾸고 폅니다',
        text: '접은 뭉치를 손가락으로 돌리며 앞뒤를 바꾸고, 만 원짜리 뭉치를 펼칩니다. 천 원짜리 뭉치는 만 원짜리 뒤에 엄지로 숨긴 채 둡니다.',
        tip: '펼친 뒤 지폐 뒤를 보여 달라고 하면 곤란합니다. 만 원짜리를 관객에게 건네지 말고, 앞면만 보여 준 뒤 지갑에 넣으세요.',
        frames: [{ say: '바꿉니다', at: { a: { y: 0.29 }, b: { y: 0.33 } }, secret: ['a'] }, { say: '만 원', at: { a: { hide: true }, b: { s: 1, x: 0 } }, hl: ['b'] }] },
    ],
    marks: ['b'],
    mistakes: ['두 뭉치의 크기가 다르면 바꿀 때 보입니다.', '지폐를 손상하지 않도록 너무 세게 접지 마세요.'],
    patter: '"돈은 접어 두면 불어난다고들 하죠. 진짜인지 볼까요."',
  });

  objT({
    id: 'cloth-ball-vanish',
    title: '손수건 속에서 사라지는 공',
    en: 'Ball Vanish in Handkerchief',
    cats: ['손기술'],
    level: 1, mins: 15,
    need: '손수건, 작은 공',
    hook: '손수건 아래에 있던 공이 손수건을 휙 걷어 내면 사라져 있습니다.',
    effect: '공을 손가락 끝에 들고 손수건을 덮습니다. 관객이 손수건 위로 공을 만져 확인합니다. 손수건을 휙 걷어 내면 공이 사라졌습니다.',
    principle: '손수건을 걷어 낼 때 공을 손수건 접힌 속에 함께 쥐어 가져갑니다. 걷어 낸 손수건은 그대로 주머니에 넣으면 공도 함께 사라집니다. 관객의 눈은 빈 손가락 끝에 머뭅니다.',
    objs: {
      L: hand('L', -0.1, 0.1, 0.3, { palm: 'front' }),
      ball: { k: 'ball', x: -0.1, z: 0.0, y: 0.5 },
      cloth: { k: 'cloth', x: -0.1, z: 0.0, y: 0.55, w: 0.6, hide: true },
      R: hand('R', 0.6, 0.0, 0.5, { palm: 'down', closed: true }),
    },
    show: [
      { say: '공을 손수건으로 덮습니다.', at: { cloth: on() } },
      { say: '만져 보세요. 공이 있습니다.', at: {} },
      { say: '손수건을 휙!', at: { R: { x: 0.85, z: -0.3, y: 0.55 }, cloth: { x: 0.85, z: -0.3, y: 0.5, s: 0.4 }, ball: { x: 0.85, z: -0.3, y: 0.5, hide: true } } },
      { say: '공이 사라졌습니다.', at: { L: { closed: false } } },
    ],
    steps: [
      { t: '덮고 만져 보게 합니다',
        text: '공을 손가락 끝에 세워 들고 손수건을 덮습니다. 관객이 위로 만져 공이 그대로인 것을 확인합니다.',
        frames: [{ say: '공은 그대로', at: { cloth: on() }, secret: ['ball'] }] },
      { t: '걷어 낼 때 공을 함께 쥡니다',
        text: '오른손으로 손수건 가운데를 공째로 쥐고 휙 걷어 냅니다. 공은 손수건 속에 감싸여 오른손으로 갑니다.',
        tip: '걷어 내는 순간 왼손 손가락 끝을 관객 쪽으로 내밀면 시선이 그쪽으로 갑니다.',
        frames: [{ say: '공은 손수건 속에', at: { R: { x: 0.85, z: -0.3, y: 0.55 }, cloth: { x: 0.85, z: -0.3, y: 0.5, s: 0.4 }, ball: { x: 0.85, z: -0.3, y: 0.5 } }, secret: ['ball'] }] },
      { t: '손수건을 주머니에 넣습니다',
        text: '왼손을 펴 보이며, 오른손은 손수건을 아무렇지 않게 주머니에 넣습니다.',
        frames: [{ say: '사라졌습니다', at: { L: { closed: false }, ball: { hide: true } } }] },
    ],
    marks: ['ball'],
    mistakes: ['얇은 손수건은 공 모양이 드러납니다. 조금 두꺼운 천을 쓰세요.'],
    patter: '"공은 손수건이 너무 포근해서 그 속에서 잠들어 버렸습니다."',
  });
})();
