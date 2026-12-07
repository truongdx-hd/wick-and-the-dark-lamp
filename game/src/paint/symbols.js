// The five brass pictures on the lock dials, each drawn around (0,0) in a 60 unit square.
import { oval, shape, stroke } from './brush.js';

const DRAW = {
  moon(c, back) { oval(c, 0, 0, 24, 24, '#fff3c0'); oval(c, 11, -7, 20, 20, back); },
  fish(c, back) {
    oval(c, -4, 0, 23, 13, '#d4e4f4'); shape(c, '#d4e4f4', [[16, 0], [30, -14], [30, 14]]);
    oval(c, -16, -3, 3, 3, back); stroke(c, back, 2, [[-6, -9], [-3, 0], [-6, 9]]);
  },
  boat(c) {
    shape(c, '#e87858', [[-28, 8], [28, 8], [18, 24], [-18, 24]]); stroke(c, '#fff0d0', 3, [[0, 8], [0, -28]]);
    shape(c, '#fff0d0', [[3, -26], [24, 3], [3, 3]]); shape(c, '#e8d0a0', [[-3, -18], [-20, 3], [-3, 3]]);
  },
  anchor(c) {
    stroke(c, '#b8c0d8', 6, [[0, -18], [0, 22]]); stroke(c, '#b8c0d8', 5, [[-13, -9], [13, -9]]);
    c.strokeStyle = '#b8c0d8'; c.lineWidth = 6; c.beginPath(); c.arc(0, -2, 23, 0.4, Math.PI - 0.4); c.stroke();
    c.lineWidth = 4; c.beginPath(); c.arc(0, -23, 6, 0, Math.PI * 2); c.stroke();
  },
  star(c) {
    shape(c, '#ffd860', Array.from({ length: 10 }, (_, k) => {
      const a = (k * Math.PI) / 5 - Math.PI / 2, r = k % 2 ? 11 : 27;
      return [Math.cos(a) * r, Math.sin(a) * r];
    }));
  },
};

export function paintSymbol(c, name, x, y, scale, back) {
  c.save(); c.translate(x, y); c.scale(scale, scale); DRAW[name](c, back); c.restore();
}
