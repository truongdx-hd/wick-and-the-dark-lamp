// The ending, seen from the water: the great beam over the sea and his boat coming in under it.
import { gradient, oval, shape, stroke, seeded } from './brush.js';
import { paintWick, paintMarrow } from './characters.js';

function paintNight(c, t) {
  c.fillStyle = gradient(c, 0, 0, 0, 290, '#0c0a2c', '#2c1c58', '#7a3a70', '#f08868'); c.fillRect(0, 0, 960, 290);
  const r = seeded(11);
  for (let i = 0; i < 90; i++) oval(c, r() * 960, r() * 180, 1 + r(), 1 + r(), '#fff4d6', 0.7);
  c.fillStyle = gradient(c, 0, 290, 0, 450, '#c06a74', '#3a2a66', '#100e2c'); c.fillRect(0, 290, 960, 160);
  for (let i = 0; i < 90; i++) { const y = 300 + r() * 145; c.globalAlpha = 0.25; c.fillStyle = '#ffd9a0'; c.fillRect(r() * 960 + Math.sin(t + i) * 6, y, 10 + r() * 40, 2); }
  c.globalAlpha = 1;
}

function paintBeam(c, t) {
  const sway = Math.sin(t * 0.9) * 14;
  shape(c, 'rgba(255,226,130,0.34)', [[812, 112], [0, 120 + sway], [0, 380 + sway]]);
  shape(c, 'rgba(255,244,190,0.4)', [[812, 112], [0, 190 + sway], [0, 310 + sway]]);
  shape(c, '#241a40', [[690, 450], [740, 322], [900, 300], [960, 330], [960, 450]]);
  shape(c, '#f4ead8', [[782, 316], [796, 138], [832, 138], [848, 308]]);
  [[188, 786, 842], [250, 784, 846]].forEach(([y, a, b]) => { c.fillStyle = '#c0364e'; c.fillRect(a + 4, y, b - a - 8, 28); });
  oval(c, 814, 112, 70, 70, '#ffe08a', 0.28); oval(c, 814, 112, 30, 30, '#fff6c8');
  shape(c, '#c0364e', [[784, 90], [814, 56], [844, 90]]); c.fillStyle = '#241a40'; c.fillRect(786, 132, 56, 9);
}

function paintBoat(c, t, since) {
  const x = 190 + Math.min(1, since / 3) * 90, y = 352 + Math.sin(t * 1.8) * 5;
  c.save(); c.translate(x, y);
  oval(c, 0, 36, 170, 16, '#ffd9a0', 0.25);
  stroke(c, '#2a1418', 9, [[-10, 0], [-10, -200]]);
  shape(c, '#ffe9c0', [[0, -196], [0, -34], [120, -34]]); shape(c, '#e0b890', [[-20, -170], [-20, -34], [-108, -34]]);
  shape(c, '#c0364e', [[-10, -202], [-10, -176], [36, -190]]);
  shape(c, '#8a3830', [[-138, -20], [148, -20], [108, 34], [-100, 34]]); stroke(c, '#ffd36b', 6, [[-132, -10], [140, -10]]);
  // her boy, one arm up, waving
  const wave = Math.sin(t * 7) * 8;
  shape(c, '#f0b830', [[54, -20], [60, -66], [88, -66], [94, -20]]); oval(c, 74, -80, 15, 15, '#f2c298');
  stroke(c, '#f0b830', 10, [[84, -58], [106 + wave, -96]]); oval(c, 106 + wave, -100, 7, 7, '#f2c298');
  c.fillStyle = '#1c4468'; c.fillRect(58, -100, 32, 10);
  oval(c, -112, -32, 26, 26, '#ffd36b', 0.35); oval(c, -112, -32, 8, 10, '#fff0b0');
  c.restore();
}

export function paintHomecoming(c, g, t) {
  paintNight(c, t); paintBeam(c, t); paintBoat(c, t, g.ending - 1.6);
  shape(c, '#1a1030', [[520, 450], [540, 412], [760, 404], [780, 450]]);
  c.save(); c.translate(600 - 462, -8); paintMarrow(c, true, t); c.restore();
  c.save(); c.translate(0, -8); paintWick(c, { x: 688, face: -1, walking: false }, t); c.restore();
}
