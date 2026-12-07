// One frame of the harbour, back to front.
import { paintHomecoming } from './homecoming.js';
import { paintShimmer } from './sky.js';
import { paintLampRoom } from './lamproom.js';
import { paintShack, paintQuay, paintNet, paintCrate, paintCliff, paintTower, paintDoorAndLamp } from './shore.js';
import { paintWick, paintMarrow, paintCat } from './characters.js';

export function paintScene(c, backdrop, g) {
  const t = g.time, f = g.flags;
  if (g.room === 'sea') { paintHomecoming(c, g, t); return vignette(c); }
  if (g.room === 'lamp') { paintLampRoom(c, g, t); paintWick(c, g.wick, t); return vignette(c); }
  c.drawImage(backdrop, 0, 0, 960, 450);
  paintShimmer(c, t);
  paintShack(c); paintQuay(c); paintCliff(c); paintTower(c); paintDoorAndLamp(c, g, t);
  paintNet(c, f.gotFish, t); paintCrate(c, f.gotOil);
  paintMarrow(c, g.line.who === 'Marrow', t); paintCat(c, g, t); paintWick(c, g.wick, t);
  vignette(c);
}

function vignette(c) {
  const shade = c.createRadialGradient(480, 260, 220, 480, 260, 620);
  shade.addColorStop(0, 'rgba(10,6,24,0)'); shade.addColorStop(1, 'rgba(10,6,24,0.45)');
  c.fillStyle = shade; c.fillRect(0, 0, 960, 450);
}
