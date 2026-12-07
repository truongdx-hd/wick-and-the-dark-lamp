// Pocket icons for the four things Wick can carry.
import { oval, shape } from './brush.js';
import { paintKey } from './characters.js';

const ICONS = {
  fish(c) { oval(c, -3, 0, 20, 9, '#cfdae4'); shape(c, '#8596ae', [[14, 0], [27, -11], [27, 11]]); oval(c, -15, -2, 2, 2, '#1c1442'); },
  oil(c) {
    c.fillStyle = '#7ad7a0'; c.fillRect(-5, -22, 10, 12); c.fillStyle = '#8a5a30'; c.fillRect(-6, -27, 12, 6);
    oval(c, 0, 5, 17, 18, '#7ad7a0'); oval(c, 0, 10, 14, 12, '#f0b040'); oval(c, -7, -1, 3, 7, '#ffffff', 0.6);
  },
  key(c) { paintKey(c, -2, -2, 1.1); },
  matches(c) {
    c.fillStyle = '#c0364e'; c.fillRect(-21, -8, 42, 27); c.fillStyle = '#f0ddab'; c.fillRect(-21, -8, 42, 8);
    c.fillStyle = '#f0ddab'; c.fillRect(-1.5, -18, 3, 11); oval(c, 0, -20, 5, 6, '#ffb040'); oval(c, 0, -19, 2.5, 3, '#fff6c8');
  },
};

export function paintItem(c, id, x, y, s = 1) {
  c.save(); c.translate(x, y); c.scale(s, s); ICONS[id](c); c.restore();
}
