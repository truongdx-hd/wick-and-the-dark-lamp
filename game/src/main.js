// Wick and the Dark Lamp: input and the frame loop.
import { VIEW } from './story/layout.js';
import { newGame, clickScene, clickItem, step, pressDial, closeLock, askMarrow } from './story/rules.js';
import { paintBackdrop } from './paint/sky.js';
import { paintScene } from './paint/scene.js';
import { paintPanel, slotBox } from './ui/panel.js';
import { paintCloseup, dialAt, onCloseButton } from './ui/closeup.js';
import { paintLogbook } from './ui/logbook.js';
import { choiceAt, paintChoices } from './ui/choices.js';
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
  if (game.reading) { game.reading = false; return; }
  if (game.lock.open && mouse.y < VIEW.sceneHeight) {
    const dial = dialAt(mouse.x, mouse.y);
    if (dial >= 0) pressDial(game, dial); else if (onCloseButton(mouse.x, mouse.y)) closeLock(game);
    return;
  }
  const topic = choiceAt(game, mouse.x, mouse.y);
  if (topic) return askMarrow(game, topic);
  if (mouse.y < VIEW.sceneHeight) return clickScene(game, mouse.x, mouse.y);
  game.inventory.forEach((id, i) => {
    const [x, y, s] = slotBox(i);
    if (mouse.x >= x && mouse.x <= x + s && mouse.y >= y && mouse.y <= y + s) clickItem(game, id);
  });
}

function key(e) {
  if (e.code === 'Escape') { game.selected = null; game.talking = false; game.reading = false; closeLock(game); }
  if (e.code === 'KeyR') game = newGame();
  const slot = /^Digit([1-3])$/.exec(e.code);
  if (!slot) return;
  if (game.lock.open) pressDial(game, slot[1] - 1);
  else if (game.inventory[slot[1] - 1]) clickItem(game, game.inventory[slot[1] - 1]);
}

let last = 0;
function frame(ms) {
  step(game, Math.min(0.05, (ms - last) / 1000)); last = ms;
  c.setTransform(VIEW.scale, 0, 0, VIEW.scale, 0, 0);
  // the homecoming takes the whole screen: scene units 135..855 fill it, and the pockets are put away
  const homeward = game.room === 'sea';
  c.save(); if (homeward) { c.translate(-180, 0); c.scale(4 / 3, 4 / 3); }
  paintScene(c, backdrop, game); c.restore();
  if (!game.lock.open && !game.reading) { paintHotspotTags(c, game, mouse); paintTalkMark(c, game); paintChoices(c, game, mouse); }
  paintCloseup(c, game, mouse); if (!homeward) paintPanel(c, game);
  paintLogbook(c, game); paintEnding(c, game); paintCursor(c, game, mouse);
  requestAnimationFrame(frame);
}

canvas.addEventListener('mousemove', pointer);
canvas.addEventListener('mousedown', press);
canvas.addEventListener('contextmenu', (e) => { e.preventDefault(); game.selected = null; });
window.addEventListener('keydown', key);
requestAnimationFrame(frame);
window.__game = { get state() { return game; } }; // read by the screenshot script
