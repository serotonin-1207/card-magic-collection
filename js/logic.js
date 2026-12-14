// 마술의 수학·절차를 그대로 계산하는 순수 함수. 앱과 tests/verify-tricks.mjs가 함께 쓴다.
(function () {
  const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
  const SUITS = ['C', 'D', 'H', 'S']; // 피치-체니 순서: 클럽 < 다이아 < 하트 < 스페이드

  const fullDeck = () => SUITS.flatMap((s) => RANKS.map((r) => r + s));
  const rankOf = (id) => id.slice(0, -1);
  const suitOf = (id) => id.slice(-1);
  const rankIndex = (id) => RANKS.indexOf(rankOf(id)); // A=0 … K=12

  // 시드를 주면 항상 같은 결과가 나오는 난수 (mulberry32)
  function seeded(seed) {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffle(list, rng = Math.random) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // ── 21장의 예언 ──────────────────────────────
  const columns21 = (deck) => {
    const cols = [[], [], []];
    deck.forEach((c, i) => cols[i % 3].push(c));
    return cols;
  };

  // chosen: 고른 카드가 있는 열(0~2). 그 열을 가운데에 끼워 다시 모은다.
  function gather21(deck, chosen) {
    const cols = columns21(deck);
    const others = [0, 1, 2].filter((i) => i !== chosen);
    return [...cols[others[0]], ...cols[chosen], ...cols[others[1]]];
  }

  // ── 네 장의 에이스 ───────────────────────────
  // piles: 각 더미(앞쪽이 맨 위). 맨 오른쪽 더미 위에 모을 카드가 더미 수만큼. 단계마다 상태를 남긴다.
  function fourAces(piles) {
    const state = piles.map((p) => p.slice());
    const snaps = [];
    const snap = (pile, kind) => snaps.push({ pile, kind, piles: state.map((p) => p.slice()) });
    const others = piles.length - 1;
    state.forEach((_, i) => {
      state[i] = [...state[i].slice(others), ...state[i].slice(0, others)];
      snap(i, 'under');
      state.forEach((__, j) => {
        if (j !== i) state[j].unshift(state[i].shift());
      });
      snap(i, 'deal');
    });
    return snaps;
  }

  // ── 오버핸드 셔플 ────────────────────────────
  // 맨 위 한 장을 먼저 떨어뜨리고 나머지를 덩어리로 얹으면 그 카드는 맨 아래로 간다.
  function overhandPeelTop(deck, chunk = 4) {
    const snaps = [];
    let right = deck.slice(1);
    let left = [deck[0]];
    snaps.push({ left: left.slice(), right: right.slice() });
    while (right.length) {
      left = [...right.slice(0, chunk), ...left];
      right = right.slice(chunk);
      snaps.push({ left: left.slice(), right: right.slice() });
    }
    return snaps;
  }

  // 위에서부터 덩어리로 떨어뜨리고 마지막 keep장은 한 번에 맨 위에 얹는다.
  function overhandRunToLast(deck, keep = 1, chunk = 4) {
    const snaps = [];
    let right = deck.slice();
    let left = [];
    while (right.length > keep) {
      const n = Math.min(chunk, right.length - keep);
      left = [...right.slice(0, n), ...left];
      right = right.slice(n);
      snaps.push({ left: left.slice(), right: right.slice() });
    }
    left = [...right, ...left];
    snaps.push({ left: left.slice(), right: [] });
    return snaps;
  }

  // ── 시계 마술 ────────────────────────────────
  // n장을 먼저 빼고, 12장을 뒤집어 쌓아 되돌린 뒤, 위에서 12장을 시계 1~12시에 놓는다.
  function clock(deck, n) {
    const rest = deck.slice(n);
    const pile = rest.slice(0, 12).reverse();
    const again = [...pile, ...rest.slice(12)];
    return { positions: again.slice(0, 12), hour: n, card: again[n - 1] };
  }

  // ── 13까지 세는 더미 ─────────────────────────
  // 바닥 카드 값부터 13까지 세며 쌓는다. 더미 한 개의 장수는 14 - 값.
  const pileValue = (id) => rankIndex(id) + 1;

  function makePiles(deck) {
    const piles = [];
    let i = 0;
    while (i < deck.length) {
      const size = 14 - pileValue(deck[i]);
      if (i + size > deck.length) break;
      piles.push(deck.slice(i, i + size));
      i += size;
    }
    return { piles, leftover: deck.slice(i) };
  }

  const thirdPileValue = (remaining, a, b) => remaining - 10 - a - b;

  // ── 쿠르스칼 카운트 ──────────────────────────
  const kruskalValue = (id) => {
    const i = rankIndex(id);
    return i >= 10 ? 5 : i + 1;
  };

  function kruskalPath(deck, start) {
    const path = [];
    let i = start - 1;
    while (i < deck.length) {
      path.push(i);
      i += kruskalValue(deck[i]);
    }
    return path;
  }

  const kruskalEnd = (deck, start) => {
    const p = kruskalPath(deck, start);
    return p[p.length - 1];
  };

  // 시작 위치 1~starts가 모두 같은 카드에서 끝나는 배열을 찾는다.
  function kruskalDeck(rng = Math.random, length = 52, starts = 10) {
    const base = fullDeck();
    for (let tries = 0; tries < 200000; tries++) {
      const deck = shuffle(base, rng).slice(0, length);
      const end = kruskalEnd(deck, 1);
      let same = true;
      for (let s = 2; s <= starts; s++) {
        if (kruskalEnd(deck, s) !== end) { same = false; break; }
      }
      if (same) return deck;
    }
    throw new Error('수렴 배열을 찾지 못했습니다');
  }

  // ── 마지막 남은 한 장 (다운 언더) ────────────
  function downUnder(deck) {
    const hand = deck.slice();
    const snaps = [];
    const table = [];
    while (hand.length > 1) {
      table.unshift(hand.shift());
      hand.push(hand.shift());
      snaps.push({ hand: hand.slice(), table: table.slice() });
    }
    return { snaps, last: hand[0] };
  }

  // ── 피치-체니 5장 ────────────────────────────
  const ORDER_CODES = { LMH: 1, LHM: 2, MLH: 3, MHL: 4, HLM: 5, HML: 6 };
  const cardOrder = (id) => rankIndex(id) * 4 + SUITS.indexOf(suitOf(id));

  function cheneyEncode(hand) {
    const bySuit = {};
    hand.forEach((c) => (bySuit[suitOf(c)] = bySuit[suitOf(c)] || []).push(c));
    const pair = Object.values(bySuit).find((g) => g.length >= 2);
    let [a, b] = pair;
    // 시계 방향 거리가 1~6이 되도록 보여줄 카드 a, 숨길 카드 b를 정한다
    let d = (rankIndex(b) - rankIndex(a) + 13) % 13;
    if (d > 6) { [a, b] = [b, a]; d = 13 - d; }
    const rest = hand.filter((c) => c !== a && c !== b).sort((x, y) => cardOrder(x) - cardOrder(y));
    const [L, M, H] = rest;
    const code = Object.keys(ORDER_CODES).find((k) => ORDER_CODES[k] === d);
    const pick = { L, M, H };
    return { hidden: b, shown: [a, ...code.split('').map((k) => pick[k])], distance: d };
  }

  function cheneyDecode(shown) {
    const [first, ...rest] = shown;
    const sorted = rest.slice().sort((x, y) => cardOrder(x) - cardOrder(y));
    const code = rest.map((c) => 'LMH'[sorted.indexOf(c)]).join('');
    const d = ORDER_CODES[code];
    return RANKS[(rankIndex(first) + d) % 13] + suitOf(first);
  }

  // ── 빨강 검정 짝 (길브레스 원리) ─────────────
  const isRed = (id) => suitOf(id) === 'H' || suitOf(id) === 'D';

  // 위에서 k장을 한 장씩 내려놓아(순서 뒤집힘) 두 덩어리를 한 번 리플한다. 앞쪽이 맨 위.
  function gilbreath(deck, k, rng = Math.random) {
    const a = deck.slice(0, k).reverse();
    const b = deck.slice(k);
    const fromBottom = [];
    let i = a.length - 1;
    let j = b.length - 1;
    while (i >= 0 || j >= 0) {
      const takeA = j < 0 || (i >= 0 && rng() < 0.5);
      fromBottom.push(takeA ? a[i--] : b[j--]);
    }
    return fromBottom.reverse();
  }

  // ── 세 칸씩 도는 덱 (시 스테빈스 배열) ───────
  const STEBBINS_SUITS = ['C', 'H', 'S', 'D'];

  function stebbinsDeck() {
    return Array.from({ length: 52 }, (_, i) => RANKS[(i * 3) % 13] + STEBBINS_SUITS[i % 4]);
  }

  // 맨 아래 카드를 보면 맨 위 카드를 알 수 있다.
  const stebbinsNext = (id) => RANKS[(rankIndex(id) + 3) % 13] + STEBBINS_SUITS[(STEBBINS_SUITS.indexOf(suitOf(id)) + 1) % 4];

  const cut = (deck, at) => [...deck.slice(at), ...deck.slice(0, at)];

  // ── 뒤섞인 앞뒤 (허머 원리) ──────────────────
  // packet: {id, up} 목록. 맨 위 두 장을 한 덩어리로 뒤집는다.
  const flipTopTwo = (packet) => [
    { ...packet[1], up: !packet[1].up },
    { ...packet[0], up: !packet[0].up },
    ...packet.slice(2),
  ];
  // 짝수 번째 카드만 뒤집는다.
  const flipEverySecond = (packet) => packet.map((c, i) => (i % 2 === 1 ? { ...c, up: !c.up } : c));

  // ── 화투 ─────────────────────────────────────
  const HWATU_KINDS = {
    1: 'GTPQ', 2: 'YTPQ', 3: 'GTPQ', 4: 'YTPQ', 5: 'YTPQ', 6: 'YTPQ',
    7: 'YTPQ', 8: 'GYPQ', 9: 'YTPQ', 10: 'YTPQ', 11: 'GPQR', 12: 'GYTP',
  };

  const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);
  const hwatuDeck = () => MONTHS.flatMap((m) => HWATU_KINDS[m].split('').map((k) => `H${m}${k}`));
  const monthOf = (id) => Number(/^H(\d+)/.exec(id)[1]);
  const nextMonth = (m) => (m % 12) + 1;

  // 1월부터 12월까지 도는 순서로 48장을 쌓는다.
  const cycleDeck = () => [0, 1, 2, 3].flatMap((round) => MONTHS.map((m) => `H${m}${HWATU_KINDS[m][round]}`));

  // 바닥 패의 달부터 12까지 세며 쌓는다. 더미 한 개의 장수는 13 - 달.
  function makeMonthPiles(deck) {
    const piles = [];
    let i = 0;
    while (i < deck.length) {
      const size = 13 - monthOf(deck[i]);
      if (i + size > deck.length) break;
      piles.push(deck.slice(i, i + size));
      i += size;
    }
    return { piles, leftover: deck.slice(i) };
  }

  const thirdMonth = (remaining, a, b) => remaining - 9 - a - b;

  // 생각한 달 맞히기: 묶음 네 개의 첫 값은 1, 2, 4, 8이다.
  const BINARY_BITS = [1, 2, 4, 8];
  const monthsWithBit = (bit) => MONTHS.filter((m) => m & bit);
  const sumAnswers = (answers) => answers.reduce((sum, yes, i) => sum + (yes ? BINARY_BITS[i] : 0), 0);

  // 마술사의 선택 규칙으로 후보를 줄인다. 어떤 선택에도 마지막은 target인지 전부 따져 본다.
  function equivoqueAlwaysEnds(cards, target) {
    if (cards.length === 1) return cards[0] === target;
    return cards.every((picked) => {
      // 예언 패를 고르면 그 패만 남기고, 다른 패를 고르면 그 패를 치운다.
      const rest = picked === target ? [target] : cards.filter((c) => c !== picked);
      return equivoqueAlwaysEnds(rest, target);
    });
  }

  // ── 이름을 부르면 나오는 패 (스펠링 배열) ─────
  // items: [카드, 셀 수] 목록. 셀 수만큼 맨 위 카드를 한 장씩 맨 아래로 보낸 뒤 맨 위 카드를 뒤집으면
  // 그 카드가 나오도록 쌓는 순서를 거꾸로 계산한다.
  function spellStack(items) {
    const slots = items.map((_, i) => i);
    const stack = new Array(items.length);
    items.forEach(([id, count]) => {
      for (let k = 0; k < count; k++) slots.push(slots.shift());
      stack[slots.shift()] = id;
    });
    return stack;
  }
  // 쌓은 순서대로 실제로 해 보고 나온 카드 목록과 단계별 상태를 돌려준다.
  function spellDeal(stack, counts) {
    const hand = stack.slice();
    const out = [];
    const snaps = [];
    counts.forEach((count) => {
      for (let k = 0; k < count; k++) hand.push(hand.shift());
      out.push(hand.shift());
      snaps.push({ hand: hand.slice(), out: out.slice() });
    });
    return { out, snaps };
  }

  // ── 27장 원하는 자리 (제르곤 원리) ───────────
  // 세 열로 돌려 놓고, 고른 열을 place(0 맨 위, 1 가운데, 2 맨 아래) 자리에 넣어 모은다.
  function gatherAt(deck, chosen, place) {
    const cols = columns21(deck);
    const others = [0, 1, 2].filter((i) => i !== chosen);
    const order = others.slice();
    order.splice(place, 0, chosen);
    return order.flatMap((i) => cols[i]);
  }
  // 원하는 자리 n(1~27)을 만드는 세 번의 자리: n−1을 3진법으로 쓴 각 자리(첫 번째가 일의 자리)
  const gergonnePlaces = (n) => [0, 1, 2].map((k) => Math.floor((n - 1) / 3 ** k) % 3);

  // ── 10~19의 비밀 ─────────────────────────────
  // n장(10~19)을 한 장씩 내려놓고, 두 자릿수의 합만큼 그 더미에서 다시 센다. 마지막 장을 돌려준다.
  function tenToNineteen(deck, n) {
    const dealt = deck.slice(0, n).reverse();
    const s = Math.floor(n / 10) + (n % 10);
    return dealt[s - 1];
  }

  // ── 깊이 자르기 강제 ─────────────────────────
  // packet: {id, up} 목록. 맨 위 n장을 한 덩어리로 뒤집는다.
  const flipTop = (packet, n) => [...packet.slice(0, n).reverse().map((c) => ({ ...c, up: !c.up })), ...packet.slice(n)];
  // a장을 뒤집고 더 깊이 b장을 뒤집은 뒤, 앞면 카드를 걷어 내고 처음 나오는 뒷면 카드
  function cutDeeper(deck, a, b) {
    let p = deck.map((id) => ({ id, up: false }));
    p = flipTop(flipTop(p, a), b);
    return p.find((c) => !c.up).id;
  }

  // ── 길브레스 일반형: k가지가 돌아가며 놓인 덱 ─
  // 리플 뒤 위에서 k장씩 끊으면 모든 묶음에 k가지가 하나씩 들어 있는지
  function groupsComplete(deck, k, kindOf) {
    for (let i = 0; i + k <= deck.length; i += k) {
      if (new Set(deck.slice(i, i + k).map(kindOf)).size !== k) return false;
    }
    return true;
  }

  // ── 두 더미의 균형 ──────────────────────────
  // 빨강과 검정이 같은 수인 덱을 반으로 나누면 한쪽 빨강 수 = 다른 쪽 검정 수
  const redCount = (cards) => cards.filter(isRed).length;
  const blackCount = (cards) => cards.length - redCount(cards);

  // ── 스무 장 짝 맞히기 (무투스 데디트 노멘 코키스) ─
  // 네 줄 주문의 글자 10개는 각각 두 번씩 나온다. 같은 글자 자리에 같은 짝을 놓는다.
  const MUTUS = ['MUTUS', 'DEDIT', 'NOMEN', 'COCIS'];
  const MUTUS_LETTERS = ['M', 'U', 'T', 'S', 'D', 'E', 'I', 'N', 'O', 'C'];
  // pairs: [[a, b], …] 10쌍. 4줄×5칸 배치(줄마다 왼쪽부터)를 돌려준다.
  function mutusLayout(pairs) {
    const used = {};
    return MUTUS.map((word) => word.split('').map((ch) => {
      const k = MUTUS_LETTERS.indexOf(ch);
      const n = used[ch] = (used[ch] || 0) + 1;
      return pairs[k][n - 1];
    }));
  }
  // 관객이 말한 두 줄(같은 줄이면 같은 번호)에서 짝의 자리를 찾는다.
  function mutusFind(grid, r1, r2) {
    const ch = MUTUS[r1].split('').find((c) => (r1 === r2 ? MUTUS[r1].split(c).length === 3 : MUTUS[r2].includes(c)));
    const spots = [];
    MUTUS.forEach((w, r) => w.split('').forEach((c, i) => { if (c === ch) spots.push(grid[r][i]); }));
    return spots;
  }

  // 화투 48장 중 피는 24장이다
  const isPi = (id) => /[PQR]$/.test(id);

  // ── 숫자·마음 ─────────────────────────────
  const rev3 = (n) => Number(String(n).padStart(3, '0').split('').reverse().join(''));
  // 1089: 첫 자리와 끝 자리가 다른 세 자리 수 → 뒤집어 큰 수에서 작은 수 빼기 → 그 답을 뒤집어 더하기
  function trick1089(n) {
    const a = Math.max(n, rev3(n));
    const b = Math.min(n, rev3(n));
    const diff = a - b;
    return { a, b, diff, diffRev: rev3(diff), sum: diff + rev3(diff) };
  }
  // 생일: ((달 × 5 + 6) × 4 + 9) × 5 + 날 = 100 × 달 + 날 + 165
  const birthdayCode = (m, d) => ((m * 5 + 6) * 4 + 9) * 5 + d;
  // 지운 숫자: 남은 숫자의 합으로 지운 숫자(0이 아닌 수)를 찾는다
  const missingDigit = (rest) => {
    const r = rest.reduce((s, d) => s + d, 0) % 9;
    return r === 0 ? 9 : 9 - r;
  };
  // 마방진: 목표 합 T(34 이상)로 4×4를 채운다 (아서 벤저민의 틀)
  const magicSquare = (T) => [
    [T - 20, 1, 12, 7],
    [11, 8, T - 21, 2],
    [5, 10, 3, T - 18],
    [4, T - 19, 6, 9],
  ];
  // 나이 카드: k번째 카드에는 2^k 자리가 1인 수(1~63)가 적혀 있다
  const ageCards = () => [1, 2, 4, 8, 16, 32].map((bit) => Array.from({ length: 63 }, (_, i) => i + 1).filter((n) => n & bit));
  // 주사위: 마주 보는 면의 합은 7
  const diceHiddenSum = (top, n = 3) => 7 * n - top;

  // ── 동전 ───────────────────────────────────
  // 처음 앞면 수의 홀짝과 뒤집은 횟수로, 덮인 동전이 앞면인지 안다
  function coveredIsHeads(startHeads, flips, visibleHeads) {
    const parity = (startHeads + flips) % 2;
    return (visibleHeads % 2) !== parity;
  }

  // ── 세 컵 뒤집기: 두 개씩 뒤집으면 엎어진 컵 수의 홀짝이 바뀌지 않는다 ─
  function cupsSolution(start, moves = 3) {
    const pairs = [[0, 1], [0, 2], [1, 2]];
    const flip = (s, [i, j]) => s.map((v, k) => (k === i || k === j ? !v : v));
    const walk = (s, left, path) => {
      if (left === 0) return s.every((v) => v) ? path : null;
      for (const p of pairs) {
        const r = walk(flip(s, p), left - 1, [...path, p]);
        if (r) return r;
      }
      return null;
    };
    return walk(start, moves, []);
  }

  // ── 숫자 마술 2 ───────────────────────────
  // 3·5·7로 나눈 나머지로 1~105의 수를 되찾는다 (중국인의 나머지 정리)
  const crt357 = (a, b, c) => ((70 * a + 21 * b + 15 * c) % 105) || 105;
  // 카프리카 상수: 큰 순서 − 작은 순서를 되풀이하면 6174
  function kaprekar(n) {
    const steps = [];
    let x = n;
    for (let i = 0; i < 10 && x !== 6174; i++) {
      const d = String(x).padStart(4, '0').split('');
      const hi = Number(d.slice().sort().reverse().join(''));
      const lo = Number(d.slice().sort().join(''));
      steps.push({ hi, lo, diff: hi - lo });
      x = hi - lo;
    }
    return { steps, end: x };
  }
  // 바셰의 수 맞히기: ×3, 반으로(홀수면 1 더하고), ×3, 반으로(홀수면 1 더하고), 9로 나눈 몫
  function bachet(n) {
    let v = n * 3;
    const odd1 = v % 2 === 1;
    v = (v + (odd1 ? 1 : 0)) / 2;
    v *= 3;
    const odd2 = v % 2 === 1;
    v = (v + (odd2 ? 1 : 0)) / 2;
    const q = Math.floor(v / 9);
    return { odd1, odd2, q, guess: 4 * q + (odd1 ? 1 : 0) + (odd2 ? 2 : 0) };
  }
  // 아무 숫자 자리의 카드: n장을 한 장씩 내려놓아 그 더미를 다시 위에 올린다
  const dealBack = (deck, n) => [...deck.slice(0, n).reverse(), ...deck.slice(n)];
  // 세 더미 합: 값 v의 카드부터 top까지 세며 더미를 만들고, 남은 덱에서 세 값의 합만큼 센다
  function threePileSum(deck, value, top = 10) {
    let i = 0;
    const firsts = [];
    for (let k = 0; k < 3; k++) {
      const v = value(deck[i]);
      firsts.push(v);
      i += top - v + 1;
    }
    const s = firsts.reduce((a, b) => a + b, 0);
    return { firsts, sum: s, card: deck[i + s - 1], index: i + s - 1 };
  }
  // 계산으로 카드 맞히기: (값 × 2 + 5) × 5 + 무늬 번호 − 25 = 값 × 10 + 무늬 번호
  const cardCode = (v, s) => (v * 2 + 5) * 5 + s;

  // ── 숫자 마술 3 ───────────────────────────
  // 앞의 두 수를 더해 가는 수열 10개의 합은 언제나 7번째 수 × 11
  function fibo10(a, b) {
    const s = [a, b];
    while (s.length < 10) s.push(s[s.length - 1] + s[s.length - 2]);
    return { seq: s, sum: s.reduce((x, y) => x + y, 0) };
  }
  // 번개 덧셈: 첫 수 A를 보고 합을 예언한다 (마술사는 관객 수마다 9999에서 뺀 수를 적는다)
  const lightningSum = (a) => a + 19998;
  // 요일: 그 해 각 달의 "0일"의 요일(일요일 0)을 외워 두면 (날짜 + 달 코드) % 7
  const monthCodes = (year) => Array.from({ length: 12 }, (_, m) => (new Date(year, m, 1).getDay() + 6) % 7);
  const weekdayOf = (year, m, d) => (d + monthCodes(year)[m - 1]) % 7;
  // 5로 끝나는 두 자리 수의 제곱: 앞자리 × (앞자리 + 1) 뒤에 25
  const square5 = (n) => { const a = Math.floor(n / 10); return a * (a + 1) * 100 + 25; };
  // 열두 더미: 48장을 열두 더미에 한 장씩 돌려 놓는다
  const twelvePiles = (deck) => Array.from({ length: 12 }, (_, j) => deck.filter((_, i) => i % 12 === j));

  // ── 숫자 마술 4 ───────────────────────────
  // 주사위 세 개의 숫자: ((첫째 × 2 + 5) × 5 + 둘째) × 10 + 셋째 − 250 = 세 숫자를 이어 쓴 수
  const threeDice = (a, b, c) => ((a * 2 + 5) * 5 + b) * 10 + c;
  // 홀짝 손: 왼손 × 2 + 오른손 × 3이 홀수면 오른손이 홀수 개
  const oddHand = (left, right) => ((left * 2 + right * 3) % 2 === 1 ? 'R' : 'L');
  // 15 만들기 게임의 마방진 (가로·세로·대각선 합이 모두 15)
  const LO_SHU = [[2, 7, 6], [9, 5, 1], [4, 3, 8]];

  // ── 숫자 마술 5 ───────────────────────────
  // 16장 두 번 묻기: 4줄로 놓고 줄을 묻고, 줄 순서대로 모아 세로로 다시 놓고 줄을 묻는다
  function sixteen(deck, pickIndex) {
    const r1 = Math.floor(pickIndex / 4);
    const second = deck.map((id, i) => ({ id, row: i % 4, col: Math.floor(i / 4) }));
    const r2 = second.find((c) => c.id === deck[pickIndex]).row;
    return { r1, r2, card: deck[r1 * 4 + r2] };
  }
  // 빠진 화투의 달: 48장 달의 합은 312 = 13 × 24. 남은 패의 합만 13으로 나눠 기억하면 된다.
  const missingMonth = (remainingSum) => ((13 - (remainingSum % 13)) % 13) || 13;
  // 전화번호: ((앞 네 자리 × 80 + 1) × 250 + 뒤 네 자리 × 2 − 250) ÷ 2
  const phoneCalc = (a, b) => (((a * 80 + 1) * 250 + b + b) - 250) / 2;
  // 강요 행렬: 칸 값 = 줄 값 + 칸 값. 줄마다 하나씩, 칸이 겹치지 않게 고르면 합은 언제나 같다.
  const forceMatrix = (rowVals, colVals) => rowVals.map((r) => colVals.map((c) => r + c));

  // ── 숫자 마술 6 ───────────────────────────
  // 부르는 달로 컷하기: 순환 덱에서 맨 위 달 top을 target으로 만들려면 위에서 몇 장을 아래로 보내야 하는지
  const cutToMonth = (top, target) => (target - top + 12) % 12;
  // 달력 세로 네 칸의 합 S → 첫 날짜
  const calendarColumn = (S) => (S - 42) / 4;
  // 네 자리 완전제곱수의 제곱근 (10~99)
  function squareRoot(N) {
    const tens = Math.floor(Math.sqrt(Math.floor(N / 100)));
    const cand = { 0: [0, 0], 1: [1, 9], 4: [2, 8], 5: [5, 5], 6: [4, 6], 9: [3, 7] }[N % 10];
    const mid = tens * (tens + 1) * 100 + 25; // (tens5)²
    return tens * 10 + (N > mid ? cand[1] : cand[0]);
  }

  // ── 숫자 마술 7 ───────────────────────────
  // 왕과 왕비의 결혼: 무늬가 같은 순서로 두 번 반복된 8장을 아무리 컷해도, 네 더미에 돌려 놓으면 더미마다 같은 무늬
  const fourPiles = (deck) => [0, 1, 2, 3].map((j) => deck.filter((_, i) => i % 4 === j));
  // 숫자 삼각형: 다섯 숫자의 이웃끼리 더해 끝자리만 남기기를 네 번 하면 맨 아래 = (a + 4b + 6c + 4d + e)의 끝자리
  function digitTriangle(d) {
    let row = d.slice();
    const rows = [row];
    while (row.length > 1) {
      row = row.slice(1).map((v, i) => (row[i] + v) % 10);
      rows.push(row);
    }
    return { rows, bottom: row[0], quick: (d[0] + 4 * d[1] + 6 * d[2] + 4 * d[3] + d[4]) % 10 };
  }
  // 가우스의 덧셈: a부터 b까지의 합
  const gaussSum = (a, b) => ((a + b) * (b - a + 1)) / 2;
  // 두 자리 수 × 11: 두 숫자 사이에 두 숫자의 합을 끼운다 (받아올림 주의)
  const times11 = (n) => { const a = Math.floor(n / 10), b = n % 10; return a * 100 + (a + b) * 10 + b; };

  // ── 7차 ───────────────────────────────────
  // 쿠르스칼 카운트 일반형: 값을 정하는 함수만 바꾼다
  function kruskalPathBy(deck, start, val) {
    const path = [];
    let i = start - 1;
    while (i < deck.length) { path.push(i); i += val(deck[i]); }
    return path;
  }
  function kruskalDeckBy(pool, val, rng, length, starts) {
    for (let t = 0; t < 200000; t++) {
      const deck = shuffle(pool, rng).slice(0, length);
      const end = kruskalPathBy(deck, 1, val).at(-1);
      let ok = true;
      for (let s = 2; s <= starts && ok; s++) ok = kruskalPathBy(deck, s, val).at(-1) === end;
      if (ok) return deck;
    }
    throw new Error('수렴 배열을 찾지 못했습니다');
  }
  // 화투 쿠르스칼 값: 광 5, 열끗 4, 띠 3, 피 2
  const hwKruskalValue = (id) => ({ G: 5, Y: 4, T: 3, P: 2, Q: 2, R: 2 }[id.slice(-1)]);
  // 일곱 번 묻기: 1~100에서 반씩 줄여 가며 묻는 횟수
  function binaryQuestions(target, lo = 1, hi = 100) {
    const asks = [];
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      const yes = target > mid;
      asks.push({ mid, yes });
      if (yes) lo = mid + 1; else hi = mid;
    }
    return { asks, answer: lo };
  }
  // 만진 동전 맞히기: 3×3에서 조수가 처음 가리키는 동전의 "어느 부분"을 짚어 위치를 알린다
  const touchCode = (r, c) => ({ r, c });

  // ── 8차 ───────────────────────────────────
  // 시계 두드리기: 관객은 생각한 수 n의 다음 수부터 한 번 두드릴 때마다 하나씩 세다가 20에서 멈춘다.
  // 마술사는 처음 7번은 아무 곳이나, 8번째는 12, 그 뒤로는 시계 반대 방향으로 하나씩 두드린다.
  function clockTap(n) {
    const stopAt = 20 - n; // 몇 번째 두드림에서 멈추는지
    const tapAt = (k) => (k < 8 ? null : 12 - (k - 8));
    return { stopAt, hour: tapAt(stopAt) };
  }
  // 더블 언더컷: 맨 위 카드 아래에 틈을 잡고 두 번 아래에서 떼어 올리면 그 카드가 맨 아래로 간다
  function doubleUndercut(deck, half) {
    const [top, ...rest] = deck;
    const b1 = rest.slice(0, rest.length - half), b2 = rest.slice(rest.length - half);
    const step1 = [...b2, top, ...b1];
    return { step1, step2: [...b1, ...b2, top] };
  }

  // ── 9차 ───────────────────────────────────
  // 아웃 파로: 반으로 정확히 나눠 위 덩어리 카드가 맨 위에 오도록 한 장씩 엇갈려 끼운다
  function outFaro(deck) {
    const h = deck.length / 2;
    return deck.slice(0, h).flatMap((c, i) => [c, deck[h + i]]);
  }
  // 몇 번 아웃 파로를 하면 처음 순서로 돌아오는지
  function faroPeriod(n) {
    const start = Array.from({ length: n }, (_, i) => i);
    let d = outFaro(start), k = 1;
    while (d.some((v, i) => v !== i)) { d = outFaro(d); k++; }
    return k;
  }
  // 구부린 카드: 맨 아래에 구부린 카드, 맨 위에 관객 카드를 둔 채 아무 데나 컷한 뒤,
  // 구부린 카드 아래에서 다시 컷하면 관객 카드가 맨 위로 온다.
  function crimpLocate(deck, cutAt) {
    const afterCut = [...deck.slice(cutAt), ...deck.slice(0, cutAt)];
    const at = afterCut.indexOf(deck[deck.length - 1]);
    const final = [...afterCut.slice(at + 1), ...afterCut.slice(0, at + 1)];
    return { afterCut, final };
  }
  // 아홉 곱하기 숫자 근: 1 이상 어떤 수에 9를 곱하고 자릿수를 한 자리가 될 때까지 더하면 9
  function digitRoot(n) { while (n > 9) n = String(n).split('').reduce((a, d) => a + Number(d), 0); return n; }
  const russiaNumber = (n) => digitRoot(n * 9) - 5;
  // 떨어지는 지폐: 길이 cm만큼 떨어지는 데 걸리는 시간(초)
  const fallTime = (cm) => Math.sqrt((2 * cm) / 980);

  // ── 10차 ───────────────────────────────────
  // 도미노 사슬: 0~4 도미노 15개 중 한 개(a|b)를 몰래 빼면, 나머지로 만든 사슬의 두 끝은 반드시 a와 b
  const dominoSet = (n) => { const t = []; for (let a = 0; a <= n; a++) for (let b = a; b <= n; b++) t.push([a, b]); return t; };
  function dominoChain(tiles) {
    // 오일러 경로(히어홀저)로 사슬을 하나 만든다. 이어 붙일 수 없으면 null
    const adj = new Map();
    tiles.forEach(([a, b], i) => { [a, b].forEach((v) => adj.has(v) || adj.set(v, [])); adj.get(a).push(i); if (a !== b) adj.get(b).push(i); });
    const deg = (v) => tiles.reduce((s, [a, b]) => s + (a === v) + (b === v), 0);
    const odd = [...adj.keys()].filter((v) => deg(v) % 2);
    if (odd.length !== 0 && odd.length !== 2) return null;
    const used = new Set();
    const stack = [[odd.length ? Math.min(...odd) : tiles[0][0], null]];
    const out = [];
    while (stack.length) {
      const [v] = stack[stack.length - 1];
      const list = adj.get(v);
      while (list.length && used.has(list[list.length - 1])) list.pop();
      if (!list.length) { out.push(stack.pop()); continue; }
      const i = list.pop();
      used.add(i);
      const [a, b] = tiles[i];
      stack.push([a === v ? b : a, i]);
    }
    if (used.size !== tiles.length) return null;
    // out은 끝에서부터 쌓였다: 이어진 숫자 순서와 쓰인 도미노
    const path = out.reverse();
    return path.slice(1).map(([v, i], k) => [path[k][0], v]);
  }
  // 동전 삼각형 뒤집기: 위에서 1·2·3·4개 줄인 삼각형을 동전 3개만 옮겨 거꾸로 만든다
  function coinTriangle() {
    const h = Math.sqrt(3) / 2;
    const at = [];
    for (let r = 0; r < 4; r++) for (let i = 0; i <= r; i++) at.push([i - r / 2, r * h]);
    const moves = [[0, [0, 4 * h]], [6, [-1.5, h]], [9, [1.5, h]]];
    const after = at.map((p, i) => { const m = moves.find(([k]) => k === i); return m ? m[1] : p; });
    return { start: at, moves, after, h };
  }
  // 직감으로 나누기: deck은 위에서부터 카드 색 목록, choices는 관객이 장마다 고른 쪽('L'|'R').
  // 처음 리더는 왼쪽 A·오른쪽 B, half장을 나눈 뒤 새 리더를 왼쪽 B·오른쪽 A로 놓는다.
  // 각 줄을 [리더, 그 아래 카드들] 묶음으로 돌려준다.
  function intuitionSplit(deck, choices, half) {
    const col = { L: [{ leader: 'A', cards: [] }], R: [{ leader: 'B', cards: [] }] };
    deck.forEach((c, i) => {
      if (i === half) { col.L.push({ leader: 'B', cards: [] }); col.R.push({ leader: 'A', cards: [] }); }
      col[choices[i]].at(-1).cards.push(c);
    });
    const match = (segs) => segs.every((s) => s.cards.every((c) => c === s.leader));
    // 오른쪽 줄은 두 리더의 자리를 바꿔 펼친다
    const swapped = col.R.map((s, k) => ({ leader: col.R[1 - k].leader, cards: s.cards }));
    return { col, leftOk: match(col.L), rightOk: match(swapped), rightAsDealt: match(col.R) };
  }

  // ── 11차 ───────────────────────────────────
  // 패 돌리기: players명에게 한 장씩 rounds바퀴 돌린다. 덱 위에서부터 차례로 나간다.
  const dealHands = (deck, players, rounds) => Array.from({ length: players }, (_, p) => Array.from({ length: rounds }, (_, r) => deck[r * players + p]));
  // 마지막 사람(마술사)에게 want가 가도록 덱을 쌓는다. 나머지 자리는 filler로 채운다
  function stackForDealer(want, players, filler) {
    const deck = [];
    let f = 0;
    for (let r = 0; r < want.length; r++) for (let p = 0; p < players; p++) deck.push(p === players - 1 ? want[r] : filler[f++]);
    return deck;
  }
  // 글자 수 따라 걷기: 단어의 글자 수만큼 앞으로 가기를 되풀이해 마지막으로 닿는 단어
  function wordWalk(words, start) {
    let i = start;
    const path = [i];
    while (i + words[i].length < words.length) { i += words[i].length; path.push(i); }
    return path;
  }
  // 동전 회전 역설: 반지름 r인 동전이 반지름 R인 동전 둘레를 한 바퀴 구르면 (R + r) / r 바퀴 돈다
  const rollingTurns = (R, r) => (R + r) / r;
  // 기호 표: 두 자리 수에서 자릿수 합을 빼면 언제나 9의 배수
  const minusDigits = (n) => n - String(n).split('').reduce((a, d) => a + Number(d), 0);
  // 동전 여섯 개 ㄱ자: 한 줄에 놓인 동전 수(같은 자리에 겹친 것도 센다)
  const lineCount = (coins, line) => coins.filter(([x, z]) => line(x, z)).length;

  // ── 12차 ───────────────────────────────────
  // 바셰의 세 물건: 세 사람에게 바둑돌 1·2·3개, 24개 중 남은 18개를 둔다.
  // owners[k]: k번째 물건(가·나·다)을 가진 사람(0·1·2). 가 주인은 가진 만큼, 나 주인은 두 배, 다 주인은 네 배를 더 가져간다.
  function bachetObjects(owners) {
    const has = [1, 2, 3];
    return 24 - 6 - owners.reduce((s, who, k) => s + has[who] * (1 << k), 0);
  }
  // 남은 개수로 누가 무엇을 가졌는지 되찾는다
  function bachetDecode(left) {
    const perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
    return perms.find((p) => bachetObjects(p) === left) || null;
  }
  // 가짜 동전(무거운 것) 9개 중 저울 두 번: 3개씩 두 묶음을 달고, 찾은 묶음에서 1개씩 단다
  function findHeavy(fake) {
    const weigh = (a, b) => Math.sign(a.filter((i) => i === fake).length - b.filter((i) => i === fake).length);
    const groups = [[0, 1, 2], [3, 4, 5], [6, 7, 8]];
    const w1 = weigh(groups[0], groups[1]);
    const g = w1 > 0 ? groups[0] : w1 < 0 ? groups[1] : groups[2];
    const w2 = weigh([g[0]], [g[1]]);
    return { found: w2 > 0 ? g[0] : w2 < 0 ? g[1] : g[2], weighings: 2, first: w1, second: w2 };
  }
  // 탁자 밖으로 뻗는 동전 탑: 위에서 i번째 동전은 바로 아래 동전보다 1/(2i)만큼(지름 단위) 더 나가고,
  // 맨 아래 동전은 탁자 끝보다 1/(2n)만큼 나간다. 안전하게 safety배만 내민다.
  // 돌려주는 x는 맨 아래부터 각 동전 가운데의 위치(탁자 끝 = 0, 바깥이 +)
  function coinOverhang(n, safety = 0.9) {
    const c = new Array(n + 2);
    c[n] = safety / (2 * n) - 0.5;
    for (let i = n - 1; i >= 1; i--) c[i] = c[i + 1] + safety / (2 * i);
    const com = (i) => { let t = 0; for (let k = 1; k <= i; k++) t += c[k]; return t / i; };
    let stable = com(n) <= 0;
    for (let i = 1; i < n; i++) if (com(i) > c[i + 1] + 0.5) stable = false;
    const xs = [];
    for (let i = n; i >= 1; i--) xs.push(c[i]);
    return { x: xs, topLeft: c[1] - 0.5, stable };
  }
  // 드 브라위언 고리: 앞뒤 8개를 둥글게 놓으면 연달아 놓인 세 개의 모양이 모두 다르다
  const DEBRUIJN = 'HHHTHTTT';
  const deBruijnFind = (pattern, seq = DEBRUIJN) => [...seq].findIndex((_, i) => [0, 1, 2].map((k) => seq[(i + k) % seq.length]).join('') === pattern);

  // ── 13차분 ──
  // 님 게임: 줄마다 남은 개수의 XOR. 0이면 지금 둘 차례인 사람이 진다(마지막을 가져가면 이김).
  const nimSum = (rows) => rows.reduce((a, b) => a ^ b, 0);
  // XOR을 0으로 되돌리는 수. 없으면 null.
  function nimMove(rows) {
    const s = nimSum(rows);
    if (!s) return null;
    const row = rows.findIndex((r) => (r ^ s) < r);
    return { row, take: rows[row] - (rows[row] ^ s) };
  }
  // 균형 3진법: 추 1·3·9·27g 각각 -1(물건 쪽), 0(안 씀), 1(반대쪽). 1~40을 모두 단다.
  function balancedTernary(n, weights = [1, 3, 9, 27]) {
    const out = [];
    let m = n;
    for (let i = 0; i < weights.length; i++) {
      let r = ((m % 3) + 3) % 3;
      if (r === 2) r = -1;
      out.push(r);
      m = (m - r) / 3;
    }
    return m === 0 ? out : null;
  }
  // n명 중 생일이 같은 두 사람이 있을 확률(365일, 균등)
  function birthdayProb(n) {
    let q = 1;
    for (let i = 0; i < n; i++) q *= (365 - i) / 365;
    return 1 - q;
  }

  // ── 14차분 ──
  // 동전 n개 한 줄: 한 개짜리를 집어 동전 "두 개"를 건너뛰어 다음 한 개짜리 위에 얹는다. 모두 짝이 되는 수순.
  function coinPairMove(cnt, i, dir) {
    if (cnt[i] !== 1) return -1;
    let crossed = 0;
    for (let k = i + dir; k >= 0 && k < cnt.length; k += dir) {
      if (!cnt[k]) continue;
      if (crossed === 2) return cnt[k] === 1 ? k : -1;
      crossed += cnt[k];
      if (crossed > 2) return -1;
    }
    return -1;
  }
  function coinPairs(n = 8) {
    const cnt = Array(n).fill(1);
    const path = [];
    const go = (left) => {
      if (!left) return true;
      for (let i = 0; i < n; i++) {
        for (const dir of [1, -1]) {
          const to = coinPairMove(cnt, i, dir);
          if (to < 0) continue;
          cnt[i] = 0; cnt[to] = 2; path.push([i, to]);
          if (go(left - 1)) return true;
          cnt[i] = 1; cnt[to] = 1; path.pop();
        }
      }
      return false;
    };
    return go(n / 2) ? path : null;
  }
  // 벤포드 법칙: 자연에서 모은 수의 첫 자리가 d일 비율
  const benford = (d) => Math.log10(1 + 1 / d);
  const leadDigit = (x) => Number(String(x).replace(/[^1-9]/g, '')[0]);

  // ── 15차분 ──
  // 페니의 게임: 동전 앞(H)·뒤(T) 세 개짜리 순서 a, b 중 b가 먼저 나올 확률(콘웨이 방법)
  function penneyCorr(x, y) {
    let s = 0;
    for (let k = 1; k <= x.length; k++) if (x.slice(x.length - k) === y.slice(0, k)) s += 2 ** (k - 1);
    return s;
  }
  function penneyWin(a, b) {
    const pb = penneyCorr(a, a) - penneyCorr(a, b);
    const pa = penneyCorr(b, b) - penneyCorr(b, a);
    return pb / (pa + pb);
  }
  // 상대가 a를 고르면: a의 둘째를 뒤집은 것 + a의 첫째·둘째
  const penneyCounter = (a) => (a[1] === 'H' ? 'T' : 'H') + a.slice(0, 2);
  // 100 가까운 두 수의 곱: 100에서 모자란 수 da, db로 (a - db)와 da × db를 붙인다
  function nearHundred(a, b) {
    const da = 100 - a;
    const db = 100 - b;
    const left = a - db;
    const right = da * db;
    return { da, db, left, right, value: left * 100 + right };
  }

  // ── 16차분 ──
  // 하노이의 탑: n개를 from에서 to로. [원판(0=가장 작음), from, to] 목록(2^n − 1번)
  function hanoi(n, from = 0, to = 2, via = 1) {
    if (!n) return [];
    return [...hanoi(n - 1, from, via, to), [n - 1, from, to], ...hanoi(n - 1, via, to, from)];
  }
  // 대칭 전략: 가운데(c)를 기준으로 상대 자리의 반대편
  const mirrorPos = (p, c = { x: 0, z: 0 }) => ({ x: 2 * c.x - p.x, z: 2 * c.z - p.z });

  // ── 17차분 ──
  // 별 모양: 바깥 꼭짓점 5개 + 안쪽 교점 5개. 다섯 직선마다 동전 4개.
  function pentagram(R = 1) {
    const r = R * Math.cos((72 * Math.PI) / 180) / Math.cos((36 * Math.PI) / 180);
    const pt = (rad, deg) => ({ x: rad * Math.cos(((deg - 90) * Math.PI) / 180), z: rad * Math.sin(((deg - 90) * Math.PI) / 180) });
    const outer = [0, 1, 2, 3, 4].map((i) => pt(R, i * 72));
    const inner = [0, 1, 2, 3, 4].map((i) => pt(r, i * 72 + 36));
    // 바깥 i와 i+2를 잇는 선 위에: 바깥 i, 안쪽 i, 안쪽 i+1, 바깥 i+2
    const lines = [0, 1, 2, 3, 4].map((i) => [i, 5 + i, 5 + ((i + 1) % 5), (i + 2) % 5]);
    return { points: [...outer, ...inner], lines };
  }
  // 위토프 놀이: 한 더미에서 원하는 만큼, 또는 두 더미에서 같은 만큼 가져간다(마지막을 가져가면 이김)
  const PHI = (1 + Math.sqrt(5)) / 2;
  const wythoffSafe = (a, b) => { const lo = Math.min(a, b); const k = Math.abs(a - b); return lo === Math.floor(k * PHI); };
  function wythoffMove(a, b) {
    for (let k = 1; k <= a; k++) if (wythoffSafe(a - k, b)) return { a: k, b: 0 };
    for (let k = 1; k <= b; k++) if (wythoffSafe(a, b - k)) return { a: 0, b: k };
    for (let k = 1; k <= Math.min(a, b); k++) if (wythoffSafe(a - k, b - k)) return { a: k, b: k };
    return null;
  }
  // 종이를 n번 접은 두께(mm). 한 장 0.1mm
  const foldThickness = (n, t = 0.1) => t * 2 ** n;

  // ── 18차분 ──
  // 동전 12개 중 무게가 다른(무거운지 가벼운지 모름) 하나를 세 번 달아 찾는 고정 계획.
  // 동전마다 (−1/0/+1) 세 자리 표시를 주고, 자리마다 +1은 왼쪽, −1은 오른쪽에 올린다.
  function twelveCoinPlan() {
    const vecs = [];
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (let c = -1; c <= 1; c++) {
      const v = [a, b, c];
      const first = v.find((x) => x !== 0);
      if (first === 1) vecs.push(v); // ±쌍에서 하나만
    }
    // 13개 중 12개를 고르고 부호를 정해, 매번 왼쪽 4개·오른쪽 4개가 되게 한다
    for (let skip = 0; skip < 13; skip++) {
      const base = vecs.filter((_, i) => i !== skip);
      for (let mask = 0; mask < 1 << 12; mask++) {
        const codes = base.map((v, i) => ((mask >> i) & 1 ? v.map((x) => -x) : v));
        const ok = [0, 1, 2].every((k) => codes.filter((v) => v[k] === 1).length === 4 && codes.filter((v) => v[k] === -1).length === 4);
        if (ok) {
          const weighings = [0, 1, 2].map((k) => ({ left: codes.map((v, i) => (v[k] === 1 ? i : -1)).filter((i) => i >= 0), right: codes.map((v, i) => (v[k] === -1 ? i : -1)).filter((i) => i >= 0) }));
          return { codes, weighings };
        }
      }
    }
    return null;
  }
  // 결과(왼쪽이 무거우면 1, 같으면 0, 오른쪽이 무거우면 −1) 세 개로 가짜와 무거운지 가벼운지를 찾는다
  function twelveCoinDecode(plan, outcome) {
    for (let i = 0; i < plan.codes.length; i++) {
      const v = plan.codes[i];
      if (v.every((x, k) => x === outcome[k])) return { coin: i, heavy: true };
      if (v.every((x, k) => -x === outcome[k])) return { coin: i, heavy: false };
    }
    return null;
  }
  const twelveCoinOutcome = (plan, coin, heavy) => plan.codes[coin].map((x) => (heavy ? x : -x) + 0);
  // 몬티 홀: 처음 고른 컵 pick, 공 car. 진행자는 빈 컵 하나를 연다. 바꾸면 이기는가?
  const montySwitchWins = (pick, car) => pick !== car;

  // ── 19차분 ──
  // 지렛대: 무게 m1을 받침점에서 d1에 두었을 때, m2를 어디에 두면 수평인가
  const leverDistance = (m1, d1, m2) => (m1 * d1) / m2;
  const COIN_G = { 500: 7.7, 100: 5.42, 50: 4.16, 10: 1.22 };
  // 앞뒤(H/T) 줄에서 같은 것이 가장 길게 이어진 길이
  function longestRun(seq) {
    let best = 0;
    let cur = 0;
    for (let i = 0; i < seq.length; i++) {
      cur = i && seq[i] === seq[i - 1] ? cur + 1 : 1;
      best = Math.max(best, cur);
    }
    return best;
  }

  // ── 20차분 ──
  // 1, 2, 4, …, 512원 봉투 10개로 1~1023원: 쓰는 봉투 목록
  const binaryBags = (n, count = 10) => Array.from({ length: count }, (_, i) => 2 ** i).filter((v) => n & v);
  // 둠스데이: 어느 해든 날짜의 요일(0=일 … 6=토)
  function doomsday(y, m, d) {
    const leap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
    const anchor = { 18: 5, 19: 3, 20: 2, 21: 0 }[Math.floor(y / 100)];
    const yy = y % 100;
    const dd = (anchor + Math.floor(yy / 12) + (yy % 12) + Math.floor((yy % 12) / 4)) % 7;
    const md = [leap ? 4 : 3, leap ? 29 : 28, 14, 4, 9, 6, 11, 8, 5, 10, 7, 12][m - 1];
    return (((dd + d - md) % 7) + 7) % 7;
  }
  // 모자 색 줄서기: 맨 뒤 사람이 앞사람들의 검정 개수 홀짝을 말하고, 나머지는 모두 맞힌다.
  // hats[0]이 맨 뒤(모두를 봄). 1 = 검정. 각자 말하는 색을 돌려준다.
  function hatCalls(hats) {
    const calls = [];
    const parity = hats.slice(1).reduce((a, h) => a ^ h, 0);
    calls.push(parity);
    let heard = parity;
    for (let i = 1; i < hats.length; i++) {
      const ahead = hats.slice(i + 1).reduce((a, h) => a ^ h, 0);
      const mine = heard ^ ahead;
      calls.push(mine);
      heard ^= mine;
    }
    return calls;
  }

  // ── 22차분 ──
  // 악마의 바둑판: 앞면인 칸 번호를 모두 XOR한 값이 "가리키는 칸"
  const boardXor = (heads) => heads.reduce((a, h, i) => (h ? a ^ i : a), 0);
  // 조수가 뒤집을 칸: 지금 XOR을 원하는 칸 key로 바꾸는 칸
  const boardFlipFor = (heads, key) => boardXor(heads) ^ key;
  // 두 자리 수의 다섯제곱에서 원래 수 맞히기
  function fifthRoot(N) {
    const last = N % 10;
    let tens = 1;
    for (let t = 1; t <= 9; t++) if ((t * 10) ** 5 <= N) tens = t;
    return tens * 10 + last;
  }

  // ── 23차분 ──
  // 러시아 농부 곱셈: 왼쪽은 반으로(나머지 버림), 오른쪽은 두 배로. 왼쪽이 홀수인 줄의 오른쪽을 더한다.
  function peasantMultiply(a, b) {
    const rows = [];
    let x = a;
    let y = b;
    while (x >= 1) { rows.push({ x, y, keep: x % 2 === 1 }); x = Math.floor(x / 2); y *= 2; }
    return { rows, sum: rows.filter((r) => r.keep).reduce((s, r) => s + r.y, 0) };
  }
  // 11~19끼리 곱하기: (a + b의 끝자리) × 10 + 끝자리끼리 곱
  const teenMultiply = (a, b) => ({ left: a + (b % 10), right: (a % 10) * (b % 10), value: (a + (b % 10)) * 10 + (a % 10) * (b % 10) });
  // 손가락 9단: n번째 손가락을 접으면 왼쪽 손가락 수가 십의 자리, 오른쪽이 일의 자리
  const nineFingers = (n) => ({ tens: n - 1, ones: 10 - n, value: (n - 1) * 10 + (10 - n) });

  // ── 24차분 ──
  // 불가리아 솔리테어: 더미마다 하나씩 빼서 새 더미를 만든다. 15개면 늘 1·2·3·4·5로 끝난다.
  const bulgarianStep = (piles) => [...piles.map((p) => p - 1).filter((p) => p > 0), piles.length].sort((a, b) => a - b);
  function bulgarianRun(piles, limit = 200) {
    const seen = [];
    let p = [...piles].sort((a, b) => a - b);
    for (let i = 0; i < limit; i++) {
      seen.push(p);
      const q = bulgarianStep(p);
      if (q.join() === p.join()) return { steps: seen, end: p };
      p = q;
    }
    return { steps: seen, end: null };
  }
  // 장미 꽃잎: 주사위 가운데 점(장미) 둘레의 점(꽃잎) 수. 3 → 2, 5 → 4, 나머지 0
  const petals = (dice) => dice.reduce((s, v) => s + (v === 3 ? 2 : v === 5 ? 4 : 0), 0);

  // ── 25차분 ──
  // 폰 노이만의 공평한 내기: 앞이 나올 확률이 p인 휜 동전을 두 번 던져 앞뒤/뒤앞만 센다
  const vonNeumann = (p) => ({ ht: p * (1 - p), th: (1 - p) * p, again: p * p + (1 - p) * (1 - p) });
  // 성공률(성공/시도)
  const rate = ([a, b]) => a / b;

  // ── 27차분 ──
  // 거울 두 장이 이루는 각(도)에서 보이는 상의 개수(물체 제외)
  const mirrorImages = (deg) => 360 / deg - 1;
  // 시곗바늘이 겹치는 시각(12시간 안): k × 12/11 시간 → [시, 분, 초]
  function clockOverlaps() {
    return Array.from({ length: 11 }, (_, k) => {
      const h = (k * 12) / 11;
      const hh = Math.floor(h);
      const m = (h - hh) * 60;
      const mm = Math.floor(m);
      return { k, hours: h, hh, mm, ss: Math.round((m - mm) * 60) };
    });
  }
  // 요일(0=일)에서 n일 뒤
  const daysLater = (w, n) => (((w + n) % 7) + 7) % 7;

  // ── 28차분 ──
  // 한 변 a인 정사각형 칸 바둑판에 지름 d인 동전을 던졌을 때 선에 닿지 않을 확률
  const gridSafeProb = (a, d) => (d >= a ? 0 : ((a - d) / a) ** 2);
  // n×n 격자 안 정사각형 개수(1×1부터 n×n까지)
  const squaresInGrid = (n) => Array.from({ length: n }, (_, i) => (i + 1) ** 2).reduce((a, b) => a + b, 0);
  // 손가락 2진법: 오른손 엄지부터 1, 2, 4, …, 512. 접힌(편) 손가락 목록
  const binaryFingers = (n) => Array.from({ length: 10 }, (_, i) => ((n >> i) & 1) === 1);
  // 번갈아 놓인 카드를 두 더미로 번갈아 나누기
  const dealTwo = (cards) => [cards.filter((_, i) => i % 2 === 0), cards.filter((_, i) => i % 2 === 1)];

  // ── 29차분 ──
  // 동전 탑 높이(mm)로 개수: 동전 두께(mm)로 나눔. 500원 2.0, 100원 1.42, 50원 1.45, 10원 1.2
  const COIN_MM = { 500: 2.0, 100: 1.42, 50: 1.45, 10: 1.2 };
  const stackCount = (heightMm, kind) => Math.round(heightMm / COIN_MM[kind]);
  // 리플 셔플: 두 덩어리를 아래에서부터 섞어 내려놓을 때, 맨 위 k장을 마지막에 놓으면 그대로 맨 위
  function riffle(left, right, pattern, keepTop = 0) {
    // left/right: 위→아래 순서. pattern: 아래부터 놓을 쪽('L'/'R') 순서. keepTop: 왼쪽 맨 위 k장을 마지막에
    const L = [...left];
    const R = [...right];
    const out = [];
    let i = 0;
    while (L.length + R.length > keepTop) {
      const side = pattern[i++ % pattern.length];
      if (side === 'L' && L.length > keepTop) out.unshift(L.pop());
      else if (R.length) out.unshift(R.pop());
      else out.unshift(L.pop());
    }
    while (L.length) out.unshift(L.pop());
    return out;
  }

  // ── 30차분 ──
  // 거스름돈을 가장 적은 동전으로: 큰 동전부터 (한국 동전 500·100·50·10)
  function fewestCoins(n, kinds = [500, 100, 50, 10]) {
    const out = {};
    let left = n;
    kinds.forEach((k) => { out[k] = Math.floor(left / k); left -= out[k] * k; });
    return { coins: out, count: Object.values(out).reduce((a, b) => a + b, 0), left };
  }
  // n명이 모두 서로 한 번씩 악수
  const handshakes = (n) => (n * (n - 1)) / 2;

  // ── 31차분 ──
  // 동전 더미 10개 중 하나만 가짜(한 개에 1g 가벼움). k번째 더미에서 k개씩 꺼내 한 번 단다.
  function oneWeighing(fakeStack, real = 5, light = 1, stacks = 10) {
    let w = 0;
    for (let k = 1; k <= stacks; k++) w += k * (k === fakeStack ? real - light : real);
    const expected = (real * stacks * (stacks + 1)) / 2;
    return { weight: w, expected, found: Math.round((expected - w) / light) };
  }
  // 1년 중 몇 번째 날
  function dayOfYear(y, m, d) {
    const leap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
    const mdays = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    return mdays.slice(0, m - 1).reduce((a, b) => a + b, 0) + d;
  }

  // ── 33차분 ──
  // 삼각형 15칸 동전 건너뛰기(페그 솔리테어): 한 칸을 비우고 시작해 동전 하나만 남기는 수순
  function pegTriangle(empty = 0) {
    const rc = [];
    for (let r = 0; r < 5; r++) for (let c = 0; c <= r; c++) rc.push([r, c]);
    const idx = (r, c) => (r >= 0 && c >= 0 && c <= r && r < 5 ? (r * (r + 1)) / 2 + c : -1);
    const dirs = [[0, 1], [0, -1], [1, 0], [-1, 0], [1, 1], [-1, -1]];
    const jumps = [];
    rc.forEach(([r, c], i) => dirs.forEach(([dr, dc]) => {
      const m = idx(r + dr, c + dc);
      const t = idx(r + 2 * dr, c + 2 * dc);
      if (m >= 0 && t >= 0) jumps.push([i, m, t]);
    }));
    const board = Array(15).fill(1);
    board[empty] = 0;
    const path = [];
    const seen = new Set();
    const go = (left) => {
      if (left === 1) return true;
      const key = board.join('');
      if (seen.has(key)) return false;
      seen.add(key);
      for (const [a, m, t] of jumps) {
        if (board[a] && board[m] && !board[t]) {
          board[a] = 0; board[m] = 0; board[t] = 1; path.push([a, m, t]);
          if (go(left - 1)) return true;
          board[a] = 1; board[m] = 1; board[t] = 0; path.pop();
        }
      }
      return false;
    };
    return go(14) ? { path, rc } : null;
  }
  // 거꾸로 뒤집어 더하기를 회문(앞뒤가 같은 수)이 될 때까지
  function reverseAdd(n, limit = 50) {
    const seq = [n];
    let x = n;
    const pal = (v) => String(v) === [...String(v)].reverse().join('');
    for (let i = 0; i < limit && !(i > 0 && pal(x)); i++) {
      x += Number([...String(x)].reverse().join(''));
      seq.push(x);
    }
    return { seq, steps: seq.length - 1, pal: pal(x) };
  }
  // 콜라츠: 짝수면 반, 홀수면 3배 + 1
  function collatz(n) {
    const seq = [n];
    while (n !== 1 && seq.length < 1000) { n = n % 2 ? 3 * n + 1 : n / 2; seq.push(n); }
    return seq;
  }

  // ── 34차분 ──
  // 나눠 놓으면 순서가 뒤집힌다: 위에서 k장을 한 장씩 내려놓아 더미를 만들고, 남은 덱 위에 관객 카드를,
  // 그 위에 더미를 올리면 관객 카드 바로 위는 "처음 맨 위 카드"
  function dealStop(deck, k, sel) {
    const pile = [];
    const rest = [...deck];
    for (let i = 0; i < k; i++) pile.unshift(rest.shift());
    return [...pile, sel, ...rest];
  }
  // 해적 n명이 금화 g개를 나누는 제안(맨 앞 해적이 제안, 절반 이상 찬성해야 통과)
  function pirates(n, g = 100) {
    if (n === 1) return [g];
    const prev = pirates(n - 1, g); // 뒤쪽 n−1명의 몫
    const need = Math.ceil(n / 2) - 1; // 제안자 말고 더 필요한 찬성표
    const order = prev.map((v, i) => [v, i]).sort((a, b) => a[0] - b[0]).slice(0, need);
    const out = Array(n).fill(0);
    let used = 0;
    order.forEach(([v, i]) => { out[i + 1] = v + 1; used += v + 1; });
    out[0] = g - used;
    return out;
  }
  // 50 근처 제곱: (50 + a)² = (25 + a) × 100 + a²
  const square50 = (n) => { const a = n - 50; return { a, left: 25 + a, right: a * a, value: (25 + a) * 100 + a * a }; };

  // ── 35차분 ──
  // 보이지 않는 덱의 짝: 숫자 합이 13(K는 짝 없이 K끼리), 무늬는 ♠↔♦, ♣↔♥. 화투는 달 합이 13.
  function invisibleMate(id) {
    const h = /^H(\d+)([A-Z])$/.exec(id);
    if (h) {
      // 같은 달 안에서의 순서(0~3)를 지키며 달만 13 − 달로
      const deck = hwatuDeck();
      const month = (c) => Number(/^H(\d+)/.exec(c)[1]);
      const m0 = month(id);
      const k = deck.filter((c) => month(c) === m0).indexOf(id);
      return deck.filter((c) => month(c) === 13 - m0)[k];
    }
    const m = /^(10|[2-9AJQK])([SHDC])$/.exec(id);
    const vals = { A: 1, J: 11, Q: 12, K: 13 };
    const names = { 1: 'A', 11: 'J', 12: 'Q', 13: 'K' };
    const v = vals[m[1]] || Number(m[1]);
    const suit = { S: 'D', D: 'S', C: 'H', H: 'C' }[m[2]];
    const mv = v === 13 ? 13 : 13 - v;
    return `${names[mv] || mv}${suit}`;
  }

  // ── 36차분 ──
  // 손가락 곱셈(6~10): 접은(편) 손가락 수 합 × 10 + 남은 손가락 곱
  const fingerMult = (a, b) => { const up = (a - 5) + (b - 5); const down = (10 - a) * (10 - b); return { up, down, value: up * 10 + down }; };
  // 뒤러의 마방진(1514)
  const DURER = [[16, 3, 2, 13], [5, 10, 11, 8], [9, 6, 7, 12], [4, 15, 14, 1]];

  // ── 37차분 ──
  // 27장 마술(제르곤): 엎어서 셋으로 나눠 놓은 뒤 고른 더미를 place(0 위, 1 가운데, 2 아래)에 넣어 모은다
  const gergonneRound = (deck, chosen, place) => {
    const piles = [[], [], []];
    deck.forEach((c, i) => piles[i % 3].unshift(c));
    const k = piles.findIndex((pl) => pl.includes(chosen));
    const others = [0, 1, 2].filter((j) => j !== k).map((j) => piles[j]);
    others.splice(place, 0, piles[k]);
    return others.flat();
  };
  // 원하는 자리 n(1~27): n-1을 3진법으로(일의 자리부터) 쓰되 둘째 판은 엎어 놓으며 순서가 뒤집혀 2-d
  const gergonnePlan = (n) => { const m = n - 1; return [m % 3, 2 - (Math.floor(m / 3) % 3), Math.floor(m / 9)]; };
  // 요세푸스: 원으로 놓고 1번부터 하나 건너 하나씩(2, 4, …) 뺄 때 빠지는 순서와 남는 자리
  const josephusOrder = (n) => {
    const ring = Array.from({ length: n }, (_, i) => i + 1);
    const out = [];
    let i = 1;
    while (ring.length > 1) { i %= ring.length; out.push(ring.splice(i, 1)[0]); i += 1; }
    return { out, last: ring[0] };
  };
  const josephus = (n) => { let p = 1; while (p * 2 <= n) p *= 2; return 2 * (n - p) + 1; };
  // 사물함(동전 뒤집기): k번째 판에 k의 배수 자리를 뒤집는다. 홀수 번 뒤집힌 자리
  const lockers = (n) => {
    const flips = Array(n + 1).fill(0);
    for (let k = 1; k <= n; k++) for (let j = k; j <= n; j += k) flips[j] += 1;
    return flips.map((f, j) => j).filter((j) => j > 0 && flips[j] % 2 === 1);
  };

  // ── 38차분 ──
  // 피아노 마술: 쌍 n개를 나눠 놓고 외톨이를 A에 올린 뒤 각 더미 장수
  const pianoPiles = (n) => ({ a: n + 1, b: n });
  // 뷔퐁의 바늘: 길이 l 막대가 간격 d 줄에 걸칠 확률(l ≤ d)
  const buffonP = (l, d) => (2 * l) / (Math.PI * d);
  // 큰 공 위에 작은 공을 얹어 떨어뜨릴 때(탄성 충돌) 작은 공이 튀어 오르는 높이 배수
  const stackBounce = (M, m) => ((3 * M - m) / (M + m)) ** 2;

  // ── 조사 바로잡기 ──
  // 마술 문장은 "${deckName}를"처럼 틀에서 만들어져 "덱를", "7를", "광를"이 생길 수 있다.
  // 앞 글자의 받침(숫자는 읽는 소리)에 맞춰 을/를, 은/는, 이/가, 과/와를 고친다.
  // 한글 뒤에서는 틀릴 일이 확실한 경우만 고친다: 받침 뒤 "를·와", 받침 없는 뒤 "과"(효과·사과 같은 낱말 제외).
  const josaTail = (ch) => {
    const c = ch.charCodeAt(0) - 0xac00;
    if (c >= 0 && c < 11172) return c % 28 ? 1 : 0;
    if (ch >= '0' && ch <= '9') return '013678'.includes(ch) ? 1 : 0;
    return -1;
  };
  const JOSA = { 을: ['를', '을'], 를: ['를', '을'], 은: ['는', '은'], 는: ['는', '은'], 이: ['가', '이'], 가: ['가', '이'], 과: ['와', '과'], 와: ['와', '과'] };
  const GWA_WORD = '효사초교부다';
  function fixJosa(str) {
    return str.replace(/([가-힣0-9])(을|를|은|는|이|가|과|와)(?=[\s,.!?"'”’·:;)\]]|$)/g, (m, ch, j, at) => {
      const b = josaTail(ch);
      if (b < 0) return m;
      const want = JOSA[j][b];
      if (want === j) return m;
      if (ch >= '0' && ch <= '9') {
        // 12,000 같은 수나 소수는 그대로 둔다
        return /[,.]\d*$/.test(str.slice(Math.max(0, at - 6), at + 1)) ? m : ch + want;
      }
      if ((j === '를' || j === '와') && b === 1) return ch + want;
      if (j === '과' && b === 0 && !GWA_WORD.includes(ch)) return ch + want;
      return m;
    });
  }
  function fixJosaDeep(obj) {
    if (Array.isArray(obj)) obj.forEach((v, i) => { if (typeof v === 'string') obj[i] = fixJosa(v); else fixJosaDeep(v); });
    else if (obj && typeof obj === 'object') Object.keys(obj).forEach((k) => { const v = obj[k]; if (typeof v === 'string') obj[k] = fixJosa(v); else fixJosaDeep(v); });
    return obj;
  }

  const api = {
    fixJosa, fixJosaDeep,
    stackBounce, pianoPiles, buffonP,
    gergonneRound, gergonnePlan, josephusOrder, josephus, lockers,
    fingerMult, DURER,
    invisibleMate,
    dealStop, pirates, square50,
    pegTriangle, reverseAdd, collatz,
    oneWeighing, dayOfYear,
    fewestCoins, handshakes,
    COIN_MM, stackCount, riffle,
    gridSafeProb, squaresInGrid, binaryFingers, dealTwo,
    mirrorImages, clockOverlaps, daysLater,
    vonNeumann, rate,
    bulgarianStep, bulgarianRun, petals,
    peasantMultiply, teenMultiply, nineFingers,
    boardXor, boardFlipFor, fifthRoot,
    binaryBags, doomsday, hatCalls,
    leverDistance, COIN_G, longestRun,
    twelveCoinPlan, twelveCoinDecode, twelveCoinOutcome, montySwitchWins,
    pentagram, wythoffSafe, wythoffMove, foldThickness,
    hanoi, mirrorPos,
    penneyCorr, penneyWin, penneyCounter, nearHundred,
    coinPairMove, coinPairs, benford, leadDigit,
    nimSum, nimMove, balancedTernary, birthdayProb,
    bachetObjects, bachetDecode, findHeavy, coinOverhang, DEBRUIJN, deBruijnFind,
    dealHands, stackForDealer, wordWalk, rollingTurns, minusDigits, lineCount,
    dominoSet, dominoChain, coinTriangle, intuitionSplit,
    outFaro, faroPeriod, crimpLocate, digitRoot, russiaNumber, fallTime,
    clockTap, doubleUndercut,
    kruskalPathBy, kruskalDeckBy, hwKruskalValue, binaryQuestions, touchCode,
    fourPiles, digitTriangle, gaussSum, times11,
    cutToMonth, calendarColumn, squareRoot,
    sixteen, missingMonth, phoneCalc, forceMatrix,
    threeDice, oddHand, LO_SHU,
    fibo10, lightningSum, monthCodes, weekdayOf, square5, twelvePiles,
    crt357, kaprekar, bachet, dealBack, threePileSum, cardCode,
    trick1089, birthdayCode, missingDigit, magicSquare, ageCards, diceHiddenSum, coveredIsHeads, cupsSolution,
    MUTUS, MUTUS_LETTERS, mutusLayout, mutusFind, isPi,
    spellStack, spellDeal, gatherAt, gergonnePlaces, tenToNineteen, flipTop, cutDeeper, groupsComplete, redCount, blackCount,
    RANKS, SUITS, fullDeck, rankOf, suitOf, rankIndex, seeded, shuffle,
    columns21, gather21, fourAces, overhandPeelTop, overhandRunToLast, clock,
    pileValue, makePiles, thirdPileValue, kruskalValue, kruskalPath, kruskalEnd, kruskalDeck,
    downUnder, cheneyEncode, cheneyDecode,
    isRed, gilbreath, stebbinsDeck, stebbinsNext, cut, flipTopTwo, flipEverySecond,
    HWATU_KINDS, MONTHS, hwatuDeck, monthOf, nextMonth, cycleDeck, makeMonthPiles, thirdMonth,
    BINARY_BITS, monthsWithBit, sumAnswers, equivoqueAlwaysEnds,
  };
  globalThis.Logic = api;
})();
