// The topic buttons that open in the sky while Wick is talking with Marrow.
import { TOPICS } from '../story/topics.js';

const box = (i) => [318, 150 + i * 38, 190, 31];

export function choiceAt(g, x, y) {
  if (!g.talking) return null;
  return TOPICS.find((_, i) => { const [bx, by, w, h] = box(i); return x >= bx && x <= bx + w && y >= by && y <= by + h; })?.id ?? null;
}

export function paintChoices(c, g, mouse) {
  if (!g.talking) return;
  const hot = choiceAt(g, mouse.x, mouse.y);
  c.fillStyle = 'rgba(16,9,32,0.9)'; c.beginPath(); c.roundRect(308, 118, 210, 152, 12); c.fill();
  c.strokeStyle = '#ff9ab8'; c.lineWidth = 2; c.stroke();
  c.font = 'bold 14px Georgia, serif'; c.fillStyle = '#ff9ab8'; c.fillText('ASK MARROW ABOUT', 320, 140);
  TOPICS.forEach((topic, i) => {
    const [x, y, w, h] = box(i), seen = g.flags['asked' + topic.id[0].toUpperCase() + topic.id.slice(1)];
    c.fillStyle = hot === topic.id ? '#ffe08a' : '#3a2a58'; c.beginPath(); c.roundRect(x, y, w, h, 8); c.fill();
    c.font = '18px Georgia, serif'; c.fillStyle = hot === topic.id ? '#2a1840' : seen ? '#b8a8d8' : '#fff6e4';
    c.fillText(topic.ask, x + 12, y + 21);
  });
}
