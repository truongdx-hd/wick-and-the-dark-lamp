// All the painting: a dusk harbour drawn with gradients and brush-like layered shapes on canvas.
// The static backdrop is painted once into an offscreen canvas; everything that moves is drawn per frame.

const W = 1280, H = 360;

function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

function grad(c, x0, y0, x1, y1, stops) {
  const g = c.createLinearGradient(x0, y0, x1, y1);
  stops.forEach(([t, col]) => g.addColorStop(t, col));
  return g;
}

function blob(c, x, y, rx, ry, fill, alpha = 1) {
  c.save(); c.globalAlpha = alpha; c.fillStyle = fill; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fill(); c.restore();
}

export function paintBackdrop() {
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const c = cv.getContext('2d'), r = rng(7);
  // sky: indigo overhead melting into a coral horizon
  c.fillStyle = grad(c, 0, 0, 0, 200, [[0, '#1c1442'], [0.45, '#4a2a6b'], [0.75, '#c2587a'], [1, '#f6a56a']]);
  c.fillRect(0, 0, W, 210);
  for (let i = 0; i < 90; i++) { const y = r() * 120; blob(c, r() * W, y, 0.6 + r() * 1.1, 0.6 + r() * 1.1, '#fff4d6', 0.35 + r() * 0.5 * (1 - y / 150)); }
  // moon with a halo
  blob(c, 330, 70, 70, 70, '#ffe9b0', 0.10); blob(c, 330, 70, 44, 44, '#ffe9b0', 0.18);
  blob(c, 330, 70, 26, 26, '#fff3cf'); blob(c, 340, 64, 22, 22, '#fff3cf'); c.fillStyle = '#4a2a6b'; c.globalAlpha = 0.12; c.beginPath(); c.arc(322, 76, 5, 0, 7); c.arc(336, 82, 3, 0, 7); c.fill(); c.globalAlpha = 1;
  // long clouds lit from below
  for (let i = 0; i < 7; i++) {
    const x = 60 + i * 190 + r() * 60, y = 100 + r() * 70, w = 120 + r() * 140;
    blob(c, x, y, w, 9 + r() * 6, '#7a3b73', 0.55); blob(c, x + 12, y + 7, w * 0.8, 5, '#ffb08a', 0.5);
  }
  // far hills
  c.fillStyle = '#3a2457'; c.beginPath(); c.moveTo(0, 215);
  for (let x = 0; x <= W; x += 40) c.lineTo(x, 196 + Math.sin(x * 0.011) * 10 + Math.sin(x * 0.031) * 6);
  c.lineTo(W, 230); c.lineTo(0, 230); c.fill();
  // sea
  c.fillStyle = grad(c, 0, 205, 0, H, [[0, '#f09a72'], [0.12, '#a2507a'], [0.45, '#33295e'], [1, '#161338']]);
  c.fillRect(0, 205, W, H - 205);
  for (let i = 0; i < 160; i++) { const y = 210 + Math.pow(r(), 1.5) * 150, w = 10 + (y - 205) * 0.5 * r(); c.fillStyle = r() > 0.5 ? '#ffd0a0' : '#7a5aa8'; c.globalAlpha = 0.07 + 0.2 * (1 - (y - 205) / 160); c.fillRect(r() * W, y, w, 1.5); }
  c.globalAlpha = 1;
  // moon road on the water
  for (let i = 0; i < 26; i++) blob(c, 330 + (r() - 0.5) * (20 + i * 3), 215 + i * 5.5, 16 - i * 0.4 + r() * 8, 1.4, '#ffe9b0', 0.5 - i * 0.015);

  // cliff on the right with a stone path and the lighthouse
  c.fillStyle = grad(c, 0, 180, 0, H, [[0, '#2a1d3b'], [1, '#150f26']]);
  c.beginPath(); c.moveTo(930, H); c.lineTo(948, 300); c.quadraticCurveTo(980, 250, 1010, 238); c.quadraticCurveTo(1060, 224, 1130, 232); c.quadraticCurveTo(1230, 236, W, 190); c.lineTo(W, H); c.fill();
  for (let i = 0; i < 40; i++) blob(c, 960 + r() * 320, 250 + r() * 100, 6 + r() * 12, 2 + r() * 3, '#4b3a66', 0.35);
  // tower: tapered, striped
  const tx = 1085;
  c.beginPath(); c.moveTo(tx - 46, 240); c.lineTo(tx - 28, 118); c.lineTo(tx + 28, 118); c.lineTo(tx + 46, 240); c.closePath();
  c.fillStyle = grad(c, tx - 46, 0, tx + 46, 0, [[0, '#d9c9d8'], [0.55, '#f0e3dd'], [1, '#8d6f9a']]); c.fill();
  c.save(); c.clip();
  for (let k = 0; k < 4; k++) { c.fillStyle = '#b8344d'; c.globalAlpha = 0.85; c.fillRect(tx - 60, 134 + k * 38, 120, 17); }
  c.globalAlpha = 0.25; c.fillStyle = '#2a1648'; c.fillRect(tx + 8, 100, 60, 160); c.restore();
  // gallery and lamp room
  c.fillStyle = '#2a1d3b'; c.fillRect(tx - 40, 110, 80, 8); c.fillRect(tx - 36, 100, 72, 3);
  c.strokeStyle = '#2a1d3b'; c.lineWidth = 2; for (let x = -34; x <= 34; x += 8.5) { c.beginPath(); c.moveTo(tx + x, 103); c.lineTo(tx + x, 110); c.stroke(); }
  c.fillStyle = '#c9b8d6'; c.fillRect(tx - 24, 60, 48, 40);
  c.fillStyle = '#b8344d'; c.beginPath(); c.moveTo(tx - 30, 60); c.lineTo(tx, 36); c.lineTo(tx + 30, 60); c.fill();
  c.fillStyle = '#2a1d3b'; c.fillRect(tx - 2, 28, 4, 10);
  // door
  c.fillStyle = '#3a2216'; c.beginPath(); c.moveTo(tx - 20, 240); c.lineTo(tx - 20, 262); c.arc(tx, 262, 20, Math.PI, 0); c.lineTo(tx + 20, 240); c.closePath();
  c.save(); c.translate(0, 0); c.restore();
  return cv;
}

function drawDoorAndLamp(c, g, t) {
  const tx = 1085;
  // door sits at the foot of the tower (y 236-336): drawn here because it changes
  const open = g.flags.doorOpen;
  c.fillStyle = '#2a170f'; c.beginPath(); c.moveTo(tx - 26, 336); c.lineTo(tx - 26, 262); c.arc(tx, 262, 26, Math.PI, 0); c.lineTo(tx + 26, 336); c.fill();
  if (open) {
    c.fillStyle = '#ffcf7a'; c.globalAlpha = 0.55 + Math.sin(t * 5) * 0.05; c.beginPath(); c.moveTo(tx - 20, 336); c.lineTo(tx - 20, 264); c.arc(tx, 264, 20, Math.PI, 0); c.lineTo(tx + 20, 336); c.fill(); c.globalAlpha = 1;
    c.fillStyle = '#3e2417'; c.beginPath(); c.moveTo(tx - 26, 336); c.lineTo(tx - 52, 330); c.lineTo(tx - 52, 258); c.lineTo(tx - 26, 262); c.fill();
  } else {
    c.fillStyle = grad(c, tx - 20, 0, tx + 20, 0, [[0, '#6b4126'], [1, '#4a2b19']]); c.beginPath(); c.moveTo(tx - 20, 336); c.lineTo(tx - 20, 264); c.arc(tx, 264, 20, Math.PI, 0); c.lineTo(tx + 20, 336); c.fill();
    c.strokeStyle = '#2a170f'; c.lineWidth = 2; for (let x = -10; x <= 10; x += 10) { c.beginPath(); c.moveTo(tx + x, 250); c.lineTo(tx + x, 336); c.stroke(); }
    c.fillStyle = '#d9a94a'; c.beginPath(); c.arc(tx + 12, 302, 3.5, 0, 7); c.fill();
  }
  // steps up to the door
  c.fillStyle = '#4b3a66'; c.fillRect(tx - 40, 336, 80, 6); c.fillStyle = '#3a2d52'; c.fillRect(tx - 48, 342, 96, 6);
  // lamp room glow
  if (g.flags.lit) {
    const p = Math.min(1, (g.ending || 0) / 1.2);
    const glow = c.createRadialGradient(tx, 80, 4, tx, 80, 260);
    glow.addColorStop(0, `rgba(255,236,160,${0.95 * p})`); glow.addColorStop(0.2, `rgba(255,190,90,${0.5 * p})`); glow.addColorStop(1, 'rgba(255,150,60,0)');
    c.fillStyle = glow; c.fillRect(tx - 270, -100, 540, 440);
    // rotating beam
    const a = Math.sin(t * 0.8) * 0.5 - 1.6; c.save(); c.translate(tx, 80); c.rotate(a);
    const beam = c.createLinearGradient(0, 0, 700, 0); beam.addColorStop(0, `rgba(255,232,150,${0.55 * p})`); beam.addColorStop(1, 'rgba(255,232,150,0)');
    c.fillStyle = beam; c.beginPath(); c.moveTo(0, -5); c.lineTo(700, -70); c.lineTo(700, 70); c.lineTo(0, 5); c.fill(); c.restore();
    c.fillStyle = '#fff6c8'; c.beginPath(); c.arc(tx, 80, 11, 0, 7); c.fill();
  } else {
    c.fillStyle = '#1a1230'; c.beginPath(); c.arc(tx, 80, 11, 0, 7); c.fill();
    c.strokeStyle = '#6a5a86'; c.lineWidth = 1.5; c.beginPath(); c.arc(tx, 80, 11, 0, 7); c.stroke();
  }
}

function drawShack(c) {
  // fisherman's shack on stilts at the left, with a lit window
  c.fillStyle = '#2d2040'; c.fillRect(30, 205, 8, 110); c.fillRect(250, 205, 8, 110);
  c.fillStyle = grad(c, 0, 150, 0, 300, [[0, '#5b3a52'], [1, '#3a2840']]); c.fillRect(24, 168, 240, 130);
  c.fillStyle = '#7a3b3b'; c.beginPath(); c.moveTo(10, 172); c.lineTo(144, 112); c.lineTo(278, 172); c.closePath(); c.fill();
  c.fillStyle = '#4b2530'; c.beginPath(); c.moveTo(144, 112); c.lineTo(278, 172); c.lineTo(250, 172); c.closePath(); c.fill();
  c.fillStyle = '#ffcf7a'; c.fillRect(176, 198, 56, 44); c.fillStyle = '#7a4a2a'; c.fillRect(202, 198, 4, 44); c.fillRect(176, 218, 56, 4);
  c.fillStyle = 'rgba(255,207,122,0.18)'; c.beginPath(); c.moveTo(176, 242); c.lineTo(232, 242); c.lineTo(262, 330); c.lineTo(150, 330); c.fill();
  // painted sign
  c.fillStyle = '#e8d6a8'; c.fillRect(44, 184, 108, 24); c.fillStyle = '#5b3a52'; c.font = 'bold 14px Georgia, serif'; c.textAlign = 'center'; c.fillText('SALT & TACKLE', 98, 201);
  c.textAlign = 'left';
}

function drawNet(c, g, t) {
  // drying net strung between two poles, dried herring dangling in a row
  c.strokeStyle = '#2d2040'; c.lineWidth = 5; c.beginPath(); c.moveTo(66, 150); c.lineTo(66, 336); c.moveTo(186, 150); c.lineTo(186, 336); c.stroke();
  c.strokeStyle = '#c9b48a'; c.lineWidth = 1;
  c.beginPath(); for (let i = 0; i <= 8; i++) { const x = 66 + i * 15; c.moveTo(x, 152 + Math.sin(i + t * 0.8) * 1.2); c.lineTo(x + Math.sin(t + i) * 1.5, 262); }
  for (let j = 0; j < 8; j++) { const y = 156 + j * 13; c.moveTo(66, y); c.quadraticCurveTo(126, y + 12 + Math.sin(t * 1.2 + j) * 1.5, 186, y); }
  c.stroke();
  const fish = g.flags.gotFish ? 3 : 4;
  for (let i = 0; i < fish; i++) {
    const x = 84 + i * 33, sw = Math.sin(t * 1.4 + i) * 2;
    c.save(); c.translate(x + sw, 250); c.rotate(Math.sin(t * 1.4 + i) * 0.04);
    c.fillStyle = '#b8c4cc'; c.beginPath(); c.ellipse(0, 12, 5, 16, 0, 0, 7); c.fill();
    c.fillStyle = '#7f8ea0'; c.beginPath(); c.moveTo(-5, 26); c.lineTo(0, 34); c.lineTo(5, 26); c.fill(); c.restore();
  }
}

function drawPier(c, t) {
  c.fillStyle = grad(c, 0, 280, 0, H, [[0, '#6b4a4a'], [0.12, '#4a3040'], [1, '#2a1c30']]); c.fillRect(0, 288, 900, H - 288);
  c.fillStyle = 'rgba(255,200,140,0.18)'; c.fillRect(0, 288, 900, 3);
  c.strokeStyle = 'rgba(20,10,30,0.55)'; c.lineWidth = 1.5;
  for (let y = 306; y < H; y += 16) { c.beginPath(); c.moveTo(0, y); c.lineTo(900, y); c.stroke(); }
  for (let x = 20; x < 900; x += 70) for (let y = 292, k = 0; y < H; y += 16, k++) { c.beginPath(); c.moveTo(x + (k % 2) * 35, y); c.lineTo(x + (k % 2) * 35, y + 14); c.stroke(); }
  // pier edge over the water, then the stone path up the cliff
  c.fillStyle = '#3a2840'; c.beginPath(); c.moveTo(900, 288); c.lineTo(1000, 288); c.lineTo(1000, H); c.lineTo(900, H); c.fill();
  c.fillStyle = grad(c, 0, 336, 0, H, [[0, '#5b4a72'], [1, '#2a2040']]); c.fillRect(900, 336, 380, H - 336);
  c.fillStyle = '#40305a'; for (let x = 910; x < 1280; x += 46) { c.beginPath(); c.ellipse(x + (x % 3) * 4, 350, 20, 6, 0, 0, 7); c.fill(); }
  // mooring posts with ropes
  [330, 640].forEach((x, i) => { c.fillStyle = '#2a1c30'; c.fillRect(x, 262, 10, 52); c.fillStyle = '#c9b48a'; c.fillRect(x - 2, 268, 14, 4); c.strokeStyle = '#c9b48a'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + 5, 270); c.quadraticCurveTo(x + 40, 300 + Math.sin(t + i) * 2, x + 70, 296); c.stroke(); });
}

function drawCrate(c, g) {
  const x = 470, y = 262;
  c.fillStyle = '#7a5538'; c.fillRect(x, y + 12, 110, 66);
  c.fillStyle = '#9a7048'; c.fillRect(x - 4, y + 4, 118, 14);
  c.strokeStyle = '#3a2418'; c.lineWidth = 2; c.strokeRect(x, y + 12, 110, 66);
  c.beginPath(); c.moveTo(x, y + 12); c.lineTo(x + 110, y + 78); c.moveTo(x + 110, y + 12); c.lineTo(x, y + 78); c.stroke();
  c.fillStyle = '#f0e8dc'; for (let i = 0; i < 18; i++) c.fillRect(x + 4 + (i * 53) % 100, y + 4 + (i * 7) % 8, 3, 2);
  c.fillStyle = '#e8d6a8'; c.font = 'bold 12px Georgia, serif'; c.textAlign = 'center'; c.fillText('SALT', x + 55, y + 50); c.textAlign = 'left';
}

function drawCat(c, g, t) {
  // Captain Biscuit on his stone, or the stone with a key once he has gone
  const x = 790, y = 318;
  c.fillStyle = grad(c, 0, y - 30, 0, y + 12, [[0, '#6a5a7a'], [1, '#3a2d52']]); c.beginPath(); c.ellipse(x, y + 4, 52, 20, 0, 0, 7); c.fill();
  if (g.flags.catGone) {
    if (!g.flags.gotKey) {
      c.save(); c.translate(x, y - 14 + Math.sin(t * 3) * 1.5); c.fillStyle = '#e0b84a'; c.beginPath(); c.arc(-9, 0, 8, 0, 7); c.fill(); c.fillRect(-2, -2.5, 28, 5); c.fillRect(18, 2, 4, 9); c.fillRect(24, 2, 4, 7); c.fillStyle = '#6a5a7a'; c.beginPath(); c.arc(-9, 0, 3, 0, 7); c.fill(); c.restore();
      c.fillStyle = 'rgba(255,230,140,0.5)'; for (let i = 0; i < 4; i++) { const a = t * 2 + i * 1.6; c.fillRect(x + Math.cos(a) * 18 - 1, y - 18 + Math.sin(a) * 9, 2, 2); }
    }
    return;
  }
  const br = Math.sin(t * 2) * 1.2;
  c.fillStyle = '#d98a3c'; c.beginPath(); c.ellipse(x, y - 14 + br * 0.3, 30, 24 + br * 0.4, 0, 0, 7); c.fill();
  c.fillStyle = '#f0b060'; c.beginPath(); c.ellipse(x - 6, y - 8, 16, 14, 0, 0, 7); c.fill();
  c.fillStyle = '#d98a3c'; c.beginPath(); c.arc(x + 4, y - 44 + br * 0.5, 17, 0, 7); c.fill();
  c.beginPath(); c.moveTo(x - 11, y - 54); c.lineTo(x - 8, y - 70); c.lineTo(x + 1, y - 57); c.moveTo(x + 7, y - 57); c.lineTo(x + 16, y - 70); c.lineTo(x + 19, y - 54); c.fill();
  c.strokeStyle = '#8a4a1c'; c.lineWidth = 2; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(x - 20 + k * 10, y - 24); c.lineTo(x - 14 + k * 10, y - 8); c.stroke(); }
  c.fillStyle = '#3a2d52'; c.fillRect(x - 4, y - 49, 6, 2); c.fillRect(x + 8, y - 49, 6, 2);
  c.fillStyle = '#ffd36b'; c.fillRect(x - 3, y - 48, 4, 3); c.fillRect(x + 9, y - 48, 4, 3);
  c.fillStyle = '#e8d6a8'; c.fillRect(x - 6, y - 32, 20, 5); c.fillStyle = '#b8344d'; c.fillRect(x - 6, y - 32, 20, 2);
  c.strokeStyle = '#d98a3c'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + 27, y - 6); c.quadraticCurveTo(x + 58, y - 6 + Math.sin(t * 1.5) * 8, x + 52, y - 36); c.stroke(); c.lineCap = 'butt';
}

function drawWick(c, w, g, t) {
  const x = w.x, y = w.y + 24, s = w.face, walk = w.walking ? Math.sin(t * 10) : 0;
  c.save(); c.translate(x, y); c.scale(s, 1);
  c.fillStyle = 'rgba(10,6,20,0.45)'; c.beginPath(); c.ellipse(0, 4, 30, 7, 0, 0, 7); c.fill();
  // boots
  c.fillStyle = '#2a1c30'; c.beginPath(); c.ellipse(-8 + walk * 7, 0, 10, 5, 0, 0, 7); c.ellipse(8 - walk * 7, 0, 10, 5, 0, 0, 7); c.fill();
  // coat
  c.fillStyle = grad(c, -22, -70, 22, 0, [[0, '#2f6f7a'], [1, '#1c3d5c']]);
  c.beginPath(); c.moveTo(-18, -4); c.quadraticCurveTo(-26, -40, -14, -66); c.lineTo(14, -66); c.quadraticCurveTo(26, -40, 18, -4); c.closePath(); c.fill();
  c.fillStyle = '#e0b84a'; for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(2, -52 + k * 14, 2, 0, 7); c.fill(); }
  c.fillStyle = '#b8344d'; c.fillRect(-15, -66, 30, 7);
  // head, hair, cap
  c.fillStyle = '#e8b890'; c.beginPath(); c.arc(0, -80, 14, 0, 7); c.fill();
  c.fillStyle = '#2a1c30'; c.beginPath(); c.arc(-1, -85, 15, Math.PI * 1.05, Math.PI * 2.05); c.fill(); c.fillRect(-16, -88, 32, 5);
  c.fillStyle = '#1c3d5c'; c.fillRect(-16, -97, 32, 9); c.fillStyle = '#e0b84a'; c.fillRect(-16, -90, 32, 2);
  c.fillStyle = '#2a1c30'; c.fillRect(6, -81, 3, 4);
  // arm and the lantern
  const lift = w.walking ? walk * 4 : 0;
  c.strokeStyle = '#1c3d5c'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(12, -58); c.lineTo(26, -40 + lift); c.stroke(); c.lineCap = 'butt';
  c.fillStyle = '#2a1c30'; c.fillRect(21, -42 + lift, 12, 3);
  c.fillStyle = g.flags.lit ? '#2a1c30' : '#3a2d52'; c.fillRect(22, -38 + lift, 10, 16);
  c.fillStyle = '#6a5a86'; c.fillRect(24, -36 + lift, 6, 12);
  c.restore();
}

function drawMoths(c, g, t) {
  if (!g.flags.lit) return;
  c.fillStyle = '#fff6d0';
  for (let i = 0; i < 12; i++) { const a = t * (0.9 + i * 0.07) + i * 2; c.globalAlpha = 0.7; c.fillRect(1085 + Math.cos(a) * (36 + i * 6), 80 + Math.sin(a * 1.3) * (22 + i * 3), 2.5, 2.5); }
  c.globalAlpha = 1;
}

export function drawScene(c, backdrop, g, t) {
  c.drawImage(backdrop, 0, 0);
  // shimmering water lines that drift with time
  c.fillStyle = '#ffd7a0';
  for (let i = 0; i < 16; i++) { const y = 214 + i * 7.5, x = 300 + Math.sin(t * 0.7 + i * 1.3) * (8 + i * 1.5); c.globalAlpha = 0.28 - i * 0.012; c.fillRect(x - 24 - i, y, 48 + i * 2, 1.4); }
  c.globalAlpha = 1;
  drawShack(c); drawPier(c, t); drawNet(c, g, t); drawCrate(c, g); drawCat(c, g, t); drawDoorAndLamp(c, g, t);
  if (g.flags.doorOpen) { /* lantern light spills from the stair */ }
  drawWick(c, g.wick, g, t); drawMoths(c, g, t);
  // evening vignette
  const v = c.createRadialGradient(W / 2, H / 2, 200, W / 2, H / 2, 760); v.addColorStop(0, 'rgba(10,6,24,0)'); v.addColorStop(1, 'rgba(10,6,24,0.5)');
  c.fillStyle = v; c.fillRect(0, 0, W, H);
}

export function drawItemIcon(c, id, cx, cy, sc = 1) {
  c.save(); c.translate(cx, cy); c.scale(sc, sc);
  if (id === 'fish') { c.fillStyle = '#b8c4cc'; c.beginPath(); c.ellipse(0, 0, 20, 8, -0.2, 0, 7); c.fill(); c.fillStyle = '#7f8ea0'; c.beginPath(); c.moveTo(16, -3); c.lineTo(28, -10); c.lineTo(28, 8); c.fill(); c.fillStyle = '#1c1442'; c.beginPath(); c.arc(-12, -2, 1.6, 0, 7); c.fill(); }
  if (id === 'matches') { c.fillStyle = '#b8344d'; c.fillRect(-18, -10, 36, 22); c.fillStyle = '#e8d6a8'; c.fillRect(-18, -10, 36, 7); c.fillStyle = '#7a1c2c'; c.fillRect(-18, 2, 36, 3); c.fillStyle = '#ffcf7a'; c.beginPath(); c.arc(0, -17, 4, 0, 7); c.fill(); c.fillStyle = '#e8d6a8'; c.fillRect(-1, -14, 2, 5); }
  if (id === 'key') { c.fillStyle = '#e0b84a'; c.beginPath(); c.arc(-12, 0, 9, 0, 7); c.fill(); c.fillStyle = '#4a2b19'; c.beginPath(); c.arc(-12, 0, 3.5, 0, 7); c.fill(); c.fillStyle = '#e0b84a'; c.fillRect(-4, -3, 30, 6); c.fillRect(18, 3, 5, 10); c.fillRect(10, 3, 5, 7); }
  c.restore();
}
