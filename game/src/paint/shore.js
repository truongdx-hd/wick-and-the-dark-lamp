// The quay and what stands on it: shack, net, salt crate, cliff, lighthouse, door and lamp.
import { gradient, oval, shape, stroke } from './brush.js';

export function paintShack(c) {
  c.fillStyle = gradient(c, 0, 230, 0, 392, '#6b4262', '#33223c'); c.fillRect(8, 236, 206, 148);
  for (let x = 24; x < 214; x += 18) stroke(c, 'rgba(20,10,30,0.35)', 1.5, [[x, 240], [x, 382]]);
  shape(c, '#8a3f42', [[-8, 242], [111, 176], [232, 242]]); shape(c, '#552832', [[111, 176], [232, 242], [200, 242]]);
  c.fillStyle = '#ffcf7a'; c.fillRect(150, 268, 46, 42); c.fillStyle = '#6a3a22'; c.fillRect(171, 268, 4, 42); c.fillRect(150, 287, 46, 4);
  oval(c, 173, 289, 52, 44, '#ffcf7a', 0.14);
  c.fillStyle = '#ecd9a8'; c.fillRect(56, 214, 112, 22); c.fillStyle = '#4a2848'; c.font = 'bold 13px Georgia, serif'; c.textAlign = 'center'; c.fillText('SALT & TACKLE', 112, 230); c.textAlign = 'left';
}

export function paintQuay(c) {
  c.fillStyle = gradient(c, 0, 384, 0, 450, '#8a5f52', '#4a3040', '#241828'); c.fillRect(0, 386, 720, 64);
  c.fillStyle = 'rgba(255,205,140,0.35)'; c.fillRect(0, 386, 720, 3);
  for (let y = 402, k = 0; y < 450; y += 16, k++) {
    stroke(c, 'rgba(20,10,30,0.55)', 1.5, [[0, y], [720, y]]);
    for (let x = 18 + (k % 2) * 34; x < 720; x += 68) stroke(c, 'rgba(20,10,30,0.45)', 1.5, [[x, y - 14], [x, y]]);
  }
  [232, 556].forEach((x) => { c.fillStyle = '#2a1c30'; c.fillRect(x, 362, 10, 38); c.fillStyle = '#c9b48a'; c.fillRect(x - 2, 368, 14, 4); c.strokeStyle = '#c9b48a'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + 4, 370); c.quadraticCurveTo(x + 20, 402, x + 40, 396); c.stroke(); });
}

export function paintNet(c, taken, t) {
  stroke(c, '#1e1430', 6, [[48, 248], [48, 420]]); stroke(c, '#1e1430', 6, [[174, 248], [174, 420]]);
  for (let i = 0; i <= 9; i++) stroke(c, '#d8c294', 1, [[48 + i * 14, 252], [48 + i * 14 + Math.sin(t + i) * 2, 350]]);
  for (let j = 0; j < 8; j++) { const y = 254 + j * 13; c.strokeStyle = '#d8c294'; c.beginPath(); c.moveTo(48, y); c.quadraticCurveTo(111, y + 12 + Math.sin(t * 1.2 + j), 174, y); c.stroke(); }
  for (let i = 0; i < (taken ? 3 : 4); i++) {
    const x = 68 + i * 29 + Math.sin(t * 1.4 + i) * 2;
    oval(c, x, 362, 7, 19, '#cfdae4'); oval(c, x - 2, 358, 2.5, 11, '#ffffff', 0.5); shape(c, '#8596ae', [[x - 7, 386], [x, 374], [x + 7, 386]]); oval(c, x, 350, 1.8, 1.8, '#1c1442');
  }
}

export function paintCrate(c, opened) {
  c.fillStyle = '#8a5f3c'; c.fillRect(260, 368, 80, 58); c.fillStyle = '#b08050';
  if (opened) { shape(c, '#b08050', [[256, 370], [262, 336], [346, 342], [342, 352], [268, 348]]); } else c.fillRect(256, 360, 88, 12);
  c.strokeStyle = '#33200f'; c.lineWidth = 2.5; c.strokeRect(260, 372, 80, 54);
  stroke(c, '#33200f', 2.5, [[260, 372], [340, 426]]); stroke(c, '#33200f', 2.5, [[340, 372], [260, 426]]);
  for (let i = 0; i < 22; i++) oval(c, 264 + (i * 37) % 72, 366 + (i * 5) % 6, 3, 2, '#f6f0e6');
  c.fillStyle = '#f0ddab'; c.fillRect(278, 388, 44, 18); c.fillStyle = '#33200f'; c.font = 'bold 13px Georgia, serif'; c.textAlign = 'center'; c.fillText('SALT', 300, 402); c.textAlign = 'left';
}

export function paintCliff(c) {
  shape(c, gradient(c, 0, 300, 0, 450, '#342448', '#140e24'), [[690, 450], [712, 396], [748, 356], [800, 340], [900, 332], [960, 300], [960, 450]]);
  for (let i = 0; i < 34; i++) oval(c, 722 + (i * 97) % 232, 372 + (i * 31) % 74, 9 + (i % 4) * 3, 3.5, '#5a4678', 0.4);
  c.fillStyle = gradient(c, 0, 424, 0, 450, '#6a5684', '#2a2040'); c.fillRect(700, 426, 260, 24);
}

export function paintTower(c) {
  const tx = 846;
  shape(c, gradient(c, tx - 56, 0, tx + 56, 0, '#e4d2dc', '#fbeee2', '#8a6a9c'), [[tx - 56, 428], [tx - 31, 166], [tx + 31, 166], [tx + 56, 428]]);
  c.save(); c.beginPath(); c.moveTo(tx - 56, 428); c.lineTo(tx - 31, 166); c.lineTo(tx + 31, 166); c.lineTo(tx + 56, 428); c.clip();
  c.fillStyle = '#c0364e'; [190, 250, 310].forEach((y) => c.fillRect(tx - 70, y, 140, 28));
  c.fillStyle = 'rgba(42,22,72,0.25)'; c.fillRect(tx + 10, 160, 60, 270); c.restore();
  c.fillStyle = '#241838'; c.fillRect(tx - 46, 158, 92, 10); c.fillRect(tx - 42, 146, 84, 3);
  for (let x = -40; x <= 40; x += 10) stroke(c, '#241838', 2, [[tx + x, 148], [tx + x, 158]]);
  c.fillStyle = '#d4c2de'; c.fillRect(tx - 29, 112, 58, 36);
  shape(c, '#c0364e', [[tx - 38, 114], [tx, 80], [tx + 38, 114]]); c.fillStyle = '#241838'; c.fillRect(tx - 2, 68, 4, 14);
}

function archway(c, tx, half, top, fill) {
  c.fillStyle = fill; c.beginPath(); c.moveTo(tx - half, 428); c.lineTo(tx - half, top); c.arc(tx, top, half, Math.PI, 0); c.lineTo(tx + half, 428); c.fill();
}

export function paintDoorAndLamp(c, g, t) {
  const tx = 846, f = g.flags;
  archway(c, tx, 30, 376, '#241209');
  if (f.doorOpen) {
    archway(c, tx, 23, 378, '#ffcf7a'); shape(c, '#4a2a18', [[tx - 30, 428], [tx - 56, 420], [tx - 56, 368], [tx - 30, 374]]);
  } else {
    archway(c, tx, 23, 378, gradient(c, tx - 23, 0, tx + 23, 0, '#8a5430', '#4a2b19'));
    [-11, 0, 11].forEach((x) => stroke(c, '#241209', 1.5, [[tx + x, 360], [tx + x, 426]]));
    oval(c, tx + 13, 396, 4, 4, '#f0c050');
  }
  if (f.lit) {
    const p = Math.min(1, g.ending / 1.2);
    const glow = c.createRadialGradient(tx, 130, 4, tx, 130, 300);
    glow.addColorStop(0, `rgba(255,238,165,${p})`); glow.addColorStop(0.18, `rgba(255,190,90,${0.55 * p})`); glow.addColorStop(1, 'rgba(255,150,60,0)');
    c.fillStyle = glow; c.fillRect(tx - 310, -180, 620, 620);
    c.save(); c.translate(tx, 130); c.rotate(Math.PI + Math.sin(t * 0.8) * 0.12);
    shape(c, gradient(c, 0, 0, 760, 0, `rgba(255,232,150,${0.75 * p})`, 'rgba(255,232,150,0)'), [[0, -7], [760, -80], [760, 80], [0, 7]]); c.restore();
    oval(c, tx, 130, 15, 15, '#fff8d0');
  } else {
    oval(c, tx, 130, 14, 14, f.filled ? '#6a4a1c' : '#1a1230'); c.strokeStyle = '#6a5a86'; c.lineWidth = 2; c.beginPath(); c.arc(tx, 130, 14, 0, 7); c.stroke();
  }
}
