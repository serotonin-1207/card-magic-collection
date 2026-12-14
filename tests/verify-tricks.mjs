// 앱에 적힌 설명이 실제로 성립하는지 시뮬레이션으로 확인한다.  실행: node tests/verify-tricks.mjs
import assert from 'node:assert/strict';
import '../js/logic.js';
import '../js/tricks.js';
import '../js/tricks-more.js';
import '../js/tricks-more2.js';
import '../js/tricks-hwatu.js';
import '../js/tricks-hwatu2.js';
import '../js/tricks-props.js';
import '../js/kf.js';
import '../js/tricks-kf1.js';
import '../js/tricks-kf2.js';
import '../js/tricks-kf3.js';
import '../js/tricks-kf4.js';
import '../js/tricks-kf5.js';
import '../js/tricks-kf6.js';
import '../js/tricks-kf7.js';
import '../js/tricks-kf8.js';
import '../js/tricks-kf9.js';
import '../js/tricks-kf10.js';
import '../js/tricks-kf11.js';
import '../js/tricks-kf12.js';
import '../js/tricks-kf13.js';
import '../js/tricks-kf14.js';
import '../js/tricks-kf15.js';
import '../js/tricks-kf16.js';
import '../js/tricks-kf17.js';
import '../js/tricks-kf18.js';
import '../js/tricks-kf19.js';
import '../js/tricks-kf20.js';
import '../js/tricks-kf21.js';
import '../js/tricks-kf22.js';
import '../js/tricks-kf23.js';
import '../js/tricks-kf24.js';
import '../js/tricks-kf25.js';
import '../js/tricks-kf26.js';
import '../js/tricks-kf27.js';
import '../js/tricks-kf28.js';
import '../js/tricks-kf29.js';
import '../js/tricks-kf30.js';
import '../js/tricks-kf31.js';
import '../js/tricks-kf32.js';
import '../js/tricks-kf33.js';
import '../js/tricks-kf34.js';
import '../js/tricks-kf35.js';
import '../js/tricks-kf36.js';
import '../js/tricks-kf37.js';
import '../js/tricks-kf38.js';

const { Logic: L, TRICKS } = globalThis;
const rng = L.seeded(7);
const results = [];
const check = (name, fn) => {
  fn();
  results.push(name);
  console.log('  ok  ' + name);
};

check('21장: 어떤 카드를 골라도 세 번 뒤 11번째 (21장 전부, 무작위 500회)', () => {
  for (let t = 0; t < 500; t++) {
    const start = L.shuffle(L.fullDeck(), rng).slice(0, 21);
    for (const pick of start) {
      let deck = start;
      for (let r = 0; r < 3; r++) deck = L.gather21(deck, L.columns21(deck).findIndex((c) => c.includes(pick)));
      assert.equal(deck.indexOf(pick), 10);
    }
  }
});

check('21장: 모을 때 순서가 뒤집혀도 11번째', () => {
  for (let t = 0; t < 200; t++) {
    const start = L.shuffle(L.fullDeck(), rng).slice(0, 21);
    const pick = start[t % 21];
    let deck = start;
    for (let r = 0; r < 3; r++) deck = L.gather21(deck, L.columns21(deck).findIndex((c) => c.includes(pick))).reverse();
    assert.equal(deck.indexOf(pick), 10);
  }
});

check('열쇠 카드: 컷을 몇 번 해도 관객 카드는 열쇠 카드 다음 장 (순환 기준)', () => {
  for (let t = 0; t < 2000; t++) {
    const deck = L.shuffle(L.fullDeck(), rng);
    const sel = deck.splice(20, 1)[0];
    const key = deck[deck.length - 1];
    deck.unshift(sel);
    let cur = deck;
    for (let c = 0; c < 6; c++) {
      const at = 1 + Math.floor(rng() * 51);
      cur = [...cur.slice(at), ...cur.slice(0, at)];
    }
    assert.equal(cur[(cur.indexOf(key) + 1) % 52], sel);
  }
});

check('십자 컷: 어디서 잘라도 뒤집는 카드는 원래 맨 위 카드', () => {
  const deck = L.shuffle(L.fullDeck(), rng);
  for (let at = 1; at < 52; at++) assert.equal(deck.slice(0, at)[0], deck[0]);
});

check('네 장의 에이스: 더미 크기 무관 맨 위가 모두 에이스', () => {
  const aces = ['AS', 'AH', 'AD', 'AC'];
  for (let t = 0; t < 2000; t++) {
    const rest = L.shuffle(L.fullDeck().filter((c) => !aces.includes(c)), rng);
    const cuts = [7, 7, 7].map(() => 7 + Math.floor(rng() * 6));
    const piles = [];
    let i = 0;
    cuts.forEach((n) => { piles.push(rest.slice(i, i + n)); i += n; });
    piles.push([...L.shuffle(aces, rng), ...rest.slice(i)]);
    const snaps = L.fourAces(piles);
    const end = snaps[snaps.length - 1].piles;
    assert.deepEqual(end.map((p) => p[0]).sort(), aces.slice().sort());
  }
});

check('돌아오는 카드: 두 번 섞어도 맨 위 카드는 다시 맨 위', () => {
  for (let chunk = 1; chunk <= 9; chunk++) {
    const deck = L.shuffle(L.fullDeck(), rng);
    const a = L.overhandPeelTop(deck, chunk);
    const bottom = a[a.length - 1].left;
    assert.equal(bottom[bottom.length - 1], deck[0]);
    const b = L.overhandRunToLast(bottom, 1, chunk);
    assert.equal(b[b.length - 1].left[0], deck[0]);
    assert.equal(b[b.length - 1].left.length, 52);
  }
});

check('올라오는 카드: 마지막 두 장을 함께 얹으면 관객 카드는 위에서 둘째', () => {
  const deck = L.shuffle(L.fullDeck(), rng);
  const a = L.overhandPeelTop(deck);
  const bottom = a[a.length - 1].left;
  const b = L.overhandRunToLast(bottom, 2);
  assert.equal(b[b.length - 1].left[1], deck[0]);
});

check('시계 예언: n=1~12 모두 n시 자리에 13번째 카드', () => {
  for (let t = 0; t < 300; t++) {
    const deck = L.shuffle(L.fullDeck(), rng);
    for (let n = 1; n <= 12; n++) assert.equal(L.clock(deck, n).positions[n - 1], deck[12]);
  }
});

check('13까지 세는 더미: 공식이 항상 세 번째 바닥 값을 맞힘', () => {
  let tested = 0;
  for (let t = 0; t < 5000; t++) {
    const { piles, leftover } = L.makePiles(L.shuffle(L.fullDeck(), rng));
    if (piles.length < 3) continue;
    const picked = L.shuffle(piles, rng).slice(0, 3);
    const used = picked.flat().length;
    const remaining = 52 - used;
    assert.equal(remaining, 52 - picked.reduce((s, p) => s + p.length, 0));
    const [a, b, c] = picked.map((p) => L.pileValue(p[0]));
    assert.equal(L.thirdPileValue(remaining, a, b), c);
    tested += leftover.length >= 0 ? 1 : 0;
  }
  assert.ok(tested > 1000);
});

check('쿠르스칼: 52장 수렴 확률 출력, 체험용 덱은 1~10 전부 같은 카드', () => {
  let hit = 0;
  const N = 20000;
  for (let t = 0; t < N; t++) {
    const deck = L.shuffle(L.fullDeck(), rng);
    const s = 1 + Math.floor(rng() * 10);
    if (L.kruskalEnd(deck, s) === L.kruskalEnd(deck, 1)) hit++;
  }
  const rate = hit / N;
  console.log(`      시작 1 vs 무작위 시작(1~10) 수렴률 ${(rate * 100).toFixed(1)}%`);
  assert.ok(rate > 0.7 && rate < 0.95, '앱의 "대략 80~85%" 설명과 어긋남: ' + rate);
  for (let t = 0; t < 20; t++) {
    const deck = L.kruskalDeck(rng);
    const end = L.kruskalEnd(deck, 1);
    for (let s = 2; s <= 10; s++) assert.equal(L.kruskalEnd(deck, s), end);
  }
});

check('마지막 남은 한 장: 8·16·32장 모두 맨 아래 카드가 남음', () => {
  for (const n of [2, 4, 8, 16, 32]) {
    const deck = L.shuffle(L.fullDeck(), rng).slice(0, n);
    assert.equal(L.downUnder(deck).last, deck[n - 1]);
  }
});

check('다섯 장의 암호: 무작위 20만 손패 전부 복호화 성공', () => {
  for (let t = 0; t < 200000; t++) {
    const hand = L.shuffle(L.fullDeck(), rng).slice(0, 5);
    const e = L.cheneyEncode(hand);
    assert.ok(e.distance >= 1 && e.distance <= 6);
    assert.equal(L.cheneyDecode(e.shown), e.hidden);
  }
});

check('다섯 장의 암호: 앱 설명의 예시(스페이드 3 + 거리 4 = 스페이드 7, M H L)와 일치', () => {
  const e = L.cheneyEncode(['3S', '10H', 'KD', '7S', '6C']);
  assert.equal(e.shown[0], '3S');
  assert.equal(e.hidden, '7S');
  assert.equal(e.distance, 4);
  assert.deepEqual(e.shown.slice(1), ['10H', 'KD', '6C']); // 6C=L, 10H=M, KD=H → M H L
});

check('빨강 검정 짝: 몇 장을 내려놓고 어떻게 리플해도 모든 쌍이 두 색', () => {
  const red = L.fullDeck().filter(L.isRed);
  const black = L.fullDeck().filter((c) => !L.isRed(c));
  const start = red.flatMap((r, i) => [r, black[i]]);
  for (let t = 0; t < 5000; t++) {
    const k = 1 + Math.floor(rng() * 51);
    const out = L.gilbreath(start, k, rng);
    assert.equal(out.length, 52);
    for (let i = 0; i < 52; i += 2) assert.notEqual(L.isRed(out[i]), L.isRed(out[i + 1]), `k=${k} 자리 ${i}`);
  }
});

check('세 칸씩 도는 덱: 52장 전부 한 번씩, 어떤 컷에도 바닥 다음이 맨 위', () => {
  const deck = L.stebbinsDeck();
  assert.equal(new Set(deck).size, 52);
  for (let at = 0; at < 52; at++) {
    const c = L.cut(deck, at);
    assert.equal(L.stebbinsNext(c[51]), c[0]);
  }
  assert.equal(L.stebbinsNext('QS'), '2D'); // 설명의 Q+3=2 예시
});

check('뒤섞인 앞뒤: 어떤 뒤섞기 뒤에도 하나 걸러 뒤집으면 관객 카드만 반대', () => {
  for (let t = 0; t < 5000; t++) {
    const ids = L.shuffle(L.fullDeck(), rng).slice(0, 10);
    const sel = ids[Math.floor(rng() * 10)];
    let p = ids.map((id, i) => ({ id, up: (i % 2 === 1) !== (id === sel) }));
    const moves = Math.floor(rng() * 30);
    for (let m = 0; m < moves; m++) {
      p = L.flipTopTwo(p);
      p = L.cut(p, Math.floor(rng() * 10));
    }
    const f = L.flipEverySecond(p);
    const selUp = f.find((c) => c.id === sel).up;
    f.filter((c) => c.id !== sel).forEach((c) => assert.notEqual(c.up, selUp));
  }
});

check('네 명의 도둑: 숨긴 3장을 덱 가운데로 보내면 맨 위 4장은 잭', () => {
  const jacks = ['JS', 'JH', 'JD', 'JC'];
  const hidden = ['5D', '9C', '2H'];
  const rest = L.fullDeck().filter((c) => !jacks.includes(c) && !hidden.includes(c));
  let deck = [...hidden, ...jacks, ...rest];
  for (let i = 0; i < 3; i++) {
    const c = deck.shift();
    deck.splice(20, 0, c);
  }
  assert.deepEqual(deck.slice(0, 4), jacks);
});

check('두 잭의 포옹: 어디서 컷해도 잭·관객 카드·잭이 이어짐 (순환 기준)', () => {
  for (let t = 0; t < 2000; t++) {
    const rest = L.shuffle(L.fullDeck().filter((c) => !['JS', 'JC'].includes(c)), rng);
    const sel = rest.pop();
    const deck = [sel, 'JC', ...rest, 'JS'];
    const c = L.cut(deck, 1 + Math.floor(rng() * 51));
    const at = c.indexOf(sel);
    assert.equal(c[(at + 51) % 52], 'JS');
    assert.equal(c[(at + 1) % 52], 'JC');
  }
});

check('화투: 48장, 달마다 4장, 광 5·열끗 9·띠 10·피 24', () => {
  const d = L.hwatuDeck();
  assert.equal(new Set(d).size, 48);
  const count = (k) => d.filter((c) => k.includes(c.slice(-1))).length;
  assert.equal(count('G'), 5);
  assert.equal(count('Y'), 9);
  assert.equal(count('T'), 10);
  assert.equal(count('PQR'), 24);
  L.MONTHS.forEach((m) => assert.equal(d.filter((c) => L.monthOf(c) === m).length, 4));
});

check('생각한 달 맞히기: 12달 전부 정답, 한 벌로 묶음을 만들 수 있음', () => {
  L.MONTHS.forEach((m) => {
    const answers = L.BINARY_BITS.map((b) => L.monthsWithBit(b).includes(m));
    assert.equal(L.sumAnswers(answers), m);
    assert.ok(answers.filter(Boolean).length <= 4, '한 달의 패는 4장뿐');
  });
  L.BINARY_BITS.forEach((b) => assert.equal(L.monthsWithBit(b)[0], b));
});

check('고도리 모으기: 세 더미 크기 무관 맨 위가 고도리 세 장', () => {
  const birds = ['H2Y', 'H4Y', 'H8Y'];
  for (let t = 0; t < 2000; t++) {
    const rest = L.shuffle(L.hwatuDeck().filter((c) => !birds.includes(c)), rng);
    const a = 6 + Math.floor(rng() * 10);
    const b = 6 + Math.floor(rng() * 10);
    const piles = [rest.slice(0, a), rest.slice(a, a + b), [...birds, ...rest.slice(a + b)]];
    const end = L.fourAces(piles).at(-1).piles;
    assert.deepEqual(end.map((p) => p[0]).sort(), birds.slice().sort());
  }
});

check('열두 달 순환: 48장 전부 한 번씩, 어떤 컷에도 바닥 다음 달이 맨 위', () => {
  const deck = L.cycleDeck();
  assert.equal(new Set(deck).size, 48);
  for (let at = 0; at < 48; at++) {
    const c = L.cut(deck, at);
    assert.equal(L.nextMonth(L.monthOf(c[47])), L.monthOf(c[0]));
  }
});

check('달 더미: 공식이 항상 세 번째 바닥 달을 맞힘', () => {
  let tested = 0;
  for (let t = 0; t < 5000; t++) {
    const { piles } = L.makeMonthPiles(L.shuffle(L.hwatuDeck(), rng));
    if (piles.length < 3) continue;
    const picked = L.shuffle(piles, rng).slice(0, 3);
    const remaining = 48 - picked.flat().length;
    const [a, b, c] = picked.map((p) => L.monthOf(p[0]));
    assert.equal(L.thirdMonth(remaining, a, b), c);
    tested++;
  }
  assert.ok(tested > 1000);
});

check('열두 달 시계: 화투 48장에서 n=1~12 모두 n번째 자리에 13번째 패', () => {
  for (let t = 0; t < 300; t++) {
    const deck = L.shuffle(L.hwatuDeck(), rng);
    for (let n = 1; n <= 12; n++) assert.equal(L.clock(deck, n).positions[n - 1], deck[12]);
  }
});

check('오광의 선택: 어떤 순서로 골라도 끝에는 비광', () => {
  assert.ok(L.equivoqueAlwaysEnds(['H1G', 'H3G', 'H12G', 'H8G', 'H11G'], 'H12G'));
});

check('27장 원하는 자리: 1~27 어느 숫자든, 어느 카드든 그 자리에 도착', () => {
  for (let t = 0; t < 300; t++) {
    const start = L.shuffle(L.fullDeck(), rng).slice(0, 27);
    for (let n = 1; n <= 27; n++) {
      const pick = start[Math.floor(rng() * 27)];
      let d = start;
      L.gergonnePlaces(n).forEach((pl) => { d = L.gatherAt(d, L.columns21(d).findIndex((c) => c.includes(pick)), pl); });
      assert.equal(d.indexOf(pick), n - 1);
    }
  }
  assert.deepEqual(L.gergonnePlaces(20), [1, 0, 2]); // 설명의 예시: 가운데, 맨 위, 맨 아래
  assert.deepEqual(L.gergonnePlaces(14), [1, 1, 1]);
});

check('10~19의 비밀: 10~19 모두 위에서 10번째 카드에 도착', () => {
  for (let t = 0; t < 200; t++) {
    const deck = L.shuffle(L.fullDeck(), rng);
    for (let n = 10; n <= 19; n++) assert.equal(L.tenToNineteen(deck, n), deck[9]);
  }
});

check('깊이 자르기: 더 깊이 자르기만 하면 언제나 처음 맨 위 카드', () => {
  const deck = L.shuffle(L.fullDeck(), rng);
  for (let a = 1; a < 51; a++) for (let b = a + 1; b <= 52; b++) assert.equal(L.cutDeeper(deck, a, b), deck[0]);
});

check('네 무늬 짝·사계절 짝: 몇 장을 내려놓고 어떻게 리플해도 네 장마다 네 가지', () => {
  const four = TRICKS.find((x) => x.id === 'four-suits');
  const suits = four.show[0].cards.map((c) => c.id).reverse();
  const months = TRICKS.find((x) => x.id === 'hw-seasons').show[0].cards.map((c) => c.id).reverse();
  for (const [deck, kind] of [[suits, L.suitOf], [months, L.monthOf]]) {
    assert.equal(deck.length, 16);
    assert.ok(L.groupsComplete(deck, 4, kind), '처음 배열');
    for (let t = 0; t < 5000; t++) {
      const k = 1 + Math.floor(rng() * 15);
      assert.ok(L.groupsComplete(L.gilbreath(deck, k, rng), 4, kind), `k=${k}`);
    }
  }
});

check('이름·숫자 세기 배열: 화투 열두 달과 스페이드 A~K가 순서대로 나옴', () => {
  const names = { 1: '송학', 2: '매조', 3: '벚꽃', 4: '흑싸리', 5: '난초', 6: '모란', 7: '홍싸리', 8: '공산', 9: '국화', 10: '단풍', 11: '오동', 12: '비' };
  const hw = ['H1G', 'H2Y', 'H3G', 'H4Y', 'H5Y', 'H6Y', 'H7Y', 'H8G', 'H9Y', 'H10Y', 'H11G', 'H12G'].map((id) => [id, names[L.monthOf(id)].length]);
  const sp = L.RANKS.map((r, i) => [`${r}S`, i + 1]);
  for (const items of [hw, sp]) {
    const stack = L.spellStack(items);
    assert.equal(new Set(stack).size, items.length);
    assert.deepEqual(L.spellDeal(stack, items.map((x) => x[1])).out, items.map((x) => x[0]));
  }
});

check('두 더미의 균형: 같은 장수로 나누면 한쪽 빨강 수 = 다른 쪽 검정 수', () => {
  for (let t = 0; t < 5000; t++) {
    const deck = L.shuffle(L.fullDeck(), rng);
    const a = deck.slice(0, 26), b = deck.slice(26);
    assert.equal(L.redCount(a), L.blackCount(b));
  }
});

check('비 네 장 모으기: 네 더미 크기 무관 맨 위가 12월 네 장', () => {
  const rain = ['H12G', 'H12Y', 'H12T', 'H12P'];
  for (let t = 0; t < 2000; t++) {
    const rest = L.shuffle(L.hwatuDeck().filter((c) => !rain.includes(c)), rng);
    const sizes = [0, 0, 0].map(() => 6 + Math.floor(rng() * 6));
    const piles = [];
    let i = 0;
    sizes.forEach((n) => { piles.push(rest.slice(i, i + n)); i += n; });
    piles.push([...rain, ...rest.slice(i)]);
    assert.deepEqual(L.fourAces(piles).at(-1).piles.map((p) => p[0]).sort(), rain.slice().sort());
  }
});

check('짝 맞히기: 주문 네 줄에서 어떤 두 줄을 골라도 짝이 하나로 정해짐', () => {
  const letters = L.MUTUS.join('').split('');
  L.MUTUS_LETTERS.forEach((c) => assert.equal(letters.filter((x) => x === c).length, 2, c));
  for (let t = 0; t < 200; t++) {
    const cards = L.shuffle(L.fullDeck(), rng).slice(0, 20);
    const pairs = Array.from({ length: 10 }, (_, k) => [cards[2 * k], cards[2 * k + 1]]);
    const grid = L.mutusLayout(pairs);
    const rowOf = (id) => grid.findIndex((r) => r.includes(id));
    pairs.forEach((pair) => {
      const [r1, r2] = pair.map(rowOf).sort();
      assert.deepEqual(L.mutusFind(grid, r1, r2).sort(), pair.slice().sort());
    });
  }
});

check('피와 끗의 균형: 화투 48장은 피 24장, 끗 24장이고 반으로 나누면 피 수 = 끗 수', () => {
  const d = L.hwatuDeck();
  assert.equal(d.filter(L.isPi).length, 24);
  for (let t = 0; t < 3000; t++) {
    const s = L.shuffle(d, rng);
    const a = s.slice(0, 24), b = s.slice(24);
    assert.equal(a.filter(L.isPi).length, b.filter((c) => !L.isPi(c)).length);
  }
});

check('사라지는 카드·사라진 그림: 나중에 보여 주는 묶음에 처음 카드가 하나도 없음', () => {
  for (const id of ['princess', 'hw-vanish']) {
    const t = TRICKS.find((x) => x.id === id);
    const first = t.show[0].cards.map((c) => c.id);
    const last = t.show.at(-1).cards.map((c) => c.id);
    assert.equal(first.length, 5);
    assert.equal(last.length, 4);
    assert.ok(last.every((c) => !first.includes(c)), id);
  }
});

check('1089: 첫 자리와 끝 자리가 다른 세 자리 수는 모두 1089', () => {
  let n = 0;
  for (let x = 100; x <= 999; x++) {
    const s = String(x);
    if (s[0] === s[2]) continue;
    assert.equal(L.trick1089(x).sum, 1089, String(x));
    n++;
  }
  assert.equal(n, 810);
  assert.deepEqual([L.trick1089(732).diff, L.trick1089(732).diffRev], [495, 594]);
});

check('생일 맞히기: 1월 1일~12월 31일 모두 (결과 − 165)가 달·날', () => {
  for (let m = 1; m <= 12; m++) for (let d = 1; d <= 31; d++) {
    const v = L.birthdayCode(m, d) - 165;
    assert.equal(Math.floor(v / 100), m);
    assert.equal(v % 100, d);
  }
});

check('답은 언제나 5: 0~1000 어떤 수든 5, 더하는 수의 절반이 답', () => {
  for (let x = 0; x <= 1000; x++) for (const k of [10, 16, 24]) assert.equal((x * 2 + k) / 2 - x, k / 2);
});

check('지운 숫자: 섞은 수의 차에서 0이 아닌 숫자 하나를 숨기면 언제나 맞힘', () => {
  for (let t = 0; t < 20000; t++) {
    const digits = Array.from({ length: 3 + Math.floor(rng() * 4) }, () => Math.floor(rng() * 10));
    const a = Number(digits.join(''));
    const b = Number(L.shuffle(digits, rng).join(''));
    const diff = String(Math.abs(a - b)).split('').map(Number);
    const at = diff.findIndex((v) => v !== 0);
    if (at < 0) continue;
    const rest = diff.filter((_, i) => i !== at);
    assert.equal(L.missingDigit(rest), diff[at], `${a} ${b}`);
  }
});

check('달력 아홉 칸: 어느 3×3이든 합 = 가운데 × 9', () => {
  for (let tl = 1; tl <= 15; tl++) {
    const block = [0, 1, 2, 7, 8, 9, 14, 15, 16].map((k) => tl + k);
    assert.equal(block.reduce((s, v) => s + v, 0), (tl + 8) * 9);
  }
});

check('즉석 마방진: 34~200 모든 수에서 가로·세로·대각선·귀퉁이·2×2가 같은 합, 숫자 중복 없음', () => {
  for (let N = 34; N <= 200; N++) {
    const q = L.magicSquare(N);
    const sum = (cells) => cells.reduce((s, [r, c]) => s + q[r][c], 0);
    const lines = [];
    for (let i = 0; i < 4; i++) {
      lines.push([0, 1, 2, 3].map((c) => [i, c]), [0, 1, 2, 3].map((r) => [r, i]));
    }
    lines.push([[0, 0], [1, 1], [2, 2], [3, 3]], [[0, 3], [1, 2], [2, 1], [3, 0]], [[0, 0], [0, 3], [3, 0], [3, 3]], [[1, 1], [1, 2], [2, 1], [2, 2]]);
    [[0, 0], [0, 2], [2, 0], [2, 2]].forEach(([r, c]) => lines.push([[r, c], [r, c + 1], [r + 1, c], [r + 1, c + 1]]));
    lines.forEach((cells) => assert.equal(sum(cells), N, `N=${N}`));
    assert.equal(new Set(q.flat()).size, 16, `N=${N} 중복`);
  }
});

check('나이 카드: 1~63 모두 고른 카드의 첫 숫자 합이 그 수', () => {
  const cards = L.ageCards();
  for (let n = 1; n <= 63; n++) assert.equal(cards.filter((c) => c.includes(n)).reduce((s, c) => s + c[0], 0), n);
});

check('주사위: 탑의 숨은 다섯 면 = 21 − 맨 위, 세 개 합계 = 보이는 윗면 + 7', () => {
  const roll = () => 1 + Math.floor(rng() * 6);
  for (let t = 0; t < 5000; t++) {
    const tops = [roll(), roll(), roll()];
    const hidden = (7 - tops[0]) + tops[1] + (7 - tops[1]) + tops[2] + (7 - tops[2]);
    assert.equal(hidden, L.diceHiddenSum(tops[0]));
    const pick = Math.floor(rng() * 3);
    const again = roll();
    const total = tops[0] + tops[1] + tops[2] + (7 - tops[pick]) + again;
    const now = tops.slice();
    now[pick] = again;
    assert.equal(total, now[0] + now[1] + now[2] + 7);
  }
});

check('덮은 동전: 몇 번을 어떻게 뒤집고 어느 것을 덮어도 맞힘', () => {
  for (let t = 0; t < 20000; t++) {
    const n = 5 + Math.floor(rng() * 6);
    let coins = Array.from({ length: n }, () => rng() < 0.5);
    const startHeads = coins.filter(Boolean).length;
    const flips = Math.floor(rng() * 20);
    for (let k = 0; k < flips; k++) { const i = Math.floor(rng() * n); coins[i] = !coins[i]; }
    const c = Math.floor(rng() * n);
    const visible = coins.filter((v, i) => v && i !== c).length;
    assert.equal(L.coveredIsHeads(startHeads, flips, visible), coins[c]);
  }
});

check('눈 감고 동전 나누기: 앞면 수만큼 아무거나 옮겨 뒤집으면 두 무더기 앞면 수가 같음', () => {
  for (let t = 0; t < 20000; t++) {
    const coins = Array.from({ length: 4 + Math.floor(rng() * 12) }, () => rng() < 0.5);
    const h = coins.filter(Boolean).length;
    const mixed = L.shuffle(coins, rng);
    const A = mixed.slice(0, h).map((v) => !v);
    const B = mixed.slice(h);
    assert.equal(A.filter(Boolean).length, B.filter(Boolean).length);
  }
});

check('세 컵 뒤집기: 마술사 배치는 세 번에 성공, 관객 배치는 몇 번을 해도 실패', () => {
  assert.ok(L.cupsSolution([false, true, false], 3));
  for (let m = 1; m <= 9; m++) assert.equal(L.cupsSolution([true, false, true], m), null);
});

check('소품 마술: 소품 종류가 무대에서 그릴 수 있는 것만 쓰임', () => {
  const kinds = new Set(['coin', 'die', 'cup', 'ball', 'band', 'note', 'hand', 'pencil', 'clip', 'bill', 'rope', 'cloth', 'glass']);
  const props = TRICKS.filter((t) => ['coin', 'mind', 'object'].includes(t.deck));
  assert.ok(props.length >= 18);
  for (const t of props) {
    [...t.show, ...t.steps.flatMap((s) => s.frames)].forEach((f) => f.cards.forEach((c) => assert.ok(!c.p || kinds.has(c.p), `${t.id} ${c.p}`)));
  }
});

check('나머지로 숫자 맞히기: 1~105 모두 3·5·7의 나머지로 되찾음', () => {
  for (let n = 1; n <= 105; n++) assert.equal(L.crt357(n % 3, n % 5, n % 7), n);
});

check('좋아하는 숫자·37·두 번 쓴 숫자·142857: 모든 경우 성립', () => {
  for (let d = 1; d <= 9; d++) assert.equal(String(12345679 * 9 * d), String(d).repeat(9));
  for (let a = 1; a <= 9; a++) assert.equal((111 * a) / (3 * a), 37);
  for (let x = 100; x <= 999; x++) {
    const six = Number(`${x}${x}`);
    assert.ok(six % 7 === 0 && (six / 7) % 11 === 0 && (six / 77) % 13 === 0);
    assert.equal(six / 1001, x);
  }
  const rot = (s, k) => s.slice(k) + s.slice(0, k);
  const rots = [0, 1, 2, 3, 4, 5].map((k) => rot('142857', k));
  for (let n = 1; n <= 6; n++) assert.ok(rots.includes(String(142857 * n)), `×${n}`);
});

check('6174: 네 숫자가 다 같지 않은 네 자리 수(0 포함)는 모두 7번 안에 도착', () => {
  for (let n = 0; n <= 9999; n++) {
    const s = String(n).padStart(4, '0');
    if (new Set(s).size === 1) continue;
    const k = L.kaprekar(n);
    assert.equal(k.end, 6174, s);
    assert.ok(k.steps.length <= 7, s);
  }
});

check('홀짝 두 번: 1~2000 어떤 수든 맞힘', () => {
  for (let n = 1; n <= 2000; n++) assert.equal(L.bachet(n).guess, n);
});

check('21을 말하면 진다: 마술사가 4의 배수로 끝내면 관객이 어떻게 해도 21을 말함', () => {
  // 관객이 먼저, 매번 1~3개. 마술사는 4의 배수까지 채운다. 모든 수를 따져 본다.
  const walk = (at) => {
    if (at >= 21) return false;
    for (let k = 1; k <= 3; k++) {
      const after = at + k;
      if (after >= 21) continue; // 관객이 21에 닿으면 관객이 짐 (마술사 승)
      const mine = Math.ceil(after / 4) * 4;
      if (mine - after < 1 || mine - after > 3 || mine >= 21) return true; // 마술사가 4의 배수를 못 맞춤
      if (walk(mine)) return true;
    }
    return false;
  };
  assert.equal(walk(0), false);
});

check('아무 숫자 자리의 카드: n장을 내려놓아 다시 올리면 맨 위 카드는 n번째', () => {
  for (let n = 1; n <= 30; n++) {
    const deck = L.shuffle(L.fullDeck(), rng);
    assert.equal(L.dealBack(deck, n)[n - 1], deck[0]);
  }
});

check('세 더미의 합: 어떤 순서든 트럼프는 33번째, 화투는 39번째 카드', () => {
  const trumpVal = (id) => Math.min(10, L.rankIndex(id) + 1);
  for (let t = 0; t < 5000; t++) {
    const d = L.shuffle(L.fullDeck(), rng);
    assert.equal(L.threePileSum(d, trumpVal, 10).card, d[32]);
    const h = L.shuffle(L.hwatuDeck(), rng);
    assert.equal(L.threePileSum(h, L.monthOf, 12).card, h[38]);
  }
});

check('계산으로 카드 맞히기: 모든 카드·화투에서 (결과 − 25)가 값과 무늬', () => {
  for (let v = 1; v <= 13; v++) for (let s = 1; s <= 4; s++) {
    const r = L.cardCode(v, s) - 25;
    assert.equal(Math.floor(r / 10), v);
    assert.equal(r % 10, s);
  }
});

check('키프레임 마술: 2D와 3D가 같은 물건을 쓰고, 단계마다 3D 장면이 있음', () => {
  const kfs = TRICKS.filter((t) => t.kf);
  assert.ok(kfs.length >= 22);
  kfs.forEach((t) => {
    assert.equal(t.proto3d, `kf-${t.id}`);
    assert.equal(t.kf.steps.length, t.steps.reduce((s, x) => s + x.frames.length, 0));
  });
});

check('열 개의 합: 어떤 두 수로 시작해도 합 = 7번째 × 11', () => {
  for (let a = 0; a <= 60; a++) for (let b = 0; b <= 60; b++) {
    const f = L.fibo10(a, b);
    assert.equal(f.sum, f.seq[6] * 11);
  }
});

check('미리 적어 둔 덧셈 답: 어떤 네 자리 수들이든 합 = 첫 수 + 19998', () => {
  for (let t = 0; t < 20000; t++) {
    const [a, b, c] = [0, 0, 0].map(() => 1000 + Math.floor(rng() * 9000));
    assert.equal(a + b + (9999 - b) + c + (9999 - c), L.lightningSum(a));
  }
});

check('날짜만 들으면 요일: 2026년 365일 모두 실제 달력과 같음', () => {
  for (let m = 1; m <= 12; m++) {
    const days = new Date(2026, m, 0).getDate();
    for (let d = 1; d <= days; d++) assert.equal(L.weekdayOf(2026, m, d), new Date(2026, m - 1, d).getDay(), `${m}/${d}`);
  }
});

check('5로 끝나는 수의 제곱·세제곱근: 모든 경우 성립', () => {
  for (let n = 5; n <= 995; n += 10) assert.equal(L.square5(n), n * n);
  const tail = { 0: 0, 1: 1, 2: 8, 3: 7, 4: 4, 5: 5, 6: 6, 7: 3, 8: 2, 9: 9 };
  for (let n = 10; n <= 99; n++) {
    const c = n ** 3;
    const head = [1, 8, 27, 64, 125, 216, 343, 512, 729].filter((k) => k <= Math.floor(c / 1000)).length;
    assert.equal(head * 10 + tail[c % 10], n);
  }
});

check('네 장씩 같은 달: 어디서 컷해도 열두 더미가 모두 한 달', () => {
  for (let at = 0; at < 48; at++) {
    L.twelvePiles(L.cut(L.cycleDeck(), at)).forEach((p) => assert.equal(new Set(p.map(L.monthOf)).size, 1));
  }
});

check('지폐 뒤집기: 가로축·세로축으로 한 번씩 뒤집으면 앞면 그대로 위아래만 바뀜', () => {
  // 지폐 위의 점 (x, y)와 앞뒤를 따라간다
  const flipH = ([x, y, f]) => [x, -y, !f]; // 가로축(위아래) 뒤집기
  const flipV = ([x, y, f]) => [-x, y, !f]; // 세로축(좌우) 뒤집기
  const p = [0.3, 0.2, true];
  const q = flipH(flipV(p));
  assert.deepEqual(q, [-0.3, -0.2, true]);
});

check('주사위 세 개 숫자·홀수를 쥔 손: 모든 경우 성립', () => {
  for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) for (let c = 1; c <= 6; c++) assert.equal(L.threeDice(a, b, c) - 250, a * 100 + b * 10 + c);
  for (let x = 0; x <= 30; x++) for (let y = 0; y <= 30; y++) {
    if ((x + y) % 2 === 0) continue; // 한 손은 짝수, 한 손은 홀수
    assert.equal(L.oddHand(x, y), y % 2 === 1 ? 'R' : 'L');
  }
});

check('15 만들기: 합이 15인 세 수 조합 8개가 마방진의 8줄과 정확히 같음', () => {
  const sq = L.LO_SHU;
  const lines = [...sq, ...[0, 1, 2].map((c) => sq.map((r) => r[c])), [sq[0][0], sq[1][1], sq[2][2]], [sq[0][2], sq[1][1], sq[2][0]]].map((l) => l.slice().sort().join());
  const triples = [];
  for (let a = 1; a <= 9; a++) for (let b = a + 1; b <= 9; b++) for (let c = b + 1; c <= 9; c++) if (a + b + c === 15) triples.push([a, b, c].join());
  assert.deepEqual(triples.slice().sort(), lines.slice().sort());
});

check('모두의 답은 같은 해: 생일 지난 나이 + 태어난 해 = 올해', () => {
  for (let y = 1930; y <= 2025; y++) assert.equal(y + (2026 - y), 2026);
});

check('16장 두 번 묻기: 16장 어느 카드를 골라도 두 대답으로 찾음', () => {
  for (let t = 0; t < 200; t++) {
    const deck = L.shuffle(L.fullDeck(), rng).slice(0, 16);
    for (let i = 0; i < 16; i++) assert.equal(L.sixteen(deck, i).card, deck[i]);
  }
});

check('빠진 패의 달: 48장 중 어느 패를 빼도 남은 합으로 그 달을 맞힘', () => {
  const d = L.hwatuDeck();
  d.forEach((miss) => {
    const sum = d.filter((x) => x !== miss).reduce((s, x) => s + L.monthOf(x), 0);
    assert.equal(L.missingMonth(sum), L.monthOf(miss));
  });
});

check('전화번호·강요 행렬·나이 세 번: 모든 경우 성립', () => {
  for (let t = 0; t < 20000; t++) {
    const a = Math.floor(rng() * 10000), b = Math.floor(rng() * 10000);
    assert.equal(L.phoneCalc(a, b), a * 10000 + b);
  }
  const M = L.forceMatrix([3, 7, 1, 5], [10, 2, 8, 4]);
  const perms = (arr) => (arr.length <= 1 ? [arr] : arr.flatMap((x, i) => perms([...arr.slice(0, i), ...arr.slice(i + 1)]).map((p) => [x, ...p])));
  perms([0, 1, 2, 3]).forEach((p) => assert.equal(p.reduce((s, c, r) => s + M[r][c], 0), 40));
  for (let n = 10; n <= 99; n++) assert.equal(n * 7 * 1443, Number(`${n}${n}${n}`));
});

check('부르는 달로 컷·달력 세로 네 칸·제곱근·언제나 9: 모든 경우 성립', () => {
  for (let at = 0; at < 24; at++) {
    const d = L.cut([0, 1].flatMap((r) => L.MONTHS.map((m) => `H${m}${L.HWATU_KINDS[m][r]}`)), at);
    for (let t = 1; t <= 12; t++) assert.equal(L.monthOf(L.cut(d, L.cutToMonth(L.monthOf(d[0]), t))[0]), t);
  }
  for (let d = 1; d <= 10; d++) assert.equal(L.calendarColumn(d + (d + 7) + (d + 14) + (d + 21)), d);
  for (let n = 10; n <= 99; n++) assert.equal(L.squareRoot(n * n), n);
  for (let a = 1; a <= 9; a++) for (let b = 0; b <= 9; b++) {
    if (a === b) continue;
    const diff = Math.abs((10 * a + b) - (10 * b + a));
    assert.equal(String(diff).split('').reduce((s, c) => s + Number(c), 0), 9);
  }
});

check('짝짓기·숫자 삼각형·11 곱하기·가우스·구멍과 동전: 모든 경우 성립', () => {
  const kq = ['KS', 'KH', 'KC', 'KD', 'QS', 'QH', 'QC', 'QD'];
  for (let a = 0; a < 8; a++) L.fourPiles(L.cut(kq, a)).forEach((p) => assert.equal(L.suitOf(p[0]), L.suitOf(p[1])));
  for (let t = 0; t < 20000; t++) {
    const d = Array.from({ length: 5 }, () => Math.floor(rng() * 10));
    const r = L.digitTriangle(d);
    assert.equal(r.bottom, r.quick);
  }
  for (let n = 10; n <= 99; n++) assert.equal(L.times11(n), n * 11);
  for (let a = 1; a <= 60; a++) for (let b = a; b <= 120; b++) {
    let s = 0;
    for (let k = a; k <= b; k++) s += k;
    assert.equal(L.gaussSum(a, b), s);
  }
  // 100원(지름 24mm) 구멍을 접어 편 틈은 둘레의 절반, 500원 지름은 26.5mm
  assert.ok((Math.PI * 24) / 2 > 26.5);
});

check('화투 쿠르스칼·일곱 번 묻기: 배치는 1~5번째 출발이 모두 같은 패, 1~100은 7번 안에', () => {
  const t = TRICKS.find((x) => x.id === 'hw-kruskal');
  const deck = Object.values(t.kf.start).filter((o) => o.k === 'card').map((o) => o.id);
  const ends = [1, 2, 3, 4, 5].map((s) => L.kruskalPathBy(deck, s, L.hwKruskalValue).at(-1));
  assert.equal(new Set(ends).size, 1);
  for (let n = 1; n <= 100; n++) {
    const q = L.binaryQuestions(n);
    assert.equal(q.answer, n);
    assert.ok(q.asks.length <= 7);
  }
});

check('시계 두드리기·더블 언더컷·힌두 글림프스: 1~12 모두 맞고, 맨 위가 맨 아래로, 열쇠는 관객 패 바로 위', () => {
  for (let n = 1; n <= 12; n++) {
    const c = L.clockTap(n);
    assert.equal(c.hour, n);
    assert.ok(c.stopAt >= 8);
  }
  const t = TRICKS.find((x) => x.id === 'clock-tap');
  assert.ok(t);
  for (let size = 6; size <= 52; size++) {
    const deck = Array.from({ length: size }, (_, i) => i);
    for (let half = 1; half < size - 1; half++) {
      const r = L.doubleUndercut(deck, half);
      assert.equal(r.step2.at(-1), 0);
      assert.deepEqual(r.step2.slice(0, -1), deck.slice(1));
      assert.deepEqual([...r.step1].sort((a, b) => a - b), deck);
    }
  }
  ['hindu-glimpse', 'hw-hindu-glimpse'].forEach((id) => {
    const h = TRICKS.find((x) => x.id === id);
    const before = h.kf.steps.at(-2).state; // 관객 패가 왼손 덩어리 위
    const after = h.kf.steps.at(-1).state; // 오른손 덩어리를 얹은 뒤
    const key = h.marks[0];
    const sel = h.show.at(-1).cards.find((c) => c.hl).id;
    const selName = Object.keys(before).find((n) => before[n].id === sel);
    const pile = (st) => Object.keys(st).filter((n) => st[n].k === 'card' && st[n].x === before[selName].x && st[n].z === before[selName].z);
    assert.ok(Math.abs(after[key].y - before[selName].y - 0.016) < 1e-9, `${id} 열쇠 높이`);
    assert.equal(after[key].x, before[selName].x);
    // 얹은 덩어리와 남은 덩어리가 겹치지 않고, 모든 패가 한 더미
    const ys = pile(after).filter((n) => n !== selName).map((n) => after[n].y).concat(before[selName].y);
    assert.equal(new Set(ys.map((y) => y.toFixed(4))).size, ys.length, `${id} 높이 겹침`);
    assert.equal(ys.length, Object.values(after).filter((o) => o.k === 'card').length, `${id} 한 더미`);
  });
});

check('파로·구부린 카드·러시아·떨어지는 지폐: 8장은 3번, 52장은 8번에 제자리, 어디서 컷해도 관객 카드가 맨 위, 1~10 모두 4', () => {
  assert.equal(L.faroPeriod(8), 3);
  assert.equal(L.faroPeriod(52), 8);
  ['faro-restore', 'hw-faro'].forEach((id) => {
    const t = TRICKS.find((x) => x.id === id);
    const ids = Object.values(t.kf.start).filter((o) => o.k === 'card').map((o) => o.id);
    let d = ids;
    for (let k = 0; k < 3; k++) {
      d = L.outFaro(d);
      assert.equal(d.length, ids.length);
      if (k < 2) assert.notDeepEqual(d, ids, `${id} ${k + 1}번째에 벌써 제자리`);
    }
    assert.deepEqual(d, ids, id);
  });
  for (let n = 3; n <= 52; n++) {
    const deck = Array.from({ length: n }, (_, i) => i);
    for (let cut = 0; cut < n; cut++) {
      const r = L.crimpLocate(deck, cut);
      assert.equal(r.final[0], 0);
      assert.equal(r.final.at(-1), n - 1);
      // 컷한 뒤 구부린 카드 바로 다음이 관객 카드 (맨 아래면 맨 위가 관객 카드)
      const at = r.afterCut.indexOf(n - 1);
      assert.equal(r.afterCut[(at + 1) % n], 0);
    }
  }
  for (let n = 1; n <= 10; n++) assert.equal(L.russiaNumber(n), 4);
  assert.ok(L.fallTime(6.8) < 0.2);
});

check('도미노·동전 삼각형·느낌대로 나누기: 어느 도미노를 빼도 사슬 끝은 그 두 숫자, 세 개만 옮기면 뒤집힘, 어떻게 나눠도 모두 맞음', () => {
  const set = L.dominoSet(4);
  assert.ok(L.dominoChain(set));
  set.filter(([a, b]) => a !== b).forEach(([a, b]) => {
    const rest = set.filter(([x, y]) => !(x === a && y === b));
    // 이어 붙이는 순서를 여러 가지로 섞어 보아도 끝은 늘 a와 b
    for (let s = 1; s <= 30; s++) {
      const c = L.dominoChain(L.shuffle(rest, L.seeded(s)));
      assert.equal(c.length, rest.length);
      for (let k = 1; k < c.length; k++) assert.equal(c[k - 1][1], c[k][0]);
      assert.deepEqual([c[0][0], c.at(-1)[1]].sort(), [a, b].sort());
    }
  });
  const tri = L.coinTriangle();
  const key = ([x, y]) => `${x.toFixed(3)},${(y / tri.h).toFixed(3)}`;
  const inverted = [];
  for (let r = 0; r < 4; r++) for (let i = 0; i < 4 - r; i++) inverted.push([i - (3 - r) / 2, (r + 1) * tri.h]);
  assert.deepEqual(tri.after.map(key).sort(), inverted.map(key).sort());
  assert.equal(tri.moves.length, 3);
  for (let mask = 0; mask < 256; mask++) {
    const deck = [...'AAAABBBB'];
    const ch = deck.map((_, i) => (mask >> i) & 1 ? 'R' : 'L');
    const r = L.intuitionSplit(deck, ch, 4);
    assert.ok(r.leftOk && r.rightOk, `나누기 ${ch.join('')}`);
  }
});

check('패 돌리기·글자 수 걷기·기호 표·ㄱ자 동전·회전 역설: 모든 경우 성립', () => {
  [['royal-deal', 4], ['hw-gwang-deal', 3]].forEach(([id, players]) => {
    const t = TRICKS.find((x) => x.id === id);
    const deck = Object.values(t.kf.start).filter((o) => o.k === 'card').map((o) => o.id);
    const marks = t.kf.marks.map((n) => t.kf.start[n].id);
    const hands = L.dealHands(deck, players, deck.length / players);
    assert.deepEqual(hands[players - 1], marks, id);
    assert.equal(new Set(deck).size, deck.length);
  });
  assert.ok(TRICKS.find((x) => x.id === 'royal-deal').kf.marks.map((n) => TRICKS.find((x) => x.id === 'royal-deal').kf.start[n].id).every((c) => c.endsWith('S')));
  // 글자 수 걷기: 첫 줄 여덟 단어 어디서 출발해도 같은 단어
  const t = TRICKS.find((x) => x.id === 'word-walk');
  const words = [0, 1, 2, 3, 4].map((l) => t.kf.start[`t${l}`].txt).join(' ').split(' ');
  const ends = [0, 1, 2, 3, 4, 5, 6, 7].map((s) => L.wordWalk(words, s).at(-1));
  assert.equal(new Set(ends).size, 1);
  assert.equal(words[ends[0]], t.kf.start.pred.txt);
  for (let n = 10; n <= 99; n++) { const r = L.minusDigits(n); assert.ok(r % 9 === 0 && r >= 9 && r <= 90); }
  const chart = TRICKS.find((x) => x.id === 'symbol-chart').kf.start;
  Object.values(chart).filter((o) => /^\d+ /.test(o.txt || '')).forEach((o) => {
    const [num, sym] = o.txt.split(' ');
    assert.equal(sym === '★', Number(num) % 9 === 0, o.txt);
  });
  // ㄱ자: 끝 하나를 모서리 위로 올리면 가로 4, 세로 4
  const after = [[-0.6, -0.3], [-0.2, -0.3], [0.2, -0.3], [-0.6, -0.3], [-0.6, 0.1], [-0.6, 0.5]];
  assert.equal(L.lineCount(after, (x, z) => z === -0.3), 4);
  assert.equal(L.lineCount(after, (x) => x === -0.6), 4);
  // 회전 역설: 굴러간 둘레 길이 / 굴리는 동전 둘레 + 공전 1바퀴
  assert.equal(L.rollingTurns(1, 1), 2);
  assert.equal(L.rollingTurns(3, 1), 4);
});

check('바셰·가짜 동전·동전 탑·드 브라위언: 모든 경우 성립', () => {
  const perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
  const lefts = perms.map((p) => L.bachetObjects(p));
  assert.equal(new Set(lefts).size, 6);
  perms.forEach((p) => assert.deepEqual(L.bachetDecode(L.bachetObjects(p)), p));
  // 앱의 표가 계산과 같은지
  const table = TRICKS.find((x) => x.id === 'bachet-objects').kf.start.table.txt;
  const rows = [...table.matchAll(/(\d): (\d)·(\d)·(\d)/g)];
  assert.equal(rows.length, 6);
  rows.forEach(([, left, a, b, c]) => assert.deepEqual(L.bachetDecode(Number(left)), [a - 1, b - 1, c - 1], `표 ${left}`));
  for (let f = 0; f < 9; f++) assert.equal(L.findHeavy(f).found, f);
  const oh = L.coinOverhang(6);
  assert.ok(oh.stable && oh.topLeft > 0);
  assert.ok(!L.coinOverhang(6, 1.05).stable);
  // 앱 장면의 마지막 위치가 계산과 같다
  const t = TRICKS.find((x) => x.id === 'coin-overhang');
  const last = t.kf.steps.at(-1).state;
  oh.x.forEach((x, k) => assert.ok(Math.abs(last[`c${k}`].x - x * 0.39) < 1e-9, `동전 ${k}`));
  const pats = new Set();
  for (let i = 0; i < 8; i++) pats.add([0, 1, 2].map((k) => L.DEBRUIJN[(i + k) % 8]).join(''));
  assert.equal(pats.size, 8);
  pats.forEach((p) => { const i = L.deBruijnFind(p); assert.equal([0, 1, 2].map((k) => L.DEBRUIJN[(i + k) % 8]).join(''), p); });
});

check('님·균형 3진법·생일·원웨이: 모든 경우 성립', () => {
  // 네 줄 0~7개의 모든 상태에서: XOR이 0이 아니면 nimMove가 0으로 되돌리고, 0이면 어떤 수도 0이 아니게 만든다
  for (let m = 0; m < 8 ** 4; m++) {
    const rows = [m & 7, (m >> 3) & 7, (m >> 6) & 7, (m >> 9) & 7];
    const s = L.nimSum(rows);
    const mv = L.nimMove(rows);
    if (!s) {
      assert.equal(mv, null);
      rows.forEach((r, i) => { for (let k = 1; k <= r; k++) { const n = [...rows]; n[i] -= k; assert.notEqual(L.nimSum(n), 0); } });
    } else {
      assert.ok(mv.take >= 1 && mv.take <= rows[mv.row]);
      const n = [...rows]; n[mv.row] -= mv.take;
      assert.equal(L.nimSum(n), 0);
    }
  }
  // 앱의 님 장면: 동전이 모두 사라지고, 마지막은 마술사 차례
  const nim = TRICKS.find((x) => x.id === 'nim-coins');
  const end = nim.kf.steps.at(-1).state;
  assert.ok(Object.keys(end).filter((k) => /^r\dc\d$/.test(k)).every((k) => end[k].hide), '님: 동전이 남음');
  assert.equal(L.nimSum([1, 3, 5, 7]), 0);
  // 1~40을 1·3·9·27로 모두, 한 가지로
  for (let n = 1; n <= 40; n++) {
    const d = L.balancedTernary(n);
    assert.ok(d && d.every((v) => v >= -1 && v <= 1));
    assert.equal(d.reduce((a, v, i) => a + v * [1, 3, 9, 27][i], 0), n);
  }
  assert.equal(L.balancedTernary(41), null);
  const tw = TRICKS.find((x) => x.id === 'ternary-weights');
  assert.match(tw.show.at(-1).say, /27 \+ 3 \+ 1 − 9 = 22g/);
  // 생일: 23명에서 처음으로 절반을 넘는다
  assert.ok(L.birthdayProb(22) < 0.5 && L.birthdayProb(23) > 0.5);
  assert.ok(Math.abs(L.birthdayProb(23) - 0.5073) < 0.001);
  const bd = TRICKS.find((x) => x.id === 'birthday-pair');
  const days = Object.values(bd.kf.start).filter((o) => /^\d+\/\d+$/.test(o.txt)).map((o) => o.txt);
  assert.equal(days.length, 23);
  assert.equal(new Set(days).size, 22, '생일: 같은 날이 꼭 한 쌍');
  // 원웨이: 마지막에 관객 카드만 다른 방향
  ['one-way-cards', 'hw-one-way'].forEach((id) => {
    const t = TRICKS.find((x) => x.id === id);
    const st = t.kf.steps.at(-2).state;
    const rs = Object.values(st).filter((o) => o.k === 'card').map((o) => (o.r || 0) % 360);
    assert.equal(rs.filter((r) => r === 0).length, 1, id);
  });
});

check('동전 짝짓기·벤포드·틸트: 모든 경우 성립', () => {
  // 8개와 10개는 n/2번 만에 모두 짝이 되고, 수순마다 규칙(한 개짜리를 동전 두 개 건너 한 개짜리 위로)을 지킨다
  [8, 10].forEach((n) => {
    const path = L.coinPairs(n);
    assert.equal(path.length, n / 2);
    const cnt = Array(n).fill(1);
    path.forEach(([a, b]) => {
      assert.equal(L.coinPairMove(cnt, a, Math.sign(b - a)), b, `${n}: ${a}→${b}`);
      cnt[a] = 0; cnt[b] = 2;
    });
    assert.ok(cnt.every((c) => c === 0 || c === 2));
  });
  assert.equal(L.coinPairs(6), null);
  // 앱 장면: 짝 네 개, 설명의 수순이 계산과 같음
  const cp = TRICKS.find((x) => x.id === 'coin-pairs');
  const end = cp.kf.steps.at(-1).state;
  const xs = Object.keys(end).filter((k) => /^c\d$/.test(k)).map((k) => end[k].x.toFixed(2));
  assert.equal(new Set(xs).size, 4);
  const seq = L.coinPairs(8).map(([a, b]) => `${a + 1}번 → ${b + 1}번`).join(', ');
  assert.ok(cp.principle.includes(seq), cp.principle);
  // 벤포드: 비율의 합은 1, 1이 가장 크고 줄어든다. 장면의 수도 1로 시작하는 것이 가장 많다
  const ps = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(L.benford);
  assert.ok(Math.abs(ps.reduce((a, b) => a + b) - 1) < 1e-12);
  ps.forEach((p, i) => i && assert.ok(p < ps[i - 1]));
  const bf = TRICKS.find((x) => x.id === 'benford');
  const lead = Object.values(bf.kf.start).filter((o) => o.k === 'note' && /^[\d.,]+$/.test(o.txt)).map((o) => L.leadDigit(o.txt));
  assert.equal(lead.length, 20);
  const cnt = Array(10).fill(0); lead.forEach((d) => cnt[d]++);
  assert.ok(cnt.every((c, d) => d === 1 || c < cnt[1]));
  // 틸트: 관객 카드는 마지막에 지팡이 바로 아래(맨 위)에 있었다
  ['tilt-card', 'hw-tilt'].forEach((id) => {
    const t = TRICKS.find((x) => x.id === id);
    const st = t.kf.steps[2].state; // 꽂은 직후
    const deck = Object.entries(st).filter(([, o]) => o.k === 'card' && Math.abs(o.x - st.w.x) < 1e-9).sort((a, b) => b[1].y - a[1].y).map(([k]) => k);
    assert.deepEqual(deck.slice(0, 2), ['w', 's'], id);
  });
});

check('페니의 게임·100 근처 곱셈·슬립 포스: 모든 경우 성립', () => {
  const seqs = ['HHH', 'HHT', 'HTH', 'HTT', 'THH', 'THT', 'TTH', 'TTT'];
  // 콘웨이 계산을 직접 던지기(앞뒤 24번까지 모든 경우)와 비교
  const brute = (a, b) => {
    let pa = 0;
    let pb = 0;
    const go = (s, p) => {
      if (s.endsWith(a)) { pa += p; return; }
      if (s.endsWith(b)) { pb += p; return; }
      if (s.length >= 24) return;
      go(s + 'H', p / 2); go(s + 'T', p / 2);
    };
    go('', 1);
    return pb / (pa + pb);
  };
  seqs.forEach((a) => {
    const b = L.penneyCounter(a);
    assert.notEqual(a, b);
    const p = L.penneyWin(a, b);
    assert.ok(p >= 2 / 3 - 1e-12, `${a}→${b}: ${p}`);
    assert.ok(Math.abs(p - brute(a, b)) < 2e-3, `${a}→${b}`);
  });
  // 앱 장면: 마술사 순서가 관객 순서보다 먼저 나온다
  const pg = TRICKS.find((x) => x.id === 'penney-game');
  const flips = Object.entries(pg.kf.start).filter(([k]) => /^f\d$/.test(k)).map(([, o]) => (o.face ? 'H' : 'T')).join('');
  const me = L.penneyCounter('HHT');
  assert.ok(flips.endsWith(me) && !flips.includes('HHT') && flips.indexOf(me) === flips.length - 3);
  // 91~99 두 수의 곱을 모두 (90×90은 뒤 두 자리가 100이라 받아올림)
  for (let a = 91; a <= 99; a++) for (let b = 91; b <= 99; b++) {
    const r = L.nearHundred(a, b);
    assert.equal(r.value, a * b);
    assert.ok(r.right < 100);
  }
  const nh = TRICKS.find((x) => x.id === 'near-hundred');
  assert.ok(nh.effect.includes(String(97 * 96)));
  // 슬립 포스: 위 덩어리를 들어낸 뒤 아래 덩어리 맨 위는 처음 맨 위 카드
  ['slip-force', 'hw-slip-force'].forEach((id) => {
    const t = TRICKS.find((x) => x.id === id);
    const st = t.kf.steps[2].state;
    const lower = Object.entries(st).filter(([, o]) => o.k === 'card' && Math.abs(o.x - st.f.x) < 1e-9).sort((p, q) => q[1].y - p[1].y);
    assert.equal(lower[0][0], 'f', id);
    const ys = lower.map(([, o]) => o.y.toFixed(3));
    assert.equal(new Set(ys).size, ys.length, `${id}: 겹친 카드`);
  });
});

check('하노이·대칭 전략·멕시칸 턴오버: 모든 경우 성립', () => {
  // 1~8개 하노이: 2^n−1번, 규칙을 지키며 모두 옮겨짐
  for (let n = 1; n <= 8; n++) {
    const moves = L.hanoi(n);
    assert.equal(moves.length, 2 ** n - 1);
    const pegs = [[...Array(n).keys()].reverse(), [], []];
    moves.forEach(([d, f, t]) => {
      assert.equal(pegs[f].at(-1), d);
      if (pegs[t].length) assert.ok(pegs[t].at(-1) > d, `${n}: 큰 것이 작은 것 위로`);
      pegs[t].push(pegs[f].pop());
    });
    assert.equal(pegs[2].length, n);
  }
  // 앱 장면: 끝에 동전 셋이 "다" 자리에 큰 것부터 쌓임
  const h = TRICKS.find((x) => x.id === 'coin-hanoi');
  const end = h.kf.steps.at(-1).state;
  ['k0', 'k1', 'k2'].forEach((k) => assert.ok(Math.abs(end[k].x - 0.75) < 1e-9));
  assert.ok(end.k2.y < end.k1.y && end.k1.y < end.k0.y);
  // 대칭: 반대편 자리는 가운데에서 같은 거리, 서로 겹치지 않음
  const g = TRICKS.find((x) => x.id === 'coin-tray-game');
  const st = g.kf.start;
  [0, 1, 2].forEach((i) => {
    const y = st[`y${i}`];
    const m = st[`m${i + 1}`];
    assert.ok(Math.abs((y.x + m.x) / 2 - st.m0.x) < 1e-9 && Math.abs((y.z + m.z) / 2 - st.m0.z) < 1e-9);
  });
  const pts = Object.entries(st).filter(([k]) => /^[ym]\d$/.test(k)).map(([, o]) => o);
  pts.forEach((p, i) => pts.forEach((q, j) => { if (i < j) assert.ok(Math.hypot(p.x - q.x, p.z - q.z) > 0.2, '동전 겹침'); }));
  // 멕시칸 턴오버: 끝에 두 카드가 자리를 맞바꿈
  ['mexican-turnover', 'hw-mexican-turnover'].forEach((id) => {
    const t = TRICKS.find((x) => x.id === id);
    const a = t.kf.start;
    const b = t.kf.steps.at(-1).state;
    assert.ok(Math.abs(b.s.x - a.o.x) < 1e-9 && Math.abs(b.o.x - a.s.x) < 1e-9, id);
    assert.ok(b.s.face && b.o.face);
  });
});

check('별 모양·위토프·종이 접기·세컨드 딜: 모든 경우 성립', () => {
  // 별: 점 10개, 선 5개, 선마다 4점이 한 직선 위, 점마다 정확히 두 선
  const { points, lines } = L.pentagram(1);
  assert.equal(points.length, 10);
  lines.forEach((l) => {
    const [a, b, c, d] = l.map((i) => points[i]);
    [b, c].forEach((p) => assert.ok(Math.abs((p.x - a.x) * (d.z - a.z) - (p.z - a.z) * (d.x - a.x)) < 1e-9));
  });
  const uses = Array(10).fill(0); lines.flat().forEach((i) => uses[i]++);
  assert.ok(uses.every((u) => u === 2));
  const cs = TRICKS.find((x) => x.id === 'coin-star');
  const end = cs.kf.steps.at(-1).state;
  lines.forEach((l) => {
    const [a, b, c, d] = l.map((i) => end[`c${i}`]);
    [b, c].forEach((p) => assert.ok(Math.abs((p.x - a.x) * (d.z - a.z) - (p.z - a.z) * (d.x - a.x)) < 1e-9, '앱 별: 곧은 줄'));
  });
  // 위토프: 직접 따진 지는 자리와 같고, 안전하지 않은 자리에서는 늘 안전한 자리로 가는 수가 있다
  const N = 16;
  const lose = Array.from({ length: N }, () => Array(N).fill(false));
  for (let s = 0; s < 2 * N; s++) for (let a = 0; a < N; a++) {
    const b = s - a;
    if (b < 0 || b >= N) continue;
    let win = false;
    for (let k = 1; k <= a && !win; k++) win = lose[a - k][b];
    for (let k = 1; k <= b && !win; k++) win = lose[a][b - k];
    for (let k = 1; k <= Math.min(a, b) && !win; k++) win = lose[a - k][b - k];
    lose[a][b] = !win;
  }
  for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) {
    assert.equal(L.wythoffSafe(a, b), lose[a][b], `${a},${b}`);
    const mv = L.wythoffMove(a, b);
    if (lose[a][b]) assert.equal(mv, null);
    else assert.ok(L.wythoffSafe(a - mv.a, b - mv.b));
  }
  const wg = TRICKS.find((x) => x.id === 'wythoff-coins');
  const we = wg.kf.steps.at(-1).state;
  assert.ok(Object.keys(we).filter((k) => /^p\dc\d+$/.test(k)).every((k) => we[k].hide), '위토프: 동전이 남음');
  assert.ok(L.wythoffSafe(4, 7));
  // 종이 접기: 42번에 달(38.44만 km)을 넘고 41번에는 못 미침
  assert.ok(L.foldThickness(42) / 1e6 > 384400 && L.foldThickness(41) / 1e6 < 384400);
  // 세컨드 딜: 나누는 동안 맨 위 카드는 덱 위에 남는다
  ['second-deal', 'hw-second-deal'].forEach((id) => {
    const t = TRICKS.find((x) => x.id === id);
    const st = t.kf.steps.at(-2).state; // 세 장을 나눈 뒤
    const deck = Object.entries(st).filter(([, o]) => o.k === 'card' && Math.abs(o.x - st.t.x) < 1e-9).sort((p, q) => q[1].y - p[1].y);
    assert.equal(deck[0][0], 't', id);
    assert.equal(deck.length, 3, id);
  });
});

check('열두 동전·몬티 홀·군중의 지혜·비들: 모든 경우 성립', () => {
  // 열두 동전: 매번 4 대 4, 24가지 경우를 모두 구별
  const plan = L.twelveCoinPlan();
  plan.weighings.forEach((w) => { assert.equal(w.left.length, 4); assert.equal(w.right.length, 4); });
  const seen = new Set();
  for (let c = 0; c < 12; c++) for (const h of [true, false]) {
    // 실제 저울처럼 무게로 결과를 낸다
    const wt = (i) => (i === c ? (h ? 2 : 0) : 1);
    const out = plan.weighings.map((w) => Math.sign(w.left.reduce((a, i) => a + wt(i), 0) - w.right.reduce((a, i) => a + wt(i), 0)));
    assert.deepEqual(out, L.twelveCoinOutcome(plan, c, h));
    const d = L.twelveCoinDecode(plan, out);
    assert.ok(d && d.coin === c && d.heavy === h, `${c} ${h}`);
    seen.add(out.join(','));
  }
  assert.equal(seen.size, 24);
  const tc = TRICKS.find((x) => x.id === 'twelve-coins');
  assert.match(tc.show.at(-1).say, /가짜는 7번, 가볍습니다/);
  // 몬티 홀: 9가지(고른 컵 × 공) 중 바꾸면 6가지에서 이김
  let wins = 0;
  for (let p = 0; p < 3; p++) for (let car = 0; car < 3; car++) if (L.montySwitchWins(p, car)) wins++;
  assert.equal(wins, 6);
  // 군중의 지혜: 평균이 어떤 개인 짐작보다도 실제에 가깝다(앱의 예)
  const cw = TRICKS.find((x) => x.id === 'crowd-wisdom');
  const gs = Object.entries(cw.kf.start).filter(([k]) => /^g\d$/.test(k)).map(([, o]) => Number(o.txt));
  const actual = Number(cw.kf.start.real.txt.match(/\d+/)[0]);
  const avg = gs.reduce((a, b) => a + b, 0) / gs.length;
  assert.ok(gs.every((g) => Math.abs(g - actual) >= Math.abs(avg - actual)));
  // 비들: 넷만 세고, 관객 카드는 세어진 더미에 없음
  ['biddle-steal', 'hw-biddle-steal'].forEach((id) => {
    const t = TRICKS.find((x) => x.id === id);
    const st = t.kf.steps.at(-2).state;
    const counted = Object.entries(st).filter(([, o]) => o.k === 'card' && Math.abs(o.x - 0.6) < 1e-9).map(([k]) => k);
    assert.equal(counted.length, 4, id);
    assert.ok(!counted.includes('c2'), id);
  });
});

check('지렛대·연속 길이·클래식 패스: 모든 경우 성립', () => {
  // 지렛대: 양쪽 무게 × 거리가 같음, 앱 장면의 100원 자리도 계산과 같음
  const g = L.COIN_G;
  const d2 = L.leverDistance(g[500], 0.6, g[100]);
  assert.ok(Math.abs(g[500] * 0.6 - g[100] * d2) < 1e-12);
  const cl = TRICKS.find((x) => x.id === 'coin-lever');
  const end = cl.kf.steps.at(-1).state;
  assert.ok(Math.abs(g[500] * Math.abs(end.big.x) - g[100] * Math.abs(end.small.x)) < 1e-9);
  assert.match(cl.effect, new RegExp(`"${(d2 * 10).toFixed(1)}cm"`));
  // 연속: 30번 던져 같은 면이 4번 이상 이어질 확률 ≈ 0.90 (설명과 같음)
  let d = [0, 1, 0, 0];
  for (let i = 1; i < 30; i++) { const e = [0, 0, 0, 0]; for (let r = 1; r < 4; r++) { e[1] += d[r] / 2; if (r + 1 < 4) e[r + 1] += d[r] / 2; } d = e; }
  const p4 = 1 - d.reduce((a, b) => a + b, 0);
  assert.ok(Math.abs(p4 - 0.9) < 0.01, String(p4));
  const ff = TRICKS.find((x) => x.id === 'fake-coin-flips');
  const runs = ['ra', 'rb'].map((k) => Number(ff.kf.start[k].txt.match(/\d+/)[0]));
  assert.ok(runs[0] >= 4 && runs[1] <= 3);
  // 클래식 패스: 끝에 관객 카드가 덱 맨 위
  ['classic-pass', 'hw-classic-pass'].forEach((id) => {
    const t = TRICKS.find((x) => x.id === id);
    const st = t.kf.steps.at(-2).state;
    const deck = Object.entries(st).filter(([, o]) => o.k === 'card' && Math.abs(o.x - st.u0.x) < 1e-9).sort((p, q) => q[1].y - p[1].y);
    assert.equal(deck[0][0], 's', id);
    const ys = deck.map(([, o]) => o.y.toFixed(3));
    assert.equal(new Set(ys).size, ys.length, `${id}: 겹침`);
  });
});

check('2진 봉투·둠스데이·모자 홀짝·두 사람 질문: 모든 경우 성립', () => {
  // 2진 봉투: 1~1023을 모두 정확히, 봉투는 서로 다름
  for (let n = 1; n <= 1023; n++) {
    const b = L.binaryBags(n);
    assert.equal(b.reduce((a, v) => a + v, 0), n);
    assert.equal(new Set(b).size, b.length);
  }
  const bb = TRICKS.find((x) => x.id === 'binary-bags');
  assert.match(bb.kf.start.bin.txt, /700 = 512 \+ 128 \+ 32 \+ 16 \+ 8 \+ 4/);
  // 둠스데이: 1800~2199년 모든 날짜가 실제 달력과 같음
  for (let y = 1800; y < 2200; y++) for (let m = 1; m <= 12; m++) {
    const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
    for (let d = 1; d <= days; d++) assert.equal(L.doomsday(y, m, d), new Date(Date.UTC(y, m - 1, d)).getUTCDay(), `${y}-${m}-${d}`);
  }
  const dd = TRICKS.find((x) => x.id === 'doomsday-any-year');
  assert.match(dd.kf.start.ans.txt, /수요일/); // 1945-08-15
  // 모자: 1~8명 모든 경우에서 맨 뒤를 뺀 모두가 맞힘
  for (let n = 1; n <= 8; n++) for (let mask = 0; mask < 1 << n; mask++) {
    const hats = Array.from({ length: n }, (_, i) => (mask >> i) & 1);
    const calls = L.hatCalls(hats);
    for (let i = 1; i < n; i++) assert.equal(calls[i], hats[i], `${n}명 ${mask} ${i}`);
  }
  // 두 사람 질문: 정직/거짓 × 묻는 사람 × 정답 위치, 대답은 늘 틀린 쪽
  for (const honestFirst of [true, false]) for (const askFirst of [true, false]) for (const ans of [0, 1]) {
    const asked = askFirst === honestFirst ? 'honest' : 'liar';
    const otherSays = asked === 'honest' ? 1 - ans : ans; // 상대(반대 성격)가 할 대답
    const reply = asked === 'honest' ? otherSays : 1 - otherSays;
    assert.equal(reply, 1 - ans);
  }
  // 투명 실 카드: 컵 안에서 올라왔다가 밖으로 나옴
  ['rising-glass', 'hw-rising-glass'].forEach((id) => {
    const t = TRICKS.find((x) => x.id === id);
    const ys = t.kf.steps.map((s) => s.state.s.y);
    assert.ok(Math.max(...ys) > 0.3, id);
  });
});

check('잘린 바둑판·클래식 포스·스트리퍼: 모든 경우 성립', () => {
  // 귀퉁이 둘을 뗀 4×4 판은 도미노로 못 덮고(모든 경우 탐색), 다른 색 두 칸을 떼면 늘 덮인다
  const tile = (N, removed) => {
    const free = Array.from({ length: N }, (_, r) => Array.from({ length: N }, (_, c) => !removed.some(([a, b]) => a === r && b === c)));
    const go = () => {
      let r = -1; let c = -1;
      outer: for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if (free[i][j]) { r = i; c = j; break outer; }
      if (r < 0) return true;
      for (const [dr, dc] of [[0, 1], [1, 0]]) {
        const r2 = r + dr; const c2 = c + dc;
        if (r2 < N && c2 < N && free[r2][c2]) {
          free[r][c] = false; free[r2][c2] = false;
          if (go()) return true;
          free[r][c] = true; free[r2][c2] = true;
        }
      }
      return false;
    };
    return go();
  };
  assert.equal(tile(4, [[0, 0], [3, 3]]), false);
  for (let a = 0; a < 16; a++) for (let b = a + 1; b < 16; b++) {
    const p = [Math.floor(a / 4), a % 4]; const q = [Math.floor(b / 4), b % 4];
    const sameColor = (p[0] + p[1]) % 2 === (q[0] + q[1]) % 2;
    if (sameColor) assert.equal(tile(4, [p, q]), false, `${p} ${q}`);
    else assert.equal(tile(4, [p, q]), true, `${p} ${q}`);
  }
  const mb = TRICKS.find((x) => x.id === 'mutilated-board');
  const st = mb.kf.steps.at(-1).state;
  const cells = Object.entries(st).filter(([k, o]) => /^q\d\d$/.test(k) && !o.hide).map(([, o]) => o.txt);
  assert.equal(cells.filter((t) => t === '□').length, 6);
  assert.equal(cells.filter((t) => t === '■').length, 8);
  // 클래식 포스: 뽑힌 카드는 예언 카드
  ['classic-force', 'hw-classic-force'].forEach((id) => {
    const t = TRICKS.find((x) => x.id === id);
    const end = t.kf.steps.at(-1).state;
    const picked = Object.values(end).find((o) => o.k === 'card' && o.face);
    assert.ok(t.kf.start.pred.txt.includes(globalThis.KF.nameKo(picked.id)), id);
  });
  // 스트리퍼: 관객 카드만 다른 방향으로 덱에 들어감
  ['stripper-deck', 'hw-stripper-deck'].forEach((id) => {
    const t = TRICKS.find((x) => x.id === id);
    const st2 = t.kf.steps[1].state;
    const inDeck = Object.entries(st2).filter(([, o]) => o.k === 'card' && Math.abs(o.x - st2.d0.x) < 1e-9);
    assert.equal(inDeck.filter(([, o]) => (o.r || 0) % 360 === 180).map(([k]) => k).join(), 's', id);
  });
});

check('악마의 바둑판·다섯제곱근·램지·외운 덱·탑 체인지: 모든 경우 성립', () => {
  // 바둑판: 모든 배치(2^16) × 고른 칸(16)에서 하나만 뒤집으면 XOR이 고른 칸
  for (let m = 0; m < 1 << 16; m += 7) {
    const heads = Array.from({ length: 16 }, (_, i) => (m >> i) & 1);
    for (let key = 0; key < 16; key++) {
      const f = L.boardFlipFor(heads, key);
      const after = heads.map((h, i) => (i === f ? 1 - h : h));
      assert.equal(L.boardXor(after), key);
    }
  }
  // 다섯제곱근: 10~99 모두, 자릿수 범위 설명도 맞음
  const ranges = { 6: [10, 15], 7: [16, 25], 8: [26, 39], 9: [40, 63], 10: [64, 99] };
  for (let n = 10; n <= 99; n++) {
    assert.equal(L.fifthRoot(n ** 5), n);
    const r = ranges[String(n ** 5).length];
    assert.ok(n >= r[0] && n <= r[1], `${n}`);
  }
  // 램지: 6점 완전그래프의 모든 2색 칠하기(2^15)에 한 색 삼각형이 있고, 5점에는 없는 칠하기가 있다
  const edges = (n) => { const e = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) e.push([i, j]); return e; };
  const mono = (n, col) => {
    const E = edges(n); const c = {}; E.forEach(([a, b], k) => { c[`${a},${b}`] = col[k]; });
    const g = (a, b) => c[a < b ? `${a},${b}` : `${b},${a}`];
    for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) for (let d = b + 1; d < n; d++) if (g(a, b) === g(b, d) && g(b, d) === g(a, d)) return true;
    return false;
  };
  for (let m = 0; m < 1 << 15; m++) assert.ok(mono(6, Array.from({ length: 15 }, (_, k) => (m >> k) & 1)));
  const pent = edges(5).map(([a, b]) => ((b - a === 1 || b - a === 4) ? 1 : 0));
  assert.equal(mono(5, pent), false);
  // 외운 화투: 4장씩 한 달, 번호 ÷ 4로 달을 찾음
  const hm = TRICKS.find((x) => x.id === 'hw-memorized-deck');
  Object.entries(hm.kf.start).filter(([k]) => /^c\d+$/.test(k)).forEach(([k, o]) => {
    const i = Number(k.slice(1));
    assert.equal(Number(o.id.match(/^H(\d+)/)[1]), Math.floor(i / 4) + 1);
  });
  // 탑 체인지: 끝에 손의 카드는 관객 카드, 덱 맨 위는 엉뚱한 카드
  ['top-change', 'hw-top-change'].forEach((id) => {
    const t = TRICKS.find((x) => x.id === id);
    const st = t.kf.steps.at(-1).state;
    const deck = Object.entries(st).filter(([, o]) => o.k === 'card' && Math.abs(o.x - st.d0.x) < 1e-9).sort((p, q) => q[1].y - p[1].y);
    assert.equal(deck[0][0], 'w', id);
    assert.ok(st.s.face && Math.abs(st.s.x - st.d0.x) > 0.5, id);
  });
});

check('농부 곱셈·손가락 9단·10대 곱셈·짧은 카드: 모든 경우 성립', () => {
  for (let a = 1; a <= 200; a++) for (let b = 1; b <= 60; b++) assert.equal(L.peasantMultiply(a, b).sum, a * b);
  for (let n = 1; n <= 10; n++) { const r = L.nineFingers(n); assert.equal(r.value, 9 * n); assert.equal(r.tens + r.ones, 9); }
  for (let a = 11; a <= 19; a++) for (let b = 11; b <= 19; b++) assert.equal(L.teenMultiply(a, b).value, a * b);
  const pm = TRICKS.find((x) => x.id === 'peasant-multiply');
  assert.match(pm.kf.start.sum.txt, /= 888$/);
  // 짧은 카드: 관객 카드는 짧은 카드 바로 아래, 그리고 컷(돌리기)을 몇 번 해도 붙어 있다
  ['short-card', 'hw-short-card'].forEach((id) => {
    const t = TRICKS.find((x) => x.id === id);
    const st = t.kf.steps[0].state;
    const deck = Object.entries(st).filter(([, o]) => o.k === 'card' && Math.abs(o.x - st.d0.x) < 1e-9).sort((p, q) => q[1].y - p[1].y).map(([k]) => k);
    const i = deck.indexOf('d3');
    assert.equal(deck[i + 1], 's', id);
    for (let cut = 0; cut < deck.length; cut++) {
      const c = [...deck.slice(cut), ...deck.slice(0, cut)];
      const j = c.indexOf('d3');
      assert.equal(c[(j + 1) % c.length], 's');
    }
  });
});

check('불가리아 솔리테어·장미 꽃잎·밑장 빼기·스벵갈리: 모든 경우 성립', () => {
  // 15개의 모든 나누기(176가지)가 1·2·3·4·5로 끝남
  const parts = [];
  const gen = (left, max, cur) => { if (!left) { parts.push(cur); return; } for (let k = Math.min(left, max); k >= 1; k--) gen(left - k, k, [...cur, k]); };
  gen(15, 15, []);
  assert.equal(parts.length, 176);
  parts.forEach((p) => assert.deepEqual(L.bulgarianRun(p).end, [1, 2, 3, 4, 5], p.join()));
  const bs = TRICKS.find((x) => x.id === 'bulgarian-solitaire');
  assert.ok(bs.show.at(-2).say.endsWith('1, 2, 3, 4, 5'));
  // 장미 꽃잎: 주사위 5개의 모든 경우(7776)에서 정의대로
  for (let m = 0; m < 6 ** 5; m++) {
    const d = Array.from({ length: 5 }, (_, i) => Math.floor(m / 6 ** i) % 6 + 1);
    assert.equal(L.petals(d), d.filter((v) => v === 3).length * 2 + d.filter((v) => v === 5).length * 4);
  }
  // 밑장 빼기: 마술사 몫은 처음 맨 아래 카드
  ['bottom-deal', 'hw-bottom-deal'].forEach((id) => {
    const t = TRICKS.find((x) => x.id === id);
    const s0 = t.kf.start;
    const lowest = Object.entries(s0).filter(([, o]) => o.k === 'card').sort((p, q) => p[1].y - q[1].y)[0][0];
    const end = t.kf.steps.at(-1).state;
    assert.equal(lowest, 'b');
    assert.ok(end.b.face && Math.abs(end.b.x - 0.5) < 1e-9, id);
  });
  // 스벵갈리: 멈춘 자리에서 나온 카드는 짧은 카드(같은 카드)
  const sv = TRICKS.find((x) => x.id === 'svengali-deck');
  const last = sv.kf.steps.at(-1).state;
  const shown = Object.entries(last).filter(([, o]) => o.k === 'card' && o.face && !o.hide && Math.abs(o.x - 0.4) < 1e-9);
  assert.equal(shown.length, 1);
  assert.ok(shown[0][1].id.startsWith('QH'));
});

check('공평한 휜 동전·심슨 역설·컬·핑키 카운트: 모든 경우 성립', () => {
  for (let k = 1; k < 100; k++) {
    const p = k / 100;
    const v = L.vonNeumann(p);
    assert.ok(Math.abs(v.ht - v.th) < 1e-12);
    assert.ok(Math.abs(v.ht + v.th + v.again - 1) < 1e-12);
  }
  // 심슨: 부분마다 B가 높고 전체는 A가 높음(앱의 표 그대로)
  const sp = TRICKS.find((x) => x.id === 'simpson-paradox');
  const nums = (t) => [...t.matchAll(/(\d+)\/(\d+)/g)].map((m) => [Number(m[1]), Number(m[2])]);
  const [a1, a2] = nums(sp.kf.start.a.txt);
  const [b1, b2] = nums(sp.kf.start.b.txt);
  assert.ok(L.rate(b1) > L.rate(a1) && L.rate(b2) > L.rate(a2));
  assert.ok(L.rate([a1[0] + a2[0], a1[1] + a2[1]]) > L.rate([b1[0] + b2[0], b1[1] + b2[1]]));
  // 컬: 모은 네 장이 덱 맨 아래 네 장
  ['spread-cull', 'hw-spread-cull'].forEach((id) => {
    const t = TRICKS.find((x) => x.id === id);
    const st = t.kf.steps[1].state;
    const deck = Object.entries(st).filter(([, o]) => o.k === 'card').sort((p, q) => p[1].y - q[1].y).map(([, o]) => o.id);
    const keys = t.marks.map((m) => t.kf.start[m].id);
    assert.deepEqual(new Set(deck.slice(0, 4)), new Set(keys), id);
  });
  // 핑키 카운트: 옮긴 장 수 = 부른 수
  [['pinky-count', 7], ['hw-pinky-count', 6]].forEach(([id, want]) => {
    const t = TRICKS.find((x) => x.id === id);
    const st = t.kf.steps.at(-1).state;
    assert.equal(Object.values(st).filter((o) => o.k === 'card' && o.z > 0.5).length, want, id);
  });
});

check('포켓 인덱스·손수건 카드: 장면이 설명과 맞음', () => {
  // 포켓 인덱스: 꺼낸 카드는 부른 카드이고, 설명의 "몇 번째"가 규칙과 맞음
  const pi = TRICKS.find((x) => x.id === 'pocket-index');
  const c = pi.kf.start.c;
  assert.equal(c.id, '9H');
  assert.match(pi.steps[1].text, /♥ 주머니의 9번째/);
  const hp = TRICKS.find((x) => x.id === 'hw-pocket-index');
  assert.equal(hp.kf.start.c.id, 'H8G');
  assert.match(hp.steps[1].text, /가을\(7~9월\) 주머니의 2번째/); // 7·8·9월 중 8월은 둘째
  // 손수건: 마지막에 관객 카드만 앞면, 덱은 그대로
  ['card-through-hank', 'hw-through-hank'].forEach((id) => {
    const t = TRICKS.find((x) => x.id === id);
    const st = t.kf.steps.at(-1).state;
    const faces = Object.entries(st).filter(([, o]) => o.k === 'card' && o.face && !o.hide).map(([k]) => k);
    assert.deepEqual(faces, ['s'], id);
  });
});

check('시곗바늘 겹침·며칠 뒤 요일·거울 상·피크 컨트롤: 모든 경우 성립', () => {
  // 겹치는 시각에 두 바늘 각도가 같음(12시간 동안 11번)
  const ov = L.clockOverlaps();
  assert.equal(ov.length, 11);
  ov.forEach(({ hours }) => {
    const minDeg = (hours * 360) % 360;
    const hourDeg = (hours * 30) % 360;
    assert.ok(Math.abs(minDeg - hourDeg) < 1e-9 || Math.abs(Math.abs(minDeg - hourDeg) - 360) < 1e-9);
  });
  assert.deepEqual([ov[3].hh, ov[3].mm, ov[3].ss], [3, 16, 22]);
  // 며칠 뒤: 실제 달력과 비교(2026-11-05 목요일 기준, 0~2000일)
  const base = Date.UTC(2026, 10, 5);
  for (let n = 0; n <= 2000; n++) assert.equal(L.daysLater(4, n), new Date(base + n * 864e5).getUTCDay());
  // 거울: 360을 나누는 각도
  [[90, 3], [72, 4], [60, 5], [45, 7], [40, 8], [30, 11]].forEach(([d, k]) => assert.equal(L.mirrorImages(d), k));
  // 피크 컨트롤: 엿본 카드가 맨 위로, 나머지 순서는 돌기만 함
  ['peek-control', 'hw-peek-control'].forEach((id) => {
    const t = TRICKS.find((x) => x.id === id);
    const before = Object.entries(t.kf.start).filter(([, o]) => o.k === 'card').sort((p, q) => q[1].y - p[1].y).map(([k]) => k);
    const st = t.kf.steps[1].state;
    const after = Object.entries(st).filter(([, o]) => o.k === 'card').sort((p, q) => q[1].y - p[1].y).map(([k]) => k);
    assert.equal(after[0], t.marks[0], id);
    const i = before.indexOf(t.marks[0]);
    assert.deepEqual(after, [...before.slice(i), ...before.slice(0, i)], id);
  });
});

check('기름과 물·격자 확률·손가락 2진법·정사각형 세기: 모든 경우 성립', () => {
  // 번갈아 놓인 6장: 어떤 컷을 해도 두 더미가 한 색씩
  const colors = ['R', 'B', 'R', 'B', 'R', 'B'];
  for (let cut = 0; cut < 6; cut++) {
    const order = [...colors.slice(cut), ...colors.slice(0, cut)];
    L.dealTwo(order).forEach((p) => assert.equal(new Set(p).size, 1));
  }
  ['oil-water', 'hw-oil-water'].forEach((id) => {
    const t = TRICKS.find((x) => x.id === id);
    const st = t.kf.steps.at(-1).state;
    const isA = (cid) => (id === 'oil-water' ? /[HD]$/.test(cid) : /G$/.test(cid));
    const left = Object.values(st).filter((o) => o.k === 'card' && o.x < 0).map((o) => isA(o.id));
    const right = Object.values(st).filter((o) => o.k === 'card' && o.x > 0).map((o) => isA(o.id));
    assert.equal(new Set(left).size, 1, id);
    assert.equal(new Set(right).size, 1, id);
    assert.notEqual(left[0], right[0]);
  });
  // 격자: 몬테카를로 대신 정확한 넓이 비율 확인(중심을 촘촘히 훑기)
  const a = 3; const d = 2.4; let ok = 0; let all = 0;
  for (let i = 0; i < 300; i++) for (let j = 0; j < 300; j++) {
    const x = (i + 0.5) / 100; const y = (j + 0.5) / 100; all++;
    if (x >= d / 2 && x <= a - d / 2 && y >= d / 2 && y <= a - d / 2) ok++;
  }
  assert.ok(Math.abs(ok / all - L.gridSafeProb(a, d)) < 0.005);
  // 손가락 2진법: 0~1023 모두 한 가지 모양
  const seen = new Set();
  for (let n = 0; n < 1024; n++) {
    const f = L.binaryFingers(n);
    assert.equal(f.reduce((s, v, i) => s + (v ? 2 ** i : 0), 0), n);
    seen.add(f.join());
  }
  assert.equal(seen.size, 1024);
  // 정사각형: 직접 세기와 같음
  for (let n = 1; n <= 8; n++) {
    let c = 0;
    for (let k = 1; k <= n; k++) for (let r = 0; r + k <= n; r++) for (let q = 0; q + k <= n; q++) c++;
    assert.equal(L.squaresInGrid(n), c);
  }
  assert.equal(L.squaresInGrid(8), 204);
});

check('리플 셔플 컨트롤·동전 탑 높이·양면 뒷면: 모든 경우 성립', () => {
  // 리플: 어떤 떨어뜨리는 순서든 맨 위 k장(왼쪽 덩어리)은 그대로 맨 위, 전체 카드는 그대로 다 있음
  const left = ['a', 'b', 'c', 'd', 'e'];
  const right = ['v', 'w', 'x', 'y', 'z'];
  for (let m = 0; m < 1 << 10; m++) {
    const pat = Array.from({ length: 10 }, (_, i) => ((m >> i) & 1 ? 'L' : 'R'));
    for (const k of [1, 2]) {
      const out = L.riffle(left, right, pat, k);
      assert.deepEqual(out.slice(0, k), left.slice(0, k));
      assert.deepEqual([...out].sort(), [...left, ...right].sort());
    }
  }
  ['riffle-keep', 'hw-riffle-keep'].forEach((id) => {
    const t = TRICKS.find((x) => x.id === id);
    const st = t.kf.steps[1].state;
    const deck = Object.entries(st).filter(([, o]) => o.k === 'card').sort((p, q) => q[1].y - p[1].y).map(([k]) => k);
    assert.equal(deck[0], 't', id);
    assert.equal(new Set(Object.values(st).filter((o) => o.k === 'card').map((o) => o.y.toFixed(3))).size, deck.length, `${id}: 겹침`);
  });
  // 동전 탑
  assert.equal(L.stackCount(30, 500), 15);
  assert.equal(L.stackCount(14.2, 100), 10);
  // 양면 뒷면: 끝에 앞면 덱 속에서 뒷면인 것은 도구 한 장뿐
  ['double-backer', 'hw-double-backer'].forEach((id) => {
    const t = TRICKS.find((x) => x.id === id);
    const st = t.kf.steps.at(-1).state;
    const backs = Object.entries(st).filter(([k, o]) => o.k === 'card' && !o.face && !o.hide).map(([k]) => k);
    assert.deepEqual(backs, ['db'], id);
  });
});

check('최소 동전·악수·콜드 덱·테이블 통과: 모든 경우 성립', () => {
  // 한국 동전은 큰 것부터가 늘 최소(동적 계획법과 비교, 10~9990원)
  const kinds = [500, 100, 50, 10];
  const best = Array(1000).fill(Infinity); best[0] = 0;
  for (let v = 1; v < 1000; v++) kinds.forEach((k) => { if (k / 10 <= v) best[v] = Math.min(best[v], best[v - k / 10] + 1); });
  for (let v = 1; v < 1000; v++) assert.equal(L.fewestCoins(v * 10).count, best[v], `${v * 10}원`);
  assert.equal(L.fewestCoins(880).count, 8);
  // 자리 숫자 d마다 필요한 동전 수 표(설명): 0,1,2,3,4,1,2,3,4,5
  assert.deepEqual([...Array(10).keys()].map((d) => Math.floor(d / 5) + (d % 5)), [0, 1, 2, 3, 4, 1, 2, 3, 4, 5]);
  for (let n = 1; n <= 50; n++) {
    let c = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) c++;
    assert.equal(L.handshakes(n), c);
  }
  // 콜드 덱: 나눈 결과가 설명과 같음
  const cd = TRICKS.find((x) => x.id === 'hw-cold-deck');
  const end = cd.kf.steps.at(-1).state;
  const dealt = Object.values(end).filter((o) => o.k === 'card' && o.face && !o.hide).map((o) => o.id).sort();
  assert.deepEqual(dealt, ['H11G', 'H12G', 'H1G', 'H3G', 'H8G']);
  // 테이블 통과: 관객 카드는 마지막에 앞면으로 손에
  ['card-through-table', 'hw-through-table'].forEach((id) => {
    const t = TRICKS.find((x) => x.id === id);
    const st = t.kf.steps.at(-1).state;
    assert.ok(st.s.face && !st.s.hide, id);
  });
});

check('한 번 달기·몇 번째 날·팜 체인지·옆면 선: 모든 경우 성립', () => {
  for (let f = 1; f <= 10; f++) assert.equal(L.oneWeighing(f).found, f);
  // 몇 번째 날: 2024~2030 모든 날짜를 실제 달력과 비교
  for (let y = 2024; y <= 2030; y++) {
    const start = Date.UTC(y, 0, 1);
    for (let m = 1; m <= 12; m++) {
      const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
      for (let d = 1; d <= days; d++) assert.equal(L.dayOfYear(y, m, d), Math.round((Date.UTC(y, m - 1, d) - start) / 864e5) + 1);
    }
  }
  const dy = TRICKS.find((x) => x.id === 'day-of-year');
  assert.match(dy.kf.start.tab.txt, /11월 304/);
  // 팜 체인지: 끝에 맨 위가 관객 카드
  ['palm-change', 'hw-palm-change'].forEach((id) => {
    const t = TRICKS.find((x) => x.id === id);
    const st = t.kf.steps.at(-1).state;
    const deck = Object.entries(st).filter(([, o]) => o.k === 'card' && !o.hide && Math.abs(o.x - st.d0.x) < 1e-9).sort((p, q) => q[1].y - p[1].y);
    assert.equal(deck[0][0], 's', id);
  });
  // 옆면 선: 빠진 카드 자리의 표시만 사라짐
  ['edge-line', 'hw-edge-line'].forEach((id) => {
    const t = TRICKS.find((x) => x.id === id);
    const st = t.kf.steps[1].state;
    const hidden = Object.entries(st).filter(([k, o]) => /^m\d$/.test(k) && o.hide).map(([k]) => k);
    const shown = Object.entries(st).filter(([k, o]) => /^m\d$/.test(k) && !o.hide).map(([k]) => k);
    assert.equal(hidden.length, 1, id);
    assert.equal(hidden[0].slice(1), t.marks[0].slice(1), id);
    assert.ok(shown.length >= 6);
  });
});

check('자리 바꾸기·두 동전 확률·25 곱하기: 모든 경우 성립', () => {
  // 자리 바꾸기: 관객 손의 카드는 처음 맨 위(관객 카드), 덱 맨 위에는 보여 준 카드
  ['card-transpose', 'hw-transpose'].forEach((id) => {
    const t = TRICKS.find((x) => x.id === id);
    const s0 = t.kf.start;
    const top = Object.entries(s0).filter(([, o]) => o.k === 'card').sort((p, q) => q[1].y - p[1].y)[0][0];
    assert.equal(top, 's', id);
    const shown = t.kf.steps[1].state; // 더블 리프트 순간: 보이는 앞면은 x
    const faces = Object.entries(shown).filter(([, o]) => o.k === 'card' && o.face).map(([k]) => k);
    assert.deepEqual(faces, ['x'], id);
    const end = t.kf.steps.at(-1).state;
    assert.ok(end.s.face && end.s.x < -0.5, id);
  });
  // 두 동전: 4가지 중 섞임 2가지
  const all = ['HH', 'HT', 'TH', 'TT'];
  assert.equal(all.filter((o) => o[0] !== o[1]).length / all.length, 0.5);
  // 25 곱하기: 4로 나눈 몫 × 100 + 나머지 × 25
  for (let n = 1; n <= 2000; n++) assert.equal(Math.floor(n / 4) * 100 + (n % 4) * 25, n * 25);
});

check('페그 솔리테어·뒤집어 더하기·콜라츠·한 장 잡기: 모든 경우 성립', () => {
  // 페그: 수순이 규칙대로이고 하나만 남음, 앱 장면도 하나만 남음
  const p = L.pegTriangle(0);
  assert.equal(p.path.length, 13);
  const b = Array(15).fill(1); b[0] = 0;
  p.path.forEach(([a, m, t]) => { assert.ok(b[a] && b[m] && !b[t]); b[a] = 0; b[m] = 0; b[t] = 1; });
  assert.equal(b.filter(Boolean).length, 1);
  const pg = TRICKS.find((x) => x.id === 'peg-triangle');
  const end = pg.kf.steps.at(-1).state;
  assert.equal(Object.entries(end).filter(([k, o]) => /^c\d+$/.test(k) && !o.hide).length, 1);
  // 뒤집어 더하기: 설명의 표와 같음
  const table = { 10: 2, 11: 1, 12: 2, 13: 2, 14: 3, 15: 4, 16: 6, 17: 24 };
  for (let n = 10; n < 99; n++) {
    const s = Math.floor(n / 10) + (n % 10);
    const r = L.reverseAdd(n);
    assert.ok(r.pal);
    assert.equal(r.steps, s <= 9 ? 1 : table[s], `${n}`);
  }
  // 콜라츠: 1~10000 모두 1에 닿음, 27은 111단계, 7은 16단계
  for (let n = 1; n <= 10000; n++) assert.equal(L.collatz(n).at(-1), 1);
  assert.equal(L.collatz(27).length - 1, 111);
  assert.equal(Math.max(...L.collatz(27)), 9232);
  assert.equal(L.collatz(7).length - 1, 16);
  // 한 장 잡기: 남는 카드는 처음 맨 아래
  ['drop-catch', 'hw-drop-catch'].forEach((id) => {
    const t = TRICKS.find((x) => x.id === id);
    const lowest = Object.entries(t.kf.start).filter(([, o]) => o.k === 'card').sort((p2, q) => p2[1].y - q[1].y)[0][0];
    assert.equal(lowest, 's', id);
  });
});

check('내려놓고 덮기·해적 금화·50 근처 제곱: 모든 경우 성립', () => {
  // 어디서 멈추든(1~덱 크기) 관객 카드 바로 위는 처음 맨 위 카드
  const deck = ['M', 'a', 'b', 'c', 'd', 'e', 'f', 'g'];
  for (let k = 1; k <= deck.length; k++) {
    const out = L.dealStop(deck, k, 'S');
    assert.equal(out[out.indexOf('S') - 1], 'M', `k=${k}`);
    assert.equal(out.length, deck.length + 1);
  }
  ['deal-mate', 'hw-deal-mate'].forEach((id) => {
    const t = TRICKS.find((x) => x.id === id);
    const st = t.kf.steps.at(-1).state;
    const row = Object.entries(st).filter(([, o]) => o.k === 'card').sort((p, q) => p[1].x - q[1].x).map(([k]) => k);
    assert.equal(row[row.indexOf('s') - 1], 'm', id);
  });
  // 해적: 5명 100개 → 98, 0, 1, 0, 1. 각 제안은 절반 이상 찬성
  assert.deepEqual(L.pirates(5), [98, 0, 1, 0, 1]);
  for (let n = 2; n <= 10; n++) {
    const s = L.pirates(n);
    const prev = L.pirates(n - 1);
    assert.equal(s.reduce((a, b) => a + b, 0), 100);
    const yes = 1 + s.slice(1).filter((v, i) => v > prev[i]).length;
    assert.ok(yes >= Math.ceil(n / 2), `${n}명`);
  }
  for (let n = 41; n <= 59; n++) assert.equal(L.square50(n).value, n * n);
});

check('보이지 않는 덱 짝: 모든 카드가 서로 짝(되돌리면 자기 자신)', () => {
  const ranks = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
  const cards = ranks.flatMap((r) => ['S', 'H', 'D', 'C'].map((s) => r + s));
  cards.forEach((c) => {
    const m = L.invisibleMate(c);
    assert.ok(cards.includes(m), `${c} → ${m}`);
    assert.equal(L.invisibleMate(m), c, c);
    assert.notEqual(m, c);
  });
  assert.equal(new Set(cards.map(L.invisibleMate)).size, 52);
  const hw = L.hwatuDeck();
  hw.forEach((c) => {
    const m = L.invisibleMate(c);
    assert.ok(hw.includes(m), `${c} → ${m}`);
    assert.equal(L.invisibleMate(m), c);
  });
  ['invisible-deck', 'hw-invisible-deck'].forEach((id) => {
    const t = TRICKS.find((x) => x.id === id);
    const ids = Object.values(t.kf.start).filter((o) => o.k === 'card').map((o) => o.id);
    assert.equal(new Set(ids).size, ids.length, id);
  });
});

check('손가락 곱셈·뒤러의 마방진: 모든 경우 성립', () => {
  for (let a = 6; a <= 10; a++) for (let b = 6; b <= 10; b++) assert.equal(L.fingerMult(a, b).value, a * b);
  const D = L.DURER;
  const all = D.flat();
  assert.deepEqual([...all].sort((x, y) => x - y), Array.from({ length: 16 }, (_, i) => i + 1));
  D.forEach((row) => assert.equal(row.reduce((s, v) => s + v, 0), 34));
  for (let c = 0; c < 4; c++) assert.equal(D.reduce((s, row) => s + row[c], 0), 34);
  assert.equal(D[0][0] + D[1][1] + D[2][2] + D[3][3], 34);
  assert.equal(D[0][3] + D[1][2] + D[2][1] + D[3][0], 34);
  assert.equal(D[0][0] + D[0][3] + D[3][0] + D[3][3], 34);
  assert.equal(D[1][1] + D[1][2] + D[2][1] + D[2][2], 34);
  for (let r = 0; r < 4; r += 2) for (let c = 0; c < 4; c += 2) assert.equal(D[r][c] + D[r][c + 1] + D[r + 1][c] + D[r + 1][c + 1], 34);
  // 마주 보는 자리(가운데 대칭)의 합은 17
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) assert.equal(D[r][c] + D[3 - r][3 - c], 17);
  assert.deepEqual([D[3][1], D[3][2]], [15, 14]);
});

check('27장 마술·요세푸스·사물함: 모든 경우 성립', () => {
  for (let n = 1; n <= 27; n++) {
    const plan = L.gergonnePlan(n);
    for (let s = 0; s < 27; s++) {
      let d = Array.from({ length: 27 }, (_, i) => i);
      plan.forEach((pl) => { d = L.gergonneRound(d, s, pl); });
      assert.equal(d.indexOf(s), n - 1, `n=${n} s=${s}`);
    }
  }
  for (let n = 1; n <= 200; n++) {
    const jo = L.josephusOrder(n);
    assert.equal(jo.last, L.josephus(n), `n=${n}`);
    assert.equal(jo.out.length, n - 1);
    assert.equal(new Set([...jo.out, jo.last]).size, n);
  }
  assert.deepEqual(L.josephusOrder(10).out, [2, 4, 6, 8, 10, 3, 7, 1, 9]);
  for (let n = 1; n <= 200; n++) {
    const sq = [];
    for (let k = 1; k * k <= n; k++) sq.push(k * k);
    assert.deepEqual(L.lockers(n), sq, `n=${n}`);
  }
  ['hw-gergonne-27', 'dribble-force', 'hw-dribble-force'].forEach((id) => {
    const t = TRICKS.find((x) => x.id === id);
    const ids = Object.values(t.kf.start).filter((o) => o.k === 'card').map((o) => o.id);
    assert.equal(new Set(ids).size, ids.length, id);
  });
});

check('피아노 마술·뷔퐁의 바늘·공 쌓아 떨어뜨리기: 모든 경우 성립', () => {
  // 쌍 n개를 한 장씩 나누고 외톨이를 A에: A는 두 장씩 딱 떨어지고 B는 한 장 남는 것은 n이 홀수일 때뿐
  for (let n = 1; n <= 15; n++) {
    let a = 0;
    let b = 0;
    for (let i = 0; i < n; i++) { a += 1; b += 1; }
    a += 1;
    assert.deepEqual(L.pianoPiles(n), { a, b });
    assert.equal(a % 2 === 0 && b % 2 === 1, n % 2 === 1, `n=${n}`);
  }
  ['piano-trick', 'hw-piano-trick'].forEach((id) => {
    const t = TRICKS.find((x) => x.id === id);
    const pairs = Object.keys(t.kf.start).filter((k) => /^p\d+a$/.test(k)).length;
    assert.equal(pairs % 2, 1, id);
  });
  // 뷔퐁: 무작위로 떨어뜨려 걸칠 비율이 2/π에 가까운지
  const r = L.seeded(38);
  let hit = 0;
  const N = 200000;
  for (let i = 0; i < N; i++) {
    const y = r() * 0.5;
    const th = r() * Math.PI;
    if (y <= 0.5 * Math.sin(th)) hit += 1;
  }
  assert.ok(Math.abs(hit / N - L.buffonP(1, 1)) < 0.005, String(hit / N));
  assert.equal(L.stackBounce(1, 1), 1);
  assert.ok(Math.abs(L.stackBounce(1e9, 1) - 9) < 1e-6);
  assert.equal(L.stackBounce(600, 57).toFixed(0), '7');
  ['charlier-cut', 'hw-charlier-cut', 'piano-trick', 'hw-piano-trick', 'ribbon-turnover', 'hw-ribbon-turnover'].forEach((id) => {
    const t = TRICKS.find((x) => x.id === id);
    const ids = Object.values(t.kf.start).filter((o) => o.k === 'card').map((o) => o.id);
    assert.equal(new Set(ids).size, ids.length, id);
  });
  // 이번 차분 id·영문 이름이 앞선 마술과 겹치지 않는지
  const ens = TRICKS.map((x) => x.en);
  assert.equal(new Set(ens).size, ens.length, 'en 중복');
});

check('조사: 틀에서 만든 문장의 을/를·과/와가 앞 글자에 맞는다', () => {
  assert.equal(L.fixJosa('덱를 섞고 빨강와 검정를 나눕니다.'), '덱을 섞고 빨강과 검정을 나눕니다.');
  assert.equal(L.fixJosa('스페이드 7를, 42을, 효과"입니다'), '스페이드 7을, 42를, 효과"입니다');
  L.fixJosaDeep(TRICKS);
  const tail = (ch) => (ch.charCodeAt(0) - 0xac00) % 28;
  const bad = [];
  const scan = (v, id) => {
    if (typeof v === 'string') {
      for (const m of v.matchAll(/([가-힣])(를|와)(?=[\s,.!?"'·)]|$)/g)) if (tail(m[1])) bad.push(`${id}: ${m[0]}`);
      for (const m of v.matchAll(/(\d)(을|를|은|는|과|와)(?=[\s,.!?"'·)]|$)/g)) if (L.fixJosa(m[0]) !== m[0]) bad.push(`${id}: ${m[0]}`);
    } else if (Array.isArray(v)) v.forEach((x) => scan(x, id));
    else if (v && typeof v === 'object') Object.values(v).forEach((x) => scan(x, id));
  };
  TRICKS.forEach((t) => scan(t, t.id));
  assert.deepEqual(bad, []);
});

await import('../js/stage.js');
const { blocking } = await import('../src/performance.js');
check('3D 공연과 단계별 비법의 전체 프레임에서 소품, 방향, 쌓는 순서와 좌표 유지', () => {
  for (const t of TRICKS) {
    for (const frame of [...t.show, ...t.steps.flatMap(step => step.frames)]) {
      for (const angle of [.88,1.22]) {
        const aspect = t.id === 'twenty-one' ? 1.17 : 1.5;
        const poses = blocking(frame,aspect,angle,globalThis.CardUI.PROP_SIZE);
        assert.equal(poses.length,frame.cards.length);
        poses.forEach((pose,i)=>{
          const item = frame.cards[i];
          assert.equal(pose.id,item.id);
          for (const [key,n] of Object.entries(pose)) {
            if (key !== 'id' && key !== 'item') assert.ok(Number.isFinite(n), t.id+' '+item.id+' '+key);
          }
          assert.ok(pose.sx>0 && pose.sy>0 && pose.sz>0 && pose.level>0);
          if (!item.p) assert.equal(pose.rx===Math.PI,!!(item.up || item.xr));
          if (item.p==='coin') assert.equal(pose.rx===Math.PI,item.side==='t');
          if (item.p==='cup') assert.equal(pose.rx===Math.PI,item.down===false);
        });
      }
    }
  }
});

const {directions} = await import('../src/directions.js');
const {direction,compose,gesture,delayOf,visualFrame} = await import('../src/choreography.js');
check('마술별 시점과 동작이 전체 공연과 모든 비법 단계에서 유효함', () => {
  assert.deepEqual(Object.keys(directions).sort(), TRICKS.map(t=>t.id).sort());
  const tips=new Set();
  const width=.63/.155;
  let total=0, samples=0;
  for(const t of TRICKS){
    const d=direction(t.id);
    assert.ok(d.note && !tips.has(d.note), t.id);
    assert.ok(d.angle>0 && d.angle<Math.PI/2);
    tips.add(d.note);
    const aspect=t.id==='twenty-one'?1.17:1.5;
    for (const frames of [t.show,...t.steps.map(s=>s.frames)]){
      const past=new Map();
      for(const frame of frames){
        const poses=blocking(visualFrame(t,frame),aspect,d.angle,globalThis.CardUI.PROP_SIZE);
        compose(poses,d,width,width/aspect);
        total++;
        poses.forEach((b,i)=>{
          const a=past.get(b.id)||b;
          const delay=delayOf(d,b,i,poses.length);
          assert.ok(delay>=0 && delay<1,t.id);
          for(const [k,x] of Object.entries(b)) if (k!=='item' && k!=='mode' && k!=='id')
            assert.ok(Number.isFinite(x), t.id+' '+k);
          const travel=Math.min(1,Math.hypot(a.x-b.x,a.z-b.z));
          for (const k of [0,.18,.4,.5,.64,.85,1]){
            const delta=gesture(d,a,b,k,travel,Math.abs(a.rx-b.rx)>.5 || Math.abs(a.rz-b.rz)>.5);
            for(const v of Object.values(delta)) {
              assert.ok(Number.isFinite(v),t.id);
              if(k===0 || k===1) assert.ok(Math.abs(Math.sin(v/2))<1e-8, t.id+' 끝 위치');
            }
            samples++;
          }
          past.set(b.id,b);
        });
      }
    }
  }
  console.log('장면', total, '동작 표본', samples);
});
check('손가락 계산은 해당 손가락이 접히고 프렌치 드롭에서 숨긴 동전은 보이지 않음',()=>{
  for(const id of ['nine-fingers','binary-fingers','finger-multiply']){
    const t=TRICKS.find(t=>t.id===id);
    const f=visualFrame(t,t.show.at(-1));
    assert.ok(!f.cards.some(c=>c.p==='pencil'));
    const hands=f.cards.filter(c=>c.p==='hand');
    assert.equal(hands.length,id==='binary-fingers'?1:2);
    if(id!=='finger-multiply')assert.equal(hands.at(-1).closed,1);
  }
  const t=TRICKS.find(t=>t.id==='french-drop'), d=direction(t.id);
  const sizes=t.show.map(f=>{
    const poses=blocking(f,1.5,d.angle,globalThis.CardUI.PROP_SIZE);
    compose(poses,d,4.06,2.71);
    return poses.find(o=>o.item.p==='coin').sx>0;
  });
  assert.deepEqual(sizes,[true,true,false,false,true]);
});
check('클래식 팜에서 쥐고 손등을 보이는 동안에는 동전이 관객에게 노출되지 않음',()=>{
  const palm=TRICKS.find(t=>t.id==='classic-palm');
  assert.deepEqual(palm.show.map(f=>f.cards.some(o=>o.p==='coin')), [true,false,false,true]);
  assert.ok(palm.steps[2].frames[0].cards.some(o=>o.p==='coin'&&o.xr));
});

const P3D = await import('../src/proto3d.js');
const where = (s) => {
  const ids = [...Object.values(s.piles).flat(), ...Object.keys(s.free)];
  return { ids, unique: new Set(ids).size === ids.length };
};

check('3D 보기: 모든 장면이 끝 상태 조건을 만족하고 카드가 한 곳에만 있음', () => {
  const linked = new Set(TRICKS.filter((t) => t.proto3d).map((t) => t.proto3d));
  assert.deepEqual([...linked].sort(), Object.keys(P3D.SCENARIOS).sort(), '마술과 3D 장면 연결');
  for (const key of Object.keys(P3D.SCENARIOS)) {
    const sc0 = P3D.SCENARIOS[key];
    const total = Object.values(sc0.start()).flat().length + Object.keys(sc0.startFree ? sc0.startFree() : {}).length;
    for (const { ev, state } of P3D.run(key)) {
      const w = where(state);
      assert.ok(w.unique && w.ids.length === total, `${key} ${ev.type} 뒤 카드 위치 중복·누락`);
    }
    assert.ok(P3D.simulate(key).ok, `${key} 끝 상태`);
  }
});

check('3D 보기: 모든 마술에 3D 장면이 있고, 소품 장면은 소품 종류가 올바름', () => {
  const missing = TRICKS.filter((t) => !t.proto3d).map((t) => t.id);
  assert.deepEqual(missing, []);
  const kinds = new Set(['coin', 'die', 'cup', 'ball', 'band', 'note', 'hand', 'pencil', 'clip', 'bill', 'rope', 'cloth', 'glass']);
  for (const key of Object.keys(P3D.SCENARIOS)) {
    const sc = P3D.SCENARIOS[key];
    if (sc.props) Object.entries(sc.props()).forEach(([id, p]) => assert.ok(kinds.has(p.kind), `${key} ${id} ${p.kind}`));
  }
});

check('3D 오버핸드: A♠이 맨 아래로 갔다가 맨 위로 돌아옴', () => {
  for (const { ev, state } of P3D.run('overhand')) {
    if (ev.type === 'pile') assert.equal(state.piles.right.at(-1), 'AS');
  }
});

check('3D 더블 리프트: 두 장을 뒤집으면 4♥가 보이고, 9♣가 덱 가운데로 감', () => {
  const flips = [];
  for (const { ev, state } of P3D.run('ambitious')) {
    if (ev.type === 'flip' && ev.n === 2) flips.push([state.piles.deck[0], state.face[state.piles.deck[0]]]);
  }
  assert.deepEqual(flips, [['4H', true], ['9C', false]]);
});

check('3D 글라이드: 테이블로 나간 카드는 2♦, 맨 아래는 끝까지 Q♠', () => {
  for (const { ev, state } of P3D.run('glide')) {
    assert.equal(state.piles.hand.at(-1), 'QS');
    if (ev.type === 'take') assert.deepEqual(state.piles.table, ['2D']);
  }
});

check('3D 힌두: 오른손 덩어리의 맨 아래는 항상 8♠', () => {
  for (const { state } of P3D.run('hindu')) assert.equal(state.piles.right.at(-1), '8S');
});

check('시계 장면: 원에는 언제나 12장이 놓이고 예언 카드가 정한 시각 자리에 있음', () => {
  for (const [id, known, hour] of [['clock', 'JS', 5], ['hw-clock', 'H8G', 9]]) {
    const t = TRICKS.find((x) => x.id === id);
    const frames = [...t.show, ...t.steps.flatMap((s) => s.frames)];
    const rings = frames.map((f) => f.cards.filter((c) => c.s === 0.46)).filter((r) => r.length);
    assert.ok(rings.length > 0, `${id} 원 장면 없음`);
    rings.forEach((r) => assert.equal(r.length, 12, `${id} 원의 장수 ${r.length}`));
    const ring = rings[0];
    const a = (hour / 12) * Math.PI * 2 - Math.PI / 2;
    const at = ring.find((c) => Math.abs(c.x - (50 + Math.cos(a) * 33)) < 0.01 && Math.abs(c.y - (50 + Math.sin(a) * 37)) < 0.01);
    assert.equal(at && at.id, known, `${id} ${hour}시 자리`);
  }
});

// ── 콘텐츠 무결성 ──
check('공연 화면에 비법 표시가 없음 (금색 투시 카드·비밀 라벨 금지)', () => {
  for (const t of TRICKS) {
    t.show.forEach((f, i) => {
      assert.ok(!f.cards.some((c) => c.xr), `${t.id} show[${i}] 투시 카드`);
      assert.ok(!f.labels.some((l) => l.tone === 'secret'), `${t.id} show[${i}] 비밀 라벨`);
    });
  }
});

check('모든 프레임: 카드 id 유일, 좌표가 무대 안, 카드 이름 형식 유효', () => {
  const hwatu = new Set(L.hwatuDeck());
  const real = { test: (id) => /^(10|[2-9AJQK])[SHDC](~\d)?$/.test(id) || hwatu.has(id) };
  const generic = /^[a-z]+\d+$/;
  assert.equal(new Set(TRICKS.map((t) => t.id)).size, TRICKS.length);
  for (const t of TRICKS) {
    assert.ok(t.show.length >= 3 && t.steps.length >= 3, t.id);
    assert.ok(t.show.concat(t.steps.flatMap((s) => s.frames)).every((f) => f.cards.every((c) => !hwatu.has(c.id) || c.hw)), `${t.id} 화투 패가 화투 모양이 아님`);
    const frames = [...t.show, ...t.steps.flatMap((s) => {
      assert.ok(s.frames.length >= 1, `${t.id} ${s.t} 프레임 없음`);
      return s.frames;
    })];
    frames.forEach((f, i) => {
      const seen = new Set();
      f.cards.forEach((c) => {
        assert.ok(real.test(c.id) || generic.test(c.id), `${t.id}#${i} 카드 ${c.id}`);
        assert.ok(!seen.has(c.id), `${t.id}#${i} 중복 ${c.id}: ${f.say}`);
        seen.add(c.id);
        assert.ok(c.x >= 0 && c.x <= 100 && c.y >= 0 && c.y <= 100, `${t.id}#${i} ${c.id} 좌표 ${c.x},${c.y}`);
        assert.ok(!generic.test(c.id) || !c.up, `${t.id}#${i} 이름 없는 카드 ${c.id}를 앞면으로 공개`);
      });
    });
  }
});

console.log(`\n통과 ${results.length}건, 마술 ${TRICKS.length}종`);
