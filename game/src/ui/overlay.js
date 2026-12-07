// Drawn over the scene: hotspot name tags, the talk mark, the verb cursor and the ending card.
import { VIEW, ROOMS } from '../story/layout.js';
import { endingLines } from '../story/dialogue.js';
import { hotspotAt, hotspotVisible, hotspotLabel, verbFor } from '../story/rules.js';
import { paintItem } from '../paint/items.js';
import { oval, shape } from '../paint/brush.js';

function pill(c, text, x, y, fill, ink) {
  c.font = 'bold 15px Georgia, serif';
  const w = c.measureText(text).width + 18, left = Math.max(4, Math.min(VIEW.width - w - 4, x - w / 2));
  c.fillStyle = fill; c.beginPath(); c.roundRect(left, y - 12, w, 23, 11); c.fill();
  c.strokeStyle = '#ffd870'; c.lineWidth = 1.5; c.stroke();
  c.fillStyle = ink; c.fillText(text, left + 9, y + 4);
}

export function paintHotspotTags(c, g, mouse) {
  if (g.ending) return;
  const hovered = hotspotAt(g, mouse.x, mouse.y);
  for (const [id, spot] of Object.entries(ROOMS[g.room])) {
    if (!hotspotVisible(g, id)) continue;
    const [x, y] = spot.tag, hot = id === hovered;
    pill(c, hotspotLabel(g, id), x, y, hot ? '#ffe08a' : 'rgba(24,14,44,0.88)', hot ? '#2a1840' : '#fff0c0');
    shape(c, '#ffd870', [[x - 6, y + 13], [x + 6, y + 13], [x, y + 21 + Math.sin(g.time * 3 + x) * 2]]);
  }
}

export function paintTalkMark(c, g) {
  if (g.line.who !== 'Marrow' || g.room !== 'quay' || g.talking) return;
  c.fillStyle = '#fff6e4'; c.beginPath(); c.roundRect(486, 292, 42, 24, 12); c.fill();
  shape(c, '#fff6e4', [[494, 313], [486, 324], [506, 315]]);
  [497, 507, 517].forEach((x, i) => oval(c, x, 304 + Math.sin(g.time * 6 + i) * 2, 3, 3, '#a0486a'));
}

export function paintCursor(c, g, mouse) {
  const { x, y } = mouse, over = y < VIEW.sceneHeight && !g.lock.open && !g.reading && !g.ending ? hotspotAt(g, x, y) : null;
  if (over) pill(c, verbFor(g, over), x + 40, 438, '#fff6e4', '#2a1840');
  if (g.selected) paintItem(c, g.selected, x + 20, y + 14, 0.8);
  c.save(); c.translate(x, y); c.scale(1.2, 1.2);
  c.fillStyle = over ? '#ffe08a' : '#ffffff'; c.strokeStyle = '#1c1442'; c.lineWidth = 2;
  c.beginPath(); [[0, 0], [0, 17], [4.5, 13], [8, 21], [11, 19.5], [7.5, 12], [13, 12]].forEach(([px, py]) => c.lineTo(px, py)); c.closePath(); c.stroke(); c.fill();
  c.restore();
}

export function paintEnding(c, g) {
  const a = Math.max(0, Math.min(1, (g.ending - 2.4) / 1.2));
  if (!g.ending || !a) return;
  c.globalAlpha = a; c.fillStyle = 'rgba(14,8,30,0.86)'; c.fillRect(0, 0, 820, 136); c.fillRect(0, 512, 960, 88); c.textAlign = 'center';
  c.font = 'bold 94px Georgia, serif'; c.fillStyle = '#ffe9a8'; c.fillText('The lamp is lit', 410, 100);
  // how Marrow saw tonight: what the player did, remembered
  c.font = 'bold 26px Georgia, serif'; c.fillStyle = '#fff6e4'; endingLines(g.flags).forEach((l, i) => c.fillText(l, 480, 540 + i * 30, 930));
  c.font = 'italic 15px Georgia, serif'; c.fillStyle = '#b8a8d8'; c.fillText('Press R to play again.', 480, 596);
  c.textAlign = 'left'; c.globalAlpha = 1;
}
