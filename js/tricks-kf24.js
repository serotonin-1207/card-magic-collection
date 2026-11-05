// 키프레임으로 적은 마술 24차분: 새 원리 위주.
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

  // ════════ 밑장 빼기 ════════
  function bottomDeal({ id, title, en, hw, bottom, ids, unit }) {
    const n = ids.length + 1;
    const dy = 0.016;
    const DX = -0.6;
    const objs = {};
    ids.forEach((c, i) => { objs[`d${i}`] = { k: 'card', id: c, x: DX, z: 0.05, y: 0.008 + (n - 1 - i) * dy, face: false }; });
    objs.b = { k: 'card', id: bottom, x: DX, z: 0.05, y: 0.008, face: false };
    const spots = [{ x: 0.0, z: -0.4 }, { x: 0.55, z: -0.4 }, { x: 1.05, z: -0.4 }];
    const mine = { x: 0.5, z: 0.5 };
    objs.me = { k: 'note', txt: '마술사 몫', x: mine.x + 0.5, z: mine.z, w: 0.42, h: 0.18 };
    objs.peek = note(`맨 아래는 ${nameKo(bottom)} (미리 앎)`, DX, -0.62, { w: 0.85, h: 0.2 });
    const deal = (i) => ({ [`d${i}`]: { ...spots[i], y: 0.008 } });
    const t = {
      id, title, en,
      cats: ['손기술'],
      level: 3, mins: 180,
      need: `${unit} 한 벌`,
      hook: `${unit}를 위에서부터 공평하게 나눠 주는 것처럼 보이는데, 마술사 차례가 올 때마다 맨 아래에 숨겨 둔 좋은 ${unit}가 마술사에게만 갑니다. 이른바 "밑장 빼기"입니다.`,
      effect: `관객 세 명과 마술사에게 ${unit}를 한 장씩 차례로 나눠 줍니다. 손놀림은 늘 똑같아 보입니다. 다 나눈 뒤 뒤집어 보면 마술사만 ${nameKo(bottom)}를 받았습니다.`,
      principle: `"밑장 빼기(바텀 딜)"입니다. 원하는 ${unit}를 덱 맨 아래에 두고, 다른 사람에게는 맨 위 ${unit}를 나눠 주다가 자기 차례에만 오른손 가운뎃손가락으로 맨 아래 ${unit}를 끌어내 나눕니다. 왼손이 덱을 비스듬히 쥐어 아래가 보이지 않게 하고, 위 ${unit}를 미는 엄지 동작은 똑같이 해서 소리와 모양을 맞춥니다. 이 기술을 보여 주는 이유는 "도박에서 속지 않는 법"을 알려 주기 위해서입니다.`,
      objs,
      show: [
        { say: '공평하게 한 장씩 나눠 드립니다.', at: deal(0) },
        { say: '…', at: deal(1) },
        { say: '…', at: deal(2) },
        { say: '그리고 제 몫.', at: { b: { ...mine, y: 0.008 } } },
        { say: `제 몫은… ${nameKo(bottom)}!`, at: { b: { face: true } }, hl: ['b'] },
      ],
      steps: [
        { t: '좋은 패를 맨 아래에',
          text: `섞는 척하며 원하는 ${unit}를 맨 아래로 보내고 기억해 둡니다.`,
          frames: [{ say: '맨 아래', at: { peek: on() }, secret: ['b', 'peek'] }] },
        { t: '남에게는 위에서',
          text: `왼손으로 덱을 비스듬히 쥐고(메카닉 그립), 엄지로 맨 위 ${unit}를 밀어 오른손이 받아 나눕니다.`,
          frames: [0, 1, 2].map((i) => ({ say: `위에서 ${i + 1}`, at: { peek: { hide: true }, ...deal(i) } })) },
        { t: '내 차례엔 밑에서',
          text: `자기 차례에는 엄지가 똑같이 맨 위 ${unit}를 미는 시늉을 하는 동안, 오른손 가운뎃손가락 끝이 덱 아래로 들어가 맨 아래 ${unit}를 끌어냅니다. 엄지로 밀었던 위 ${unit}는 다시 제자리로 당깁니다.`,
          tip: '거울 앞에서 위에서 나누기와 밑에서 나누기를 번갈아 하며 소리·속도·손 모양이 똑같아질 때까지 연습하세요. 몇 달이 걸리는 기술입니다.',
          frames: [{ say: '밑에서', at: { b: { ...mine, y: 0.008 } }, secret: ['b'] }, { say: '받은 패', at: { b: { face: true } }, hl: ['b'] }] },
      ],
      marks: ['b'],
      labels3d: [{ id: 'b', text: '맨 아래에서' }],
      mistakes: ['돈을 걸고 하면 사기입니다. 절대 실제 놀이에서 쓰지 말고, 속임수를 알아보는 법을 보여 주는 마술로만 하세요.', '밑에서 꺼낼 때 덱 아래가 관객 쪽으로 기울면 바로 보입니다.'],
      patter: '"이래서 남이 섞은 패는 믿으면 안 됩니다."',
    };
    return hw ? hwT(t) : cardT(t);
  }
  bottomDeal({ id: 'bottom-deal', title: '밑장 빼기', en: 'Bottom Deal', bottom: 'AS', ids: ['4D', '9C', '6H', '2S', '8D', 'JC'], unit: '카드' });
  bottomDeal({ id: 'hw-bottom-deal', title: '화투 밑장 빼기', en: 'Hwatu Bottom Deal', hw: true, bottom: 'H3G', ids: ['H2P', 'H5P', 'H7P', 'H9P', 'H10P', 'H12P'], unit: '패' });

  // ════════ 샤이너: 반짝이는 물건에 비친 카드 ════════
  function shiner({ id, title, en, hw, ids, sel, unit }) {
    const n = ids.length;
    const dy = 0.016;
    const D = { x: -0.25, z: 0.05 };
    const objs = {};
    ids.forEach((c, i) => { objs[`d${i}`] = { k: 'card', id: c, ...D, y: 0.008 + (n - i) * dy, face: false }; });
    objs.s = { k: 'card', id: sel, ...D, y: 0.008 + (n + 1) * dy, face: false };
    objs.spoon = { k: 'note', txt: '숟가락', x: 0.45, z: 0.45, w: 0.55, h: 0.16, r: -10 };
    objs.ref = note(`비친 모습: ${nameKo(sel)}`, 0.85, 0.75, { w: 0.75, h: 0.2 });
    objs.pred = note(`"${nameKo(sel)}"`, 0.7, -0.5, { w: 0.6, h: 0.22, big: true });
    const t = {
      id, title, en,
      cats: ['심리'],
      level: 2, mins: 20,
      need: `${unit} 한 벌, 반짝이는 숟가락(또는 꺼진 휴대폰 화면)`,
      hook: `관객이 덱 맨 위 ${unit}를 뒤집지 않고 손으로 덮어 두었는데, 마술사는 ${unit}를 한 번도 보지 않고 이름을 맞힙니다.`,
      effect: `마술사가 덱을 섞어 테이블에 놓고, 관객이 맨 위 ${unit}를 뽑아 자기 앞에 엎어 두게 합니다. 마술사는 눈을 감고 "기운을 읽는" 척하다가 ${unit} 이름을 맞힙니다.`,
      principle: `"샤이너(반사경)"입니다. 테이블 위에 아무렇지 않게 놓인 반짝이는 숟가락이나 꺼진 휴대폰 화면에, 덱을 들어 올리거나 맨 위 ${unit}를 집어 가는 순간 ${unit}의 앞면이 비칩니다. 마술사는 그 짧은 순간에 비친 모습을 봐 둡니다. 숟가락은 "커피를 젓다 놓아 둔 것"처럼 자연스러워야 합니다.`,
      objs,
      show: [
        { say: `맨 위 ${unit}를 뽑아 엎어 두세요. 저는 보지 않겠습니다.`, at: { s: { x: 0.25, z: -0.15, y: 0.03 } } },
        { say: '…', at: {} },
        { say: '느껴집니다…', at: { pred: on() } },
        { say: '맞았나요?', at: { s: { face: true } }, hl: ['s', 'pred'] },
      ],
      steps: [
        { t: '숟가락을 자연스럽게 둡니다',
          text: '커피잔 옆에 숟가락을 두듯, 덱 오른쪽 아래에 오목한 면이 위를 보게 놓습니다. 휴대폰을 쓴다면 화면을 끈 채 엎지 말고 놓아둡니다.',
          frames: [{ say: '반사경', at: {}, hl: ['spoon'], secret: ['spoon'] }] },
        { t: '맨 위가 지나가는 순간 봅니다',
          text: `관객이 맨 위 ${unit}를 집어 가는 순간, ${unit}의 앞면이 숟가락 위를 스쳐 비칩니다. 마술사는 숟가락 쪽을 흘끗 보는 것으로 충분합니다. 덱을 섞으며 맨 위 ${unit}를 들어 올릴 때 미리 봐 두는 방법도 있습니다.`,
          tip: '숟가락을 똑바로 쳐다보면 들킵니다. 시선은 관객 얼굴에 두고, 시야 끝으로만 보세요. 거울에 비친 글자는 좌우가 바뀌니 연습이 필요합니다.',
          frames: [{ say: '비침', at: { s: { x: 0.35, z: 0.35, y: 0.1 }, ref: on() }, secret: ['s', 'ref'] }] },
        { t: '천천히 맞힙니다',
          text: '바로 이름을 대지 말고 "빨간색… 숫자가 작네요…"처럼 조금씩 맞혀 갑니다.',
          frames: [{ say: '맞힘', at: { ref: { hide: true }, s: { x: 0.25, z: -0.15, y: 0.03, face: true }, pred: on() }, hl: ['s', 'pred'] }] },
      ],
      marks: ['spoon'],
      labels3d: [{ id: 'spoon', text: '반사경' }],
      mistakes: ['숟가락이 너무 덱 가까이 있으면 관객도 비친 모습을 볼 수 있습니다.', '같은 사람 앞에서 두 번 하지 마세요. 숟가락이 의심받습니다.'],
      patter: `"${unit}가 제게 속삭입니다."`,
    };
    return hw ? hwT(t) : cardT(t);
  }
  shiner({ id: 'shiner', title: '보지 않고 맞히는 엎어 둔 카드', en: 'Shiner Reading', ids: ['2C', '7S', '5D', '9H', '3S'], sel: 'QD', unit: '카드' });
  shiner({ id: 'hw-shiner', title: '보지 않고 맞히는 엎어 둔 화투', en: 'Hwatu Shiner Reading', hw: true, ids: ['H2P', 'H4P', 'H6P', 'H7P', 'H9P'], sel: 'H8G', unit: '패' });

  // ════════ 스벵갈리 덱 (트럼프) ════════
  {
    const force = 'QH';
    const others = ['2C', '5S', '8D', 'JC', '4H', '9S'];
    const n = others.length * 2;
    const objs = {};
    const fanPos = (i) => ({ x: -1.05 + i * 0.19, z: 0.05, y: 0.008 + i * 0.002 });
    for (let i = 0; i < others.length; i++) {
      objs[`l${i}`] = { k: 'card', id: others[i], ...fanPos(i * 2), face: false };
      objs[`s${i}`] = { k: 'card', id: `${force}~${i + 1}`, ...fanPos(i * 2 + 1), face: false };
    }
    const allFace = Object.fromEntries(others.map((_, i) => [`l${i}`, { face: true }]));
    const hideShort = Object.fromEntries(others.map((_, i) => [`s${i}`, { hide: true }]));
    const showShort = Object.fromEntries(others.map((_, i) => [`s${i}`, { hide: false }]));
    const stop = 3;
    objs.how = note('긴 카드(모두 다름)와 짧은 카드(모두 같은 카드)가 번갈아 있음', 0, -0.62, { w: 1.7, h: 0.2 });
    objs.pred = note(`예언: ${nameKo(force)}`, 0.85, 0.6, { w: 0.6, h: 0.22 });
    cardT({
      id: 'svengali-deck',
      title: '어디서 멈춰도 같은 카드가 나오는 덱',
      en: 'Svengali Deck',
      cats: ['셀프워킹'],
      level: 1, mins: 15,
      need: '스벵갈리 덱(마술용품점)',
      hook: '카드를 앞면으로 넘겨 보이면 모두 다른 카드인데, 관객이 넘기는 도중 아무 데서나 "멈춰"라고 하면 늘 예언한 카드가 나옵니다.',
      effect: `덱을 앞면으로 스르륵 넘겨 모두 다른 카드임을 보여 줍니다. 예언을 적어 두고, 덱을 뒷면으로 엄지로 넘기다 관객이 원하는 곳에서 멈추게 합니다. 그 자리에서 갈라 보면 ${nameKo(force)}이고, 예언과 같습니다.`,
      principle: `"스벵갈리 덱"입니다. 덱의 절반은 서로 다른 보통 카드(긴 카드), 나머지 절반은 모두 같은 카드(${nameKo(force)})이며 끝이 조금 짧게 잘려 있습니다. 둘은 한 장씩 번갈아 놓여 있습니다. 엄지로 모서리를 넘기면 긴 카드에서만 걸리므로, 앞면으로 넘기면 긴 카드만 보여 모두 달라 보이고, 멈춘 곳을 가르면 갈라진 아래 덩어리 맨 위는 늘 짧은 카드, 곧 ${nameKo(force)}입니다.`,
      objs,
      show: [
        { say: '앞면으로 넘겨 보면 모두 다른 카드입니다.', at: { ...hideShort, ...allFace } },
        { say: '뒷면으로 넘기다 원하는 곳에서 멈추세요.', at: { ...showShort, ...Object.fromEntries(others.map((_, i) => [`l${i}`, { face: false }])) } },
        { say: '여기서 멈췄네요.', at: Object.fromEntries(Array.from({ length: n }, (_, i) => i).filter((i) => i <= stop * 2).map((i) => [i % 2 ? `s${(i - 1) / 2}` : `l${i / 2}`, { x: fanPos(i).x - 0.15 }])) },
        { say: `${nameKo(force)}! 예언과 같습니다.`, at: { [`s${stop}`]: { x: 0.4, z: 0.5, y: 0.05, face: true }, pred: on() }, hl: [`s${stop}`, 'pred'] },
      ],
      steps: [
        { t: '긴 카드와 짧은 카드가 번갈아',
          text: `스벵갈리 덱은 보통 카드와 짧게 잘린 ${nameKo(force)}가 한 장씩 번갈아 있습니다.`,
          frames: [{ say: '번갈아', at: { how: on() }, secret: others.map((_, i) => `s${i}`) }] },
        { t: '앞면으로 넘기면 긴 카드만',
          text: '덱을 앞면이 보이게 들고 엄지로 아래쪽 모서리를 넘기면, 짧은 카드는 긴 카드에 붙어 함께 넘어가 긴 카드만 보입니다. 그래서 모두 다른 카드로 보입니다.',
          tip: '넘기는 방향이 중요합니다. 짧은 카드가 긴 카드 "뒤"에 숨도록, 늘 같은 방향에서 넘기세요.',
          frames: [{ say: '모두 달라 보임', at: { how: { hide: true }, ...hideShort, ...allFace } }] },
        { t: '멈춘 곳 아래는 늘 같은 카드',
          text: `뒷면으로 넘기다 관객이 멈추라고 하면 그 자리를 들어 올립니다. 들린 덩어리의 맨 아래가 긴 카드에 걸린 자리이므로, 아래 덩어리 맨 위는 늘 짧은 ${nameKo(force)}입니다.`,
          frames: [{ say: '같은 카드', at: { ...showShort, ...Object.fromEntries(others.map((_, i) => [`l${i}`, { face: false }])), [`s${stop}`]: { hide: false, x: 0.4, z: 0.5, y: 0.05, face: true }, pred: on() }, hl: [`s${stop}`, 'pred'] }] },
      ],
      marks: [`s${stop}`],
      mistakes: ['관객이 덱을 직접 펼쳐 보게 하면 같은 카드가 잔뜩 있는 것이 드러납니다. 덱은 늘 마술사가 쥐세요.', '리플할 때 방향을 바꾸면 짧은 카드가 보입니다.'],
      patter: '"어디서 멈추든 운명은 같습니다."',
    });
  }

  // ════════ 동전 ════════

  {
    const start = [6, 2, 7];
    const run = L0.bulgarianRun(start);
    const ROWS = 5;
    const objs = {};
    for (let k = 0; k < 15; k++) objs[`c${k}`] = { k: 'coin', x: 0, z: 0, y: 0.012, s: 0.85 };
    const layout = (piles) => {
      const at = {};
      let k = 0;
      piles.forEach((p, i) => { for (let j = 0; j < p; j++) at[`c${k++}`] = { x: -1.0 + i * 0.32, z: 0.55 - j * 0.16, y: 0.012 }; });
      return at;
    };
    Object.entries(layout(start)).forEach(([kk, v]) => Object.assign(objs[kk], v));
    objs.rule = note('더미마다 하나씩 빼서 새 더미 하나로', 0.6, -0.62, { w: 1.05, h: 0.2 });
    objs.pred = note('예언: 1 · 2 · 3 · 4 · 5', 0.85, 0.72, { w: 0.65, h: 0.22, big: true });
    const shown = run.steps.slice(1);
    coinT({
      id: 'bulgarian-solitaire',
      title: '어떻게 나눠도 1·2·3·4·5가 되는 동전',
      en: 'Bulgarian Solitaire',
      cats: ['수학 원리', '셀프워킹'],
      level: 1, mins: 15,
      need: '동전 15개',
      hook: '관객이 동전 15개를 마음대로 몇 더미로 나눠도, 정해진 규칙을 몇 번 되풀이하면 늘 1, 2, 3, 4, 5개짜리 더미로 끝납니다. 마술사는 처음부터 이것을 예언해 둡니다.',
      effect: `관객이 동전 15개를 원하는 대로 몇 더미로 나눕니다(예: 6, 2, 7). "더미마다 하나씩 빼서 그것들로 새 더미를 만든다"를 되풀이하게 하면, 몇 번 만에 더미가 1, 2, 3, 4, 5개로 바뀌고 더 이상 변하지 않습니다. 예언 종이를 펼치면 "1·2·3·4·5"입니다.`,
      principle: '"불가리아 솔리테어"라는 수학 놀이입니다. 동전 개수가 1 + 2 + … + n 같은 "삼각수"(15 = 1 + 2 + 3 + 4 + 5)이면, 어떻게 시작하든 이 규칙을 되풀이하면 반드시 1, 2, …, n개짜리 더미로 모이고 거기서 멈춥니다. 15개면 길어도 20번 안쪽입니다.',
      objs,
      show: [
        { say: '마음대로 나누셨습니다. 더미마다 하나씩 빼서 새 더미로!', at: {} },
        ...shown.map((p, i) => ({ say: `${i + 1}번째: ${p.join(', ')}`, at: layout(p) })),
        { say: '1, 2, 3, 4, 5! 예언과 같습니다.', at: { pred: on() }, hl: ['pred'] },
      ],
      steps: [
        { t: '15개는 삼각수',
          text: '15 = 1 + 2 + 3 + 4 + 5입니다. 동전 수를 이렇게 맞춰 두는 것이 비밀의 전부입니다(10개면 1·2·3·4, 21개면 1~6).',
          frames: [{ say: '15 = 1+2+3+4+5', at: { pred: on() }, secret: ['pred'] }] },
        { t: '규칙을 되풀이합니다',
          text: '더미마다 동전을 하나씩 빼서 모아 새 더미를 하나 만듭니다. 빈 더미는 없앱니다. 이것을 모양이 바뀌지 않을 때까지 되풀이합니다.',
          tip: '관객이 직접 하게 하면 더 놀랍습니다. 더미를 크기순으로 다시 늘어놓으면 변화를 보기 쉽습니다.',
          frames: [{ say: '규칙', at: { pred: { hide: true }, rule: on() }, secret: ['rule'] }, ...shown.slice(0, 3).map((p) => ({ say: p.join(', '), at: { rule: { hide: true }, ...layout(p) } }))] },
        { t: '1·2·3·4·5에서 멈춥니다',
          text: '1, 2, 3, 4, 5가 되면 하나씩 빼도 0, 1, 2, 3, 4와 새 더미 5가 되어 모양이 그대로입니다. 그래서 끝납니다.',
          frames: [{ say: '멈춤', at: { ...layout(run.end), pred: on() }, hl: ['pred'] }] },
      ],
      marks: ['pred'],
      mistakes: ['동전이 15개가 아니면 끝없이 돌거나 다른 모양에서 맴돕니다. 꼭 삼각수로 하세요.', '관객이 규칙을 헷갈리면 처음부터 다시 하세요.'],
      patter: '"동전들도 결국 질서를 찾아갑니다."',
    });
  }

  coinT({
    id: 'water-coin-drop',
    title: '물속 동전 맞히기 내기',
    en: 'Drop the Coin on the Coin',
    cats: ['셀프워킹'],
    level: 1, mins: 10,
    need: '물을 가득 채운 큰 유리컵(또는 꽃병), 바닥에 놓을 동전 1개, 떨어뜨릴 동전 여러 개',
    hook: '물이 가득 찬 컵 바닥에 동전 하나가 놓여 있습니다. 위에서 동전을 떨어뜨려 바닥 동전을 덮기만 하면 이기는데, 관객은 아무리 조준해도 맞히지 못합니다.',
    effect: '컵 바닥 가운데에 동전을 놓고 물을 가득 채웁니다. 관객에게 다른 동전을 수면에서 떨어뜨려 바닥 동전 위에 겹치게 해 보라고 합니다. 바로 위에서 정성껏 떨어뜨려도 동전은 이리저리 미끄러지듯 흔들리며 엉뚱한 곳에 떨어집니다.',
    principle: '두 가지 이유가 있습니다. 물에서 떨어지는 동전은 넓적한 면이 물을 밀어내며 나뭇잎처럼 좌우로 흔들려(물의 저항) 길이 어긋납니다. 또 위에서 보면 빛이 굴절되어 바닥 동전이 실제 자리와 조금 달라 보입니다. 그래서 맞히기가 아주 어렵습니다.',
    objs: {
      g: { k: 'glass', x: 0, z: 0.1, water: true, s: 2.0 },
      t: { k: 'coin', x: 0, z: 0.2, y: 0.02, gold: true },
      d: { k: 'coin', x: 0, z: -0.25, y: 0.6 },
      wob: note('나뭇잎처럼 흔들리며 떨어짐', 0.85, -0.55, { w: 0.85, h: 0.2 }),
    },
    show: [
      { say: '바닥 동전 위에 떨어뜨려 보세요.', at: {} },
      { say: '퐁…', at: { d: { x: 0.12, z: -0.05, y: 0.35, r: 40 } } },
      { say: '…빗나갔습니다.', at: { d: { x: -0.18, z: 0.25, y: 0.02, r: 80 } }, hl: ['d', 't'] },
    ],
    steps: [
      { t: '물을 가득 채웁니다',
        text: '컵이 깊을수록 어렵습니다. 바닥 동전은 가운데에 둡니다.',
        frames: [{ say: '준비', at: {}, hl: ['t'] }] },
      { t: '흔들리며 떨어집니다',
        text: '동전을 수면에 대고 놓으면, 넓적한 동전이 물을 밀며 좌우로 흔들리고 기울어 길이 빗나갑니다.',
        tip: '동전을 세워서(칼날처럼) 떨어뜨리면 덜 흔들려 조금 더 잘 맞습니다. 관객이 포기하면 이 요령을 알려 주세요.',
        frames: [{ say: '흔들림', at: { wob: on(), d: { x: 0.12, z: -0.05, y: 0.35, r: 40 } }, secret: ['wob'] }, { say: '빗나감', at: { d: { x: -0.18, z: 0.25, y: 0.02, r: 80 } }, hl: ['d', 't'] }] },
      { t: '내기로 즐깁니다',
        text: '"열 번 안에 한 번이라도 덮으면 이깁니다"라고 내기를 걸어 보세요. 생각보다 훨씬 어렵습니다.',
        frames: [{ say: '내기', at: { wob: { hide: true } }, hl: ['t'] }] },
    ],
    marks: ['d'],
    mistakes: ['컵이 얕으면 쉽게 맞힙니다. 깊은 꽃병이나 긴 컵을 쓰세요.', '돈을 걸지 말고 놀이로만 하세요.'],
    patter: '"물은 동전을 곧게 보내 주지 않습니다."',
  });

  // ════════ 마음 읽기 ════════

  {
    const dice = [3, 5, 2, 3, 6];
    const ans = L0.petals(dice);
    const objs = {};
    dice.forEach((v, i) => { objs[`d${i}`] = { k: 'die', v, x: -0.8 + i * 0.4, z: -0.1 }; });
    objs.name = { k: 'note', txt: '"장미 둘레의 꽃잎"', x: 0, z: -0.6, w: 0.85, h: 0.22 };
    objs.ans = note(`꽃잎 ${ans}장`, 0, 0.45, { w: 0.5, h: 0.26, big: true });
    objs.key = note('가운데 점 = 장미, 그 둘레 점 = 꽃잎\n3 → 2장, 5 → 4장, 나머지 0', 0.6, 0.75, { w: 1.05, h: 0.3 });
    mindT({
      id: 'petals-rose',
      title: '장미 둘레의 꽃잎 수수께끼',
      en: 'Petals Around the Rose',
      cats: ['수학 원리', '심리'],
      level: 1, mins: 10,
      need: '주사위 5개',
      hook: '주사위 다섯 개를 굴릴 때마다 마술사가 "꽃잎은 4장", "꽃잎은 8장" 하고 답을 말합니다. 관객은 규칙을 알아내려 애쓰지만, 답은 이름 속에 숨어 있습니다.',
      effect: '마술사가 주사위 다섯 개를 굴리고 "장미 둘레의 꽃잎은 몇 장일까요?"라고 묻습니다. 관객이 짐작하면 정답을 알려 주고, 다시 굴려 묻습니다. 마술사는 늘 정답을 바로 말하고, 관객은 규칙을 맞히는 사람이 나올 때까지 도전합니다.',
      principle: '이름 그대로입니다. 주사위 눈 중 "가운데에 점이 있는 것"(1, 3, 5)만 장미가 있고, 그 둘레의 점이 꽃잎입니다. 1은 꽃잎이 0장, 3은 2장, 5는 4장이며 2, 4, 6은 가운데 점이 없어 장미가 아닙니다. 규칙을 알면 어린이도 바로 계산하지만, 모르면 똑똑한 어른도 몇 시간을 헤맵니다.',
      objs,
      show: [
        { say: '이 게임의 이름은 "장미 둘레의 꽃잎"입니다.', at: {} },
        { say: '꽃잎은 몇 장일까요?', at: {} },
        { say: `${ans}장입니다!`, at: { ans: on() }, hl: ['ans', ...dice.map((v, i) => (v === 3 || v === 5 ? `d${i}` : null)).filter(Boolean)] },
      ],
      steps: [
        { t: '가운데 점이 장미',
          text: '1, 3, 5는 가운데에 점이 있어 "장미"입니다. 그 둘레의 점이 "꽃잎"입니다.',
          frames: [{ say: '장미와 꽃잎', at: { key: on() }, secret: ['key'] }] },
        { t: '3은 2장, 5는 4장',
          text: `이번에는 3이 두 개, 5가 하나이므로 2 + 2 + 4 = ${ans}장입니다. 1, 2, 4, 6은 0장입니다.`,
          tip: '답을 알아낸 사람에게는 "다른 사람에게는 비밀로" 해 달라고 부탁하세요. 이 수수께끼의 전통입니다.',
          frames: [{ say: '세기', at: { key: { hide: true } }, hl: dice.map((v, i) => (v === 3 || v === 5 ? `d${i}` : null)).filter(Boolean) }] },
        { t: '이름이 힌트라고 말해 줍니다',
          text: '관객이 오래 헤매면 "이름에 답이 다 들어 있다"는 힌트만 줍니다.',
          frames: [{ say: `${ans}장`, at: { ans: on() }, hl: ['ans'] }] },
      ],
      marks: ['ans'],
      mistakes: ['답을 너무 빨리 알려 주면 재미가 없습니다. 여러 번 굴리며 관객이 스스로 알아내게 하세요.', '계산을 틀리면 관객이 영영 못 맞힙니다. 천천히 세세요.'],
      patter: '"이름 속에 답이 있습니다."',
    });
  }

  {
    const objs = {
      sq: { k: 'note', txt: '8 × 8 = 64칸', x: -0.6, z: -0.05, w: 0.75, h: 0.75 },
      rect: note('5 × 13 = 65칸?', 0.55, -0.05, { w: 1.05, h: 0.45 }),
      cut: note('조각 4개: 사다리꼴 2 + 삼각형 2', -0.6, 0.6, { w: 0.95, h: 0.2 }),
      gap: note('대각선을 따라 아주 얇은 틈이 생김', 0.55, 0.45, { w: 1.0, h: 0.2 }),
      fib: note('5, 8, 13: 피보나치 수 → 8×8과 5×13은 1 차이', 0, -0.62, { w: 1.4, h: 0.2 }),
    };
    mindT({
      id: 'sixty-four-sixty-five',
      title: '64칸이 65칸이 되는 종이',
      en: '64 = 65 Paradox',
      cats: ['착시', '수학 원리'],
      level: 1, mins: 15,
      need: '모눈종이(8×8 정사각형), 가위',
      hook: '8 × 8 = 64칸짜리 정사각형을 네 조각으로 잘라 다시 맞추면 5 × 13 = 65칸짜리 직사각형이 됩니다. 한 칸은 어디서 생겼을까요?',
      effect: '모눈종이로 8 × 8 정사각형을 그려 64칸임을 세어 보입니다. 정해진 선을 따라 사다리꼴 두 개와 삼각형 두 개로 자른 뒤, 조각을 다시 맞춰 5 × 13 직사각형을 만듭니다. 칸을 세면 65칸입니다.',
      principle: '"보이지 않는 틈"입니다. 직사각형의 대각선은 사실 완전한 직선이 아닙니다. 조각의 기울기가 3/8과 2/5로 아주 조금 달라서, 대각선을 따라 가늘고 긴 평행사변형 모양의 틈이 생기고 그 넓이가 정확히 1칸입니다. 5, 8, 13이 피보나치 수라서 8 × 8과 5 × 13이 딱 1만큼 차이 나는 것이 비밀입니다.',
      objs,
      show: [
        { say: '8 × 8, 64칸입니다.', at: {} },
        { say: '네 조각으로 잘라…', at: { cut: on() } },
        { say: '다시 맞추면 5 × 13 = 65칸!', at: { cut: { hide: true }, sq: { hide: true }, rect: on() }, hl: ['rect'] },
      ],
      steps: [
        { t: '자르는 선',
          text: '8 × 8을 가로로 5칸과 3칸 위치에서 나눕니다. 위 5칸 부분은 사다리꼴 두 개(밑변 5와 3), 아래 3칸 부분은 직각삼각형 두 개(8 × 3)로 자릅니다.',
          frames: [{ say: '조각 4개', at: { cut: on() }, secret: ['cut'] }] },
        { t: '대각선의 틈',
          text: '다시 맞춘 직사각형의 대각선을 따라 아주 가는 틈이 생깁니다. 조각의 기울기가 서로 조금 다르기 때문이며, 그 틈의 넓이를 모두 더하면 정확히 1칸입니다.',
          tip: '두꺼운 종이로 크게 만들수록 틈이 잘 숨습니다. 관객이 의심하면 대각선에 자를 대 보게 하세요.',
          frames: [{ say: '틈 = 1칸', at: { cut: { hide: true }, sq: { hide: true }, rect: on(), gap: on() }, secret: ['gap'] }] },
        { t: '피보나치 수의 비밀',
          text: '5, 8, 13은 피보나치 수입니다. 이웃한 피보나치 수에서는 가운데 수의 제곱과 양옆 수의 곱이 늘 1 차이가 납니다(8 × 8 = 64, 5 × 13 = 65).',
          frames: [{ say: '1 차이', at: { gap: { hide: true }, fib: on() }, secret: ['fib'] }] },
      ],
      marks: ['rect'],
      mistakes: ['칸이 정확히 맞지 않게 자르면 틈이 눈에 띄게 커집니다. 모눈선을 따라 정확히 자르세요.', '"정말 한 칸이 생겼다"고 끝내면 안 됩니다. 마지막에 틈의 비밀을 꼭 알려 주세요.'],
      patter: '"종이도 가끔 셈을 틀립니다."',
    });
  }

  // ════════ 물건 ════════

  objT({
    id: 'dragon-illusion',
    title: '고개를 돌려도 계속 쳐다보는 종이 용',
    en: 'Dragon Illusion',
    cats: ['착시'],
    level: 1, mins: 20,
    need: '종이 용 도안(인쇄), 가위, 풀',
    hook: '책상 위 종이 용이 관객이 왼쪽으로 가면 왼쪽을, 오른쪽으로 가면 오른쪽을 따라 고개를 돌려 쳐다봅니다. 종이는 꼼짝도 하지 않았습니다.',
    effect: '접어서 세운 종이 용을 책상에 둡니다. 관객이 한쪽 눈을 감고 1~2m 떨어진 곳에서 좌우로 천천히 움직이면, 용의 머리가 관객을 따라 돌아가는 것처럼 보입니다.',
    principle: '"오목한 얼굴 착시"입니다. 용의 얼굴은 사실 안쪽으로 오목하게 접혀 있는데, 뇌는 얼굴은 당연히 볼록하다고 믿어 볼록한 얼굴로 봅니다. 볼록하다고 잘못 본 상태에서 관객이 움직이면, 실제 모양과 반대 방향으로 기울어 보이므로 얼굴이 따라 돌아가는 것처럼 느껴집니다. 한쪽 눈을 감으면 깊이 단서가 줄어 착시가 더 강해집니다.',
    objs: {
      dragon: { k: 'note', txt: '종이 용\n(얼굴이 오목)', x: 0, z: -0.1, w: 0.6, h: 0.5 },
      eye: { k: 'note', txt: '관객 눈', x: -0.8, z: 0.65, w: 0.4, h: 0.2 },
      look: note('← 쳐다봄', -0.45, -0.1, { w: 0.4, h: 0.2 }),
      look2: note('쳐다봄 →', 0.45, -0.1, { w: 0.4, h: 0.2 }),
      why: note('뇌는 얼굴을 늘 볼록하다고 봄', 0, -0.62, { w: 0.95, h: 0.2 }),
    },
    show: [
      { say: '한쪽 눈을 감고 왼쪽으로 가 보세요.', at: { look: on() } },
      { say: '이제 오른쪽으로…', at: { look: { hide: true }, look2: on(), eye: { x: 0.8 } } },
      { say: '용이 계속 당신을 쳐다봅니다!', at: {}, hl: ['dragon'] },
    ],
    steps: [
      { t: '얼굴을 오목하게 접습니다',
        text: '인터넷에서 "드래곤 착시 도안"을 인쇄해 오리고, 얼굴 부분이 안쪽으로 오목하게 들어가도록 접어 세웁니다.',
        frames: [{ say: '오목한 얼굴', at: {}, hl: ['dragon'], secret: ['dragon'] }] },
      { t: '한쪽 눈으로 봅니다',
        text: '관객을 1~2m 떨어뜨리고 한쪽 눈을 감게 합니다. 처음 몇 초는 용이 볼록하게 "튀어나와" 보이도록 기다립니다.',
        tip: '조명은 위에서 비추는 것이 좋습니다. 그림자가 볼록한 얼굴처럼 보이게 도와줍니다.',
        frames: [{ say: '볼록해 보임', at: { why: on() }, secret: ['why'] }] },
      { t: '좌우로 움직입니다',
        text: '관객이 천천히 좌우로 움직이면 용의 머리가 따라 돌아갑니다. 마지막에 손가락으로 오목한 얼굴을 눌러 보게 하면 깜짝 놀랍니다.',
        frames: [{ say: '따라봄', at: { why: { hide: true }, look2: on(), eye: { x: 0.8 } }, hl: ['dragon'] }] },
    ],
    marks: ['dragon'],
    mistakes: ['두 눈으로 가까이 보면 착시가 깨집니다.', '종이가 얇으면 모양이 무너집니다. 도화지에 인쇄하세요.'],
    patter: '"이 용은 손님을 놓치지 않습니다."',
  });
})();
