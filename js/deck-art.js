// 2D와 3D에서 같은 카드 원화와 벨벳 무대를 사용한다.
(function () {
  const paintings = new Map();
  function paint(key, draw, w = 200, h = 280, scale = 1.5) {
    if (!paintings.has(key)) {
      const c = Object.assign(document.createElement('canvas'), {width: w * scale, height: h * scale});
      const g = c.getContext('2d');
      g.scale(scale, scale);
      draw(g);
      paintings.set(key, c);
    }
    return paintings.get(key);
  }
  function gradient(g, colors) {
    const grad = g.createLinearGradient(0, 0, 160, 280);
    colors.forEach((color, i) => grad.addColorStop(i / (colors.length - 1), color));
    return grad;
  }
  function stroke(g, path, width = 1) {
    g.lineWidth = width;
    g.stroke(new Path2D(path));
  }
  function circle(g, x, y, r, width = 1) {
    g.lineWidth = width;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.stroke();
  }
  function star(g, x, y, r, points = 4) {
    g.save();
    g.translate(x, y);
    g.beginPath();
    for (let i = 0; i < points * 2; i++) {
      g.lineTo(0, i % 2 ? r * .23 : r);
      g.rotate(Math.PI / points);
    }
    g.closePath();
    g.fill();
    g.restore();
  }
  const palette = {
    emerald: ['#124c3d','#05251e','#0b4536'],
    ruby: ['#ad2034','#65101e','#a12939'],
    blue: ['#28589a','#102655','#194286'],
  };
  function back(tone) {
    return paint(tone, (g) => {
      g.fillStyle = '#f9e7bc';
      g.fillRect(0, 0, 200, 280);
      g.fillStyle = gradient(g, palette[tone]);
      g.fillRect(5, 5, 190, 270);
      g.strokeStyle = g.fillStyle = gradient(g, ['#ba7932','#ffe3a0','#c58c40','#fff0b5','#d49846']);
      g.lineWidth = 2;
      g.strokeRect(10, 10, 180, 260);
      for (const a of [-1, 1]) for (const b of [-1, 1]) {
        g.save();
        g.translate(a < 0 ? 200 : 0, b < 0 ? 280 : 0);
        g.scale(a, b);
        stroke(g, 'M15 96V35Q35 35 35 15H87L100 27 M16 105V140 M15 15Q34 16 15 32ZM19 86Q20 48 55 43Q90 38 92 75', 1.7);
        stroke(g, 'M23 66C8 26 85 35 67 20C59 14 51 24 57 28 M31 49Q46 26 39 23M44 46Q73 29 87 57', 1.5);
        star(g, 43, 67, 13);
        star(g, 71, 55, 6);
        star(g, 25, 101, 6);
        circle(g, 43, 67, 15);
        g.restore();
      }
      star(g, 100, 41, 13, 8);
      star(g, 100, 239, 13, 8);
      g.translate(100, 140);
      for (let i = 0; i < 48; i++) {
        stroke(g, 'M0 -48Q-30 -76 0 -84Q30 -76 0 -48', .85);
        g.rotate(Math.PI / 24);
      }
      for (const r of [44, 49, 65, 77, 84]) circle(g, 0, 0, r, r === 44 ? 3 : 1.3);
      for (let i = 0; i < 16; i++) {
        if (i % 2 === 0) star(g, 0, 57, 7);
        else stroke(g, 'M0 51V61', 2);
        g.rotate(Math.PI / 8);
      }
      star(g, 0, 0, 43, 8);
      star(g, 0, 0, 34, 12);
      circle(g, 0, 0, 24);
    }, 200, 280, 2);
  }

  function pip(g, suit, x, y, size, invert = false) {
    g.save();
    g.translate(x, y);
    if (invert) g.rotate(Math.PI);
    g.scale(size / 24, size / 24);
    g.translate(-12, -12);
    g.fill(new Path2D(globalThis.CardUI.PIPS[suit]));
    g.restore();
  }
  function numberPips(g, suit, n) {
    const rows = n < 6 ? [59,221] : n < 9 ? [59,140,221] : [59,113,167,221];
    const place = (x,y) => pip(g, suit, x, y, n < 4 ? 66 : 46, y > 140);
    for (const y of rows) {
      if (n < 4) place(100, y);
      else { place(70,y); place(130,y); }
    }
    if ([3,5,9].includes(n)) place(100,140);
    if (n === 7 || n === 8) place(100,99);
    if (n === 8) place(100,181);
    if (n === 10) { place(100,86); place(100,194); }
  }
  function face(id, style = '') {
    const base = id.split('~')[0];
    return paint(base + style, (g) => {
      const card = globalThis.CardUI.parse(base);
      g.fillStyle = gradient(g, ['#fffcf0','#f7edda','#fff9ea']);
      g.fillRect(0, 0, 200, 280);
      g.strokeStyle = '#bd9958';
      g.lineWidth = 1.6;
      g.strokeRect(6, 6, 188, 268);
      if (!card?.rank) return;
      const { rank, suit, red } = card;
      const ink = red ? '#ae1632' : '#141b20';
      g.fillStyle = ink;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      if (style) {
        const strip=style==='strip';
        g.font = 'bold '+(strip? '68':'109')+'px Georgia, serif';
        g.fillText(rank,strip?68:100,strip?53:89,strip?81:160);
        pip(g,suit,strip?142:100,strip?52:194,strip?55:96);
        return;
      }
      g.font = 'bold 48px Georgia, serif';
      for (let i = 0; i < 2; i++) {
        g.fillText(rank, 28, 36, 40);
        pip(g, suit, 28, 72, 35);
        g.translate(200, 280);
        g.rotate(Math.PI);
      }
      if (Number(rank)) return numberPips(g, suit, Number(rank));
      const gold = gradient(g, ['#805521','#e4bb69','#986022']);
      g.strokeStyle = g.fillStyle = gold;
      for (let i = 0; i < 2; i++) {
        stroke(g,'M47 82L76 53H124L153 82M51 84L78 58H122L149 84', 1.8);
        star(g, 100, 39, 12);
        g.translate(200,280);
        g.rotate(Math.PI);
      }
      if (rank === 'A') {
        g.fillStyle = ink;
        pip(g, suit, 100, 140, 168);
        g.fillStyle = gold;
        star(g, 100, 137, 39, 8);
        circle(g, 100, 137, 18, 2);
      } else {
        g.fillStyle = ink;
        g.fill(new Path2D('M47 95L74 111L100 88L126 111L153 95L145 178L100 209L55 178Z'));
        g.fillStyle = gold;
        g.fill(new Path2D('M54 70L79 89L100 65L121 89L146 70L136 105H64Z'));
        stroke(g, 'M61 119V172L100 199L139 172V119', 2);
        g.fillStyle = '#ffefca';
        g.font = 'bold 81px Georgia, serif';
        g.fillText(rank,100,151);
        g.fillStyle = ink;
        pip(g,suit,100,218,29);
      }
    });
  }

  // 벨벳 결은 시드가 고정된 잡음으로 한 번만 그린다.
  function velvet() {
    return paint('velvet', (g) => {
      const light = g.createRadialGradient(485,337,18,480,420,688);
      ['#17654d','#10513d','#083729','#041e19','#01100d'].forEach((color,i) => light.addColorStop(i/4,color));
      g.fillStyle = light;
      g.fillRect(0,0,960,960);
      const pixels = g.getImageData(0,0,960,960);
      const data = pixels.data;
      let seed = 79;
      for (let i=0; i<data.length; i+=4) {
        seed = Math.imul(seed,1664525) + 1013904223 | 0;
        const grain = 1 + seed / 1.6e10;
        for (let j=i; j<i+3; j++) data[j] *= grain;
      }
      g.putImageData(pixels,0,0);
      g.translate(480,480);
      g.strokeStyle = g.fillStyle = 'rgba(238,206,135,.13)';
      for (const r of [255,261,289]) circle(g,0,0,r,1.6);
      for (let i=0; i<96; i++) {
        if (i%12===0) star(g,0,275,16);
        else stroke(g, i%3 ? 'M0 268V274' : 'M0 267V282', 2);
        g.rotate(Math.PI/48);
      }
      star(g,0,0,158,8);
      circle(g,0,0,100,2);
    },960,960,1);
  }
  globalThis.DeckArt = { face, back, velvet };
})();
