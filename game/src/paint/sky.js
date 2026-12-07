// The dusk sky and the sea: painted once into a backdrop, with water shimmer added per frame.
import { gradient, oval, shape, seeded } from './brush.js';

export function paintBackdrop() {
  const cv = document.createElement('canvas'); cv.width = 1280; cv.height = 600;
  const c = cv.getContext('2d'), r = seeded(7);
  c.scale(4 / 3, 4 / 3);
  c.fillStyle = gradient(c, 0, 0, 0, 300, '#140f38', '#33215c', '#6d3573', '#d4627a', '#ffb066'); c.fillRect(0, 0, 960, 300);
  for (let i = 0; i < 130; i++) { const y = r() * 170, s = 0.5 + r() * 1.1; oval(c, r() * 960, y, s, s, '#fff4d6', 0.8 * (1 - y / 200)); }
  oval(c, 270, 96, 96, 96, '#ffe9b0', 0.08); oval(c, 270, 96, 62, 62, '#ffe9b0', 0.16); oval(c, 270, 96, 38, 38, '#fff3cf');
  [[258, 106, 7], [284, 110, 4], [280, 82, 5]].forEach(([x, y, s]) => oval(c, x, y, s, s, '#b89ac0', 0.3));
  for (let i = 0; i < 11; i++) {
    const x = (i * 151 + r() * 80) % 960, y = 130 + r() * 130, w = 60 + r() * 110;
    oval(c, x, y, w, 8 + r() * 8, '#5a2c6e', 0.6); oval(c, x - w * 0.3, y - 5, w * 0.45, 7, '#5a2c6e', 0.6); oval(c, x + 10, y + 8, w * 0.8, 4, '#ffb08a', 0.65);
  }
  const ridge = [[0, 305]];
  for (let x = 0; x <= 960; x += 30) ridge.push([x, 281 + Math.sin(x * 0.013) * 12 + Math.sin(x * 0.041) * 6]);
  ridge.push([960, 305]); shape(c, '#3a2457', ridge);
  c.fillStyle = gradient(c, 0, 296, 0, 450, '#f6a070', '#8a4478', '#2d2458', '#141234'); c.fillRect(0, 296, 960, 154);
  for (let i = 0; i < 240; i++) { const y = 299 + Math.pow(r(), 1.4) * 140; c.globalAlpha = 0.08 + 0.22 * (1 - (y - 296) / 154); c.fillStyle = r() > 0.5 ? '#ffd0a0' : '#8a6ac0'; c.fillRect(r() * 960, y, 6 + (y - 296) * 0.4 * r(), 1.4); }
  c.globalAlpha = 1;
  // a fishing boat far out, the one everybody is waiting for
  shape(c, '#1d1236', [[352, 316], [404, 316], [394, 326], [362, 326]]);
  shape(c, '#2a1a48', [[379, 272], [379, 312], [405, 312]]); shape(c, '#3a2457', [[375, 282], [375, 312], [356, 312]]);
  oval(c, 396, 311, 2.5, 2.5, '#ffd36b');
  return cv;
}

export function paintShimmer(c, t) {
  c.fillStyle = '#ffe3ac';
  for (let i = 0; i < 20; i++) {
    const x = 270 + Math.sin(t * 0.7 + i * 1.3) * (6 + i * 1.4);
    c.globalAlpha = 0.55 - i * 0.022; c.fillRect(x - 20 - i, 300 + i * 6, 40 + i * 2, 1.8);
  }
  c.globalAlpha = 1;
}
