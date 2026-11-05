// 3D 장면 추가분: 평면으로만 보던 카드 마술 8가지와 소품 마술 18가지.
// 소품 장면은 카드 더미 대신 sc.props()에 소품을 적고, 'prop' 단계로 위치·회전을 바꾼다.
import { CARD_T, Logic, dieRot, dieTop, markOf, nameOf, planner } from './core3d.js';
import { PROP_H } from './props3d.js';

const PI = Math.PI;
const L = () => Logic();

// 소품만 있는 장면의 틀
const propScene = ({ props, plan, ...rest }) => ({
  piles: {},
  start: () => ({}),
  props,
  minR: 1.3,
  marks: [],
  labels: [],
  plan: () => {
    const ev = [];
    const t = {
      set: (say, set, o = {}) => ev.push({ type: 'prop', set, say, ...o }),
      hold: (say, ms = 2000) => ev.push({ type: 'hold', ms, say }),
      view: (name, say) => ev.push({ type: 'view', name, say }),
    };
    plan(t);
    return ev;
  },
  ...rest,
});

// 메모지: 처음에는 숨겨 두고 하나씩 나타나게 한다
const note = (txt, x, z, o = {}) => ({ kind: 'note', txt, x, y: PROP_H.note, z, vis: 0, ...o });
const show = (ids, extra = {}) => Object.fromEntries(ids.map((id) => [id, { vis: 1, ...extra }]));

// ════════ 카드·화투 ════════

function kruskal() {
  const deck = L().kruskalDeck(L().seeded(20261102), 28, 5);
  const p1 = L().kruskalPath(deck, 1);
  const p4 = L().kruskalPath(deck, 4);
  const end = deck[p1[p1.length - 1]];
  const spot = (i, upOn) => ({ id: deck[i], x: -0.99 + (i % 7) * 0.33, z: -0.95 + Math.floor(i / 7) * 0.58, y: CARD_T * (0.5 + i * 0.6) + (upOn ? 0.1 : 0), face: true });
  return {
    piles: { deck: { x: 0, z: 1.7 } },
    start: () => ({ deck: deck.slice() }),
    views: ['top', 'diag', 'side'],
    fit: 1.6,
    fitV: 1.9,
    lookAt: [0, 0, -0.1],
    marks: [end],
    labels: [{ id: end, text: `도착 ${markOf(end)}` }],
    intro: '카드 28장을 앞면으로 일곱 장씩 네 줄 펼칩니다',
    plan: (sc) => {
      const p = planner(sc);
      p.add({ type: 'place', cards: deck.map((_, i) => spot(i)), stagger: 50, dur: 600, say: '카드 28장을 앞면으로 일곱 장씩 네 줄 펼칩니다' });
      p.add({ type: 'hold', ms: 2200, say: 'A는 1, 숫자는 그대로, J·Q·K는 5로 셉니다' });
      p1.forEach((i, k) => p.add({ type: 'place', cards: [spot(i, true)], dur: 600, gap: 300, say: k === 0 ? '첫 번째 사람은 1번째 카드에서 출발해 값만큼 앞으로 셉니다' : `값만큼 앞으로: ${i + 1}번째 카드 (${markOf(deck[i])})` }));
      p.add({ type: 'hold', ms: 2000, say: `첫 번째 사람은 ${markOf(end)}에 도착했습니다` });
      p.add({ type: 'place', cards: p1.map((i) => spot(i)), stagger: 40, dur: 500, say: '들어 올린 카드를 내려놓습니다' });
      p4.forEach((i, k) => p.add({ type: 'place', cards: [spot(i, true)], dur: 600, gap: 300, say: k === 0 ? '두 번째 사람은 4번째 카드에서 출발합니다' : `값만큼 앞으로: ${i + 1}번째 카드 (${markOf(deck[i])})` }));
      p.add({ type: 'hold', ms: 3000, say: `다른 곳에서 출발해도 같은 ${markOf(end)}에 도착합니다` });
      return p.events;
    },
    check: (s) => s.free[end] && s.free[end].y > 0.05 && Object.keys(s.free).length === 28,
  };
}

function magiciansChoice() {
  const trio = ['6C', 'QH', 'KS'];
  const spot = (i, o = {}) => ({ id: trio[i], x: -0.7 + i * 0.7, z: 0.1, face: false, ...o });
  return {
    piles: { deck: { x: 0, z: 1.6 }, out: { x: 1.4, z: -0.9 } },
    start: () => ({ deck: trio.slice() }),
    props: () => ({ pred: note('예언: ♥Q', 0, -0.85, { w: 0.6, h: 0.3, vis: 1 }) }),
    fit: 1.4,
    marks: ['QH'],
    labels: [{ id: 'QH', text: '예언한 ♥Q' }],
    intro: '예언은 하트 퀸입니다. 카드 세 장을 뒷면으로 놓습니다',
    plan: (sc) => {
      const p = planner(sc);
      p.add({ type: 'place', cards: [0, 1, 2].map((i) => spot(i)), stagger: 200, say: '예언은 하트 퀸입니다. 카드 세 장을 뒷면으로 놓습니다' });
      p.add({ type: 'place', cards: [spot(0, { z: 0.35 }), spot(1, { z: 0.35 })], stagger: 150, say: '"두 장을 고르세요." 관객이 6♣와 ♥Q를 고릅니다' });
      p.add({ type: 'take', id: 'KS', to: 'out', say: '고른 두 장에 예언 카드가 있으니, 고르지 않은 K♠를 치웁니다' });
      p.add({ type: 'hold', ms: 1800, say: '"이번에는 한 장을 고르세요." 관객이 6♣를 고릅니다' });
      p.add({ type: 'take', id: '6C', to: 'out', say: '고른 카드가 예언이 아니니 그 카드를 치웁니다' });
      p.add({ type: 'flipCard', ids: ['QH'], say: '남은 카드를 뒤집으면…' });
      p.add({ type: 'hold', ms: 2800, say: '예언한 하트 퀸입니다. 어떤 선택을 해도 여기에 도착합니다' });
      return p.events;
    },
    check: (s) => s.face.QH === true && s.piles.out.length === 2,
  };
}

function fiveCardCode() {
  const hand = ['3S', '10H', 'KD', '7S', '6C'];
  const enc = L().cheneyEncode(hand);
  return {
    piles: { deck: { x: 0, z: 1.6 }, hide: { x: 0, z: -0.85 } },
    start: () => ({ deck: hand.slice() }),
    fit: 1.55,
    marks: [enc.hidden],
    labels: [{ id: enc.hidden, text: `숨긴 카드 ${markOf(enc.hidden)}` }, { id: enc.shown[0], text: '첫 카드', plain: true }],
    intro: '관객이 고른 다섯 장입니다. 조수가 한 장을 숨기고 네 장을 늘어놓습니다',
    plan: (sc) => {
      const p = planner(sc);
      p.add({ type: 'place', cards: hand.map((id, i) => ({ id, x: -1.0 + i * 0.5, z: 0.2, face: true })), stagger: 150, say: '관객이 고른 다섯 장입니다' });
      p.add({ type: 'hold', ms: 2200, say: `같은 무늬 두 장(${markOf(enc.shown[0])}, ${markOf(enc.hidden)}) 중 하나를 숨기고, 하나를 첫 카드로 씁니다` });
      p.add({ type: 'take', id: enc.hidden, to: 'hide', say: `조수는 ${markOf(enc.hidden)}를 뒷면으로 숨깁니다` });
      p.add({ type: 'flipCard', ids: [enc.hidden], say: `조수는 ${markOf(enc.hidden)}를 뒷면으로 숨깁니다` });
      p.add({ type: 'place', cards: enc.shown.map((id, i) => ({ id, x: -0.75 + i * 0.5, z: 0.35, face: true })), stagger: 220, say: '나머지 네 장을 정해진 순서로 늘어놓습니다' });
      p.add({ type: 'hold', ms: 2600, say: `첫 카드 ${markOf(enc.shown[0])}: 숨긴 카드의 무늬이자 기준 숫자입니다` });
      p.add({ type: 'hold', ms: 2800, say: `나머지 세 장의 크기 순서가 ${enc.distance}을 뜻합니다. 기준에서 ${enc.distance}만큼 세면…` });
      p.add({ type: 'flipCard', ids: [enc.hidden], say: '숨긴 카드를 뒤집으면…' });
      p.add({ type: 'hold', ms: 2800, say: `${nameOf(enc.hidden)}입니다` });
      return p.events;
    },
    check: (s) => s.face[enc.hidden] === true && L().cheneyDecode(enc.shown) === enc.hidden,
  };
}

function countStack() {
  const cards = L().RANKS.map((r) => `${r}S`);
  const items = cards.map((id, i) => [id, i + 1]);
  const stack = L().spellStack(items);
  const spot = (i) => ({ x: -1.05 + (i % 7) * 0.35, z: i < 7 ? 0.3 : 1.15, y: CARD_T * (0.5 + i * 0.6), face: true });
  return {
    piles: { hand: { x: 0, y: 0.3, z: -0.75 } },
    start: () => ({ hand: stack.slice() }),
    fit: 1.45,
    fitV: 1.6,
    lookAt: [0, 0.05, 0.2],
    marks: [],
    labels: [],
    intro: '스페이드 13장을 미리 정한 순서로 들고 있습니다',
    plan: (sc) => {
      const p = planner(sc);
      p.add({ type: 'hold', ms: 1800, say: '스페이드 13장을 미리 정한 순서로 들고 있습니다' });
      items.forEach(([, n], i) => {
        const len = p.s.piles.hand.length;
        if (n <= 3) {
          for (let k = 0; k < n; k++) p.add({ type: 'insert', pile: 'hand', at: 'bottom', fast: true, gap: 90, say: `"${['하나', '둘', '셋'][k]}" 한 장씩 아래로` });
        } else if (n % len) {
          p.add({ type: 'toBottom', pile: 'hand', n: n % len, fast: true, say: `${n}까지 세며 한 장씩 아래로 (남은 ${len}장을 돌려 셉니다)` });
        }
        const top = p.s.piles.hand[0];
        p.add({ type: 'place', cards: [{ id: top, ...spot(i) }], dur: 700, gap: 250, say: `다음 카드를 뒤집으면 ${markOf(top)}` });
      });
      p.add({ type: 'hold', ms: 3000, say: 'A부터 K까지 순서대로 나왔습니다' });
      return p.events;
    },
    check: (s) => cards.every((id, i) => s.free[id] && s.free[id].x === spot(i).x && s.free[id].z === spot(i).z && s.face[id]),
  };
}

// 사라지는 카드 (공주 마술): 처음 다섯 장과 나중 네 장은 전혀 다른 카드다
function princess({ first, second, unit }) {
  const fanAt = (list, z) => list.map((id, i) => {
    const k = i - (list.length - 1) / 2;
    return { id, x: k * 0.32, z: z + Math.abs(k) * 0.04, y: CARD_T * (0.5 + i), rotY: -k * 0.12, face: true };
  });
  return {
    piles: { hand: { x: 0, z: 1.5 }, pocket: { x: 1.25, y: 0.05, z: 0.85 }, away: { x: -1.25, y: 0.05, z: 0.85 } },
    start: () => ({ hand: first.slice(), pocket: second.slice() }),
    fit: 1.75,
    marks: [],
    labels: [],
    intro: `${unit} 다섯 장을 보여 주고, 나중에 보여 줄 네 장은 오른쪽 주머니에 숨겨 둡니다`,
    plan: (sc) => {
      const p = planner(sc);
      p.add({ type: 'hold', ms: 2000, say: `나중에 보여 줄 네 장은 오른쪽 주머니에 숨겨 둡니다` });
      p.add({ type: 'place', cards: fanAt(first, 0), stagger: 120, say: `${unit} 다섯 장을 펼쳐 보여 주고, 관객이 한 장을 마음속으로 고릅니다` });
      p.add({ type: 'hold', ms: 2600, say: '관객은 자기가 고른 한 장만 기억합니다' });
      p.add({ type: 'collect', ids: first.slice(), to: 'away', face: false, say: '"한 장을 빼겠습니다." 다섯 장을 모두 주머니에 넣습니다' });
      p.add({ type: 'place', cards: fanAt(second, 0), stagger: 140, say: '꺼내는 것은 숨겨 둔 다른 네 장입니다' });
      p.add({ type: 'hold', ms: 3000, say: '관객의 것만 사라진 것처럼 보이지만, 다섯 장이 모두 바뀌었습니다' });
      return p.events;
    },
    check: (s) => second.every((id) => s.free[id] && s.face[id]) && first.every((id) => s.piles.away.includes(id)),
  };
}

function hwThinkMonth() {
  const bits = L().BINARY_BITS;
  const rows = bits.map((b, k) => L().monthsWithBit(b).map((m) => `H${m}${L().HWATU_KINDS[m][k]}`));
  const month = 7;
  const answer = `H${month}${L().HWATU_KINDS[month][3]}`;
  const all = rows.flat();
  const yes = rows.map((r, k) => (L().monthsWithBit(bits[k]).includes(month) ? k : -1)).filter((k) => k >= 0);
  const spot = (k, i, lifted) => ({ id: rows[k][i], x: -0.85 + i * 0.34, z: -0.9 + k * 0.55, y: CARD_T * (0.5 + i * 0.6) + (lifted ? 0.1 : 0), face: true });
  return {
    piles: { deck: { x: 0, z: 1.7 }, ans: { x: 1.35, z: 1.0 } },
    start: () => ({ deck: all.slice(), ans: [answer] }),
    views: ['top', 'diag', 'side'],
    fit: 1.65,
    fitV: 1.95,
    lookAt: [0.15, 0, -0.1],
    marks: yes.map((k) => rows[k][0]),
    labels: [],
    intro: '첫 패가 1, 2, 4, 8월인 묶음 네 개입니다',
    plan: (sc) => {
      const p = planner(sc);
      rows.forEach((r, k) => p.add({ type: 'place', cards: r.map((_, i) => spot(k, i)), stagger: 80, dur: 600, say: `${bits[k]}월 묶음: 첫 패가 ${bits[k]}월입니다` }));
      p.add({ type: 'hold', ms: 2200, say: `관객이 생각한 달(예: ${month}월)이 있는 묶음을 차례로 묻습니다` });
      yes.forEach((k) => p.add({ type: 'place', cards: [spot(k, 0, true)], dur: 700, say: `${bits[k]}월 묶음에 있다고 합니다. 첫 패 ${bits[k]}을 더합니다` }));
      p.add({ type: 'hold', ms: 2400, say: `${yes.map((k) => bits[k]).join(' + ')} = ${month}` });
      p.add({ type: 'flipCard', ids: [answer], say: `생각한 달은 ${month}월입니다` });
      p.add({ type: 'hold', ms: 2600, say: `생각한 달은 ${month}월입니다` });
      return p.events;
    },
    check: (s) => s.face[answer] === true && yes.reduce((t, k) => t + bits[k], 0) === month,
  };
}

function hwFiveGwang() {
  const gw = ['H1G', 'H3G', 'H12G', 'H8G', 'H11G'];
  const spot = (i) => ({ id: gw[i], x: -1.0 + i * 0.5, z: 0.2, face: false });
  const away = (id, k) => ({ id, x: -0.9 + k * 0.6, z: -0.85, face: true });
  return {
    piles: { deck: { x: 0, z: 1.6 } },
    start: () => ({ deck: gw.slice() }),
    props: () => ({ pred: note('예언: 비광', 1.0, -0.85, { w: 0.6, h: 0.3, vis: 1 }) }),
    fit: 1.5,
    marks: ['H12G'],
    labels: [{ id: 'H12G', text: '비광' }],
    intro: '광 다섯 장을 뒷면으로 놓습니다. 마술사는 비광의 자리만 압니다',
    plan: (sc) => {
      const p = planner(sc);
      p.add({ type: 'place', cards: gw.map((_, i) => spot(i)), stagger: 150, say: '광 다섯 장을 뒷면으로 놓습니다. 마술사는 비광의 자리만 압니다' });
      ['H1G', 'H8G', 'H3G'].forEach((id, k) => p.add({ type: 'place', cards: [away(id, k)], say: `"한 장을 고르세요." ${nameOf(id)} 광을 고르면 "그 패는 치웁니다"` }));
      p.add({ type: 'hold', ms: 2200, say: '"이번에도 고르세요." 관객이 비광을 고르면 "이 패를 남기겠습니다"' });
      p.add({ type: 'place', cards: [away('H11G', 3)], say: '남기기로 한 비광만 두고 나머지를 치웁니다' });
      p.add({ type: 'flipCard', ids: ['H12G'], say: '남은 패를 뒤집으면…' });
      p.add({ type: 'hold', ms: 2800, say: '예언과 같은 비광입니다. 고른 패를 쓸지 치울지는 마술사가 정합니다' });
      return p.events;
    },
    check: (s) => s.face.H12G === true && ['H1G', 'H8G', 'H3G', 'H11G'].every((id) => s.free[id].z === -0.85),
  };
}

// ════════ 동전 ════════

const hand = (side, x, y, z, o = {}) => ({ kind: 'hand', side, x, y, z, ...o });
const coin = (x, z, heads = true, o = {}) => ({ kind: 'coin', x, y: PROP_H.coin, z, rx: heads ? 0 : PI, ...o });

const frenchDrop = () => propScene({
  props: () => ({
    L: hand('L', -0.45, 0.3, 0.15),
    R: hand('R', 0.6, 0.48, 0.1, { rz: PI }),
    coin: { kind: 'coin', x: -0.45, y: 0.44, z: -0.2, rx: PI / 2 },
  }),
  fit: 0.82,
  lookAt: [0.07, 0.32, 0],
  views: ['diag', 'side', 'top'],
  marks: ['coin'],
  labels: [{ id: 'coin', text: '동전' }],
  intro: '왼손 손끝에 동전을 세워 듭니다',
  plan: (t) => {
    t.hold('왼손 손끝에 동전을 세워 듭니다', 1800);
    t.set('오른손이 다가와 동전을 덮습니다', { R: { x: -0.43, y: 0.56, z: -0.08 } }, { dur: 1100 });
    t.set('덮는 순간 왼손이 동전을 놓아 손바닥 안으로 떨어뜨립니다', { coin: { y: 0.35, z: 0.1, rx: 0 }, R: { closed: 1 } }, { dur: 700 });
    t.set('오른손은 동전을 쥔 척 떠나고, 마술사의 눈도 오른손을 따라갑니다', { R: { x: 0.55, y: 0.5, z: 0.05 } }, { dur: 1200 });
    t.set('왼손은 동전을 쥔 채 힘을 빼고 내립니다', { L: { y: 0.22, closed: 1 }, coin: { y: 0.27 } }, { dur: 900 });
    t.hold('관객은 오른손에 동전이 있다고 믿습니다', 2200);
    t.set('오른손을 펴면 비어 있습니다', { R: { closed: 0, rz: 0 } }, { dur: 1000 });
    t.hold('오른손을 펴면 비어 있습니다', 1600);
    t.set('동전은 처음부터 왼손에 있었습니다', { L: { closed: 0, y: 0.3 }, coin: { y: 0.35 } }, { dur: 900 });
    t.hold('동전은 처음부터 왼손에 있었습니다', 2400);
  },
  check: (s) => s.props.coin.x === s.props.L.x && s.props.R.closed === 0 && s.props.L.closed === 0,
});

const classicPalm = () => propScene({
  props: () => ({
    R: hand('R', 0, 0.3, 0),
    coin: { kind: 'coin', x: 0, y: 0.35, z: -0.12, gold: true },
  }),
  fit: 0.55,
  lookAt: [0, 0.27, 0],
  views: ['diag', 'below', 'side'],
  marks: ['coin'],
  labels: [{ id: 'coin', text: '500원' }],
  intro: '손바닥 위에 동전을 올립니다',
  plan: (t) => {
    t.hold('손바닥 위에 동전을 올립니다', 1800);
    t.set('가운데 손가락으로 동전을 손바닥 가운데로 밀어 넣습니다', { coin: { z: 0.03 } }, { dur: 1000 });
    t.set('손을 살짝 오므려 엄지 쪽과 새끼 쪽 두덩 사이에 끼워 잡습니다', { R: { closed: 1 } }, { dur: 900 });
    t.set('손을 뒤집습니다', { R: { rz: PI, closed: 0 }, coin: { y: 0.25, rz: PI } }, { dur: 1300 });
    t.view('below', '아래에서 보면 동전이 손바닥에 붙어 있습니다');
    t.hold('아래에서 보면 동전이 손바닥에 붙어 있습니다', 2400);
    t.view('diag', '관객 쪽에서는 손등만 보입니다. 손가락은 살짝 굽힙니다');
    t.hold('관객 쪽에서는 손등만 보입니다. 손가락은 살짝 굽힙니다', 2200);
    t.set('두덩의 힘을 빼면 동전이 떨어져 나옵니다', { coin: { y: PROP_H.coin, x: 0.08, z: 0.1, rz: 0 } }, { dur: 800 });
    t.hold('두덩의 힘을 빼면 동전이 떨어져 나옵니다', 2200);
  },
  check: (s) => s.props.coin.y === PROP_H.coin && s.props.R.rz === PI,
});

function coinParity() {
  const start = [true, false, false, true, false, true, false];
  const flips = [1, 4, 4, 6, 2];
  const covered = 3;
  const startHeads = start.filter(Boolean).length;
  const state = start.slice();
  flips.forEach((i) => { state[i] = !state[i]; });
  const visible = state.filter((h, i) => h && i !== covered).length;
  const guess = L().coveredIsHeads(startHeads, flips.length, visible);
  const props = { H: hand('R', 1.5, 0.35, 0.3, { rz: PI }) };
  start.forEach((h, i) => { props[`c${i}`] = coin(-0.84 + i * 0.28, 0, h); });
  return propScene({
    props: () => JSON.parse(JSON.stringify(props)),
    fit: 0.98,
    views: ['top', 'diag', 'side'],
    marks: [`c${covered}`],
    intro: `동전 7개, 앞면은 ${startHeads}개(${startHeads % 2 ? '홀수' : '짝수'})입니다. 마술사는 돌아섭니다`,
    plan: (t) => {
      t.hold(`동전 7개, 앞면은 ${startHeads}개(${startHeads % 2 ? '홀수' : '짝수'})입니다. 마술사는 돌아섭니다`, 2400);
      const rx = start.map((h) => (h ? 0 : PI));
      flips.forEach((i, k) => {
        rx[i] += PI;
        t.set(`"뒤집었어요" ${k + 1}번: 마술사는 홀짝만 바꿔 기억합니다 (${(startHeads + k + 1) % 2 ? '홀' : '짝'})`, { [`c${i}`]: { rx: rx[i] } }, { dur: 700, lift: 0.18, gap: 500 });
      });
      t.set('관객이 동전 하나를 손으로 덮습니다', { H: { x: -0.84 + covered * 0.28, y: 0.09, z: 0.05 } }, { dur: 1100 });
      t.hold(`보이는 앞면은 ${visible}개(${visible % 2 ? '홀' : '짝'}). 기대한 홀짝은 ${(startHeads + flips.length) % 2 ? '홀' : '짝'}`, 2800);
      t.hold(`그래서 덮인 동전은 ${guess ? '앞면' : '뒷면'}입니다`, 2200);
      t.set('손을 치우면…', { H: { x: 1.5, y: 0.35, z: 0.3 } }, { dur: 1000 });
      t.hold(`${guess ? '앞면' : '뒷면'}입니다`, 2400);
    },
    check: (s) => {
      const heads = (p) => Math.round(p.rx / PI) % 2 === 0;
      return heads(s.props[`c${covered}`]) === guess;
    },
  });
}

function coinBlindSplit() {
  const start = [false, true, false, false, true, false, false, true, false, false];
  const take = [0, 4, 6];
  const props = {};
  start.forEach((h, i) => { props[`c${i}`] = coin(-0.4 + (i % 5) * 0.3, -0.25 + Math.floor(i / 5) * 0.32, h); });
  return propScene({
    props: () => JSON.parse(JSON.stringify(props)),
    fit: 1.2,
    lookAt: [-0.05, 0, 0],
    views: ['top', 'diag', 'side'],
    marks: take.map((i) => `c${i}`),
    intro: '동전 10개, 앞면은 3개입니다. 마술사는 눈을 감습니다',
    plan: (t) => {
      t.hold('동전 10개, 앞면은 3개입니다. 마술사는 눈을 감습니다', 2400);
      take.forEach((i, k) => t.set('앞면 수와 같은 3개를 아무거나 왼쪽으로 옮깁니다', { [`c${i}`]: { x: -0.95, z: -0.3 + k * 0.3 } }, { dur: 800, lift: 0.1 }));
      t.set('옮긴 3개를 모두 뒤집습니다', Object.fromEntries(take.map((i) => [`c${i}`, { rx: start[i] ? PI : 0 }])), { dur: 900, lift: 0.18, stagger: 200 });
      const headsA = take.filter((i) => !start[i]).length;
      const headsB = start.filter((h, i) => h && !take.includes(i)).length;
      t.hold(`눈을 뜨면 왼쪽 앞면 ${headsA}개, 오른쪽 앞면 ${headsB}개로 같습니다`, 3200);
    },
    check: (s) => {
      const heads = (p) => Math.round(p.rx / PI) % 2 === 0;
      const ids = Object.keys(s.props);
      const left = ids.filter((id) => s.props[id].x < -0.7);
      const right = ids.filter((id) => s.props[id].x >= -0.7);
      return left.length === 3 && left.filter((id) => heads(s.props[id])).length === right.filter((id) => heads(s.props[id])).length;
    },
  });
}

// ════════ 숫자·마음 ════════

// 메모지가 위에서부터 한 줄씩 나타나는 장면
function noteSteps({ lines, intro, env, final, fit = 1.15 }) {
  const props = {};
  lines.forEach(([txt], i) => { props[`n${i}`] = note(txt, 0, -0.75 + i * 0.32, { w: 1.1, h: 0.26 }); });
  if (env) {
    props.env = note('예언', 1.0, -0.75, { w: 0.42, h: 0.28, vis: 1 });
    props.pred = note(env, 1.0, -0.75, { w: 0.42, h: 0.28 });
  }
  return propScene({
    props: () => JSON.parse(JSON.stringify(props)),
    fit: env ? 1.45 : fit,
    fitV: 0.25 + lines.length * 0.2,
    lookAt: [env ? 0.25 : 0, 0, -0.75 + (lines.length - 1) * 0.16],
    views: ['top', 'diag'],
    marks: final ? [`n${lines.length - 1}`, ...(env ? ['pred'] : [])] : [],
    intro,
    plan: (t) => {
      t.hold(intro, 2000);
      lines.forEach(([, say], i) => t.set(say, { [`n${i}`]: { vis: 1 } }, { dur: 700, lift: 0.08, gap: 900 }));
      if (env) t.set('예언을 펼치면…', { env: { vis: 0 }, pred: { vis: 1 } }, { dur: 900, lift: 0.1 });
      t.hold(final || '끝', 2800);
    },
    check: (s) => lines.every((_, i) => s.props[`n${i}`].vis === 1) && (!env || s.props.pred.vis === 1),
  });
}

function num1089() {
  const r = L().trick1089(732);
  return noteSteps({
    intro: '예언을 적어 두고, 관객이 세 자리 수를 정합니다',
    env: '1089',
    lines: [
      ['732', '첫 자리와 끝 자리가 다른 세 자리 수: 732'],
      [`${r.a} − ${r.b} = ${r.diff}`, '뒤집은 수와 비교해 큰 수에서 작은 수를 뺍니다'],
      [`${r.diff} + ${r.diffRev} = ${r.sum}`, '그 답을 뒤집어 더합니다'],
    ],
    final: '예언과 같은 1089입니다',
  });
}

function birthday() {
  const m = 8, d = 15;
  const a = m * 5, b = (a + 6) * 4, c = (b + 9) * 5, code = L().birthdayCode(m, d);
  return noteSteps({
    intro: '관객이 계산기로 생일을 계산합니다. 예: 8월 15일',
    lines: [
      [`${m} × 5 = ${a}`, '태어난 달 × 5'],
      [`(${a} + 6) × 4 = ${b}`, '6을 더하고 4를 곱합니다'],
      [`(${b} + 9) × 5 = ${c}`, '9를 더하고 5를 곱합니다'],
      [`${c} + ${d} = ${code}`, `태어난 날을 더해 ${code}만 알려 줍니다`],
      [`${code} − 165 = ${code - 165}`, '마술사는 165를 뺍니다'],
      [`${m}월 ${d}일`, '앞자리는 달, 뒤 두 자리는 날입니다'],
    ],
    final: `생일은 ${m}월 ${d}일입니다`,
  });
}

function alwaysFive() {
  const x = 7;
  return noteSteps({
    intro: '관객이 마음속으로 숫자 하나를 생각합니다. 예: 7',
    env: '5',
    lines: [
      [`${x} × 2 = ${x * 2}`, '2를 곱하세요'],
      [`${x * 2} + 10 = ${x * 2 + 10}`, '10을 더하세요'],
      [`${x * 2 + 10} ÷ 2 = ${(x * 2 + 10) / 2}`, '2로 나누세요'],
      [`${(x * 2 + 10) / 2} − ${x} = 5`, '처음 생각한 수를 빼세요'],
    ],
    final: '처음 수가 사라져서 답은 언제나 10의 절반, 5입니다',
  });
}

function missingDigit() {
  const n = 4825, m = 5284, diff = m - n;
  return noteSteps({
    intro: '관객이 수를 적고, 같은 숫자를 섞은 수와의 차를 구합니다',
    lines: [
      [`${m} − ${n} = ${diff}`, '섞은 수와의 차는 언제나 9의 배수입니다'],
      ['4 · ○ · 9', '0이 아닌 숫자 하나(5)를 숨기고 나머지를 불러 줍니다'],
      ['4 + 9 = 13 → 1 + 3 = 4', '불러 준 숫자를 더해 한 자리로 줄입니다'],
      ['9 − 4 = 5', '9에서 빼면 숨긴 숫자입니다'],
    ],
    final: '숨긴 숫자는 5입니다',
  });
}

function calendarNine() {
  const first = 3, tl = 9;
  const block = [0, 1, 2, 7, 8, 9, 14, 15, 16].map((k) => tl + k);
  const props = {};
  for (let i = 0; i < 28; i++) {
    const day = first + i;
    props[`d${day}`] = { kind: 'note', txt: String(day), w: 0.24, h: 0.2, x: -0.84 + (i % 7) * 0.28, y: PROP_H.note, z: -0.5 + Math.floor(i / 7) * 0.24 };
  }
  props.sum = note(`${tl + 8} × 9 = ${(tl + 8) * 9}`, 0, 0.62, { w: 0.9, h: 0.24 });
  return propScene({
    props: () => JSON.parse(JSON.stringify(props)),
    fit: 1.05,
    fitV: 0.85,
    lookAt: [0, 0, 0.05],
    views: ['top', 'diag'],
    marks: [`d${tl + 8}`, 'sum'],
    intro: '달력에서 관객이 3×3 네모를 고릅니다',
    plan: (t) => {
      t.hold('달력에서 관객이 3×3 네모를 고릅니다', 2000);
      t.set('이 아홉 날짜입니다', Object.fromEntries(block.map((d) => [`d${d}`, { y: 0.05 }])), { dur: 800, stagger: 60 });
      t.hold(`마술사는 가운데 날짜(${tl + 8}일)만 봅니다`, 2400);
      t.set('가운데 × 9가 아홉 날짜의 합입니다', { sum: { vis: 1 } }, { dur: 800, lift: 0.08 });
      t.hold(`합은 ${(tl + 8) * 9}입니다. 계산기로 더해도 같습니다`, 3000);
    },
    check: (s) => block.every((d) => s.props[`d${d}`].y === 0.05) && s.props.sum.vis === 1,
  });
}

function magicSquare() {
  const N = 52;
  const sq = L().magicSquare(N);
  const special = [[0, 0], [1, 2], [2, 3], [3, 1]];
  const props = {};
  sq.forEach((row, r) => row.forEach((v, c) => { props[`q${r}${c}`] = note(String(v), -0.48 + c * 0.32, -0.48 + r * 0.32, { w: 0.28, h: 0.28 }); }));
  props.n = note(`${N}`, 0.95, -0.48, { w: 0.34, h: 0.3, vis: 1 });
  const order = [...special, ...sq.flatMap((row, r) => row.map((_, c) => [r, c])).filter(([r, c]) => !special.some(([a, b]) => a === r && b === c))];
  return propScene({
    props: () => JSON.parse(JSON.stringify(props)),
    fit: 1.2,
    fitV: 0.85,
    lookAt: [0.2, 0, 0],
    views: ['top', 'diag'],
    marks: special.map(([r, c]) => `q${r}${c}`),
    intro: `관객이 부른 숫자는 ${N}입니다`,
    plan: (t) => {
      t.hold(`관객이 부른 숫자는 ${N}입니다`, 2000);
      order.forEach(([r, c], k) => t.set(k < 4 ? `금색 네 칸만 계산합니다: ${['N−20', 'N−21', 'N−18', 'N−19'][k]} = ${sq[r][c]}` : '나머지 칸은 외워 둔 1~12를 채웁니다', { [`q${r}${c}`]: { vis: 1 } }, { dur: 500, lift: 0.06, gap: k < 4 ? 700 : 120 }));
      t.hold(`가로, 세로, 대각선, 네 귀퉁이의 합이 모두 ${N}입니다`, 3200);
    },
    check: (s) => Object.keys(s.props).every((id) => s.props[id].vis === 1),
  });
}

function ageCards() {
  const cards = L().ageCards();
  const yes = [1, 2, 8, 16];
  const props = {};
  cards.forEach((c, k) => { props[`a${k}`] = note(`${c[0]}\n${c.slice(1, 4).join(' ')} …`, -0.6 + (k % 3) * 0.6, -0.35 + Math.floor(k / 3) * 0.45, { w: 0.5, h: 0.36, vis: 1 }); });
  props.age = note('27', 0, 0.55, { w: 0.4, h: 0.3 });
  return propScene({
    props: () => JSON.parse(JSON.stringify(props)),
    fit: 1.0,
    fitV: 0.85,
    views: ['top', 'diag'],
    marks: ['age'],
    intro: '1~63이 나뉘어 적힌 카드 여섯 장입니다',
    plan: (t) => {
      t.hold('1~63이 나뉘어 적힌 카드 여섯 장입니다. 첫 숫자는 1, 2, 4, 8, 16, 32입니다', 2600);
      t.set('관객이 나이가 적힌 카드를 골라 앞으로 냅니다', Object.fromEntries(cards.map((c, k) => [k, c[0]]).filter(([, v]) => yes.includes(v)).map(([k]) => [`a${k}`, { y: 0.06, z: props[`a${k}`].z + 0.06 }])), { dur: 900, stagger: 150 });
      t.hold(`고른 카드의 첫 숫자를 더합니다: ${yes.join(' + ')}`, 2600);
      t.set(`나이는 ${yes.reduce((a, b) => a + b, 0)}살입니다`, { age: { vis: 1 } }, { dur: 800, lift: 0.08 });
      t.hold(`나이는 ${yes.reduce((a, b) => a + b, 0)}살입니다`, 2600);
    },
    check: (s) => s.props.age.vis === 1 && yes.reduce((a, b) => a + b, 0) === 27,
  });
}

const die = (v, x, z, o = {}) => ({ kind: 'die', x, y: PROP_H.die, z, ...dieRot(v), ...o });

function diceStack() {
  const tops = [5, 3, 2];
  const hidden = L().diceHiddenSum(tops[0]);
  return propScene({
    props: () => ({
      d0: die(tops[0], -0.6, 0.3), d1: die(tops[1], 0, 0.45), d2: die(tops[2], 0.6, 0.25),
      h0: note(`${7 - tops[0]}`, -0.55, 0.55, { w: 0.34, h: 0.22 }),
      h1: note(`${tops[1]} + ${7 - tops[1]}`, 0, 0.55, { w: 0.4, h: 0.22 }),
      h2: note(`${tops[2]} + ${7 - tops[2]}`, 0.55, 0.55, { w: 0.4, h: 0.22 }),
      total: note(`21 − ${tops[0]} = ${hidden}`, 0, -0.55, { w: 0.8, h: 0.26 }),
    }),
    fit: 1.05,
    lookAt: [0, 0.15, 0],
    views: ['diag', 'side', 'top'],
    marks: ['d0', 'total'],
    labels: [{ id: 'd0', text: `맨 위 ${tops[0]}` }],
    intro: '관객이 주사위 세 개를 굴렸습니다',
    plan: (t) => {
      t.hold('관객이 주사위 세 개를 굴렸습니다', 1600);
      t.set('탑으로 쌓습니다', { d2: { x: 0, z: 0 } }, { dur: 800, lift: 0.15 });
      t.set('탑으로 쌓습니다', { d1: { x: 0, z: 0, y: PROP_H.die * 3 } }, { dur: 800, lift: 0.15 });
      t.set('탑으로 쌓습니다', { d0: { x: 0, z: 0, y: PROP_H.die * 5 } }, { dur: 800, lift: 0.15 });
      t.hold(`보이는 것은 맨 위 ${tops[0]}뿐입니다. 맞닿은 다섯 면은 숨어 있습니다`, 2400);
      t.set('마주 보는 면의 합은 7이므로 숨은 합은 21 − 맨 위', { total: { vis: 1 } }, { dur: 800, lift: 0.08 });
      t.hold(`숨은 다섯 면의 합은 ${hidden}입니다`, 2400);
      t.set('탑을 허물어 숨은 면을 더해 봅니다', { d0: { x: -0.55, y: PROP_H.die, z: 0.25 }, d1: { x: 0, y: PROP_H.die, z: 0.25 }, d2: { x: 0.55, z: 0.25 } }, { dur: 1000, lift: 0.15, stagger: 150 });
      t.set(`${7 - tops[0]} + ${tops[1]} + ${7 - tops[1]} + ${tops[2]} + ${7 - tops[2]} = ${hidden}`, show(['h0', 'h1', 'h2']), { dur: 800, stagger: 150 });
      t.hold(`${7 - tops[0]} + ${tops[1]} + ${7 - tops[1]} + ${tops[2]} + ${7 - tops[2]} = ${hidden}`, 3000);
    },
    check: (s) => dieTop(s.props.d0) === tops[0] && s.props.total.vis === 1 && (7 - tops[0]) + 7 + 7 === hidden,
  });
}

function diceSum() {
  const first = [4, 2, 6];
  const again = 3;
  const total = first.reduce((a, b) => a + b, 0) + (7 - first[0]) + again;
  return propScene({
    props: () => ({
      d0: die(first[0], -0.45, 0), d1: die(first[1], 0, 0), d2: die(first[2], 0.45, 0),
      s1: note(`${first.join(' + ')} = ${first.reduce((a, b) => a + b, 0)}`, -0.5, -0.55, { w: 0.7, h: 0.22 }),
      s2: note(`+ 바닥 ${7 - first[0]}`, 0.35, -0.55, { w: 0.55, h: 0.22 }),
      s3: note(`+ 다시 굴린 ${again} = ${total}`, -0.1, -0.85, { w: 0.95, h: 0.22 }),
      m: note(`${again} + ${first[1]} + ${first[2]} + 7 = ${total}`, 0, 0.6, { w: 1.1, h: 0.26 }),
    }),
    fit: 1.05,
    fitV: 0.95,
    views: ['diag', 'top', 'side'],
    marks: ['m'],
    labels: [{ id: 'd0', text: '관객이 고른 주사위' }],
    intro: '마술사가 돌아선 사이 관객이 주사위 세 개를 굴립니다',
    plan: (t) => {
      t.set('관객이 세 윗면을 더합니다', { s1: { vis: 1 } }, { dur: 700 });
      t.set(`아무 주사위나 들어 바닥 면(${7 - first[0]})도 더합니다`, { d0: { y: 0.35, ...dieRot(7 - first[0]), rx: dieRot(7 - first[0]).rx } }, { dur: 1100 });
      t.set(`아무 주사위나 들어 바닥 면(${7 - first[0]})도 더합니다`, { s2: { vis: 1 } }, { dur: 600 });
      const r = dieRot(again);
      t.set('그 주사위를 다시 굴립니다', { d0: { y: PROP_H.die, rx: r.rx + 4 * PI, rz: r.rz + 2 * PI, x: -0.5 } }, { dur: 1300, lift: 0.3 });
      t.set('새 윗면도 더해 합계만 기억합니다', { s3: { vis: 1 } }, { dur: 700 });
      t.hold('마술사는 돌아서서 지금 보이는 세 윗면에 7을 더합니다', 2400);
      t.set(`${again} + ${first[1]} + ${first[2]} + 7 = ${total}`, { m: { vis: 1 } }, { dur: 800, lift: 0.08 });
      t.hold(`합계는 ${total}입니다`, 2800);
    },
    check: (s) => dieTop(s.props.d0) + dieTop(s.props.d1) + dieTop(s.props.d2) + 7 === total,
  });
}

// ════════ 생활 도구 ════════

const bandJump = () => propScene({
  props: () => ({
    H: hand('R', 0, 0.38, 0, { rx: PI / 2 }),
    B: { kind: 'band', r: 0.075, x: -0.07, y: 0.52, z: 0, rx: PI / 2 },
  }),
  fit: 0.45,
  lookAt: [0, 0.48, 0],
  views: ['diag', 'side', 'top'],
  marks: ['B'],
  labels: [{ id: 'B', text: '고무줄' }],
  intro: '검지와 가운데 손가락 밑동에 고무줄을 겁니다',
  plan: (t) => {
    t.hold('검지와 가운데 손가락 밑동에 고무줄을 겁니다', 2200);
    t.view('top', '주먹을 쥘 때 고무줄을 손바닥 쪽으로 당겨 늘립니다');
    t.set('주먹을 쥘 때 고무줄을 손바닥 쪽으로 당겨 늘립니다', { B: { x: 0, z: 0.08, s: 1.6 } }, { dur: 1000 });
    t.set('네 손가락 끝을 모두 고무줄 안에 넣으며 주먹을 쥡니다', { H: { closed: 1 }, B: { y: 0.46 } }, { dur: 1000 });
    t.view('diag', '손등 쪽에서는 두 손가락에만 걸린 것처럼 보입니다');
    t.hold('손등 쪽에서는 두 손가락에만 걸린 것처럼 보입니다', 2200);
    t.set('손가락을 펴면 고무줄이 약지와 새끼손가락으로 건너갑니다', { H: { closed: 0 }, B: { x: 0.07, y: 0.52, z: 0, s: 1 } }, { dur: 800, lift: 0.04 });
    t.hold('손가락을 펴면 고무줄이 약지와 새끼손가락으로 건너갑니다', 2600);
  },
  check: (s) => s.props.B.x > 0 && s.props.H.closed === 0,
});

const rubberPencil = () => propScene({
  props: () => ({
    P: { kind: 'pencil', x: 0, y: 0.42, z: 0 },
    H: hand('R', 0.32, 0.38, 0.05, { closed: 1, ry: -PI / 2 }),
  }),
  fit: 0.6,
  lookAt: [0.05, 0.4, 0],
  views: ['side', 'diag', 'top'],
  intro: '연필 끝에서 3분의 1쯤을 엄지와 검지로 느슨하게 잡습니다',
  plan: (t) => {
    t.hold('연필 끝에서 3분의 1쯤을 엄지와 검지로 느슨하게 잡습니다', 2200);
    for (let k = 0; k < 10; k++) {
      const up = k % 2 === 0;
      t.set('손목으로 위아래로 작게 흔들면 연필이 손가락 사이에서 시소처럼 흔들립니다', { H: { y: up ? 0.42 : 0.34 }, P: { y: up ? 0.44 : 0.4, rz: up ? -0.32 : 0.32 } }, { dur: 200, gap: 0 });
    }
    t.set('멈추면 평범한 연필입니다', { H: { y: 0.38 }, P: { y: 0.42, rz: 0 } }, { dur: 600 });
    t.hold('흔들리는 끝과 손의 움직임이 겹쳐 눈에는 연필이 휘어 보입니다', 2800);
  },
  check: (s) => s.props.P.rz === 0,
});

function threeCups() {
  const X = [-0.45, 0, 0.45];
  const cupY = PROP_H.cup;
  return propScene({
    props: () => ({ c0: { kind: 'cup', x: X[0], y: cupY, z: 0 }, c1: { kind: 'cup', x: X[1], y: cupY, z: 0, rx: PI }, c2: { kind: 'cup', x: X[2], y: cupY, z: 0 } }),
    fit: 1.0,
    lookAt: [0, 0.12, 0],
    views: ['diag', 'side', 'top'],
    intro: '가운데 컵만 바로 서 있고 양쪽은 엎어져 있습니다. 엎어진 컵은 2개(짝수)',
    plan: (t) => {
      const rx = [0, PI, 0];
      const flip = (i, j, say) => {
        rx[i] += PI;
        rx[j] += PI;
        t.set(say, { [`c${i}`]: { rx: rx[i] }, [`c${j}`]: { rx: rx[j] } }, { dur: 900, lift: 0.3, gap: 500 });
      };
      t.hold('가운데 컵만 바로 서 있고 양쪽은 엎어져 있습니다. 엎어진 컵은 2개(짝수)', 2600);
      const sol = L().cupsSolution([false, true, false]);
      sol.forEach(([i, j], k) => flip(i, j, `${k + 1}번째: ${i + 1}번과 ${j + 1}번 컵을 함께 뒤집습니다`));
      t.hold('세 번 만에 모두 바로 섰습니다', 2000);
      rx[1] += PI;
      t.set('"처음처럼 놓겠습니다" 하며 가운데 컵만 엎습니다. 엎어진 컵은 1개(홀수)', { c1: { rx: rx[1] } }, { dur: 900, lift: 0.3 });
      t.hold('관객 차례입니다. 처음과 같아 보이지만 반대입니다', 2400);
      flip(0, 1, '관객이 두 개를 뒤집어도 엎어진 컵은 여전히 홀수');
      flip(1, 2, '또 뒤집어도 홀수');
      flip(0, 2, '세 번째에도 홀수. 모두 바로 세울 수 없습니다');
      t.hold('두 개씩 뒤집으면 엎어진 컵 수의 홀짝은 바뀌지 않습니다', 3000);
    },
    check: (s) => ['c0', 'c1', 'c2'].filter((id) => Math.round(s.props[id].rx / PI) % 2 === 0).length % 2 === 1,
  });
}

function cupsBall() {
  const X = [-0.5, 0, 0.5];
  const cy = PROP_H.cup;
  return propScene({
    props: () => ({
      c0: { kind: 'cup', x: X[0], y: cy, z: 0 }, c1: { kind: 'cup', x: X[1], y: cy, z: 0 }, c2: { kind: 'cup', x: X[2], y: cy, z: 0 },
      b1: { kind: 'ball', x: 0.35, y: PROP_H.ball, z: 0.45 },
      b2: { kind: 'ball', x: 0, y: PROP_H.ball, z: 0 },
    }),
    fit: 1.05,
    lookAt: [0, 0.25, 0],
    views: ['diag', 'side', 'below'],
    marks: ['b2'],
    labels: [{ id: 'b2', text: '숨긴 공' }, { id: 'b1', text: '보이는 공', plain: true }],
    intro: '가운데 컵 안에는 공 하나가 미리 숨어 있습니다',
    plan: (t) => {
      t.hold('가운데 컵 안에는 공 하나가 미리 숨어 있습니다', 2400);
      t.set('보이는 공을 가운데 컵 위에 올립니다', { b1: { x: 0, y: 0.32 + PROP_H.ball, z: 0 } }, { dur: 1000, lift: 0.2 });
      t.set('오른쪽 컵을 그 위에 겹쳐 덮습니다', { c2: { x: 0, y: cy + 0.11 } }, { dur: 1100, lift: 0.3 });
      t.view('side', '옆에서 보면 공은 두 컵 사이에 갇혀 있습니다');
      t.hold('옆에서 보면 공은 두 컵 사이에 갇혀 있습니다', 2400);
      t.view('diag', '톡 두드리고 두 컵을 함께 들어 올립니다');
      t.set('톡 두드리고 두 컵을 함께 들어 올립니다', { c1: { y: cy + 0.5 }, c2: { y: cy + 0.61 }, b1: { y: 0.32 + PROP_H.ball + 0.5 } }, { dur: 1300 });
      t.hold('숨겨 둔 공이 드러나서, 공이 컵을 뚫고 내려간 것처럼 보입니다', 3000);
    },
    check: (s) => s.props.c1.y > 0.5 && s.props.b2.y === PROP_H.ball && s.props.b1.y > 0.8,
  });
}

const linkingClips = () => propScene({
  props: () => ({
    bill: { kind: 'bill', x: 0, y: PROP_H.bill, z: 0 },
    k1: { kind: 'clip', x: -0.35, y: PROP_H.clip, z: 0.45, s: 1.6 },
    k2: { kind: 'clip', x: 0.35, y: PROP_H.clip, z: 0.45, s: 1.6 },
  }),
  fit: 0.85,
  lookAt: [0, 0.15, 0],
  views: ['diag', 'top', 'side'],
  marks: ['k1', 'k2'],
  intro: '지폐 한 장과 클립 두 개입니다',
  plan: (t) => {
    t.hold('지폐 한 장과 클립 두 개입니다', 1800);
    t.set('지폐를 세워 S자로 접습니다', { bill: { y: 0.2, rx: PI / 2, s: 0.55 } }, { dur: 1100 });
    t.set('각 클립이 서로 다른 두 겹을 물도록 꽂습니다', { k1: { x: -0.08, y: 0.38, z: 0.01, rx: 0 }, k2: { x: 0.08, y: 0.38, z: -0.01, rx: 0 } }, { dur: 1000, stagger: 200, lift: 0.1 });
    t.hold('위에서 보면 S자의 바깥 두 겹씩을 각각 물고 있습니다', 2200);
    t.set('양 끝을 잡고 홱 당깁니다', { bill: { s: 1 }, k1: { x: -0.02, y: 0.7, rz: 1.2 }, k2: { x: 0.03, y: 0.75, rz: -1.2 } }, { dur: 600 });
    t.set('클립이 떨어지면 서로 걸려 있습니다', { bill: { y: PROP_H.bill, rx: 0, z: -0.2 }, k1: { x: -0.04, y: 0.006, z: 0.38, rx: 0, rz: 0, ry: 0.5 }, k2: { x: 0.05, y: 0.014, z: 0.4, rx: 0, rz: 0, ry: -0.6 } }, { dur: 900 });
    t.hold('클립이 떨어지면 서로 걸려 있습니다', 2800);
  },
  check: (s) => Math.abs(s.props.k1.x - s.props.k2.x) < 0.1 && s.props.bill.s === 1,
});

// key → 장면을 만드는 함수 (처음 열 때 만든다)
export const MORE = {
  kruskal3d: kruskal,
  magchoice: magiciansChoice,
  fivecard: fiveCardCode,
  countstack: countStack,
  princess: () => princess({ first: ['KS', 'QH', 'JC', 'KD', 'QC'], second: ['KC', 'QD', 'JS', 'QS'], unit: '그림 카드' }),
  hwvanish: () => princess({ first: ['H2Y', 'H4Y', 'H6Y', 'H9Y', 'H10Y'], second: ['H5Y', 'H7Y', 'H8Y', 'H12Y'], unit: '열끗 패' }),
  hwthinkmonth: hwThinkMonth,
  hwfivegwang: hwFiveGwang,
  frenchdrop: frenchDrop,
  classicpalm: classicPalm,
  coinparity: coinParity,
  coinsplit: coinBlindSplit,
  num1089,
  birthday,
  alwaysfive: alwaysFive,
  missingdigit: missingDigit,
  calendar: calendarNine,
  magicsquare: magicSquare,
  agecards: ageCards,
  dicestack: diceStack,
  dicesum: diceSum,
  bandjump: bandJump,
  rubberpencil: rubberPencil,
  threecups: threeCups,
  cupsball: cupsBall,
  linkingclips: linkingClips,
};
