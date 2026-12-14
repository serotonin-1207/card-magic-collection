import { ExtrudeGeometry, Shape } from 'three';
const CARD_D = .88;
// ── 카드 그림 ─────────────────────────────
const canvas = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });

// 화투 그림은 평면 화면과 같은 SVG를 그림으로 불러와 그린다
function svgImage(svg) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '))}`;
  });
}

async function hwatuCanvas(id) {
  const [, month, kind] = /^H(\d+)([A-Z])$/.exec(id);
  const c = canvas(200, 326);
  const g = c.getContext('2d');
  g.fillStyle = '#fbf6ea';
  g.fillRect(0, 0, 200, 326);
  const img = await svgImage(globalThis.CardUI.hwatuArt(Number(month), kind));
  if (img) g.drawImage(img, 0, 3, 200, 320);
  g.fillStyle = 'rgba(251,246,234,0.92)';
  g.fillRect(6, 6, month.length > 1 ? 72 : 41, 54);
  g.fillStyle = '#1d1a24';
  g.font = '700 48px "Gowun Batang", serif';
  g.textBaseline = 'top';
  g.fillText(month, 10, 8);
  return c;
}

function hwatuBackCanvas() {
  const c = canvas(200, 326);
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 200, 326);
  grad.addColorStop(0, '#b3202f');
  grad.addColorStop(1, '#7c1320');
  g.fillStyle = grad;
  g.fillRect(0, 0, 200, 326);
  g.strokeStyle = 'rgba(255,255,255,0.18)';
  g.lineWidth = 3;
  g.strokeRect(10, 10, 180, 306);
  g.strokeStyle='#ffc573'; g.lineWidth=1.4;
  g.strokeRect(14,14,172,298);
  g.translate(100,163);
  for (let i=0;i<12;i++) {
    g.beginPath(); g.ellipse(0,-35,16,38,0,0,Math.PI*2); g.stroke();
    g.rotate(Math.PI/6);
  }
  g.fillStyle='#f2c584';
  g.beginPath(); g.arc(0,0,12,0,Math.PI*2); g.fill();
  return c;
}

// 카드의 작은 곡률과 실제 두께를 분리한다. 뒤집었을 때도 인덱스가 바로 서도록 앞면의 V축을 반전한다.
function cardGeometry(w, thickness, radius) {
  const x = w / 2, y = CARD_D / 2, r = radius;
  const shape = new Shape();
  shape.moveTo(-x + r, -y);
  shape.lineTo(x - r, -y);
  shape.quadraticCurveTo(x, -y, x, -y + r);
  shape.lineTo(x, y - r);
  shape.quadraticCurveTo(x, y, x - r, y);
  shape.lineTo(-x + r, y);
  shape.quadraticCurveTo(-x, y, -x, y - r);
  shape.lineTo(-x, -y + r);
  shape.quadraticCurveTo(-x, -y, -x + r, -y);
  const geo = new ExtrudeGeometry(shape, {depth: thickness, bevelEnabled: false, curveSegments: 4});
  const {position, uv, normal} = geo.attributes;
  const caps = geo.groups[0].count;
  for (let i = 0; i < caps; i++) {
    uv.setXY(i, .5 + position.getX(i) / w, .5 + normal.getZ(i) * position.getY(i) / CARD_D);
  }
  // ExtrudeGeometry의 첫 두 면은 바닥(-Z), 윗면(+Z) 순서이다.
  geo.clearGroups();
  geo.addGroup(0, caps / 2, 0);
  geo.addGroup(caps / 2, caps / 2, 1);
  geo.addGroup(caps, position.count - caps, 2);
  return geo.translate(0, 0, -thickness / 2).rotateX(-Math.PI / 2);
}

export { hwatuCanvas, hwatuBackCanvas, cardGeometry };
