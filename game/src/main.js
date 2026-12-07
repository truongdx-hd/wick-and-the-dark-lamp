// Wick and the Dark Lamp: input and the frame loop.
import { VIEW } from './story/layout.js';
import { newGame, clickScene, clickItem, step } from './story/rules.js';
import { paintBackdrop } from './paint/sky.js';
import { paintScene } from './paint/scene.js';
import { paintPanel, slotBox } from './ui/panel.js';
import { paintHotspotTags, paintTalkMark, paintCursor, paintEnding } from './ui/overlay.js';

const canvas = document.getElementById('stage');
const c = canvas.getContext('2d');
const backdrop = paintBackdrop();
const mouse = { x: 480, y: 200 };
let game = newGame();

function pointer(e) {
  const r = canvas.getBoundingClientRect();
  Object.assign(mouse, { x: (e.clientX - r.left) * (VIEW.width / r.width), y: (e.clientY - r.top) * (VIEW.height / r.height) });
}

function press(e) {
  pointer(e); canvas.focus();
  if (game.ending) return;
  if (mouse.y < VIEW.sceneHeight) return clickScene(game, mouse.x, mouse.y);
  game.inventory.forEach((id, i) => {
    const [x, y, s] = slotBox(i);
    if (mouse.x >= x && mouse.x <= x + s && mouse.y >= y && mouse.y <= y + s) clickItem(game, id);
  });
}

function key(e) {
  if (e.code === 'Escape') game.selected = null;
  if (e.code === 'KeyR') game = newGame();
  const slot = /^Digit([1-5])$/.exec(e.code);
  if (slot && game.inventory[slot[1] - 1]) clickItem(game, game.inventory[slot[1] - 1]);
}

let last = 0;
function frame(ms) {
  step(game, Math.min(0.05, (ms - last) / 1000)); last = ms;
  c.setTransform(VIEW.scale, 0, 0, VIEW.scale, 0, 0);
  paintScene(c, backdrop, game);
  paintHotspotTags(c, game, mouse); paintTalkMark(c, game);
  paintPanel(c, game); paintEnding(c, game); paintCursor(c, game, mouse);
  requestAnimationFrame(frame);
}

canvas.addEventListener('mousemove', pointer);
canvas.addEventListener('mousedown', press);
canvas.addEventListener('contextmenu', (e) => { e.preventDefault(); game.selected = null; });
window.addEventListener('keydown', key);
requestAnimationFrame(frame);
window.__game = { get state() { return game; } }; // read by the screenshot script
