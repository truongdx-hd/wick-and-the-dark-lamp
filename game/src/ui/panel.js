// Below the scene: the dialogue line, the pockets (inventory strip) and tonight's goal.
import { VIEW } from '../story/layout.js';
import { ITEMS } from '../story/dialogue.js';
import { goalText } from '../story/rules.js';
import { paintItem } from '../paint/items.js';
import { gradient } from '../paint/brush.js';

const SPEAKERS = { Wick: '#7ee0e8', Marrow: '#ff9ab8', 'Captain Biscuit': '#ffb040' };
export const slotBox = (i) => [24 + i * 82, 524, 70, 70];

export function wrap(c, text, width) {
  const lines = [''];
  for (const word of text.split(' ')) {
    const next = (lines.at(-1) + ' ' + word).trim();
    if (c.measureText(next).width > width && lines.at(-1)) lines.push(word); else lines[lines.length - 1] = next;
  }
  return lines;
}

function paintDialogue(c, line) {
  c.fillStyle = '#120c22'; c.fillRect(0, 450, VIEW.width, 68);
  c.font = 'bold 22px Georgia, serif'; c.fillStyle = SPEAKERS[line.who];
  const name = line.who + ':';
  c.fillText(name, 20, 480);
  const indent = 32 + c.measureText(name).width;
  c.font = '22px Georgia, serif'; c.fillStyle = '#fff6e4';
  wrap(c, line.text, VIEW.width - indent - 14).forEach((l, i) => c.fillText(l, indent, 480 + i * 27));
}

function paintPockets(c, g) {
  for (let i = 0; i < 5; i++) {
    const [x, y, s] = slotBox(i), id = g.inventory[i], chosen = id && g.selected === id;
    c.fillStyle = chosen ? '#6a4a8c' : id ? '#3a2a58' : '#1b1230'; c.fillRect(x, y, s, s);
    c.lineWidth = chosen ? 4 : 2.5; c.strokeStyle = chosen ? '#fff0a0' : '#d0a040'; c.strokeRect(x, y, s, s);
    if (!id) continue;
    paintItem(c, id, x + s / 2, y + 30);
    c.font = 'bold 11px Georgia, serif'; c.fillStyle = '#ffe9a8'; c.textAlign = 'center'; c.fillText(ITEMS[id].name, x + s / 2, y + 64); c.textAlign = 'left';
  }
}

export function paintPanel(c, g) {
  c.fillStyle = gradient(c, 0, 450, 0, 600, '#33224a', '#1a1030'); c.fillRect(0, 450, VIEW.width, 150);
  paintDialogue(c, g.line);
  c.fillStyle = '#e8b848'; c.fillRect(0, 448, VIEW.width, 3); c.fillRect(0, 516, VIEW.width, 2);
  paintPockets(c, g);
  c.font = 'bold 15px Georgia, serif'; c.fillStyle = '#e8b848'; c.fillText('TONIGHT', 458, 550);
  c.font = '20px Georgia, serif'; c.fillStyle = '#e4d8f8'; c.fillText(goalText(g.flags), 458, 576);
}
