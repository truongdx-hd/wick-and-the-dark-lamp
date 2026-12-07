// One frame of the harbour, back to front.
import { paintShimmer } from './sky.js';
import { paintShack, paintQuay, paintNet, paintCrate, paintCliff, paintTower, paintDoorAndLamp } from './shore.js';
import { paintWick, paintMarrow, paintCat } from './characters.js';

export function paintScene(c, backdrop, g) {
  const t = g.time, f = g.flags;
  c.drawImage(backdrop, 0, 0, 960, 450);
  paintShimmer(c, t);
  paintShack(c); paintQuay(c); paintCliff(c); paintTower(c); paintDoorAndLamp(c, g, t);
  paintNet(c, f.gotFish, t); paintCrate(c, f.gotOil);
  paintMarrow(c, g.line.who === 'Marrow', t); paintCat(c, g, t); paintWick(c, g.wick, t);
  const vignette = c.createRadialGradient(480, 260, 220, 480, 260, 620);
  vignette.addColorStop(0, 'rgba(10,6,24,0)'); vignette.addColorStop(1, 'rgba(10,6,24,0.45)');
  c.fillStyle = vignette; c.fillRect(0, 0, 960, 450);
}
