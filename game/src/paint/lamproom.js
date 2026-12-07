// The room at the top of the lighthouse: three waters through the windows, the great lens, the log desk and the crank.
import { gradient, oval, shape, stroke, seeded } from './brush.js';
import { WATERS } from '../story/lens.js';

function paintView(c, x, t, safe) {
  c.save(); c.beginPath(); c.moveTo(x - 100, 300); c.lineTo(x - 100, 130); c.arc(x, 130, 100, Math.PI, 0); c.lineTo(x + 100, 300); c.closePath(); c.clip();
  c.fillStyle = gradient(c, 0, 30, 0, 220, '#120e3a', '#3c2866', '#a0507a'); c.fillRect(x - 100, 20, 200, 200);
  c.fillStyle = gradient(c, 0, 214, 0, 300, '#7a4a80', '#171440'); c.fillRect(x - 100, 214, 200, 90);
  const r = seeded(x);
  for (let i = 0; i < 28; i++) oval(c, x - 100 + r() * 200, 30 + r() * 130, 1.2, 1.2, '#fff4d6', 0.8);
  for (let i = 0; i < 18; i++) stroke(c, 'rgba(255,210,170,0.28)', 1.5, [[x - 90 + r() * 160, 222 + r() * 70], [x - 70 + r() * 160, 222 + r() * 70]]);
  if (safe === 'teeth') for (let i = 0; i < 6; i++) {
    const px = x - 80 + i * 30, h = 26 + (i % 3) * 16;
    shape(c, '#0d0920', [[px - 16, 250], [px, 250 - h], [px + 14, 250]]); stroke(c, '#e8dcf0', 2, [[px - 22, 252], [px + 20, 252 + Math.sin(t * 2 + i) * 2]]);
  }
  if (safe === 'gulls') {
    shape(c, '#1c1236', [[x - 62, 244], [x - 30, 196], [x + 4, 182], [x + 40, 214], [x + 70, 244]]);
    [[-34, 190], [-6, 176], [20, 192], [44, 156], [-52, 140]].forEach(([dx, y], i) => { const flap = i > 2 ? Math.sin(t * 5 + i) * 4 : 1; stroke(c, '#fff6e4', 2.5, [[x + dx - 8, y - flap], [x + dx, y], [x + dx + 8, y - flap]]); });
  }
  if (safe === 'town') for (let i = 0; i < 7; i++) {
    const px = x - 96 + i * 28, top = 218 - (i * 17) % 34;
    c.fillStyle = '#1c1236'; c.fillRect(px, top, 24, 250 - top); shape(c, '#2e1c48', [[px - 3, top], [px + 12, top - 15], [px + 27, top]]);
    c.fillStyle = '#ffcf7a'; c.fillRect(px + 8, top + 8, 7, 8);
  }
  c.restore();
  c.strokeStyle = '#c9a050'; c.lineWidth = 7; c.beginPath(); c.moveTo(x - 100, 302); c.lineTo(x - 100, 130); c.arc(x, 130, 100, Math.PI, 0); c.lineTo(x + 100, 302); c.closePath(); c.stroke();
}

function paintWalls(c) {
  c.fillStyle = gradient(c, 0, 0, 0, 380, '#241838', '#4a3050'); c.fillRect(0, 0, 960, 380);
  for (let y = 16, k = 0; y < 380; y += 28, k++) for (let x = (k % 2) * 30 - 30; x < 960; x += 60) { c.strokeStyle = 'rgba(12,6,24,0.45)'; c.lineWidth = 1.5; c.strokeRect(x, y, 60, 28); }
  c.fillStyle = gradient(c, 0, 376, 0, 450, '#7a4c34', '#2c1a20'); c.fillRect(0, 376, 960, 74);
  for (let x = -60; x < 1020; x += 74) stroke(c, 'rgba(20,8,12,0.5)', 2, [[x + 60, 378], [x, 450]]);
}

function paintDesk(c, read) {
  c.fillStyle = '#5a3420'; c.fillRect(48, 350, 150, 14); c.fillRect(58, 364, 10, 62); c.fillRect(178, 364, 10, 62);
  shape(c, '#f4e6bc', [[70, 350], [80, 322], [120, 330], [120, 352]]); shape(c, '#fff4d4', [[120, 352], [120, 330], [164, 322], [172, 350]]);
  for (let i = 0; i < 4; i++) { stroke(c, '#6a4a3a', 1.2, [[84, 331 + i * 5], [112, 335 + i * 5]]); stroke(c, '#6a4a3a', 1.2, [[128, 335 + i * 5], [160, 330 + i * 5]]); }
  if (read) stroke(c, '#c0364e', 3, [[120, 330], [126, 368]]);
  c.fillStyle = '#e8e0d0'; c.fillRect(180, 326, 9, 24); oval(c, 184, 319, 4, 8, '#ffb040'); oval(c, 184, 318, 18, 18, '#ffcf7a', 0.2);
}

function paintCrank(c, aim) {
  c.fillStyle = '#2a1c30'; c.fillRect(634, 372, 14, 56); c.fillRect(616, 422, 50, 8);
  c.save(); c.translate(641, 362); c.rotate(aim * 2.1);
  c.strokeStyle = '#d0a040'; c.lineWidth = 7; c.beginPath(); c.arc(0, 0, 30, 0, 7); c.stroke();
  for (let i = 0; i < 6; i++) stroke(c, '#d0a040', 4, [[0, 0], [Math.cos(i * 1.047) * 30, Math.sin(i * 1.047) * 30]]);
  oval(c, 30, 0, 7, 7, '#c0364e'); c.restore();
}

function paintLens(c, g, t) {
  const x = 480, y = 262, target = WATERS[g.aim].x;
  const lit = g.flags.lit, angle = Math.atan2(160 - y, target - x);
  c.save(); c.translate(x, y); if (target === x) c.rotate(-Math.PI / 2); else c.rotate(angle);
  const reach = target === x ? 150 : Math.hypot(target - x, 160 - y);
  shape(c, gradient(c, 0, 0, reach, 0, `rgba(255,232,150,${lit ? 0.9 : 0.34})`, `rgba(255,232,150,${lit ? 0.4 : 0.06})`), [[0, -14], [reach, -46], [reach, 46], [0, 14]]);
  c.restore();
  c.fillStyle = gradient(c, x - 50, 0, x + 50, 0, '#8a6020', '#f0cc70', '#8a6020'); c.fillRect(x - 24, 316, 48, 96); c.fillRect(x - 62, 408, 124, 20); c.fillRect(x - 56, 306, 112, 14);
  oval(c, x, y, 52, 56, lit ? '#fff2b0' : '#7ad7e0', lit ? 0.95 : 0.4);
  c.strokeStyle = '#e8fcff'; c.lineWidth = 2; for (let k = -4; k <= 4; k++) { c.beginPath(); c.ellipse(x, y + k * 11, 52 * Math.cos(k * 0.3), 6, 0, 0, Math.PI); c.stroke(); }
  c.strokeStyle = '#d0a040'; c.lineWidth = 5; c.beginPath(); c.ellipse(x, y, 52, 56, 0, 0, 7); c.stroke();
  oval(c, x, y, 13, 18, lit ? '#ffffff' : g.flags.filled ? '#f0b040' : '#8a6a30');
  if (lit) oval(c, x, y, 130 + Math.sin(t * 3) * 6, 130, '#ffe9a0', 0.22);
}

function paintHatch(c) {
  oval(c, 856, 420, 70, 16, '#120a14');
  for (let i = 0; i < 3; i++) stroke(c, '#7a4c34', 6, [[816 + i * 14, 414 + i * 7], [896 - i * 6, 414 + i * 7]]);
  stroke(c, '#d0a040', 5, [[800, 420], [800, 352], [868, 332]]); stroke(c, '#d0a040', 5, [[868, 332], [920, 360], [920, 420]]);
}

export function paintLampRoom(c, g, t) {
  paintWalls(c);
  WATERS.forEach((w) => paintView(c, w.x, t, w.id));
  paintDesk(c, g.flags.readLog); paintLens(c, g, t); paintCrank(c, g.aim); paintHatch(c);
}
