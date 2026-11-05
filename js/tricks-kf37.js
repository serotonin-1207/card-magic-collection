// 키프레임으로 적은 마술 37차분: 새 원리 위주.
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

  // ════════ 27장 마술(제르곤): 원하는 자리로 보내기 ════════
  function gergonne({ id, title, en, hw, ids, n, unit, rounds }) {
    const plan = L0.gergonnePlan(n);
    const PL = ['맨 위', '가운데', '맨 아래'];
    const px = [-0.75, 0, 0.75];
    const objs = {};
    ids.forEach((cid, i) => { objs[`c${i}`] = { k: 'card', id: cid, x: px[i % 3], z: -0.1, y: 0.008 + Math.floor(i / 3) * 0.004, face: false }; });
    // 고른 장(c4)이 든 더미를 k로 두고 나머지를 채워 그린다
    const others = ids.map((_, i) => i).filter((i) => i !== 4);
    const deal = (k) => {
      const at = {};
      let o = 0;
      for (let j = 0; j < 3; j++) for (let s = 0; s < 3; s++) {
        const name = j === k && s === 2 ? 'c4' : `c${others[o++]}`;
        at[name] = { x: px[j], z: -0.1, y: 0.008 + s * 0.004, face: false };
      }
      return at;
    };
    const gather = () => Object.fromEntries(ids.map((_, i) => [`c${i}`, { x: 0, z: 0.45, y: 0.008 + i * 0.002, face: false }]));
    objs.num = note(`관객이 고른 수: ${n}`, -0.8, -0.65, { w: 0.6, h: 0.2, big: true });
    objs.rule = note(`${n} − 1 = ${n - 1} → ${plan.map((p) => PL[p]).join(', ')}`, 0.45, -0.65, { w: 1.05, h: 0.2 });
    objs.hit = note(`${n}번째!`, 0.85, 0.6, { w: 0.4, h: 0.2, big: true });
    const roundFrames = rounds.map((k, r) => [
      { say: `${r + 1}번째: 관객 ${unit}는 이 더미`, at: deal(k), hl: ['c4'], label: [[px[k], 0.2, '관객 더미']] },
      { say: `이 더미를 ${PL[plan[r]]}에 넣어 모읍니다`, at: gather(), label: [[0, 0.75, PL[plan[r]]]] },
    ]);
    const t = {
      id, title, en,
      cats: ['수학 원리', '셀프워킹'],
      level: 2, mins: 15,
      need: `${unit} 27장`,
      hook: `관객이 1부터 27 사이의 수를 아무거나 말합니다. 관객이 고른 ${unit}를 세 번 나눠 놓았을 뿐인데, 세어 보면 정확히 그 수 번째에서 관객의 ${unit}가 나옵니다.`,
      effect: `관객이 27장 가운데 한 장을 기억하고 수 하나(예: ${n})를 말합니다. 마술사는 ${unit}를 엎은 채 세 더미로 번갈아 나눠 놓고, 관객은 자기 ${unit}가 든 더미만 알려 줍니다. 이것을 세 번 반복한 뒤 위에서부터 세면 ${n}번째에 관객의 ${unit}가 있습니다.`,
      principle: `"3진법"입니다. 세 더미로 나눠 놓고 모을 때마다 관객 ${unit}의 자리가 3진법의 한 자리씩 정해집니다. 말한 수에서 1을 빼고(${n - 1}) 9a + 3b + c 꼴로 씁니다(a, b, c는 0, 1, 2). 고른 더미를 첫 판에는 c 자리, 둘째 판에는 (2 − b) 자리, 셋째 판에는 a 자리에 넣어 모읍니다. 0은 맨 위, 1은 가운데, 2는 맨 아래입니다. 둘째 판만 거꾸로인 것은 엎어서 나눠 놓을 때 더미 순서가 뒤집히기 때문입니다. ${n}이면 ${plan.map((p) => PL[p]).join(', ')}입니다.`,
      objs,
      show: [
        { say: `${unit} 한 장을 기억하고, 1부터 27 사이 수를 말해 주세요.`, at: { num: on() } },
        { say: '세 번 나눠 놓고 더미만 알려 주세요.', at: deal(rounds[0]), hl: ['c4'] },
        { say: `${n}번째까지 세면…`, at: gather() },
        { say: `${n}번째가 당신의 ${unit}!`, at: { c4: { x: 0.85, z: 0.3, y: 0.03, face: true }, hit: on() }, hl: ['c4', 'hit'] },
      ],
      steps: [
        { t: '수를 3진법으로 바꿉니다',
          text: `말한 수에서 1을 뺀 ${n - 1}을 9a + 3b + c로 나눕니다. 넣을 자리는 첫 판 c, 둘째 판 2 − b, 셋째 판 a입니다(0 위, 1 가운데, 2 아래).`,
          tip: '외우기 어려우면 1~27까지 표를 작은 쪽지에 적어 손바닥에 숨겨 두세요.',
          frames: [{ say: '자리 계산', at: { num: on(), rule: on() }, secret: ['rule'] }] },
        { t: '세 번 나눠 놓고 모읍니다',
          text: `${unit}를 엎은 채 왼쪽부터 한 장씩 세 더미에 번갈아 놓습니다(더미마다 9장). 관객이 자기 더미를 알려 주면 그 더미를 정한 자리에 넣어 모읍니다. 세 번 반복합니다.`,
          frames: roundFrames.flat() },
        { t: '세어서 보여 줍니다',
          text: `위에서부터 한 장씩 세어 ${n}번째 장을 뒤집습니다.`,
          frames: [{ say: `${n}번째`, at: { c4: { x: 0.85, z: 0.3, y: 0.03, face: true }, hit: on() }, hl: ['c4', 'hit'] }] },
      ],
      marks: ['c4'],
      mistakes: ['나눠 놓을 때 꼭 엎은 채, 왼쪽부터 한 장씩 차례로 놓으세요. 순서가 바뀌면 둘째 판 규칙이 달라집니다.', '모을 때 다른 두 더미의 순서는 상관없지만, 고른 더미의 자리는 정확해야 합니다.'],
      patter: `"당신이 말한 수가 곧 당신 ${unit}의 주소입니다."`,
    };
    return hw ? hwT(t) : cardT(t);
  }
  gergonne({ id: 'gergonne-27', title: '말한 수 번째에서 나오는 카드 (27장 마술)', en: 'Gergonne 27 Card Trick', ids: ['2C', '9H', 'KS', '4D', '7C', 'QH', '3S', 'JD', '6H'], n: 10, unit: '카드', rounds: [1, 0, 2] });
  gergonne({ id: 'hw-gergonne-27', title: '말한 수 번째에서 나오는 화투 (27장 마술)', en: 'Hwatu Gergonne 27', hw: true, ids: ['H1P', 'H4T', 'H9Q', 'H2Y', 'H7Y', 'H10P', 'H5Q', 'H11P', 'H6T'], n: 20, unit: '패', rounds: [2, 1, 0] });

  // ════════ 드리블 포스: 위 묶음의 바닥 ════════
  function dribbleForce({ id, title, en, hw, force, upper, lower, unit }) {
    const objs = {};
    lower.forEach((cid, i) => { objs[`l${i}`] = { k: 'card', id: cid, x: 0.15, z: -0.1, y: 0.32 + i * 0.004, face: false }; });
    objs.f = { k: 'card', id: force, x: 0.15, z: -0.1, y: 0.31, face: false };
    upper.forEach((cid, i) => { objs[`u${i}`] = { k: 'card', id: cid, x: 0.15, z: -0.1, y: 0.34 + i * 0.004, face: false }; });
    objs.R = hand('R', 0.35, -0.5, 0.45, { palm: 'down', s: 0.8 });
    objs.L = hand('L', -0.55, 0.35, 0.0, { palm: 'up', s: 0.85 });
    objs.pred = note(`예언: ${nameKo(force)}`, -0.85, -0.6, { w: 0.6, h: 0.22, big: true });
    objs.bot = note(`처음부터 맨 아래 = ${nameKo(force)}`, 0.8, 0.6, { w: 0.85, h: 0.2 });
    // 아래(덱 아래쪽)부터 왼손으로 떨어지는 장면: 실제로는 위에서 떨어지지만, 들고 있는 묶음의 바닥은 그대로다
    const drop = (from, to) => Object.fromEntries(upper.slice(from, to).map((_, i) => [`u${upper.length - 1 - (from + i)}`, { x: -0.55, z: 0.35, y: 0.02 + (from + i) * 0.004 }]));
    const lift = { f: { x: 0.55, y: 0.45, z: 0.15, face: true } };
    lower.forEach((_, i) => { lift[`l${i}`] = { y: 0.46 + i * 0.004, z: 0.0 }; });
    const t = {
      id, title, en,
      cats: ['손기술'],
      level: 1, mins: 10,
      need: `${unit} 한 벌, 예언 쪽지`,
      hook: `${unit}를 손에서 주르륵 떨어뜨리다가 관객이 "멈춰!"라고 한 곳의 ${unit}를 보여 줍니다. 미리 적어 둔 예언과 똑같습니다.`,
      effect: `예언을 접어 둡니다. 마술사가 덱을 오른손에 들고 위에서부터 ${unit}를 왼손으로 주르륵 떨어뜨립니다. 관객이 "멈춰"라고 하면 멈추고, 오른손에 남은 묶음의 바닥 ${unit}를 관객에게 보여 줍니다. 예언을 펼치면 같은 ${unit}입니다.`,
      principle: `"드리블 포스"입니다. 예언한 ${unit}(${nameKo(force)})는 처음부터 덱 맨 아래에 있습니다. ${unit}는 위에서부터 떨어지므로 어디서 멈추든 오른손 묶음의 바닥은 늘 그 ${unit}입니다. 관객은 "멈춘 자리의 ${unit}"를 본다고 생각하지만, 실제로는 계속 그대로였던 맨 아래 ${unit}를 봅니다. 묶음을 세워 바닥을 관객 쪽으로 보여 주는 동작이 자연스러우면 들키지 않습니다.`,
      objs,
      show: [
        { say: '떨어뜨리는 동안 아무 때나 "멈춰" 하세요.', at: drop(0, 2) },
        { say: '"멈춰!"', at: drop(2, 3) },
        { say: `멈춘 곳의 ${unit}는 이것!`, at: lift, hl: ['f'] },
        { say: '예언과 같습니다!', at: { pred: on() }, hl: ['f', 'pred'] },
      ],
      steps: [
        { t: '예언 장을 맨 아래에',
          text: `예언한 ${unit}를 덱 맨 아래에 둡니다. 덱을 오른손으로 위에서 덮어 쥡니다(엄지는 뒤, 나머지 손가락은 앞).`,
          frames: [{ say: '맨 아래', at: { bot: on() }, secret: ['f', 'bot'] }] },
        { t: '위에서부터 떨어뜨립니다',
          text: `오른손 손가락 힘을 살짝 풀어 위쪽 ${unit}를 왼손으로 주르륵 떨어뜨립니다. 관객이 "멈춰"라고 하면 바로 멈춥니다.`,
          tip: '떨어뜨리는 속도를 일정하게 하세요. 맨 아래 몇 장은 떨어지지 않게 손가락으로 붙잡고 있어야 합니다.',
          frames: [{ say: '주르륵', at: { bot: { hide: true }, ...drop(0, 3) } }] },
        { t: '바닥을 보여 줍니다',
          text: `오른손 묶음을 세워 바닥 ${unit}를 관객에게 보여 줍니다. 마술사는 보지 않는 척 고개를 돌리면 더 그럴듯합니다.`,
          frames: [{ say: '바닥 장', at: { ...lift, pred: on() }, hl: ['f', 'pred'] }] },
      ],
      marks: ['f'],
      mistakes: ['맨 아래 장까지 떨어뜨리면 안 됩니다. 마지막 몇 장은 꼭 쥐고 있으세요.', '묶음을 세울 때 앞면이 마술사 쪽을 향하면 관객이 못 봅니다. 관객 쪽으로 세우세요.'],
      patter: '"멈춘 건 당신, 고른 것도 당신입니다."',
    };
    return hw ? hwT(t) : cardT(t);
  }
  dribbleForce({ id: 'dribble-force', title: '멈춘 곳의 카드가 예언과 같다 (드리블 포스)', en: 'Dribble Force', force: '5C', upper: ['2H', 'KD', '8S'], lower: ['JC', '4D'], unit: '카드' });
  dribbleForce({ id: 'hw-dribble-force', title: '멈춘 곳의 화투가 예언과 같다 (드리블 포스)', en: 'Hwatu Dribble Force', hw: true, force: 'H8G', upper: ['H3P', 'H5T', 'H10Q'], lower: ['H1Q', 'H6T'], unit: '패' });

  // ════════ 동전 ════════

  {
    const n = 10;
    const jo = L0.josephusOrder(n);
    const last = jo.last;
    const pos = (i) => { const a = -Math.PI / 2 + (i - 1) * (2 * Math.PI / n); return { x: Math.cos(a) * 0.62, z: Math.sin(a) * 0.48 }; };
    const objs = {};
    for (let i = 1; i <= n; i++) objs[`c${i}`] = { k: 'coin', ...pos(i), y: 0.012, s: 0.9, ...(i === last ? { gold: true } : {}) };
    objs.rule = note(`10 = 8 + 2 → 2 × 2 + 1 = ${last}번 자리`, 0, 0.0, { w: 0.85, h: 0.22 });
    objs.win = note(`마지막 하나 = ${last}번(금색)`, 0.95, 0.72, { w: 0.65, h: 0.2 });
    const nums = Array.from({ length: n }, (_, k) => { const p = pos(k + 1); return [p.x * 1.32, p.z * 1.32, String(k + 1)]; });
    const off = (list) => Object.fromEntries(list.map((i) => [`c${i}`, { hide: true }]));
    const lap1 = jo.out.slice(0, 5);
    const lap2 = jo.out.slice(5, 7);
    const lap3 = jo.out.slice(7);
    coinT({
      id: 'josephus-coins',
      title: '하나 건너 하나씩 빼도 끝까지 남는 금화 (요세푸스)',
      en: 'Josephus Coin Circle',
      cats: ['수학 원리', '셀프워킹'],
      level: 2, mins: 10,
      need: '동전 10~30개(그중 한 개는 표시된 동전)',
      hook: '관객이 정한 개수만큼 동전을 원으로 놓고, 하나 건너 하나씩 계속 빼 나갑니다. 마지막에 남는 동전은 마술사가 처음에 몰래 놓아 둔 금화입니다.',
      effect: `관객이 동전 개수(여기서는 ${n}개)를 정합니다. 마술사가 동전을 원으로 놓고, 1번부터 시작해 하나 건너 하나씩(2번, 4번, …) 원을 돌며 계속 뺍니다. 동전이 한 개만 남을 때까지 하면, 남은 것은 마술사가 미리 ${last}번 자리에 놓은 금화입니다.`,
      principle: `"요세푸스 문제"입니다. 개수 n에서 그보다 크지 않은 가장 큰 2의 거듭제곱(1, 2, 4, 8, 16, 32 …)을 뺀 나머지를 r이라 하면, 끝까지 남는 자리는 2r + 1번입니다. ${n}개면 ${n} = 8 + 2이므로 2 × 2 + 1 = ${last}번입니다. 개수가 2의 거듭제곱이면 늘 1번이 남습니다. 옛 역사가 요세푸스가 이 계산으로 살아남았다는 이야기에서 이름이 붙었습니다.`,
      objs,
      show: [
        { say: `${n}개를 원으로 놓았습니다. 하나 건너 하나씩 빼 갑니다.`, at: {}, label: nums },
        { say: '한 바퀴…', at: off(lap1), label: nums },
        { say: '두 바퀴…', at: off(lap2), label: nums },
        { say: '남은 하나는… 금화!', at: { ...off(lap3), win: on() }, hl: [`c${last}`], label: nums },
      ],
      steps: [
        { t: '남을 자리를 계산합니다',
          text: `관객이 개수를 정하면 그보다 작거나 같은 가장 큰 2의 거듭제곱을 뺍니다. 나머지의 두 배에 1을 더한 자리(${n}개면 ${last}번)에 금화를 놓습니다.`,
          tip: '동전을 놓을 때 1번부터 차례로 놓으며 세면, 금화를 그 자리에 놓는 것이 자연스럽습니다.',
          frames: [{ say: '자리 계산', at: { rule: on() }, secret: ['rule', `c${last}`], label: nums }] },
        { t: '하나 건너 하나씩 뺍니다',
          text: '1번은 두고 2번을 빼고, 3번은 두고 4번을 빼는 식으로 원을 계속 돕니다. 한 바퀴를 넘어가도 이어서 셉니다.',
          frames: [
            { say: '첫 바퀴', at: { rule: { hide: true }, ...off(lap1) }, label: nums },
            { say: '둘째 바퀴', at: off(lap2), label: nums },
          ] },
        { t: '금화만 남습니다',
          text: '마지막 하나가 남을 때까지 계속하면 금화가 남습니다.',
          frames: [{ say: '금화', at: { ...off(lap3), win: on() }, hl: [`c${last}`], label: nums }] },
      ],
      marks: [`c${last}`],
      mistakes: ['첫 동전을 빼는지 남기는지를 처음에 정확히 정하세요. 바뀌면 남는 자리도 바뀝니다.', '원을 돌다 빠진 자리는 건너뛰고 셉니다. 빈자리를 세면 틀립니다.'],
      patter: '"운이 아니라 자리가 살아남습니다."',
    });
  }

  {
    const n = 16;
    const sq = L0.lockers(n);
    const pos = (j) => ({ x: -0.92 + ((j - 1) % 4) * 0.43, z: -0.55 + Math.floor((j - 1) / 4) * 0.34 });
    const objs = {};
    for (let j = 1; j <= n; j++) objs[`c${j}`] = { k: 'coin', ...pos(j), y: 0.012, s: 0.85, face: true };
    objs.pred = note(`예언: 뒷면은 ${sq.join(', ')}번`, 1.0, -0.55, { w: 0.6, h: 0.3, big: true });
    objs.why = note('약수가 홀수 개 = 제곱수', 1.0, 0.2, { w: 0.6, h: 0.3 });
    const nums = Array.from({ length: n }, (_, k) => { const p = pos(k + 1); return [p.x - 0.18, p.z, String(k + 1)]; });
    // k번째 판까지 뒤집은 뒤의 앞뒤
    const after = (k) => Object.fromEntries(Array.from({ length: n }, (_, i) => {
      const j = i + 1;
      let f = 0;
      for (let d = 1; d <= k; d++) if (j % d === 0) f += 1;
      return [`c${j}`, { face: f % 2 === 0 }];
    }));
    coinT({
      id: 'locker-coins',
      title: '열여섯 번 뒤집고 나면 제곱수만 뒷면',
      en: 'Locker Problem with Coins',
      cats: ['수학 원리', '셀프워킹'],
      level: 2, mins: 10,
      need: '동전 16개',
      hook: '동전 16개를 앞면으로 놓고 관객이 규칙대로 열여섯 번이나 뒤집습니다. 결과가 복잡할 것 같은데, 뒷면은 딱 1, 4, 9, 16번 네 개뿐이고 마술사의 예언과 같습니다.',
      effect: '동전 16개에 1~16 번호를 붙여 앞면으로 놓습니다. 관객이 1번째 판에는 1의 배수(모두)를, 2번째 판에는 2의 배수를, 3번째 판에는 3의 배수를 … 16번째 판에는 16번만 뒤집습니다. 끝나고 보면 뒷면은 1, 4, 9, 16번뿐입니다.',
      principle: `"약수의 개수"입니다. j번 동전은 j의 약수 판마다 한 번씩 뒤집힙니다. 약수는 보통 짝(예: 12 = 1×12, 2×6, 3×4)을 이루어 개수가 짝수라서 동전이 제자리(앞면)로 돌아옵니다. 그런데 제곱수(4 = 2×2)는 한 쌍이 같은 수라 약수가 홀수 개가 되어 뒷면으로 끝납니다. 동전 100개로 하면 1, 4, 9, …, 100번 열 개만 뒷면입니다. "사물함 문제"로 알려진 수수께끼입니다.`,
      objs,
      show: [
        { say: '모두 앞면. 1의 배수부터 뒤집어 보세요.', at: after(1), label: nums },
        { say: '2의 배수, 3의 배수 …', at: after(3), label: nums },
        { say: '16번째 판까지 끝!', at: after(16), label: nums },
        { say: '예언: 1, 4, 9, 16만 뒷면!', at: { pred: on() }, hl: sq.map((j) => `c${j}`), label: nums },
      ],
      steps: [
        { t: '규칙대로 뒤집게 합니다',
          text: 'k번째 판에는 k의 배수 번호 동전을 모두 뒤집습니다. 관객이 직접 하게 하면 더 믿습니다.',
          frames: [
            { say: '1판', at: after(1), label: nums },
            { say: '2판', at: after(2), label: nums },
            { say: '3판', at: after(3), label: nums },
          ] },
        { t: '약수가 짝을 이룹니다',
          text: '각 동전은 번호의 약수 개수만큼 뒤집힙니다. 약수가 짝수 개면 앞면, 홀수 개(제곱수)면 뒷면입니다.',
          tip: '관객이 지칠 수 있으니 9판부터는 뒤집을 동전이 하나뿐이라고 알려 주며 빠르게 진행하세요.',
          frames: [{ say: '짝', at: { ...after(16), why: on() }, secret: ['why'], label: nums }] },
        { t: '예언을 펼칩니다',
          text: '예언 쪽지에는 "1, 4, 9, 16"을 적어 둡니다.',
          frames: [{ say: '제곱수', at: { why: { hide: true }, pred: on() }, hl: sq.map((j) => `c${j}`), label: nums }] },
      ],
      marks: sq.map((j) => `c${j}`),
      mistakes: ['한 판이라도 빠뜨리면 결과가 틀어집니다. 판 번호를 소리 내어 세게 하세요.', '동전 번호를 쪽지나 테이블 표시로 분명히 해 두세요.'],
      patter: '"아무리 뒤섞여도 제곱수만은 뒤집혀 남습니다."',
    });
  }

  // ════════ 마음 읽기 ════════

  mindT({
    id: 'choice-blindness',
    title: '고른 사진이 바뀌어도 모른다 (선택맹)',
    en: 'Choice Blindness',
    cats: ['심리', '손기술'],
    level: 2, mins: 10,
    need: '얼굴 사진 카드 여러 쌍(뒤에 같은 크기의 다른 사진을 겹쳐 둔 것)',
    hook: '두 사진 중 더 마음에 드는 쪽을 고르게 하고 그 사진을 건네며 "왜 이걸 골랐나요?"라고 묻습니다. 사실 건넨 건 고르지 않은 사진인데, 관객은 바뀐 줄 모르고 이유까지 설명합니다.',
    effect: '두 장의 얼굴 사진을 보여 주고 관객이 더 끌리는 쪽을 가리킵니다. 마술사가 두 장을 뒤집어 모은 뒤 관객이 고른 사진을 건넵니다. 관객은 그 사진을 보며 "웃는 얼굴이 좋아서요"처럼 이유를 말합니다. 마지막에 원래 고른 사진은 다른 쪽이었다고 밝힙니다.',
    principle: '"선택맹"입니다. 2005년 스웨덴 연구에서 사진을 몰래 바꿔 건네자 4분의 3 가까이가 바뀐 것을 알아채지 못했고, 고르지 않은 사진을 고른 이유까지 자연스럽게 설명했습니다. 사람은 선택한 뒤 그 이유를 나중에 지어내는 경우가 많습니다. 바꿔치기는 사진 뒤에 다른 사진을 한 장 더 겹쳐 두는 방법(두 장을 한 장처럼)으로 합니다.',
    objs: {
      A: { k: 'note', txt: '사진 A (짧은 머리)', x: -0.55, z: -0.1, w: 0.55, h: 0.5 },
      B: { k: 'note', txt: '사진 B (긴 머리)', x: 0.55, z: -0.1, w: 0.55, h: 0.5 },
      Bh: note('사진 B (긴 머리)', -0.55, -0.1, { w: 0.55, h: 0.5, y: 0.005 }),
      R: hand('R', 0.0, 0.62, 0.1, { palm: 'up', s: 0.8 }),
      pick: note('관객: "A가 좋아요"', -0.85, -0.68, { w: 0.6, h: 0.2 }),
      why: note('"긴 머리가 예뻐서요"', 0.75, 0.6, { w: 0.65, h: 0.2 }),
      stat: note('약 4분의 3이 모름', 0.85, -0.68, { w: 0.55, h: 0.2 }),
    },
    show: [
      { say: '더 끌리는 사진은?', at: { pick: on() }, hl: ['A'] },
      { say: '여기 고른 사진입니다. 왜 이게 좋았나요?', at: { A: { hide: true }, Bh: on({ x: 0.0, z: 0.42, y: 0.2 }), B: { x: 0.55, z: -0.1 } }, hl: ['Bh'] },
      { say: '"음… 이 머리 모양이 좋아서요."', at: { why: on() } },
      { say: '사실 당신이 고른 건 A였습니다!', at: { A: on({ x: -0.55, z: -0.1 }) }, hl: ['A', 'Bh'] },
    ],
    steps: [
      { t: '사진 뒤에 한 장을 겹쳐 둡니다',
        text: '사진 A 뒤에 B와 똑같은 사진을 한 장 붙이지 않고 겹쳐 둡니다. 겉으로는 A, B 두 장만 보입니다.',
        frames: [{ say: '겹침', at: { Bh: on() }, secret: ['Bh'] }] },
      { t: '뒤집어 건넵니다',
        text: '관객이 A를 고르면 두 장을 뒤집어 모으면서 A 뒤의 B만 밀어 건넵니다. A는 손에 남깁니다.',
        tip: '관객이 B를 고르면 바꾸지 말고 그대로 건네세요. 원리를 아는 것처럼 보일 필요는 없습니다.',
        frames: [{ say: '바꿔 건넴', at: { A: { hide: true }, Bh: { x: 0.0, z: 0.42, y: 0.2 } }, secret: ['Bh'] }] },
      { t: '이유를 듣고 밝힙니다',
        text: '관객이 이유를 말하게 한 뒤 "사실 바꿔 드렸습니다"라고 밝히고, 손에 남긴 A를 보여 줍니다.',
        frames: [{ say: '공개', at: { why: on(), stat: on(), A: on() }, hl: ['A', 'Bh'] }] },
    ],
    marks: ['Bh'],
    mistakes: ['두 사진이 너무 다르면(성별, 나이 등) 바로 알아챕니다. 비슷한 사진으로 하세요.', '관객을 속였다고 놀리지 마세요. "뇌가 이렇게 일합니다"라는 이야기로 마무리하세요.'],
    patter: '"우리는 고른 뒤에 이유를 만듭니다."',
  });

  {
    const objs = {
      st: { k: 'rope', x: -0.1, z: -0.25, y: 0.55, len: 0.6, r: 90 },
      bob: { k: 'ball', x: -0.1, z: 0.05, y: 0.52, s: 1.1, color: '#e0a030' },
      R: hand('R', -0.1, -0.45, 0.62, { palm: 'down', s: 0.8 }),
      lineH: note('← 가로 →', 0.75, -0.6, { w: 0.45, h: 0.2 }),
      lineV: note('↑ 세로 ↓', 0.75, -0.6, { w: 0.45, h: 0.2 }),
      circ: note('↻ 빙글빙글', 0.75, -0.6, { w: 0.45, h: 0.2 }),
      why: note('생각만 해도 손이 아주 조금 움직임 (관념운동)', 0, 0.72, { w: 1.3, h: 0.2 }),
    };
    mindT({
      id: 'chevreul-pendulum',
      title: '생각만으로 움직이는 진자',
      en: "Chevreul's Pendulum",
      cats: ['심리', '셀프워킹'],
      level: 1, mins: 5,
      need: '실 30cm, 반지나 단추 같은 작은 추',
      hook: '관객이 실에 매단 추를 꼭 쥐고 가만히 들고만 있습니다. 마술사가 "가로로 흔들린다"고 생각하라고 하면 추가 정말 가로로, "원을 그린다"고 생각하면 빙글빙글 돕니다.',
      effect: '관객이 팔꿈치를 테이블에 대고 진자를 들고 가만히 있습니다. 마술사가 "추가 가로로 움직인다고 생각만 하세요"라고 말하면 추가 저절로 가로로 흔들리기 시작합니다. 세로, 원 모양도 생각하는 대로 바뀝니다.',
      principle: '"관념운동 효과"입니다. 어떤 움직임을 떠올리기만 해도 근육이 본인도 모르게 아주 조금 그 방향으로 움직입니다. 진자는 작은 떨림을 크게 키우는 장치라서 이 미세한 움직임이 눈에 보이게 됩니다. 19세기 프랑스 화학자 슈브뢸이 밝혔고, 위저보드나 "추 점"이 움직이는 이유도 같습니다.',
      objs,
      show: [
        { say: '가만히 들고, 가로로 흔들린다고 생각하세요.', at: { lineH: on(), bob: { x: 0.15 } } },
        { say: '이번엔 세로로…', at: { lineH: { hide: true }, lineV: on(), bob: { x: -0.1, z: 0.13 } } },
        { say: '원을 그린다고…', at: { lineV: { hide: true }, circ: on(), bob: { x: 0.1, z: 0.12 } }, hl: ['bob'] },
      ],
      steps: [
        { t: '팔꿈치를 고정합니다',
          text: '관객이 팔꿈치를 테이블에 대고 엄지와 검지로 실 끝을 쥡니다. 추가 멈출 때까지 기다립니다.',
          frames: [{ say: '고정', at: {}, hl: ['R'] }] },
        { t: '움직임을 떠올리게 합니다',
          text: '"추가 좌우로 움직이는 모습을 떠올리세요. 손은 움직이지 마세요." 천천히, 같은 말을 반복합니다.',
          tip: '추를 눈으로 따라 보게 하면 더 잘 움직입니다. 시선이 따라가는 방향으로 손도 따라갑니다.',
          frames: [{ say: '가로', at: { lineH: on(), bob: { x: 0.15 }, why: on() }, secret: ['why'] }] },
        { t: '방향을 바꿉니다',
          text: '세로, 원 순서로 떠올리는 모양을 바꾸게 하면 추도 따라 바뀝니다.',
          frames: [{ say: '원', at: { why: { hide: true }, lineH: { hide: true }, circ: on(), bob: { x: 0.1, z: 0.12 } }, hl: ['bob'] }] },
      ],
      marks: ['bob'],
      mistakes: ['"손을 움직이세요"라고 하면 안 됩니다. "생각만 하세요"라고 해야 합니다.', '실이 너무 짧으면 잘 안 보입니다. 20~30cm가 좋습니다.'],
      patter: '"손보다 마음이 먼저 움직입니다."',
    });
  }

  // ════════ 물건 ════════

  objT({
    id: 'bernoulli-papers',
    title: '불면 멀어지지 않고 붙는 두 종이',
    en: 'Bernoulli Paper Strips',
    cats: ['셀프워킹'],
    level: 1, mins: 5,
    need: '종이 두 장(또는 지폐 두 장)',
    hook: '나란히 늘어뜨린 종이 두 장 사이로 세게 바람을 불면, 종이가 날아가 벌어질 것 같은데 오히려 서로 착 달라붙습니다.',
    effect: '양손에 종이를 한 장씩 들고 손가락 두 마디쯤 띄워 나란히 늘어뜨립니다. 관객에게 "불면 벌어질까요, 붙을까요?"라고 묻습니다. 사이로 세게 불면 두 종이가 서로 붙습니다.',
    principle: '"베르누이 원리"입니다. 빠르게 흐르는 공기는 옆으로 미는 힘(압력)이 약해집니다. 종이 사이로 바람을 불면 그 사이의 압력이 낮아지고, 바깥쪽의 가만히 있는 공기가 상대적으로 세게 밀어서 종이가 안쪽으로 붙습니다. 비행기 날개, 지나가는 트럭 쪽으로 몸이 끌리는 느낌도 같은 원리입니다.',
    objs: {
      p1: { k: 'bill', x: -0.5, z: 0.0, y: 0.3, r: 90, color: '#f4f0e0', txt: '종이' },
      p2: { k: 'bill', x: 0.5, z: 0.0, y: 0.3, r: 90, color: '#f4f0e0', txt: '종이' },
      L: hand('L', -0.55, -0.35, 0.6, { closed: true, s: 0.75 }),
      R: hand('R', 0.55, -0.35, 0.6, { closed: true, s: 0.75 }),
      blow: note('후~', 0, 0.55, { w: 0.3, h: 0.2 }),
      q: note('벌어질까, 붙을까?', -0.95, 0.65, { w: 0.6, h: 0.2 }),
      why: note('빠른 바람 = 낮은 압력', 0.95, 0.65, { w: 0.6, h: 0.2 }),
    },
    show: [
      { say: '사이로 불면 벌어질까요, 붙을까요?', at: { q: on() } },
      { say: '후~', at: { blow: on(), p1: { x: -0.32 }, p2: { x: 0.32 } } },
      { say: '오히려 붙었습니다!', at: { p1: { x: -0.2 }, p2: { x: 0.2 } }, hl: ['p1', 'p2'] },
    ],
    steps: [
      { t: '나란히 늘어뜨립니다',
        text: '종이 두 장을 손가락 두 마디쯤 떨어뜨려 나란히 늘어뜨립니다.',
        frames: [{ say: '나란히', at: { q: on() } }] },
      { t: '사이로 세게 붑니다',
        text: '종이 사이 틈으로 입을 가까이 대고 길게 세게 붑니다.',
        tip: '종이가 가볍고 부드러울수록 잘 붙습니다. 휴지 두 장으로 해도 좋습니다.',
        frames: [{ say: '후~', at: { q: { hide: true }, blow: on(), p1: { x: -0.32 }, p2: { x: 0.32 }, why: on() }, secret: ['why'] }] },
      { t: '압력 차이로 붙습니다',
        text: '사이의 공기 압력이 낮아져 바깥 공기가 종이를 안쪽으로 밀어 붙입니다.',
        frames: [{ say: '붙음', at: { p1: { x: -0.2 }, p2: { x: 0.2 } }, hl: ['p1', 'p2'] }] },
    ],
    marks: ['p1', 'p2'],
    mistakes: ['너무 멀리 떨어뜨리면 효과가 약합니다.', '바람을 종이 바깥쪽으로 불면 그냥 날아갑니다. 꼭 사이로 부세요.'],
    patter: '"바람이 셀수록 더 꼭 붙습니다."',
  });

  objT({
    id: 'fork-balance',
    title: '컵 가장자리에 매달려 버티는 포크 두 개',
    en: 'Balancing Forks',
    cats: ['셀프워킹'],
    level: 2, mins: 15,
    need: '포크 2개, 이쑤시개 1개, 컵',
    hook: '서로 끼운 포크 두 개를 이쑤시개 끝 하나로만 컵 가장자리에 올렸는데, 떨어지지 않고 허공에 둥실 매달려 있습니다.',
    effect: '포크 두 개의 갈퀴를 서로 끼워 V자로 만들고, 그 사이에 이쑤시개를 꽂습니다. 이쑤시개 끝을 컵 가장자리에 올리면 포크 두 개가 컵 바깥 허공에 매달린 채 균형을 잡습니다.',
    principle: '"무게중심"입니다. 서로 끼운 포크는 무거운 손잡이가 아래로 처져 있어, 전체의 무게중심이 이쑤시개가 컵에 닿는 받침점 바로 아래에 옵니다. 무게중심이 받침점보다 아래에 있으면 기울어져도 다시 제자리로 돌아오므로 안정적으로 매달립니다. 줄타기 곡예사가 긴 장대를 드는 것과 같은 원리입니다.',
    objs: {
      g: { k: 'glass', x: -0.35, z: 0.1, s: 1.2 },
      f1: { k: 'pencil', x: 0.25, z: 0.0, y: 0.25, r: 35, s: 0.7, color: '#c0c0c8' },
      f2: { k: 'pencil', x: 0.25, z: 0.3, y: 0.25, r: -35, s: 0.7, color: '#c0c0c8' },
      tp: { k: 'pencil', x: -0.05, z: 0.15, y: 0.35, r: 0, s: 0.45, color: '#e8d2a0' },
      cg: note('무게중심', 0.15, 0.6, { w: 0.4, h: 0.2 }),
      piv: note('받침점', -0.3, -0.45, { w: 0.35, h: 0.2 }),
      why: note('무게중심이 받침점보다 아래 → 안정', 0.75, -0.6, { w: 0.95, h: 0.2 }),
    },
    show: [
      { say: '포크 두 개를 끼우고 이쑤시개를…', at: {} },
      { say: '컵 가장자리에 올리면…', at: { f1: { x: 0.05 }, f2: { x: 0.05 }, tp: { x: -0.2 } } },
      { say: '허공에 매달려 버팁니다!', at: { f1: { r: 40 }, f2: { r: -40 } }, hl: ['f1', 'f2', 'tp'] },
    ],
    steps: [
      { t: '포크를 서로 끼웁니다',
        text: '포크 두 개의 갈퀴를 마주 보게 해 서로 끼웁니다. 손잡이는 V자로 벌어집니다.',
        frames: [{ say: '끼우기', at: {}, hl: ['f1', 'f2'] }] },
      { t: '이쑤시개를 꽂습니다',
        text: '끼운 갈퀴 사이 틈에 이쑤시개를 꽂고, 이쑤시개 끝을 컵 가장자리에 올려 손을 조금씩 뗍니다.',
        tip: '처음엔 이쑤시개를 꽂는 위치를 조금씩 바꿔 가며 균형점을 찾으세요. 한 번 찾으면 늘 같은 자리입니다.',
        frames: [{ say: '올림', at: { f1: { x: 0.05 }, f2: { x: 0.05 }, tp: { x: -0.2 }, piv: on() }, secret: ['piv'] }] },
      { t: '무게중심이 아래에',
        text: '손잡이 무게 때문에 무게중심이 받침점보다 아래에 있어 넘어지지 않습니다.',
        frames: [{ say: '안정', at: { cg: on(), why: on() }, secret: ['cg', 'why'], hl: ['f1', 'f2'] }] },
    ],
    marks: ['tp'],
    mistakes: ['컵이 가벼우면 함께 넘어갑니다. 물을 조금 채운 컵을 쓰세요.', '포크가 미끄러우면 갈퀴가 빠집니다. 단단히 끼우세요.'],
    patter: '"떨어지지 않는 건 아래에 숨은 무게 덕분입니다."',
  });
})();
