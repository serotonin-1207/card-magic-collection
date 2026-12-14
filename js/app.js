// 화면 구성과 이동. 저장은 이 기기의 localStorage에만 한다.
(function () {
  const CardUI = globalThis.CardUI;
  const { Stage, Player, miniCard, cardName, pipSvg } = CardUI;
  const L = globalThis.Logic;
  const TRICKS = globalThis.TRICKS;
  const byId = new Map(TRICKS.map((t) => [t.id, t]));
  const CATS = globalThis.CATEGORIES;
  L.fixJosaDeep(TRICKS);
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
  const levelText = ['', '쉬움', '보통', '어려움'];
  const levelPips = (n) => `<span class="pips" role="img" aria-label="난도 ${levelText[n]}">${[1, 2, 3].map((i) => pipSvg('S', i <= n ? 'on' : 'off')).join('')}</span>`;
  const timeText = (m) => m % 60 === 0 ? `연습 ${m / 60}시간` : `연습 ${m}분`;

  // ── 현재 화면 정리 ────────────────────
  let cleanup = () => {};
  let route = 'home';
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

  // 아이콘은 별도 네트워크 요청 없이 표시한다.
  const paths = {
    list: 'M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13',
    picks: 'M12 2l3 6.5 7 .9-5.2 4.9 1.4 7-6.2-3.6-6.2 3.6 1.4-7L2 9.4l7-.9Z',
    pause: 'M8 5v14M16 5v14',
    replay: 'M3 11a9 9 0 1 1 2 7M3 4v7h7',
    slow: 'M2 16a10 10 0 0 1 20 0M5 18h14M12 15l-5-6',
    home: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
    lab: 'M3 18 15 6l3 3L6 21zM12 9l3 3M6 3v5M3.5 5.5h5M19 14v6M16 17h6M19 2v3M17.5 3.5h3',
    me: 'M12 20.5 4 13C-2 6.5 6 0 12 6.5 18 0 26 6.5 20 13z',
    shuffle: 'M3 6h2c6 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2c2 0 3-1 4.5-3M14 9c1-1.5 2.5-3 4-3h3m-3-3 3 3-3 3',
    search: 'M17 10.5a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM15 16l6 6',
    filters: 'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm6 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
    play: 'M6.5 4.8Q6.5 3 8 4l12 7q1.5 1 0 2L8 20q-1.5 1-1.5-.8z',
    next: 'm9 5 7 7-7 7', prev: 'm15 5-7 7 7 7', down: 'm6 9 6 6 6-6',
    clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l3 2',
    star: 'M9 3Q9 12 1 13q8 1 8 9 1-8 8-9-7-1-8-10ZM19 1q0 5-4 5 4 0 4 5 0-5 4-5-4 0-4-5Z',
    coin: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z',
    hwatu: 'M12 7C7 0 1 7 7 11c-8 2-4 11 3 6-1 7 10 5 6-2 8 1 7-9 0-6 3-7-5-9-4-2ZM14 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
    object: 'M3 5h15v6a7 7 0 0 1-7 7h-1a7 7 0 0 1-7-7zM18 7h2a3 3 0 0 1 0 6h-2M4 21h14',
    book: 'M12 6q-5-3-10-1v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  };
  const icon = (name) => `<svg class="ic ic-${name}" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
  nav.querySelectorAll('button').forEach((b) => b.insertAdjacentHTML('afterbegin', icon(b.dataset.go)));
  const random = app.querySelector('[data-random]');
  random.insertAdjacentHTML('afterbegin', icon('shuffle'));
  random.onclick = () => {
    const pool = TRICKS.filter((t) => `t-${t.id}` !== route);
    go(`t-${pool[Math.floor(Math.random() * pool.length)].id}`);
  };

  // 사진 시트의 왼쪽 위부터 가로로 읽은 순서가 추천 목록 순서다.
  const featuredIds = ['four-aces', 'french-drop', 'hw-think-month', 'cups-ball',
    'key-card', 'num-1089', 'coin-parity', 'dice-sum', 'twenty-one', 'clock',
    'rope-restore', 'hw-godori', 'cloth-color-change', 'one-ahead', 'coin-multiply', 'ambitious'];
  function cover(t) {
    const selected = featuredIds.indexOf(t.id);
    if (selected !== -1) return selected;
    const title = t.title;
    const index = TRICKS.indexOf(t);
    switch (deckOf(t)) {
      case 'trump':
        if (/열쇠/.test(title)) return 4;
        if (/시계/.test(title)) return 9;
        if (/에이스/.test(title)) return 0;
        return index % 2 ? 15 : 8;
      case 'hwatu': return index % 2 || t.lab ? 2 : 11;
      case 'coin': return /나누|늘어|덮은|여러|모으/.test(title) ? 6 : [1, 14, 6][index % 3];
      case 'mind': return /주사위/.test(title) ? 7 : /달력|날짜|시계|생일/.test(title) ? 9 : index % 2 ? 5 : 13;
      case 'object':
        if (/매듭|끈|줄|실 /.test(title)) return 10;
        if (/종이|쪽지|지폐|연필/.test(title)) return 13;
        return /컵|잔|공/.test(title) ? 3 : 12;
    }
  }
  function photo(t) {
    const i = cover(t);
    return `<span class="photo" aria-hidden="true" style="background-position:${i % 4 * 100 / 3}% ${Math.floor(i / 4) * 100 / 3}%"></span>`;
  }

  const featured = featuredIds.map((id) => byId.get(id)).filter(Boolean);
  const catalogue = [...featured, ...TRICKS.filter((t) => !featured.includes(t))];
  const kinds = { all: icon('home'), trump: pipSvg('S'), hwatu: icon('hwatu'), coin: icon('coin'), mind: icon('star'), object: icon('object') };
  const batch = 24;
  const defaults = { query: '', deck: 'all', cat: '전체', level: 0, order: '추천순', limit: batch };
  const ui = { ...defaults, slide: 0 };

  const tile = (t) => `<li class="tile">
    <button class="open" data-go="t-${t.id}">
      <span class="cover">${photo(t)}<span class="tag">${DECK_LABEL[deckOf(t)]}</span></span>
      <span class="summary">
        <strong>${esc(t.title)}</strong>
        <span class="hook">${esc(t.hook)}</span>
        <span class="meta">${levelPips(t.level)}${levelText[t.level]}<i></i>${icon('clock')}${timeText(t.mins)}<span class="types">${esc(t.cats.join(' · '))}</span></span>
        ${progressOf(t) ? `<span class="tile-progress"><progress aria-label="진도" max="100" value="${progressOf(t)}"></progress>${progressOf(t)}%</span>` : ''}
      </span>
    </button>
    <button class="save" data-save="${t.id}" aria-label="${esc(t.title)} 저장" aria-pressed="${store.fav.includes(t.id)}">${icon('me')}</button>
  </li>`;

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
  const recent = () => (store.recent || []).map((id) => byId.get(id)).filter(Boolean);

  // 날마다 바뀌는 추천 줄: 같은 날에는 같은 순서
  const daily = (list, n, salt) => {
    const d = new Date();
    return L.shuffle(list, L.seeded(d.getFullYear() * 400 + d.getMonth() * 32 + d.getDate() + salt)).slice(0, n);
  };

  // 최고 도달 단계(seen)와 마지막으로 본 단계(lessons)를 별도로 유지한다.
  const stepOf = (t) => store.lessons.find((item) => item.id === t.id)?.step ?? Math.max(0, seenOf(t) - 1);
  store.seen ||= {};
  store.lessons = (store.lessons || []).filter(({id, step}) => Number.isInteger(step) && byId.get(id)?.steps[step]);
  for (const {id, step} of store.lessons) store.seen[id] = Math.max(store.seen[id] || 0, step + 1);

  const lastLesson = () => {
    const ids = [...store.lessons.map(({id}) => id), ...(store.recent || []), ...Object.keys(store.seen)];
    const t = ids.map((id) => byId.get(id)).find((item) => item && seenOf(item) && progressOf(item) < 100);
    return t && {id: t.id, step: stepOf(t)};
  };
  const ring = (p, label) => `<span class="ring" role="img" aria-label="${label} ${p}%" style="--value:${p}%"><b>${p}%</b></span>`;

  function collection(title, list, empty = '', shorten = false) {
    if (!list.length && !empty) return '';
    return `<section class="collection">
      <div class="collection-head"><h2>${title}</h2><span>${list.length}</span>
        ${shorten && list.length > 4 ? '<button data-expand aria-expanded="false">모두 보기</button>' : ''}
      </div>
      ${list.length ? `<ul class="grid${shorten ? ' short' : ''}">${list.map(tile).join('')}</ul>` : `<p class="hint">${empty}</p>`}
    </section>`;
  }

  function viewPicks() {
    const t = todayTrick();
    const themes = [
      ['10분 안에 배우는 첫 마술', (item) => item.level === 1 && item.mins <= 10, 1],
      ['숫자로 푸는 마술', (item) => item.cats.includes('수학 원리'), 2],
      ['심리와 착시', (item) => item.cats.some((c) => c === '심리' || c === '착시'), 4],
      ['손기술 도전', (item) => item.level >= 2 && item.cats.includes('손기술'), 3],
    ];
    main.innerHTML = `
      <section class="daily">
        <div id="hero" class="stage"></div>
        <div class="daily-copy">
          <span class="eyebrow">${icon('star')}오늘의 마술</span>
          <h1>${esc(t.title)}</h1>
          <p id="hero-say" class="say"></p>
          <div class="actions">
            <button class="btn gold-btn" data-go="t-${t.id}">${icon('play')}공연 보기</button>
            <button class="btn" data-go="learn-${t.id}">${icon('book')}비법 배우기</button>
          </div>
          <button id="pause-daily" class="ghost"></button>
        </div>
      </section>
      ${collection('최근 본 마술', recent(), '', true)}
      ${themes.map(([title, match, salt]) => collection(title, daily(TRICKS.filter(match), 10, salt), '', true)).join('')}`;

    const stage = makeStage(main.querySelector('#hero'));
    if (!store.flat) stage.performance(t,true,()=>{});
    const say = main.querySelector('#hero-say');
    const pause = main.querySelector('#pause-daily');
    const player = new Player(stage, (f, i, n, playing) => {
      say.textContent = f.say;
      pause.textContent = playing ? '미리보기 일시정지' : '미리보기 재생';
      pause.hidden = n < 2;
    });
    player.load(t.show, { loop: true, autoplay: !matchMedia('(prefers-reduced-motion: reduce)').matches });
    pause.onclick = () => player.toggle();
    cleanup = () => { player.stop(); stage.destroy(); };
  }

  function resumeLink({id, step}) {
    const t = byId.get(id);
    return `<button class="resume" data-go="learn-${id}">
      ${icon('book')}<span>이어서 배우기</span><strong>${esc(t.title)}</strong>
      <small>${step + 1} / ${t.steps.length}단계</small>${icon('next')}
    </button>`;
  }

  function viewHome() {
    const latest = lastLesson();
    const slides = [
      { t: byId.get('twenty-one'), label: '추천 마술', intro: '마음속으로 카드 한 장을 골라 보세요.<br>세 번의 질문으로 당신의 카드를 찾아냅니다.' },
      { t: TRICKS.find((t) => t.lab === 'labmonth'), label: '추천 체험', intro: '1월부터 12월 중 한 달을 떠올려 보세요.<br>화투 네 묶음으로 당신의 마음을 읽어 볼게요.' },
      { t: todayTrick(), label: '오늘의 마술' },
    ];
    main.innerHTML = `
      <section class="spotlight" aria-label="추천 마술">
        <div id="feature" aria-live="polite"></div>
        <div class="switch">
          <button data-dir="-1" aria-label="이전 추천 마술">${icon('prev')}</button>
          <span id="number"></span>
          <button data-dir="1" aria-label="다음 추천 마술">${icon('next')}</button>
        </div>
      </section>
      ${latest ? resumeLink(latest) : ''}
      <section class="catalog" aria-labelledby="library">
        <div class="browse-head">
        <div class="tools">
          <h2 id="library">마술 둘러보기 <span id="hits" aria-live="polite"></span></h2>
          <div class="lookup">
            <label class="search">${icon('search')}<span class="sr">마술 검색</span>
              <input id="q" type="search" placeholder="이름, 도구, 기술 검색" value="${esc(ui.query)}" autocomplete="off">
            </label>
            <button id="filter" aria-expanded="false" aria-controls="extra">${icon('filters')}필터<span></span></button>
          </div>
        </div>
        <div class="options">
          <div class="kinds" role="group" aria-label="도구 종류">
            ${DECKS.map((d) => `<button data-deck="${d.key}" title="${TRICKS.filter(d.match).length}가지">${kinds[d.key]}${d.label}</button>`).join('')}
          </div>
          <div class="layout">
            <label class="sort"><span class="sr">정렬</span>
              <select id="order">${['추천순','쉬운순','연습 시간순','이름순'].map((s) => `<option ${ui.order === s ? 'selected' : ''}>${s}</option>`).join('')}</select>${icon('down')}
            </label>
            <button id="layout" aria-label="설명과 함께 목록 보기" title="설명과 함께 목록 보기" aria-pressed="${!!store.compact}">${icon('list')}</button>
          </div>
        </div>
        </div>
        <div id="extra" hidden>
          <div role="group" aria-label="난이도"><b>난이도</b>${['전체',...levelText.slice(1)].map((s,i) => `<button data-level="${i}">${s}</button>`).join('')}</div>
          <div role="group" aria-label="분류"><b>분류</b>${['전체', ...CATS].map((c) => `<button data-cat="${c}">${c}</button>`).join('')}</div>
          <button data-reset>검색 조건 초기화</button>
        </div>
        <ul id="list" class="grid${store.compact ? ' compact' : ''}"></ul>
        <button id="more" class="btn">더 보기 ${icon('down')}</button>
      </section>`;

    const el = (sel) => main.querySelector(sel);
    function feature() {
      const {t, label, intro} = slides[ui.slide];
      el('#feature').innerHTML = `
        <div class="art">${ui.slide ? photo(t) : ''}</div>
        <div class="feature-copy">
          <span class="eyebrow">${icon('star')}${label}</span>
          <h1 class="${t.title.length > 10 ? 'long' : ''}">${esc(t.title)}</h1>
          <p>${intro || esc(t.hook)}</p>
          <div class="actions">
            <button class="btn gold-btn" data-go="${t.lab || 't-' + t.id}">${icon('play')}${t.lab ? '직접 체험' : '공연 보기'}</button>
            <button class="btn" data-go="${(t.lab ? 't-' : 'learn-') + t.id}">${t.lab ? icon('lab') + '공연 보기' : icon('book') + '비법 배우기'}</button>
          </div>
        </div>`;
      el('#number').innerHTML = `<b>0${ui.slide + 1}</b> / 0${slides.length}`;
    }
    feature();

    const list = el('#list');
    const revealResults = () => {
      const catalog = el('.catalog');
      if (catalog.getBoundingClientRect().top < 0) catalog.scrollIntoView({ block: 'start' });
    };
    const sorters = {
      '연습 시간순': (a,b) => a.mins - b.mins,
      '쉬운순': (a,b) => a.level - b.level || a.mins - b.mins,
      '이름순': (a,b) => a.title.localeCompare(b.title,'ko'),
    };
    let hits;
    function paint() {
      const q = ui.query.toLowerCase().replace(/\s/g, '');
      const match = DECKS.find((d) => d.key === ui.deck).match;
      hits = catalogue.filter((t) => match(t) && (!ui.level || t.level === ui.level)
        && (ui.cat === '전체' || t.cats.includes(ui.cat))
        && (!q || [t.title, t.en, t.need, t.hook, t.effect, t.principle, ...t.cats, DECK_LABEL[deckOf(t)]].some((s) => String(s).toLowerCase().replace(/\s/g, '').includes(q))));
      if (sorters[ui.order]) hits.sort(sorters[ui.order]);
      el('#hits').textContent = hits.length;
      for (const key of ['deck','cat','level']) {
        main.querySelectorAll(`[data-${key}]`).forEach((c) => c.setAttribute('aria-pressed', c.dataset[key] === String(ui[key])));
      }
      const active = Number(!!ui.level) + Number(ui.cat !== '전체');
      el('#filter span').textContent = active || '';
      list.innerHTML = hits.length ? hits.slice(0, ui.limit).map(tile).join('')
        : '<li class="empty">조건에 맞는 마술이 없어요. <button data-reset>검색 조건 초기화</button></li>';
      el('#more').hidden = hits.length <= ui.limit;
    }
    el('#q').oninput = (e) => { ui.query = e.target.value; ui.limit = batch; paint(); revealResults(); };
    el('#order').onchange = (e) => { ui.order = e.target.value; ui.limit = batch; paint(); revealResults(); };
    main.onclick = (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      const d = b.dataset;
      if (d.dir) {
        ui.slide = (ui.slide + Number(d.dir) + slides.length) % slides.length;
        feature();
      } else if (b.id === 'layout') {
        store.compact = list.classList.toggle('compact');
        save();
        b.setAttribute('aria-pressed', store.compact);
      } else if (b.id === 'filter') {
        const panel = el('#extra');
        panel.hidden = !panel.hidden;
        b.setAttribute('aria-expanded', !panel.hidden);
        revealResults();
      } else if (b.id === 'more') {
        const start = ui.limit;
        ui.limit += batch;
        list.insertAdjacentHTML('beforeend', hits.slice(start, ui.limit).map(tile).join(''));
        b.hidden = hits.length <= ui.limit;
        list.children[start].querySelector('button').focus({preventScroll:true});
      } else if (d.deck || d.cat || d.level || b.hasAttribute('data-reset')) {
        if (d.deck) ui.deck = d.deck;
        else if (d.cat) ui.cat = d.cat;
        else if (d.level) ui.level = Number(d.level);
        else {
          Object.assign(ui,defaults);
          el('#q').value = '';
          el('#order').value = ui.order;
          el('#q').focus();
        }
        ui.limit = batch;
        paint();
        revealResults();
      }
    };
    paint();
  }

  function toggleFavorite(id) {
    const on = !store.fav.includes(id);
    store.fav = on ? [...store.fav, id] : store.fav.filter((x) => x !== id);
    save();
    return on;
  }

  // ── 마술 상세 ─────────────────────────
  function setPlayback(button, playing) {
    button.innerHTML = playing ? icon('pause') + '일시정지' : icon('play') + '재생';
  }

  function viewTrick(t, tab = 'show') {
    let step = stepOf(t);
    store.recent = [t.id, ...(store.recent || []).filter((id) => id !== t.id)].slice(0, 12);
    touchDay();
    save();

    main.innerHTML = `
      <div class="detail-head">
        <button class="back" data-back aria-label="뒤로">‹</button>
        <div class="detail-title"><h1>${esc(t.title)}</h1><span>${esc(t.en)}</span></div>
        <span id="prog" class="gold"></span>
        <button class="fav-btn" id="fav" aria-pressed="${store.fav.includes(t.id)}" aria-label="저장">${pipSvg('H')}</button>
      </div>
      <div class="pin">
        <div class="theatre-bar">
          <div role="group" class="dimension" aria-label="무대 선택">
            <button data-mode="live" aria-pressed="false">3D</button>
            <button data-mode="flat" aria-pressed="false">2D</button>
          </div>
          <span id="live-status" role="status"></span>
          <button class="orbit-link" data-go="p3d-${t.proto3d}"><svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m12 2 7 4v8l-7 4-7-4V6zM5 6l7 4 7-4m-7 4v8M3 12c-6 8 9 11 17 6m-4-1 4 1-1 4"/></svg>3D 해설</button>
        </div>
        <div id="st" class="stage"></div>
        <button id="read-note" class="ghost" hidden>메모 크게 보기</button>
        <dialog id="note-dialog" aria-label="이 장면의 메모"><div></div><form method="dialog"><button class="btn gold-btn wide">닫기</button></form></dialog>
        <div class="cap"><p id="say" class="say" aria-live="polite"></p>
          <input id="seek" type="range" min="1" value="1" aria-label="장면 이동">
          <div class="cap-ctl">
            <span id="count" class="count"></span>
            <button class="ghost" id="speed" aria-pressed="false">${icon('slow')}느리게</button>
            <button class="ghost" id="toggle">${icon('pause')}일시정지</button>
            <button class="ghost" id="again" aria-label="다시 보기">${icon('replay')}다시</button>
          </div>
        </div>
      </div>
      <div class="tabs" role="tablist">
        <button role="tab" data-tab="show">공연 보기</button>
        <button role="tab" data-tab="learn">비법 배우기</button>
        <button role="tab" data-tab="practice">연습</button>
      </div>
      <div id="pane" class="pane"></div>`;

    const stage = makeStage(main.querySelector('#st'));
    const mode = (state) => {
      const live = state === 'on' || state === 'pending';
      main.querySelector('[data-mode="live"]').setAttribute('aria-pressed',live);
      main.querySelector('[data-mode="flat"]').setAttribute('aria-pressed',!live);
      main.querySelector('#live-status').textContent = state==='fallback' ? '3D 미지원' : state==='pending' ? '준비 중' : '';
    };
    stage.performance(t, !store.flat, mode);
    main.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{
      if (b.getAttribute('aria-pressed')==='true') return;
      store.flat = b.dataset.mode === 'flat';
      save();
      stage.performance(t, !store.flat, mode);
    });
    if (t.id === 'twenty-one') stage.el.classList.add('table21');
    const sayEl = main.querySelector('#say');
    const countEl = main.querySelector('#count');
    const toggleEl = main.querySelector('#toggle');
    const pane = main.querySelector('#pane');
    const seek = main.querySelector('#seek');
    const readNote = main.querySelector('#read-note');
    const dialog = main.querySelector('#note-dialog');
    const player = new Player(stage, (f, i, n, playing) => {
      readNote.hidden = tab!=='learn' || !f.cards.some(c=>c.p==='note' && String(c.txt||'').length>6);
      sayEl.textContent = f.say;
      countEl.textContent = n > 1 ? `장면 ${i + 1}/${n}` : '';
      setPlayback(toggleEl, playing);
      toggleEl.hidden = seek.hidden = n < 2;
      seek.max = n;
      seek.value = i + 1;
      seek.style.setProperty('--played', (100 * i / Math.max(n - 1, 1)) + '%');
    });
    cleanup = () => { player.stop(); stage.destroy(); };
    readNote.onclick = () => {
      player.pause();
      const notes = stage.frame.cards.filter(c=>c.p==='note' && c.txt);
      dialog.querySelector('div').innerHTML = notes.map(c=>'<p>'+esc(c.txt)+'</p>').join('');
      dialog.showModal();
    };
    const speedEl = main.querySelector('#speed');
    player.setSlow(!!store.slow);
    speedEl.setAttribute('aria-pressed', !!store.slow);
    speedEl.addEventListener('click', () => {
      store.slow = !store.slow;
      save();
      player.setSlow(store.slow);
      speedEl.setAttribute('aria-pressed', store.slow);
    });

    const similar = daily(TRICKS.filter((x) => x.id !== t.id && deckOf(x) === deckOf(t)
      && x.cats.some((c) => t.cats.includes(c))), 8, t.title.length);
    const paneShow = () => `
      <p class="lead-text">${esc(t.effect)}</p>
      <dl class="facts">
        <div><dt>난도</dt><dd>${levelPips(t.level)} ${levelText[t.level]}</dd></div>
        <div><dt>연습 시간</dt><dd>${timeText(t.mins).replace('연습 ', '')}</dd></div>
        <div><dt>준비물</dt><dd>${esc(t.need)}</dd></div>
        ${t.origin ? `<div><dt>유래</dt><dd>${esc(t.origin)}</dd></div>` : ''}
      </dl>
      ${t.lab ? `<button class="btn wide" data-go="${t.lab}">앱과 직접 해 보기</button>` : ''}
      <button class="btn gold-btn wide" data-tab="learn">${step ? `${step + 1}단계부터 이어 배우기` : '비법 보기'}</button>
      ${collection('비슷한 마술', similar, '', true)}`;

    const paneLearn = () => {
      const s = t.steps[step];
      return `
      <div class="step-count"><progress max="${t.steps.length}" value="${step + 1}" aria-label="현재 단계"></progress>${step + 1} / ${t.steps.length}단계</div>
      <nav class="dots" aria-label="단계">${t.steps.map((_, i) => `<button data-step="${i}" aria-current="${i === step}">${i + 1}</button>`).join('')}</nav>
      <article class="step-card">
        <h2 class="step-title">${esc(s.t)}</h2>
        <p class="body-text">${esc(s.text)}</p>
        ${s.list ? `<ul class="code-table">${s.list.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
        ${s.tip ? `<p class="tip"><b>요령</b>${esc(s.tip)}</p>` : ''}
      </article>
      <div class="step-nav">
        <button class="btn" data-step="${step - 1}" ${step === 0 ? 'disabled' : ''}>이전 단계</button>
        ${step < t.steps.length - 1
          ? `<button class="btn gold-btn" data-step="${step + 1}">다음 단계</button>`
          : '<button class="btn gold-btn" data-tab="practice">연습 시작</button>'}
      </div>
      <div class="legend">${['coin', 'mind', 'object'].includes(deckOf(t))
        ? `<span class="mini lead pm pm-note" aria-hidden="true"><span class="note-in" style="outline:2px dashed var(--brass);outline-offset:2px">?</span></span><span>금색 점선으로 표시한 것은 관객에게 보이지 않거나 관객이 모르는 것입니다. 마술사만 압니다.</span>`
        : `${miniCard('AS', 'xr')}<span>금색 점선 카드는 관객에게 뒷면으로 보입니다. 앞면은 마술사만 압니다.</span>`}</div>
      <section class="why"><h3>왜 되는 걸까요</h3><p>${esc(t.principle)}</p></section>
      <section class="why"><h3>자주 하는 실수</h3><ul>${t.mistakes.map((m) => `<li>${esc(m)}</li>`).join('')}</ul></section>
      <section class="why"><h3>이렇게 말해 보세요</h3><p class="patter">${esc(t.patter)}</p></section>`;
    };

    const panePractice = () => {
      const p = pracOf(t.id);
      return `
      <div class="practice-head">${ring(progressOf(t), '진도')}
        <div><h2 class="step-title">연습 체크</h2><p>비법을 끝까지 보면 진도 60%를 채워요. 나머지 40%는 아래 항목을 체크하며 채워 보세요.</p></div>
      </div>
      <ul class="checks">${PRACTICE.map((x, i) => `<li><label><input type="checkbox" id="pr-${i}" data-pr="${i}" ${p[i] ? 'checked' : ''}><span>${x}</span></label></li>`).join('')}</ul>
      <section class="why"><h3>연습 순서</h3>
        <ol>
          <li>준비물 없이 단계를 소리 내어 말합니다.</li>
          <li>준비물을 갖추고 천천히 해 봅니다. 막히는 단계만 다시 봅니다.</li>
          <li>휴대폰으로 찍어 관객 쪽에서 보이는 모습을 확인합니다.</li>
          <li>멘트를 붙여 처음부터 끝까지 합니다.</li>
        </ol>
      </section>
      <section class="why"><h3>이렇게 말해 보세요</h3><p class="patter">${esc(t.patter)}</p></section>`;
    };

    function paint() {
      main.querySelectorAll('.tabs [data-tab]').forEach((b) => b.setAttribute('aria-selected', b.dataset.tab === tab));
      if (tab === 'show') {
        pane.innerHTML = paneShow();
        player.load(t.show, { autoplay: true });
      } else if (tab === 'learn') {
        store.lessons = [{ id: t.id, step }, ...store.lessons.filter(({id}) => id !== t.id)];
        store.seen[t.id] = Math.max(seenOf(t), step + 1);
        touchDay();
        save();
        pane.innerHTML = paneLearn();
        player.load(t.steps[step].frames, { autoplay: true });
      } else {
        pane.innerHTML = panePractice();
        player.load(t.show, { autoplay: false });
        player.show(t.show.length - 1);
      }
      main.querySelector('#prog').textContent = '진도 ' + progressOf(t) + '%';
    }

    seek.oninput = () => {
      const frame = Number(seek.value) - 1;
      player.stop();
      player.show(frame);
    };
    main.querySelector('#toggle').addEventListener('click', () => player.toggle());
    main.querySelector('#again').addEventListener('click', () => player.restart());
    main.querySelector('#fav').addEventListener('click', (e) => {
      e.currentTarget.setAttribute('aria-pressed', toggleFavorite(t.id));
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
      pane.querySelector('.ring').outerHTML = ring(progressOf(t), '진도');
      main.querySelector('#prog').textContent = '진도 ' + progressOf(t) + '%';
    });
    paint();
  }

  // ── 체험 목록 ─────────────────────────
  function viewLab() {
    const games = [
      ['twenty-one', '마음속으로 한 장을 고르세요. 세 번만 물어보고 찾아낼게요.', 1],
      ['hw-think-month', '한 달을 떠올리고 화투 네 묶음에 그 달이 있는지 알려 주세요.', 1],
      ['kruskal', '비밀 숫자만큼 카드를 건너뛰어 보세요. 어디에 멈출지 맞혀 볼게요.', 3],
    ];
    main.innerHTML = `
      <header class="top"><h1>직접 체험</h1><p>준비물 없이 화면에서 마술을 즐기고, 끝나면 비법도 살펴보세요.</p></header>
      <ul class="grid">${games.map(([id, intro, minutes]) => {
        const t = byId.get(id);
        return `<li class="tile"><button class="open" data-go="${t.lab}">
          <span class="cover">${photo(t)}<span class="tag">${minutes}분</span></span>
          <span class="summary"><strong>${esc(t.title)}</strong><span>${intro}</span></span>
          <span class="enter">${icon('lab')}체험 시작${icon('next')}</span>
        </button></li>`;
      }).join('')}</ul>`;
  }

  // ── 체험: 21장 ────────────────────────
  function viewLab21() {
    main.innerHTML = `
      <div class="detail-head"><button class="back" data-back aria-label="뒤로">‹</button><div class="detail-title"><h1>21장의 예언</h1><span>체험</span></div></div>
      <div id="st" class="stage"></div>
      <p id="say" class="say lab-say" aria-live="polite"></p>
      <div id="ctl" class="lab-ctl"></div>`;
    const stage = makeStage(main.querySelector('#st'), true);
    const say = main.querySelector('#say');
    const ctl = main.querySelector('#ctl');
    cleanup = () => stage.destroy();
    let deck, round;
    const X = [18, 50, 82];
    const columns = ['왼쪽 줄', '가운데 줄', '오른쪽 줄'];
    const zones = document.createElement('div');
    zones.className = 'zones';
    stage.el.append(zones);

    function layout() {
      const cols = L.columns21(deck);
      zones.hidden = false;
      zones.innerHTML = cols.map((col, i) =>
        `<button data-col="${i}" aria-label="${columns[i]}, ${col.map(cardName).join(', ')}"></button>`
      ).join('');
      const cards = cols.flatMap((col, x) => col.map((id, y) => ({ id, x: X[x], y: 16 + y * 11.3, up: 1, s: 1.32, strip: y < 6 })));
      stage.render({ cards, labels: [] });
    }
    function ask() {
      layout();
      say.textContent = round === 0
        ? '이 중 한 장을 마음속으로 고르세요. 그 카드가 어느 줄에 있나요?'
        : `이번에는 어느 줄에 있나요? (${round + 1}/3번째 질문)`;
      ctl.innerHTML = columns.map((n, i) => `<button class="btn" data-col="${i}">${n}</button>`).join('');
    }
    function reveal() {
      zones.hidden = true;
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
        ctl.innerHTML = '<button class="btn gold-btn" data-restart>한 번 더</button><button class="btn" data-go="learn-twenty-one">비법 보기</button>';
      }, 1300);
    }
    function start() {
      deck = L.shuffle(L.fullDeck()).slice(0, 21);
      round = 0;
      ask();
    }
    function choose(e) {
      if (e.target.closest('[data-restart]')) return start();
      const b = e.target.closest('[data-col]');
      if (!b) return;
      deck = L.gather21(deck, Number(b.dataset.col));
      round += 1;
      if (round < 3) ask();
      else reveal();
    }
    zones.addEventListener('click', choose);
    ctl.addEventListener('click', choose);
    start();
  }

  // ── 체험: 쿠르스칼 ────────────────────
  function viewLabKruskal() {
    main.innerHTML = `
      <div class="detail-head"><button class="back" data-back aria-label="뒤로">‹</button><div class="detail-title"><h1>길이 합쳐지는 카운트</h1><span>체험</span></div></div>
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
        <button class="btn gold-btn" data-new>한 번 더</button><button class="btn" data-go="learn-kruskal">비법 보기</button>`;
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
      <div class="detail-head"><button class="back" data-back aria-label="뒤로">‹</button><div class="detail-title"><h1>생각한 달 맞히기</h1><span>체험 · 화투</span></div></div>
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
      ctl.innerHTML = '<button class="btn gold-btn" data-restart>한 번 더</button><button class="btn" data-go="learn-hw-think-month">비법 보기</button>';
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
      <div class="detail-head"><button class="back" data-back aria-label="뒤로">‹</button><div class="detail-title"><h1>${esc(t.title)}</h1><span>3D 해설 · ${esc(t.en)}</span></div></div>
      <div class="study-stage"><div class="gl-wrap">
        <div id="gl" class="gl"></div>
        <p id="gl-msg" class="gl-msg">3D 화면을 준비하고 있습니다</p>
      </div>
      <div class="zoom-controls"><button data-zoom="-1" aria-label="축소">−</button><button data-zoom="0" aria-label="기본 배율">100%</button><button data-zoom="1" aria-label="확대">+</button></div>
      </div><div class="study-controls">
      <p id="say" class="say lab-say" aria-live="polite"></p>
      <input id="seek" type="range" min="0" value="0" aria-label="3D 동작 이동" disabled>
      <div class="cap-ctl">
        <span class="count"></span>
        <button class="ghost" id="speed" aria-pressed="${!!store.slow}">${icon('slow')}느리게</button>
        <button class="ghost" id="toggle">${icon('pause')}일시정지</button>
        <button class="ghost" id="again" aria-label="다시 보기">${icon('replay')}다시</button>
      </div>
      <div id="views" class="decks" role="group" aria-label="보는 각도"></div>
      <div class="study-tip"><b>관찰 포인트</b><span></span></div>
      <p class="hint">무대를 드래그해 시점을 돌리세요. 재생 막대를 옮기면 원하는 동작에서 멈춥니다.</p>
      <button class="btn wide" data-go="learn-${t.id}">단계별 비법 배우기</button></div>`;
    const say = main.querySelector('#say');
    const msg = main.querySelector('#gl-msg');
    const toggle = main.querySelector('#toggle');
    const viewsEl = main.querySelector('#views');
    const controller = new AbortController();
    const seek = main.querySelector('#seek');
    let zoom = 1;
    const onPosition = (i,n,playing) => {
      if (!alive) return;
      seek.max=n;
      seek.value=i;
      seek.style.setProperty('--played', (100*i/n)+'%');
      main.querySelector('.count').textContent='동작 '+i+'/'+n;
      setPlayback(toggle, playing);
    };
    seek.oninput = () => scene?.seek(Number(seek.value));
    main.querySelectorAll('[data-zoom]').forEach(b=>b.onclick=()=>{
      if (!scene) return;
      const sign=Number(b.dataset.zoom);
      zoom=sign ? Math.max(.75,Math.min(2.5,zoom+sign*.25)) : 1;
      scene.setZoom(zoom);
      main.querySelector('[data-zoom="0"]').textContent=Math.round(zoom*100)+'%';
    });
    let alive = true;
    let scene = null;
    cleanup = () => {
      alive = false;
      controller.abort();
      if (scene) scene.destroy();
    };
    const markView = (name) => viewsEl.querySelectorAll('[data-view]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.view === name));

    import(globalThis.CARD_3D_URL || new URL('js/proto3d.js', document.baseURI).href)
      .then((mod) => {
        if (!alive) return null;
        main.querySelector('.study-tip span').textContent=mod.studyTip(key);
        viewsEl.innerHTML = mod.viewsOf(key).map(([name, label]) => `<button data-view="${name}" aria-pressed="false">${label}</button>`).join('');
        return mod.mount(main.querySelector('#gl'), key, { signal:controller.signal, onPosition, onSay: (text) => { say.textContent = text; }, onView: markView, slow: !!store.slow });
      })
      .then((s) => {
        if (!alive) return s?.destroy();
        scene = s;
        seek.disabled=false;
        main.querySelector('#gl').scene = s;
        msg.hidden = true;
      })
      .catch(() => {
        if (alive) {
          msg.textContent='3D를 열 수 없습니다. 아래에서 단계별 비법을 확인하세요.';
          main.querySelectorAll('.zoom-controls,.study-controls > :not([data-go])').forEach(el=>el.hidden=true);
        }
      });

    main.querySelector('#speed').addEventListener('click', (e) => {
      store.slow = !store.slow;
      save();
      e.currentTarget.setAttribute('aria-pressed', store.slow);
      if (scene) scene.setSlow(store.slow);
    });
    toggle.addEventListener('click', () => {
      if (scene) setPlayback(toggle, scene.toggle());
    });
    main.querySelector('#again').addEventListener('click', () => {
      if (!scene) return;
      scene.restart();
      setPlayback(toggle, true);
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
    const begun = TRICKS.filter((t) => progressOf(t) > 0);
    const done = begun.filter((t) => progressOf(t) === 100);
    const going = [...new Set([...recent(), ...begun])].filter((t) => progressOf(t) > 0 && progressOf(t) < 100);
    const avg = begun.length ? Math.round(begun.reduce((sum, t) => sum + progressOf(t), 0) / begun.length) : 0;
    const latest = lastLesson();
    const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone || globalThis.CARD_PREVIEW || globalThis.Capacitor;
    main.innerHTML = `
      <header class="top"><h1>내 연습</h1></header>
      <section class="stats" aria-label="학습 기록">
        <div class="average">${ring(avg, '평균 진도')}<span>시작한 마술 ${begun.length}가지<br>평균 진도</span></div>
        <div><b>${streak()}일</b><span>연속 학습</span></div>
        <div><b>${TRICKS.filter((t) => seenOf(t) >= t.steps.length).length}</b><span>비법 익힘</span></div>
        <div><b>${mastered()}</b><span>공연 완료</span></div>
      </section>
      ${latest ? resumeLink(latest) : ''}
      ${collection('연습 중', going, '비법을 보거나 연습 항목에 체크한 마술이 여기에 모입니다.')}
      ${collection('저장한 마술', favs, '다시 보고 싶은 마술에 하트를 눌러 보세요.')}
      ${collection('끝까지 익힌 마술', done)}
      ${standalone ? '' : `<section class="why install">
        <h3>휴대폰에 앱으로 설치하기</h3>
        <button class="btn gold-btn wide" id="install" ${installPrompt ? '' : 'hidden'}>이 기기에 설치</button>
        <p><b>아이폰</b> Safari로 열고 공유 버튼을 누른 뒤 "홈 화면에 추가"를 선택합니다.</p>
        <p><b>안드로이드</b> Chrome으로 열고 메뉴(⋮)에서 "앱 설치" 또는 "홈 화면에 추가"를 선택합니다.</p>
        <p>설치한 뒤에는 인터넷 없이도 열립니다.</p>
      </section>`}
      <section class="why"><h3>이 기기에만 저장됩니다</h3><p>저장한 마술과 학습 단계, 연습 기록은 이 기기 안에만 있습니다. 앱을 지우거나 브라우저 데이터를 지우면 함께 사라집니다.</p></section>`;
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
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  function render() {
    cleanup();
    cleanup = () => {};
    main.onclick = null;
    const r = route;
    const trick = /^(t|learn)-(.+)$/.exec(r);
    const selected = trick && byId.get(trick[2]);
    main.className = '';
    if (r === 'picks') viewPicks();
    else if (r === 'lab') viewLab();
    else if (r === 'lab21') viewLab21();
    else if (r === 'labkruskal') viewLabKruskal();
    else if (r === 'labmonth') viewLabMonth();
    else if (r.startsWith('p3d-')) viewProto3D(r.slice(4));
    else if (r === 'me') viewMe();
    else if (selected) viewTrick(selected, trick[1] === 'learn' ? 'learn' : 'show');
    else { route = 'home'; viewHome(); }
    main.className = selected ? 'detail' : r.startsWith('p3d-') ? 'study' : route;
    document.title = selected ? selected.title + ' · 마술 모음' : '마술 모음';
    const tab = ['me','picks'].includes(route) ? route : route.startsWith('lab') ? 'lab' : 'home';
    nav.querySelectorAll('[data-go]').forEach((b) => {
      if (b.dataset.go === tab) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
  }

  function go(next) {
    if (next === route) return window.scrollTo(0, 0);
    scrollMemo[route] = window.scrollY;
    route = next;
    try { history.pushState({ route }, '', '#' + route); } catch (e) { /* 주소를 못 바꾸는 환경에서도 화면은 이동한다 */ }
    render();
    window.scrollTo(0, 0);
  }

  app.addEventListener('click', (e) => {
    const expand = e.target.closest('[data-expand]');
    if (expand) {
      const short = expand.closest('.collection').querySelector('.grid').classList.toggle('short');
      expand.textContent = short ? '모두 보기' : '접기';
      expand.setAttribute('aria-expanded', !short);
      return;
    }
    const saveButton = e.target.closest('[data-save]');
    if (saveButton) {
      const id = saveButton.dataset.save;
      const on = toggleFavorite(id);
      if (route === 'me') viewMe();
      else main.querySelectorAll('[data-save]').forEach((btn) => {
        if (btn.dataset.save === id) btn.setAttribute('aria-pressed', on);
      });
      return;
    }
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

  if (!globalThis.CARD_PREVIEW && !globalThis.Capacitor && 'serviceWorker' in navigator && (location.protocol === 'https:' || ['localhost','127.0.0.1'].includes(location.hostname))) {
    try {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    } catch (e) { /* 서비스 워커가 막힌 환경에서는 온라인으로만 동작한다 */ }
  }
})();
