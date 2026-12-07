// The three souls of the harbour: Wick, Marrow the net-mender and Captain Biscuit.
import { gradient, oval, shape, stroke } from './brush.js';

export function paintWick(c, w, t) {
  const walk = w.walking ? Math.sin(t * 11) : 0;
  c.save(); c.translate(w.x, 428 - Math.abs(walk) * 3); c.scale(w.face * 1.3, 1.3);
  oval(c, 0, 3, 30, 6, '#0a0614', 0.5);
  oval(c, -8 + walk * 8, -1, 10, 5, '#1d1224'); oval(c, 9 - walk * 8, -1, 10, 5, '#1d1224');
  c.fillStyle = gradient(c, -22, -70, 22, 0, '#3fa0a6', '#1c4468');
  c.beginPath(); c.moveTo(-21, -3); c.quadraticCurveTo(-24, -42, -13, -62); c.lineTo(13, -62); c.quadraticCurveTo(24, -42, 21, -3); c.closePath(); c.fill();
  [-48, -34, -20].forEach((y) => oval(c, 3, y, 2.2, 2.2, '#f0c050'));
  oval(c, 1, -77, 15, 15, '#f2c298'); oval(c, -9, -76, 8, 12, '#4a2418');
  shape(c, '#c0364e', [[-14, -66], [16, -66], [14, -58], [-6, -58], [-26 - walk * 3, -42], [-28, -52], [-12, -62]]);
  c.fillStyle = '#e0a030'; c.beginPath(); c.arc(0, -84, 17, Math.PI, 0); c.fill(); shape(c, '#e0a030', [[-18, -86], [24, -86], [22, -81], [-18, -81]]); oval(c, -1, -103, 5, 5, '#fff0d0');
  oval(c, 8, -75, 2.2, 3, '#1d1224'); stroke(c, '#a05040', 1.5, [[6, -68], [12, -69]]);
  stroke(c, '#1c4468', 7, [[11, -53], [28, -38 + walk * 3]]);
  oval(c, 29, -22 + walk * 3, 18, 18, '#ffd36b', 0.18);
  c.fillStyle = '#1d1224'; c.fillRect(21, -37 + walk * 3, 16, 4); c.fillRect(21, -12 + walk * 3, 16, 4);
  c.fillStyle = '#ffd36b'; c.fillRect(23, -33 + walk * 3, 12, 21); stroke(c, '#1d1224', 2, [[29, -33 + walk * 3], [29, -12 + walk * 3]]);
  c.restore();
}

export function paintMarrow(c, talking, t) {
  const nod = talking ? Math.sin(t * 6) * 1.4 : Math.sin(t * 1.3) * 0.6;
  c.save(); c.translate(462, 428);
  oval(c, 0, 2, 40, 7, '#0a0614', 0.5);
  c.fillStyle = gradient(c, -22, 0, 22, 0, '#8a5a30', '#4a2c18'); c.fillRect(-23, -42, 46, 42); [-34, -9].forEach((y) => { c.fillStyle = '#2a1c18'; c.fillRect(-25, y, 50, 4); });
  shape(c, gradient(c, 0, -100, 0, -4, '#a0486a', '#5a2450'), [[-34, -3], [-20, -62], [-12, -88], [14, -90], [24, -60], [34, -3]]);
  shape(c, '#e8d6a8', [[-13, -86], [15, -88], [28, -56], [0, -66], [-26, -56]]);
  oval(c, 2, -104 + nod, 17, 18, '#e0a880'); oval(c, -2, -116 + nod, 19, 12, '#e4e0ea'); oval(c, -17, -110 + nod, 9, 9, '#e4e0ea');
  oval(c, 8, -103 + nod, 2, 2.4, '#1d1224'); oval(c, -4, -103 + nod, 2, 2.4, '#1d1224');
  c.strokeStyle = '#7a5a2a'; c.lineWidth = 1.5; c.beginPath(); c.arc(8, -103 + nod, 6, 0, 7); c.moveTo(2, -103 + nod); c.arc(-4, -103 + nod, 6, 0, 7); c.stroke();
  oval(c, 2, -94 + nod, talking ? 4 : 3, talking ? 2.5 + Math.abs(nod) : 1.2, '#7a2c34');
  // the net she is mending, across her lap
  for (let i = 0; i < 6; i++) stroke(c, '#d8c294', 1, [[-30 + i * 10, -52 + (i % 2) * 4], [-40 + i * 11, -8]]);
  for (let j = 0; j < 4; j++) stroke(c, '#d8c294', 1, [[-32, -48 + j * 12], [30, -44 + j * 12]]);
  stroke(c, '#a0486a', 8, [[-16, -74], [-8, -48]]); stroke(c, '#a0486a', 8, [[18, -74], [12 + nod * 3, -46]]);
  oval(c, -8, -46, 5, 5, '#e0a880'); oval(c, 12 + nod * 3, -45, 5, 5, '#e0a880');
  c.restore();
}

export function paintCat(c, g, t) {
  const x = 645, y = 420;
  oval(c, x, y, 48, 14, '#6a5a80'); oval(c, x - 4, y - 5, 40, 8, '#9484a8');
  if (g.flags.catGone) {
    if (!g.flags.gotKey) { paintKey(c, x - 4, y - 20 + Math.sin(t * 3) * 2, 1.2); oval(c, x, y - 20, 26, 20, '#ffe08a', 0.2 + Math.sin(t * 4) * 0.08); }
    return;
  }
  const br = Math.sin(t * 2) * 1.2;
  c.strokeStyle = '#e8923a'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + 26, y - 12); c.quadraticCurveTo(x + 56, y - 14 + Math.sin(t * 1.5) * 8, x + 46, y - 48); c.stroke(); c.lineCap = 'butt';
  oval(c, x, y - 24, 30, 25 + br * 0.4, '#e8923a'); oval(c, x - 7, y - 18, 15, 16, '#ffd098');
  oval(c, x - 4, y - 56 + br * 0.5, 20, 18, '#e8923a');
  shape(c, '#e8923a', [[x - 22, y - 62], [x - 20, y - 84], [x - 7, y - 71]]); shape(c, '#e8923a', [[x, y - 71], [x + 13, y - 84], [x + 15, y - 62]]);
  [-12, 4].forEach((dx) => { oval(c, x + dx, y - 58, 4.5, 3.5, '#d8f070'); oval(c, x + dx, y - 58, 1.2, 3.5, '#1d1224'); });
  oval(c, x - 4, y - 50, 2.5, 2, '#a0486a');
  [-1, 1].forEach((s) => [-2, 3].forEach((dy) => stroke(c, '#fff0d0', 1, [[x - 4 + s * 8, y - 49 + dy], [x - 4 + s * 28, y - 52 + dy * 2]])));
  for (let k = 0; k < 3; k++) stroke(c, '#a05418', 2.5, [[x + 4 + k * 8, y - 42 + k * 3], [x + 10 + k * 7, y - 28 + k * 2]]);
}

export function paintKey(c, x, y, s) {
  c.save(); c.translate(x, y); c.scale(s, s);
  oval(c, -11, 0, 9, 9, '#f0c050'); oval(c, -11, 0, 3.5, 3.5, '#4a2b19');
  c.fillStyle = '#f0c050'; c.fillRect(-4, -3, 28, 6); c.fillRect(17, 3, 5, 10); c.fillRect(9, 3, 5, 7);
  c.restore();
}
