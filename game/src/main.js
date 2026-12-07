// Wick and the Dark Lamp: input, the bottom panel (dialogue line and inventory strip) and the frame loop.
import { SCENE, ITEMS, newGame, clickScene, clickItem, spotAt, labelFor, step } from './world.js';
import { paintBackdrop, drawScene, drawItemIcon } from './art.js';

const canvas = document.getElementById('stage');
const c = canvas.getContext('2d');
const backdrop = paintBackdrop();
let game = newGame();
const mouse = { x: 640, y: 180 };
const SLOT = { x0: 330, y: 392, size: 70, gap: 14 };

const slotBox = (i) => [SLOT.x0 + i * (SLOT.size + SLOT.gap), SLOT.y, SLOT.size, SLOT.size];
const hit = (b, x, y) => x >= b[0] && x <= b[0] + b[2] && y >= b[1] && y <= b[1] + b[3];

function pos(e) {
  const r = canvas.getBoundingClientRect();
  return { x: (e.clientX - r.left) * (canvas.width / r.width), y: (e.clientY - r.top) * (canvas.height / r.height) };
}

canvas.addEventListener('mousemove', (e) => Object.assign(mouse, pos(e)));
canvas.addEventListener('mousedown', (e) => {
  const p = pos(e); Object.assign(mouse, p); canvas.focus();
  if (game.ending > 3.5) { game = newGame(); return; }
  if (p.y < SCENE.height) { clickScene(game, p.x, p.y); return; }
  game.inventory.forEach((id, i) => { if (hit(slotBox(i), p.x, p.y)) clickItem(game, id); });
});
canvas.addEventListener('contextmenu', (e) => { e.preventDefault(); game.selected = null; });
window.addEventListener('keydown', (e) => {
  if (e.code === 'Escape') game.selected = null;
  if (/^Digit[1-9]$/.test(e.code)) { const id = game.inventory[Number(e.code.slice(5)) - 1]; if (id) clickItem(game, id); }
  if (e.code === 'KeyR' && game.ending > 3.5) game = newGame();
});

function wrap(text, maxWidth) {
  const words = text.split(' '), lines = []; let cur = '';
  for (const w of words) { const t = cur ? cur + ' ' + w : w; if (c.measureText(t).width > maxWidth && cur) { lines.push(cur); cur = w; } else cur = t; }
  if (cur) lines.push(cur); return lines;
}

function drawPanel() {
  const y0 = SCENE.height;
  const g = c.createLinearGradient(0, y0, 0, 480); g.addColorStop(0, '#2c1f3f'); g.addColorStop(1, '#171027');
  c.fillStyle = g; c.fillRect(0, y0, 1280, 120);
  c.fillStyle = '#e0b84a'; c.fillRect(0, y0, 1280, 3); c.fillStyle = '#7a5a2a'; c.fillRect(0, y0 + 3, 1280, 2);
  // dialogue line (left)
  const hover = hoverText();
  c.textBaseline = 'alphabetic';
  if (game.line) {
    c.font = 'bold 17px Georgia, serif'; c.fillStyle = game.line.who === 'Wick' ? '#7ad7e0' : '#ffb870'; c.fillText(game.line.who, 28, y0 + 34);
    c.font = '19px Georgia, serif'; c.fillStyle = '#f6ecd8';
    wrap(game.line.text, 270).slice(0, 4).forEach((l, i) => c.fillText(l, 28, y0 + 60 + i * 24));
  } else {
    c.font = 'italic 18px Georgia, serif'; c.fillStyle = '#a695c4'; c.fillText(hover || 'Click the harbour to walk. Click glowing things to use them.', 28, y0 + 62);
  }
  // inventory strip (centre)
  c.font = 'bold 13px Georgia, serif'; c.fillStyle = '#e0b84a'; c.fillText('POCKETS', SLOT.x0, SLOT.y - 8);
  for (let i = 0; i < 6; i++) {
    const [x, y, s] = slotBox(i), id = game.inventory[i], sel = id && game.selected === id;
    c.fillStyle = sel ? '#5a3f78' : '#1b1230'; c.fillRect(x, y, s, s);
    c.lineWidth = sel ? 3 : 2; c.strokeStyle = sel ? '#ffe08a' : '#7a5a2a'; c.strokeRect(x + 1, y + 1, s - 2, s - 2);
    if (id) { drawItemIcon(c, id, x + s / 2, y + s / 2, 1.05); c.font = '12px Georgia, serif'; c.fillStyle = '#a695c4'; c.textAlign = 'center'; c.fillText(String(i + 1), x + s - 9, y + 14); c.textAlign = 'left'; }
  }
  // goal notes (right)
  c.font = 'bold 13px Georgia, serif'; c.fillStyle = '#e0b84a'; c.fillText('TONIGHT', 940, y0 + 36);
  c.font = '16px Georgia, serif'; c.fillStyle = '#d6c8ec';
  wrap(goalText(), 300).slice(0, 4).forEach((l, i) => c.fillText(l, 940, y0 + 62 + i * 22));
}

function goalText() {
  const f = game.flags;
  if (f.lit) return 'The lamp is lit. The boats are coming home.';
  if (f.doorOpen) return 'The stair is open. Take a flame up to the lamp.';
  if (f.gotKey) return 'You have the key. The lighthouse door is waiting.';
  return 'Light the harbour lamp. First, find a flame and a way in.';
}

function hoverText() {
  if (mouse.y >= SCENE.height) return game.selected ? 'Using ' + ITEMS[game.selected].name + '. Right-click to put it away.' : '';
  const id = spotAt(game, mouse.x, mouse.y); const name = id ? labelFor(game, id) : null;
  if (game.selected) return name ? 'Use ' + ITEMS[game.selected].name + ' on ' + name : 'Use ' + ITEMS[game.selected].name + ' on...';
  return name ? (id === 'cat' && !game.flags.catGone ? 'Talk to ' : 'Look at ') + name : '';
}

function drawCursor() {
  const { x, y } = mouse; if (x < 0) return;
  const over = mouse.y < SCENE.height && spotAt(game, x, y);
  c.save(); c.translate(x, y); c.lineWidth = 2; c.strokeStyle = '#1c1442';
  if (game.selected) { drawItemIcon(c, game.selected, 14, 14, 0.75); }
  c.fillStyle = over ? '#ffe08a' : '#f6ecd8'; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 17); c.lineTo(4.5, 13); c.lineTo(8, 21); c.lineTo(11, 19.5); c.lineTo(7.5, 12); c.lineTo(13, 12); c.closePath(); c.stroke(); c.fill();
  c.restore();
}

function drawHotspotHints(t) {
  // a soft pulsing ring over every usable thing, so a new player sees what to click
  const ids = ['net', 'crate', 'cat', 'door', 'lamp'];
  for (const id of ids) {
    if (id === 'lamp' && !game.flags.doorOpen) continue;
    if (spotAt(game, ...centreOf(id)) !== id) continue;
    const [x, y] = centreOf(id), p = (Math.sin(t * 2.4 + x) + 1) / 2;
    c.strokeStyle = `rgba(255,232,150,${0.25 + p * 0.45})`; c.lineWidth = 2; c.beginPath(); c.arc(x, y - 12 - p * 3, 8 + p * 4, 0, 7); c.stroke();
    c.fillStyle = `rgba(255,232,150,${0.5 + p * 0.5})`; c.beginPath(); c.arc(x, y - 12 - p * 3, 2.5, 0, 7); c.fill();
  }
}
function centreOf(id) {
  const t = { net: [126, 120], crate: [525, 258], cat: [790, 205], door: [1085, 236], lamp: [1085, 60] }[id];
  return t;
}

function drawEnding() {
  const e = game.ending; if (!e) return;
  const a = Math.max(0, Math.min(1, (e - 1.6) / 1.4));
  if (a <= 0) return;
  c.fillStyle = `rgba(14,8,30,${0.62 * a})`; c.fillRect(0, 0, 1280, 480);
  c.globalAlpha = a; c.textAlign = 'center';
  c.font = 'bold 54px Georgia, serif'; c.fillStyle = '#ffe9a8'; c.fillText('The lamp is lit', 640, 168);
  c.font = '22px Georgia, serif'; c.fillStyle = '#f6ecd8';
  c.fillText('Far out on the dark water, three small boats turn toward the light.', 640, 214);
  c.fillText('Captain Biscuit approves from his stone. Wick makes tea.', 640, 246);
  if (e > 3.5) { c.font = 'italic 18px Georgia, serif'; c.fillStyle = '#a695c4'; c.fillText('Click or press R to light it again.', 640, 300); }
  c.textAlign = 'left'; c.globalAlpha = 1;
}

let last = 0;
function frame(ms) {
  const dt = Math.min(0.05, (ms - last) / 1000); last = ms;
  step(game, dt);
  drawScene(c, backdrop, game, game.time);
  drawHotspotHints(game.time);
  drawPanel(); drawEnding(); drawCursor();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
window.__game = { get state() { return game; }, set state(v) { game = v; } }; // for the screenshot script
