// 키프레임으로 적은 마술 5차분.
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

  // ════════ 거짓말 탐지기 (트럼프·화투) ════════
  function lieDetector({ id, title, en, sel, key, rest, hw, unit, deckName }) {
    // 관객 패를 맨 위에 올린 덱: [관객 패, 나머지…, 열쇠(맨 아래)]
    const before = [sel, ...rest, key];
    const cutAt = 7;
    const after = L0.cut(before, cutAt);
    const nm = names('l', before.length);
    const nameOf = (cid) => nm[before.indexOf(cid)];
    const objs = cards(before, 'l');
    put(objs, stackAt(nm, 0.9, -0.2));
    const cutPos = Object.fromEntries(after.map((cid, i) => [nameOf(cid), { x: 0.9, z: -0.2, y: 0.008 + (after.length - 1 - i) * 0.016, face: false }]));
    const upto = after.indexOf(sel);
    const dealt = (k) => Object.fromEntries(after.slice(0, k).map((cid, i) => [nameOf(cid), { x: -1.15 + i * 0.27, z: 0.35, y: 0.008 + i * 0.01, face: true }]));
    const t = {
      id, title, en,
      cats: ['셀프워킹', '심리'],
      level: 1, mins: 15,
      need: hw ? '화투 1벌' : '일반 덱',
      hook: `관객이 모든 ${unit}에 "아니요"라고 거짓말을 해도, 자기 ${unit}가 나오는 순간 거짓말을 잡아냅니다.`,
      effect: `관객이 고른 ${unit}를 ${deckName}에 넣고 컷합니다. 마술사가 한 장씩 뒤집으며 "이 ${unit}입니까?"라고 물으면 관객은 무조건 "아니요"라고 답합니다. 관객의 ${unit}가 나오는 순간 마술사가 "방금 거짓말하셨네요"라고 말합니다.`,
      principle: `"열쇠 카드"와 같은 원리입니다. 맨 아래 ${unit}를 미리 봐 두고 관객 ${unit}를 맨 위에 올리게 한 뒤 컷하면, 열쇠 ${unit} 바로 다음이 관객의 ${unit}입니다. 거짓말 탐지기라는 연출만 다릅니다.`,
      objs,
      show: [
        { say: `${unit}를 한 장 뽑아 기억하고 맨 위에 올려 주세요. 컷하세요.`, at: cutPos },
        { say: `한 장씩 뒤집겠습니다. 무조건 "아니요"라고 답하세요.`, at: dealt(3) },
        { say: '"아니요", "아니요"…', at: dealt(upto) },
        { say: '"아니요." 방금 거짓말하셨군요. 이 패입니다.', at: dealt(upto + 1), hl: [nameOf(sel)] },
      ],
      steps: [
        { t: `맨 아래 ${unit}를 봐 둡니다`,
          text: `${deckName}를 정리하는 척 맨 아래 ${unit}(${nameKo(key)})를 봐 둡니다. 이것이 열쇠입니다.`,
          frames: [{ say: '맨 아래가 열쇠', at: {}, secret: [nameOf(key)] }] },
        { t: '관객 패를 맨 위에 올리고 컷합니다',
          text: `관객이 고른 ${unit}를 맨 위에 올리고 컷하게 합니다. 열쇠 ${unit}가 관객 ${unit} 바로 위로 옵니다.`,
          frames: [{ say: '열쇠 다음이 관객 패', at: cutPos, secret: [nameOf(key), nameOf(sel)] }] },
        { t: '한 장씩 뒤집으며 묻습니다',
          text: `한 장씩 뒤집으며 "이것입니까?"라고 묻고, 관객은 늘 "아니요"라고 답합니다. 열쇠 ${unit}가 나오면 다음 장에서 멈추고 "거짓말이군요"라고 말합니다.`,
          tip: '열쇠가 나온 뒤 관객의 목소리를 듣는 척 잠시 귀를 기울이면 더 그럴듯합니다.',
          frames: [{ say: '열쇠가 나왔습니다', at: dealt(upto), secret: [nameOf(key)] }, { say: '다음 장이 관객의 것', at: dealt(upto + 1), hl: [nameOf(sel)] }] },
      ],
      marks: [nameOf(key)],
      labels3d: [{ id: nameOf(key), text: '열쇠' }],
      mistakes: ['셔플을 허용하면 깨집니다. 컷만 시키세요.', '열쇠 카드가 맨 아래로 갈라지면 맨 위 카드가 정답입니다.'],
      patter: '"사람은 거짓말을 할 때 목소리가 아주 조금 떨립니다."',
    };
    return hw ? hwT(t) : cardT(t);
  }
  lieDetector({ id: 'lie-detector', title: '거짓말 탐지기', en: 'Lie Detector', sel: 'JH', key: '4C', rest: pick(10, ['JH', '4C'], 121), unit: '카드', deckName: '덱' });
  lieDetector({ id: 'hw-lie-detector', title: '화투 거짓말 탐지기', en: 'Hwatu Lie Detector', sel: 'H10Y', key: 'H2T', rest: pickHw(10, ['H10Y', 'H2T'], 122), hw: true, unit: '패', deckName: '화투' });

  // ════════ 세 더미 한 발 앞선 예언 ════════
  function triplePrediction({ id, title, en, deckIds, hw, unit, deckName }) {
    const nm = names('t', deckIds.length);
    const objs = cards(deckIds, 't');
    put(objs, stackAt(nm, 0, 0.35));
    const X = deckIds[0], Z = deckIds[5], Y = deckIds[10];
    objs.w1 = note(`1: ${nameKo(X)}`, -0.85, -0.7, { w: 0.62, h: 0.24 });
    objs.w2 = note(`2: ${nameKo(Y)}`, 0, -0.7, { w: 0.62, h: 0.24 });
    objs.w3 = note(`3: ${nameKo(Z)}`, 0.85, -0.7, { w: 0.62, h: 0.24 });
    const piles = {
      ...Object.fromEntries(nm.slice(0, 5).map((n, i) => [n, { x: 0.8, z: 0.2, y: 0.008 + (4 - i) * 0.016 }])),
      ...Object.fromEntries(nm.slice(5, 10).map((n, i) => [n, { x: 0, z: 0.2, y: 0.008 + (4 - i) * 0.016 }])),
      ...Object.fromEntries(nm.slice(10).map((n, i) => [n, { x: -0.8, z: 0.2, y: 0.008 + (deckIds.length - 11 - i) * 0.016 }])),
    };
    const [nx, nz, ny] = [nm[0], nm[5], nm[10]];
    const t = {
      id, title, en,
      cats: ['심리'],
      level: 2, mins: 20,
      need: hw ? '화투 1벌, 종이, 펜' : '일반 덱, 종이, 펜',
      hook: `관객이 마음대로 자른 세 더미의 맨 위 ${unit} 세 장을, 보기도 전에 모두 적어 둡니다.`,
      effect: `관객이 ${deckName}를 세 더미로 자릅니다. 마술사는 더미마다 손을 대고 "이 맨 위는 ○○"라고 종이에 적은 뒤 그 ${unit}를 집어 둡니다. 마지막에 집어 둔 세 장을 펼치면 적어 둔 세 장과 똑같습니다.`,
      principle: `"봉투 속 단어 읽기"와 같은 한 발 앞서기입니다. 마술사는 처음 맨 위 ${unit}(${nameKo(X)})를 미리 압니다. 관객이 위쪽을 오른쪽 더미로 잘라 놓으므로 그 ${unit}는 오른쪽 더미 맨 위에 있습니다. 왼쪽 더미 앞에서 그 이름을 적고 왼쪽 맨 위를 집어 몰래 보고, 가운데 더미 앞에서 방금 본 이름을 적는 식으로 늘 한 장 앞서 적습니다. 오른쪽 더미는 마지막에 집습니다.`,
      objs,
      show: [
        { say: `${deckName}를 세 더미로 잘라 주세요. 위쪽은 오른쪽에, 다음은 가운데에.`, at: piles },
        { say: `왼쪽 더미의 맨 위는… 적겠습니다.`, at: { w1: on(), [ny]: { x: -1.15, z: 0.75, y: 0.3, face: false } } },
        { say: '가운데 더미의 맨 위도 적습니다.', at: { w2: on(), [nz]: { x: -1.05, z: 0.75, y: 0.32, face: false } } },
        { say: '오른쪽 더미도 적습니다.', at: { w3: on(), [nx]: { x: -0.95, z: 0.75, y: 0.34, face: false } } },
        { say: `집어 둔 세 장을 펼치면 적어 둔 세 장과 같습니다.`, at: { [nx]: { x: -0.5, z: 0.7, y: 0.008, face: true }, [ny]: { x: 0, z: 0.7, y: 0.008, face: true }, [nz]: { x: 0.5, z: 0.7, y: 0.008, face: true } }, hl: [nx, ny, nz, 'w1', 'w2', 'w3'] },
      ],
      steps: [
        { t: `맨 위 ${unit}를 봐 둡니다`,
          text: `${deckName}를 정리하는 척 맨 위 ${unit}(${nameKo(X)})를 봐 둡니다. 관객에게 위쪽을 오른쪽으로 잘라 놓게 하면 이 ${unit}는 오른쪽 더미 맨 위에 갑니다.`,
          frames: [{ say: '맨 위를 압니다', at: piles, secret: [nx] }] },
        { t: '왼쪽부터, 한 장 앞서 적습니다',
          text: `왼쪽 더미 앞에서 "${nameKo(X)}"라고 적고 왼쪽 맨 위를 집어 혼자 봅니다(${nameKo(Y)}). 가운데 더미 앞에서는 "${nameKo(Y)}"라고 적고 가운데 맨 위를 봅니다(${nameKo(Z)}). 오른쪽 더미 앞에서 "${nameKo(Z)}"라고 적고 맨 위(${nameKo(X)})를 집습니다.`,
          tip: '적은 종이는 접어서 관객이 보지 못하게 합니다. 집은 카드도 앞면이 보이지 않게 손에 모읍니다.',
          frames: [{ say: '늘 한 장 앞서', at: { w1: on(), [ny]: { x: -1.15, z: 0.75, y: 0.3 }, w2: on(), [nz]: { x: -1.05, z: 0.75, y: 0.32 }, w3: on(), [nx]: { x: -0.95, z: 0.75, y: 0.34 } }, secret: [nx, ny, nz] }] },
        { t: '세 장을 함께 펼칩니다',
          text: '종이와 세 장을 함께 펼쳐 맞춰 봅니다. 순서까지 따지는 관객은 거의 없습니다.',
          frames: [{ say: '모두 맞습니다', at: { [nx]: { x: -0.5, z: 0.7, y: 0.008, face: true }, [ny]: { x: 0, z: 0.7, y: 0.008, face: true }, [nz]: { x: 0.5, z: 0.7, y: 0.008, face: true } }, hl: [nx, ny, nz] }] },
      ],
      marks: [nx],
      labels3d: [{ id: nx, text: '처음 맨 위' }],
      mistakes: ['관객이 잘라 놓는 순서를 바꾸면 오른쪽 더미가 달라집니다. 순서를 분명히 말해 주세요.', '집은 카드를 한 장씩 따로 보여 주면 순서가 다른 것을 알아챕니다. 한꺼번에 펼치세요.'],
      patter: '"보지 않아도 압니다. 손끝에 이름이 느껴지거든요."',
    };
    return hw ? hwT(t) : cardT(t);
  }
  triplePrediction({ id: 'triple-prediction', title: '세 더미의 맨 위 예언', en: 'Triple Prediction', deckIds: ['KD', ...pick(14, ['KD'], 123)], unit: '카드', deckName: '덱' });
  triplePrediction({ id: 'hw-triple-prediction', title: '세 더미의 맨 위 화투', en: 'Hwatu Triple Prediction', deckIds: ['H3G', ...pickHw(14, ['H3G'], 124)], hw: true, unit: '패', deckName: '화투' });

  // ════════ 부르는 달로 단번에 컷 ════════
  {
    const cycle = L0.cut([0, 1].flatMap((r) => L0.MONTHS.map((m) => `H${m}${L0.HWATU_KINDS[m][r]}`)), 5);
    const nm = names('m', cycle.length);
    const objs = cards(cycle, 'm');
    put(objs, stackAt(nm, 0, 0.1, 0.007));
    const top = L0.monthOf(cycle[0]);
    const target = 8;
    const k = L0.cutToMonth(top, target);
    const after = L0.cut(cycle, k);
    const nameOf = (cid) => nm[cycle.indexOf(cid)];
    const lifted = Object.fromEntries(cycle.slice(0, k).map((cid, i) => [nameOf(cid), { x: 0.75, z: 0.1, y: 0.008 + (k - 1 - i) * 0.007 }]));
    const restacked = Object.fromEntries(after.map((cid, i) => [nameOf(cid), { x: 0, z: 0.1, y: 0.008 + (after.length - 1 - i) * 0.007 }]));
    const bottom = nameOf(cycle[cycle.length - 1]);
    hwT({
      id: 'hw-cut-to-month',
      title: '부르는 달로 단번에 컷',
      en: 'Cut to Any Month',
      cats: ['수학 원리', '손기술'],
      level: 2, mins: 20,
      need: '화투 24장 (1월~12월 두 바퀴 순서로)',
      hook: '관객이 부르는 달을 듣자마자 화투를 한 번 컷해 그 달을 맨 위로 올립니다.',
      effect: `관객이 "8월"처럼 아무 달이나 부릅니다. 마술사는 화투를 한 번 툭 컷하고 맨 위를 뒤집습니다. 부른 달의 패입니다.`,
      principle: '"열두 달 순환"처럼 화투가 1월~12월 순서로 돌아 쌓여 있습니다. 맨 아래 패를 슬쩍 보면 맨 위 달은 그다음 달입니다. 부른 달까지 몇 달 차이인지 세어 그만큼의 장수를 위에서 아래로 컷하면 됩니다. 손가락으로 몇 장인지 가늠하는 연습이 필요합니다.',
      objs,
      show: [
        { say: '아무 달이나 불러 주세요. 8월이군요.', at: {} },
        { say: '한 번 컷합니다.', at: lifted },
        { say: '합칩니다.', at: restacked },
        { say: '맨 위는 8월입니다.', at: { [nameOf(after[0])]: { x: -0.7, z: 0.4, y: 0.008, face: true } }, hl: [nameOf(after[0])] },
      ],
      steps: [
        { t: '맨 아래 달을 봅니다',
          text: `화투를 정리하는 척 맨 아래 패를 봅니다(${L0.monthOf(cycle[cycle.length - 1])}월). 맨 위는 그다음 달, ${top}월입니다.`,
          frames: [{ say: `맨 위는 ${top}월`, at: { [bottom]: { face: true, x: 0.25 } }, secret: [bottom] }] },
        { t: '몇 장을 넘길지 셉니다',
          text: `${top}월에서 ${target}월까지는 ${k}달 차이입니다. 위에서 ${k}장을 아래로 컷하면 ${target}월이 맨 위로 옵니다. 계산이 12를 넘으면 12를 뺍니다.`,
          tip: '엄지로 모서리를 넘기며 장수를 세는 연습을 해 두면 컷이 자연스럽습니다.',
          frames: [{ say: `${k}장을 아래로`, at: { [bottom]: { face: false, x: 0 }, ...lifted }, secret: Object.keys(lifted) }, { say: '합칩니다', at: restacked }] },
        { t: '맨 위를 뒤집습니다',
          text: '맨 위를 뒤집으면 부른 달입니다. 다음 패는 그다음 달이므로 연달아 맞힐 수도 있습니다.',
          frames: [{ say: `${target}월`, at: { [nameOf(after[0])]: { x: -0.7, z: 0.4, y: 0.008, face: true } }, hl: [nameOf(after[0])] }] },
      ],
      marks: [nameOf(after[0])],
      mistakes: ['관객이 섞으면 순서가 깨집니다.', '장수를 하나 잘못 세면 앞뒤 달이 나옵니다. 그때는 "한 달 앞서 갔네요"라며 다음 패를 뒤집으세요.'],
      patter: '"화투는 달력입니다. 원하는 달을 펼쳐 드리죠."',
    });
  }

  // ════════ 동전 ════════

  coinT({
    id: 'forehead-coin',
    title: '이마에 붙은 동전',
    en: 'Coin on Forehead',
    cats: ['심리'],
    level: 1, mins: 5,
    need: '동전 1개',
    hook: '이마에 붙인 동전을 찡그려서 떨어뜨리려 하지만, 사실 동전은 처음부터 없습니다.',
    effect: '관객의 이마에 동전을 꾹 눌러 붙입니다. 손을 쓰지 않고 얼굴만 찡그려 떨어뜨려 보라고 합니다. 아무리 애써도 떨어지지 않는데, 알고 보니 동전은 이마에 없습니다.',
    principle: '동전을 이마에 몇 초 꾹 누르면 그 감각이 한동안 남습니다. 손을 뗄 때 동전을 함께 가져가면, 관객은 아직 동전이 붙어 있다고 느낍니다. 보는 사람들은 웃음을 참으며 즐깁니다.',
    objs: {
      head: { k: 'note', txt: '관객의 이마', x: 0, z: -0.45, w: 0.7, h: 0.32 },
      coin: { k: 'coin', x: 0.55, z: 0.35, y: 0.3 },
      R: hand('R', 0.55, 0.45, 0.3, { palm: 'down' }),
    },
    show: [
      { say: '이마에 동전을 꾹 눌러 붙입니다.', at: { R: { x: 0, z: -0.3, y: 0.32 }, coin: { x: 0, z: -0.45, y: 0.05 } } },
      { say: '손을 쓰지 말고 찡그려서 떨어뜨려 보세요.', at: { R: { x: 0.55, z: 0.45, y: 0.3, closed: true }, coin: { x: 0.55, z: 0.4, y: 0.28, hide: true } } },
      { say: '안 떨어지네요. 이마를 만져 보세요.', at: {} },
      { say: '동전은 여기 있습니다.', at: { R: { closed: false, palm: 'up' }, coin: { hide: false, y: 0.36 } }, hl: ['coin'] },
    ],
    steps: [
      { t: '꾹 눌러 감각을 남깁니다',
        text: '동전을 이마 가운데에 엄지로 3~4초 꾹 누릅니다. "침으로 붙이는 겁니다" 같은 농담을 곁들이면 좋습니다.',
        frames: [{ say: '3~4초 누릅니다', at: { R: { x: 0, z: -0.3, y: 0.32 }, coin: { x: 0, z: -0.45, y: 0.05 } }, secret: ['coin'] }] },
      { t: '손을 떼며 동전을 가져갑니다',
        text: '엄지를 떼면서 동전을 손가락 사이에 쥐고 함께 가져옵니다. 관객은 동전이 남아 있다고 느낍니다.',
        tip: '다른 사람들에게 쉿 하는 손짓을 해 두면 모두 함께 즐깁니다.',
        frames: [{ say: '동전은 손안에', at: { R: { x: 0.55, z: 0.45, y: 0.3, closed: true }, coin: { x: 0.55, z: 0.4, y: 0.28 } }, secret: ['coin'] }] },
      { t: '찡그리게 하고, 공개합니다',
        text: '관객이 실컷 찡그린 뒤 이마를 만져 보게 하고, 동전을 보여 줍니다. 장난이므로 기분 나빠하지 않을 사람에게만 합니다.',
        frames: [{ say: '처음부터 없었습니다', at: { R: { closed: false, palm: 'up' }, coin: { y: 0.36 } }, hl: ['coin'] }] },
    ],
    marks: ['coin'],
    mistakes: ['너무 짧게 누르면 감각이 남지 않습니다.', '장난을 싫어하는 사람에게는 하지 마세요.'],
    patter: '"동전이 이마를 좋아하네요. 한번 떼어 보시겠어요?"',
  });

  coinT({
    id: 'coin-roll',
    title: '손등 위를 구르는 동전',
    en: 'Coin Roll (Knuckle Roll)',
    cats: ['손기술'],
    level: 3, mins: 180,
    need: '동전 1개 (500원이 쉬움)',
    hook: '동전이 손가락 마디 위를 물결처럼 굴러 넘어갑니다. 다른 동전 마술 사이에 끼우면 실력이 돋보입니다.',
    effect: '손등을 위로 하고 검지 위에 동전을 세웁니다. 손가락을 차례로 들썩이면 동전이 가운데 손가락, 약지, 새끼손가락 위로 구르듯 넘어가고, 엄지가 아래에서 받아 다시 처음으로 돌려 보냅니다.',
    principle: '마술이라기보다 손재주(플러리시)입니다. 동전 가장자리를 다음 손가락으로 들어 올리면서 앞 손가락을 내리면 동전이 뒤집히며 넘어갑니다. 새끼손가락까지 가면 엄지가 손 아래로 동전을 받아 검지로 돌려 놓습니다.',
    objs: {
      H: hand('R', 0, 0.1, 0.3, { palm: 'down' }),
      coin: { k: 'coin', x: -0.11, z: -0.12, y: 0.38, gold: true, r: 0 },
    },
    show: [
      { say: '검지 위에 동전을 올립니다.', at: {} },
      { say: '가운데 손가락으로,', at: { coin: { x: -0.04, r: 180 } }, ms: 600 },
      { say: '약지로,', at: { coin: { x: 0.035, r: 0 } }, ms: 600 },
      { say: '새끼손가락으로,', at: { coin: { x: 0.1, r: 180 } }, ms: 600 },
      { say: '엄지가 받아 처음으로.', at: { coin: { x: -0.11, y: 0.24, r: 0 } }, ms: 700 },
      { say: '다시 검지 위로.', at: { coin: { y: 0.38 } }, hl: ['coin'] },
    ],
    steps: [
      { t: '검지와 가운데 손가락 사이에 세웁니다',
        text: '손등을 위로 하고 동전을 검지 위에 올려, 가장자리가 가운데 손가락 쪽으로 살짝 걸치게 합니다.',
        frames: [{ say: '시작 자세', at: {} }] },
      { t: '다음 손가락으로 들어 넘깁니다',
        text: '가운데 손가락을 들어 동전 가장자리를 받치고 검지를 내리면 동전이 뒤집히며 가운데 손가락 위로 넘어갑니다. 약지, 새끼손가락으로 같은 동작을 합니다.',
        tip: '하루 10분씩 몇 주가 걸리는 기술입니다. 처음에는 테이블 위에서, 손을 낮게 두고 연습하세요.',
        frames: [{ say: '가운데 손가락', at: { coin: { x: -0.04, r: 180 } }, ms: 700 }, { say: '약지', at: { coin: { x: 0.035, r: 0 } }, ms: 700 }, { say: '새끼손가락', at: { coin: { x: 0.1, r: 180 } }, ms: 700 }] },
      { t: '엄지로 받아 돌려 보냅니다',
        text: '새끼손가락에서 동전을 손바닥 쪽으로 떨어뜨리듯 넘기면 엄지가 손 아래에서 받아 검지 쪽으로 옮겨 다시 올립니다.',
        frames: [{ say: '엄지로 돌려 보냅니다', at: { coin: { x: -0.11, y: 0.24, r: 0 } } }, { say: '다시 처음으로', at: { coin: { y: 0.38 } }, hl: ['coin'] }] },
    ],
    marks: [],
    mistakes: ['손가락을 너무 높이 들면 동전이 떨어집니다.', '동전이 작을수록 어렵습니다. 큰 동전으로 시작하세요.'],
    patter: '"동전도 운동을 해야 반짝입니다."',
  });

  coinT({
    id: 'coin-change',
    title: '100원이 500원으로',
    en: 'Coin Change',
    cats: ['손기술'],
    level: 2, mins: 60,
    need: '100원, 500원 동전 하나씩',
    hook: '손끝의 100원을 문지르면 500원으로 바뀝니다.',
    effect: '오른손 손끝에 100원을 들어 보여 주고 왼손 손바닥에 대고 문지릅니다. 손을 떼면 500원이 되어 있습니다.',
    principle: '500원은 처음부터 오른손 손바닥에 숨겨 두었습니다(손바닥에 숨기기). 문지르는 동작 중에 손가락을 오므려 100원을 손가락 안쪽으로 감추고, 손바닥의 500원을 놓아 왼손에 떨어뜨립니다.',
    objs: {
      L: hand('L', -0.2, 0.15, 0.25),
      R: hand('R', 0.45, 0.0, 0.42, { palm: 'down' }),
      a: { k: 'coin', x: 0.45, z: -0.32, y: 0.45 },
      b: { k: 'coin', x: 0.45, z: 0.0, y: 0.38, gold: true, hide: true },
    },
    show: [
      { say: '100원 동전입니다.', at: {} },
      { say: '왼손에 대고 문지릅니다.', at: { R: { x: -0.18, z: 0.05 }, a: { x: -0.18, z: -0.05, y: 0.33 } } },
      { say: '바뀌었습니다. 500원입니다.', at: { R: { x: 0.45, z: 0.0, closed: true }, a: { x: 0.45, z: -0.02, y: 0.38, hide: true }, b: { hide: false, x: -0.2, z: 0.1, y: 0.3 } }, hl: ['b'] },
    ],
    steps: [
      { t: '500원을 손바닥에 숨깁니다',
        text: '오른손 손바닥 가운데에 500원을 끼워 잡고(손바닥에 숨기기), 100원은 엄지와 검지로 들어 보여 줍니다.',
        frames: [{ say: '손바닥에 500원', at: { b: on() }, secret: ['b'] }] },
      { t: '문지르며 바꿉니다',
        text: '100원을 왼손 손바닥에 대고 문지르다가, 손가락을 오므려 100원을 손가락 안쪽으로 감추면서 손바닥의 500원을 놓아 왼손에 떨어뜨립니다.',
        tip: '문지르는 원을 두세 번 그린 뒤에 바꾸세요. 첫 원에서 바꾸면 손이 굳어 보입니다.',
        frames: [{ say: '100원은 손가락 안으로, 500원은 왼손으로', at: { R: { x: -0.18, z: 0.05 }, a: { x: -0.18, z: -0.05, y: 0.33 }, b: { x: -0.18, z: 0.05, y: 0.37 } }, secret: ['a', 'b'] }] },
      { t: '오른손을 떼어 보여 줍니다',
        text: '오른손을 자연스럽게 떼면 왼손에 500원이 있습니다. 오른손의 100원은 주머니에 넣으며 치웁니다.',
        frames: [{ say: '500원', at: { R: { x: 0.45, z: 0.0, closed: true }, a: { x: 0.45, z: -0.02, y: 0.38 }, b: { x: -0.2, z: 0.1, y: 0.3 } }, hl: ['b'], secret: ['a'] }] },
    ],
    marks: ['b'],
    mistakes: ['손바닥에 숨기기를 먼저 익혀야 합니다.', '바꾼 뒤 오른손을 바로 주머니에 넣으면 수상합니다. 조금 기다렸다 넣으세요.'],
    patter: '"동전도 문지르면 키가 큽니다."',
  });

  // ════════ 숫자·마음 ════════

  {
    const days = [5, 12, 19, 26];
    const S = days.reduce((a, b) => a + b, 0);
    mindT({
      id: 'calendar-column',
      title: '달력 세로 네 칸',
      en: 'Calendar Column',
      cats: ['수학 원리'],
      level: 1, mins: 5,
      need: '달력',
      hook: '관객이 달력에서 세로로 이어진 네 날짜의 합만 말하면 네 날짜를 모두 맞힙니다.',
      effect: '관객이 달력에서 위아래로 이어진 네 날짜(예: 5, 12, 19, 26일)를 골라 합만 알려 줍니다. 마술사는 네 날짜를 바로 말합니다.',
      principle: '세로로 한 칸 내려갈 때마다 7이 늘어납니다. 네 날짜의 합은 첫 날짜 × 4 + 42입니다. 합에서 42를 빼고 4로 나누면 첫 날짜가 나오고, 7씩 더하면 나머지 날짜입니다.',
      ...noteTrick({
        startSay: '달력에서 세로로 이어진 네 날짜를 골라 합만 알려 주세요',
        lines: [
          [`합: ${S}`, `합은 ${S}입니다`],
          [`(${S} − 42) ÷ 4 = ${L0.calendarColumn(S)}`, '마술사는 42를 빼고 4로 나눕니다'],
          [days.join(', '), '7씩 더해 네 날짜를 말합니다'],
        ],
        final: `${days.join(', ')}일입니다`,
      }),
      steps: [
        { t: '42를 빼고 4로 나눕니다',
          text: `합 ${S}에서 42를 빼면 ${S - 42}, 4로 나누면 ${L0.calendarColumn(S)}. 첫 날짜입니다.`,
          frames: [{ say: `첫 날짜 ${L0.calendarColumn(S)}`, at: { n0: on(), n1: on() }, secret: ['n1'] }] },
        { t: '7씩 더합니다',
          text: '첫 날짜에 7, 14, 21을 더하면 나머지 세 날짜입니다.',
          frames: [{ say: '7씩 더합니다', at: { n2: on() } }] },
        { t: '하나씩 말합니다',
          text: '"5일, 12일, 19일, 26일"을 한 번에 말하지 말고 관객의 표정을 보며 하나씩 말합니다.',
          frames: [{ say: '맞습니다', at: {}, hl: ['n2'] }] },
      ],
      mistakes: ['세 날짜나 가로 날짜로 하면 공식이 다릅니다. 세로 네 칸으로 정하게 하세요.'],
      patter: '"달력은 일주일마다 같은 자리로 돌아옵니다. 그 발자국을 따라가면 됩니다."',
    });
  }

  mindT({
    id: 'nine-prediction',
    title: '언제나 9',
    en: 'Digit Sum Nine',
    cats: ['셀프워킹', '수학 원리'],
    level: 1, mins: 5,
    need: '종이, 펜',
    hook: '관객이 고른 두 자리 수를 뒤집어 빼고 숫자를 더하면 언제나 예언한 9가 나옵니다.',
    effect: '관객이 두 자리 수를 정하고(두 숫자가 달라야 함), 뒤집은 수와의 차를 구합니다. 그 차의 숫자를 더하면 예언한 9입니다.',
    principle: '두 자리 수 ab와 ba의 차는 9 × (a − b)로 언제나 9의 배수(9, 18, 27 … 81)입니다. 이 수들은 모두 숫자의 합이 9입니다. "1089 예언"의 두 자리판입니다.',
    ...noteTrick({
      startSay: '두 숫자가 다른 두 자리 수를 고르세요. 예: 72',
      env: '9',
      lines: [
        ['72 − 27 = 45', '뒤집은 수와 비교해 큰 수에서 작은 수를 뺍니다'],
        ['4 + 5 = 9', '차의 두 숫자를 더합니다'],
      ],
      final: '예언과 같은 9입니다',
    }),
    steps: [
      { t: '9를 예언합니다',
        text: '종이에 9를 적어 둡니다. "9월에 태어난 분이 이 중에 있나요?"처럼 9와 이어지는 이야기를 만들어도 좋습니다.',
        frames: [{ say: '예언 9', at: {}, secret: ['env'] }] },
      { t: '뒤집어 빼고 숫자를 더하게 합니다',
        text: '두 자리 수를 뒤집어 큰 수에서 작은 수를 빼고, 그 차의 숫자를 더하게 합니다. 차가 한 자리(9)면 그대로 9입니다.',
        frames: [{ say: '45 → 9', at: { n0: on(), n1: on() } }] },
      { t: '예언을 엽니다',
        text: '예언을 펼칩니다.',
        frames: [{ say: '9', at: { env: { hide: true }, pred: on() }, hl: ['pred'] }] },
    ],
    mistakes: ['두 숫자가 같으면(예: 44) 0이 됩니다.'],
    patter: '"9는 숫자 중에 가장 고집이 셉니다. 어떻게 해도 돌아옵니다."',
  });

  {
    const N = 6889;
    mindT({
      id: 'square-root',
      title: '제곱근 바로 맞히기',
      en: 'Instant Square Root',
      cats: ['수학 원리'],
      level: 2, mins: 20,
      need: '계산기 (관객용)',
      hook: '관객이 두 자리 수를 제곱한 네 자리 수만 듣고 원래 수를 바로 말합니다.',
      effect: '관객이 두 자리 수를 골라 계산기로 제곱합니다(83 × 83 = 6889). 결과를 불러 주면 마술사가 원래 수 83을 맞힙니다.',
      principle: '앞자리는 결과의 앞 두 자리(68)를 1, 4, 9, 16, 25, 36, 49, 64, 81과 비교해 넘지 않는 가장 큰 제곱수의 근(8)입니다. 끝자리는 결과의 끝자리로 두 후보가 정해지고(9 → 3 또는 7), 앞자리5의 제곱(85² = 7225)보다 작으면 작은 쪽(3), 크면 큰 쪽(7)입니다.',
      ...noteTrick({
        startSay: '두 자리 수를 골라 제곱하고 결과만 불러 주세요',
        lines: [
          [`${N}`, '결과는 6889'],
          ['68 → 64 ≤ 68 < 81 → 앞자리 8', '앞 두 자리로 앞자리를 정합니다'],
          ['끝자리 9 → 3 또는 7', '끝자리 후보 둘'],
          ['85² = 7225보다 작음 → 3', '앞자리5의 제곱과 비교'],
          ['답: 83', '83입니다'],
        ],
        final: `원래 수는 ${L0.squareRoot(N)}입니다`,
      }),
      steps: [
        { t: '끝자리 짝을 외웁니다',
          text: '제곱의 끝자리 → 원래 끝자리 후보: 1 → 1·9, 4 → 2·8, 9 → 3·7, 6 → 4·6, 5 → 5, 0 → 0.',
          frames: [{ say: '끝자리 후보', at: { n0: on(), n2: on() }, secret: ['n2'] }] },
        { t: '앞자리를 정합니다',
          text: '뒤 두 자리를 지운 수(68)를 제곱수 표와 비교해 앞자리를 정합니다.',
          frames: [{ say: '앞자리 8', at: { n1: on() }, secret: ['n1'] }] },
        { t: '앞자리5의 제곱과 비교합니다',
          text: '앞자리 뒤에 5를 붙인 수의 제곱(85² = 7225, "5로 끝나는 수의 제곱" 방법)과 비교해 작으면 작은 후보, 크면 큰 후보를 고릅니다.',
          tip: '5로 끝나는 수의 제곱 마술을 먼저 익히면 이 비교가 금방입니다.',
          frames: [{ say: '83', at: { n3: on(), n4: on() }, hl: ['n4'] }] },
      ],
      mistakes: ['결과가 완전제곱수가 아니면 성립하지 않습니다. 관객이 두 자리 수를 제곱했는지 확인하세요.'],
      patter: '"숫자를 반으로 접으면 원래 모습이 보입니다."',
    });
  }

  // ════════ 생활 도구 ════════

  objT({
    id: 'cloth-color-change',
    title: '색이 바뀌는 손수건',
    en: 'Color-Changing Silk',
    cats: ['손기술'],
    level: 2, mins: 30,
    need: '색이 다른 얇은 손수건 2장',
    hook: '파란 손수건을 주먹 속에 밀어 넣으면 반대쪽에서 빨간 손수건이 나옵니다.',
    effect: '파란 손수건을 왼손 주먹 위쪽에서 조금씩 밀어 넣습니다. 그러자 주먹 아래쪽에서 빨간 손수건이 나오고, 손을 펴면 파란 손수건은 사라져 있습니다.',
    principle: '빨간 손수건은 처음부터 작게 뭉쳐 왼손 주먹 안에 숨겨 두었습니다. 파란 손수건을 위에서 밀어 넣는 동안 빨간 것을 아래로 빼내고, 다 빼낸 뒤에는 뭉쳐진 파란 손수건을 오른손이 몰래 가져갑니다.',
    objs: {
      L: hand('L', 0, 0.1, 0.32, { palm: 'front', closed: true }),
      blue: { k: 'cloth', x: 0, z: -0.25, y: 0.55, w: 0.4, color: '#2f6fa8' },
      red: { k: 'cloth', x: 0, z: 0.3, y: 0.12, w: 0.06, color: '#c8263a', hide: true },
      R: hand('R', 0.5, -0.2, 0.55, { palm: 'down' }),
    },
    show: [
      { say: '파란 손수건을 주먹 속에 밀어 넣습니다.', at: { blue: { w: 0.4, s: 0.5, y: 0.45, z: -0.1 }, R: { x: 0.05, z: -0.2 } } },
      { say: '아래로 빨간색이 나옵니다.', at: { red: { hide: false, s: 6, z: 0.4 }, blue: { s: 0.2, z: 0.05, y: 0.35 } } },
      { say: '파란 손수건은 사라졌습니다.', at: { blue: { hide: true }, R: { x: 0.5, z: -0.2, closed: true } }, hl: ['red'] },
    ],
    steps: [
      { t: '빨간 손수건을 주먹 안에 숨깁니다',
        text: '빨간 손수건을 작게 뭉쳐 왼손 주먹 안 아래쪽에 쥐어 둡니다.',
        frames: [{ say: '주먹 안의 빨간 손수건', at: { red: on() }, secret: ['red'] }] },
      { t: '파랑을 넣으며 빨강을 뺍니다',
        text: '오른손 검지로 파란 손수건을 주먹 위쪽에서 밀어 넣는 동안, 왼손 새끼손가락 쪽으로 빨간 손수건이 조금씩 빠져나오게 합니다.',
        tip: '파란 손수건을 밀어 넣는 속도와 빨간 것이 나오는 속도를 맞추면 하나가 다른 색으로 변하는 것처럼 보입니다.',
        frames: [{ say: '넣는 만큼 나옵니다', at: { blue: { s: 0.5, y: 0.45, z: -0.1 }, R: { x: 0.05, z: -0.2 }, red: { s: 6, z: 0.4 } }, secret: ['blue'] }] },
      { t: '뭉친 파랑을 오른손이 가져갑니다',
        text: '빨간 손수건을 다 빼내면 주먹 안에 뭉친 파란 손수건이 남습니다. 오른손이 빨간 손수건을 뽑아 들며 파란 것을 손안에 함께 가져갑니다.',
        frames: [{ say: '파랑은 오른손 안에', at: { blue: { s: 0.2, z: 0.05, y: 0.35 } }, secret: ['blue'] }, { say: '빨간 손수건', at: { blue: { hide: true }, R: { x: 0.5, z: -0.2, closed: true } }, hl: ['red'] }] },
    ],
    marks: ['blue'],
    mistakes: ['두꺼운 손수건은 주먹 안에 숨겨지지 않습니다. 얇은 실크 같은 천을 쓰세요.'],
    patter: '"손수건도 기분이 바뀌면 색이 바뀝니다."',
  });

  objT({
    id: 'one-hand-knot',
    title: '한 손으로 묶는 매듭',
    en: 'One-Handed Knot',
    cats: ['손기술'],
    level: 2, mins: 30,
    need: '끈이나 손수건 1개',
    hook: '끈을 손에 걸고 한 번 털면 순식간에 매듭이 지어집니다.',
    effect: '끈을 오른손에 걸쳐 늘어뜨립니다. 손을 아래로 툭 털면 끈 끝에 매듭이 생겨 있습니다. 다른 손은 전혀 쓰지 않습니다.',
    principle: '"저절로 묶이는 손수건"과 달리 진짜 매듭입니다. 끈을 손바닥에 걸쳐 두 끝이 손등 쪽과 손가락 쪽으로 늘어지게 하고, 털 때 검지와 가운데 손가락으로 손등 쪽 끝을 집으면서 손을 빼면 고리 안으로 끝이 통과해 매듭이 됩니다.',
    objs: {
      R: hand('R', 0, 0.0, 0.6, { palm: 'front' }),
      rope: { k: 'rope', x: 0, z: 0.0, y: 0.35, len: 0.6, r: 90 },
      knot: { k: 'ball', x: 0, z: 0.0, y: 0.15, s: 0.75, color: '#d9c49a', hide: true },
    },
    show: [
      { say: '끈을 손에 걸칩니다.', at: {} },
      { say: '툭 털면…', at: { R: { y: 0.5, closed: true } }, ms: 700 },
      { say: '매듭이 생겼습니다.', at: { R: { y: 0.6 }, knot: on() }, hl: ['knot'] },
    ],
    steps: [
      { t: '끈을 거는 법',
        text: '끈을 오른손 손바닥에 걸쳐, 한쪽 끝은 엄지와 검지 사이로 손등 쪽에, 다른 끝은 새끼손가락 쪽 손바닥 아래로 늘어뜨립니다. 손등 쪽 끝이 조금 더 짧게 합니다.',
        frames: [{ say: '두 끝의 위치', at: {}, secret: ['rope'] }] },
      { t: '털며 끝을 집습니다',
        text: '손을 아래로 털면서 손을 앞으로 기울여, 검지와 가운데 손가락으로 손등 쪽 끝을 집습니다. 손을 고리에서 빼내면 집은 끝이 고리를 통과합니다.',
        tip: '처음 몇십 번은 실패합니다. 천천히 손 모양만 익힌 뒤 속도를 올리세요.',
        frames: [{ say: '끝을 집으며 손을 뺍니다', at: { R: { y: 0.5, closed: true } }, ms: 900 }] },
      { t: '매듭을 보여 줍니다',
        text: '끈을 당겨 매듭을 조이고 보여 줍니다. 진짜 매듭이므로 관객이 만져 봐도 됩니다.',
        frames: [{ say: '진짜 매듭', at: { R: { y: 0.6 }, knot: on() }, hl: ['knot'] }] },
    ],
    marks: ['knot'],
    mistakes: ['뻣뻣한 끈은 고리가 잘 생기지 않습니다. 부드러운 끈을 쓰세요.'],
    patter: '"끈도 제 손이 익숙해서 알아서 묶입니다."',
  });
})();
