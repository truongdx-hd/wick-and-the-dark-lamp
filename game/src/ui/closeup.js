// The close-up of the lighthouse lock: the rhyme cut into a brass plate and three big dials under it.
import { RHYME, SYMBOL_NAMES, dialSymbol, dialRight } from '../story/lock.js';
import { paintSymbol } from '../paint/symbols.js';
import { gradient, oval, stroke } from '../paint/brush.js';

const DIAL_X = [300, 480, 660], DIAL_Y = 306, RADIUS = 70;
export const CLOSE_BUTTON = [782, 26, 40, 40];

export function dialAt(x, y) { return DIAL_X.findIndex((dx) => Math.hypot(x - dx, y - DIAL_Y) <= RADIUS); }
export const onCloseButton = (x, y) => x >= 782 && x <= 822 && y >= 26 && y <= 66;

function paintDoorWood(c) {
  c.fillStyle = 'rgba(8,4,20,0.72)'; c.fillRect(0, 0, 960, 448);
  c.fillStyle = gradient(c, 130, 0, 830, 0, '#3a2014', '#6a3c20', '#3a2014'); c.beginPath(); c.roundRect(130, 14, 700, 420, [150, 150, 12, 12]); c.fill();
  for (let x = 200; x < 800; x += 70) stroke(c, '#2a150c', 3, [[x, 70], [x, 430]]);
  c.strokeStyle = '#d0a040'; c.lineWidth = 6; c.stroke();
}

function paintRhymePlate(c) {
  c.fillStyle = gradient(c, 0, 46, 0, 180, '#f0cc70', '#a87828'); c.beginPath(); c.roundRect(268, 40, 424, 150, 14); c.fill();
  c.textAlign = 'center'; c.fillStyle = '#3a2008';
  c.font = 'bold 17px Georgia, serif'; c.fillText("HIS RHYME", 480, 68);
  c.font = 'italic bold 27px Georgia, serif'; RHYME.forEach((line, i) => c.fillText(line, 480, 103 + i * 33));
}

function paintDial(c, lock, i, hot) {
  const x = DIAL_X[i], name = dialSymbol(lock, i), right = dialRight(lock, i);
  if (right) oval(c, x, DIAL_Y, RADIUS + 18, RADIUS + 18, '#ffe08a', 0.3);
  oval(c, x, DIAL_Y, RADIUS, RADIUS, hot ? '#ffe08a' : '#d0a040'); oval(c, x, DIAL_Y, RADIUS - 9, RADIUS - 9, '#241a46');
  paintSymbol(c, name, x, DIAL_Y, 1.5, '#241a46');
  c.textAlign = 'center'; c.font = 'bold 19px Georgia, serif'; c.fillStyle = '#fff0c0';
  c.fillText(SYMBOL_NAMES[name], x, DIAL_Y + RADIUS + 28);
}

export function paintCloseup(c, g, mouse) {
  if (!g.lock.open) return;
  paintDoorWood(c); paintRhymePlate(c);
  const hot = dialAt(mouse.x, mouse.y);
  [0, 1, 2].forEach((i) => paintDial(c, g.lock, i, i === hot));
  const [x, y, s] = CLOSE_BUTTON;
  c.fillStyle = '#241a46'; c.fillRect(x, y, s, s); stroke(c, '#fff0c0', 4, [[x + 11, y + 11], [x + 29, y + 29]]); stroke(c, '#fff0c0', 4, [[x + 29, y + 11], [x + 11, y + 29]]);
  c.textAlign = 'left';
}
