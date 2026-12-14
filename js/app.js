// 화면 구성과 이동. 저장은 이 기기의 localStorage에만 한다.
(function () {
  const CardUI = globalThis.CardUI;
  const { Stage, Player, miniCard, cardName, pipSvg } = CardUI;
  const L = globalThis.Logic;
  const TRICKS = globalThis.TRICKS;
  const CATS = globalThis.CATEGORIES;
  if (L.fixJosaDeep) L.fixJosaDeep(TRICKS); // "덱를" 같은 조사를 바로잡는다
  const app = document.getElementById('app');
  const main = document.getElementById('view');
  const nav = document.getElementById('nav');

  // ── 저장 ──────────────────────────────
  const KEY = 'card-magic-v1';
  let store = { fav: [], prac: {} };
  try {
    store = { ...store, ...JSON.parse(localStorage.getItem(KEY) || '{}') };
  } catch (e) { /* 저장소를 못 쓰면 이번 실행 동안만 기억한다 */ }
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* 위와 같음 */ }
  };

  const PRACTICE = ['순서를 보지 않고 말할 수 있다', '혼자서 5번 연속 성공했다', '누군가에게 공연했다'];
  const pracOf = (id) => store.prac[id] || [false, false, false];
  const doneCount = (id) => pracOf(id).filter(Boolean).length;
  const mastered = () => TRICKS.filter((t) => doneCount(t.id) === PRACTICE.length).length;

  // ── 공용 조각 ─────────────────────────
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const face = (t) => {
    for (let i = t.show.length - 1; i >= 0; i--) {
      const hit = t.show[i].cards.find((c) => c.hl && CardUI.parse(c.id));
      if (hit) return hit.id.split('~')[0];
    }
    return t.deck === 'hwatu' ? 'H12G' : 'AS';
  };
  // 목록 앞의 그림: 카드 마술은 카드, 소품 마술은 공연 끝의 강조된 소품
  const LEAD_PROP = { coin: { p: 'coin' }, mind: { p: 'note', txt: '?' }, object: { p: 'cup' } };
  const lead = (t) => {
    if (!LEAD_PROP[deckOf(t)]) return miniCard(face(t), 'lead');
    let it = LEAD_PROP[deckOf(t)];
    for (let i = t.show.length - 1; i >= 0; i--) {
      const hit = t.show[i].cards.find((c) => c.p && c.hl && c.p !== 'hand');
      if (hit) { it = hit; break; }
    }
    return `<span class="mini lead pm pm-${it.p}" aria-hidden="true">${CardUI.propHTML(it)}</span>`;
  };
  const levelText = ['', '쉬움', '보통', '어려움'];
  const levelPips = (n) => `<span class="pips" role="img" aria-label="난도 ${levelText[n]}">${[1, 2, 3].map((i) => pipSvg('S', i <= n ? 'on' : 'off')).join('')}</span>`;
  const timeText = (m) => (m >= 60 ? `연습 ${Math.round(m / 60)}시간` : `연습 ${m}분`);

  // ── 아이콘(선 그림) ──────────────────
  const ICON = {
    back: '<path d="M15 5l-7 7 7 7"/>',
    chev: '<path d="M9 5l7 7-7 7"/>',
    play: '<path d="M8 5.5v13l10.5-6.5z" class="fill"/>',
    pause: '<path d="M8 5h3v14H8zM13 5h3v14h-3z" class="fill"/>',
    again: '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v5h5"/>',
    slow: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2"/><path d="M9.5 3h5"/>',
    dice: '<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.3" class="fill"/><circle cx="15" cy="15" r="1.3" class="fill"/><circle cx="15" cy="9" r="1.3" class="fill"/><circle cx="9" cy="15" r="1.3" class="fill"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
    flame: '<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.2 1-3.6 2.3-4.8.2 1.6.9 2.6 1.9 3.1C11 9.4 10.6 6 12 3z"/>',
    star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8 6.8 19.6l1-5.8-4.3-4.1 5.9-.8z"/>',
    heart: '<path d="M12 20s-7.5-4.8-7.5-10A4.3 4.3 0 0 1 12 7.2 4.3 4.3 0 0 1 19.5 10c0 5.2-7.5 10-7.5 10z"/>',
    book: '<path d="M5 4.5h9a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h9"/>',
    cube: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    spark: '<path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3"/>',
  };
  const icon = (name, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICON[name]}</svg>`;
  // 도구 종류마다 대표 그림
  const DECK_ART = {
    trump: pipSvg('S'),
    hwatu: '<svg class="pip" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="6.2" r="3.6"/><circle cx="17.5" cy="10.2" r="3.6"/><circle cx="15.4" cy="16.7" r="3.6"/><circle cx="8.6" cy="16.7" r="3.6"/><circle cx="6.5" cy="10.2" r="3.6"/><circle cx="12" cy="12" r="2.4" fill="#ffd36b"/></svg>',
    coin: '<svg class="pip" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5.5" fill="none" stroke="rgba(0,0,0,.28)" stroke-width="1.5"/></svg>',
    mind: '<svg class="pip" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l2.1 5.4 5.4 2.1-5.4 2.1L12 18.5l-2.1-5.4L4.5 11l5.4-2.1z"/><circle cx="18.5" cy="18.5" r="1.8"/></svg>',
    object: '<svg class="pip" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6h12l-1.6 12.5a2 2 0 0 1-2 1.5H9.6a2 2 0 0 1-2-1.5z"/><ellipse cx="12" cy="6" rx="6" ry="2"/></svg>',
  };

  // ── 학습 기록: 날짜, 최근 본 마술, 비법 진도 ──
  const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const touchDay = () => {
    const k = dayKey();
    store.days = store.days || [];
    if (!store.days.includes(k)) store.days = [...store.days, k].slice(-400);
  };
  const streak = () => {
    const set = new Set(store.days || []);
    const d = new Date();
    if (!set.has(dayKey(d))) d.setDate(d.getDate() - 1);
    let n = 0;
    while (set.has(dayKey(d))) { n += 1; d.setDate(d.getDate() - 1); }
    return n;
  };
  const seenOf = (t) => Math.min((store.seen || {})[t.id] || 0, t.steps.length);
  const progressOf = (t) => {
    // 비법 단계를 본 만큼 60%, 연습 체크 하나마다 나머지를 나눈다
    const learn = seenOf(t) / t.steps.length;
    return Math.round(learn * 60 + (doneCount(t.id) / PRACTICE.length) * 40);
  };
  const recent = () => (store.recent || []).map((id) => TRICKS.find((t) => t.id === id)).filter(Boolean);
  const bar = (p) => `<span class="bar" role="img" aria-label="진도 ${p}%"><i style="width:${p}%"></i></span>`;
  const ring = (p, label) => {
    const c = 2 * Math.PI * 26;
    return `<span class="ring" role="img" aria-label="${label} ${p}%"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" class="ring-bg"/><circle cx="32" cy="32" r="26" class="ring-fg" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p / 100)}"/></svg><b>${p}<small>%</small></b></span>`;
  };

  const trickRow = (t) => {
    const p = progressOf(t);
    return `
    <li><button class="row" data-go="t-${t.id}">
      <span class="row-art deck-${deckOf(t)}">${lead(t)}</span>
      <span class="row-main">
        <span class="row-kicker">${DECK_LABEL[deckOf(t)]} · ${esc(t.cats.join(' · '))}</span>
        <span class="row-title">${esc(t.title)}${store.fav.includes(t.id) ? icon('heart', 'fav') : ''}</span>
        <span class="row-hook">${esc(t.hook)}</span>
        <span class="row-meta">${levelPips(t.level)}<span>${levelText[t.level]}</span><span class="dot"></span><span>${timeText(t.mins)}</span>${p ? `<span class="dot"></span><span class="gold">진도 ${p}%</span>` : ''}</span>
      </span>
      ${icon('chev', 'row-chev')}
    </button></li>`;
  };
  const tile = (t) => {
    const p = progressOf(t);
    return `<button class="tile" data-go="t-${t.id}">
      <span class="tile-art deck-${deckOf(t)}">${lead(t)}</span>
      <span class="tile-kicker">${DECK_LABEL[deckOf(t)]}</span>
      <span class="tile-title">${esc(t.title)}</span>
      <span class="tile-meta">${levelPips(t.level)}<span>${timeText(t.mins).replace('연습 ', '')}</span></span>
      ${p ? bar(p) : ''}
    </button>`;
  };
  const shelf = (title, sub, list, more) => (list.length ? `
    <section class="shelf">
      <div class="shelf-head"><div><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div>${more ? `<button class="link" ${more}>모두 보기</button>` : ''}</div>
      <div class="tiles">${list.map(tile).join('')}</div>
    </section>` : '');

  // ── 현재 화면 정리 ────────────────────
  let cleanup = () => {};
  let route = 'home';
  const ui = { query: '', cat: '전체', deck: 'all' };
  const isHwatu = (t) => t.deck === 'hwatu';
  const deckOf = (t) => t.deck || 'trump';
  const DECK_LABEL = { trump: '트럼프', hwatu: '화투', coin: '동전', mind: '숫자·마음', object: '생활 도구' };
  const DECKS = [
    { key: 'all', label: '전체', match: () => true },
    ...Object.keys(DECK_LABEL).map((key) => ({ key, label: DECK_LABEL[key], match: (t) => deckOf(t) === key })),
  ];

  function makeStage(host, tall = false) {
    host.classList.add('felt');
    if (tall) host.classList.add('tall');
    const stage = new Stage(host);
    return stage;
  }

  // ── 홈 ────────────────────────────────
  function todayTrick() {
    const d = new Date();
    const n = d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate();
    return TRICKS[n % TRICKS.length];
  }

  // 날마다 바뀌는 추천 줄: 같은 날에는 같은 순서
  const daily = (list, n, salt) => {
    const d = new Date();
    return L.shuffle(list, L.seeded(d.getFullYear() * 400 + d.getMonth() * 32 + d.getDate() + salt)).slice(0, n);
  };

  function viewHome() {
    const pick = todayTrick();
    const mins = (t) => t.mins;
    const quick = daily(TRICKS.filter((t) => t.level === 1 && mins(t) <= 10), 10, 1);
    const math = daily(TRICKS.filter((t) => t.cats.includes('수학 원리')), 10, 2);
    const skill = daily(TRICKS.filter((t) => t.cats.includes('손기술') && t.level >= 2), 10, 3);
    const mind = daily(TRICKS.filter((t) => t.cats.includes('심리') || t.cats.includes('착시')), 10, 4);
    const cont = recent().filter((t) => progressOf(t) < 100).slice(0, 10);
    const learned = TRICKS.filter((t) => seenOf(t) >= t.steps.length).length;
    const st = streak();
    main.innerHTML = `
      <header class="hello">
        <div class="brand"><span class="logo">${pipSvg('S')}</span><div><h1>마술 모음</h1><p>${TRICKS.length}가지 마술 · 공연부터 비법까지</p></div></div>
        <button class="icon-btn" data-random aria-label="아무 마술이나 열기">${icon('dice')}</button>
      </header>
      <div class="stats" role="list">
        <div role="listitem"><b>${st}</b><span>${icon('flame')}연속 일수</span></div>
        <div role="listitem"><b>${learned}</b><span>${icon('book')}비법 익힘</span></div>
        <div role="listitem"><b>${mastered()}</b><span>${icon('star')}공연 완료</span></div>
      </div>
      <section class="hero-card" aria-label="오늘의 마술">
        <div id="hero" class="stage"></div>
        <div class="hero-body">
          <span class="eyebrow">${icon('spark')}오늘의 마술 · ${DECK_LABEL[deckOf(pick)]}</span>
          <h2>${esc(pick.title)}</h2>
          <p id="hero-say" class="say" aria-live="off"></p>
          <div class="hero-foot">
            <span class="pill">${levelPips(pick.level)}${levelText[pick.level]}</span>
            <span class="pill">${icon('clock')}${timeText(pick.mins).replace('연습 ', '')}</span>
            <button class="btn gold-btn" data-go="t-${pick.id}">배우기${icon('chev')}</button>
          </div>
        </div>
      </section>
      ${shelf('이어서 배우기', '보다 만 마술을 이어서 익혀 보세요', cont)}
      <section class="deck-grid" aria-label="도구별로 보기">
        ${DECKS.filter((d) => d.key !== 'all').map((d) => `<button class="deck-tile deck-${d.key}" data-deck-jump="${d.key}"><span class="deck-ic">${DECK_ART[d.key]}</span><b>${d.label}</b><span>${TRICKS.filter(d.match).length}가지</span></button>`).join('')}
      </section>
      ${shelf('10분이면 되는 첫 마술', '준비도 연습도 짧아요', quick)}
      ${shelf('숫자가 대신 해 주는 마술', '원리만 알면 저절로 성공', math)}
      ${shelf('마음을 읽는 척, 눈을 속이는 척', '심리와 착시', mind)}
      ${shelf('손기술 도전', '조금 오래 걸려도 무대가 달라져요', skill)}
      <section id="browse" class="browse" aria-label="모든 마술">
        <div class="shelf-head"><div><h2>모든 마술</h2><p id="hits" class="hits"></p></div></div>
        <div class="browse-head">
          <label class="search">${icon('search')}<span class="sr">마술 검색</span>
            <input id="q" type="search" placeholder="이름, 원리, 도구로 찾기" value="${esc(ui.query)}" autocomplete="off">
          </label>
          <div class="chips" role="group" aria-label="도구 종류">
            ${DECKS.map((d) => `<button class="chip" data-deck="${d.key}" aria-pressed="${ui.deck === d.key}">${d.label}<i>${TRICKS.filter(d.match).length}</i></button>`).join('')}
          </div>
          <div class="chips sub" role="group" aria-label="분류">
            ${['전체', ...CATS].map((c) => `<button class="chip" data-cat="${c}" aria-pressed="${ui.cat === c}">${c}</button>`).join('')}
          </div>
        </div>
        <ul id="list" class="rows"></ul>
      </section>`;

    const stage = makeStage(main.querySelector('#hero'));
    const sayEl = main.querySelector('#hero-say');
    const player = new Player(stage, (f) => { sayEl.textContent = f.say; });
    player.load(pick.show, { loop: true });
    cleanup = () => { player.stop(); stage.destroy(); };

    const listEl = main.querySelector('#list');
    const hitsEl = main.querySelector('#hits');
    const paint = () => {
      const q = ui.query.trim().toLowerCase();
      const inDeck = DECKS.find((d) => d.key === ui.deck).match;
      const hits = TRICKS.filter((t) => inDeck(t) && (ui.cat === '전체' || t.cats.includes(ui.cat))
        && (!q || [t.title, t.en, t.hook, t.effect, t.principle, ...t.cats, DECK_LABEL[deckOf(t)]].join(' ').toLowerCase().includes(q)));
      hitsEl.textContent = `${hits.length}가지`;
      listEl.innerHTML = hits.length ? hits.map(trickRow).join('')
        : `<li class="empty">조건에 맞는 마술이 없습니다. 다른 말로 찾거나 분류를 전체로 바꿔 보세요.</li>`;
      main.querySelectorAll('[data-cat]').forEach((c) => c.setAttribute('aria-pressed', c.dataset.cat === ui.cat));
      main.querySelectorAll('[data-deck]').forEach((c) => c.setAttribute('aria-pressed', c.dataset.deck === ui.deck));
    };
    const toBrowse = () => main.querySelector('#browse').scrollIntoView({ behavior: 'smooth', block: 'start' });
    main.querySelectorAll('[data-deck]').forEach((c) => c.addEventListener('click', () => { ui.deck = c.dataset.deck; paint(); }));
    main.querySelectorAll('[data-deck-jump]').forEach((c) => c.addEventListener('click', () => { ui.deck = c.dataset.deckJump; ui.cat = '전체'; paint(); toBrowse(); }));
    main.querySelector('#q').addEventListener('input', (e) => { ui.query = e.target.value; paint(); });
    main.querySelectorAll('[data-cat]').forEach((c) => c.addEventListener('click', () => { ui.cat = c.dataset.cat; paint(); }));
    main.querySelector('[data-random]').addEventListener('click', () => go(`t-${TRICKS[Math.floor(Math.random() * TRICKS.length)].id}`));
    paint();
  }

  // ── 마술 상세 ─────────────────────────
  function viewTrick(t) {
    let tab = 'show';
    let step = 0;
    // 기록: 최근 본 마술, 오늘 배운 날
    store.recent = [t.id, ...(store.recent || []).filter((x) => x !== t.id)].slice(0, 12);
    store.seen = store.seen || {};
    touchDay();
    save();

    main.innerHTML = `
      <div class="detail-head">
        <button class="icon-btn" data-back aria-label="뒤로">${icon('back')}</button>
        <span class="detail-crumb">${DECK_LABEL[deckOf(t)]}</span>
        <button class="icon-btn fav-btn" id="fav" aria-pressed="${store.fav.includes(t.id)}" aria-label="저장">${icon('heart')}</button>
      </div>
      <div class="pin">
        <div class="player">
          <div id="st" class="stage"></div>
          <span id="count" class="scene-pill"></span>
        </div>
        <div class="now">
          <p id="say" class="caption" aria-live="polite"></p>
          <div class="player-ctl">
            <button class="round" id="again" aria-label="처음부터">${icon('again')}</button>
            <button class="round main" id="toggle" aria-label="일시정지">${icon('pause')}</button>
            <button class="round" id="speed" aria-pressed="false" aria-label="느리게 보기">${icon('slow')}</button>
          </div>
        </div>
      </div>
      <div class="title-block">
        <span class="row-kicker">${esc(t.cats.join(' · '))}</span>
        <h1>${esc(t.title)}</h1>
        <span class="en">${esc(t.en)}</span>
        <div class="pills">
          <span class="pill">${levelPips(t.level)}${levelText[t.level]}</span>
          <span class="pill">${icon('clock')}${timeText(t.mins).replace('연습 ', '')}</span>
          <span class="pill">${icon('book')}비법 ${t.steps.length}단계</span>
          <span class="pill gold" id="prog">진도 ${progressOf(t)}%</span>
        </div>
      </div>
      <div class="seg" role="tablist">
        <button role="tab" data-tab="show">공연</button>
        <button role="tab" data-tab="learn">비법</button>
        <button role="tab" data-tab="practice">연습</button>
      </div>
      <div id="pane" class="pane"></div>`;

    const stage = makeStage(main.querySelector('#st'));
    const sayEl = main.querySelector('#say');
    const countEl = main.querySelector('#count');
    const toggleEl = main.querySelector('#toggle');
    const pane = main.querySelector('#pane');
    const progEl = main.querySelector('#prog');
    const player = new Player(stage, (f, i, n, playing) => {
      sayEl.textContent = f.say;
      countEl.textContent = n > 1 ? `${i + 1} / ${n}` : '';
      countEl.hidden = n < 2;
      toggleEl.innerHTML = icon(playing ? 'pause' : 'play');
      toggleEl.setAttribute('aria-label', playing ? '일시정지' : '재생');
      toggleEl.disabled = n < 2;
    });
    const markSeen = () => {
      if (step + 1 > (store.seen[t.id] || 0)) {
        store.seen[t.id] = step + 1;
        save();
      }
      progEl.textContent = `진도 ${progressOf(t)}%`;
    };
    cleanup = () => { player.stop(); stage.destroy(); };
    const speedEl = main.querySelector('#speed');
    player.setSlow(!!store.slow);
    speedEl.setAttribute('aria-pressed', !!store.slow);
    speedEl.addEventListener('click', () => {
      store.slow = !store.slow;
      save();
      player.setSlow(store.slow);
      speedEl.setAttribute('aria-pressed', store.slow);
    });

    const similar = () => daily(TRICKS.filter((x) => x.id !== t.id && deckOf(x) === deckOf(t) && x.cats.some((c) => t.cats.includes(c))), 8, t.title.length);

    const paneShow = () => `
      <p class="lead-text">${esc(t.effect)}</p>
      <div class="card-box facts">
        <div><dt>준비물</dt><dd>${esc(t.need)}</dd></div>
        ${t.origin ? `<div><dt>유래</dt><dd>${esc(t.origin)}</dd></div>` : ''}
      </div>
      <div class="action-row">
        ${t.proto3d ? `<button class="btn" data-go="p3d-${t.proto3d}">${icon('cube')}3D로 보기</button>` : ''}
        ${t.lab ? `<button class="btn" data-go="${t.lab}">${icon('spark')}앱과 해 보기</button>` : ''}
      </div>
      <button class="btn gold-btn wide" data-tab="learn">${icon('book')}비법 열기</button>
      <p class="hint">공연을 먼저 관객의 눈으로 본 뒤 비법을 여는 것이 좋습니다.</p>
      ${shelf('비슷한 마술', '', similar())}`;

    const paneLearn = () => {
      const s = t.steps[step];
      const n = t.steps.length;
      return `
      <div class="step-progress">
        <div class="step-bar">${t.steps.map((_, i) => `<button data-step="${i}" class="${i < step ? 'done' : i === step ? 'now' : ''}" aria-label="${i + 1}단계" aria-current="${i === step}"></button>`).join('')}</div>
        <span>${step + 1} / ${n}단계</span>
      </div>
      <article class="step-card">
        <span class="step-no">STEP ${step + 1}</span>
        <h2 class="step-title">${esc(s.t)}</h2>
        <p class="body-text">${esc(s.text)}</p>
        ${s.list ? `<ul class="code-table">${s.list.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
        ${s.tip ? `<p class="tip"><b>${icon('spark')}요령</b>${esc(s.tip)}</p>` : ''}
      </article>
      <div class="step-nav">
        <button class="btn" data-step="${step - 1}" ${step === 0 ? 'disabled' : ''}>${icon('back')}이전</button>
        ${step < n - 1
          ? `<button class="btn gold-btn" data-step="${step + 1}">다음 단계${icon('chev')}</button>`
          : `<button class="btn gold-btn" data-tab="practice">연습 시작${icon('chev')}</button>`}
      </div>
      <div class="legend">${LEAD_PROP[deckOf(t)]
        ? `<span class="mini lead pm pm-note" aria-hidden="true"><span class="note-in" style="outline:2px dashed var(--gold);outline-offset:2px">?</span></span><span>금색 점선은 관객이 모르는 것입니다. 마술사만 압니다.</span>`
        : `${miniCard('AS', 'xr')}<span>금색 점선 카드는 관객에게 뒷면으로 보입니다. 앞면은 마술사만 압니다.</span>`}</div>
      ${t.proto3d ? `<button class="btn wide" data-go="p3d-${t.proto3d}">${icon('cube')}손 안의 움직임을 3D로 보기</button>` : ''}
      <section class="why"><h3>${icon('spark')}왜 되는 걸까요</h3><p>${esc(t.principle)}</p></section>
      <section class="why"><h3>${icon('flame')}자주 하는 실수</h3><ul>${t.mistakes.map((m) => `<li>${esc(m)}</li>`).join('')}</ul></section>
      <section class="why quote"><h3>이렇게 말해 보세요</h3><p class="patter">${esc(t.patter)}</p></section>`;
    };

    const panePractice = () => {
      const p = pracOf(t.id);
      return `
      <div class="ring-row">${ring(progressOf(t), '진도')}<div><h2 class="step-title">연습 체크</h2><p class="hint left">비법을 끝까지 보면 60%, 체크 하나마다 나머지가 채워집니다.</p></div></div>
      <ul class="checks">${PRACTICE.map((x, i) => `<li><label><input type="checkbox" id="pr-${i}" data-pr="${i}" ${p[i] ? 'checked' : ''}><span class="box">${icon('check')}</span><span>${x}</span></label></li>`).join('')}</ul>
      <section class="why"><h3>${icon('book')}연습 순서</h3>
        <ol>
          <li>도구 없이 단계를 소리 내어 말합니다.</li>
          <li>도구를 들고 천천히 합니다. 막히는 단계만 다시 봅니다.</li>
          <li>휴대폰으로 찍어 관객 쪽에서 보이는 모습을 확인합니다.</li>
          <li>멘트를 붙여 처음부터 끝까지 합니다.</li>
        </ol>
      </section>
      <section class="why quote"><h3>이렇게 말해 보세요</h3><p class="patter">${esc(t.patter)}</p></section>`;
    };

    function paint() {
      main.querySelectorAll('.seg [data-tab]').forEach((b) => b.setAttribute('aria-selected', b.dataset.tab === tab));
      if (tab === 'show') {
        pane.innerHTML = paneShow();
        player.load(t.show, { autoplay: true });
      } else if (tab === 'learn') {
        pane.innerHTML = paneLearn();
        player.load(t.steps[step].frames, { autoplay: true });
        markSeen();
      } else {
        pane.innerHTML = panePractice();
        player.load(t.show, { autoplay: false });
        player.show(t.show.length - 1);
      }
    }

    main.querySelector('#toggle').addEventListener('click', () => player.toggle());
    main.querySelector('#again').addEventListener('click', () => player.restart());
    main.querySelector('#fav').addEventListener('click', (e) => {
      const on = !store.fav.includes(t.id);
      store.fav = on ? [...store.fav, t.id] : store.fav.filter((x) => x !== t.id);
      save();
      e.currentTarget.setAttribute('aria-pressed', on);
    });
    main.onclick = (e) => {
      const tabBtn = e.target.closest('[data-tab]');
      const stepBtn = e.target.closest('[data-step]');
      if (tabBtn) {
        tab = tabBtn.dataset.tab;
        paint();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (stepBtn && !stepBtn.disabled) {
        step = Number(stepBtn.dataset.step);
        paint();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    pane.addEventListener('change', (e) => {
      if (!e.target.dataset.pr) return;
      const p = pracOf(t.id).slice();
      p[Number(e.target.dataset.pr)] = e.target.checked;
      store.prac[t.id] = p;
      touchDay();
      save();
      progEl.textContent = `진도 ${progressOf(t)}%`;
      const r = pane.querySelector('.ring');
      if (r) r.outerHTML = ring(progressOf(t), '진도');
    });
    paint();
  }

  // ── 체험 목록 ─────────────────────────
  function viewLab() {
    const labRow = (go, art, deck, title, hook, meta) => `<li><button class="row" data-go="${go}">
      <span class="row-art deck-${deck}">${art}</span>
      <span class="row-main"><span class="row-kicker">앱이 마술사</span><span class="row-title">${title}</span><span class="row-hook">${hook}</span><span class="row-meta">${meta.map((m) => `<span>${m}</span>`).join('<span class="dot"></span>')}</span></span>
      ${icon('chev', 'row-chev')}
    </button></li>`;
    main.innerHTML = `
      <header class="page-head"><span class="eyebrow">${icon('spark')}체험</span><h1>앱이 마술사가 됩니다</h1><p>도구 없이 지금 바로 마술을 당해 보세요. 원리는 각 마술의 비법에 있습니다.</p></header>
      <ul class="rows">
        ${labRow('lab21', miniCard('9H', 'lead'), 'trump', '21장의 예언', '마음속으로 한 장을 고르면, 세 번 묻고 맞힙니다.', ['1분', '항상 성공'])}
        ${labRow('labkruskal', miniCard('5D', 'lead'), 'trump', '길이 합쳐지는 카운트', '비밀 숫자로 카드를 건너뛰면 도착한 카드를 맞힙니다.', ['3분', '직접 세어 보기'])}
        ${labRow('labmonth', miniCard('H7Y', 'lead'), 'hwatu', '생각한 달 맞히기', '화투 묶음 네 개에 있는지만 답하면 달을 맞힙니다.', ['1분', '화투', '항상 성공'])}
      </ul>`;
  }

  // ── 체험: 21장 ────────────────────────
  function viewLab21() {
    main.innerHTML = `
      <div class="detail-head"><button class="icon-btn" data-back aria-label="뒤로">${icon('back')}</button><div class="detail-title"><h1>21장의 예언</h1><span>체험</span></div></div>
      <div id="st" class="stage"></div>
      <p id="say" class="say lab-say" aria-live="polite"></p>
      <div id="ctl" class="lab-ctl"></div>`;
    const stage = makeStage(main.querySelector('#st'), true);
    const say = main.querySelector('#say');
    const ctl = main.querySelector('#ctl');
    cleanup = () => stage.destroy();
    let deck, round;
    const X = [20, 50, 80];

    function layout() {
      const cards = L.columns21(deck).flatMap((col, x) => col.map((id, y) => ({ id, x: X[x], y: 11 + y * 13, up: 1, s: 0.82 })));
      stage.render({ cards, labels: [] });
    }
    function ask() {
      layout();
      say.textContent = round === 0
        ? '이 중 한 장을 마음속으로 고르세요. 그 카드가 어느 줄에 있나요?'
        : `이번에는 어느 줄에 있나요? (${round + 1}/3번째 질문)`;
      ctl.innerHTML = ['왼쪽 줄', '가운데 줄', '오른쪽 줄'].map((n, i) => `<button class="btn" data-col="${i}">${n}</button>`).join('');
    }
    function reveal() {
      const cards = deck.map((id, i) => ({ id, x: 50 + i * 0.12, y: 50 - i * 0.2 }));
      stage.render({ cards, labels: [] });
      say.textContent = '카드를 모았습니다. 이제 당신의 카드를 찾습니다.';
      ctl.innerHTML = '';
      setTimeout(() => {
        if (!main.contains(say)) return;
        const pick = deck[10];
        stage.render({
          cards: deck.map((id, i) => (i === 10
            ? { id, x: 50, y: 46, up: 1, hl: 1, s: 1.9 }
            : { id, x: 8 + (i > 10 ? i - 1 : i) * 4.2, y: 92, s: 0.6 })),
          labels: [],
        });
        say.textContent = `당신이 고른 카드는 ${cardName(pick)}입니다.`;
        ctl.innerHTML = '<button class="btn gold-btn" data-restart>한 번 더</button><button class="btn" data-go="t-twenty-one">비법 보기</button>';
      }, 1300);
    }
    function start() {
      deck = L.shuffle(L.fullDeck()).slice(0, 21);
      round = 0;
      ask();
    }
    ctl.addEventListener('click', (e) => {
      if (e.target.closest('[data-restart]')) return start();
      const b = e.target.closest('[data-col]');
      if (!b) return;
      deck = L.gather21(deck, Number(b.dataset.col));
      round += 1;
      if (round < 3) ask();
      else reveal();
    });
    start();
  }

  // ── 체험: 쿠르스칼 ────────────────────
  function viewLabKruskal() {
    main.innerHTML = `
      <div class="detail-head"><button class="icon-btn" data-back aria-label="뒤로">${icon('back')}</button><div class="detail-title"><h1>길이 합쳐지는 카운트</h1><span>체험</span></div></div>
      <p id="say" class="say lab-say" aria-live="polite"></p>
      <ol class="rule">
        <li>1부터 10 중에서 숫자를 하나 정합니다. 그 번째 카드가 출발점입니다.</li>
        <li>카드 값만큼 앞으로 갑니다. A는 1, J·Q·K는 5입니다.</li>
        <li>값만큼 갈 수 없으면 그 카드에서 멈춥니다. 왼쪽 위부터 오른쪽으로 읽습니다.</li>
      </ol>
      <div id="grid" class="kgrid"></div>
      <div id="ctl" class="lab-ctl"></div>`;
    const say = main.querySelector('#say');
    const grid = main.querySelector('#grid');
    const ctl = main.querySelector('#ctl');
    let deck, end;

    function draw(path = [], stop = -1) {
      grid.innerHTML = deck.map((id, i) => {
        const cls = [i === stop ? 'stop' : '', path.includes(i) ? 'walk' : ''].join(' ');
        return `<span class="kcell">${miniCard(id, cls)}<i>${i + 1}</i></span>`;
      }).join('');
    }
    function start() {
      deck = L.kruskalDeck();
      end = L.kruskalEnd(deck, 1);
      draw();
      say.textContent = '숫자를 비밀로 정하고 끝까지 세어 보세요. 멈춘 카드를 기억하면 됩니다.';
      ctl.innerHTML = '<button class="btn gold-btn" data-show>멈췄습니다</button><button class="btn" data-new>다른 덱</button>';
    }
    function shown() {
      draw([], end);
      say.textContent = `당신이 멈춘 카드는 ${cardName(deck[end])}입니다. 출발 숫자를 누르면 지나온 길을 보여 드립니다.`;
      ctl.innerHTML = `<div class="nums" role="group" aria-label="출발 숫자">${Array.from({ length: 10 }, (_, i) => `<button class="num" data-from="${i + 1}">${i + 1}</button>`).join('')}</div>
        <button class="btn gold-btn" data-new>한 번 더</button><button class="btn" data-go="t-kruskal">비법 보기</button>`;
    }
    ctl.addEventListener('click', (e) => {
      if (e.target.closest('[data-show]')) shown();
      else if (e.target.closest('[data-new]')) start();
      else if (e.target.closest('[data-from]')) {
        const from = Number(e.target.closest('[data-from]').dataset.from);
        draw(L.kruskalPath(deck, from), end);
        say.textContent = `${from}번째 카드에서 출발해도 ${cardName(deck[end])}에 도착합니다. 이 덱은 1~10 어디서 출발해도 합쳐지도록 앱이 골랐습니다.`;
      }
    });
    start();
  }

  // ── 체험: 생각한 달 맞히기 ─────────────
  function viewLabMonth() {
    main.innerHTML = `
      <div class="detail-head"><button class="icon-btn" data-back aria-label="뒤로">${icon('back')}</button><div class="detail-title"><h1>생각한 달 맞히기</h1><span>체험 · 화투</span></div></div>
      <p id="say" class="say lab-say" aria-live="polite"></p>
      <div id="cards" class="month-ask"></div>
      <div id="ctl" class="lab-ctl"></div>`;
    const say = main.querySelector('#say');
    const cards = main.querySelector('#cards');
    const ctl = main.querySelector('#ctl');
    let answers;

    function start() {
      answers = [];
      say.textContent = '1월부터 12월 중 한 달을 마음속으로 정하세요.';
      cards.innerHTML = L.MONTHS.map((m) => miniCard(`H${m}P`)).join('');
      ctl.innerHTML = '<button class="btn gold-btn wide" data-begin>정했습니다</button>';
    }
    function ask() {
      const bit = L.BINARY_BITS[answers.length];
      say.textContent = `이 묶음에 그 달이 있나요? (${answers.length + 1}/4번째 질문)`;
      cards.innerHTML = L.monthsWithBit(bit).map((m) => miniCard(`H${m}P`)).join('');
      ctl.innerHTML = '<button class="btn" data-ans="1">있어요</button><button class="btn" data-ans="0">없어요</button>';
    }
    function finish() {
      const m = L.sumAnswers(answers);
      if (m < 1 || m > 12) {
        say.textContent = '답이 달력 범위를 벗어났습니다. 답하신 내용 중 잘못 본 묶음이 있습니다. 다시 해 볼까요?';
        cards.innerHTML = '';
      } else {
        say.textContent = `당신이 생각한 달은 ${m}월, ${cardName(`H${m}P`).split(' ')[1]}입니다.`;
        cards.innerHTML = L.HWATU_KINDS[m].split('').map((k) => miniCard(`H${m}${k}`, 'lead')).join('');
      }
      ctl.innerHTML = '<button class="btn gold-btn" data-restart>한 번 더</button><button class="btn" data-go="t-hw-think-month">비법 보기</button>';
    }
    ctl.addEventListener('click', (e) => {
      if (e.target.closest('[data-restart]')) return start();
      if (e.target.closest('[data-begin]')) return ask();
      const b = e.target.closest('[data-ans]');
      if (!b) return;
      answers.push(b.dataset.ans === '1');
      if (answers.length < 4) ask();
      else finish();
    });
    start();
  }

  // ── 3D 보기: 손기술 ───────────────────
  // three.js 묶음(js/proto3d.js)은 이 화면을 열 때만 불러온다. key는 마술의 proto3d 값이다.
  function viewProto3D(key) {
    const t = TRICKS.find((x) => x.proto3d === key);
    if (!t) {
      route = 'home';
      return viewHome();
    }
    main.innerHTML = `
      <div class="detail-head"><button class="icon-btn" data-back aria-label="뒤로">${icon('back')}</button><div class="detail-title"><h1>${esc(t.title)}</h1><span>3D · ${esc(t.en)}</span></div></div>
      <div class="gl-wrap">
        <div id="gl" class="gl"></div>
        <p id="gl-msg" class="gl-msg">3D 화면을 준비하고 있습니다</p>
      </div>
      <div class="now">
        <p id="say" class="caption" aria-live="polite"></p>
        <div class="player-ctl">
          <button class="round" id="again" aria-label="처음부터">${icon('again')}</button>
          <button class="round main" id="toggle" aria-label="일시정지">${icon('pause')}</button>
          <button class="round" id="speed" aria-pressed="${!!store.slow}" aria-label="느리게 보기">${icon('slow')}</button>
        </div>
      </div>
      <div id="views" class="seg" role="group" aria-label="보는 각도"></div>
      <p class="hint">화면을 손가락으로 끌면 원하는 각도로 돌려 볼 수 있습니다. 손 모양은 넣지 않았습니다.</p>`;
    const say = main.querySelector('#say');
    const msg = main.querySelector('#gl-msg');
    const toggle = main.querySelector('#toggle');
    const viewsEl = main.querySelector('#views');
    let alive = true;
    let scene = null;
    cleanup = () => {
      alive = false;
      if (scene) scene.destroy();
    };
    const markView = (name) => viewsEl.querySelectorAll('[data-view]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.view === name));

    import(new URL('js/proto3d.js', document.baseURI).href)
      .then((mod) => {
        viewsEl.innerHTML = mod.viewsOf(key).map(([name, label]) => `<button data-view="${name}" aria-pressed="false">${label}</button>`).join('');
        return mod.mount(main.querySelector('#gl'), key, { onSay: (text) => { say.textContent = text; }, onView: markView, slow: !!store.slow });
      })
      .then((s) => {
        if (!alive) return s.destroy();
        scene = s;
        main.querySelector('#gl').scene = s;
        msg.hidden = true;
      })
      .catch(() => {
        if (alive) msg.textContent = '이 기기에서는 3D 화면을 열 수 없습니다. 이전 화면의 평면 애니메이션으로 보세요.';
      });

    main.querySelector('#speed').addEventListener('click', (e) => {
      store.slow = !store.slow;
      save();
      e.currentTarget.setAttribute('aria-pressed', store.slow);
      if (scene) scene.setSlow(store.slow);
    });
    toggle.addEventListener('click', () => {
      if (!scene) return;
      const on = scene.toggle();
      toggle.innerHTML = icon(on ? 'pause' : 'play');
      toggle.setAttribute('aria-label', on ? '일시정지' : '재생');
    });
    main.querySelector('#again').addEventListener('click', () => {
      if (!scene) return;
      scene.restart();
      toggle.innerHTML = icon('pause');
      toggle.setAttribute('aria-label', '일시정지');
    });
    viewsEl.addEventListener('click', (e) => {
      const b = e.target.closest('[data-view]');
      if (b && scene) scene.setView(b.dataset.view);
    });
  }

  // ── 내 연습 ───────────────────────────
  let installPrompt = null;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    installPrompt = e;
    const b = document.getElementById('install');
    if (b) b.hidden = false;
  });

  function viewMe() {
    const favs = TRICKS.filter((t) => store.fav.includes(t.id));
    const going = recent().filter((t) => progressOf(t) > 0 && progressOf(t) < 100 && !store.fav.includes(t.id));
    const done = TRICKS.filter((t) => progressOf(t) === 100);
    const begun = TRICKS.filter((t) => progressOf(t) > 0);
    const avg = begun.length ? Math.round(begun.reduce((s, t) => s + progressOf(t), 0) / begun.length) : 0;
    const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone || globalThis.CARD_PREVIEW || globalThis.Capacitor;
    const block = (title, list, emptyText) => `<section class="me-block"><h2>${title}<i>${list.length}</i></h2>${list.length ? `<ul class="rows">${list.map(trickRow).join('')}</ul>` : `<p class="empty">${emptyText}</p>`}</section>`;
    main.innerHTML = `
      <header class="page-head"><span class="eyebrow">${icon('star')}내 연습</span><h1>나의 마술 기록</h1></header>
      <section class="me-hero">
        <div class="me-ring">${ring(avg, '시작한 마술의 평균 진도')}<span>시작한 ${begun.length}가지<br>평균 진도</span></div>
        <div class="stats col">
          <div><b>${streak()}</b><span>${icon('flame')}연속 일수</span></div>
          <div><b>${TRICKS.filter((t) => seenOf(t) >= t.steps.length).length}</b><span>${icon('book')}비법 익힘</span></div>
          <div><b>${mastered()}</b><span>${icon('star')}공연 완료</span></div>
        </div>
      </section>
      ${block('연습 중', going, '마술을 열어 비법을 보면 여기에 모입니다.')}
      ${block('저장한 마술', favs, '마술 화면 위쪽의 하트를 누르면 여기에 모입니다.')}
      ${done.length ? block('끝까지 익힌 마술', done, '') : ''}
      ${standalone ? '' : `<section class="why install">
        <h3>휴대폰에 앱으로 설치하기</h3>
        <button class="btn gold-btn wide" id="install" ${installPrompt ? '' : 'hidden'}>이 기기에 설치</button>
        <p><b>아이폰</b> Safari로 열고 공유 버튼을 누른 뒤 "홈 화면에 추가"를 선택합니다.</p>
        <p><b>안드로이드</b> Chrome으로 열고 메뉴(⋮)에서 "앱 설치" 또는 "홈 화면에 추가"를 선택합니다.</p>
        <p>설치한 뒤에는 인터넷 없이도 열립니다.</p>
      </section>`}
      <section class="why"><h3>이 기기에만 저장됩니다</h3><p>저장한 마술과 연습 기록은 이 휴대폰 안에만 있습니다. 앱을 지우거나 브라우저 데이터를 지우면 함께 사라집니다.</p></section>`;
    const inst = main.querySelector('#install');
    if (inst) inst.addEventListener('click', async () => {
      if (!installPrompt) return;
      installPrompt.prompt();
      await installPrompt.userChoice;
      installPrompt = null;
      inst.hidden = true;
    });
  }

  // ── 이동 ──────────────────────────────
  const scrollMemo = {};
  function render() {
    cleanup();
    cleanup = () => {};
    main.onclick = null;
    const r = route;
    if (r === 'lab') viewLab();
    else if (r === 'lab21') viewLab21();
    else if (r === 'labkruskal') viewLabKruskal();
    else if (r === 'labmonth') viewLabMonth();
    else if (r.startsWith('p3d-')) viewProto3D(r.slice(4));
    else if (r === 'me') viewMe();
    else if (r.startsWith('t-') && TRICKS.find((t) => t.id === r.slice(2))) viewTrick(TRICKS.find((t) => t.id === r.slice(2)));
    else { route = 'home'; viewHome(); }
    const tab = route === 'me' ? 'me' : route.startsWith('lab') ? 'lab' : 'home';
    nav.querySelectorAll('[data-go]').forEach((b) => {
      if (b.dataset.go === tab) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
  }

  function go(next) {
    if (next === route) return;
    scrollMemo[route] = window.scrollY;
    route = next;
    try { history.pushState({ route }, '', '#' + route); } catch (e) { /* 주소를 못 바꾸는 환경에서도 화면은 이동한다 */ }
    render();
    window.scrollTo(0, 0);
  }

  app.addEventListener('click', (e) => {
    const g = e.target.closest('[data-go]');
    if (g) return go(g.dataset.go);
    if (e.target.closest('[data-back]')) {
      if (history.state && history.state.route) history.back();
      else go('home');
    }
  });

  window.addEventListener('popstate', (e) => {
    scrollMemo[route] = window.scrollY;
    route = (e.state && e.state.route) || (location.hash || '#home').slice(1);
    render();
    window.scrollTo(0, scrollMemo[route] || 0);
  });

  route = (location.hash || '#home').slice(1) || 'home';
  render();

  if (!globalThis.Capacitor && 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    try {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    } catch (e) { /* 서비스 워커가 막힌 환경에서는 온라인으로만 동작한다 */ }
  }
})();
