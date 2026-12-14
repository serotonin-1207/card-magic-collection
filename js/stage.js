// 펠트 무대: 프레임을 받아 카드를 애니메이션으로 옮긴다.
(function () {
  const PIPS = {
    H: 'M12 21s-8.5-5.6-8.5-11.4C3.5 6.4 6 4 8.8 4c1.4 0 2.6.7 3.2 2 .6-1.3 1.8-2 3.2-2 2.8 0 5.3 2.4 5.3 5.6C20.5 15.4 12 21 12 21z',
    D: 'M12 2.5 19.5 12 12 21.5 4.5 12z',
    S: 'M12 2.5s8.5 6 8.5 11.5c0 2.6-2 4.5-4.4 4.5-1 0-2-.4-2.9-1.1.2 1.6.9 2.9 2 4.1H8.8c1.1-1.2 1.8-2.5 2-4.1-.9.7-1.9 1.1-2.9 1.1-2.4 0-4.4-1.9-4.4-4.5C3.5 8.5 12 2.5 12 2.5z',
    C: 'M12 3a4.2 4.2 0 0 1 3.6 6.4 4.2 4.2 0 1 1-2.2 6.7c.2 1.9.9 3.2 2 4.4H8.6c1.1-1.2 1.8-2.5 2-4.4a4.2 4.2 0 1 1-2.2-6.7A4.2 4.2 0 0 1 12 3z',
  };
  const SUIT_NAME = { S: '스페이드', H: '하트', D: '다이아', C: '클럽' };

  const pipSvg = (suit, cls = '') => `<svg class="pip ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${PIPS[suit]}"/></svg>`;

  // ── 화투 그림 ── 달마다 꽃과 풀을 도형으로 간단히 그린다 (viewBox 50×80)
  const MONTH_NAME = ['', '송학', '매조', '벚꽃', '흑싸리', '난초', '모란', '홍싸리', '공산', '국화', '단풍', '오동', '비'];
  const KIND_NAME = { G: '광', Y: '열끗', T: '띠', P: '피', Q: '피', R: '쌍피' };
  const ANIMAL = { 2: '꾀꼬리', 4: '두견새', 5: '다리', 6: '나비', 7: '멧돼지', 8: '기러기', 9: '술잔', 10: '사슴', 12: '제비' };

  const dot = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
  const poly = (pts, f) => `<polygon points="${pts}" fill="${f}"/>`;
  const line = (d, s, w = 2) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round"/>`;
  const flower = (x, y, r, f, c) => [0, 72, 144, 216, 288].map((a) => dot(x + Math.cos((a * Math.PI) / 180) * r, y + Math.sin((a * Math.PI) / 180) * r, r * 0.72, f)).join('') + dot(x, y, r * 0.55, c);
  const hang = (x, top, n, f) => Array.from({ length: n }, (_, i) => `<ellipse cx="${x + (i % 2 ? 3 : -3)}" cy="${top + i * 6}" rx="3" ry="4.4" fill="${f}"/>`).join('');

  const MONTH_ART = {
    1: () => poly('25,38 8,62 42,62', '#1f6b3a') + poly('25,50 4,76 46,76', '#16552d') + `<rect x="22" y="62" width="6" height="14" fill="#5a3a22"/>`,
    2: () => line('M6 72 Q18 46 44 26', '#2b2320', 3) + flower(16, 58, 4, '#c8263a', '#f4d35e') + flower(30, 44, 4, '#c8263a', '#f4d35e') + flower(40, 30, 3.4, '#c8263a', '#f4d35e'),
    3: () => flower(14, 62, 5.5, '#f19bb0', '#c8263a') + flower(34, 66, 6, '#f19bb0', '#c8263a') + flower(25, 46, 5, '#f19bb0', '#c8263a') + flower(40, 42, 4, '#f19bb0', '#c8263a'),
    4: () => line('M8 22 Q26 18 42 26', '#2b2320', 2.4) + hang(13, 28, 8, '#2b2320') + hang(27, 26, 9, '#2b2320') + hang(39, 30, 7, '#2b2320'),
    5: () => line('M12 76 Q14 44 8 26', '#1f6b3a', 2.6) + line('M25 76 Q26 44 24 22', '#1f6b3a', 2.6) + line('M38 76 Q36 46 42 28', '#1f6b3a', 2.6) + flower(25, 44, 3.6, '#6d4aa3', '#f4d35e') + flower(12, 54, 3, '#6d4aa3', '#f4d35e'),
    6: () => flower(25, 46, 10, '#c8263a', '#f4d35e') + poly('10,68 25,60 18,78', '#1f6b3a') + poly('40,68 25,60 32,78', '#1f6b3a'),
    7: () => line('M8 22 Q26 18 42 26', '#2b2320', 2.4) + hang(13, 28, 8, '#c8263a') + hang(27, 26, 9, '#c8263a') + hang(39, 30, 7, '#1f6b3a'),
    8: () => `<path d="M0 80 V56 Q25 30 50 56 V80 Z" fill="#2b2320"/>`,
    9: () => flower(25, 46, 9, '#e0a81c', '#b04a1a') + line('M25 58 V78', '#1f6b3a', 3) + poly('25,70 12,64 16,76', '#1f6b3a'),
    10: () => [[14, 34], [36, 32], [25, 50], [12, 64], [38, 64]].map(([x, y]) => poly(`${x},${y - 8} ${x + 3},${y - 2} ${x + 8},${y - 3} ${x + 4},${y + 2} ${x + 6},${y + 8} ${x},${y + 4} ${x - 6},${y + 8} ${x - 4},${y + 2} ${x - 8},${y - 3} ${x - 3},${y - 2}`, '#c8381f')).join(''),
    11: () => `<ellipse cx="25" cy="58" rx="19" ry="16" fill="#2b2320"/>` + dot(14, 30, 3, '#e0a81c') + dot(25, 26, 3, '#e0a81c') + dot(36, 30, 3, '#e0a81c') + line('M25 74 V42', '#5a3a22', 3),
    12: () => line('M12 18 Q10 48 6 76', '#2b2320', 2) + line('M24 16 Q24 48 22 76', '#2b2320', 2) + line('M38 18 Q40 48 44 76', '#2b2320', 2) + [[14, 40], [30, 30], [34, 56], [16, 62]].map(([x, y]) => line(`M${x} ${y} l-3 9`, '#27508f', 1.6)).join(''),
  };

  const RIBBON = { 1: '#c8263a', 2: '#c8263a', 3: '#c8263a', 4: '#a8483a', 5: '#a8483a', 7: '#a8483a', 6: '#27508f', 9: '#27508f', 10: '#27508f', 12: '#7a1626' };

  // 달과 종류를 작은 패에서도 구분하는 열끗 그림
  const ink = (d,fill='#192724') => '<path d="'+d+'" fill="'+fill+'"/>';
  const birds = (x,y) => '<g transform="translate('+x+' '+y+')">'+ink('M-12 -6Q-6 -6 0 0Q6 -6 12 -6L2 2L0 5L-2 2Z')+'</g>';
  const tenPoint = {
    2: () => ink('M4 22L17 23Q27 11 35 20L42 22L35 24Q27 40 14 25Z','#688135') + ink('M11 22Q21 15 28 27L18 26Z')+dot(31,21,1.3,'#181a1b'),
    4: () => birds(29,12),
    5: () => line('M3 54Q24 27 47 54M3 59Q24 32 47 59','#993d25',3)+line('M11 47V60M39 47V60M25 41V53','#522917',2),
    6: () => ink('M29 20C5 0 15 37 25 30C18 42 34 39 30 27C48 41 51 8 29 20Z','#d99126')+line('M29 20L28 32M29 20L25 14M29 20L34 15','#28231e',1.5),
    7: () => ink('M5 59Q9 37 28 46L37 40L38 47L48 53L45 58L34 57L31 64H28V59L18 58L14 64H10V56Z')+dot(36,51,1,'#ffe2ad'),
    8: () => dot(34,22,12,'#e9b042')+birds(27,24)+birds(15,35),
    9: () => ink('M13 13H45Q43 26 31 27V30H39V34H19V30H27V27Q15 26 13 13Z','#b22234')+line('M15 16H43','#ffd988',1.6),
    10: () => ink('M8 41Q24 38 29 43L35 26L46 29L38 34L34 46L30 62H27L26 50H15L12 63H9L11 46Z','#6f311d')+line('M36 29L30 19V11M31 22L25 18V14M37 27L40 14L45 10M40 19L46 16','#522e1c',1.8),
    12: () => birds(33,21),
  };
  function hwatuArt(month, kind) {
    let over = '';
    if (kind === 'G') {
      over = dot(38, 15, 8.5, '#c8263a') + `<text x="38" y="19" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">光</text>`;
    } else if (kind === 'T') {
      over = `<rect x="18" y="12" width="14" height="42" rx="1" fill="${RIBBON[month]}" transform="rotate(8 25 33)"/>`;
    } else if (kind === 'Y') {
      over = `<rect x="4" y="66" width="42" height="12" rx="2" fill="#2b2320"/><text x="25" y="75.5" text-anchor="middle" font-size="9" font-weight="700" fill="#f4d35e">${ANIMAL[month]}</text>`;
    } else if (kind === 'R') {
      over = `<rect x="4" y="66" width="42" height="12" rx="2" fill="#c8263a"/><text x="25" y="75.5" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">쌍피</text>`;
    }
    const foil = '<rect x=".8" y=".8" width="48.4" height="78.4" rx="2" fill="none" stroke="#b68c45" stroke-width="1.1"/>';
    const detail = kind==='Y' ? tenPoint[month]?.() || '' : kind==='G' && month===8 ? dot(22,28,13,'#e5ac37') : '';
    return `<svg class="hw-art" viewBox="0 0 50 80" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${MONTH_ART[month]()}${detail}${over}${foil}</svg>`;
  }

  const parse = (id) => {
    const h = /^H(\d+)([GYTPQR])$/.exec(id);
    if (h) return { hwatu: true, month: Number(h[1]), kind: h[2] };
    const m = /^(10|[2-9AJQK])([SHDC])/.exec(id);
    return m ? { rank: m[1], suit: m[2], red: m[2] === 'H' || m[2] === 'D' } : null;
  };

  const cardName = (id) => {
    const c = parse(id);
    if (!c) return '';
    if (c.hwatu) return `${c.month}월 ${MONTH_NAME[c.month]} ${KIND_NAME[c.kind]}`;
    return `${SUIT_NAME[c.suit]} ${c.rank}`;
  };

  const art = globalThis.DeckArt;
  const textures = new WeakMap();
  function texture(c) {
    if (!textures.has(c)) textures.set(c, 'url(' + c.toDataURL(c.width > 800 ? 'image/webp' : 'image/png', .94) + ')');
    return textures.get(c);
  }

  function faceHTML(id) {
    const c = parse(id);
    if (!c) return '';
    if (c.hwatu) return `${hwatuArt(c.month, c.kind)}<span class="hw-n">${c.month}</span>`;
    return `<span class="big"><b>${c.rank}</b>${pipSvg(c.suit)}</span>`;
  }

  // 체험 화면·목록에서 쓰는 움직이지 않는 작은 카드
  function miniCard(id, cls = '') {
    const c = parse(id);
    if (c && c.hwatu) return `<span class="mini hw ${cls}" aria-label="${cardName(id)}">${hwatuArt(c.month, c.kind)}<span class="hw-n">${c.month}</span></span>`;
    return `<span class="mini ${c && c.red ? 'red' : ''} ${cls}" aria-label="${cardName(id)}"><b>${c ? c.rank : ''}</b>${c ? pipSvg(c.suit) : ''}</span>`;
  }

  // ── 소품 ── 카드 대신 동전, 주사위, 컵 같은 물건을 그린다. 크기는 카드 너비(cw)의 배수.
  const PROP_SIZE = {
    coin: [0.56, 0.56], die: [0.5, 0.5], cup: [0.82, 0.96], ball: [0.26, 0.26], band: [0.95, 0.5],
    note: [1.7, 1.0], hand: [1.25, 1.45], pencil: [2.4, 0.2], clip: [0.24, 0.6], bill: [2.3, 1.05], rope: [3, 0.3], cloth: [1.6, 1.6], glass: [0.7, 0.9],
  };
  const PIP_AT = { 1: [[20, 20]], 2: [[11, 11], [29, 29]], 3: [[11, 11], [20, 20], [29, 29]], 4: [[11, 11], [29, 11], [11, 29], [29, 29]], 5: [[11, 11], [29, 11], [20, 20], [11, 29], [29, 29]], 6: [[11, 10], [29, 10], [11, 20], [29, 20], [11, 30], [29, 30]] };
  const escTxt = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function propHTML(it) {
    const svg = (vb, body) => `<svg viewBox="${vb}" preserveAspectRatio="none" aria-hidden="true">${body}</svg>`;
    switch (it.p) {
      case 'coin': {
        const fill = it.gold ? '#d8b25a' : '#d6d2c8';
        const rim = it.gold ? '#9c7a2c' : '#8f8a80';
        const face = it.side === 't'
          ? `<text x="20" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="${rim}">${it.gold ? '500' : '100'}</text>`
          : `<circle cx="20" cy="16" r="5" fill="${rim}"/><path d="M11 30 Q20 19 29 30 Z" fill="${rim}"/>`;
        return svg('0 0 40 40', `<circle cx="20" cy="20" r="19" fill="${fill}" stroke="${rim}" stroke-width="2"/><circle cx="20" cy="20" r="15.5" fill="none" stroke="${rim}" stroke-width="0.8" stroke-dasharray="1.5 1.5"/>${face}`);
      }
      case 'die':
        return svg('0 0 40 40', `<rect x="1" y="1" width="38" height="38" rx="7" fill="#fbf8f1" stroke="#9a8f7e" stroke-width="1.5"/>${(PIP_AT[it.v] || []).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="${it.v === 1 ? '#c8263a' : '#2b2320'}"/>`).join('')}`);
      case 'cup':
        return svg('0 0 40 48', it.down === false
          ? `<path d="M3 4 H37 L31 46 H9 Z" fill="#b8322a"/><ellipse cx="20" cy="4" rx="17" ry="3" fill="#6e1712"/><path d="M8 18 H32" stroke="#e0a81c" stroke-width="2"/>`
          : `<path d="M9 2 H31 L37 44 H3 Z" fill="#b8322a"/><ellipse cx="20" cy="44" rx="17" ry="3" fill="#8e221b"/><path d="M8 30 H32" stroke="#e0a81c" stroke-width="2"/>`);
      case 'ball':
        return svg('0 0 20 20', `<circle cx="10" cy="10" r="9" fill="${it.color || '#d23a2e'}"/><circle cx="7" cy="7" r="2.6" fill="rgba(255,255,255,0.45)"/>`);
      case 'band':
        return svg('0 0 60 30', `<ellipse cx="30" cy="15" rx="27" ry="12" fill="none" stroke="${it.color || '#e8892b'}" stroke-width="3.2"/>`);
      case 'note':
        return `<div class="note-in${it.big ? ' big' : ''}">${escTxt(it.txt || '').replace(/\n/g, '<br>')}</div>`;
      case 'hand': {
        const flip = it.side === 'L' ? ' transform="translate(60 0) scale(-1 1)"' : '';
        const body = it.closed
          ? '<rect x="12" y="20" width="36" height="34" rx="12" fill="#e5b48a"/><path d="M14 30 H44 M14 38 H44 M14 46 H42" stroke="#b9845c" stroke-width="1.6"/><rect x="4" y="30" width="14" height="10" rx="5" fill="#d9a77c"/><rect x="18" y="52" width="24" height="16" rx="4" fill="#e5b48a"/>'
          : '<rect x="12" y="28" width="36" height="30" rx="10" fill="#e5b48a"/><rect x="13" y="6" width="7.5" height="28" rx="3.7" fill="#e5b48a"/><rect x="22" y="2" width="7.5" height="30" rx="3.7" fill="#e5b48a"/><rect x="31" y="4" width="7.5" height="28" rx="3.7" fill="#e5b48a"/><rect x="40" y="10" width="7" height="24" rx="3.5" fill="#e5b48a"/><rect x="0" y="32" width="18" height="9" rx="4.5" fill="#d9a77c" transform="rotate(-28 9 36)"/><rect x="18" y="56" width="24" height="12" rx="4" fill="#e5b48a"/>';
        return svg('0 0 60 70', `<g${flip}>${body}</g>`);
      }
      case 'pencil':
        return svg('0 0 120 10', '<rect x="10" y="0.5" width="100" height="9" fill="#f2c230"/><rect x="104" y="0.5" width="14" height="9" rx="2" fill="#e58a9a"/><rect x="100" y="0.5" width="5" height="9" fill="#b7b2a8"/><path d="M10 0.5 L0 5 L10 9.5 Z" fill="#e9cfa3"/><path d="M0 5 L3.4 3.5 V6.5 Z" fill="#2b2320"/>');
      case 'clip':
        return svg('0 0 12 30', '<path d="M3 26 V6 A3 3 0 0 1 9 6 V22 A1.6 1.6 0 0 1 5.8 22 V9" fill="none" stroke="#c9ccd2" stroke-width="1.6" stroke-linecap="round"/>');
      case 'rope':
        return svg('0 0 100 10', `<path d="M3 5 Q25 2 50 5 T97 5" fill="none" stroke="#d9c49a" stroke-width="5" stroke-linecap="round"/><path d="M3 5 Q25 2 50 5 T97 5" fill="none" stroke="#b39a6a" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 3"/>`);
      case 'cloth':
        return svg('0 0 40 40', `<rect x="1" y="1" width="38" height="38" rx="3" fill="${it.color || '#2f6fa8'}"/><path d="M1 13 H39 M1 27 H39 M13 1 V39 M27 1 V39" stroke="rgba(255,255,255,0.35)" stroke-width="1.6"/><rect x="1" y="1" width="38" height="38" rx="3" fill="none" stroke="rgba(255,255,255,0.6)" stroke-width="1.2"/>`);
      case 'glass': {
        // 투명한 유리컵. water가 있으면 물을 채운다.
        const water = it.water ? '<path d="M7.2 18 L32.8 18 L30.5 45 H9.5 Z" fill="rgba(80,150,220,0.35)"/>' : '';
        return svg('0 0 40 48', `${water}<path d="M5 2 H35 L31 46 H9 Z" fill="rgba(220,235,245,0.18)" stroke="rgba(235,245,255,0.85)" stroke-width="1.6"/><path d="M9 6 L11 40" stroke="rgba(255,255,255,0.55)" stroke-width="1.2"/>`);
      }
      case 'bill':
        return svg('0 0 92 42', `<rect x="1" y="1" width="90" height="40" rx="2" fill="${it.color || '#9fc3d8'}" stroke="rgba(0,0,0,0.25)" stroke-width="1.2"/><circle cx="66" cy="21" r="11" fill="rgba(255,255,255,0.4)"/><text x="24" y="26" text-anchor="middle" font-size="11" font-weight="700" fill="#2b2f3a">${escTxt(it.txt || '1000')}</text>`);
      default:
        return '';
    }
  }
  // 소품의 모양이 바뀌었는지 비교할 값
  const propKey = (it) => [it.p, it.side, it.v, it.down, it.txt, it.closed, it.gold, it.color, it.big, it.water].join('|');

  class Stage {
    constructor(el) {
      this.el = el;
      el.style.backgroundImage = 'radial-gradient(ellipse,transparent 38%,#010c0a99), ' + texture(art.velvet());
      el.style.setProperty('--back', texture(art.back('emerald')));
      this.cards = new Map();
      this.labels = [];
      this.frame = null;
      this.slow = false;
      this.labelLayer = document.createElement('div');
      this.labelLayer.className = 'labels';
      el.appendChild(this.labelLayer);
      if (globalThis.ResizeObserver) {
        this.ro = new ResizeObserver(() => this.frame && this.render(this.frame, true));
        this.ro.observe(el);
      }
    }

    destroy() {
      if (this.ro) this.ro.disconnect();
      this.controller?.abort();
    }

    async performance(trick, enabled, notify) {
      this.controller?.abort();
      this.live = null;
      if (!enabled) return notify('off');
      const controller = this.controller = new AbortController();
      const signal = controller.signal;
      const fail = () => {
        if (signal.aborted) return;
        controller.abort();
        this.live = null;
        notify('fallback');
      };
      this.fail = fail;
      notify('pending');
      try {
        const mod = await import(globalThis.CARD_3D_URL || new URL('js/proto3d.js', document.baseURI).href);
        if (signal.aborted) return;
        const live = await mod.createPerformance(this.el, trick, signal, fail);
        if (signal.aborted) return live.destroy();
        this.live = live;
        if (this.frame) live.render(this.frame, true, this.slow);
        notify('on');
      } catch { fail(); }
    }

    make(item) {
      const n = document.createElement('div');
      if (item.p) {
        n.className = `pc prop prop-${item.p}`;
        n.dataset.id = item.id;
        this.el.insertBefore(n, this.labelLayer);
        return n;
      }
      const c = parse(item.id);
      n.className = `pc ${c && c.red ? 'red' : ''}`;
      n.dataset.id = item.id;
      n.innerHTML = `<div class="pc-in"><div class="pc-side pc-front">${faceHTML(item.id)}<i class="eye" aria-hidden="true"></i></div><div class="pc-side pc-back"></div></div>`;
      this.el.insertBefore(n, this.labelLayer);
      return n;
    }

    render(frame, instant = false) {
      const first = !this.frame;
      const animated = !instant && !matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.frame = frame;
      if (!this.multiDeck && frame.cards.some((item) => item.blue)) {
        this.multiDeck = true;
        this.el.style.setProperty('--back', texture(art.back('ruby')));
        this.el.style.setProperty('--blue', texture(art.back('blue')));
      }
      const W = this.el.clientWidth;
      const H = this.el.clientHeight;
      if (!W || !H) return;
      const cw = W * 0.155;
      this.el.style.setProperty('--cw', cw + 'px');
      // 장면이 이동 시간을 지정하거나 '느리게 보기'가 켜져 있으면 카드를 천천히 옮기고 뒤집는다
      const mv = Math.max(frame.mv || 0, this.slow ? 1100 : 0);
      this.el.style.setProperty('--mv', `${mv || 580}ms`);
      this.el.style.setProperty('--flip', `${mv ? Math.round(mv * 0.8) : 500}ms`);
      const seen = new Set();

      frame.cards.forEach((item, i) => {
        seen.add(item.id);
        let n = this.cards.get(item.id);
        const isNew = !n;
        if (isNew) {
          n = this.make(item);
          this.cards.set(item.id, n);
        }
        n.classList.remove('gone');
        const s = item.s || 1;
        let w = cw, h = cw * 1.4;
        if (item.p) {
          const [pw, ph] = PROP_SIZE[item.p] || [1, 1];
          w = cw * pw;
          h = cw * ph;
          // 키프레임 마술은 무대 너비·높이에 대한 비율(%)로 크기를 정한다
          if (item.pwp) w = (W * item.pwp) / 100;
          if (item.php) h = (H * item.php) / 100;
          n.style.width = `${w.toFixed(1)}px`;
          n.style.height = `${h.toFixed(1)}px`;
          const key = propKey(item);
          if (n.dataset.key !== key) {
            n.dataset.key = key;
            n.innerHTML = propHTML(item);
          }
          // 크기를 정한 메모지는 글이 넘치지 않게 글자 크기를 줄인다 (한글은 1em, 숫자·기호는 0.6em 정도로 어림)
          if (item.p === 'note' && item.pwp) {
            const lines = String(item.txt || '').split('\n');
            const em = Math.max(1, ...lines.map((l) => [...l].reduce((s, ch) => s + (/[\u0000-ÿ×÷−]/.test(ch) ? 0.6 : 1), 0)));
            const fs = Math.min(cw * 0.22, (w * 0.9) / em, (h * 0.72) / (lines.length * 1.25));
            const inner = n.firstElementChild;
            if (inner) inner.style.fontSize = `${fs.toFixed(1)}px`;
          }
        }
        const px = (item.x / 100) * W - w / 2;
        const py = (item.y / 100) * H - h / 2;
        const tf = `translate3d(${px.toFixed(1)}px,${py.toFixed(1)}px,0) rotate(${item.r || 0}deg) scale(${s})`;
        n.style.zIndex = 10 + i;
        const up = !!(item.up || item.xr);
        const flip = n.classList.contains('up') !== up;
        if (!item.p && up && !n.hasFace && !item.hw && parse(item.id)?.rank) {
          n.querySelector('.pc-front').style.setProperty('--face', texture(art.face(item.id)));
          n.hasFace = true;
        }
        n.classList.toggle('up', up);
        n.classList.toggle('index-card', !!item.strip);
        n.classList.toggle('xr', !!item.xr);
        n.classList.toggle('hl', !!item.hl);
        n.classList.toggle('sm', s < 0.7);
        n.classList.toggle('blue', !!item.blue);
        n.classList.toggle('hw', !!item.hw);
        if (animated && !item.p && n.animate) {
          // 카드가 옮겨질 때 약간 들어 올렸다가 내려놓는다. 위치와 뒤집기는 별개로 보간한다.
          const travel = n.last && Math.hypot(px - n.last.x, py - n.last.y);
          const duration = Math.min(mv || 580, frame.ms || Infinity);
          if (first && frame.cards.length < 85) {
            const delay = Math.min(i * 21, 350, (frame.ms || 2000) / 6);
            n.animate([
              { transform: 'translate(' + (W / 2 - w / 2) + 'px,' + (H * .66 - h / 2) + 'px) rotate(-14deg) scale(.75)', opacity: 0 },
              { transform: tf, opacity: 1 }
            ], { duration: Math.min(430, duration * .8), delay, fill: 'backwards', easing: 'cubic-bezier(.2,.7,.24,1)' });
          } else if (flip || travel > cw * .55) {
            const lift = Math.min(cw * .35, H * .08);
            n.animate([
              { translate: '0 0', scale: 1 },
              { translate: '0 -' + lift + 'px', scale: 1.08, offset: .44 },
              { translate: '0 0', scale: 1 }
            ], { duration, easing: 'ease-in-out' });
          }
        }
        n.last = {x:px, y:py};
        if (isNew || instant) {
          n.classList.add('still');
          n.style.transform = tf;
          if (isNew) n.style.opacity = 0;
          void n.offsetWidth;
          n.classList.remove('still');
          n.style.opacity = 1;
        } else {
          n.style.transform = tf;
          n.style.opacity = 1;
        }
      });

      this.cards.forEach((n, id) => {
        if (!seen.has(id)) {
          n.classList.add('gone');
          n.classList.remove('hl');
        }
      });

      if (this.live) {
        try { this.live.render(frame, instant, this.slow); } catch { this.fail(); }
      }
      this.labelLayer.innerHTML = frame.labels.map((l) => {
        const el = document.createElement('span');
        el.textContent = l.t;
        return `<span class="lb ${l.tone === 'secret' ? 'secret' : ''}" style="left:${l.x}%;top:${l.y}%">${el.innerHTML}</span>`;
      }).join('');
    }
  }

  // 프레임을 순서대로 재생한다.
  class Player {
    constructor(stage, onFrame) {
      this.stage = stage;
      this.onFrame = onFrame || (() => {});
      this.frames = [];
      this.i = 0;
      this.timer = 0;
      this.playing = false;
      this.loop = false;
      this.slow = false;
    }

    load(frames, { autoplay = true, loop = false } = {}) {
      this.stop();
      this.stage.live?.reset();
      this.frames = frames;
      this.loop = loop;
      this.i = 0;
      this.show(0);
      if (autoplay) this.play();
    }

    show(i) {
      this.i = i;
      const f = this.frames[i];
      this.stage.render(f);
      this.onFrame(f, i, this.frames.length, this.playing);
    }

    dwell(f) {
      const base = f.ms || Math.max(1700, (f.say || '').length * 62);
      return this.slow ? Math.round(base * 1.8) : base;
    }

    // 느리게 보기: 장면 사이 간격과 카드 이동 시간을 함께 늘린다
    setSlow(on) {
      this.slow = on;
      this.stage.slow = on;
      if (this.frames[this.i]) this.stage.render(this.frames[this.i]);
    }

    tick() {
      clearTimeout(this.timer);
      this.timer = setTimeout(() => {
        if (!this.playing) return;
        if (this.i + 1 < this.frames.length) {
          this.show(this.i + 1);
          this.tick();
        } else if (this.loop) {
          this.show(0);
          this.tick();
        } else {
          this.playing = false;
          this.onFrame(this.frames[this.i], this.i, this.frames.length, false);
        }
      }, this.dwell(this.frames[this.i]));
    }

    play() {
      if (this.i + 1 >= this.frames.length && !this.loop) this.show(0);
      this.playing = true;
      this.onFrame(this.frames[this.i], this.i, this.frames.length, true);
      this.tick();
    }

    pause() {
      this.playing = false;
      clearTimeout(this.timer);
      this.onFrame(this.frames[this.i], this.i, this.frames.length, false);
    }

    toggle() {
      if (this.playing) this.pause();
      else this.play();
    }

    restart() {
      this.stop();
      this.show(0);
      this.play();
    }

    stop() {
      this.playing = false;
      clearTimeout(this.timer);
    }
  }

  globalThis.CardUI = { Stage, Player, miniCard, cardName, pipSvg, parse, PIPS, hwatuArt, propHTML, PROP_SIZE };
})();
